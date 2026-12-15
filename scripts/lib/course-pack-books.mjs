const json = (value) => JSON.stringify(value);

export function renderIntroBook({ keyword, bookTitle, problemOneId, problemTwoId, starter, clip }) {
  return `import type { PackLessonBook } from '@linearbits/sdk/plugin';

export const introLessonCode = ${json(starter.lessonCode)};

export const introBook: PackLessonBook = {
  definition: {
    keyword: ${json(keyword)},
    examples: [${json(clip(starter.anatomyLines[0].code, 32))}, ${json(`${starter.shortTag} -> ready`)}],
  },
  anatomy: {
    title: 'Lab anatomy',
    caption: 'Bind the input label cleanly before formatting standard output.',
    lines: ${JSON.stringify(starter.anatomyLines, null, 4)},
  },
  comic: {
    title: 'Predict Before You Run',
    panels: [
      {
        speaker: 'a',
        mood: 'worried',
        code: 'out = label + "ready"',
        output: ${json(`${starter.shortTag}ready`)},
        bubble: 'I edited three lines without checking the separator space!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: 'out = label + " ready"',
        output: ${json(`${starter.shortTag} ready`)},
        bubble: 'Trace the exact delimiter first, then run the lab to confirm.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'Why does each lesson pair a short mental model with a runnable lab?',
      choices: [
        'So you can predict a single state change and verify it immediately',
        'To memorize syntax tables without running code',
        'To skip edge cases during practice',
        'To avoid writing tests',
      ],
      answerIndex: 0,
      explanation:
        'Predicting the state transition before running the lab turns passive reading into active verification.',
    },
    {
      prompt: 'What should you inspect first when lab output differs from your prediction?',
      choices: [
        'Unrelated files outside the lesson',
        'The first line where the intermediate value diverged from the invariant',
        'Only the final exit status',
        'Nothing—rerun without reading stdout',
      ],
      answerIndex: 1,
      explanation:
        'Comparing the predicted value against the first diverging step pinpoints the broken assumption.',
    },
    {
      prompt: 'What role does the warning callout play in a lesson book?',
      choices: [
        'It replaces the runnable code block',
        'It disables checkpoint grading',
        'It highlights the primary boundary or formatting pitfall before practice',
        'It hides the definition box',
      ],
      answerIndex: 2,
      explanation:
        'The warning callout pairs with the two-panel comic to make the primary failure mode memorable.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Trace the banner',
    title: 'Follow label binding to stdout',
    tone: 'blue',
    body: [
      'Bind the incoming **label** in slot 0 before formatting so the raw input stays [[blue|inspectable]].',
      'Append the space-separated status token and emit the [[green|verified line]] to standard output.',
    ],
    note: 'Predict stdout before running so every run tests a concrete hypothesis.',
    scene: {
      kind: 'array',
      headline: 'Bind label, format status, emit stdout',
      rows: [{ label: 'slots', values: [${json(starter.shortTag)}, '...', ''] }],
      frames: [
        {
          hint: 'Read and bind the starter label in slot 0.',
          pointers: [{ at: 0, label: 'in', tone: 'blue' }],
          marks: [{ from: 0, tone: 'blue', style: 'ring' }],
          board: [{ label: 'step', value: 'bind', tone: 'blue' }],
          say: { text: 'Capture the raw label first.', tone: 'blue' },
        },
        {
          hint: 'Prepare the single-space status suffix in slot 1.',
          values: [[${json(starter.shortTag)}, 'rdy', '']],
          pointers: [{ at: 1, label: 'fmt', tone: 'teal' }],
          marks: [{ from: 0, to: 1, tone: 'teal', style: 'fill' }],
          board: [{ label: 'step', value: 'format', tone: 'teal' }],
        },
        {
          hint: 'Write the verified banner line to stdout.',
          values: [[${json(starter.shortTag)}, 'rdy', 'ok']],
          pointers: [{ at: 2, label: 'out', tone: 'green' }],
          marks: [{ from: 2, tone: 'green', style: 'done' }],
          board: [{ label: 'stdout', value: 'verified', tone: 'green' }],
          say: { text: 'Exact match with expectedStdout.', tone: 'green' },
        },
      ],
    },
  },
  doodles: {
    title: ${json(bookTitle)},
    kicker: 'Trace from concept and anatomy to the runnable lab.',
    steps: [
      {
        id: 'concept',
        label: 'Concept',
        title: 'Name the contract',
        tone: 'blue',
        body: ['State what enters the helper and the exact line written to stdout.'],
        scene: {
          kind: 'cards',
          cards: [
            { title: 'Keyword', tone: 'blue', lines: [${json(clip(keyword, 20))}] },
            { title: 'Output rule', tone: 'green', lines: ['label + space', 'then "ready"'] },
          ],
        },
      },
      {
        id: 'anatomy',
        label: 'Anatomy',
        title: 'Inspect the two key lines',
        tone: 'pink',
        body: ['One line binds or receives the label; the next formats and prints it.'],
        scene: {
          kind: 'cards',
          cards: [
            { title: 'Line 1', tone: 'blue', lines: ['bind input', 'keep it clean'] },
            { title: 'Line 2', tone: 'green', lines: ['join " ready"', 'write line'] },
          ],
        },
      },
      {
        id: 'trace',
        label: 'Trace',
        title: 'Step across the slots',
        tone: 'teal',
        body: ['Watch the value move from raw input to verified output.'],
        scene: {
          kind: 'array',
          rows: [{ label: 'state', values: [${json(starter.shortTag)}, 'ok'] }],
          frames: [
            { hint: 'Start with the bound label.', pointers: [{ at: 0, label: 'in', tone: 'blue' }] },
            { hint: 'Emit the formatted banner.', pointers: [{ at: 1, label: 'out', tone: 'green' }] },
          ],
        },
      },
      {
        id: 'contrast',
        label: 'Pitfall',
        title: 'Keep the delimiter explicit',
        tone: 'orange',
        body: ['Missing the space glues words together and fails exact stdout checks.'],
        scene: {
          kind: 'cards',
          cards: [
            { title: 'Missing space', tone: 'orange', lines: ['label+"ready"', 'glued words'] },
            { title: 'Explicit space', tone: 'green', lines: ['label+" ready"', 'exact match'], wins: true },
          ],
        },
      },
      {
        id: 'code',
        label: 'Code',
        title: 'Read the runnable lab',
        tone: 'green',
        body: ['Run the starter lab on the right page and test a single change.'],
        scene: {
          kind: 'code',
          code: introLessonCode,
          notes: [
            { match: ${json(starter.codeMatch)}, note: 'Emit formatted readiness line', tone: 'green' },
          ],
          cost: { time: 'O(n)', space: 'O(n)' },
        },
      },
    ],
  },
  game: 'read-write',
  similar: [${json(problemOneId)}, ${json(problemTwoId)}],
};
`;
}

