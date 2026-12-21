# Author a course

This guide covers the content side of the repository: create a pack, add a lesson with a lab, add practice, checkpoints and flashcards, then validate and preview the result. The examples come from released packs, so you can open the named file next to this page.

- [Choose what to change](#choose-what-to-change)
- [Create a course pack](#create-a-course-pack)
- [Add a lesson to a TypeScript pack](#add-a-lesson-to-a-typescript-pack)
- [Add a lesson to a JSON track](#add-a-lesson-to-a-json-track)
- [Lesson building blocks](#lesson-building-blocks)
- [Add a practice problem](#add-a-practice-problem)
- [Add a checkpoint or a quest](#add-a-checkpoint-or-a-quest)
- [Change a flashcard, glossary term or cheat sheet](#change-a-flashcard-glossary-term-or-cheat-sheet)
- [Version your change](#version-your-change)
- [Validate and preview](#validate-and-preview)
- [Writing rules](#writing-rules)

Complete the [setup](DEVELOPMENT.md#set-up) first. For the difference between the two pack formats, see [Architecture](ARCHITECTURE.md#two-pack-formats).

## Choose what to change

| Task | Go, Java, Python | Calculus | Algorithms, Data Structures, System Design |
| --- | --- | --- | --- |
| Fix lesson text | `src/lessons/<chapter>.ts` | `src/topics/<topic>.ts` | `src/lessons.json` |
| Fix a lab | `src/lessons/<chapter>.ts` | `src/books/<lesson>.ts` | `src/lessons.json` |
| Fix a quiz question in a lesson | `src/notebooks/*.ts` | `src/books/<lesson>.ts` | `src/notebooks.json` |
| Fix an animation | `src/lessonStudy/<chapter>.ts` | `src/books/<lesson>.ts` | `src/practice/lesson-study.json` |
| Fix a practice problem | `src/practice/*.ts` and `src/practiceReferences/*.ts` | the same | Problem statements live in the host library. |
| Fix a checkpoint | `src/checkpoints/*.ts` | `src/topics/<topic>.ts` | `src/checkpoints.json` |
| Fix a workbench tool | `src/toolkit/*.ts` | `src/toolkit/*.ts` | `src/toolkit.json` |

Paths are relative to `courses/<slug>/`.

## Create a course pack

Preview the files first. A dry run writes nothing.

```sh
npm run new-course-pack -- rust-basics "Rust Basics" --lang python --dry-run
```

Run the command again without `--dry-run` to write `courses/rust-basics/`.

| Argument | Default | Meaning |
| --- | --- | --- |
| `<pack-id>` | required | Lowercase words joined by hyphens. It becomes the directory and package name. |
| `"Display Name"` | the pack ID | The title shown to learners. |
| `--section <section>` | `Programming Languages` | The section of the Learn catalog. |
| `--lang <go\|java\|python>` | `python` | The language of the starter lab and practice problems. |
| `--out <dir>` | `courses/<pack-id>` | Another output directory. |
| `--dry-run` | off | Print each file's path and contents without writing them. |

The scaffold is a small working TypeScript pack: one lesson with a complete book, two practice problems, one checkpoint, a README with a generated syllabus table, a CLI, page scripts and a test. Its IDs start with `ext-<pack-id>-`, which keeps them apart from every other pack.

Build and test it:

```sh
npm install
npm run docs:build -w @linearbits/course-rust-basics
npm test -w @linearbits/course-rust-basics
```

Four more changes bring the new pack up to the level of the released ones:

1. **Add a toolkit.** The scaffold has none, so `npm run audit` stops with "Course has no bespoke workbench toolkit attached". Create `src/toolkit.ts` with `defineCourseToolkit`, as [`courses/go/src/toolkit.ts`](../courses/go/src/toolkit.ts) does, and pass it to the CLI and page scripts.
2. **Export the study kit.** Add `./toolkit`, `./cheatsheet`, `./flashcards` and `./glossary` to `exports`, following [`courses/go/package.json`](../courses/go/package.json).
3. **Register the course in this repository.** Add its title to `DISPLAY_TITLES` in [`scripts/lib/courses.mjs`](../scripts/lib/courses.mjs) and its slug to the expected list in [`test/monorepo.test.mjs`](../test/monorepo.test.mjs).
4. **Sync the host.** From a `../linear-bits` checkout, run `npm run sync:content`, `npm --prefix web run build-pack-catalog` and `npm --prefix web run check:course-review`. The host guide covers [the rest of that work](https://github.com/LinearBits/linear-bits/blob/main/docs/EXTENDING.md#ship-a-first-party-course-pack).

## Add a lesson to a TypeScript pack

This section follows `go-tiny-channels-select`, a released lesson in the [Go pack](../courses/go/README.md). Java and Python use the same layout with their own spec types.

**1. Write the lesson spec** in [`src/lessons/concurrencyTesting.ts`](../courses/go/src/lessons/concurrencyTesting.ts). The factory in `goLessonFactory.ts` turns this compact spec into lesson blocks. This excerpt is shortened:

```ts
{
  id: 'go-tiny-channels-select',
  topicId: 'go-concurrency-testing',
  title: 'Channels hand off values; select waits on several',
  summary: 'Build a pipeline that closes its channels, …',
  estimatedMinutes: 10,
  tags: ['go', 'concurrency', 'channels', 'select', 'goroutines'],
  intro: 'A channel is a typed pipe between goroutines. …',
  syntax: [
    ['`ch := make(chan int)`', 'Unbuffered: a send waits until a receiver takes the value.'],
  ],
  code: `package main …`,
  expectedStdout: '…',
  challenge: '…',
  seenIn: '…',
  variations: ['…'],
  warning: '…',
  keyPoints: ['…'],
}
```

`code` is the lab. `expectedStdout` is what the program prints, copied from a real run. The tests compile and run every lab and compare the output exactly.

**2. Write the notebook** in `src/notebooks/`, keyed by the lesson ID. [`goTinyConcurrency.ts`](../courses/go/src/notebooks/goTinyConcurrency.ts) holds this one:

| Field | Rules |
| --- | --- |
| `definition` | A keyword and one to four short code examples. Aim for 32 characters or fewer; longer ones do not fit the box. |
| `anatomy` | A title, one to eight code lines (`code`, `note`, `tone`) with a note on at least two, and a caption. |
| `comic` | Two panels. The first shows the mistake, the second the consequence or the fix. |
| `quiz` | A `questions` list of exactly three. Each has a `prompt`, four `choices`, an `answerIndex` and an `explanation`. Do not put every answer at the same position. |

**3. Write the animation** in [`src/lessonStudy/concurrencyTesting.ts`](../courses/go/src/lessonStudy/concurrencyTesting.ts): a `game` ID and an `animation` with a scene of 2 to 16 frames. Every value in a frame must come from the real program.

**4. Set the version.** Add the lesson ID to `lessonContentVersions` in [`src/course.ts`](../courses/go/src/course.ts) with `1.0.0`.

**5. Rebuild and test.**

```sh
npm run docs:build -w @linearbits/course-go
npm test -w @linearbits/course-go
```

`docs:build` updates the syllabus table in the course README. The course tests also assert totals such as the number of lessons, so update those assertions with your addition.

In Calculus, `src/topics/` holds the lesson text and `src/books/` holds one file per lesson with its lab and study parts. The lesson fields are the same as in the scaffold's `src/curriculum.ts`. A Calculus quiz may have three to six questions with two to four choices. The [Calculus README](../courses/math/README.md#authoring) lists the other rules.

## Add a lesson to a JSON track

A JSON lesson is one record in several files that share its ID. This is where `graphs-modeling` appears in the [Algorithms pack](../courses/algorithms/README.md):

| File in `src/` | What to add |
| --- | --- |
| `lessons.json` | A record in `entries`, its position in `order` and its ID in one list in `groups`. |
| `navigation.json` | A `reading` item in the right course and topic. |
| `notebooks.json` | The definition, anatomy, comic and quiz. |
| `practice/lesson-study.json` | The `animation` and the `doodles`. |
| `practice/lesson-games.json` | The ID of the practice game that suits the topic, here `"bfs-flood"`. |
| `review.json` | A row with the lesson's `assets` and related problem IDs in `similarIds`. |

The lesson record:

```json
{
  "id": "graphs-modeling",
  "title": "Modeling a problem as a graph",
  "summary": "Spot the nodes and edges hiding inside a word problem.",
  "estimatedMinutes": 6,
  "tags": ["graphs", "bfs", "dfs"],
  "blocks": []
}
```

The navigation item:

```json
{
  "id": "graphs-modeling",
  "kind": "reading",
  "learningObjectives": [
    "Translate entities and relationships into nodes, edges, and a suitable representation."
  ]
}
```

Labs in these courses are Go and run as Go 1.16. A lab is either a complete program or a function without `main`. For a function, the test harness reads `stdin` as a JSON object of named arguments and prints the result as JSON. This lab block is from `dp-overlapping-subproblems`:

```json
{
  "kind": "code",
  "id": "lab",
  "lang": "go",
  "caption": "Naive Fibonacci recomputes small subproblems exponentially often",
  "code": "func fib(n int) int {\n\tif n < 2 {\n\t\treturn n\n\t}\n\treturn fib(n-1) + fib(n-2) // fib(n-2) is recomputed by both branches\n}",
  "run": {
    "stdin": "{\"n\":10}",
    "expectedStdout": "55",
    "challenge": "Raise `n` to 30 and watch how much longer the same call takes."
  }
}
```

Then rebuild the compiled files, refresh the README counts and test:

```sh
npm run study:build -w @linearbits/course-algorithms
(cd courses/algorithms && node test/readme-counts.test.mjs --write)
npm test -w @linearbits/course-algorithms
```

The Algorithms pack also has a generator for its Pattern Studio lessons. Run `node scripts/authoring/patternStudioLessons.mjs <spec.json>` from `courses/algorithms`. It prints the lesson record for you to add to `entries`.

## Lesson building blocks

A lesson body is a list of blocks. These kinds are available in both formats:

| Kind | Use |
| --- | --- |
| `heading` | A section title at level 2 or 3. |
| `prose` | A paragraph with inline Markdown. |
| `callout` | A `note`, `remember` or `warn` box. |
| `code` | A code sample. Add `run` to make it a lab. |
| `list`, `steps` | Bullets or an ordered procedure. |
| `table` | A comparison. |
| `keyPoints` | The closing summary. |
| `image` | An image from an HTTPS address. |
| `divider` | A break between sections. |

JSON tracks also use `problemRef`, a link to a library problem with an `itemId` and a `note`.

Doodles are the step-by-step sketches in a lesson. The Go, Java and Python packs generate them from the notebook and the lab. JSON tracks and Calculus write them by hand: use 5 to 12 steps, and end with a step that shows a code block from the same lesson word for word.

The host guide describes [how each part appears on the page](https://github.com/LinearBits/linear-bits/blob/main/docs/EXTENDING.md#the-lesson-book-standard).

## Add a practice problem

TypeScript packs own their problems. Each one has a definition and a reference solution, linked by ID. The example is `ext-go-bounded-mailbox`.

The definition in [`src/practice/concurrencyTesting.ts`](../courses/go/src/practice/concurrencyTesting.ts), shortened:

```ts
{
  topicId: 'go-concurrency-testing',
  meta: {
    id: 'ext-go-bounded-mailbox',
    title: 'Bounded Mailbox',
    difficulty: 'Easy',
    summary: 'Model a size-limited mailbox with a buffered channel and select default.',
    tags: ['go-micro', 'channels', 'select'],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(c)',
  },
  statement: '…',
  sample: { stdin: '2 8\nsend 5\n…', stdout: '5\n8\n4\nempty\ndropped 1\n' },
  trace: [
    { label: 'Make the mailbox', explanation: '…', rows: [['cap', [2]], ['dropped', [0]]] },
  ],
  similar: ['ext-go-word-tally-workers', 'ext-go-batch-checksums'],
}
```

The trace takes 4 to 11 steps in the Go, Java and Python packs, and a text value in a row holds at most four characters.

The solution goes in the matching file under `src/practiceReferences/` as `{ code, cases }`, with at least two extra cases of `stdin` and `stdout`; the Calculus tests ask for three. The course tests run the solution against the sample and every case.

Start new problem IDs with `ext-<pack-id>-`, where the pack ID is `PACK_ID` in `src/version.ts`. A problem ID is permanent once released.

JSON tracks do not hold problem statements. They list problem IDs from the host library in `navigation.json` and add memory cards and similarity links under `src/practice/`. Propose a new library problem in [linear-bits](https://github.com/LinearBits/linear-bits/blob/main/docs/EXTENDING.md).

## Add a checkpoint or a quest

A checkpoint closes a topic. Learners pass at 100 percent, and the server grades the answers. A question from `go-concurrency-testing-checkpoint` in [`src/checkpoints/concurrencyTesting.ts`](../courses/go/src/checkpoints/concurrencyTesting.ts):

```ts
{
  id: 'go-concurrency-closed-receive',
  prompt: 'ch := make(chan int, 2); ch <- 7; close(ch); … What does fmt.Println(a, ok1, b, ok2) print?',
  choices: [
    { label: '7 true 7 false' },
    { label: '7 true 0 false', correct: true },
    { label: '7 false 0 false' },
    { label: 'It panics: you cannot receive from a closed channel' },
  ],
  explain: 'Closing keeps values already buffered, so the first receive gets 7 with ok true. …',
}
```

In a JSON track, add the record to `src/checkpoints.json` (`entries`, `order` and `groups`) and a `quiz` item with the same ID and version to `src/navigation.json`.

Questions are shown as plain text. Make each wrong choice a mistake a learner would make, and keep the correct answer from being the longest label. The JSON track tests check for that.

A Pattern Quest is a bank in `src/quests.json` with exactly 48 questions named `<topicId>-pq-01` to `<topicId>-pq-48`. A round draws 10. Every string in `highlights` must appear in the prompt.

## Change a flashcard, glossary term or cheat sheet

These files are compiled, so editing them directly has no lasting effect. Find the source in the [study export table](ARCHITECTURE.md#study-exports), change it there and rebuild. For example, a card with an ID that starts with `fc-def-` comes from the `definition` in the lesson's notebook, and one that starts with `fc-ref-` comes from a reference deck in the toolkit.

To add domain cards that belong to no lesson, add a deck or a card to `referenceDecks` in the toolkit.

## Version your change

| You changed | Do this |
| --- | --- |
| Lesson text or a lab | Patch-bump the lesson's `contentVersion`: in `src/course.ts` for Go, Java and Python, in `src/topics/` for Calculus, and on the item in `src/navigation.json` for a JSON track lesson that has one. |
| Checkpoint or quest questions or answers | Bump its `contentVersion`, because recorded grades belong to the previous version. In a JSON track, use the same version in `navigation.json`, then record it (see below). |
| Anything in a pack that will be released | Bump `version` in `package.json`, `PACK_VERSION` in a TypeScript pack, and the root `package-lock.json`. |
| The ID of a released lesson or checkpoint in a TypeScript pack | Add a `rename-items` migration as described in [IDs and versions](ARCHITECTURE.md#ids-and-versions). |

JSON tracks store a fingerprint of each assessment version in `test/assessment-versions.json`. After a bump, record the new version from the course directory:

```sh
cd courses/algorithms
UPDATE_ASSESSMENT_BASELINE=1 npm test
```

## Validate and preview

Check one course while you work, and run the full set before you open a pull request.

```sh
npm test -w @linearbits/course-go
npm run --silent cli -w @linearbits/course-go -- audit
npm run preview -w @linearbits/course-go
npm run check
```

The course preview opens at `http://127.0.0.1:4173`. Read your lesson, answer its quiz and run through its flashcards. The audit ends with a line that starts "✓ Audit passed for". If a command fails, look it up in [Troubleshooting](DEVELOPMENT.md#troubleshooting).

To see a change inside the app, build the pack beside a host checkout and start the host. The preview does not grade checkpoints or save progress.

## Writing rules

- Write original explanations, examples and questions. Do not copy from books, other courses or problem sites.
- Paste output from a real run. Never write expected output by hand.
- Take every number in an animation, plot or trace from code.
- Keep published IDs stable.
- Check the [license map](../LICENSE-MAP.md) before you move text or artwork between packs.
