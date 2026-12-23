import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';
import { escapeHtml } from './preview-html.mjs';

const SITE_ORIGIN = (process.env.LINEAR_COURSES_PUBLIC_URL || 'https://courses.linearbits.com').replace(/\/+$/, '');
const APP_ORIGIN = (process.env.LINEAR_COURSES_APP_ORIGIN || 'https://linearbits.com').replace(/\/+$/, '');

function stripTags(value) {
  return String(value ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function clipText(value, limit = 160) {
  const clean = stripTags(value);
  if (clean.length <= limit) return clean;
  const head = clean.slice(0, limit - 1);
  const cut = head.lastIndexOf(' ');
  return `${(cut > 40 ? head.slice(0, cut) : head).replace(/[\s,;:—–-]+$/, '')}…`;
}

function listHtmlFiles(dir, base = dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...listHtmlFiles(full, base));
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(relative(base, full).split(sep).join(posix.sep));
    }
  }
  return files.sort();
}

function encodeRelPath(relPath) {
  return relPath.split('/').map(encodeURIComponent).join('/');
}

function enhanceCourseHtmlSeo(rawHtml, relPath, course) {
  const canonicalUrl = `${SITE_ORIGIN}/${encodeRelPath(relPath)}`;
  const titleMatch = /<title>([\s\S]*?)<\/title>/i.exec(rawHtml);
  const rawTitle = stripTags(titleMatch?.[1] ?? course.title ?? course.slug);
  const fullTitle = /LinearBits/i.test(rawTitle) ? rawTitle : `${rawTitle} · LinearBits Courses`;
  const firstParagraph =
    [...rawHtml.matchAll(/<p(?:\s([^>]*))?>([\s\S]*?)<\/p>/gi)].find(
      (match) => !/\bhidden\b|\bid=["']empty["']/i.test(match[1] ?? ''),
    )?.[2] ?? '';
  const description = clipText(
    firstParagraph || course.description || `${rawTitle} — open-source LinearBits course material.`,
  );
  const isCourseIndex = relPath === `${course.slug}/index.html`;
  const isItem = relPath.startsWith(`${course.slug}/items/`);
  const needsCanonical = !/<link\s+rel="canonical"/i.test(rawHtml);
  const needsDescription = !/<meta\s+name="description"/i.test(rawHtml);
  const needsOg = !/<meta\s+property="og:title"/i.test(rawHtml);
  const needsLd = !/application\/ld\+json/i.test(rawHtml) && (isCourseIndex || isItem);
  const extraHead = [
    needsDescription ? `<meta name="description" content="${escapeHtml(description)}">` : '',
    needsCanonical ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">` : '',
    needsOg
      ? `<meta property="og:type" content="website">\n<meta property="og:site_name" content="LinearBits Courses">\n<meta property="og:url" content="${escapeHtml(canonicalUrl)}">\n<meta property="og:title" content="${escapeHtml(fullTitle)}">\n<meta property="og:description" content="${escapeHtml(description)}">\n<meta name="twitter:card" content="summary">\n<meta name="twitter:title" content="${escapeHtml(fullTitle)}">\n<meta name="twitter:description" content="${escapeHtml(description)}">\n<link rel="icon" type="image/svg+xml" href="${escapeHtml(APP_ORIGIN)}/favicon.svg">`
      : '',
    needsLd
      ? `<script type="application/ld+json">${JSON.stringify(
          isCourseIndex
            ? {
                '@context': 'https://schema.org',
                '@type': 'Course',
                name: course.title ?? rawTitle,
                description: clipText(course.description || description, 300),
                url: canonicalUrl,
                isBasedOn: course.homepage,
                provider: { '@type': 'Organization', name: 'LinearBits', url: `${APP_ORIGIN}/` },
                inLanguage: 'en',
                hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online' },
              }
            : {
                '@context': 'https://schema.org',
                '@type': 'LearningResource',
                name: rawTitle,
                description,
                url: canonicalUrl,
                inLanguage: 'en',
                provider: { '@type': 'Organization', name: 'LinearBits', url: `${APP_ORIGIN}/` },
              },
        ).replace(/</g, '\\u003C')}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  let html = rawHtml;
  if (titleMatch && !/LinearBits/i.test(rawTitle)) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(fullTitle)}</title>`);
  }
  if (/<\/head>/i.test(html)) {
    if (extraHead) html = html.replace(/<\/head>/i, () => `${extraHead}\n</head>`);
    return { html, canonicalUrl, title: fullTitle, description };
  }
  // Wrap implicit HTML5 course pages (emitted by older pinned SDK snapshots) in explicit <head>/<body>.
  const mainIndex = html.search(/<main\b/i);
  const htmlOpen = html.search(/<html\b[^>]*>/i);
  if (htmlOpen >= 0 && mainIndex > htmlOpen) {
    const htmlTagEnd = html.indexOf('>', htmlOpen) + 1;
    const beforeHead = html.slice(0, htmlTagEnd);
    const headInner = html.slice(htmlTagEnd, mainIndex).trim();
    const bodyInner = html.slice(mainIndex).replace(/<\/html>\s*$/i, '').trim();
    html = `${beforeHead}\n<head>\n${headInner}${extraHead ? `\n${extraHead}` : ''}\n</head>\n<body>\n${bodyInner}\n</body>\n</html>\n`;
  }
  return { html, canonicalUrl, title: fullTitle, description };
}

