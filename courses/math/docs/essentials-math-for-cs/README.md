# Essentials Math for Computer Scientists

A dense, CS-oriented study curriculum: the mathematics you actually use for algorithms, systems, interviews, ML literacy, and security intuition. These are Markdown study notes that sit beside the interactive Calculus course in this repository.

## Who this is for

- Undergrad CS students filling gaps between courses
- Self-taught engineers who want a coherent map of “the math”
- Interview prep that goes deeper than pattern memorization
- Engineers who read ML / systems / crypto papers and want the vocabulary

You do **not** need a full pure-math background. You need fluency with definitions, a few workhorse theorems, and the habit of translating CS problems into math objects.

## Recommended path

```
01 Foundations → 02 Discrete → 03 Probability → 04 Linear Algebra → 05 Analysis → 06 CS Bridge
```

Stay linear for a first pass. After that, jump by need:

| If you are working on… | Prioritize |
|------------------------|------------|
| Algorithms / interviews | Foundations, Discrete, Asymptotics |
| Distributed systems / reliability | Probability, Statistics |
| ML / embeddings / ranking | Linear Algebra, Probability, Optimization |
| Security / hashing / crypto | Number Theory, Cryptography Math, Information Theory |
| Performance modeling | Asymptotics, Probability, Calculus |

## Curriculum map

| Section | Chapters |
|---------|----------|
| [01 Foundations](01-foundations/README.md) | [Logic & proofs](01-foundations/logic-and-proofs.md) · [Sets, relations, functions](01-foundations/sets-relations-functions.md) |
| [02 Discrete](02-discrete/README.md) | [Combinatorics](02-discrete/combinatorics.md) · [Graph theory](02-discrete/graph-theory.md) · [Number theory](02-discrete/number-theory.md) |
| [03 Probability](03-probability/README.md) | [Probability](03-probability/probability.md) · [Statistics for CS](03-probability/statistics-for-cs.md) |
| [04 Linear Algebra](04-linear-algebra/README.md) | [Vectors & matrices](04-linear-algebra/vectors-and-matrices.md) · [Eigenvalues & SVD](04-linear-algebra/eigenvalues-and-svd.md) |
| [05 Analysis](05-analysis/README.md) | [Calculus essentials](05-analysis/calculus-essentials.md) · [Optimization basics](05-analysis/optimization-basics.md) |
| [06 CS Bridge](06-cs-bridge/README.md) | [Asymptotics & complexity](06-cs-bridge/asymptotics-and-complexity.md) · [Information theory](06-cs-bridge/information-theory.md) · [Cryptography math](06-cs-bridge/cryptography-math.md) |

## How each chapter is structured

1. **Motivation** — why a computer scientist cares
2. **Core definitions and notation**
3. **Key theorems / identities** — stated clearly; proofs only when the technique is the skill
4. **Worked CS examples** — algorithms, systems, ML, or security
5. **Common pitfalls**
6. **Practice checklist** — conceptual self-check, not coding drills

## Notation conventions

Used consistently across this curriculum:

| Symbol | Meaning |
|--------|---------|
| $\mathbb{N}, \mathbb{Z}, \mathbb{R}, \mathbb{C}$ | Naturals, integers, reals, complex |
| $\in, \subseteq, \emptyset$ | Membership, subset, empty set |
| $\land, \lor, \lnot, \Rightarrow, \Leftrightarrow$ | And, or, not, implies, iff |
| $\forall, \exists$ | For all, there exists |
| $\lfloor x \rfloor, \lceil x \rceil$ | Floor, ceiling |
| $O, \Omega, \Theta$ | Asymptotic bounds (see CS Bridge) |
| $\mathbb{E}[X], \mathrm{Var}(X)$ | Expectation, variance |
| $\lVert v\rVert, v^\top, A^{-1}$ | Norm, transpose, inverse |
| $\log$ | Logarithm; base called out when it matters (CS often means $\log_2$) |
| $\bmod$ | Modular congruence / remainder (context noted) |

Inline math uses LaTeX between `$...$`; display math sits between `$$` lines. GitHub, VS Code, Obsidian, and other math-aware Markdown viewers render both.

## Study tips

- **Define before you derive.** If you cannot state the definition, pause.
- **Translate twice.** Problem → math object → algorithm/system consequence.
- **Prefer one solid example over ten shallow ones.** Reuse the same example (graphs, hashing, ranking) across chapters when you can.
- **Do not chase full proof courses here.** Real analysis and abstract algebra beyond CS use are out of scope.

## Cross-cutting essentials (cheat sheet)

Keep these on a sticky note while you study:

| Idea | One-line meaning | Chapter |
|------|------------------|---------|
| Induction / invariant | Prove $P(n)$ or loop correctness by structure | Foundations |
| Bijection / pigeonhole | Same size / forced collision | Foundations, Combinatorics |
| $\binom{n}{k}$, Catalan | Count subsets / recursive structures | Combinatorics |
| DAG ↔ topo order | Dependencies without cycles | Graph theory |
| $\gcd$, mod inverse, CRT | Integer toolkit for hashing & crypto | Number theory |
| Linearity of expectation | $\mathbb{E}[\sum X_i]=\sum\mathbb{E}[X_i]$ always | Probability |
| Bayes + base rates | Update beliefs; do not ignore priors | Probability, Stats |
| Matrix = linear map | $x\mapsto Ax$; least squares | Linear algebra |
| Eigen / SVD | Stretch directions; best low-rank approx | Eigenvalues & SVD |
| Gradient = steepest ascent | GD / backprop | Analysis |
| $O/\Theta/\Omega$ | Growth classes, not stopwatch times | Asymptotics |
| $H$, KL, CE | Uncertainty, mismatch, ML loss | Information theory |
| Factoring / dlog hard | Public-key hardness interface | Cryptography math |

## Out of scope

- Interactive lessons, quizzes, and course-pack code
- Interactive widgets or code runners
- Full university sequences (analysis, abstract algebra, measure-theoretic probability)

## Suggested deepening (optional textbooks)

When a chapter’s checklist feels easy and your work needs more:

- Discrete / proofs: Rosen *Discrete Mathematics*; Knuth TAOCP (selected)
- Algorithms + asymptotics: CLRS; Erickson *Algorithms*
- Probability for CS: Mitzenmacher & Upfal
- Linear algebra: Strang *Linear Algebra*; Boyd & Vandenberghe *Introduction to Applied Linear Algebra*
- Optimization / ML math: Boyd & Vandenberghe *Convex Optimization* (selected); Goodfellow et al. deep-learning math appendices
- Info theory: MacKay *Information Theory, Inference, and Learning Algorithms* (free)
- Crypto math: Boneh & Shoup *A Graduate Course in Applied Cryptography* (free; selected chapters)
