import type { MathTopic } from './types.js';
import * as seriesAlternating from '../books/seriesAlternating.js';
import * as seriesApproximation from '../books/seriesApproximation.js';
import * as seriesConvergence from '../books/seriesConvergence.js';
import * as seriesTaylor from '../books/seriesTaylor.js';

export const seriesTopic: MathTopic = {
          "id": "ext-math-series",
          "problems": [],
          "title": "Series & Approximation",
          "summary": "Infinite sums, convergence tests, Taylor polynomials, error bounds, and Newton's method.",
          "lessons": [
            {
              "id": "ext-math-series-convergence",
              "title": "Sequences, Series & Convergence",
              "summary": "Add infinitely many terms: geometric series, the divergent harmonic series, and the ratio test, with the sums behind amortized array growth and harmonic-number running times.",
              "estimatedMinutes": 16,
              "tags": ["calculus", "series", "convergence-tests", "geometric-series"],
              "contentVersion": "1.0.1",
              "learningObjectives": [
                "Define a series' value as the limit of its partial sums.",
                "Sum a geometric series and explain why the harmonic series diverges.",
                "Apply the nth-term, ratio, and integral tests to decide convergence."
              ],
              "prereqs": [
                "ext-math-integrals-checkpoint"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Adding Infinitely Many Numbers"
                },
                {
                  "kind": "prose",
                  "text": "A **series** is the sum of the terms of a sequence $a_1, a_2, a_3, \\dots$. Its value is defined by a limit: add the first $n$ terms to get the partial sum $S_n = a_1 + a_2 + \\dots + a_n$, then ask where $S_n$ goes as $n \\to \\infty$:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\sum_{k=1}^{\\infty} a_k = \\lim_{n \\to \\infty} S_n$$"
                },
                {
                  "kind": "prose",
                  "text": "If the partial sums approach a finite number, the series **converges** to it. If they grow without bound or never settle, it **diverges**. Keep two limits apart: the terms $a_k$ can shrink to $0$ while the partial sums still run away."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Geometric Series"
                },
                {
                  "kind": "prose",
                  "text": "In a geometric series each term is the previous one times a fixed ratio $r$. Multiplying $S_n = a + ar + \\dots + ar^{n-1}$ by $r$ and subtracting gives $S_n = a\\,\\frac{1 - r^n}{1 - r}$ for $r \\neq 1$. When $|r| < 1$, $r^n \\to 0$, so:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\sum_{k=0}^{\\infty} a r^k = \\frac{a}{1 - r} \\qquad (|r| < 1)$$"
                },
                {
                  "kind": "prose",
                  "text": "When $|r| \\ge 1$ and $a \\neq 0$, the terms do not shrink to $0$ and the series diverges. For example, $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots = \\frac{1/2}{1 - 1/2} = 1$."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "CS Bridge: Doubling an Array",
                  "text": "A dynamic array that doubles its capacity when full copies $1 + 2 + 4 + \\dots + 2^{k-1} = 2^k - 1$ elements on its way to $n = 2^k$ slots. That geometric sum is less than $n$, so the copying costs $O(1)$ per append on average: $O(1)$ amortized."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Harmonic Series Diverges"
                },
                {
                  "kind": "prose",
                  "text": "The harmonic series $1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\dots$ has terms that shrink to $0$, yet it diverges. Group its terms in blocks that end at powers of two:"
                },
                {
                  "kind": "prose",
                  "text": "$$1 + \\frac{1}{2} + \\underbrace{\\left(\\frac{1}{3} + \\frac{1}{4}\\right)}_{> 1/2} + \\underbrace{\\left(\\frac{1}{5} + \\dots + \\frac{1}{8}\\right)}_{> 1/2} + \\underbrace{\\left(\\frac{1}{9} + \\dots + \\frac{1}{16}\\right)}_{> 1/2} + \\dots$$"
                },
                {
                  "kind": "prose",
                  "text": "Every block adds more than $\\frac{1}{2}$, so the partial sums pass every bound. They grow like $\\ln n$: the harmonic number $H_n = \\sum_{k=1}^{n} \\frac{1}{k}$ is about $\\ln n + 0.577$. Harmonic numbers show up in running times: randomized quicksort makes about $2n \\ln n$ comparisons on average, and collecting all $n$ coupons by random draws takes $n H_n$ draws on average."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Convergence Tests"
                },
                {
                  "kind": "list",
                  "items": [
                    "**nth-term test:** if $a_k \\not\\to 0$, the series diverges. If $a_k \\to 0$, the test says nothing; the harmonic series is the warning.",
                    "**Ratio test:** let $L = \\lim_{k \\to \\infty} |a_{k+1}/a_k|$. If $L < 1$ the series converges (absolutely); if $L > 1$ it diverges; if $L = 1$ the test is inconclusive.",
                    "**Integral test:** for a positive, decreasing $f$ with $a_k = f(k)$, $\\sum a_k$ and $\\int_1^{\\infty} f(x)\\,dx$ converge or diverge together. So $\\sum 1/k^p$ converges exactly when $p > 1$, matching the p-test for integrals."
                  ]
                },
                {
                  "kind": "prose",
                  "text": "For $\\sum k/2^k$ the ratio of consecutive terms is $\\frac{k+1}{2k} \\to \\frac{1}{2} < 1$, so the series converges (to $2$). For $\\sum 1/k$ and $\\sum 1/k^2$ the ratio tends to $1$ in both cases, which is why the ratio test cannot separate them; the integral test can."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Terms shrinking to $0$ do not make a series converge. The harmonic terms $1/k \\to 0$, yet the partial sums pass $10$ after $12{,}367$ terms and keep climbing without bound."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Watch partial sums settle or run away"
                },
                seriesConvergence.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "A series converges when its partial sums Sₙ approach a finite limit; terms tending to 0 is necessary but not sufficient.",
                    "Geometric series: Σ arᵏ = a/(1 − r) when |r| < 1; it diverges when |r| ≥ 1 and a ≠ 0.",
                    "The harmonic series diverges; its partial sums grow like ln n + 0.577.",
                    "Ratio test: L < 1 converges, L > 1 diverges, L = 1 is inconclusive."
                  ]
                }
              ],
              "book": seriesConvergence.book
            },
            {
              "id": "ext-math-series-taylor",
              "title": "Taylor & Maclaurin Polynomials",
              "summary": "Approximate a smooth function near a point with the polynomial that matches its derivatives, and learn where that approximation can be trusted.",
              "estimatedMinutes": 16,
              "tags": ["calculus", "taylor-polynomials", "maclaurin-series"],
              "contentVersion": "1.0.1",
              "learningObjectives": [
                "Build the degree-n Taylor polynomial of a function from its derivatives at a center.",
                "Recall the Maclaurin series of eˣ, sin x, cos x, ln(1 + x), and 1/(1 − x).",
                "Explain how accuracy depends on the distance from the center and on the interval of convergence."
              ],
              "prereqs": [
                "ext-math-series-convergence"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Polynomials That Imitate Functions"
                },
                {
                  "kind": "prose",
                  "text": "A **Taylor polynomial** of degree $n$ for $f$ at a center $a$ is the polynomial that matches the value of $f$ and its first $n$ derivatives at $a$:"
                },
                {
                  "kind": "prose",
                  "text": "$$T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k = f(a) + f'(a)(x - a) + \\frac{f''(a)}{2!}(x - a)^2 + \\dots + \\frac{f^{(n)}(a)}{n!}(x - a)^n$$"
                },
                {
                  "kind": "prose",
                  "text": "With center $a = 0$ it is called a **Maclaurin polynomial**. Degree $1$ is the tangent line from the derivatives chapter. Each extra term matches one more derivative, so the polynomial also bends the way $f$ bends."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Why the k! Appears"
                },
                {
                  "kind": "prose",
                  "text": "Differentiate $c_k (x - a)^k$ exactly $k$ times and you get the constant $k!\\,c_k$. Every lower power has already vanished, and every higher power still carries a factor $(x - a)$, which is $0$ at $x = a$. So matching $T_n^{(k)}(a) = f^{(k)}(a)$ forces $c_k = f^{(k)}(a)/k!$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Five Series Worth Knowing"
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Function",
                      "Maclaurin series",
                      "Converges for"
                    ],
                    [
                      "$e^x$",
                      "$1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots$",
                      "every $x$"
                    ],
                    [
                      "$\\sin x$",
                      "$x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$",
                      "every $x$"
                    ],
                    [
                      "$\\cos x$",
                      "$1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$",
                      "every $x$"
                    ],
                    [
                      "$\\ln(1 + x)$",
                      "$x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$",
                      "$-1 < x \\le 1$"
                    ],
                    [
                      "$\\frac{1}{1 - x}$",
                      "$1 + x + x^2 + x^3 + \\dots$",
                      "$|x| < 1$"
                    ]
                  ]
                },
                {
                  "kind": "prose",
                  "text": "The last row is the geometric series from the previous lesson, read as a function of $x$. A Taylor series converges on an interval centered at $a$, and its _radius of convergence_ is the distance from $a$ to that interval's edge. For $\\frac{1}{1 - x}$ the radius is $1$, because the function blows up at $x = 1$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Accuracy Depends on Distance"
                },
                {
                  "kind": "prose",
                  "text": "Near the center a few terms are enough; far away you need many more. The degree-$8$ Maclaurin polynomial of $e^x$ is off by only $3 \\times 10^{-6}$ at $x = 1$, but by $0.076$ at $x = 3$. Outside the interval of convergence, more terms make things worse: at $x = 2$, $1 + x + \\dots + x^{10} = 2047$, while $\\frac{1}{1 - x} = -1$."
                },
                {
                  "kind": "prose",
                  "text": "This is how computers evaluate functions. A math library first moves the argument into a small interval around a center (for $\\sin x$, near $0$, using periodicity), then evaluates a short polynomial approximation. In machine learning, the second-order Taylor polynomial of a loss, $L(w) \\approx L(w_0) + L'(w_0)(w - w_0) + \\frac{1}{2}L''(w_0)(w - w_0)^2$, is the model behind Newton-style optimizers."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "More terms do not always mean a better approximation. Outside the interval of convergence the partial sums run away: for $\\frac{1}{1 - x}$ at $x = 2$ they grow $1, 3, 7, 15, \\dots$ while the function equals $-1$."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Add terms and watch the error"
                },
                seriesTaylor.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "The degree-n Taylor polynomial at a matches f and its first n derivatives there; its coefficients are f⁽ᵏ⁾(a)/k!.",
                    "Degree 1 is the tangent line; higher degrees also match the curve's bending.",
                    "eˣ, sin x, and cos x have Maclaurin series valid for every x; 1/(1 − x) = 1 + x + x² + … only for |x| < 1.",
                    "Accuracy is best near the center; outside the interval of convergence, more terms make it worse."
                  ]
                }
              ],
              "book": seriesTaylor.book
            },
            {
              "id": "ext-math-series-approximation",
              "title": "Approximation in Practice: Error Bounds & Newton's Method",
              "summary": "Bound the error of a Taylor approximation, choose how many terms you need, and solve equations with Newton's method: the tangent line put to work.",
              "estimatedMinutes": 17,
              "tags": ["calculus", "error-bounds", "newtons-method", "numerical-methods"],
              "contentVersion": "1.0.1",
              "learningObjectives": [
                "Bound a Taylor approximation's error with the Lagrange remainder or the alternating series bound.",
                "Choose the number of terms that guarantees a required accuracy.",
                "Derive and apply Newton's method, and recognize when it converges fast or fails."
              ],
              "prereqs": [
                "ext-math-series-taylor"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "How Wrong Can an Approximation Be?"
                },
                {
                  "kind": "prose",
                  "text": "An **error bound** is a guaranteed upper limit on how far an approximation can be from the true value. Taylor's theorem supplies one: if $|f^{(n+1)}(t)| \\le M$ for every $t$ between the center $a$ and $x$, then the remainder $R_n(x) = f(x) - T_n(x)$ satisfies"
                },
                {
                  "kind": "prose",
                  "text": "$$|R_n(x)| \\le \\frac{M\\,|x - a|^{n+1}}{(n+1)!}$$"
                },
                {
                  "kind": "prose",
                  "text": "This is the Lagrange form of the remainder. The factorial in the denominator is why Taylor polynomials improve so quickly near the center: it eventually outgrows any power $|x - a|^{n+1}$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Choosing How Many Terms You Need"
                },
                {
                  "kind": "prose",
                  "text": "To compute $e = e^1$ from its Maclaurin polynomial, note that every derivative of $e^x$ is $e^x \\le e < 3$ on $[0, 1]$, so $|R_n(1)| \\le 3/(n+1)!$. For an error below $10^{-6}$, find the first $n$ with $(n+1)! > 3 \\times 10^6$. Since $9! = 362{,}880$ and $10! = 3{,}628{,}800$, degree $n = 9$ is the first that guarantees it."
                },
                {
                  "kind": "prose",
                  "text": "For an alternating series whose terms shrink steadily to $0$, there is an even simpler bound: the error after stopping is at most the size of the first omitted term. For $\\cos x \\approx 1 - \\frac{x^2}{2}$ at $x = 0.1$, the error is at most $\\frac{0.1^4}{24} \\approx 4.2 \\times 10^{-6}$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Newton's Method: Follow the Tangent to Zero"
                },
                {
                  "kind": "prose",
                  "text": "To solve $f(x) = 0$, replace $f$ near a guess $x_k$ by its tangent line, the degree-$1$ Taylor polynomial $f(x_k) + f'(x_k)(x - x_k)$, and solve that line for zero instead:"
                },
                {
                  "kind": "prose",
                  "text": "$$x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}$$"
                },
                {
                  "kind": "prose",
                  "text": "For $f(x) = x^2 - 2$ the update is $x_{k+1} = \\frac{1}{2}\\left(x_k + \\frac{2}{x_k}\\right)$. Starting at $x_0 = 1$ it gives $1.5$, then $1.41667$, then $1.4142157$, and on the fourth step $\\sqrt{2}$ correct to 11 decimal places."
                },
                {
                  "kind": "prose",
                  "text": "Near a simple root (one where $f' \\neq 0$), Newton's method converges _quadratically_: each error is roughly a constant times the square of the previous one, so the number of correct digits about doubles per step. Bisection, which halves a bracketing interval, gains only one binary digit per step."
                },
                {
                  "kind": "list",
                  "items": [
                    "If $f'(x_k) = 0$, the tangent is flat and never meets the axis: the step is undefined.",
                    "A poor start can cycle: for $x^3 - 2x + 2$, starting at $0$ gives $1, 0, 1, 0, \\dots$ forever.",
                    "A poor start can also run away from the root, so production solvers check that $|f(x)|$ shrinks and fall back to bisection when it does not."
                  ]
                },
                {
                  "kind": "prose",
                  "text": "Newton's method runs throughout computing: square roots and reciprocals in hardware and math libraries, root-finding in numerical solvers, and second-order optimizers, which apply it to $f'(x) = 0$ to locate a minimum."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Newton's method is not guaranteed to converge. From $x_0 = 0$ on $x^2 - 2$ the step divides by $f'(0) = 0$, and on $x^3 - 2x + 2$ the same start cycles between $0$ and $1$. Fast convergence belongs to good starts near a simple root, not to the method alone."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Newton steps and a guaranteed error"
                },
                seriesApproximation.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "Lagrange bound: |Rₙ(x)| ≤ M|x − a|ⁿ⁺¹/(n + 1)!, where M bounds |f⁽ⁿ⁺¹⁾| between a and x.",
                    "For an alternating series with steadily shrinking terms, the error is at most the first omitted term.",
                    "Newton's method: xₖ₊₁ = xₖ − f(xₖ)/f′(xₖ), the point where the tangent line crosses zero.",
                    "Near a simple root Newton converges quadratically (correct digits double); a flat tangent or a poor start can make it fail."
                  ]
                }
              ],
              "book": seriesApproximation.book
            },
            {
              "id": "ext-math-series-alternating",
              "title": "Alternating Series & the Leibniz Error Bound",
              "summary": "Test signed series whose terms flip + and −, distinguish absolute from conditional convergence, and bound truncation error using just the next omitted term.",
              "estimatedMinutes": 15,
              "tags": ["calculus", "alternating-series", "error-bounds"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "Verify the two hypotheses of the Alternating Series (Leibniz) Test: monotone decreasing bₖ and lim bₖ = 0.",
                "Bound truncation error |S − Sₙ| ≤ bₙ₊₁ using the first omitted term and choose stopping cutoffs in code.",
                "Distinguish absolutely convergent series from conditionally convergent series."
              ],
              "prereqs": [
                "ext-math-series-approximation"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "How Sign Cancellation Rescues Convergence"
                },
                {
                  "kind": "prose",
                  "text": "An **alternating series** is an infinite series whose terms strictly alternate between positive and negative signs, written $\\sum_{k=1}^{\\infty} (-1)^{k-1} b_k$ or $\\sum_{k=1}^{\\infty} (-1)^k b_k$ with magnitudes $b_k > 0$. While the positive harmonic series $1 + \\frac{1}{2} + \\frac{1}{3} + \\dots$ diverges to $\\infty$, flipping signs in the **alternating harmonic series** cancels enough growth to converge to $\\ln 2 \\approx 0.6931$:"
                },
                {
                  "kind": "prose",
                  "text": "$$1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\frac{1}{5} - \\dots = \\ln 2$$"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Alternating Series Test & Leibniz Remainder Bound"
                },
                {
                  "kind": "prose",
                  "text": "By **Leibniz's Alternating Series Test**, $\\sum_{k=1}^{\\infty} (-1)^{k-1} b_k$ ($b_k > 0$) converges whenever two conditions hold:"
                },
                {
                  "kind": "list",
                  "ordered": true,
                  "items": [
                    "**Decreasing magnitudes:** $b_{k+1} \\le b_k$ for all sufficiently large $k$.",
                    "**Vanishing terms:** $\\lim_{k \\to \\infty} b_k = 0$."
                  ]
                },
                {
                  "kind": "prose",
                  "text": "Because each step reverses direction and travels shorter than the previous step, the true sum $S$ is forever trapped between every consecutive pair of partial sums $S_n$ and $S_{n+1}$. Consequently, the **Alternating Series Estimation Theorem** bounds the remainder using only the magnitude of the very first omitted term:"
                },
                {
                  "kind": "prose",
                  "text": "$$|R_n| = |S - S_n| \\le b_{n+1}$$"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Absolute vs. Conditional Convergence"
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Classification",
                      "Condition",
                      "Benchmark Example"
                    ],
                    [
                      "Absolutely convergent",
                      "$\\sum |a_k|$ converges (implies $\\sum a_k$ converges regardless of ordering)",
                      "$\\sum (-1)^{k-1}/k^2 = \\pi^2/12$, $\\cos(1) = \\sum (-1)^j/(2j)!$"
                    ],
                    [
                      "Conditionally convergent",
                      "$\\sum a_k$ converges, but $\\sum |a_k|$ diverges (order-sensitive!)",
                      "$\\sum (-1)^{k-1}/k = \\ln 2$"
                    ],
                    [
                      "Divergent",
                      "$\\lim a_k \\neq 0$ or partial sums fail to settle",
                      "$\\sum (-1)^{k-1} k/(k+1)$"
                    ]
                  ]
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Alternating signs alone do **not** make a series converge! In $\\sum_{k=1}^{\\infty} (-1)^{k-1} \\frac{k}{k+1}$, the magnitudes approach $1 \\neq 0$, so partial sums bounce back and forth by nearly $1$ forever and diverge by the $n$th-term test."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Bound alternating partial sums to machine precision"
                },
                seriesAlternating.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "Alternating Series Test: if bₖ > 0 decreases monotonically and lim bₖ = 0, then Σ (−1)^(k−1) bₖ converges.",
                    "Leibniz Remainder Bound: when those two hypotheses hold, |S − Sₙ| ≤ bₙ₊₁ (the magnitude of the first omitted term).",
                    "Σ aₖ converges absolutely if Σ |aₖ| < ∞, and conditionally if Σ aₖ converges while Σ |aₖ| = ∞.",
                    "Standard math libraries use alternating Maclaurin bounds like 1/(2k+2)! to choose exact polynomial degrees for sin and cos."
                  ]
                }
              ],
              "book": seriesAlternating.book
            }
          ],
          "checkpoints": [
            {
              "id": "ext-math-series-checkpoint",
              "title": "Series & Approximation Checkpoint",
              "summary": "Test series for convergence, build Taylor polynomials, bound their error, and step Newton's method.",
              "learningObjectives": [
                "Choose a convergence test and sum geometric series exactly.",
                "Build Taylor polynomials, size them with an error bound, and run Newton's method."
              ],
              "contentVersion": "1.0.0",
              "prereqs": [
                "ext-math-series-alternating"
              ],
              "questions": [
                {
                  "id": "math-series-q1",
                  "prompt": "What is the sum of the geometric series 1 + 2/3 + (2/3)² + (2/3)³ + …?",
                  "explain": "Here a = 1 and r = 2/3. Since |r| < 1, the series converges to a / (1 − r) = 1 / (1/3) = 3.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "2",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "3/2",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "3",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "It diverges.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-series-q2",
                  "prompt": "The harmonic series 1 + 1/2 + 1/3 + … has terms that tend to 0. Does it converge?",
                  "explain": "No. Grouping the terms into blocks 1/3 + 1/4, then 1/5 + … + 1/8, and so on gives infinitely many blocks that each exceed 1/2, so the partial sums pass every bound; they grow like ln n. Terms tending to 0 is necessary for convergence, not sufficient.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "Yes, because its terms tend to 0.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "No: its partial sums grow without bound, roughly like ln n.",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "Yes, it converges to 2.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "Yes, it converges to ln 2.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-series-q3",
                  "prompt": "Apply the ratio test to the series Σ 2ᵏ/k!. What is L = lim(k -> ∞) |aₖ₊₁/aₖ|, and what does it show?",
                  "explain": "aₖ₊₁/aₖ = (2ᵏ⁺¹/(k + 1)!) / (2ᵏ/k!) = 2/(k + 1), which tends to 0. Since L = 0 < 1, the series converges (from k = 0 its sum is e²).",
                  "choices": [
                    {
                      "id": "a",
                      "label": "L = 2, so the series diverges.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "L = 1, so the test is inconclusive.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "L = 1/2, so the series converges.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "L = 0, so the series converges.",
                      "correct": true
                    }
                  ]
                },
                {
                  "id": "math-series-q4",
                  "prompt": "What is the degree-3 Maclaurin polynomial of sin x?",
                  "explain": "At 0: sin 0 = 0, sin′ 0 = cos 0 = 1, sin″ 0 = −sin 0 = 0, and sin‴ 0 = −cos 0 = −1. Dividing each by k! gives T₃(x) = x − x³/3! = x − x³/6.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "x − x³/6",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "x − x³/3",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "1 − x²/2",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "x + x³/6",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-series-q5",
                  "prompt": "In the Taylor polynomial of f centered at a, what is the coefficient of (x − a)ᵏ?",
                  "explain": "Differentiating (x − a)ᵏ exactly k times leaves the constant k!, so matching the k-th derivative of f at a requires the coefficient f⁽ᵏ⁾(a)/k!.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "f⁽ᵏ⁾(a)",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "f⁽ᵏ⁾(a)/k!",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "f(a)ᵏ/k!",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "f⁽ᵏ⁾(0)·aᵏ",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-series-q6",
                  "prompt": "The Lagrange bound for the degree-n Maclaurin polynomial of eˣ at x = 1 is 3/(n + 1)!. What is the smallest n that guarantees an error below 10⁻⁶?",
                  "explain": "The bound drops below 10⁻⁶ once (n + 1)! > 3,000,000. 9! = 362,880 is too small and 10! = 3,628,800 is large enough, so n + 1 = 10 and n = 9.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "n = 6",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "n = 8",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "n = 9",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "n = 10",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-series-q7",
                  "prompt": "One step of Newton's method for f(x) = x² − 5 from x₀ = 2 gives which x₁?",
                  "explain": "x₁ = x₀ − f(x₀)/f′(x₀) = 2 − (4 − 5)/4 = 2 + 0.25 = 2.25. The true root √5 ≈ 2.2361 is already within 0.014.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "1.75",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "2.25",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "2.5",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "2.2361",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-series-q8",
                  "prompt": "Near a simple root, Newton's errors went 8.6 × 10⁻², 2.5 × 10⁻³, 2.1 × 10⁻⁶. What does this pattern show?",
                  "explain": "Each error is roughly a constant times the square of the previous one, so the number of correct digits about doubles per step. That is quadratic convergence; the next error is about 10⁻¹².",
                  "choices": [
                    {
                      "id": "a",
                      "label": "Quadratic convergence: each error is roughly a constant times the square of the last, so correct digits about double.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "Linear convergence: the error shrinks by the same factor at every step.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "Divergence: the method is about to fail.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "Bisection speed: one more correct binary digit per step.",
                      "correct": false
                    }
                  ]
                }
              ]
            }
          ]
        };
