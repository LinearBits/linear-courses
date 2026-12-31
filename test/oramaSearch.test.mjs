import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import { searchCoursesWithOrama } from '../scripts/lib/hub-search.mjs';
import { renderHubHtml } from '../scripts/lib/preview-html.mjs';

const SAMPLE_COURSES = [
  {
    slug: 'algorithms',
    title: 'Algorithms',
    version: '1.0.0',
    isTs: false,
    packageName: '@linearbits/course-algorithms',
    description: 'Sorting, graphs, dynamic programming, and greedy proof patterns.',
    homepage: 'https://linearbits.com/learn/map/algorithms',
  },
  {
    slug: 'design',
    title: 'System Design',
    version: '1.6.0',
    isTs: true,
    packageName: '@linearbits/course-design',
    description: 'Distributed systems, consistent hashing, rate limiters, and SLOs.',
    homepage: 'https://linearbits.com/learn/map/design',
  },
  {
    slug: 'go',
    title: 'Go (Micro)',
    version: '1.0.0',
    isTs: false,
    packageName: '@linearbits/course-go',
    description: 'Go slices, goroutines, channels, and standard library drills.',
    homepage: 'https://linearbits.com/learn/map/go',
  },
];

test('Orama hub search handles typos and preserves exact prefix hits', () => {
  assert.deepEqual(
    searchCoursesWithOrama(SAMPLE_COURSES, 'goroutines').map((c) => c.slug),
    ['go'],
  );
  assert.equal(searchCoursesWithOrama(SAMPLE_COURSES, 'algrithms')[0]?.slug, 'algorithms');
  assert.equal(searchCoursesWithOrama(SAMPLE_COURSES, 'distributd systms')[0]?.slug, 'design');
});

test('returns the matching original course when titles share a slug or lack one', () => {
  const linked = { slug: 'shared', title: 'Linear Algebra', description: 'Matrices' };
  const other = { slug: 'shared', title: 'Rendering', description: 'Shaders' };
  const draft = { title: 'Draft Navigation', description: 'Waypoints' };
  assert.equal(searchCoursesWithOrama([linked, other, draft], 'Linear Algebra')[0], linked);
  assert.equal(searchCoursesWithOrama([linked, other, draft], 'Draft Navigation')[0], draft);
  assert.deepEqual(searchCoursesWithOrama([linked, other, draft], 'shared'), [linked, other]);
  assert.deepEqual(searchCoursesWithOrama([linked, other, draft], 'Linear Algbra'), [linked]);
  assert.deepEqual(searchCoursesWithOrama([linked, other, draft], '', { limit: 0 }), []);
  assert.deepEqual(searchCoursesWithOrama([linked, other, draft], '', { limit: 1 }), [linked]);
  assert.deepEqual(searchCoursesWithOrama([linked, other, draft], 'shared', { limit: -1 }), []);
});

