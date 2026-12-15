import type { MathTopic } from './types.js';
import * as derivativesImplicit from '../books/derivativesImplicit.js';
import * as derivativesOptimization from '../books/derivativesOptimization.js';
import * as derivativesRules from '../books/derivativesRules.js';
import * as derivativesTangents from '../books/derivativesTangents.js';

export const derivativesTopic: MathTopic = {
          "id": "ext-math-derivatives",
          "problems": [],
          "title": "Differential Calculus & Optimization",
          "summary": "Instantaneous change, tangent lines, derivative rules, and finding extrema.",
          "lessons": [
            {
              "id": "ext-math-derivatives-tangents",
              "title": "The Derivative & Tangent Line Geometry",
              "summary": "Discover the geometric and physical meaning of the derivative as the instantaneous slope of a tangent line.",
              "estimatedMinutes": 15,
              "tags": ["calculus", "derivatives", "tangent-lines", "linear-approximation"],
              "contentVersion": "1.1.0",
              "learningObjectives": [
                "Derive the derivative using the limit of the difference quotient.",
                "Construct the equation of the tangent line to a curve."
              ],
              "prereqs": [
                "ext-math-limits-checkpoint"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "The Instantaneous Rate of Change"
                },
                {
                  "kind": "prose",
                  "text": "A speedometer in a moving car does not display your average speed over the past hour; it shows your speed at that precise instant. The **derivative** $f'(x)$ is that instantaneous rate of change: the limit of the difference quotient as the interval $h$ approaches zero:"
                },
                {
                  "kind": "prose",
                  "text": "$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$"
                },
                {
                  "kind": "callout",
                  "tone": "remember",
                  "title": "Geometric Interpretation",
                  "text": "As $h \\to 0$, the second point $(x+h, f(x+h))$ slides along the curve toward $(x, f(x))$. The secant line tilts into the tangent line. Thus, the derivative $f'(x)$ is the exact slope of the tangent line to the curve at point $x$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Deriving the Derivative of f(x) = x²"
                },
                {
                  "kind": "prose",
                  "text": "Let us compute the derivative of $f(x) = x^2$ directly from first principles:"
                },
                {
                  "kind": "list",
                  "ordered": true,
                  "items": [
                    "Write difference quotient: $\\frac{(x + h)^2 - x^2}{h}$",
                    "Expand the numerator: $\\frac{x^2 + 2xh + h^2 - x^2}{h} = \\frac{2xh + h^2}{h}$",
                    "Factor out $h$: $\\frac{h(2x + h)}{h} = 2x + h$",
                    "Evaluate the limit as $h \\to 0$: $\\lim_{h \\to 0} (2x + h) = 2x$"
                  ]
                },
                {
                  "kind": "prose",
                  "text": "Therefore, the slope of $y = x^2$ at any point $x$ is $m = 2x$. At $x = 3$, the tangent slope is $6$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Writing the Equation of the Tangent Line"
                },
                {
                  "kind": "prose",
                  "text": "Using the point-slope form $y - y_0 = m(x - x_0)$, the tangent line to $y = f(x)$ at $x = a$ is:"
                },
                {
                  "kind": "prose",
                  "text": "$$y - f(a) = f'(a)(x - a)$$"
                },
                {
                  "kind": "prose",
                  "text": "For $f(x) = x^2$ at $a = 3$ ($y_0 = 9$, $m = 6$):"
                },
                {
                  "kind": "prose",
                  "text": "$$y - 9 = 6(x - 3) \\implies y = 6x - 9$$"
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "A secant slope over a wide interval is only an average rate. The derivative is the limit as $h \\to 0$, not the slope at any fixed $h$."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Shrink the secant into the tangent"
                },
                derivativesTangents.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "The derivative f'(x) is defined as the limit of [f(x+h) - f(x)] / h as h approaches 0.",
                    "Geometrically, f'(a) represents the slope of the tangent line to the graph at x = a.",
                    "Differentiability implies continuity: if a function is differentiable at c, it is guaranteed to be continuous at c.",
                    "A function is not differentiable at sharp corners (like |x| at 0), vertical tangents, or discontinuities."
                  ]
                }
              ],
              "book": derivativesTangents.book
            },
            {
              "id": "ext-math-derivatives-rules",
              "title": "Essential Differentiation Rules",
              "summary": "Master the algorithmic toolkit of calculus: Power, Product, Quotient, and Chain rules for differentiating any combination of functions.",
              "estimatedMinutes": 16,
              "tags": ["calculus", "derivatives", "product-rule", "chain-rule"],
              "contentVersion": "1.1.2",
              "learningObjectives": [
                "Apply Power, Product, Quotient, and Chain rules to composite functions.",
                "Pick the rule that matches a function's outermost structure before differentiating its parts."
              ],
              "prereqs": [
                "ext-math-derivatives-tangents"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "The Power Rule & Linearity"
                },
                {
                  "kind": "prose",
                  "text": "Instead of evaluating limits from scratch for every function, we use **differentiation rules**: systematic algebraic shortcuts established once from the limit definition:"
                },
                {
                  "kind": "list",
                  "items": [
                    "**Constant Rule:** $\\frac{d}{dx}[c] = 0$",
                    "**Power Rule:** $\\frac{d}{dx}[x^n] = n x^{n-1}$ for any real number $n$",
                    "**Constant Multiple:** $\\frac{d}{dx}[c \\cdot f(x)] = c \\cdot f'(x)$",
                    "**Sum/Difference:** $\\frac{d}{dx}[f(x) \\pm g(x)] = f'(x) \\pm g'(x)$"
                  ]
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Product Rule"
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "The derivative of a product is NOT the product of the derivatives! That is, $(fg)' \\neq f'g'.$"
                },
                {
                  "kind": "prose",
                  "text": "Think of an expanding rectangle with width $u$ and height $v$. Its area is $A = u \\cdot v$. When both sides grow by small changes $du$ and $dv$, the area increases by $u \\cdot dv + v \\cdot du$ (plus a negligible corner $du \\cdot dv$)."
                },
                {
                  "kind": "prose",
                  "text": "Therefore, the Product Rule is:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\frac{d}{dx}[u \\cdot v] = u'v + uv'$$"
                },
                {
                  "kind": "prose",
                  "text": "Example: $\\frac{d}{dx}[x^2 e^x] = (2x)(e^x) + (x^2)(e^x) = (x^2 + 2x)e^x$."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Quotient Rule"
                },
                {
                  "kind": "prose",
                  "text": "For fractions of functions $f(x) = \\frac{u}{v}$:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{u'v - uv'}{v^2}$$"
                },
                {
                  "kind": "prose",
                  "text": "Remembered as: _\"Low d-High minus High d-Low, over the square of what's below.\"_"
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The Chain Rule: Rates of Composite Functions"
                },
                {
                  "kind": "prose",
                  "text": "When functions are nested inside one another $y = f(g(x))$, the rate of change of the outer function multiplies by the rate of change of the inner function:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\frac{dy}{dx} = f'(g(x)) \\cdot g'(x)$$"
                },
                {
                  "kind": "prose",
                  "text": "Example: To differentiate $y = (3x^2 + 5)^4$, let inner function $u = 3x^2 + 5$, outer $y = u^4$:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\frac{dy}{dx} = 4(3x^2 + 5)^3 \\cdot \\frac{d}{dx}(3x^2 + 5) = 4(3x^2 + 5)^3 \\cdot (6x) = 24x(3x^2 + 5)^3$$"
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Check each rule against the slope"
                },
                derivativesRules.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "The Power Rule brings the exponent down and decreases the power by 1: d/dx[xⁿ] = n·xⁿ⁻¹.",
                    "Product Rule: (uv)' = u'v + uv'. Always differentiate one factor at a time.",
                    "Quotient Rule: (u/v)' = (u'v - uv') / v².",
                    "Chain Rule: d/dx[f(g(x))] = f'(g(x)) · g'(x). Differentiate outer keeping inside intact, then multiply by inner derivative."
                  ]
                }
              ],
              "book": derivativesRules.book
            },
            {
              "id": "ext-math-derivatives-optimization",
              "title": "Extrema, Critical Points & Optimization",
              "summary": "Use derivatives to locate local and global peaks, valleys, and solve engineering and economic optimization problems.",
              "estimatedMinutes": 15,
              "tags": ["calculus", "optimization", "critical-points", "extrema"],
              "contentVersion": "1.1.1",
              "learningObjectives": [
                "Locate critical points and classify extrema using first and second derivative tests.",
                "Formulate and solve constrained optimization problems."
              ],
              "prereqs": [
                "ext-math-derivatives-rules"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Finding Critical Points"
                },
                {
                  "kind": "prose",
                  "text": "A **critical point** of $f(x)$ is a value $c$ in its domain where the tangent line is horizontal or missing. At the top of a hill or the bottom of a bowl, the tangent line to the curve is completely horizontal ($m = 0$)."
                },
                {
                  "kind": "prose",
                  "text": "Formally, $c$ is a critical point of $f(x)$ when:"
                },
                {
                  "kind": "list",
                  "ordered": true,
                  "items": [
                    "$f'(c) = 0$, or",
                    "$f'(c)$ does not exist (e.g. sharp points)."
                  ]
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "The First Derivative Test"
                },
                {
                  "kind": "prose",
                  "text": "To classify whether a critical point is a local maximum, local minimum, or neither, inspect the sign of $f'(x)$ on either side:"
                },
                {
                  "kind": "list",
                  "items": [
                    "**Local Maximum:** $f'(x)$ changes from positive $(+)$ to negative $(-)$ (rising then falling).",
                    "**Local Minimum:** $f'(x)$ changes from negative $(-)$ to positive $(+)$ (falling then rising).",
                    "**Neither:** $f'(x)$ maintains the same sign on both sides (e.g. $y = x^3$ at $x = 0$)."
                  ]
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Concavity & The Second Derivative"
                },
                {
                  "kind": "prose",
                  "text": "The second derivative $f''(x)$ measures how the slope itself is changing:"
                },
                {
                  "kind": "list",
                  "items": [
                    "If $f''(x) > 0$, slopes are increasing $\\implies$ the curve is **concave up** (holds water $\\smile$). At a critical point, this confirms a **local minimum**.",
                    "If $f''(x) < 0$, slopes are decreasing $\\implies$ the curve is **concave down** (sheds water $\\frown$). At a critical point, this confirms a **local maximum**.",
                    "An **inflection point** occurs where the curve changes concavity ($f''(x) = 0$ or undefined with a sign change)."
                  ]
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Step-by-Step Optimization Strategy"
                },
                {
                  "kind": "steps",
                  "steps": [
                    {
                      "title": "1. Model the Objective Function",
                      "caption": "Write the quantity you want to maximize or minimize (profit, area, material, latency)."
                    },
                    {
                      "title": "2. Apply Constraints",
                      "caption": "Use relationship equations to reduce the objective function to a single independent variable."
                    },
                    {
                      "title": "3. Differentiate & Set to Zero",
                      "caption": "Compute f'(x), set f'(x) = 0, and solve for candidate values."
                    },
                    {
                      "title": "4. Test Candidates & Endpoints",
                      "caption": "Verify with the second derivative test and check domain boundaries for global extrema."
                    }
                  ]
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "A critical point is only a candidate. $f'(c) = 0$ does not guarantee a maximum or minimum: $x^3$ has $f'(0) = 0$ yet keeps rising through $0$."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Find the best fence pen"
                },
                derivativesOptimization.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "Critical numbers occur where f'(x) = 0 or f'(x) is undefined.",
                    "First derivative sign changes classify peaks (maxima) and troughs (minima).",
                    "Second derivative determines concavity: f'' > 0 means concave up, f'' < 0 means concave down.",
                    "Optimization translates real-world constraints into mathematical single-variable extremum problems."
                  ]
                }
              ],
              "book": derivativesOptimization.book
            },
            {
              "id": "ext-math-derivatives-implicit",
              "title": "Implicit Differentiation & Related Rates",
              "summary": "Differentiate geometric constraint equations directly via the chain rule without solving for y, and link coupled rates of change over time.",
              "estimatedMinutes": 15,
              "tags": ["calculus", "implicit-differentiation", "related-rates"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "Differentiate implicit equations F(x, y) = c by treating y as y(x) and applying the chain rule.",
                "Find tangent slopes on circles and level curves without splitting into explicit ± branches.",
                "Model and solve related-rates problems by differentiating geometric constraints with respect to time t."
              ],
              "prereqs": [
                "ext-math-derivatives-optimization"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "When Curves Refuse to Solve for y"
                },
                {
                  "kind": "prose",
                  "text": "**Implicit differentiation** finds the derivative $dy/dx$ directly from an equation relating $x$ and $y$, without isolating $y = f(x)$ first. Many fundamental curves—such as the circle $x^2 + y^2 = 25$ or level contours $L(w_1, w_2) = c$ in optimization—fail the vertical line test globally, yet zoom in locally to smooth curves with well-defined tangent lines everywhere except vertical-tangent points."
                },
                {
                  "kind": "prose",
                  "text": "Treating $y$ locally as a differentiable function $y(x)$, the Chain Rule tells us how to differentiate any power or function of $y$ with respect to $x$:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\frac{d}{dx}[y^2] = 2y \\cdot \\frac{dy}{dx}, \\qquad \\frac{d}{dx}[g(y)] = g'(y) \\cdot \\frac{dy}{dx}$$"
                },
                {
                  "kind": "prose",
                  "text": "Differentiating both sides of $x^2 + y^2 = 25$ with respect to $x$ yields $2x + 2y \\frac{dy}{dx} = 0$, so:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\frac{dy}{dx} = -\\frac{x}{y} \\quad (y \\neq 0)$$"
                },
                {
                  "kind": "prose",
                  "text": "At $(3, 4)$, the radius from the origin has slope $4/3$ while the tangent has slope $-3/4$: their product is $-1$, proving algebraically that every circle tangent is perpendicular to its radius."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Related Rates: Coupling Derivatives in Time"
                },
                {
                  "kind": "prose",
                  "text": "In physics, robotics, and graphics, two or more quantities $x(t)$ and $y(t)$ evolve together over time $t$ while obeying a geometric constraint. Differentiating the constraint with respect to $t$ links their rates $dx/dt$ and $dy/dt$."
                },
                {
                  "kind": "steps",
                  "steps": [
                    {
                      "title": "1. Write the geometric constraint",
                      "caption": "A $10\\text{ m}$ ladder leaning against a wall satisfies $x(t)^2 + y(t)^2 = 100$ at every instant $t$."
                    },
                    {
                      "title": "2. Differentiate both sides with respect to t",
                      "caption": "Apply the Chain Rule to each time-varying term: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$."
                    },
                    {
                      "title": "3. Solve for the unknown rate and substitute snapshot values",
                      "caption": "$\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$. When $x = 6\\text{ m}$, $y = 8\\text{ m}$, and $\\frac{dx}{dt} = 1.5\\text{ m/s}$, the top slides down at $-1.125\\text{ m/s}$."
                    }
                  ]
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Fallacy",
                  "text": "Never plug snapshot values of changing quantities into the equation **before** differentiating! Substituting $x = 6$ into $x^2 + y^2 = 100$ prematurely produces $36 + y^2 = 100$, whose derivative $2y(dy/dt) = 0$ falsely claims the ladder is frozen in place."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Track the sliding ladder and circle tangent"
                },
                derivativesImplicit.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "Implicit differentiation treats y as y(x) and multiplies every y-derivative by dy/dx via the Chain Rule.",
                    "On x² + y² = r², the tangent slope is dy/dx = −x/y, perpendicular to the radius slope y/x (vertical when y = 0).",
                    "Related-rates problems differentiate a constraint with respect to time t to couple dx/dt and dy/dt.",
                    "Substitute instantaneous measurements only AFTER differentiating; only true constants may be plugged in beforehand."
                  ]
                }
              ],
              "book": derivativesImplicit.book
            }
          ],
          "checkpoints": [
            {
              "id": "ext-math-derivatives-checkpoint",
              "title": "Differential Calculus Checkpoint",
              "summary": "Read derivatives as tangent slopes, apply the product and chain rules, and classify critical points.",
              "learningObjectives": [
                "Differentiate products and compositions with the product and chain rules.",
                "Find and classify critical points, and estimate values with a tangent line."
              ],
              "contentVersion": "1.1.0",
              "prereqs": [
                "ext-math-derivatives-implicit"
              ],
              "questions": [
                {
                  "id": "math-deriv-q1",
                  "prompt": "What is the precise geometric interpretation of the derivative f'(a)?",
                  "explain": "The derivative f'(a) represents the instantaneous rate of change of f at a, which is geometrically the slope of the tangent line touching the curve at that point.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "The slope of the tangent line to the curve y = f(x) at the point (a, f(a)).",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "The total accumulated area between x = 0 and x = a.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "The length of the secant line between a and a + 1.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-deriv-q2",
                  "prompt": "According to the Product Rule, what is the derivative of the product of two differentiable functions u(x) · v(x)?",
                  "explain": "The rate of change of an area u · v with expanding dimensions is u'v + uv'. Differentiating both factors simultaneously (u'v') is a common fallacy.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "u'(x)v(x) + u(x)v'(x)",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "u'(x) · v'(x)",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "[u'(x)v(x) - u(x)v'(x)] / (v(x))²",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-deriv-q3",
                  "prompt": "When applying the Chain Rule to differentiate a composite function y = f(g(x)), what is dy/dx?",
                  "explain": "The Chain Rule states that the derivative of the outer function evaluated at the inner function is multiplied by the derivative of the inner function.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "f'(g(x)) · g'(x)",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "f'(g'(x))",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "f'(x) · g'(x)",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-deriv-q4",
                  "prompt": "If f'(c) = 0 and f''(c) < 0, what does the Second Derivative Test conclude about x = c?",
                  "explain": "When the tangent line is horizontal (f'(c) = 0) and the curve is concave down (f''(c) < 0, shedding water), the critical point is a local peak (maximum).",
                  "choices": [
                    {
                      "id": "a",
                      "label": "f has a local maximum at x = c because the curve is concave down.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "f has a local minimum at x = c because the curve is concave down.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "x = c must be an inflection point.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-deriv-q5",
                  "prompt": "The tangent line to f(x) = x² at x = 3 is y = 6x − 9. What estimate of f(3.1) does this tangent line give?",
                  "explain": "Evaluate the tangent line at 3.1: 6(3.1) − 9 = 9.6. Near the point of tangency the line hugs the curve, so the estimate is close to the true value 3.1² = 9.61.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "9, the value at x = 3",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "18.6",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "9.6",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "6",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-deriv-q6",
                  "prompt": "What is the derivative of y = (3x² + 5)⁴?",
                  "explain": "Chain rule with inner function u = 3x² + 5: dy/dx = 4u³ · u′ = 4(3x² + 5)³ · 6x = 24x(3x² + 5)³. Forgetting the inner derivative 6x is the classic slip.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "4(3x² + 5)³",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "24x(3x² + 5)³",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "4(6x)³",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "24x(3x² + 5)⁴",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-deriv-q7",
                  "prompt": "Which classification of the critical points of f(x) = x³ − 3x is correct?",
                  "explain": "f′(x) = 3x² − 3 = 0 gives x = ±1. f″(x) = 6x is negative at x = −1 (concave down: a local maximum, f(−1) = 2) and positive at x = 1 (concave up: a local minimum, f(1) = −2).",
                  "choices": [
                    {
                      "id": "a",
                      "label": "Local maximum at x = −1 and local minimum at x = 1.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "Local minimum at x = −1 and local maximum at x = 1.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "Both x = −1 and x = 1 are local minima.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "The only critical point is x = 0, an inflection point.",
                      "correct": false
                    }
                  ]
                }
              ]
            }
          ]
        };
