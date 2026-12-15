import { readFileSync } from 'node:fs';
import { isMainModule } from '@linearbits/sdk/course-cli';

/**
 * Shared factory for the Algorithm Patterns course lessons. The block order is
 * load-bearing: the notebook skin intercepts the index-0 prose (definition box),
 * the `* shape` table (anatomy + cheat sheet), the warn callout (comic), and the
 * keyPoints block (quiz) — see notebook/NotebookLessonView.tsx. The heading before
 * the runnable code block is the book-spread partition break.
 *
 * @typedef {object} PatternStudioLessonSpec
 * @property {string} id
 * @property {string} title
 * @property {string} summary
 * @property {number} estimatedMinutes
 * @property {string[]} tags
 * @property {string} intro Index-0 prose: the "recognize it" hook. Feeds the notebook definition box.
 * @property {string} invariant The one invariant that makes the pattern correct.
 * @property {Array<[string, string]>} shapeRows [term, meaning] rows under the ['Pattern shape', 'Meaning'] header.
 * @property {string} code Self-contained runnable Go program (package main).
 * @property {string} expectedStdout Exact stdout of `code` — verified by running it.
 * @property {string} challenge
 * @property {string} seenIn Real-world systems where the pattern shows up.
 * @property {string[]} variations
 * @property {string} warning The classic trap — also becomes the notebook comic's moral.
 * @property {string} interviewTip
 * @property {string[]} keyPoints
 * @property {string} [taughtIn] Where the topic courses teach this pattern step by step (E19 cross-link).
 * @property {{ itemId: string, note: string }} [practice] One existing library problem to practise on (E5).
 */

/**
 * @param {PatternStudioLessonSpec} spec
 */
function blocksFor(spec) {
  return [
    { kind: 'prose', text: spec.intro },
    { kind: 'callout', tone: 'remember', title: 'The invariant', text: spec.invariant },
    { kind: 'heading', level: 2, text: 'The shape you will recognize' },
    {
      kind: 'table',
      withHeadings: true,
      rows: [
        ['Pattern shape', 'Meaning'],
        ...spec.shapeRows.map(([shape, meaning]) => [shape, meaning]),
      ],
    },
    { kind: 'heading', level: 2, text: 'Run the canonical move' },
    {
      kind: 'code',
      id: `${spec.id}-lab`,
      lang: 'go',
      code: spec.code,
      caption: `${spec.title} · runnable Go`,
      run: {
        expectedStdout: spec.expectedStdout,
        challenge: spec.challenge,
      },
    },
    { kind: 'callout', tone: 'note', title: 'Where this appears', text: spec.seenIn },
    { kind: 'heading', level: 2, text: 'Variations you will meet' },
    { kind: 'list', items: [...spec.variations] },
    { kind: 'callout', tone: 'warn', title: 'Watch out', text: spec.warning },
    {
      kind: 'callout',
      tone: 'remember',
      title: 'Say it in the interview',
      text: spec.interviewTip,
    },
    ...(spec.taughtIn
      ? [{ kind: 'callout', tone: 'note', title: 'Taught step by step', text: spec.taughtIn }]
      : []),
    { kind: 'keyPoints', points: [...spec.keyPoints] },
    ...(spec.practice
      ? [{ kind: 'problemRef', itemId: spec.practice.itemId, note: spec.practice.note }]
      : []),
  ];
}

/**
 * @param {PatternStudioLessonSpec} spec
 */
export function buildPatternLesson(spec) {
  return {
    id: spec.id,
    title: spec.title,
    summary: spec.summary,
    estimatedMinutes: spec.estimatedMinutes,
    tags: [...spec.tags],
    blocks: blocksFor(spec),
  };
}

if (isMainModule(import.meta.url)) {
  const [, , filename] = process.argv;
  if (!filename)
    throw new Error('Usage: node scripts/authoring/patternStudioLessons.mjs <spec.json>');
  const spec = JSON.parse(readFileSync(filename, 'utf8'));
  process.stdout.write(JSON.stringify(buildPatternLesson(spec), null, 2) + '\n');
}