test('rendered hub script filters cards via Orama typo tolerance and tool facet', () => {
  const courses = SAMPLE_COURSES.map(course =>
    course.slug === 'go' ? { ...course, slug: 'concurrency-handbook' } : course);
  const html = renderHubHtml(courses, {
    hasPreviewPage: (course, file) =>
      file === 'index.html' || (course.slug === 'design' && file === 'workbench.html') || file === 'flashcards.html',
  });
  assert.match(html, /__LINEAR_COURSES_ORAMA__/);
  const scriptMatch = html.match(/<script>\s*([\s\S]*?)\s*<\/script>\s*<\/body>/);
  assert.ok(scriptMatch, 'expected inline hub filter script');

  const listeners = new Map();
  const makeCard = (course) => {
    const h2 = { textContent: course.title };
    const pkg = { textContent: course.packageName };
    const desc = { textContent: course.description };
    const pills = [
      { getAttribute: () => `./${course.slug}/flashcards.html` },
      ...(course.slug === 'design'
        ? [{ getAttribute: () => `./${course.slug}/workbench.html` }]
        : []),
    ];
    return {
      slug: course.slug,
      dataset: { slug: course.slug },
      hidden: false,
      querySelector(sel) {
        if (sel === 'h2') return h2;
        if (sel === '.pkg') return pkg;
        if (sel === '.desc') return desc;
        if (sel === '.pill[href$="/workbench.html"]') {
          return pills.find((p) => p.getAttribute().endsWith('/workbench.html')) || null;
        }
        if (sel === '.pill[href$="/flashcards.html"]') {
          return pills.find((p) => p.getAttribute().endsWith('/flashcards.html')) || null;
        }
        return { focus() {} };
      },
      querySelectorAll(sel) {
        return sel === '.pill' ? pills : [];
      },
    };
  };

  const cards = courses.map(makeCard);
  const searchEl = {
    value: '',
    listeners: {},
    addEventListener(ev, fn) {
      this.listeners[ev] = fn;
    },
    focus() {},
  };
  const toolEl = {
    value: '',
    options: [
      { value: '', remove() {} },
      { value: 'flashcards.html', remove() {} },
      { value: 'workbench.html', remove() {} },
    ],
    addEventListener() {},
  };
  const outputEl = { textContent: '' };
  const clearEl = { disabled: true, listeners: {}, addEventListener(ev, fn) { this.listeners[ev] = fn; } };
  const emptyResetEl = { listeners: {}, addEventListener(ev, fn) { this.listeners[ev] = fn; } };
  const emptyEl = {
    hidden: true,
    querySelector(sel) {
      return sel === 'button' ? emptyResetEl : null;
    },
  };
  const filtersEl = {
    hidden: true,
    querySelector(sel) {
      if (sel === 'input') return searchEl;
      if (sel === 'select') return toolEl;
      if (sel === 'output') return outputEl;
      if (sel === 'button') return clearEl;
      return null;
    },
  };
  const windowObj = {
    addEventListener(ev, fn) {
      listeners.set(ev, fn);
    },
  };
  const sandbox = {
    URL,
    URLSearchParams,
    Set,
    String,
    Boolean,
    Array,
    Math,
    Object,
    Map,
    Error,
    TypeError,
    RegExp,
    JSON,
    console,
    setTimeout,
    clearTimeout,
    location: { href: 'https://courses.linearbits.com/', search: '', protocol: 'https:' },
    history: { state: null, replaceState() {} },
    window: windowObj,
    document: {
      querySelector(sel) {
        if (sel === '.filters') return filtersEl;
        if (sel === '.empty') return emptyEl;
        return null;
      },
      querySelectorAll(sel) {
        return sel === '.card' ? cards : [];
      },
    },
  };
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  vm.runInNewContext(scriptMatch[1], sandbox);
  assert.equal(filtersEl.hidden, false);

  searchEl.value = 'algrithms';
  searchEl.listeners.input();
  assert.deepEqual(
    cards.filter((c) => !c.hidden).map((c) => c.slug),
    ['algorithms'],
  );
  assert.equal(outputEl.textContent, '1 of 3 courses');

  searchEl.value = 'goroutines';
  searchEl.listeners.input();
  assert.deepEqual(
    cards.filter((c) => !c.hidden).map((c) => c.slug),
    ['concurrency-handbook'],
  );
  searchEl.value = 'concurrency-handbook';
  searchEl.listeners.input();
  assert.deepEqual(cards.filter(card => !card.hidden).map(card => card.slug),
    searchCoursesWithOrama(courses, searchEl.value).map(course => course.slug));
  assert.match(html, /data-slug="concurrency-handbook"/);

  assert.match(html, /<p class="empty" role="status" hidden>/);
  let focused = false;
  searchEl.focus = () => { focused = true; };
  searchEl.value = 'zzzz-no-course-xyz';
  searchEl.listeners.input();
  assert.equal(emptyEl.hidden, false);
  assert.equal(outputEl.textContent, '0 of 3 courses');
  emptyResetEl.listeners.click();
  assert.equal(searchEl.value, '');
  assert.equal(toolEl.value, '');
  assert.equal(emptyEl.hidden, true);
  assert.equal(outputEl.textContent, '3 of 3 courses');
  assert.equal(focused, true);
});
