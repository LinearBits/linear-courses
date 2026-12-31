import { create, insertMultiple, search } from '@orama/orama';

export function indexCourseDocuments(documents) {
  const db = create({
    schema: { slug: 'string', title: 'string', description: 'string', pkg: 'string' },
  });
  if (documents.length) insertMultiple(db, documents);
  return db;
}

export function oramaTolerance(query) {
  const length = String(query ?? '').trim().length;
  if (length >= 7) return 2;
  if (length >= 4) return 1;
  return 0;
}

export function createCourseMatcher(courses, documentFor) {
  const rows = courses.map(course => {
    const document = documentFor(course);
    const { title, description, slug, pkg } = document;
    return { course, document, text: [title, description, slug, pkg].join(' ').toLowerCase() };
  });
  const bySlug = new Map(rows.map(row => [row.document.slug, row.course]));
  let db;
  return (rawQuery, limit = rows.length) => {
    const term = String(rawQuery ?? '').trim().toLowerCase();
    const matches = new Map();
    for (const row of rows) {
      if (row.text.includes(term)) matches.set(row.document.slug, row.course);
    }
    const tolerance = oramaTolerance(term);
    if (tolerance && rows.length) {
      db ??= indexCourseDocuments(rows.map(row => row.document));
      const { hits } = search(db, {
        term,
        tolerance,
        limit: Math.max(limit, rows.length),
        boost: { title: 4, slug: 3, pkg: 2, description: 1 },
      });
      for (const { document } of hits) {
        if (!matches.has(document.slug)) matches.set(document.slug, bySlug.get(document.slug));
      }
    }
    return [...matches.values()].slice(0, limit);
  };
}
