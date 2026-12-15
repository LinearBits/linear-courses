import type { CoursePractice } from '@linearbits/sdk/course-practice';

export const discreteProbabilityPractice = [
  {
    topicId: "ext-math-discrete-probability",
    lessonId: "ext-math-discrete-sets-logic",
    meta: {
      id: "ext-math-divisible-by-any",
      title: "Divisible by Any",
      difficulty: "Medium",
      summary: "Count numbers divisible by at least one divisor with inclusion–exclusion.",
      tags: ["discrete-math","inclusion-exclusion","lcm"],
      timeComplexity: "O(2ᵏ · k) gcd steps",
      spaceComplexity: "O(k)",
    },
    statement: "Read N and k with 1 ≤ N ≤ 10¹⁸ and 1 ≤ k ≤ 12, then k divisors d₁ … dₖ with 1 ≤ dᵢ ≤ 10¹⁸ (they may repeat). Print how many integers from 1 to N are divisible by at least one dᵢ. Counting them one by one is far too slow, so add and subtract the sizes of intersections instead.",
    sample: { stdin: "30 2\n2 3\n", stdout: "20\n" },
    trace: [
      {
        label: "Size of each set",
        explanation: "Up to N = 30 there are ⌊30/2⌋ = 15 multiples of 2 and ⌊30/3⌋ = 10 multiples of 3.",
        rows: [["d",[2,3]],["N // d",[15,10]]],
      },
      {
        label: "Intersect with lcm",
        explanation: "A number is divisible by both 2 and 3 exactly when lcm(2, 3) = 6 divides it. There are ⌊30/6⌋ = 5 of them, counted once in each set.",
        rows: [["lcm",[6]],["N // lcm",[5]]],
      },
      {
        label: "Add odd, subtract even",
        explanation: "Inclusion–exclusion adds every subset of one divisor and subtracts every subset of two: 15 + 10 − 5. With k divisors, loop over all 2ᵏ − 1 nonempty subsets as bitmasks.",
        rows: [["signed",[15,10,-5]]],
      },
      {
        label: "Report the union",
        explanation: "20 numbers up to 30 are divisible by 2 or 3. When an lcm exceeds N its term is 0, so the loop can stop growing it early.",
        rows: [["count",[20]]],
      },
    ],
    similar: ["ext-math-lattice-detour","ext-math-linear-congruence"],
  },
  {
    topicId: "ext-math-discrete-probability",
    lessonId: "ext-math-discrete-counting",
    meta: {
      id: "ext-math-lattice-detour",
      title: "Grid Routes Around a Pothole",
      difficulty: "Medium",
      summary: "Count shortest grid routes that avoid one blocked corner using combinations.",
      tags: ["discrete-math","combinatorics","binomial-coefficient"],
      timeComplexity: "O(r + c) big-integer multiplications for three binomials",
      spaceComplexity: "O(1) apart from the big integers",
    },
    statement: "Read integers r, c, x and y with 0 ≤ r, c ≤ 30, 0 ≤ x ≤ r and 0 ≤ y ≤ c. A courier walks from corner (0, 0) to (r, c) on a street grid, each step one block east (+1 in x) or north (+1 in y). The corner (x, y) is closed for repairs. Print how many shortest routes never pass through it.",
    sample: { stdin: "3 3 1 1\n", stdout: "8\n" },
    trace: [
      {
        label: "Count every route",
        explanation: "A shortest route is 6 moves, 3 of them east. Choosing which 3 are east fixes the route, so there are C(6, 3) = 20 routes.",
        rows: [["r c",[3,3]],["all",[20]]],
      },
      {
        label: "Routes to the pothole",
        explanation: "Reaching (1, 1) takes 2 moves with 1 east: C(2, 1) = 2 ways.",
        rows: [["x y",[1,1]],["to it",[2]]],
      },
      {
        label: "Routes from it",
        explanation: "From (1, 1) to (3, 3) is 4 moves with 2 east: C(4, 2) = 6 ways. By the product rule, 2 × 6 = 12 routes pass through the pothole.",
        rows: [["from it",[6]],["through",[12]]],
      },
      {
        label: "Subtract",
        explanation: "Complement counting: 20 − 12 = 8 routes avoid it. If the pothole is the start or the end, every route passes through and the answer is 0.",
        rows: [["avoid",[8]]],
      },
    ],
    similar: ["ext-math-divisible-by-any","ext-math-dice-sum-odds"],
  },
  {
    topicId: "ext-math-discrete-probability",
    lessonId: "ext-math-discrete-probability-expectation",
    meta: {
      id: "ext-math-dice-sum-odds",
      title: "Odds of a Dice Total",
      difficulty: "Medium",
      summary: "Count dice outcomes by dynamic programming and give the exact chance and mean.",
      tags: ["probability","expected-value","dynamic-programming"],
      timeComplexity: "O(k² · f²) additions over the running sum table",
      spaceComplexity: "O(k · f) table of counts",
    },
    statement: "Read integers k, f and s with 1 ≤ k ≤ 50, 2 ≤ f ≤ 20 and 1 ≤ s ≤ 1,000. Roll k fair dice, each showing 1 to f. Print two lines: the probability that the total equals s, and the expected total. Print each as a reduced fraction n/d, writing /1 for integers and 0/1 for an impossible total.",
    sample: { stdin: "2 6 7\n", stdout: "1/6\n7/1\n" },
    trace: [
      {
        label: "One die",
        explanation: "After one die every total from 1 to 6 can happen in exactly one way.",
        rows: [["total",[1,2,3,4,5,6]],["ways",[1,1,1,1,1,1]]],
      },
      {
        label: "Add the second die",
        explanation: "Ways to reach a total t with two dice add the ways to reach t − 1, …, t − 6 with one. Totals run from 2 to 12.",
        rows: [["total",[2,3,4,5,6,7,8,9,10,11,12]],["ways",[1,2,3,4,5,6,5,4,3,2,1]]],
      },
      {
        label: "Divide by all outcomes",
        explanation: "There are 6² = 36 equally likely outcomes, and 6 of them total 7, so the probability is 6/36 = 1/6.",
        rows: [["ways(7)",[6]],["all",[36]],["P",["1/6"]]],
      },
      {
        label: "Mean by linearity",
        explanation: "One die averages (1 + f)/2 = 7/2. Expectations add even without the table, so k dice average k(f + 1)/2 = 7.",
        rows: [["E[die]",["7/2"]],["E[sum]",[7]]],
      },
    ],
    similar: ["ext-math-lattice-detour","ext-math-divisible-by-any"],
  },
  {
    topicId: "ext-math-discrete-probability",
    lessonId: "ext-math-discrete-modular-arithmetic",
    meta: {
      id: "ext-math-linear-congruence",
      title: "Solve a Linear Congruence",
      difficulty: "Hard",
      summary: "Solve b·x ≡ a (mod m) with the extended Euclidean algorithm, or report none.",
      tags: ["number-theory","modular-arithmetic","extended-euclid"],
      timeComplexity: "O(log m) Euclid steps",
      spaceComplexity: "O(log m) recursion depth",
    },
    statement: "Read integers a, b and m with 1 ≤ m ≤ 10¹⁸ and 0 ≤ a, b < m. Solve b·x ≡ a (mod m) for x in 0 … m − 1. If no x works, print none. Otherwise the solutions are x₀, x₀ + m/g, x₀ + 2m/g, … for g = gcd(b, m): print the smallest solution x₀ and the number of solutions g.",
    sample: { stdin: "4 6 10\n", stdout: "4 2\n" },
    trace: [
      {
        label: "Check divisibility",
        explanation: "g = gcd(6, 10) = 2. Every 6x − 10y is a multiple of 2, so a solution needs 2 to divide a = 4. It does.",
        rows: [["a b m",[4,6,10]],["g",[2]]],
      },
      {
        label: "Extended Euclid",
        explanation: "Extended Euclid finds 6·2 + 10·(−1) = 2, so 6·2 ≡ 2 (mod 10).",
        rows: [["x y",[2,-1]],["6x + 10y",[2]]],
      },
      {
        label: "Scale to reach a",
        explanation: "Multiply by a/g = 2: 6·4 = 24 ≡ 4 (mod 10). So x = 4 solves the congruence.",
        rows: [["a/g",[2]],["x",[4]]],
      },
      {
        label: "List every solution",
        explanation: "Adding m/g = 5 keeps 6x the same mod 10, so the solutions are 4 and 9: g = 2 of them. Reduce x mod m/g to print the smallest.",
        rows: [["x",[4,9]],["count",[2]]],
      },
    ],
    similar: ["ext-math-divisible-by-any","ext-math-dice-sum-odds"],
  },
] satisfies readonly CoursePractice[];
