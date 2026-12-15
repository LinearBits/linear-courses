import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { designPracticeRenderer } from './design-practice.mjs';

const base = new URL('..', import.meta.url);
export const root = fileURLToPath(base);
const read = (path) => JSON.parse(readFileSync(new URL(path, base), 'utf8'));

export function loadTrackReview() {
  const navigation = read('src/navigation.json');
  const references = read('preview-references.json');
  const review = read('src/review.json');
  const links = read('problem-review-references.json');
  const problems = { ...links.referenceLabels, ...read('problem-references.json') };
  const animations = read('src/practice/animations.json');
  const memoryCards = read('src/practice/memory-cards-design.json');
  const primaryAnimationIds = new Set(review.problems.flatMap(({ animationIds }) => animationIds));
  const supplemental = read('src/practice/atlas.json').filter(
    ({ id }) => !primaryAnimationIds.has(id),
  );
  const atlasSection = 'design-atlas-references';
  const previewCourses = references.courses.map((course) => ({
    ...course,
    topics: [
      ...course.topics,
      {
        id: atlasSection,
        title: 'Design Atlas across courses',
        summary: 'Design problems also taught in Data Structures and Algorithms.',
        items: supplemental.map(({ id, title }) => ({ id, title, kind: 'problem' })),
      },
    ],
  }));
  return {
    ...navigation,
    categories: navigation.categories.map((category) => ({
      ...category,
      sources: category.sources.map((source) => ({
        ...source,
        topicIds: [...source.topicIds, atlasSection],
      })),
    })),
    previewCourses,
    lessons: [...read('src/lessons.json').entries, ...references.lessons],
    checkpoints: read('src/checkpoints.json').entries,
    quests: read('src/quests.json').entries,
    notebooks: read('src/notebooks.json'),
    review,
    memoryCards,
    lessonGames: read('src/practice/lesson-games.json'),
    lessonStudy: read('src/practice/lesson-study.json'),
    problems,
    toolkit: read('src/toolkit.json'),
    renderPractice: designPracticeRenderer({
      diagrams: read('src/practice/diagrams.json'),
      mermaids: read('src/practice/mermaids.json'),
      jigsaws: read('src/practice/jigsaws.json'),
      memoryCards,
      rooms: Object.assign(
        {},
        ...['a', 'b', 'c', 'featured'].map((group) =>
          read(`src/practice/memory-rooms-${group}.json`),
        ),
      ),
      quizzes: Object.fromEntries(
        [...new Set(Object.values(animations))].map((slug) => [
          slug,
          read(`src/practice/quizzes/${slug}.json`),
        ]),
      ),
      animations,
      review: { problems: [...review.problems, ...links.supplementary] },
    }),
  };
}
