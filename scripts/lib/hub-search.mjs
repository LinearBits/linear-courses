import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCourseMatcher, indexCourseDocuments } from './course-search.mjs';
export { oramaTolerance } from './course-search.mjs';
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
  return indexCourseDocuments(courses.map(courseSearchDocument));
}

export function searchCoursesWithOrama(courses, rawQuery, { limit = courses.length } = {}) {
  if (limit <= 0) return [];
  if (!String(rawQuery ?? '').trim()) return courses.slice(0, limit);
  return createCourseMatcher(courses, courseSearchDocument)(rawQuery, limit);
}

/**
 * Minified browser IIFE defining `__LINEAR_COURSES_ORAMA__` for matching course cards
 * so the static preview hub HTML stays self-contained offline and under `file://`.
 */
export function bundleHubOramaBanner() {
  if (cachedVendorBanner !== undefined) return cachedVendorBanner;
  const result = esbuild.buildSync({
    stdin: {
      contents: 'export { createCourseMatcher } from "./scripts/lib/course-search.mjs";',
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
    const empty = document.querySelector('.empty');
    const emptyReset = empty ? empty.querySelector('button') : null;
    const courses = [...document.querySelectorAll('.card')];
    const tools = new Set();
    const courseTools = new Map();
    for (const course of courses) {
      const available = new Set();
      for (const link of course.querySelectorAll('.pill')) {
        const file = link.getAttribute('href').split('/').pop();
        available.add(file);
        tools.add(file);
      }
      courseTools.set(course, available);
    }
    for (const option of [...tool.options]) {
      if (option.value && !tools.has(option.value)) option.remove();
    }
    const matchCourses = __LINEAR_COURSES_ORAMA__.createCourseMatcher(courses, course => ({
      slug: course.dataset.slug,
      title: course.querySelector('h2').textContent || '',
      pkg: course.querySelector('.pkg').textContent || '',
      description: course.querySelector('.desc').textContent || '',
    }));
    function filterCourses() {
      const query = search.value.trim().toLowerCase();
      const matched = new Set(matchCourses(query));
      let count = 0;
      courses.forEach((course) => {
        const show = matched.has(course) && (!tool.value || courseTools.get(course).has(tool.value));
        if (course.hidden === show) course.hidden = !show;
        if (show) count++;
      });
      output.textContent = count + ' of ' + courses.length + ' courses';
      if (empty) empty.hidden = count > 0;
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
    function resetFilters() {
      search.value = tool.value = '';
      filterCourses();
      search.focus();
    }
    clear.addEventListener('click', resetFilters);
    if (emptyReset) emptyReset.addEventListener('click', resetFilters);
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
