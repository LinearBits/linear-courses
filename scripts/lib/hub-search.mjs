import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { create, insertMultiple, search } from '@orama/orama';
import esbuild from 'esbuild';
import { DISPLAY_TITLES } from './courses.mjs';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
let cachedVendorBanner;

export function courseSearchDocument(course) {
  const title = course.title ?? DISPLAY_TITLES[course.slug] ?? course.slug;
  return {
    slug: String(course.slug ?? ''),
    title: String(title),
    description: String(course.description ?? ''),
    pkg: String(course.packageName ?? ''),
  };
}

export function createCourseSearchIndex(courses) {
  const db = create({
    schema: {
      slug: 'string',
      title: 'string',
      description: 'string',
      pkg: 'string',
    },
  });
  if (courses.length > 0) {
    insertMultiple(db, courses.map(courseSearchDocument));
  }
  return db;
}

export function oramaTolerance(query) {
  const len = String(query ?? '').trim().length;
  if (len >= 7) return 2;
  if (len >= 4) return 1;
  return 0;
}

export function searchCoursesWithOrama(courses, rawQuery, { limit = courses.length } = {}) {
  const q = String(rawQuery ?? '').trim().toLowerCase();
  if (!q) return [...courses];
  const bySlug = new Map(courses.map((course) => [course.slug, course]));
  const matched = new Map();

  for (const course of courses) {
    const doc = courseSearchDocument(course);
    const haystack = `${doc.title} ${doc.description} ${doc.slug} ${doc.pkg}`.toLowerCase();
    if (haystack.includes(q)) matched.set(course.slug, course);
  }

  if (q.length >= 4 && courses.length > 0) {
    const db = createCourseSearchIndex(courses);
    const res = search(db, {
      term: q,
      tolerance: oramaTolerance(q),
      limit: Math.max(limit, courses.length),
      boost: { title: 4, slug: 3, pkg: 2, description: 1 },
    });
    for (const hit of res.hits) {
      const course = bySlug.get(hit.document.slug);
      if (course && !matched.has(course.slug)) {
        matched.set(course.slug, course);
      }
    }
  }

  return [...matched.values()].slice(0, limit);
}

/**
 * Minified browser IIFE defining `__LINEAR_COURSES_ORAMA__` (`create`, `insertMultiple`, `search`)
 * so the static preview hub HTML stays self-contained offline and under `file://`.
 */
export function bundleHubOramaBanner() {
  if (cachedVendorBanner !== undefined) return cachedVendorBanner;
  const result = esbuild.buildSync({
    stdin: {
      contents: 'export { create, insertMultiple, search } from "@orama/orama";',
      resolveDir: PACKAGE_ROOT,
      loader: 'js',
    },
    bundle: true,
    write: false,
    format: 'iife',
    globalName: '__LINEAR_COURSES_ORAMA__',
    minify: true,
    platform: 'browser',
  });
  cachedVendorBanner = result.outputFiles[0].text.replaceAll('</script', '<\\/script');
  return cachedVendorBanner;
}

export function renderHubSearchScript() {
  return `  <script>
    (() => {
    ${bundleHubOramaBanner()}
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
    const oramaApi = typeof __LINEAR_COURSES_ORAMA__ === 'object' ? __LINEAR_COURSES_ORAMA__ : null;
    const oramaDb = oramaApi ? oramaApi.create({
      schema: { key: 'string', title: 'string', pkg: 'string', description: 'string' },
    }) : null;
    if (oramaApi && oramaDb) {
      oramaApi.insertMultiple(oramaDb, courses.map((course, idx) => ({
        key: String(idx),
        title: course.querySelector('h2').textContent || '',
        pkg: course.querySelector('.pkg').textContent || '',
        description: course.querySelector('.desc').textContent || '',
      })));
    }
    function oramaMatches(query) {
      if (!oramaApi || !oramaDb || query.length < 4) return null;
      const tolerance = query.length >= 7 ? 2 : 1;
      const res = oramaApi.search(oramaDb, {
        term: query,
        tolerance,
        limit: courses.length,
        boost: { title: 4, pkg: 2, description: 1 },
      });
      return new Set(res.hits.map(hit => hit.document.key));
    }
    function filterCourses() {
      const query = search.value.trim().toLowerCase();
      const fuzzyKeys = query ? oramaMatches(query) : null;
      let count = 0;
      courses.forEach((course, idx) => {
        const text = (
          course.querySelector('h2').textContent +
          ' ' +
          course.querySelector('.pkg').textContent +
          ' ' +
          course.querySelector('.desc').textContent
        ).toLowerCase();
        const hasTool = !tool.value || course.querySelector('.pill[href$="/' + tool.value + '"]');
        const textMatch = !query || text.includes(query) || Boolean(fuzzyKeys && fuzzyKeys.has(String(idx)));
        course.hidden = !textMatch || !hasTool;
        if (!course.hidden) count++;
      });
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
    })();
  </script>`;
}
