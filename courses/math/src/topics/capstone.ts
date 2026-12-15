import type { MathTopic } from './types.js';

export const capstoneTopic: MathTopic = {
          "id": "ext-math-capstone",
          "problems": [],
          "title": "Course checkpoint",
          "summary": "Capstone certification assessing comprehensive mastery across Limits, Derivatives, Integrals, and Series.",
          "checkpoints": [
            {
              "id": "ext-math-capstone-checkpoint",
              "title": "Calculus Foundations Capstone Checkpoint",
              "summary": "Combine limits, derivatives, integrals and series on mixed problems from across the course.",
              "learningObjectives": [
                "Pick the calculus tool a problem needs: a limit, a derivative rule, an integral or a series test.",
                "Apply calculus to CS settings: growth rates, loss minimization, waiting times and amortized cost."
              ],
              "contentVersion": "1.1.0",
              "prereqs": [
                "ext-math-discrete-probability-checkpoint"
              ],
              "questions": [
                {
                  "id": "math-cap-q1",
                  "prompt": "What core mathematical tool allows calculus to define instantaneous rate of change without dividing by zero?",
                  "explain": "Limits allow us to evaluate the trend and behavior as the change in input approaches zero infinitesimally without ever performing an invalid division by zero.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "The concept of a limit approaching zero (lim h -> 0).",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "Rounding fractional denominators to the nearest integer.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "Treating zero as an arbitrarily large constant.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q2",
                  "prompt": "Why are differentiation and integration described as inverse mathematical operations?",
                  "explain": "The Fundamental Theorem of Calculus proves that differentiation undoes integration, and integrating an antiderivative recovers the original function up to a constant.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "Differentiating an accumulation function recovers the original curve: d/dx [ ∫ₐˣ f(t) dt ] = f(x).",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "They both always produce positive real numbers.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "Both operations require multiplying by the variable x.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q3",
                  "prompt": "What is the derivative of f(x) = x³ - 4x + 7?",
                  "explain": "Applying the Power Rule: d/dx[x³] = 3x², d/dx[-4x] = -4, and d/dx[7] = 0, giving 3x² - 4.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "3x² - 4",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "3x² - 4x",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "x⁴/4 - 2x² + 7x",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q4",
                  "prompt": "What is the exact value of the definite integral ∫₀² 3x² dx?",
                  "explain": "The antiderivative of 3x² is F(x) = x³. Evaluating between bounds: F(2) - F(0) = 2³ - 0³ = 8.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "8",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "12",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "6",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q5",
                  "prompt": "Which of these functions grows fastest as n -> ∞?",
                  "explain": "100ⁿ already outgrows every polynomial such as n¹⁰⁰, and 2ⁿ grows slower than 100ⁿ. But n!/100ⁿ -> ∞: each step multiplies that ratio by (n + 1)/100, which eventually exceeds any bound. Factorials outgrow every fixed-base exponential.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "n¹⁰⁰",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "100ⁿ",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "n!",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "2ⁿ",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q6",
                  "prompt": "Let f(x) = x² for x < 1 and f(x) = 2x − 1 for x ≥ 1. What is true of f at x = 1?",
                  "explain": "Both one-sided limits equal 1 = f(1), so f is continuous at 1. The one-sided slopes also agree: x² has slope 2x -> 2 from the left, and 2x − 1 has slope 2 on the right. So f is differentiable at 1 with f′(1) = 2.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "It has a jump discontinuity.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "It is continuous but not differentiable, like a corner.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "It is continuous and differentiable, with f′(1) = 2.",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "It is undefined at x = 1.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q7",
                  "prompt": "What is the derivative of e^(x²)?",
                  "explain": "Chain rule: the outer function eᵘ is its own derivative, and the inner function u = x² has derivative 2x, so d/dx e^(x²) = e^(x²) · 2x.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "2x·e^(x²)",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "e^(x²)",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "x²·e^(x² − 1)",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "e^(2x)",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q8",
                  "prompt": "A model's loss is L(w) = (w − 3)² + 2. Where is its minimum, and what confirms it?",
                  "explain": "L′(w) = 2(w − 3) = 0 gives the critical point w = 3. L″(w) = 2 > 0, so the curve is concave up there and w = 3 is the minimum, with L(3) = 2.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "w = 2, because L(2) = 3.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "w = 3, because L′(3) = 0 and L″(3) = 2 > 0.",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "w = 3, because L″(3) = 0.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "w = 0, because L′(0) = 0.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q9",
                  "prompt": "What is d/dx ∫₀^(x²) cos t dt?",
                  "explain": "By FTC Part 1, G(u) = ∫₀ᵘ cos t dt has G′(u) = cos u. The upper limit is u = x², so the chain rule gives cos(x²) · 2x.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "cos(x²)",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "sin(x²)",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "2x·sin(x²)",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "2x·cos(x²)",
                      "correct": true
                    }
                  ]
                },
                {
                  "id": "math-cap-q10",
                  "prompt": "Waiting times X have the density f(x) = 2e^(−2x) for x ≥ 0. What is P(X > 1)?",
                  "explain": "P(X > 1) = ∫₁^∞ 2e^(−2x) dx = lim(b -> ∞) (e^(−2) − e^(−2b)) = e^(−2) ≈ 0.135. The density's height at 1, 2e^(−2), is not a probability.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "e^(−2) ≈ 0.135",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "2e^(−2) ≈ 0.271",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "1 − e^(−2) ≈ 0.865",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "1/2, the mean wait",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q11",
                  "prompt": "What is the degree-1 Taylor polynomial of a differentiable function f at x = a?",
                  "explain": "T₁(x) = f(a) + f′(a)(x − a) matches the value and the slope of f at a: it is the tangent line. Higher-degree terms add the curve's bending.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "The secant line through (a, f(a)) and (a + 1, f(a + 1)).",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "The constant f(a).",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "The tangent line f(a) + f′(a)(x − a).",
                      "correct": true
                    },
                    {
                      "id": "d",
                      "label": "The line f′(a) · x.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q12",
                  "prompt": "A dynamic array doubles its capacity whenever it is full. Why is its total copying work for n = 2ᵏ appends less than n?",
                  "explain": "Resizes copy 1, 2, 4, …, 2ᵏ⁻¹ elements. That geometric sum equals 2ᵏ − 1 < n, so the copying costs O(1) per append on average (amortized), even though early elements are copied many times.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "Each element is copied at most once.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "The copies 1 + 2 + 4 + … + 2ᵏ⁻¹ form a geometric sum equal to 2ᵏ − 1.",
                      "correct": true
                    },
                    {
                      "id": "c",
                      "label": "Copying happens only at the first append.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "The copies form a harmonic sum, which grows like ln n.",
                      "correct": false
                    }
                  ]
                },
                {
                  "id": "math-cap-q13",
                  "prompt": "Σ 1/k diverges while Σ 1/k² converges. Which test separates them?",
                  "explain": "The ratio test gives L = 1 for both and is inconclusive, and the nth-term test is silent because both terms tend to 0. The integral test compares each series with ∫₁^∞ x⁻ᵖ dx: p = 1 diverges and p = 2 converges.",
                  "choices": [
                    {
                      "id": "a",
                      "label": "The ratio test.",
                      "correct": false
                    },
                    {
                      "id": "b",
                      "label": "The nth-term test.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "None: both series diverge.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "The integral test, comparing each with ∫₁^∞ x⁻ᵖ dx.",
                      "correct": true
                    }
                  ]
                },
                {
                  "id": "math-cap-q14",
                  "prompt": "Where does one step of Newton's method move a guess xₖ for a root of f?",
                  "explain": "Newton replaces f by its tangent line at xₖ, the degree-1 Taylor polynomial, and moves to where that line crosses zero: xₖ₊₁ = xₖ − f(xₖ)/f′(xₖ).",
                  "choices": [
                    {
                      "id": "a",
                      "label": "To where the tangent line at xₖ crosses the x-axis.",
                      "correct": true
                    },
                    {
                      "id": "b",
                      "label": "To the midpoint of an interval that brackets the root.",
                      "correct": false
                    },
                    {
                      "id": "c",
                      "label": "To where the line through (0, f(0)) and (xₖ, f(xₖ)) crosses the x-axis.",
                      "correct": false
                    },
                    {
                      "id": "d",
                      "label": "To xₖ − f′(xₖ)/f(xₖ).",
                      "correct": false
                    }
                  ]
                }
              ]
            }
          ]
        };
