import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DISPLAY_TITLES } from './courses.mjs';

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

      return `      <article class="card">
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
  <meta name="theme-color" content="#fcfcfc" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#171717" media="(prefers-color-scheme: dark)" />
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
      --bg: light-dark(#fcfcfc, #171717);
      --surface: light-dark(#ffffff, #1f1f1f);
      --border: light-dark(#e6e6e6, #2e2e2e);
      --text: light-dark(#171717, #f2f2f2);
      --muted: light-dark(#525252, #b4b4b4);
      --accent: light-dark(#06734d, #3ecf8e);
      --accent-ink: light-dark(#ffffff, #09271a);
      --accent-hover: light-dark(#066746, #6cdda8);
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
      min-height: 2.5rem;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 0.5rem;
      font: inherit;
    }
    .filters input { flex: 1 1 16rem; min-width: 0; }
    .filters select { max-width: 100%; }
    .filters button { cursor: pointer; color: var(--accent); }
    .filters button:disabled { cursor: default; color: var(--muted); }
    .filters output { color: var(--muted); font-size: 0.875rem; }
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
    .primary { background: var(--accent); color: var(--accent-ink); border-radius: 6px; padding: 0.3rem 0.65rem; font-weight: 600; text-decoration: none; }
    .primary:hover { background: var(--accent-hover); }
    .secondary { color: var(--muted); text-decoration: underline; text-underline-offset: 0.18em; }
    .secondary:hover { color: var(--accent); }
    @media (pointer: coarse) {
      .pill, .primary, .secondary { display: inline-flex; align-items: center; min-height: 44px; }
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
    <footer>
      <a class="secondary" href="${escapeHtml(source)}">LinearBits Courses source</a>
      · <a class="secondary" href="LICENSE-MAP.md">Code, lesson and artwork licenses</a>
      · <a class="secondary" href="NOTICE">Attribution</a>
    </footer>
  </main>
  <script>
    const filters = document.querySelector('.filters');
    const search = filters.querySelector('input');
    const tool = filters.querySelector('select');
    const output = filters.querySelector('output');
    const clear = filters.querySelector('button');
    const courses = [...document.querySelectorAll('.card')];
    const tools = new Set(courses.flatMap(course =>
      [...course.querySelectorAll('.pill')].map(link => link.getAttribute('href').split('/').pop())
    ));
    for (const option of [...tool.options]) {
      if (option.value && !tools.has(option.value)) option.remove();
    }
    function filterCourses() {
      const query = search.value.trim().toLowerCase();
      let count = 0;
      for (const course of courses) {
        const text = course.querySelector('h2').textContent + ' ' + course.querySelector('.desc').textContent;
        const hasTool = !tool.value || course.querySelector('.pill[href$="/' + tool.value + '"]');
        course.hidden = !text.toLowerCase().includes(query) || !hasTool;
        if (!course.hidden) count++;
      }
      output.textContent = count + ' of ' + courses.length + ' courses';
      clear.disabled = !search.value && !tool.value;
      const url = new URL(location.href);
      for (const [key, value] of [['q', search.value.trim()], ['tool', tool.value]]) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      if (location.protocol !== 'file:' && url.href !== location.href) {
        history.replaceState(history.state, '', url);
      }
    }
    function restoreFilters() {
      const params = new URLSearchParams(location.search);
      search.value = params.get('q') || '';
      const selected = params.get('tool');
      tool.value = [...tool.options].some(option => option.value === selected) ? selected : '';
      filterCourses();
    }
    clear.addEventListener('click', () => {
      search.value = tool.value = '';
      filterCourses();
      search.focus();
    });
    search.addEventListener('input', filterCourses);
    tool.addEventListener('change', filterCourses);
    search.addEventListener('keydown', event => {
      if (event.key !== 'Enter' || event.isComposing) return;
      const first = courses.find(course => !course.hidden);
      if (!first) return;
      const link = tool.value ? '.pill[href$="/' + tool.value + '"]' : '.primary';
      first.querySelector(link).focus();
    });
    window.addEventListener('pageshow', restoreFilters);
    window.addEventListener('popstate', restoreFilters);
    restoreFilters();
    filters.hidden = false;
  </script>
</body>
</html>
`;
}
