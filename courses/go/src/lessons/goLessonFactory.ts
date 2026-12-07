import type { LessonBlock, LessonDef } from '../types.js';

export interface GoTinyTopic {
  id: string;
  title: string;
  summary: string;
  lessonIds: string[];
}

export type GoTinyTopicMeta = Omit<GoTinyTopic, 'lessonIds'>;
export type GoTinyFoundationATopic = GoTinyTopic;
export type GoTinyFoundationBTopic = GoTinyTopic;
export type GoTinyLessonTopic = GoTinyTopic;

export interface GoTinyLessonSpec {
  id: string;
  topicId: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  tags: string[];
  intro: string;
  syntax: Array<[string, string]>;
  code: string;
  expectedStdout: string;
  challenge?: string;
  seenIn: string;
  variations: string[];
  warning?: string;
  keyPoints: string[];
  extraCode?: {
    id: string;
    caption: string;
    code: string;
  };
}

/** Converts a compact Go lesson spec into Linear Pad notebook lesson blocks. */
export function buildGoLessonBlocks(spec: GoTinyLessonSpec): LessonBlock[] {
  return [
    { kind: 'prose', text: spec.intro },
    { kind: 'heading', level: 2, text: 'Syntax you will recognize' },
    {
      kind: 'table',
      withHeadings: true,
      rows: [['Go shape', 'Meaning'], ...spec.syntax],
    },
    { kind: 'heading', level: 2, text: 'Run the smallest complete version' },
    {
      kind: 'code',
      id: `${spec.id}-lab`,
      lang: 'go',
      code: spec.code,
      caption: `${spec.title} · runnable Go`,
      run: {
        expectedStdout: spec.expectedStdout,
        ...(spec.challenge !== undefined ? { challenge: spec.challenge } : {}),
      },
    },
    {
      kind: 'callout',
      tone: 'note',
      title: 'Where this appears',
      text: `This exact family of lines recurs in ${spec.seenIn}.`,
    },
    { kind: 'heading', level: 2, text: 'Variations in the solution bank' },
    { kind: 'list', items: spec.variations },
    ...(spec.extraCode
      ? ([
          {
            kind: 'code',
            id: spec.extraCode.id,
            lang: 'go',
            code: spec.extraCode.code,
            caption: spec.extraCode.caption,
          },
        ] satisfies LessonBlock[])
      : []),
    ...(spec.warning
      ? ([
          {
            kind: 'callout',
            tone: 'warn',
            title: 'Semantic trap',
            text: spec.warning,
          },
        ] satisfies LessonBlock[])
      : []),
    { kind: 'keyPoints', points: spec.keyPoints },
  ];
}

export function buildGoTinyLessons(specs: readonly GoTinyLessonSpec[]): LessonDef[] {
  return specs.map((spec) => ({
    id: spec.id,
    title: spec.title,
    summary: spec.summary,
    estimatedMinutes: spec.estimatedMinutes,
    tags: spec.tags,
    blocks: buildGoLessonBlocks(spec),
  }));
}

export function buildGoTinyTopics(
  meta: readonly GoTinyTopicMeta[],
  specs: readonly GoTinyLessonSpec[],
): GoTinyTopic[] {
  return meta.map((topic) => ({
    ...topic,
    lessonIds: specs.filter((spec) => spec.topicId === topic.id).map((spec) => spec.id),
  }));
}

export function buildGoTinySection(chapters: readonly {
  topic: GoTinyTopicMeta;
  lessons: readonly GoTinyLessonSpec[];
}[]) {
  const specs = chapters.flatMap(({ lessons }) => lessons);
  return {
    lessons: buildGoTinyLessons(specs),
    topics: buildGoTinyTopics(chapters.map(({ topic }) => topic), specs),
  };
}
