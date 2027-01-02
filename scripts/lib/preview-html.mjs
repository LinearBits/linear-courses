import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DISPLAY_TITLES } from './courses.mjs';
import { renderHubSearchScript } from './hub-search.mjs';

const QUICK_LINKS = [
  ['Course Home', 'index.html'],
  ['Roadmap', 'roadmap.html'],
  ['Flashcards', 'flashcards.html'],
  ['Mock Exam', 'exam.html'],
  ['Cheat Sheet', 'cheatsheet.html'],
  ['Glossary', 'glossary.html'],
  ['Bug Clinic', 'bugs.html'],
  ['Labs', 'labs.html'],
  ['Workbench', 'workbench.html'],
];

export function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderHubHtml(courses, {
  hasPreviewPage = (course, file) => existsSync(join(course.dir, 'preview', file)),
  source = 'https://github.com/LinearBits/linear-courses',
  siteOrigin = (process.env.LINEAR_COURSES_PUBLIC_URL || 'https://courses.linearbits.com').replace(/\/+$/, ''),
  appOrigin = (process.env.LINEAR_COURSES_APP_ORIGIN || 'https://linearbits.com').replace(/\/+$/, ''),
} = {}) {
  const hubUrl = `${siteOrigin}/`;
  const hubDescription = `Open-source LinearBits course study suites across ${courses.length} tracks: syllabi, roadmaps, flashcards, mock exams, cheat sheets, glossaries, and runnable labs.`;
  const hubJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${hubUrl}#organization`,
        name: 'LinearBits',
        url: `${appOrigin}/`,
        logo: `${appOrigin}/assets/logo-icon-256.webp`,
      },
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        name: 'LinearBits Courses',
        description: hubDescription,
        url: hubUrl,
        inLanguage: 'en',
        publisher: { '@id': `${hubUrl}#organization` },
      },
      {
        '@type': 'ItemList',
        name: 'LinearBits Courses',
        numberOfItems: courses.length,
        itemListElement: courses.map((course, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: course.title ?? DISPLAY_TITLES[course.slug] ?? course.slug,
          url: `${siteOrigin}/${encodeURIComponent(course.slug)}/index.html`,
          description: course.description,
        })),
      },
    ],
  }).replace(/</g, '\\u003C');
  const cards = courses
    .map((course) => {
      const title = course.title ?? DISPLAY_TITLES[course.slug] ?? course.slug;
      const badge = course.isTs ? 'TypeScript Plugin Pack' : 'JSON Track Pack';
      const quickLinks = QUICK_LINKS.filter(([, file]) => hasPreviewPage(course, file))
        .map(
          ([label, file]) =>
            `<a class="pill" href="./${encodeURIComponent(course.slug)}/${file}">${escapeHtml(label)}</a>`,
        )
        .join('\n          ');

      return `      <article class="card" data-slug="${escapeHtml(course.slug)}">
        <div class="card-head">
          <h2><a href="./${encodeURIComponent(course.slug)}/index.html">${escapeHtml(title)}</a></h2>
          <span class="meta">v${escapeHtml(course.version)} · ${escapeHtml(badge)}</span>
        </div>
        <p class="pkg"><code>${escapeHtml(course.packageName)}</code></p>
        <p class="desc">${escapeHtml(course.description)}</p>
        <div class="pills">
          ${quickLinks}
        </div>
        <div class="card-foot">
          <a class="primary" href="./${encodeURIComponent(course.slug)}/index.html">Open Study Suite →</a>
          <a class="secondary" href="${escapeHtml(course.homepage)}" target="_blank" rel="noreferrer">Open on LinearBits ↗</a>
        </div>
      </article>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <meta name="theme-color" content="#fdfdfd" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#131413" media="(prefers-color-scheme: dark)" />
  <title>LinearBits Courses — Study Suites &amp; Open Curriculum</title>
  <meta name="description" content="${escapeHtml(hubDescription)}" />
  <meta name="robots" content="index,follow" />
  <link rel="canonical" href="${escapeHtml(hubUrl)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="LinearBits Courses" />
  <meta property="og:url" content="${escapeHtml(hubUrl)}" />
  <meta property="og:title" content="LinearBits Courses — Study Suites &amp; Open Curriculum" />
  <meta property="og:description" content="${escapeHtml(hubDescription)}" />
  <meta property="og:image" content="${escapeHtml(appOrigin)}/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="LinearBits Courses — Study Suites &amp; Open Curriculum" />
  <meta name="twitter:description" content="${escapeHtml(hubDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(appOrigin)}/og-image.png" />
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(appOrigin)}/favicon.svg" />
  <script type="application/ld+json">${hubJsonLd}</script>
  <style>
    :root {
      color-scheme: light dark;
      --bg: light-dark(#fdfdfd, #131413);
      --surface: light-dark(#ffffff, #181a19);
      --border: light-dark(oklch(0.1 0 0 / 8.1%), oklch(0.95 0.0015 157.5 / 7.5%));
      --text: light-dark(#030303, #edefee);
      --muted: light-dark(#4b4b4b, #bcbdbc);
      --accent: light-dark(#0e7e4e, #4acd8b);
      --field: light-dark(#fafafa, #151716);
      --control-line: light-dark(rgb(0 0 0 / 16%), rgb(255 255 255 / 15%));
      --control-hover: light-dark(#f7f7f7, #252726);
      --control-shadow: 0 1px 2px light-dark(rgb(0 0 0 / 5%), rgb(0 0 0 / 20%));
      --primary-solid: light-dark(#0e7e4e, #006338);
      --primary-hover: light-dark(#0a693f, #006e3e);
      --primary-ink: light-dark(#fff, #edefee);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      overflow-wrap: anywhere;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    main { max-width: 1120px; margin: 0 auto; padding: 2.5rem 1.25rem 4rem; }
    header { margin-bottom: 2rem; }
    header h1 { margin: 0 0 0.5rem; font-size: clamp(1.75rem, 3vw, 2.35rem); font-weight: 650; letter-spacing: -0.035em; }
    header p { margin: 0; color: var(--muted); max-width: 68ch; }
    .filters { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; margin-bottom: 1rem; }
    .filters[hidden], .card[hidden] { display: none; }
    .filters input, .filters select, .filters button {
      min-height: 2.125rem;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--control-line);
      border-radius: 6px;
      padding: 0.375rem 0.625rem;
      font-family: inherit;
      font-size: 0.8125rem;
      line-height: 1.4;
    }
    .filters input { flex: 1 1 16rem; min-width: 0; background: var(--field); }
    .filters input:focus { border-color: var(--accent); }
    .filters select { max-width: 100%; cursor: pointer; }
    .filters button:disabled { cursor: not-allowed; color: var(--muted); opacity: 0.6; }
    .filters output { color: var(--muted); font-size: 0.875rem; }
    .empty { margin: 1.25rem 0; padding: 1.25rem; border: 1px dashed var(--border); border-radius: 8px; color: var(--muted); text-align: center; }
    .empty[hidden] { display: none; }
    .empty button { margin-left: 0.5rem; border: 1px solid var(--control-line); background: var(--surface); color: var(--text); }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
      gap: 1.25rem;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .card-head { display: flex; justify-content: space-between; align-items: baseline; gap: 0.75rem; flex-wrap: wrap; }
    .card-head h2 { margin: 0; font-size: 1.2rem; }
    .card-head h2 a { color: inherit; text-decoration: none; }
    .card-head h2 a:hover { color: var(--accent); }
    .meta { font-size: 0.78rem; color: var(--muted); white-space: normal; }
    .pkg { margin: 0; font-size: 0.82rem; color: var(--muted); }
    .desc { margin: 0; font-size: 0.92rem; color: var(--text); flex: 1; }
    .pills { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .pill {
      font-size: 0.76rem;
      padding: 0.22rem 0.55rem;
      border-radius: 999px;
      border: 1px solid var(--border);
      color: var(--text);
      text-decoration: none;
    }
    .pill:hover { border-color: var(--accent); color: var(--accent); }
    .card-foot { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; padding-top: 0.7rem; border-top: 1px solid var(--border); font-size: 0.88rem; }
    .filters select, .filters button, .empty button, .primary {
      box-shadow: var(--control-shadow);
      transition: background-color 150ms, border-color 150ms;
    }
    .filters button, .empty button, .primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 2.125rem;
      padding: 0.375rem 0.75rem;
      border-radius: 6px;
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 500;
      line-height: 1.4;
      cursor: pointer;
    }
    .filters button:enabled:hover, .filters select:hover, .empty button:hover { background: var(--control-hover); }
    .primary {
      background: linear-gradient(rgb(255 255 255 / 1.5%), rgb(0 0 0 / 1%)) var(--primary-solid);
      color: var(--primary-ink);
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 14%), var(--control-shadow);
      text-decoration: none;
    }
    .primary:hover { background-color: var(--primary-hover); }
    .secondary { color: var(--muted); text-decoration: underline; text-underline-offset: 0.18em; }
    .secondary:hover { color: var(--accent); }
    @media (pointer: coarse) {
      .filters input, .filters select { min-height: 44px; font-size: 1rem; }
      .filters button, .empty button { min-height: 44px; }
      .pill, .primary, .secondary { display: inline-flex; align-items: center; min-height: 44px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .filters select, .filters button, .empty button, .primary { transition: none; }
    }
    :focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>LinearBits Courses</h1>
      <p>Static Study Suites, interactive workbenches, flashcards, mock exams, and runnable labs built from <code>linear-courses</code> (${courses.length} courses). <a class="secondary" href="${escapeHtml(appOrigin)}/learn" target="_blank" rel="noreferrer">Open LinearBits Learn ↗</a></p>
    </header>
    <div class="filters" role="search" hidden>
      <input type="search" aria-label="Search courses" placeholder="Search courses" aria-controls="courses" />
      <select aria-label="Study tool" aria-controls="courses">
        <option value="">All study tools</option>
        ${QUICK_LINKS.slice(1).map(([label, file]) => `<option value="${file}">${label}</option>`).join('')}
      </select>
      <button type="button" disabled>Clear filters</button>
      <output role="status"></output>
    </div>
    <section class="grid" id="courses">
${cards}
    </section>
    <p class="empty" role="status" hidden>No courses match your current filters. <button type="button">Clear filters</button></p>
    <footer>
      <a class="secondary" href="${escapeHtml(source)}">LinearBits Courses source</a>
      · <a class="secondary" href="LICENSE-MAP.md">Code, lesson and artwork licenses</a>
      · <a class="secondary" href="NOTICE">Attribution</a>
    </footer>
  </main>
${renderHubSearchScript()}
</body>
</html>
`;
}
