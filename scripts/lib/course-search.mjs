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

export function createCourseMatcher(documents) {
  const rows = documents.map(({ slug, title, description, pkg }) => ({
    slug,
    text: [title, description, slug, pkg].join(' ').toLowerCase(),
  }));
  let db;
  return (rawQuery, limit = rows.length) => {
    const term = String(rawQuery ?? '').trim().toLowerCase();
    const slugs = new Set(rows.filter(row => row.text.includes(term)).map(row => row.slug));
    const tolerance = oramaTolerance(term);
    if (tolerance && rows.length) {
      db ??= indexCourseDocuments(documents);
      const { hits } = search(db, {
        term,
        tolerance,
        limit: Math.max(limit, rows.length),
        boost: { title: 4, slug: 3, pkg: 2, description: 1 },
      });
      for (const hit of hits) slugs.add(hit.document.slug);
    }
    return [...slugs].slice(0, limit);
  };
}
