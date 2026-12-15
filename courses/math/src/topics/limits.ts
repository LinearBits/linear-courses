import type { MathTopic } from './types.js';
import * as limitsContinuity from '../books/limitsContinuity.js';
import * as limitsGrowthRates from '../books/limitsGrowthRates.js';
import * as limitsIntuition from '../books/limitsIntuition.js';
import * as limitsSqueeze from '../books/limitsSqueeze.js';

export const limitsTopic: MathTopic = {
          "id": "ext-math-limits",
          "problems": [],
          "title": "Limits & Rates of Change",
          "summary": "Approaching values, continuity, the foundational limit definition of calculus, and comparing growth rates at infinity.",
          "lessons": [
            {
              "id": "ext-math-limits-intuition",
              "title": "Intuition of Limits & Approaching Infinity",
              "summary": "Explore the foundational pillar of calculus: predicting the behavior of a function as inputs get arbitrarily close to a target.",
              "estimatedMinutes": 12,
              "tags": ["calculus", "limits", "indeterminate-forms", "one-sided-limits"],
              "contentVersion": "1.1.0",
              "learningObjectives": [
                "Evaluate limits algebraically to resolve 0/0 indeterminate forms.",
                "Distinguish one-sided limits from two-sided limits."
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "What Is a Limit?"
                },
                {
                  "kind": "prose",
                  "text": "A **limit** is the value a function's output gets arbitrarily close to as its input approaches a target, even when the function is undefined at the target itself. In standard algebra, evaluating a function means plugging in a number: $f(2) = 2^2 = 4$. But in calculus, we frequently face expressions where plugging in a number directly results in an undefined operation, like dividing by zero ($0/0$)."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "The Core Question of Limits",
                  "text": "A limit does not ask: **\"What is the function value AT $x = c$?\"** Instead, it asks: **\"What value does $f(x)$ get arbitrarily close to as $x$ approaches $c$ from both sides?\"**"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Resolving the Indeterminate Form 0/0"
                },
                {
                  "kind": "prose",
                  "text": "Consider the rational function:"
                },
                {
                  "kind": "prose",
                  "text": "$$f(x) = \\frac{x^2 - 1}{x - 1}$$"
                },
                {
                  "kind": "prose",
                  "text": "If we attempt direct substitution at $x = 1$, we get $(1 - 1)/(1 - 1) = 0/0$, which is undefined. However, factoring the numerator reveals the hidden behavior:"
                },
                {
                  "kind": "prose",
                  "text": "$$f(x) = \\frac{(x - 1)(x + 1)}{x - 1} = x + 1 \\quad (\\text{for } x \\neq 1)$$"
                },
                {
                  "kind": "prose",
                  "text": "As $x$ approaches $1$ (e.g. $1.001$, $1.0001$ or $0.999$, $0.9999$), $x + 1$ approaches $2$. Therefore, we say:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = 2$$"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "One-Sided Limits"
                },
                {
                  "kind": "prose",
                  "text": "For a two-sided limit $\\lim_{x \\to c} f(x)$ to exist, the function must approach the **exact same value** from both the left and right:"
                },
                {
                  "kind": "list",
                  "items": [
                    "**Left-hand limit:** $\\lim_{x \\to c^-} f(x)$ (approaching from values smaller than $c$)",
                    "**Right-hand limit:** $\\lim_{x \\to c^+} f(x)$ (approaching from values larger than $c$)"
                  ]
                },
                {
                  "kind": "prose",
                  "text": "If $\\lim_{x \\to c^-} f(x) = L$ and $\\lim_{x \\to c^+} f(x) = L$, then $\\lim_{x \\to c} f(x) = L$. If they disagree, the two-sided limit does not exist (DNE)."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Limits at Infinity & End Behavior"
                },
                {
                  "kind": "prose",
                  "text": "When we investigate $\\lim_{x \\to \\infty} f(x)$, we analyze the horizontal asymptotes of a graph. For example, for $f(x) = 1/x$, as $x$ grows without bound into millions and billions, $1/x$ shrinks ever closer to $0$. Thus, $\\lim_{x \\to \\infty} \\frac{1}{x} = 0$."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Getting $0/0$ from direct substitution does **not** mean the limit is undefined. It means the expression needs simplifying or a closer look before you can name the limit."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Squeeze toward the limit"
                },
                limitsIntuition.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "Limits examine trend and proximity as you get arbitrarily close to a point, independent of whether the point itself exists.",
                    "0/0 is an indeterminate signal that algebraic simplification or cancellation is required.",
                    "A two-sided limit exists if and only if the left-hand limit equals the right-hand limit.",
                    "Limits at infinity reveal the long-term horizontal asymptotic behavior of functions."
                  ]
                }
              ],
              "book": limitsIntuition.book
            },
            {
              "id": "ext-math-limits-continuity",
              "title": "Continuity & Rates of Change",
              "summary": "Bridge from static limit evaluations to continuous geometry and the average rate of change difference quotient.",
              "estimatedMinutes": 14,
              "tags": ["calculus", "continuity", "discontinuities", "difference-quotient"],
              "contentVersion": "1.1.1",
              "learningObjectives": [
                "Apply the three-part definition of continuity at a point.",
                "Calculate average rate of change using the difference quotient."
              ],
              "prereqs": [
                "ext-math-limits-intuition"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "The Three-Part Definition of Continuity"
                },
                {
                  "kind": "prose",
                  "text": "Informally, a continuous function is one you can sketch without lifting your pencil from the paper. Mathematically, a function $f$ is continuous at a number $c$ if and only if three conditions hold simultaneously:"
                },
                {
                  "kind": "steps",
                  "steps": [
                    {
                      "title": "1. The function is defined at c",
                      "caption": "$f(c)$ exists and produces a real number (no holes or vertical asymptotes)."
                    },
                    {
                      "title": "2. The limit exists at c",
                      "caption": "$\\lim_{x \\to c} f(x)$ exists (left and right limits meet at the same height)."
                    },
                    {
                      "title": "3. The limit equals the function value",
                      "caption": "$\\lim_{x \\to c} f(x) = f(c)$ (the graph passes through the target point without jumps)."
                    }
                  ]
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Types of Discontinuity"
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Type",
                      "Behavior",
                      "Classic Example"
                    ],
                    [
                      "Removable (Hole)",
                      "Limit exists, but $f(c)$ is undefined or differs from it",
                      "$f(x) = (x^2-4)/(x-2)$ at $x=2$"
                    ],
                    [
                      "Jump",
                      "Left-hand limit does not equal right-hand limit",
                      "Step function $f(x) = \\lfloor x \\rfloor$"
                    ],
                    [
                      "Infinite",
                      "Values grow unbounded towards $\\pm\\infty$",
                      "$f(x) = 1/x^2$ at $x=0$"
                    ]
                  ]
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "From Secant Lines to Average Rate of Change"
                },
                {
                  "kind": "prose",
                  "text": "To measure how fast a quantity changes over an interval $[x, x + h]$, we draw a **secant line** through $(x, f(x))$ and $(x+h, f(x+h))$."
                },
                {
                  "kind": "prose",
                  "text": "The slope of this secant line is the **Difference Quotient**:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\text{Average Rate of Change} = \\frac{\\Delta y}{\\Delta x} = \\frac{f(x + h) - f(x)}{h}$$"
                },
                {
                  "kind": "prose",
                  "text": "If $h$ is large, this gives only an average speed over a journey. But what if $h$ shrinks toward zero? That question is the birth of the derivative."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "A limit existing at $c$ is not enough for continuity. The function must also be defined at $c$, and $f(c)$ must equal that limit."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Test three functions for continuity"
                },
                limitsContinuity.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "Continuity requires that the limit exists and exactly equals the actual function value at that point.",
                    "Polynomials, exponentials, and trigonometric functions are continuous on their entire domains.",
                    "The difference quotient [f(x+h) - f(x)] / h represents the exact average rate of change over the interval [x, x + h]."
                  ]
                }
              ],
              "book": limitsContinuity.book
            },
            {
              "id": "ext-math-limits-growth-rates",
              "title": "Limits at Infinity & Comparing Growth Rates",
              "summary": "Use limits at infinity to rank how fast functions grow: the calculus behind Big-O, Θ, and the growth hierarchy of algorithms.",
              "estimatedMinutes": 14,
              "tags": ["calculus", "limits-at-infinity", "growth-rates", "big-o"],
              "contentVersion": "1.0.1",
              "learningObjectives": [
                "Evaluate limits at infinity of rational functions by dividing by the dominant power.",
                "Compare growth rates with the limit of a ratio and connect the result to Big-O and Θ.",
                "Order logarithmic, polynomial, exponential, and factorial growth."
              ],
              "prereqs": [
                "ext-math-limits-continuity"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Which Function Wins in the Long Run?"
                },
                {
                  "kind": "prose",
                  "text": "A **growth rate** describes how fast a function increases as its input grows without bound. To compare two growth rates, take the limit at infinity of their ratio, $\\lim_{n \\to \\infty} f(n)/g(n)$. This is the question behind every running-time analysis: when the input size $n$ gets large, which cost dominates?"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Limits at Infinity of Rational Functions"
                },
                {
                  "kind": "prose",
                  "text": "For a ratio of polynomials, only the highest powers matter for large $n$. Divide the numerator and the denominator by the highest power of $n$ in the denominator, then let every term with $n$ left in a denominator fade to $0$:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\lim_{n \\to \\infty} \\frac{3n^2 + 5n}{n^2 + 1} = \\lim_{n \\to \\infty} \\frac{3 + 5/n}{1 + 1/n^2} = \\frac{3 + 0}{1 + 0} = 3$$"
                },
                {
                  "kind": "list",
                  "items": [
                    "**Equal degrees:** the limit is the ratio of the leading coefficients.",
                    "**Lower degree on top:** the limit is $0$, as in $\\lim_{n \\to \\infty} (2n + 7)/n^2 = 0$.",
                    "**Higher degree on top:** the ratio grows without bound, toward $+\\infty$ or $-\\infty$ depending on the signs of the leading coefficients."
                  ]
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Limit Test for Growth"
                },
                {
                  "kind": "prose",
                  "text": "Let $f$ and $g$ be positive for large $n$, and suppose $L = \\lim_{n \\to \\infty} f(n)/g(n)$ exists or is $\\infty$. The value of $L$ ranks the two functions:"
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Limit L",
                      "Meaning",
                      "Notation"
                    ],
                    [
                      "$L = 0$",
                      "$f$ grows strictly slower than $g$",
                      "$f = o(g)$: $f = O(g)$ but not $\\Theta(g)$"
                    ],
                    [
                      "$0 < L < \\infty$",
                      "Same growth rate, up to a constant factor",
                      "$f = \\Theta(g)$"
                    ],
                    [
                      "$L = \\infty$",
                      "$f$ grows strictly faster than $g$",
                      "$g = o(f)$"
                    ]
                  ]
                },
                {
                  "kind": "prose",
                  "text": "For example, $\\lim_{n \\to \\infty} (3n^2 + 5n)/n^2 = 3$, so $3n^2 + 5n = \\Theta(n^2)$. Constant factors and lower-order terms can change the value of a finite, nonzero $L$, but never whether $L$ is $0$, finite, or infinite. That is why Big-O ignores them."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "When the Limit Does Not Exist",
                  "text": "The limit test is a convenient sufficient check, not the definition of Big-O. For $f(n) = n(2 + \\sin n)$ the ratio $f(n)/n$ keeps oscillating between $1$ and $3$, so it has no limit, yet $f = \\Theta(n)$ because $n \\le f(n) \\le 3n$ for every $n$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Growth Hierarchy"
                },
                {
                  "kind": "prose",
                  "text": "For every constant $k > 0$ and base $b > 1$, each function below grows strictly slower than the next, so the ratio of a left function to a right one tends to $0$:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\log n \\ll n^k \\ll b^n \\ll n!$$"
                },
                {
                  "kind": "prose",
                  "text": "Two of these limits are worth seeing. Substituting $n = 2^m$ turns $\\log_2 n / n$ into $m / 2^m$: the top adds $1$ each time the bottom doubles, so the ratio falls to $0$. For $n^3 / 2^n$, each step multiplies the ratio by $\\left(\\frac{n+1}{n}\\right)^3 \\cdot \\frac{1}{2}$, which approaches $\\frac{1}{2}$, so the ratio eventually shrinks by about half per step."
                },
                {
                  "kind": "list",
                  "items": [
                    "$\\log n$: binary search halves the remaining range at each step.",
                    "$n \\log n$: merge sort, which sits between $n$ and $n^2$.",
                    "$n^2$: comparing every pair of items, as insertion sort does in the worst case.",
                    "$2^n$: trying every subset of $n$ items.",
                    "$n!$: trying every ordering of $n$ items."
                  ]
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Comparing values at a few small inputs does not decide growth. $n^{10} > 2^n$ at $n = 30$, yet $2^n$ overtakes for good at $n = 59$ and $\\lim_{n \\to \\infty} n^{10}/2^n = 0$. Only the limit, or a bound that holds for all large $n$, settles the race."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Race the ratios"
                },
                limitsGrowthRates.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "For a limit at infinity of a rational function, divide by the highest power: only the leading terms survive.",
                    "lim f/g = 0 means f grows slower, a finite positive limit means the same growth class (Θ), and ∞ means f grows faster.",
                    "Constant factors and lower-order terms never move a function between growth classes, which is why Big-O ignores them.",
                    "log n ≪ nᵏ ≪ bⁿ ≪ n! for every k > 0 and b > 1; small-input spot checks can point the wrong way."
                  ]
                }
              ],
              "book": limitsGrowthRates.book
            },
            {
              "id": "ext-math-limits-squeeze",
              "title": "The Squeeze Theorem & Oscillating Bounds",
              "summary": "Pinch unruly or oscillating functions between simpler lower and upper bounds to prove limits that algebra alone cannot simplify.",
              "estimatedMinutes": 14,
              "tags": ["calculus", "squeeze-theorem", "trigonometric-limits"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "State and apply the Squeeze (Sandwich) Theorem using pinching lower and upper bounds.",
                "Prove lim(x -> 0) x² sin(1/x) = 0 despite infinite oscillation near 0.",
                "Use the geometric circle squeeze cos θ ≤ sin(θ)/θ ≤ 1 to establish lim(θ -> 0) sin(θ)/θ = 1."
              ],
              "prereqs": [
                "ext-math-limits-growth-rates"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Trapping an Unruly Function"
                },
                {
                  "kind": "prose",
                  "text": "The **Squeeze Theorem** (also called the Sandwich or Pinching Theorem) determines the limit of a complicated function by trapping it between two simpler functions that converge to the exact same value. Suppose that for every $x \\neq c$ in an open interval around $c$, we have:"
                },
                {
                  "kind": "prose",
                  "text": "$$g(x) \\le f(x) \\le h(x)$$"
                },
                {
                  "kind": "prose",
                  "text": "If the lower floor and upper ceiling meet at the same limit $L$ as $x \\to c$—that is, $\\lim_{x \\to c} g(x) = L$ and $\\lim_{x \\to c} h(x) = L$—then the middle function has nowhere else to go:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\lim_{x \\to c} f(x) = L$$"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Damping Infinite Oscillation: x² sin(1/x)"
                },
                {
                  "kind": "prose",
                  "text": "Consider $\\lim_{x \\to 0} x^2 \\sin(1/x)$. As $x \\to 0$, the input $1/x$ races toward $\\pm\\infty$, so $\\sin(1/x)$ oscillates between $-1$ and $+1$ infinitely many times in every neighborhood of $0$. You **cannot** split the limit as $(\\lim x^2)(\\lim \\sin(1/x))$ because $\\lim_{x \\to 0} \\sin(1/x)$ does not exist."
                },
                {
                  "kind": "prose",
                  "text": "Instead, start from the universal sine bound valid for every $x \\neq 0$:"
                },
                {
                  "kind": "prose",
                  "text": "$$-1 \\le \\sin\\left(\\frac{1}{x}\\right) \\le 1$$"
                },
                {
                  "kind": "prose",
                  "text": "Because $x^2 \\ge 0$ for all real $x$, multiplying all three parts by $x^2$ preserves the inequality direction:"
                },
                {
                  "kind": "prose",
                  "text": "$$-x^2 \\le x^2 \\sin\\left(\\frac{1}{x}\\right) \\le x^2$$"
                },
                {
                  "kind": "prose",
                  "text": "Since $\\lim_{x \\to 0} (-x^2) = 0$ and $\\lim_{x \\to 0} x^2 = 0$, the parabolic funnel pinches shut at the origin, proving $\\lim_{x \\to 0} x^2 \\sin(1/x) = 0$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Fundamental Trigonometric Limit sin(θ)/θ → 1"
                },
                {
                  "kind": "prose",
                  "text": "Direct substitution in $\\lim_{\\theta \\to 0} \\frac{\\sin \\theta}{\\theta}$ produces $0/0$, and polynomial factoring cannot simplify $\\sin \\theta$. On the unit circle (with $\\theta$ in radians and $0 < |\\theta| < \\pi/2$), comparing the area of an inscribed triangle, circular sector, and outer tangent triangle establishes:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\cos \\theta \\le \\frac{\\sin \\theta}{\\theta} \\le 1$$"
                },
                {
                  "kind": "prose",
                  "text": "Because $\\lim_{\\theta \\to 0} \\cos \\theta = 1$ and $\\lim_{\\theta \\to 0} 1 = 1$, the Squeeze Theorem proves $\\lim_{\\theta \\to 0} \\frac{\\sin \\theta}{\\theta} = 1$—the exact limit that unlocks every trigonometric derivative in the next chapter."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Boundedness alone does **not** prove a limit exists! Although $-1 \\le \\sin(1/x) \\le 1$ holds everywhere away from $0$, the lower bound approaches $-1$ while the upper bound approaches $+1$. Because $-1 \\neq 1$, the bounds never pinch together, and $\\lim_{x \\to 0} \\sin(1/x)$ does not exist."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Watch the bounds pinch shut"
                },
                limitsSqueeze.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "If g(x) ≤ f(x) ≤ h(x) near c (for x ≠ c) and lim g(x) = lim h(x) = L, then lim f(x) = L.",
                    "Multiplying a bounded oscillator like sin(1/x) by a factor that tends to 0 (such as x² or |x|) squeezes the product to 0.",
                    "Unit-circle area bounds give cos θ ≤ sin(θ)/θ ≤ 1 (in radians), proving lim(θ → 0) sin(θ)/θ = 1.",
                    "If the lower and upper bounds converge to different numbers, the Squeeze Theorem draws no conclusion."
                  ]
                }
              ],
              "book": limitsSqueeze.book
            }
          ],
          "checkpoints": [
            {
              "id": "ext-math-limits-checkpoint",
              "title": "Limits & Continuity Checkpoint",
              "summary": "Resolve 0/0 forms, decide when a limit exists, classify discontinuities, and rank growth rates at infinity.",
              "learningObjectives": [
                "Decide whether a limit exists from its one-sided limits, and classify a discontinuity.",
                "Compare growth rates with limits at infinity and read the result as Big-O."
              ],
              "contentVersion": "1.1.0",
              "prereqs": [
                "ext-math-limits-squeeze"
              ],
              "questions": [
                {
                  "id": "math-limits-q1",
                  "prompt": "When evaluating lim(x -> c) [f(x) / g(x)], what does obtaining the indeterminate form 0/0 indicate?",
                  "explain": "0/0 is an indeterminate form indicating that the behavior depends on the relative rates of decay. Factoring or applying limit techniques reveals the true finite limit if one exists.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "The limit does not necessarily equal zero or undefined; algebraic cancellation or further analysis is required.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "The function value is zero and the limit is proven to be zero.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "The limit definitely does not exist under any circumstances.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-limits-q2",
                  "prompt": "What condition is strictly required for the two-sided limit lim(x -> c) f(x) to exist and equal L?",
                  "explain": "A two-sided limit exists if and only if both one-sided limits exist and agree: lim(x -> c⁻) f(x) = lim(x -> c⁺) f(x) = L.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "Both the left-hand limit lim(x -> c⁻) and right-hand limit lim(x -> c⁺) must exist and both equal L.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "The function f(c) must be defined and equal L.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "The function f(x) must have a horizontal tangent line at x = c.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-limits-q3",
                  "prompt": "Which three conditions must be satisfied for a function f to be continuous at a point x = c?",
                  "explain": "Continuity requires that the target point exists on the curve, the graph approaches a single target value from both sides, and that value equals the actual point on the graph.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "1) f(c) is defined, 2) lim(x -> c) f(x) exists, and 3) lim(x -> c) f(x) = f(c).",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "1) f'(c) > 0, 2) f(c) is defined, and 3) f(c) has no asymptotes.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "1) f(x) is a polynomial, 2) x is real, and 3) lim(x -> c) f(x) = 0.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-limits-q4",
                  "prompt": "What does the difference quotient [f(x + h) - f(x)] / h geometrically represent before taking the limit h -> 0?",
                  "explain": "The difference quotient is the ratio of vertical change Δy to horizontal change Δx between two distinct points on the curve, which is the slope of the secant line.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "The slope of the secant line passing through (x, f(x)) and (x + h, f(x + h)).",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "The exact slope of the tangent line at x.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "The total area under the curve between x and x + h.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-limits-q5",
                  "prompt": "What is lim(n -> ∞) (4n³ − n) / (2n³ + 7)?",
                  "explain": "Divide the numerator and the denominator by n³ to get (4 − 1/n²) / (2 + 7/n³). Every term with n left in a denominator vanishes, leaving the ratio of the leading coefficients, 4/2 = 2.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "0",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "2",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "4/7",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "∞",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-limits-q6",
                  "prompt": "For positive functions f and g, lim(n -> ∞) f(n) / g(n) = 0. Which statement follows?",
                  "explain": "A ratio that tends to 0 means f eventually becomes a vanishing fraction of g: f = o(g). That makes f = O(g) but not Θ(g). The limit says nothing about small n, where f may still be the larger function.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "f grows faster than g, so f is not O(g).",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "f and g grow at the same rate: f = Θ(g).",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "f grows strictly slower than g: f = o(g), so f = O(g) but not Θ(g).",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "f(n) < g(n) for every n ≥ 1.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-limits-q7",
                  "prompt": "What kind of discontinuity does f(x) = (x² − 9) / (x − 3) have at x = 3?",
                  "explain": "For x ≠ 3, factoring gives (x − 3)(x + 3) / (x − 3) = x + 3, so the limit at 3 exists and equals 6. But f(3) is undefined (0/0). Defining f(3) = 6 would fill the hole, so the discontinuity is removable.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "A jump: the left-hand and right-hand limits differ.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "An infinite discontinuity: f grows without bound near x = 3.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "None: f is continuous at x = 3.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "Removable: the limit is 6, but f(3) is undefined.",
                      "correct": true
                    }
                  ]
                }
              ]
            }
          ]
        };