export function renderPractice({ id, name, topicId, lessonId, problemOneId, problemTwoId, starter }) {
  return `import type { CoursePractice } from '@linearbits/sdk/course-practice';

export const practice: readonly CoursePractice[] = [
  {
    topicId: ${json(topicId)},
    lessonId: ${json(lessonId)},
    meta: {
      id: ${json(problemOneId)},
      title: ${json(`${name}: Readiness Banner`)},
      tags: [${json(id)}],
      difficulty: 'Easy',
      summary: 'Read a single label from stdin and print "<label> ready".',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
    statement: 'Read one trimmed label line from standard input and print the label followed by " ready".',
    sample: { stdin: ${json(`${id}\n`)}, stdout: ${json(`${id} ready\n`)} },
    trace: [
      {
        label: 'Read and trim input',
        explanation: 'Strip trailing newline whitespace so the label is clean.',
        rows: [['in', [${json(starter.shortTag)}]]],
      },
      {
        label: 'Append status suffix',
        explanation: 'Join the trimmed label with a single space and "ready".',
        rows: [['out', [${json(starter.shortTag)}, 'rdy']]],
      },
      {
        label: 'Verify stdout',
        explanation: 'Emit the completed line to standard output.',
        rows: [['done', ['ok']]],
      },
      {
        label: 'Final check',
        explanation: 'Confirm no extra spaces or missing newline remain.',
        rows: [['pass', ['1']]],
      },
    ],
    similar: [${json(problemTwoId)}],
  },
  {
    topicId: ${json(topicId)},
    lessonId: ${json(lessonId)},
    meta: {
      id: ${json(problemTwoId)},
      title: ${json(`${name}: Token Count`)},
      tags: [${json(id)}],
      difficulty: 'Easy',
      summary: 'Count whitespace-separated tokens on a single input line.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
    statement: 'Read one line from standard input and print the number of whitespace-separated words.',
    sample: { stdin: 'ready set go\\n', stdout: '3\\n' },
    trace: [
      {
        label: 'Read input line',
        explanation: 'Capture the raw line from standard input.',
        rows: [['raw', ['3w']]],
      },
      {
        label: 'Split on whitespace',
        explanation: 'Separate non-empty tokens cleanly.',
        rows: [['tok', ['w1', 'w2', 'w3']]],
      },
      {
        label: 'Measure length',
        explanation: 'Count the resulting slice or list of tokens.',
        rows: [['len', [3]]],
      },
      {
        label: 'Print count',
        explanation: 'Write the integer count followed by a newline.',
        rows: [['out', [3]]],
      },
    ],
    similar: [${json(problemOneId)}],
  },
];
`;
}
