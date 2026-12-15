import type { MathTopic } from './types.js';
import * as integralsFundamentalTheorem from '../books/integralsFundamentalTheorem.js';
import * as integralsImproper from '../books/integralsImproper.js';
import * as integralsRiemann from '../books/integralsRiemann.js';
import * as integralsSubstitution from '../books/integralsSubstitution.js';

export const integralsTopic: MathTopic = {
          "id": "ext-math-integrals",
          "problems": [],
          "title": "Integral Calculus & Accumulation",
          "summary": "Area under curves, Riemann sums, the Fundamental Theorem of Calculus, improper integrals, and probability densities.",
          "lessons": [
            {
              "id": "ext-math-integrals-riemann",
              "title": "The Definite Integral as Accumulated Area",
              "summary": "Unpack the area problem: approximating continuous curves with Riemann rectangular partitions and taking limits to infinity.",
              "estimatedMinutes": 15,
              "tags": ["calculus", "integrals", "riemann-sums", "accumulation"],
              "contentVersion": "1.1.0",
              "learningObjectives": [
                "Approximate curved areas with Riemann rectangular partitions.",
                "Interpret the definite integral as net signed area."
              ],
              "prereqs": [
                "ext-math-derivatives-checkpoint"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "The Area Problem"
                },
                {
                  "kind": "prose",
                  "text": "The **definite integral** $\\int_a^b f(x)\\,dx$ is the exact net area between a curve $y = f(x)$ and the x-axis from $x = a$ to $x = b$. While differential calculus breaks things down into instantaneous rates of change, integral calculus glues continuous pieces back together. Finding the area of simple geometric shapes (rectangles, triangles) is elementary, but how do we compute that exact area under an arbitrary curve?"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Riemann Sums: Partitioning the Interval"
                },
                {
                  "kind": "prose",
                  "text": "We slice the interval $[a, b]$ into $n$ equal subintervals, each of width:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\Delta x = \\frac{b - a}{n}$$"
                },
                {
                  "kind": "prose",
                  "text": "On each slice, we erect a vertical rectangle whose height is determined by the function value at a sample point $x_i^*$. The total area approximation is the sum of these rectangle areas:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\text{Area} \\approx \\sum_{i=1}^n f(x_i^*) \\Delta x$$"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Defining the Definite Integral"
                },
                {
                  "kind": "callout",
                  "tone": "remember",
                  "title": "The Definite Integral Definition",
                  "text": "As the number of rectangles $n \\to \\infty$, their width $\\Delta x \\to 0$. The approximation becomes the exact area under the curve: $$\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} \\sum_{i=1}^n f(x_i^*) \\Delta x$$ The integral sign $\\int$ is an elongated \"S\" for summa (sum), and $dx$ represents an infinitesimal width."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Net Signed Area"
                },
                {
                  "kind": "prose",
                  "text": "The definite integral computes **net signed area**:"
                },
                {
                  "kind": "list",
                  "items": [
                    "Regions where $f(x) > 0$ (above the x-axis) contribute **positive area**.",
                    "Regions where $f(x) < 0$ (below the x-axis) contribute **negative area**."
                  ]
                },
                {
                  "kind": "prose",
                  "text": "For example, $\\int_{-\\pi}^{\\pi} \\sin(x)\\,dx = 0$ because the positive bump on $[0, \\pi]$ perfectly cancels the negative trough on $[-\\pi, 0]$."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "A definite integral measures **net signed** area. Regions below the axis count as negative, so the integral can be smaller than the shaded area, even $0$."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Stack thinner rectangles"
                },
                integralsRiemann.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "The definite integral is defined as the infinite limit of a Riemann sum.",
                    "Delta x = (b - a) / n represents the uniform slice width of each rectangular partition.",
                    "Definite integrals calculate net signed area: regions above the axis are positive, below are negative.",
                    "Integrals represent continuous accumulation (velocity accumulated over time yields displacement)."
                  ]
                }
              ],
              "book": integralsRiemann.book
            },
            {
              "id": "ext-math-integrals-fundamental-theorem",
              "title": "The Fundamental Theorem of Calculus",
              "summary": "Witness the unification of calculus: proving that differentiation and integration are inverse operations, turning difficult area calculations into simple antiderivative evaluations.",
              "estimatedMinutes": 16,
              "tags": ["calculus", "integrals", "fundamental-theorem", "antiderivatives"],
              "contentVersion": "1.1.1",
              "learningObjectives": [
                "Explain why differentiation and integration are inverse operations.",
                "Evaluate definite integrals using antiderivatives."
              ],
              "prereqs": [
                "ext-math-integrals-riemann"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Unifying Two Seemingly Disconnected Worlds"
                },
                {
                  "kind": "prose",
                  "text": "The **Fundamental Theorem of Calculus** links the two halves of calculus: differentiation and integration undo each other, so area problems become antiderivative problems."
                },
                {
                  "kind": "prose",
                  "text": "For centuries, mathematicians studied two separate problems:"
                },
                {
                  "kind": "list",
                  "ordered": true,
                  "items": [
                    "**The Tangent Problem:** How fast is a curve changing at a single instant? (Derivatives)",
                    "**The Area Problem:** How much area is enclosed under a curved shape? (Integrals)"
                  ]
                },
                {
                  "kind": "prose",
                  "text": "In the late 17th century, Isaac Newton and Gottfried Wilhelm Leibniz independently made a stunning realization: **Differentiation and Integration are exact inverse processes of each other.**"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Fundamental Theorem of Calculus: Part 1"
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "FTC Part 1: The Accumulation Function",
                  "text": "Let $f$ be continuous on $[a, b]$, and define the accumulation function $g(x) = \\int_a^x f(t)\\,dt$. Then $g$ is differentiable on $(a, b)$, and: $$g'(x) = \\frac{d}{dx} \\left[ \\int_a^x f(t)\\,dt \\right] = f(x)$$ The rate at which area accumulates under $f$ as $x$ moves is exactly the current height of $f(x)$!"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Fundamental Theorem of Calculus: Part 2 (Evaluation Theorem)"
                },
                {
                  "kind": "prose",
                  "text": "Part 2 provides the formula to calculate definite integrals without evaluating limits of infinite Riemann sums:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$"
                },
                {
                  "kind": "prose",
                  "text": "where $F(x)$ is any **antiderivative** of $f(x)$ (meaning $F'(x) = f(x)$)."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Example Evaluation"
                },
                {
                  "kind": "prose",
                  "text": "To find the area under $f(x) = x^2$ from $x = 0$ to $x = 3$:"
                },
                {
                  "kind": "list",
                  "ordered": true,
                  "items": [
                    "Find antiderivative: $F(x) = \\frac{x^3}{3}$",
                    "Evaluate at bounds: $F(3) - F(0) = \\frac{3^3}{3} - \\frac{0^3}{3} = 9 - 0 = 9$."
                  ]
                },
                {
                  "kind": "prose",
                  "text": "In two steps, we computed an exact curved area that would have required extensive algebraic summations with Riemann sums!"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Basic Antiderivative Rules"
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Function f(x)",
                      "Antiderivative F(x) = ∫ f(x) dx",
                      "Notes"
                    ],
                    [
                      "$x^n$",
                      "$\\frac{x^{n+1}}{n+1} + C$",
                      "Power Rule for Integrals ($n \\neq -1$)"
                    ],
                    [
                      "$\\frac{1}{x}$",
                      "$\\ln|x| + C$",
                      "Natural log derivative inverse"
                    ],
                    [
                      "$e^x$",
                      "$e^x + C$",
                      "Its own derivative and integral"
                    ],
                    [
                      "$\\cos(x)$",
                      "$\\sin(x) + C$",
                      "Sign preserved"
                    ],
                    [
                      "$\\sin(x)$",
                      "$-\\cos(x) + C$",
                      "Negative sign"
                    ]
                  ]
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "The Fundamental Theorem needs both ends: $\\int_a^b f(x)\\,dx = F(b) - F(a)$. Using only $F(b)$ measures from wherever $F$ happens to be zero."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Shortcut the area with F(b) − F(a)"
                },
                integralsFundamentalTheorem.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "The Fundamental Theorem of Calculus proves differentiation and integration are inverse operations.",
                    "d/dx [ ∫ₐˣ f(t) dt ] = f(x): taking the derivative of an accumulation function recovers the original curve.",
                    "Evaluation Theorem: ∫ₐᵇ f(x) dx = F(b) - F(a), where F is any antiderivative of f.",
                    "The + C constant of integration represents the infinite family of curves sharing identical slopes."
                  ]
                }
              ],
              "book": integralsFundamentalTheorem.book
            },
            {
              "id": "ext-math-integrals-improper",
              "title": "Improper Integrals & Probability Densities",
              "summary": "Extend the definite integral to infinite intervals, decide when an infinitely long region has finite area, and use densities to compute probabilities and expected values.",
              "estimatedMinutes": 16,
              "tags": ["calculus", "improper-integrals", "probability-densities"],
              "contentVersion": "1.0.2",
              "learningObjectives": [
                "Evaluate an improper integral as a limit of definite integrals and decide whether it converges.",
                "Apply the p-test: the integral of x⁻ᵖ from 1 to ∞ converges exactly when p > 1.",
                "Use a probability density to compute probabilities and the mean of an exponential waiting time."
              ],
              "prereqs": [
                "ext-math-integrals-fundamental-theorem"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Area Over an Endless Interval"
                },
                {
                  "kind": "prose",
                  "text": "An **improper integral** integrates over an unbounded interval, or an integrand that blows up, by taking a limit of ordinary definite integrals. For an interval that runs to infinity:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\int_a^{\\infty} f(x)\\,dx = \\lim_{b \\to \\infty} \\int_a^b f(x)\\,dx$$"
                },
                {
                  "kind": "prose",
                  "text": "If the limit is a finite number, the integral **converges** to it; otherwise it **diverges**. The Fundamental Theorem still does the work: compute $F(b) - F(a)$, then let $b \\to \\infty$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Two Curves, Two Fates"
                },
                {
                  "kind": "prose",
                  "text": "Both $1/x^2$ and $1/x$ shrink toward $0$ as $x \\to \\infty$, but at different speeds:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\int_1^{b} \\frac{dx}{x^2} = 1 - \\frac{1}{b} \\to 1 \\qquad \\int_1^{b} \\frac{dx}{x} = \\ln b \\to \\infty$$"
                },
                {
                  "kind": "prose",
                  "text": "The first region is infinitely long yet has area exactly $1$. The second area grows without bound, only slowly: at $b = 10^8$ it is still just $18.42$."
                },
                {
                  "kind": "callout",
                  "tone": "remember",
                  "title": "The p-Test",
                  "text": "For $p > 1$, $\\int_1^{\\infty} x^{-p}\\,dx = \\frac{1}{p - 1}$. For $p \\le 1$, the integral diverges. The boundary case $p = 1$ is $1/x$, whose antiderivative $\\ln x$ never levels off."
                },
                {
                  "kind": "prose",
                  "text": "The same idea handles an integrand that blows up at an endpoint. Since $2\\sqrt{x}$ is an antiderivative of $1/\\sqrt{x}$, $\\int_0^1 \\frac{dx}{\\sqrt{x}} = \\lim_{a \\to 0^+} \\left(2 - 2\\sqrt{a}\\right) = 2$, a finite area under a curve with a vertical asymptote."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Probability Densities"
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "Probability in One Paragraph",
                  "text": "A **random variable** $X$ is a number decided by chance, such as the roll of a die or the wait for the next request. A **probability** is a number from $0$ (impossible) to $1$ (certain) that measures how often an event happens over many repeats; the probabilities of all possible outcomes add to $1$. When $X$ takes separate values you list them: a fair die gives each face probability $1/6$, and its mean is the probability-weighted average $\\sum x\\,P(X = x) = 3.5$. A waiting time can be any real number, so a list will not do: a density $f$ spreads the total probability $1$ along the number line, and areas under $f$ replace the sums. The Discrete Math & Probability chapter builds these ideas from counting."
                },
                {
                  "kind": "prose",
                  "text": "A **probability density** $f$ describes a continuous random quantity $X$, such as a waiting time. Probabilities are areas under it:"
                },
                {
                  "kind": "list",
                  "items": [
                    "$f(x) \\ge 0$ for every $x$.",
                    "The total area is $1$: $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$.",
                    "$P(a \\le X \\le b) = \\int_a^b f(x)\\,dx$, so any single value has probability $0$.",
                    "The mean is $E[X] = \\int_{-\\infty}^{\\infty} x\\,f(x)\\,dx$ when that integral converges."
                  ]
                },
                {
                  "kind": "prose",
                  "text": "The **exponential density** $f(x) = \\lambda e^{-\\lambda x}$ for $x \\ge 0$ (and $0$ for $x < 0$) models the time until the next event when events arrive independently at an average rate $\\lambda$: requests reaching a server, packets on a link, failures in a fleet of disks. Its total area, tail probability, and mean are:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\int_0^{\\infty} \\lambda e^{-\\lambda x}\\,dx = \\lim_{b \\to \\infty} \\left(1 - e^{-\\lambda b}\\right) = 1 \\qquad P(X > t) = e^{-\\lambda t} \\qquad E[X] = \\frac{1}{\\lambda}$$"
                },
                {
                  "kind": "prose",
                  "text": "The mean needs integration by parts; the Practice lab confirms it with a Riemann sum. With $\\lambda = 0.5$ requests per second, the mean wait is $2$ seconds and $P(X > 4) = e^{-2} \\approx 0.135$."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "A Density Is Not a Probability",
                  "text": "Only areas under $f$ are probabilities, so a density's height may exceed $1$. With $\\lambda = 2$, the exponential density starts at $f(0) = 2$ and still has total area $1$."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "A curve that shrinks to $0$ does not guarantee a finite area. $1/x \\to 0$, yet $\\int_1^{\\infty} dx/x$ diverges; the height must fall fast enough, as $1/x^2$ does."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Push the upper limit to infinity"
                },
                integralsImproper.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "An improper integral is a limit of definite integrals: ∫ₐ^∞ f(x) dx = lim(b → ∞) ∫ₐᵇ f(x) dx.",
                    "p-test: ∫₁^∞ x⁻ᵖ dx converges to 1/(p − 1) when p > 1 and diverges when p ≤ 1.",
                    "A probability density is nonnegative with total area 1; probabilities are areas under it, not heights.",
                    "The exponential density λe^(−λx) has P(X > t) = e^(−λt) and mean 1/λ."
                  ]
                }
              ],
              "book": integralsImproper.book
            },
            {
              "id": "ext-math-integrals-substitution",
              "title": "Integration by Substitution & Reversing the Chain Rule",
              "summary": "Unpack composite integrands f(g(x))g'(x) by changing variables to u = g(x), and transform definite integration bounds cleanly into u-space.",
              "estimatedMinutes": 15,
              "tags": ["calculus", "integrals", "u-substitution", "chain-rule"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "Recognize composite integrands of the form f(g(x))·g'(x) and substitute u = g(x), du = g'(x) dx.",
                "Adjust constant factors when g'(x) differs from the outer factor by a scalar multiple.",
                "Transform definite integral bounds from [a, b] in x to [g(a), g(b)] in u without back-substituting."
              ],
              "prereqs": [
                "ext-math-integrals-improper"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Undoing the Chain Rule"
                },
                {
                  "kind": "prose",
                  "text": "**Integration by substitution** (often called **$u$-substitution**) is the exact inverse of the Chain Rule, transforming a composite integral $\\int f(g(x))\\,g'(x)\\,dx$ into a simpler integral $\\int f(u)\\,du$ through the change of variables $u = g(x)$ and $du = g'(x)\\,dx$. Whenever an antiderivative $F$ satisfies $F' = f$, differentiating $F(g(x))$ produces $f(g(x)) \\cdot g'(x)$; reading that identity backward gives:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du = F(u) + C = F(g(x)) + C$$"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Matching Differentials & Constant Multiples"
                },
                {
                  "kind": "prose",
                  "text": "In practice, the exact derivative $g'(x)$ may be off by a constant factor. Because constants factor across integrals, we divide by that constant—never by a variable expression:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\int x e^{-x^2}\\,dx \\xrightarrow{u = -x^2,\\; du = -2x\\,dx} -\\frac{1}{2}\\int e^u\\,du = -\\frac{1}{2}e^{-x^2} + C$$"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Definite Substitution: Map the Bounds to u"
                },
                {
                  "kind": "prose",
                  "text": "For a definite integral on $[a, b]$ where $g'$ is continuous, changing variables transforms **both** the integrand and the endpoints:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\int_a^b f(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du = F(g(b)) - F(g(a))$$"
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Original Integral in x",
                      "Choice of u and du",
                      "Transformed Integral in u"
                    ],
                    [
                      "$\\int_0^1 6x(x^2 + 1)^2\\,dx$",
                      "$u = x^2 + 1,\\; 6x\\,dx = 3\\,du$",
                      "$\\int_1^2 3u^2\\,du = [u^3]_1^2 = 7$"
                    ],
                    [
                      "$\\int_0^b 2x e^{-x^2}\\,dx$",
                      "$u = x^2,\\; du = 2x\\,dx$",
                      "$\\int_0^{b^2} e^{-u}\\,du = 1 - e^{-b^2}$"
                    ],
                    [
                      "$\\int_{-2}^2 2x(x^2 + 1)^3\\,dx$",
                      "$u = x^2 + 1,\\; u(-2) = u(2) = 5$",
                      "$\\int_5^5 u^3\\,du = 0$"
                    ]
                  ]
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Never evaluate an antiderivative $F(u)$ at the original $x$-endpoints $a$ and $b$! In $\\int_0^1 6x(x^2 + 1)^2\\,dx$, plugging $0$ and $1$ into $u^3$ gives $1$ instead of the true value $2^3 - 1^3 = 7$. Either map the bounds to $[g(a), g(b)]$ immediately or rewrite $F(u)$ back in terms of $x$ first."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Verify u-substitution against numerical quadrature"
                },
                integralsSubstitution.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "u-substitution reverses the Chain Rule: ∫ f(g(x))g'(x) dx = ∫ f(u) du with u = g(x) and du = g'(x) dx.",
                    "Constant discrepancies in du can be balanced by multiplying and dividing by a constant; missing variable factors cannot.",
                    "For definite integrals, transform the limits to u(a) and u(b) so ∫ₐᵇ f(g(x))g'(x) dx = ∫_{g(a)}^{g(b)} f(u) du.",
                    "In probability and ML, u-substitution normalizes Gaussian/Rayleigh integrals and underpins normalizing flows."
                  ]
                }
              ],
              "book": integralsSubstitution.book
            }
          ],
          "checkpoints": [
            {
              "id": "ext-math-integrals-checkpoint",
              "title": "Integral Calculus Checkpoint",
              "summary": "Build integrals from Riemann sums, evaluate them with the Fundamental Theorem, and test improper integrals and densities.",
              "learningObjectives": [
                "Evaluate definite integrals with antiderivatives and read the sign of signed area.",
                "Decide whether an improper integral converges, and check the two conditions on a probability density."
              ],
              "contentVersion": "1.1.0",
              "prereqs": [
                "ext-math-integrals-substitution"
              ],
              "questions": [
                {
                  "id": "math-integ-q1",
                  "prompt": "How is the definite integral ∫ₐᵇ f(x) dx formally defined in terms of Riemann sums?",
                  "explain": "The definite integral is defined as the infinite limit of Riemann sums as partition width Δx shrinks to zero and the number of slices n approaches infinity.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "As the limit of the sum of rectangular areas ∑ f(xᵢ*) Δx as the number of partitions n -> ∞.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "As the difference quotient [f(b) - f(a)] / (b - a).",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "As the derivative of f(x) evaluated at the midpoint (a + b) / 2.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-integ-q2",
                  "prompt": "If a curve y = f(x) lies entirely below the x-axis on the interval [a, b], what is the sign of ∫ₐᵇ f(x) dx?",
                  "explain": "Definite integrals calculate net signed area: f(x) < 0 produces negative rectangle heights f(xᵢ*) < 0, yielding a negative integral value.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "Negative, because definite integrals evaluate net signed area where regions below the axis count as negative.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "Positive, because area is always geometrically strictly positive.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "Zero, because only regions above the axis are integrated.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-integ-q3",
                  "prompt": "According to Part 1 of the Fundamental Theorem of Calculus, what is d/dx [ ∫ₐˣ f(t) dt ] for a continuous function f?",
                  "explain": "The rate of change of the area accumulation function g(x) = ∫ₐˣ f(t) dt with respect to x is simply the current height of the boundary curve f(x).",
                  "choices": [
                    {
                      "id": "a",
                      "label": "f(x)",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "F(x) - F(a)",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "f'(x)",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-integ-q4",
                  "prompt": "According to the Evaluation Theorem (FTC Part 2), how do you calculate ∫ₐᵇ f(x) dx using an antiderivative F(x)?",
                  "explain": "The Evaluation Theorem establishes that any definite integral can be evaluated by subtracting the value of any antiderivative at the lower limit from its value at the upper limit: F(b) - F(a).",
                  "choices": [
                    {
                      "id": "a",
                      "label": "F(b) - F(a), where F'(x) = f(x).",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "F'(b) - F'(a).",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "[F(b) - F(a)] / (b - a).",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-integ-q5",
                  "prompt": "What is the value of the improper integral ∫₁^∞ 1/x² dx?",
                  "explain": "∫₁ᵇ x⁻² dx = 1 − 1/b. As b -> ∞, 1/b -> 0, so the integral converges to 1 even though the region is infinitely long.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "It diverges, because the interval is infinite.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "0",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "1",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "2",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-integ-q6",
                  "prompt": "Which of these improper integrals diverges?",
                  "explain": "By the p-test, ∫₁^∞ x⁻ᵖ dx converges only for p > 1. For p = 1, ∫₁ᵇ dx/x = ln b grows without bound even though 1/x -> 0. The powers 2 and 1.5 exceed 1, and e⁻ˣ decays faster than any power, so the other three converge.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "∫₁^∞ 1/x² dx",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "∫₁^∞ 1/x dx",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "∫₁^∞ 1/x^1.5 dx",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "∫₁^∞ e⁻ˣ dx",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-integ-q7",
                  "prompt": "Which conditions must a function f satisfy to be a probability density?",
                  "explain": "Probabilities are areas under a density, so f must be nonnegative everywhere and have total area 1. Its height may exceed 1: the exponential density 2e⁻²ˣ has f(0) = 2.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "0 ≤ f(x) ≤ 1 for every x.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "f(x) ≥ 0 for every x, and the integral of f over the whole real line equals 1.",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "f is decreasing and f(0) = 1.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "The integral of f over the whole real line equals 0.",
                      "correct": false
                    }
                  ]
                }
              ]
            }
          ]
        };
