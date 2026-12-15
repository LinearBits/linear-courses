import type { CoursePractice } from '@linearbits/sdk/course-practice';

/** Medium and Hard practice for the four calculus chapters. */
export const calculusChallengesPractice = [
  {
    topicId: "ext-math-limits",
    lessonId: "ext-math-limits-growth-rates",
    meta: {
      id: "ext-math-growth-ladder",
      title: "Growth Ladder",
      difficulty: "Medium",
      summary: "Order cost functions by growth class, reading each class off a ratio limit.",
      tags: ["calculus","limits","asymptotics"],
      timeComplexity: "O(n log n) comparisons of exponent triples",
      spaceComplexity: "O(n) stored functions",
    },
    statement: "Read n with 1 ≤ n ≤ 100, then n lines \"label k c a b\". Each describes f(x) = k·cˣ·xᵃ·(ln x)ᵇ with a distinct lowercase label of at most 10 letters, 1 ≤ k ≤ 10⁹, 1 ≤ c ≤ 100 and 0 ≤ a, b ≤ 100. Two functions share a growth class when their ratio tends to a positive constant as x → ∞. Print the labels from slowest to fastest growth, joined by \" < \" between classes and \" = \" inside a class, keeping input order inside a class.",
    sample: { stdin: "5\nbubble 1 1 2 0\nmerge 3 1 1 1\nheap 1 1 1 1\nbrute 1 2 0 0\nbinary 7 1 0 1\n", stdout: "binary < merge = heap < bubble < brute\n" },
    trace: [
      {
        label: "Read the exponents",
        explanation: "Only c, a and b can change whether a ratio tends to 0 or to infinity. The constant k only scales a ratio, so it never moves a function to another class.",
        rows: [["c",[1,1,1,2,1]],["a",[2,1,1,0,0]],["b",[0,1,1,0,1]]],
      },
      {
        label: "Compare bases first",
        explanation: "For c > 1, cˣ divided by any xᵃ(ln x)ᵇ tends to infinity, so the exponential brute is fastest. The other four have c = 1.",
        rows: [["c",[1,1,1,2,1]]],
      },
      {
        label: "Then powers of x",
        explanation: "With equal c, a larger power a wins, because (ln x)ᵇ / x tends to 0 for every b. bubble (a = 2) beats merge and heap (a = 1), which beat binary (a = 0).",
        rows: [["a",[0,1,1,2]],["b",[1,1,1,0]]],
      },
      {
        label: "Equal triples tie",
        explanation: "merge and heap both have (c, a, b) = (1, 1, 1). Their ratio is 3x ln x / (x ln x) = 3, a positive constant, so they share a class and keep input order.",
        rows: [["ratio",[3]],["class",["="]]],
      },
    ],
    similar: ["ext-math-ratio-at-infinity","ext-math-limit-by-factoring","ext-math-tail-cutoff"],
  },
  {
    topicId: "ext-math-limits",
    lessonId: "ext-math-limits-intuition",
    meta: {
      id: "ext-math-limit-by-factoring",
      title: "Limit of a Polynomial Ratio",
      difficulty: "Hard",
      summary: "Cancel shared factors of x − a to find a finite limit, a pole or no limit.",
      tags: ["calculus","limits","polynomials"],
      timeComplexity: "O(d²): at most d synthetic divisions of degree d",
      spaceComplexity: "O(d) coefficients",
    },
    statement: "Line one holds the integer coefficients of p(x) and line two those of q(x), highest degree first. Each has degree at most 10 and coefficients of absolute value at most 1,000, and q is not the zero polynomial. Line three holds an integer a with |a| ≤ 100. Find the limit of p(x)/q(x) as x → a. Print a finite limit as a reduced fraction n/d, writing /1 for integers. If the ratio grows without bound with one sign on both sides, print inf or -inf. If the two one-sided limits differ, print dne.",
    sample: { stdin: "1 0 0 -1\n1 0 -1\n1\n", stdout: "3/2\n" },
    trace: [
      {
        label: "Plug in directly",
        explanation: "p(1) = 1 − 1 = 0 and q(1) = 1 − 1 = 0. A 0/0 form means x − 1 divides both polynomials: there is a hole to cancel.",
        rows: [["p(1)",[0]],["q(1)",[0]]],
      },
      {
        label: "Divide out x − 1",
        explanation: "Synthetic division at 1 turns x³ − 1 (coefficients 1 0 0 −1) into x² + x + 1 and x² − 1 (1 0 −1) into x + 1. The ratio is unchanged for every x ≠ 1.",
        rows: [["p ÷ (x−1)",[1,1,1]],["q ÷ (x−1)",[1,1]]],
      },
      {
        label: "Plug in again",
        explanation: "Now the numerator is 3 and the denominator is 2 at x = 1. The denominator is nonzero, so the reduced ratio is continuous there and its value is the limit.",
        rows: [["p(1)",[3]],["q(1)",[2]]],
      },
      {
        label: "Report the limit",
        explanation: "The limit is 3/2. Had the denominator still been 0 with a nonzero numerator, the root's order would decide: even order gives inf or -inf, odd order gives dne.",
        rows: [["limit",["3/2"]]],
      },
    ],
    similar: ["ext-math-fill-the-hole","ext-math-join-the-ramp","ext-math-growth-ladder"],
  },
  {
    topicId: "ext-math-derivatives",
    lessonId: "ext-math-derivatives-optimization",
    meta: {
      id: "ext-math-batch-sweet-spot",
      title: "Batch Size Sweet Spot",
      difficulty: "Medium",
      summary: "Use the derivative to find the whole-number batch count with the lowest cost.",
      tags: ["calculus","optimization","derivative"],
      timeComplexity: "O(log b) for an integer square root",
      spaceComplexity: "O(1)",
    },
    statement: "Read integers a and b with 1 ≤ a, b ≤ 10¹². Splitting a job into x batches costs a·x in setup plus b/x in waiting, so C(x) = a·x + b/x for whole numbers x ≥ 1. Print the x that minimises C and the minimum cost as a reduced fraction n/d, writing /1 for integers. If two batch counts tie, print the smaller one. Use exact integer arithmetic.",
    sample: { stdin: "3 7\n", stdout: "2 19/2\n" },
    trace: [
      {
        label: "Solve C′(x) = 0",
        explanation: "C′(x) = a − b/x² is zero at x* = √(b/a) = √(7/3) ≈ 1.53. C″(x) = 2b/x³ > 0, so C is convex and the best whole number is ⌊x*⌋ or ⌊x*⌋ + 1.",
        rows: [["a b",[3,7]],["⌊x*⌋",[1]]],
      },
      {
        label: "Try the floor",
        explanation: "At x = 1 the cost is 3 + 7 = 10.",
        rows: [["x",[1]],["C(x)",[10]]],
      },
      {
        label: "Try the ceiling",
        explanation: "At x = 2 the cost is 6 + 7/2 = 19/2, below 10. ⌊x*⌋ comes from isqrt(b // a), so no floating-point square root is needed.",
        rows: [["x",[2]],["C(x)",["19/2"]]],
      },
      {
        label: "Keep the cheaper",
        explanation: "Two batches win with cost 19/2. On a tie the smaller batch count is kept.",
        rows: [["best x",[2]],["cost",["19/2"]]],
      },
    ],
    similar: ["ext-math-garden-fence","ext-math-tangent-offset"],
  },
  {
    topicId: "ext-math-integrals",
    lessonId: "ext-math-integrals-fundamental-theorem",
    meta: {
      id: "ext-math-odometer",
      title: "Displacement vs Distance",
      difficulty: "Medium",
      summary: "Integrate a velocity that changes sign to get displacement and total distance.",
      tags: ["calculus","fundamental-theorem","definite-integral"],
      timeComplexity: "O(1) exact fraction arithmetic",
      spaceComplexity: "O(1)",
    },
    statement: "Read integers k, p, q and T with k ≠ 0, |k|, |p|, |q| ≤ 1,000 and 1 ≤ T ≤ 1,000. A cart moves with velocity v(t) = k(t − p)(t − q) for 0 ≤ t ≤ T. Print two lines: the displacement, the integral of v from 0 to T, and the total distance, the integral of |v| from 0 to T. Print each as a reduced fraction n/d, writing /1 for integers.",
    sample: { stdin: "3 1 3 4\n", stdout: "4/1\n12/1\n" },
    trace: [
      {
        label: "Find an antiderivative",
        explanation: "v(t) = 3(t − 1)(t − 3) = 3t² − 12t + 9, so V(t) = t³ − 6t² + 9t. By the fundamental theorem, every integral of v is a difference of V values.",
        rows: [["k p q T",[3,1,3,4]]],
      },
      {
        label: "Cut where v flips sign",
        explanation: "v is zero at t = 1 and t = 3, both inside (0, 4). Between them v < 0: the cart reverses. Cut the interval at the roots so |v| has one sign on each piece.",
        rows: [["cuts",[0,1,3,4]]],
      },
      {
        label: "Evaluate V at the cuts",
        explanation: "V(0) = 0, V(1) = 4, V(3) = 0 and V(4) = 4.",
        rows: [["t",[0,1,3,4]],["V(t)",[0,4,0,4]]],
      },
      {
        label: "Net and total",
        explanation: "The pieces are +4, −4 and +4. Displacement adds them with signs: 4. Distance adds their sizes: 12.",
        rows: [["pieces",[4,-4,4]],["disp",[4]],["dist",[12]]],
      },
    ],
    similar: ["ext-math-signed-tank-change","ext-math-right-edge-rectangles"],
  },
  {
    topicId: "ext-math-series",
    lessonId: "ext-math-series-convergence",
    meta: {
      id: "ext-math-tail-cutoff",
      title: "Where to Cut a p-Series",
      difficulty: "Medium",
      summary: "Use the integral-test bound to choose how many terms make the tail small.",
      tags: ["calculus","series","integral-test"],
      timeComplexity: "O(log N) exact integer comparisons",
      spaceComplexity: "O(1)",
    },
    statement: "Read integers p and d with 2 ≤ p ≤ 6 and 1 ≤ d ≤ 15. After the first N terms of the sum of 1/nᵖ, the integral test bounds the leftover tail by the integral of x⁻ᵖ from N to ∞, which is 1/((p − 1)·Nᵖ⁻¹). Print the smallest N ≥ 1 whose bound is at most 10⁻ᵈ, then that bound as a reduced fraction 1/m. Use integer arithmetic, not floating point.",
    sample: { stdin: "3 4\n", stdout: "71 1/10082\n" },
    trace: [
      {
        label: "Write the bound",
        explanation: "For p = 3 the tail after N terms is at most 1/(2N²). The bound is at most 10⁻⁴ exactly when 2N² ≥ 10,000.",
        rows: [["p d",[3,4]],["need",[10000]]],
      },
      {
        label: "Double to overshoot",
        explanation: "Try N = 1, 2, 4, … until the inequality holds: 2·64² = 8,192 is short and 2·128² = 32,768 clears it.",
        rows: [["N",[1,2,4,8,16,32,64,128]]],
      },
      {
        label: "Binary search",
        explanation: "The condition is monotone in N, so binary search between 65 and 128 finds the first N that works: 2·70² = 9,800 fails and 2·71² = 10,082 passes.",
        rows: [["N",[70,71]],["2N²",[9800,10082]]],
      },
      {
        label: "Report N and bound",
        explanation: "N = 71 terms guarantee the tail is at most 1/10082, which is below 10⁻⁴.",
        rows: [["N",[71]],["m",[10082]]],
      },
    ],
    similar: ["ext-math-geometric-sum","ext-math-endless-tail","ext-math-alternating-bound"],
  },
  {
    topicId: "ext-math-series",
    lessonId: "ext-math-series-taylor",
    meta: {
      id: "ext-math-reciprocal-series",
      title: "Reciprocal of a Power Series",
      difficulty: "Hard",
      summary: "Find the Taylor coefficients of 1/C(x) by matching coefficients in C·B = 1.",
      tags: ["calculus","taylor-series","power-series"],
      timeComplexity: "O(n·d) exact fraction operations",
      spaceComplexity: "O(n) coefficients",
    },
    statement: "Line one holds integers c₀ c₁ … c_d with 0 ≤ d ≤ 10, |cⱼ| ≤ 100 and c₀ ≠ 0: the coefficients of C(x) = c₀ + c₁x + … + c_d·xᵈ. Line two holds n with 1 ≤ n ≤ 30. Near x = 0, 1/C(x) has a Taylor series b₀ + b₁x + b₂x² + …. Print b₀ through bₙ₋₁ on one line separated by spaces. Write integers plainly and other values as reduced fractions n/d.",
    sample: { stdin: "1 -1 -1\n6\n", stdout: "1 1 2 3 5 8\n" },
    trace: [
      {
        label: "Match coefficients",
        explanation: "C(x)·B(x) = 1 means the constant terms satisfy c₀b₀ = 1 and every higher power of x cancels to 0. Here C(x) = 1 − x − x², so b₀ = 1.",
        rows: [["c",[1,-1,-1]],["b",[1]]],
      },
      {
        label: "Solve the x¹ terms",
        explanation: "The x¹ terms give c₀b₁ + c₁b₀ = 0, so b₁ = −(−1·1)/1 = 1.",
        rows: [["b",[1,1]]],
      },
      {
        label: "One rule for every k",
        explanation: "In general bₖ = −(c₁bₖ₋₁ + c₂bₖ₋₂ + …)/c₀. With these coefficients that is bₖ = bₖ₋₁ + bₖ₋₂, the Fibonacci rule.",
        rows: [["b",[1,1,2,3]]],
      },
      {
        label: "Print n coefficients",
        explanation: "Six coefficients: 1 1 2 3 5 8. When c₀ is not ±1 the division by c₀ produces fractions, so exact arithmetic matters.",
        rows: [["b",[1,1,2,3,5,8]]],
      },
    ],
    similar: ["ext-math-exp-term-by-term","ext-math-geometric-sum"],
  },
] satisfies readonly CoursePractice[];
