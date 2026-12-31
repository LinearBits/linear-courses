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
  const rows = courses.map((course, index) => {
    const document = documentFor(course);
    const { title, description, slug, pkg } = document;
    return {
      key: String(index),
      course,
      document,
      text: [title, description, slug, pkg].join(' ').toLowerCase(),
    };
  });
  const byKey = new Map(rows.map(row => [row.key, row.course]));
  let db;
  return (rawQuery, limit = rows.length) => {
    if (limit <= 0 || !rows.length) return [];
    const term = String(rawQuery ?? '').trim().toLowerCase();
    const matchedKeys = new Set();
    for (const row of rows) {
      if (row.text.includes(term)) matchedKeys.add(row.key);
    }
    const tolerance = oramaTolerance(term);
    if (tolerance) {
      if (!db) {
        db = create({
          schema: {
            key: 'string',
            slug: 'string',
            title: 'string',
            description: 'string',
            pkg: 'string',
          },
        });
        insertMultiple(db, rows.map(row => ({ key: row.key, ...row.document })));
      }
      const { hits } = search(db, {
        term,
        tolerance,
        limit: Math.max(limit, rows.length),
        boost: { title: 4, slug: 3, pkg: 2, description: 1 },
      });
      for (const { document } of hits) {
        matchedKeys.add(document.key);
      }
    }
    return [...matchedKeys].slice(0, limit).map(key => byKey.get(key));
  };
}
