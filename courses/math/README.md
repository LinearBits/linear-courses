<div align="center">

# Calculus

**Single-variable calculus, plus the discrete math and probability behind algorithms, for computer science and machine learning, taught as notebook lessons with runnable Python labs, animated plots and graded checkpoints.**

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](#license)
[![Version 2.3.0](https://img.shields.io/badge/version-2.3.0-0f766e)](package.json)
![20 lessons](https://img.shields.io/badge/lessons-20-f59e0b)
![20 Python labs](https://img.shields.io/badge/Python%20labs-20-3776ab)
![26 practice problems](https://img.shields.io/badge/practice%20problems-26-ea580c)
![6 checkpoints](https://img.shields.io/badge/checkpoints-6-16a34a)
![8 workbench tools](https://img.shields.io/badge/workbench%20tools-8-8b5cf6)

[**Start the course on LinearBits →**](https://linearbits.com/learn/map/ext-math-calculus)

[What you'll learn](#what-youll-learn) · [Tour](#a-tour-of-the-course) · [Study suite & workbench](#interactive-study-suite--live-calculus-workbench) · [Syllabus](#syllabus) · [Run it locally](#run-it-locally) · [Authoring](#authoring) · [Contributing](../../CONTRIBUTING.md)

<br>

<a href="https://linearbits.com/learn/map/ext-math-calculus">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/course-map-dark.webp">
    <img src="docs/screenshots/course-map.webp" alt="The Calculus course map on LinearBits: five sections, sixteen lessons, sixteen practice problems and five checkpoints" width="100%">
  </picture>
</a>

</div>

## Why this course

Calculus shows up all over computing: in growth rates and Big-O, in gradients and optimization, in probability densities, and in the series behind numerical methods. This course teaches the single-variable core with that use in mind. A final chapter adds the discrete side that algorithms lean on: sets and logic, counting, probability and expectation, and modular arithmetic. Every idea arrives as a picture, a formula and a short Python program, and you change the program to see what moves.

- **Learn by running it.** Every lesson ends in a small, deterministic Python lab with its exact expected output and a suggested change to try.
- **See every number.** Plots are sampled from code, so each frame of each animation shows true values.
- **Prove it stuck.** Each chapter ends in a graded checkpoint, and a capstone reviews the four calculus chapters.

## What you'll learn

| Chapter | You will be able to |
| --- | --- |
| **Limits & Rates of Change** | Reason about values a function approaches, classify discontinuities, compare growth rates at infinity behind Big-O, and trap oscillating functions with the Squeeze Theorem. |
| **Differential Calculus & Optimization** | Read a derivative as the slope of a tangent line, apply the power, product, quotient and chain rules, find extrema with critical points, and differentiate implicit curves and coupled related rates. |
| **Integral Calculus & Accumulation** | Build definite integrals from Riemann sums, use the Fundamental Theorem of Calculus, reverse the chain rule with $u$-substitution, and handle improper integrals and probability densities. |
| **Series & Approximation** | Test series for convergence, build Taylor and Maclaurin polynomials, solve equations with Newton's method, and bound alternating series remainders with the Leibniz test. |
| **Discrete Math & Probability** | Combine sets and implications, count with permutations, combinations and inclusion–exclusion, compute exact probabilities with Bayes' rule and linearity of expectation, and work modulo $m$ with gcd, inverses and fast exponentiation. |

## What's inside

| | |
| --- | --- |
| **20 lessons** | Two-page notebook lessons: intuitive explanation and KaTeX proofs on the left, runnable Python on the right. |
| **20 Python labs** | Standard library only (`python3 -I` on Python 3.12+), with exact expected output and a challenge. |
| **26 practice problems** | 16 Easy, 7 Medium and 3 Hard `stdin`/`stdout` problems with step-by-step replays and Python reference solutions verified against 111 edge cases (137 runs including samples). |
| **6 graded checkpoints** | 52 graded checkpoint questions (plus 82 lesson-quiz questions for a 134-item mock exam bank). |
| **Live Calculus Workbench** | 8 interactive tools including an HTML5 Canvas secant-to-tangent & midpoint Riemann plotter, strategy wizard, state tracer, and bug clinic. |
| **Active-recall study suite** | 54 spaced-repetition flashcards (with Anki TSV export), a 34-term A–Z glossary, printable master cheat sheet, and study CLI. |
| **839 formulas** | Written in LaTeX and rendered with KaTeX. |
| **Study notes** | [Essentials Math for Computer Scientists](docs/essentials-math-for-cs/README.md): 14 Markdown chapters from logic and proofs to cryptography. The Discrete Math & Probability chapter now teaches the core of the logic, sets, combinatorics, number theory and probability notes in the app; the other chapters remain supplementary reading. |

## A tour of the course

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/lesson-book.webp" alt="A lesson open as a two-page notebook: the derivative definition on the left, a runnable Python lab on the right"></td>
    <td width="50%"><img src="docs/screenshots/animation.webp" alt="An animated plot: secant lines through P = (3, 9) on y = x squared tilt into the tangent"></td>
  </tr>
  <tr>
    <td><b>Lesson book.</b> Every lesson opens like a notebook. The left page teaches with definitions, worked steps and KaTeX math; the right page holds the Python lab and the key points.</td>
    <td><b>Animated plots.</b> Step through a scene frame by frame. Here the secant through P = (3, 9) tilts into the tangent of slope 6.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/doodles.webp" alt="A doodle explainer step: Q slides down the curve toward P"></td>
    <td><img src="docs/screenshots/practice.webp" alt="A practice problem with its description, test cases, replay and type-along code"></td>
  </tr>
  <tr>
    <td><b>Doodles.</b> A short illustrated story walks from the naive idea to the right one and ends on the lab's code.</td>
    <td><b>Practice.</b> Problems come with test cases, a replay of the solution and a type-along editor.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-quiz.webp" alt="A four-question lesson quiz about the derivative of x squared"></td>
    <td><img src="docs/screenshots/checkpoint.webp" alt="The Differential Calculus checkpoint, question 1 of 7"></td>
  </tr>
  <tr>
    <td><b>Lesson quiz.</b> A few quick questions check the idea before you move on.</td>
    <td><b>Graded checkpoints.</b> Each chapter ends in a checkpoint; the capstone reviews the calculus chapters.</td>
  </tr>
</table>

<!-- generated-syllabus:start -->

## Syllabus

v2.3.0 · 20 lessons · 20 runnable labs · 26 practice problems · 6 graded checkpoints

| Chapter | Lessons | Labs | Practice problems | Checkpoints |
| --- | ---: | ---: | ---: | ---: |
| [Limits & Rates of Change](https://linearbits.com/learn/map/ext-math-calculus?chapter=ext-math-limits) | 4 | 4 | 6 | 1 |
| [Differential Calculus & Optimization](https://linearbits.com/learn/map/ext-math-calculus?chapter=ext-math-derivatives) | 4 | 4 | 5 | 1 |
| [Integral Calculus & Accumulation](https://linearbits.com/learn/map/ext-math-calculus?chapter=ext-math-integrals) | 4 | 4 | 5 | 1 |
| [Series & Approximation](https://linearbits.com/learn/map/ext-math-calculus?chapter=ext-math-series) | 4 | 4 | 6 | 1 |
| [Discrete Math & Probability](https://linearbits.com/learn/map/ext-math-calculus?chapter=ext-math-discrete-probability) | 4 | 4 | 4 | 1 |
| [Course checkpoint](https://linearbits.com/learn/map/ext-math-calculus?chapter=ext-math-capstone) | 0 | 0 | 0 | 1 |

<!-- generated-syllabus:end -->

## Interactive Study Suite & Live Calculus Workbench

Alongside the syllabus, `npm run pages:build` and `npm run preview` compile a full offline-ready companion study site in `preview/` backed by structured JSON exports (`./toolkit`, `./cheatsheet`, `./flashcards`, `./glossary`):

- **Live Secant-to-Tangent & Riemann Canvas Plotter (`workbench.html#calculators`)** — Drag anchor $x_0$, step $h$, and slice count $N$ across $x^2$, $2\sin(x)$ and $0.25x^3 - x$ to watch secant slopes converge to $f'(x_0)$ while midpoint Riemann rectangles fill $\int_0^2 f(x)\,dx$.
- **8-Tab Calculus & Numerical Analysis Workbench (`workbench.html`)** — Includes a 14-node *Calculus & Convergence Strategy Wizard*, 16-row *Tradeoff Matrix*, 9 *Symbolic-to-Computational Idiom Translators* (preventing catastrophic float cancellation and naive summation drift), 4 *Step-by-Step Numerical State Tracers*, 8 *Sign & Chain-Rule Clinic Drills*, a 14-card *Essential Theorems Deck*, and 6 *Production Engineering Case Studies* (autodiff backprop, PID loops, symplectic Verlet physics, option Greeks, `libm` kernels, GPU SDF ray-marching).
- **Active-Recall Flashcards, Mock Exam & Lab Predictors** — `flashcards.html` (54 cards with 1–4 scheduling and Anki TSV download), `exam.html` (timed mock exams drawn from 134 questions), `cheatsheet.html` (print/Markdown master reference), `glossary.html` (34 searchable terms), `bugs.html` (20 mistake-and-fix drills), `labs.html` (20 predict-stdout Python labs), and `roadmap.html` (daily pace planner).
- **Command-Line Study & Audit Tool (`npm run cli`)** — Inspect stats, search items, export Anki decks or Markdown cheat sheets, draw practice quizzes, and audit completeness straight from the terminal:

Run these from `courses/math`, or add `-w @linearbits/course-math` after `cli` at the repository root.

```bash
npm run --silent cli -- stats
npm run --silent cli -- search "squeeze"
npm run --silent cli -- quiz --count 5
npm run --silent cli -- anki > calculus-anki.tsv
npm run --silent cli -- cheatsheet > calculus-cheatsheet.md
npm run --silent cli -- audit
```

## How the course reaches learners

This directory is a course pack for [LinearBits](https://linearbits.com). The package `@linearbits/course-math` is not on npm. LinearBits pins a commit of this repository and builds the pack from it, so the course can change on its own schedule. [Architecture](../../docs/ARCHITECTURE.md#how-linearbits-reads-the-packs) describes that step.

```mermaid
flowchart LR
  A["src/<br>lessons, labs, practice,<br>checkpoints"] -->|npm run build| B["dist/<br>@linearbits/course-math"]
  B -->|"browser entry (.)"| C["LinearBits web app<br>lesson books, replays"]
  B -->|"./curriculum"| D["LinearBits API catalog<br>checkpoints are graded here"]
  C --> E(["linearbits.com/learn"])
  D --> E
```

The web app bundles only the browser entry. The API reads `./curriculum` when it builds its course catalog and grades checkpoints on the server. Progress from LinearBits' original built-in Calculus course carries over through `./continuity`.

## Run it locally

You need Node.js 24.19 or later and Python 3.12 as `python3`.

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview -w @linearbits/course-math
npm test -w @linearbits/course-math
```

Run these from the repository root. The preview serves the course at `http://127.0.0.1:4173`. Inside `courses/math`, leave out `-w @linearbits/course-math`. [Development](../../docs/DEVELOPMENT.md) covers prerequisites, settings and error messages.

`npm test` builds the pack, runs every lab and reference solution, and checks the course rules listed under [Quality checks](#quality-checks).

Run `npm run preview` to browse the course in a standalone review site: search the syllabus, then open chapters, lessons, practice problems and checkpoints with their plots, Doodles, solutions and answer keys. `npm run pages:build` writes the same pages to `preview/`.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/curriculum.ts`, `src/topics/` | Course entry and modular topic definitions with checkpoints and answer keys. |
| `src/books/` | One file per lesson: its Practice lab and its lesson-book extras (quiz, animation, doodles, comic). |
| `src/practice/` | Practice prompts, examples, replay diagrams and related problems (`src/practice.ts` barrel). |
| `src/practiceReferences/` | Python reference programs and their test cases (`src/practiceReferences.ts` barrel). |
| `src/toolkit/` | Bespoke 8-tool Calculus & Numerical Analysis Workbench modules (`./toolkit`). |
| `src/presentation.ts` | Course and chapter descriptions and accent colors. |
| `src/index.ts` | The browser entry: pack metadata and problem replays. |
| `src/migrations/` | The upgrade from the built-in Calculus course and mappings for its original URLs. |
| `src/version.ts` | The pack ID and version both entries share. |
| `scripts/course-pages.mjs` | Builds the preview site, study JSON exports, and the generated syllabus in this README. |
| `scripts/cli.mjs` | Command-line study, search, quiz, Anki/Markdown export, and audit tool (`npm run cli`). |
| `test/` | The course rules and the practice reference tests. |
| `docs/` | Supplemental study notes and the README screenshots. |

## Authoring

### Lessons

- IDs start with `ext-math-` and must stay stable: learner progress is stored against them.
- Lessons use the block kinds `heading`, `prose`, `callout`, `code`, `list`, `steps`, `keyPoints`, `divider`, `image` (HTTPS only) and `table`. Write math as `$…$` or `$$…$$`, and `\$` for a literal dollar sign.
- Each `prose` or `callout` block renders as one paragraph: no blank lines and no line-start `*`, `-` or `1.` markers. Start a new `prose` block for each paragraph (display math `$$…$$` gets its own), and put bullets in a `list` block (`ordered: true` for numbered steps). Emphasis is `_words_`.
- `prereqs` may name only other items in this pack.

### The lesson book

LinearBits opens every lesson as a two-page notebook book, like a problem: the left page is the lesson's text, the right page its code. Each lesson follows the same shape:

1. **Text page.** The teaching blocks. The first `prose` paragraph reads as the definition of the lesson's core term.
2. **Practice.** The lesson ends with a level-2 heading that starts with "Practice", then one runnable `python` `code` block (`id: "lab"`), then the `keyPoints` block. The lab is short, standard-library only, deterministic and runs on Python 3.12, the version LinearBits runs; `run.expectedStdout` is its exact output, copied from a real `python3` run, and `run.challenge` suggests one change to try.
3. **`book` extras** for the study row, all typed by `PackLessonBook` from `@linearbits/sdk/plugin`:
   - `definition`: the keyword and 1–4 short examples (≤ 32 characters, no `$`).
   - `quiz`: 3–6 questions with 2–4 choices; vary where the answer sits.
   - `animation`: one doodle step with a framed scene. Every lesson uses a `plot` scene (the discrete lessons plot counts, distributions and remainder cycles); sample curves in TypeScript with `sample()` from `src/books/helpers.ts` and keep every frame's numbers true.
   - `doodles`: a 5–12 step explainer (story, the naive idea vs the right one, framed walks) whose last and only `code` step shows the Practice lab verbatim.
   - `game` (a LinearBits Dojo game ID), `similar` (other lesson IDs) and an optional two-panel `comic` drawn over the lesson's `warn` callout.

Doodle text follows LinearBits' doodle voice and layout limits; LinearBits rejects a pack whose book breaks them when it builds the pack catalog.

### Versions

- Patch-bump a lesson's `contentVersion` when you change it.
- Bump a checkpoint's `contentVersion` only when its questions or answers change: learners' recorded grades belong to the old version.
- LinearBits grades every checkpoint on the server and passes it only when every question is answered correctly (100%), so checkpoints author no `passPct`.
- For a release, bump `version` in `package.json`, `package-lock.json` and `PACK_VERSION` in `src/version.ts` together, then run `npm run docs:build` to refresh the syllabus above.

To build against a newer LinearBits SDK, [move the source pin](../../docs/ARCHITECTURE.md#move-the-pin). Change the `@linearbits/sdk` range in `package.json` only when the pack needs a new minimum version.

## Quality checks

`npm test` fails when any of these break:

- Pack, curriculum and package agree on the pack ID and version.
- Every ID is pack-owned and unique, and prerequisites stay inside the pack without cycles.
- Lessons use only allowed block kinds, and prose and callouts are single paragraphs.
- Every chapter teaches three or more lessons and ends in a checkpoint of at least six questions; items unlock in course order.
- Every checkpoint question is gradable, and every lesson follows the lesson book standard and owns a practice problem in its chapter.
- Every lab prints exactly its `expectedStdout`, and every practice reference program passes its test cases.
- The review index (`./review`) agrees with the sources, the preview links resolve, and this README's syllabus is current.

## Contributing

Corrections and improvements are welcome. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), and use the **Content error** issue template to report a mistake. Everyone taking part follows the [Code of Conduct](../../CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](../../SECURITY.md).

## License

Copyright © 2026 LinearBits. The pack's code (scripts, tests and build files) is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as Linear Pad. Its lesson content (`src/` and the lesson data built from it) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its artwork under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Earlier grants remain in effect, including for material obtained from the [earlier AGPL release](https://github.com/LinearBits/linear-courses/tree/a207251e1c9d88586f67e4f0a845647702651ae8). See [NOTICE](NOTICE) for credit and contact licensing@linearbits.com for additional commercial rights.