export function writeCourseSiteSeoArtifacts(stage, courses) {
  const xmlEscape = (value) =>
    String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const sitemapEntries = [{ loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' }];
  const courseLinks = [];
  const llmsFullSections = [];
  for (const course of courses) {
    const courseDir = join(stage, course.slug);
    const relFiles = listHtmlFiles(courseDir, stage);
    courseLinks.push(
      `- [${course.title ?? course.slug}](${SITE_ORIGIN}/${encodeURIComponent(course.slug)}/index.html): ${course.description}`,
    );
    const sectionItems = [];
    for (const relPath of relFiles) {
      const fullPath = join(stage, relPath);
      const original = readFileSync(fullPath, 'utf8');
      const updated = enhanceCourseHtmlSeo(original, relPath, course);
      if (updated.html !== original) writeFileSync(fullPath, updated.html, 'utf8');
      const isIndex = relPath === `${course.slug}/index.html`;
      const isStudyPage = /^[^/]+\/[^/]+\.html$/.test(relPath) && !isIndex;
      sitemapEntries.push({
        loc: updated.canonicalUrl,
        changefreq: isIndex ? 'weekly' : 'monthly',
        priority: isIndex ? '0.9' : isStudyPage ? '0.7' : '0.6',
      });
      if (isIndex || isStudyPage || /\/(?:chapters|topics)\//.test(relPath)) {
        sectionItems.push(`- [${updated.title.replace(/\s*·\s*LinearBits Courses$/, '')}](${updated.canonicalUrl}): ${updated.description}`);
      }
    }
    llmsFullSections.push(`## ${course.title ?? course.slug}\n\n${course.description}\n\n${sectionItems.join('\n')}\n`);
  }

  writeFileSync(
    join(stage, 'sitemap.xml'),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...sitemapEntries.map(
        ({ loc, changefreq, priority }) =>
          `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
      ),
      '</urlset>',
      '',
    ].join('\n'),
    'utf8',
  );

  writeFileSync(
    join(stage, 'robots.txt'),
    [
      '# robots.txt for LinearBits Courses',
      '# AUTO-GENERATED by scripts/lib/preview-seo.mjs — do not edit by hand.',
      '',
      'User-agent: *',
      'Allow: /',
      '',
      'User-agent: OAI-SearchBot',
      'User-agent: ChatGPT-User',
      'User-agent: Claude-SearchBot',
      'User-agent: Claude-User',
      'User-agent: PerplexityBot',
      'User-agent: Perplexity-User',
      'User-agent: DuckAssistBot',
      'User-agent: MistralAI-User',
      'User-agent: Applebot',
      'User-agent: YouBot',
      'User-agent: Meta-ExternalFetcher',
      'User-agent: Meta-WebIndexer',
      'User-agent: Google-CloudVertexBot',
      'Allow: /',
      '',
      'User-agent: GPTBot',
      'User-agent: ClaudeBot',
      'User-agent: Google-Extended',
      'User-agent: Applebot-Extended',
      'User-agent: Meta-ExternalAgent',
      'User-agent: CCBot',
      'User-agent: Amazonbot',
      'Allow: /',
      '',
      `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
      `# LLM-readable index: ${SITE_ORIGIN}/llms.txt`,
      `# Full LLM context: ${SITE_ORIGIN}/llms-full.txt`,
      '',
    ].join('\n'),
    'utf8',
  );

  writeFileSync(
    join(stage, 'llms.txt'),
    [
      '# LinearBits Courses',
      '',
      `> Open-source technical interview and computer science curriculum packs from LinearBits (${courses.length} courses) with syllabi, roadmaps, flashcards, mock exams, cheat sheets, glossaries, and runnable labs.`,
      '',
      '## Courses',
      '',
      ...courseLinks,
      '',
      '## Optional',
      '',
      `- [LinearBits Platform](${APP_ORIGIN}/): Main interactive coding interview studio.`,
      `- [Full course index](${SITE_ORIGIN}/llms-full.txt): Expanded list of course chapters, topics, and study tools.`,
      '',
    ].join('\n'),
    'utf8',
  );

  writeFileSync(
    join(stage, 'llms-full.txt'),
    [
      '# LinearBits Courses — Full Curriculum Index',
      '',
      `> ${courses.length} open-source courses spanning algorithms, data structures, system design, calculus, Go, Java, and Python.`,
      '',
      ...llmsFullSections,
    ].join('\n'),
    'utf8',
  );
}
