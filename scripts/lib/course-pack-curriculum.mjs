const json = (value) => JSON.stringify(value);

export function renderCurriculum({
  name,
  id,
  courseId,
  topicId,
  lessonId,
  checkpointId,
  language,
  lessonStdout,
}) {
  return `import type { PackCurriculum } from '@linearbits/sdk/plugin';
import { withCoursePractice } from '@linearbits/sdk/course-practice';
import { introBook, introLessonCode } from './books/intro.js';
import { practice } from './practice.js';
import { practiceReferences } from './practiceReferences.js';
import { PACK_ID, PACK_VERSION } from './version.js';

const baseCurriculum: PackCurriculum = {
  packId: PACK_ID,
  version: PACK_VERSION,
  courses: [
    {
      id: ${json(courseId)},
      title: ${json(`${name} Foundations`)},
      summary: 'Core mental models, runnable labs, and verified checkpoints.',
      topics: [
        {
          id: ${json(topicId)},
          title: 'Getting Started',
          summary: 'Trace a single state transition and verify it in the runnable lab.',
          lessons: [
            {
              id: ${json(lessonId)},
              title: 'First Verified Lab',
              summary: 'Predict the output of a minimal program before running it.',
              estimatedMinutes: 10,
              contentVersion: '1.0.0',
              learningObjectives: ['Predict and verify standard output on a minimal runnable lab.'],
              book: introBook,
              blocks: [
                {
                  kind: 'prose',
                  text: 'Every lesson in this course pairs a concrete mental model with a small runnable program so you can test predictions immediately.',
                },
                {
                  kind: 'callout',
                  tone: 'warn',
                  title: 'Watch out',
                  text: 'Avoid changing multiple lines before you know which line controls the output delimiter.',
                },
                {
                  kind: 'list',
                  items: [
                    'State the input and expected output before running.',
                    'Change one expression at a time and re-verify.',
                  ],
                },
                {
                  kind: 'heading',
                  level: 2,
                  text: 'Run and verify the starter lab',
                },
                {
                  kind: 'code',
                  lang: ${json(language)},
                  code: introLessonCode,
                  run: {
                    expectedStdout: ${json(lessonStdout)},
                    challenge: 'Change the status word and predict the exact output before running.',
                  },
                },
                {
                  kind: 'keyPoints',
                  points: [
                    'Small runnable labs turn abstract rules into observable state transitions.',
                    'Every lesson book ships definition, anatomy, comic, quiz, animation, doodles, and practice.',
                  ],
                },
              ],
            },
          ],
          problems: [],
          checkpoints: [
            {
              id: ${json(checkpointId)},
              title: 'Getting Started Checkpoint',
              contentVersion: '1.0.0',
              prereqs: [${json(lessonId)}],
              questions: [
                {
                  id: ${json(`${checkpointId}-q1`)},
                  prompt: 'What is the recommended workflow for each runnable lesson lab?',
                  explain:
                    'Predicting first exposes gaps in your mental model before you rely on trial and error.',
                  choices: [
                    {
                      id: 'a',
                      label: 'Predict the output, run the lab, and compare stdout against your mental model',
                      correct: true,
                    },
                    { id: 'b', label: 'Randomize lines until output changes', correct: false },
                    { id: 'c', label: 'Skip reading the warning callout', correct: false },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default withCoursePractice(baseCurriculum, practice, practiceReferences, ${json(language)});
`;
}
