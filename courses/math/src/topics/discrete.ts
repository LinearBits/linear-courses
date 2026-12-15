import type { MathTopic } from './types.js';
import * as discreteCounting from '../books/discreteCounting.js';
import * as discreteModular from '../books/discreteModular.js';
import * as discreteProbability from '../books/discreteProbability.js';
import * as discreteSetsLogic from '../books/discreteSetsLogic.js';

export const discreteTopic: MathTopic = {
          "id": "ext-math-discrete-probability",
          "problems": [],
          "title": "Discrete Math & Probability",
          "summary": "Sets and logic, counting, probability and expectation, and modular arithmetic: the discrete math behind algorithms, hashing and randomized code.",
          "lessons": [
            {
              "id": "ext-math-discrete-sets-logic",
              "title": "Sets, Logic & Inclusion–Exclusion",
              "summary": "Combine sets with union, intersection and complement, reason with implications and quantifiers, and count overlapping sets with inclusion–exclusion.",
              "estimatedMinutes": 14,
              "tags": ["discrete-math", "sets", "logic", "inclusion-exclusion"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "Compute unions, intersections, complements and power sets, and apply De Morgan's laws.",
                "Tell an implication from its converse, and use the contrapositive and negated quantifiers correctly.",
                "Count the union of overlapping sets with inclusion–exclusion."
              ],
              "prereqs": [
                "ext-math-series-checkpoint"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Sets: Collections Without Order or Repeats"
                },
                {
                  "kind": "prose",
                  "text": "A **set** is a collection of distinct objects, called its elements. Order and repetition do not matter: $\\{2, 3, 5\\} = \\{5, 3, 2\\}$. Write $x \\in A$ when $x$ is an element of $A$, $|A|$ for the number of elements, $\\varnothing$ for the empty set, and $A \\subseteq B$ when every element of $A$ is also in $B$."
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Operation",
                      "Notation",
                      "Contains the elements…",
                      "Python"
                    ],
                    [
                      "Union",
                      "$A \\cup B$",
                      "in $A$ or $B$ (or both)",
                      "A | B"
                    ],
                    [
                      "Intersection",
                      "$A \\cap B$",
                      "in both $A$ and $B$",
                      "A & B"
                    ],
                    [
                      "Difference",
                      "$A \\setminus B$",
                      "in $A$ but not in $B$",
                      "A - B"
                    ],
                    [
                      "Complement",
                      "$\\overline{A} = U \\setminus A$",
                      "in the universe $U$ but not in $A$",
                      "U - A"
                    ]
                  ]
                },
                {
                  "kind": "prose",
                  "text": "**De Morgan's laws** move a complement inside a union or an intersection by swapping the two: $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ and $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$. In words, \"not (late or failed)\" means \"not late and not failed\"."
                },
                {
                  "kind": "prose",
                  "text": "The **power set** of $A$ is the set of all its subsets. Each element is independently in or out of a subset, so a set with $n$ elements has $2^n$ subsets, including $\\varnothing$ and $A$ itself. In code a subset of $n$ items is an $n$-bit mask: bit $i$ is 1 when item $i$ is in."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "CS Bridge: Sets and Bitmasks",
                  "text": "Python's `set` answers membership in $O(1)$ time on average by hashing. An integer bitmask packs a subset of up to 64 flags into one machine word, where union is `|` and intersection is `&`. Permission flags, feature toggles and dynamic programming over subsets all use this encoding."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Logic: Implications and Quantifiers"
                },
                {
                  "kind": "prose",
                  "text": "A **proposition** is a statement that is either true or false. Propositions combine with $\\neg$ (not), $\\wedge$ (and), $\\vee$ (or) and $\\Rightarrow$ (implies). The implication $p \\Rightarrow q$, read \"if $p$ then $q$\", is false only when $p$ is true and $q$ is false. When $p$ is false the promise is not broken, so the implication counts as **vacuously true**."
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "$p$",
                      "$q$",
                      "$p \\Rightarrow q$",
                      "Contrapositive $\\neg q \\Rightarrow \\neg p$",
                      "Converse $q \\Rightarrow p$"
                    ],
                    ["T", "T", "T", "T", "T"],
                    ["T", "F", "F", "F", "T"],
                    ["F", "T", "T", "T", "F"],
                    ["F", "F", "T", "T", "T"]
                  ]
                },
                {
                  "kind": "prose",
                  "text": "The **contrapositive** $\\neg q \\Rightarrow \\neg p$ fails in exactly the same row as $p \\Rightarrow q$, so proving one proves the other. The **converse** $q \\Rightarrow p$ is a different claim: \"divisible by 4 $\\Rightarrow$ even\" is true, but \"even $\\Rightarrow$ divisible by 4\" fails at 6."
                },
                {
                  "kind": "prose",
                  "text": "**Quantifiers** make claims about many values at once. $\\forall x\\, P(x)$ says $P$ holds for every $x$, and $\\exists x\\, P(x)$ says it holds for at least one. Negation swaps them: $\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x)$. One counterexample disproves a \"for all\" claim, while any number of examples never proves one."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Mistake: Reversing an Implication",
                  "text": "Knowing $p \\Rightarrow q$ tells you nothing about $q \\Rightarrow p$. \"Every prime above 2 is odd\" is true, but \"every odd number above 2 is prime\" fails at 9. Arguing from the converse is one of the most common errors in proofs and in debugging (\"the bug makes the test fail, the test fails, so it must be that bug\")."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Counting Overlaps: Inclusion–Exclusion"
                },
                {
                  "kind": "prose",
                  "text": "Adding $|A| + |B|$ counts every element of $A \\cap B$ twice, so subtract the overlap once:"
                },
                {
                  "kind": "prose",
                  "text": "$$|A \\cup B| = |A| + |B| - |A \\cap B|$$"
                },
                {
                  "kind": "prose",
                  "text": "For three sets, add the singles, subtract the pairwise overlaps, and add back the triple overlap, which the first two steps added three times and removed three times:"
                },
                {
                  "kind": "prose",
                  "text": "$$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$$"
                },
                {
                  "kind": "prose",
                  "text": "In general, add the sizes of intersections of an odd number of sets and subtract those of an even number. Among 1 to 100 there are 50 multiples of 2, 33 of 3 and 20 of 5; the pairwise overlaps are the multiples of 6, 10 and 15 (16, 10 and 6 of them) and the triple overlap is the 3 multiples of 30. So $50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$ numbers are divisible by 2, 3 or 5."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Count, check and enumerate with Python sets"
                },
                discreteSetsLogic.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "A set has no order and no repeats; Python's |, & and - compute union, intersection and difference.",
                    "De Morgan: not (A or B) is (not A) and (not B), and not (A and B) is (not A) or (not B).",
                    "p ⇒ q is false only when p is true and q is false; the contrapositive ¬q ⇒ ¬p is equivalent, the converse q ⇒ p is not.",
                    "|A ∪ B| = |A| + |B| − |A ∩ B|; with more sets, add odd-sized intersections and subtract even-sized ones.",
                    "A set of n elements has 2ⁿ subsets, one for each n-bit mask."
                  ]
                }
              ],
              "book": discreteSetsLogic.book
            },
            {
              "id": "ext-math-discrete-counting",
              "title": "Counting & Combinatorics",
              "summary": "Count without listing: the sum and product rules, permutations, combinations, Pascal's triangle and the binomial theorem, stars and bars, and the pigeonhole principle.",
              "estimatedMinutes": 15,
              "tags": ["discrete-math", "combinatorics", "binomial-coefficients", "pigeonhole"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "Choose between the sum rule, the product rule, permutations and combinations by asking whether order matters.",
                "Compute binomial coefficients with the formula and with Pascal's rule, and apply the binomial theorem.",
                "Model distributions with stars and bars and prove existence claims with the pigeonhole principle."
              ],
              "prereqs": [
                "ext-math-discrete-sets-logic"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Two Rules Behind Every Count"
                },
                {
                  "kind": "prose",
                  "text": "The **sum rule**: if a choice is made in one of two non-overlapping ways, with $m$ options one way and $n$ the other, there are $m + n$ options. The **product rule**: if a task is a sequence of steps with $m$ options for the first and $n$ for the second, there are $m \\cdot n$ outcomes. An 8-character password over 62 letters and digits has $62^8 \\approx 2.18 \\times 10^{14}$ possibilities."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Order Matters: Permutations"
                },
                {
                  "kind": "prose",
                  "text": "Lining up all $n$ distinct items gives $n \\cdot (n-1) \\cdots 1 = n!$ orders. Lining up only $k$ of them gives the number of **permutations** of $k$ out of $n$:"
                },
                {
                  "kind": "prose",
                  "text": "$$P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}$$"
                },
                {
                  "kind": "prose",
                  "text": "Awarding gold, silver and bronze among 8 runners can be done in $P(8, 3) = 8 \\cdot 7 \\cdot 6 = 336$ ways."
                },
                {
                  "kind": "heading",
                  "level": 3,
                  "text": "Order Does Not Matter: Combinations"
                },
                {
                  "kind": "prose",
                  "text": "A **combination** is an unordered selection. Each group of $k$ items appears $k!$ times among the $P(n, k)$ ordered lists, so divide by $k!$:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}$$"
                },
                {
                  "kind": "prose",
                  "text": "A 3-person team from 8 people can be chosen in $\\binom{8}{3} = 336 / 3! = 56$ ways. Choosing $k$ items to keep is the same as choosing $n - k$ to leave out, so $\\binom{n}{k} = \\binom{n}{n-k}$."
                },
                {
                  "kind": "table",
                  "withHeadings": true,
                  "rows": [
                    [
                      "Question",
                      "Order matters?",
                      "Repeats allowed?",
                      "Count"
                    ],
                    [
                      "4-digit PIN",
                      "yes",
                      "yes",
                      "$10^4 = 10000$"
                    ],
                    [
                      "4-digit PIN with all digits different",
                      "yes",
                      "no",
                      "$P(10, 4) = 5040$"
                    ],
                    [
                      "3-person team from 8 people",
                      "no",
                      "no",
                      "$\\binom{8}{3} = 56$"
                    ],
                    [
                      "10 identical cookies for 4 kids",
                      "no",
                      "yes",
                      "$\\binom{13}{3} = 286$"
                    ]
                  ]
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Mistake: Counting Ordered Lists as Groups",
                  "text": "Teams, committees, card hands and subsets have no order. Counting them with $P(n, k)$ counts every group $k!$ times: $P(8, 3) = 336$ is six times the 56 actual teams. Ask \"would swapping two picks give a different answer?\" before choosing a formula."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Pascal's Triangle and the Binomial Theorem"
                },
                {
                  "kind": "prose",
                  "text": "Fix one item. A $k$-element subset either contains it, leaving $k - 1$ to choose from the other $n - 1$, or does not, leaving all $k$ to choose from $n - 1$. That gives **Pascal's rule** $\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$, which builds each row of Pascal's triangle from the row above. Many dynamic-programming tables use exactly this recurrence."
                },
                {
                  "kind": "prose",
                  "text": "The same coefficients expand a power of a sum, the **binomial theorem**:"
                },
                {
                  "kind": "prose",
                  "text": "$$(x + y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k y^{n-k}$$"
                },
                {
                  "kind": "prose",
                  "text": "Setting $x = y = 1$ gives $\\sum_{k} \\binom{n}{k} = 2^n$: counting subsets by their size recovers all $2^n$ subsets."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Two Modelling Tools"
                },
                {
                  "kind": "prose",
                  "text": "**Stars and bars**: sharing $n$ identical items among $k$ people is a row of $n$ stars and $k - 1$ bars, each bar marking where one share ends. Choosing the bar positions among the $n + k - 1$ slots gives $\\binom{n+k-1}{k-1}$ ways. Grid routes work the same way: a shortest route with $r$ east and $c$ north moves is fixed by choosing which $r$ of the $r + c$ moves go east, so there are $\\binom{r+c}{r}$ routes."
                },
                {
                  "kind": "prose",
                  "text": "**Pigeonhole principle**: if $n + 1$ items go into $n$ boxes, some box holds at least two. More generally, some box holds at least $\\lceil \\text{items} / \\text{boxes} \\rceil$. It proves existence without finding the example: any hash function from more keys than buckets must send two keys to the same bucket."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "CS Bridge: Sizing a Search Space",
                  "text": "Count before you brute-force. All subsets of 40 items is $2^{40} \\approx 1.1 \\times 10^{12}$, far too many; all pairs among $10^5$ items is $\\binom{10^5}{2} \\approx 5 \\times 10^9$, borderline. A quick count tells you whether to enumerate or to look for structure."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Permutations, combinations and Pascal's rule in Python"
                },
                discreteCounting.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "Product rule for a sequence of choices, sum rule for non-overlapping alternatives.",
                    "P(n, k) = n!/(n − k)! counts ordered selections; C(n, k) = n!/(k!(n − k)!) counts unordered ones.",
                    "Pascal's rule C(n, k) = C(n − 1, k − 1) + C(n − 1, k) builds each row, and row n sums to 2ⁿ.",
                    "Stars and bars: n identical items among k people in C(n + k − 1, k − 1) ways; grid routes: C(r + c, r).",
                    "Pigeonhole: n + 1 items in n boxes force some box to hold two."
                  ]
                }
              ],
              "book": discreteCounting.book
            },
            {
              "id": "ext-math-discrete-probability-expectation",
              "title": "Probability & Expectation",
              "summary": "Compute probabilities by counting equally likely outcomes, condition on evidence with Bayes' rule and its base rate, and find expected values with linearity of expectation.",
              "estimatedMinutes": 16,
              "tags": ["probability", "conditional-probability", "expected-value", "bayes-rule"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "Compute probabilities of events by counting outcomes, using the complement and addition rules.",
                "Compute conditional probabilities, test independence, and apply Bayes' rule with a base rate.",
                "Find expected values, including the binomial mean np, using linearity of expectation."
              ],
              "prereqs": [
                "ext-math-discrete-counting"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Outcomes, Events and Probability"
                },
                {
                  "kind": "prose",
                  "text": "An experiment has a **sample space** $\\Omega$, the set of all possible outcomes. An **event** is a subset of $\\Omega$, and a **probability** assigns each event a number from 0 (impossible) to 1 (certain), with $P(\\Omega) = 1$. When all outcomes are equally likely, probability is counting:"
                },
                {
                  "kind": "prose",
                  "text": "$$P(E) = \\frac{|E|}{|\\Omega|}$$"
                },
                {
                  "kind": "prose",
                  "text": "Two dice have 36 equally likely ordered outcomes, and 6 of them sum to 7, so $P(\\text{sum} = 7) = 6/36 = 1/6$. The addition rule $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ is inclusion–exclusion again. The **complement rule** $P(\\text{not } A) = 1 - P(A)$ turns \"at least one\" into \"none\": $P(\\text{at least one 6 in 4 rolls}) = 1 - (5/6)^4 = 671/1296 \\approx 0.518$."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Conditional Probability and Independence"
                },
                {
                  "kind": "prose",
                  "text": "The probability of $A$ **given** that $B$ happened keeps only the outcomes inside $B$:"
                },
                {
                  "kind": "prose",
                  "text": "$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$"
                },
                {
                  "kind": "prose",
                  "text": "Events are **independent** when $P(A \\cap B) = P(A)\\,P(B)$: learning one does not change the chance of the other. With two dice, $P(\\text{sum} = 7 \\mid \\text{first} = 6) = (1/36)/(1/6) = 1/6 = P(\\text{sum} = 7)$, so those two events are independent. A sum of 12 is not independent of the first die: given a first 6 its chance rises from $1/36$ to $1/6$."
                },
                {
                  "kind": "prose",
                  "text": "**Bayes' rule** reverses a condition, which is what you need when you observe evidence and ask about its cause:"
                },
                {
                  "kind": "prose",
                  "text": "$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$$"
                },
                {
                  "kind": "prose",
                  "text": "Say 1% of people have a condition, a test catches 99% of cases, and it false-alarms on 5% of healthy people. Then $P(+) = 0.01 \\cdot 0.99 + 0.99 \\cdot 0.05 = 0.0594$ and $P(\\text{sick} \\mid +) = 0.0099 / 0.0594 = 1/6$. Out of 10,000 people, 99 sick people test positive, but so do 495 healthy ones."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Mistake: Ignoring the Base Rate",
                  "text": "$P(+ \\mid \\text{sick}) = 99\\%$ does not make $P(\\text{sick} \\mid +) = 99\\%$. When the condition is rare, false alarms from the large healthy group can outnumber the true positives. Spam filters, fraud alerts and intrusion detectors all face the same arithmetic."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Random Variables and Expected Value"
                },
                {
                  "kind": "prose",
                  "text": "A **random variable** $X$ assigns a number to each outcome, such as the sum of two dice. Its **expected value** is the probability-weighted average of its values, the long-run average over many repeats:"
                },
                {
                  "kind": "prose",
                  "text": "$$E[X] = \\sum_{x} x \\cdot P(X = x)$$"
                },
                {
                  "kind": "prose",
                  "text": "One fair die has $E[X] = (1 + 2 + \\cdots + 6)/6 = 3.5$, a value it never shows. **Linearity of expectation** says $E[X + Y] = E[X] + E[Y]$ and $E[cX] = c\\,E[X]$ whether or not $X$ and $Y$ are independent. The sum of two dice therefore averages $3.5 + 3.5 = 7$ without listing its distribution."
                },
                {
                  "kind": "prose",
                  "text": "Linearity is strongest with **indicator variables**, which are 1 when an event happens and 0 otherwise, so $E[\\text{indicator}] = P(\\text{event})$. The number of heads in $n$ flips with $P(\\text{heads}) = p$ is a sum of $n$ indicators, so its mean is $np$; its distribution is the **binomial** $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$. In a random shuffle of $n$ cards, card $i$ lands in its own place with probability $1/n$, so on average $n \\cdot 1/n = 1$ card stays put, for every $n$."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "CS Bridge: Expected Collisions",
                  "text": "Hash $n$ keys uniformly into $m$ buckets. Each of the $\\binom{n}{2}$ pairs of keys collides with probability $1/m$, so by linearity the expected number of colliding pairs is $\\binom{n}{2}/m$. With $n = m = 1000$ that is 499.5, which is why every hash table needs a collision strategy. The Integrals chapter extends $E[X]$ to continuous waiting times by replacing the sum with an integral."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Exact probabilities with fractions"
                },
                discreteProbability.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "With equally likely outcomes P(E) = |E| / |Ω|; the complement rule turns \"at least one\" into 1 − P(none).",
                    "P(A | B) = P(A ∩ B) / P(B); A and B are independent when P(A ∩ B) = P(A) P(B).",
                    "Bayes' rule P(A | B) = P(B | A) P(A) / P(B) depends on the base rate P(A).",
                    "E[X] = Σ x · P(X = x) is the long-run average, and E[X + Y] = E[X] + E[Y] holds even for dependent X and Y.",
                    "A binomial count of successes in n trials with success probability p has mean np."
                  ]
                }
              ],
              "book": discreteProbability.book
            },
            {
              "id": "ext-math-discrete-modular-arithmetic",
              "title": "Modular Arithmetic & Number Theory",
              "summary": "Compute with remainders: congruences, Euclid's gcd algorithm, modular inverses from extended Euclid or Fermat's little theorem, and fast modular exponentiation.",
              "estimatedMinutes": 16,
              "tags": ["number-theory", "modular-arithmetic", "gcd", "fast-exponentiation"],
              "contentVersion": "1.0.0",
              "learningObjectives": [
                "Reduce sums, products and powers modulo m, and explain why division needs a modular inverse.",
                "Compute gcd(a, b) with Euclid's algorithm and modular inverses with extended Euclid or Fermat's little theorem.",
                "Compute aᵉ mod m by square-and-multiply in O(log e) multiplications."
              ],
              "prereqs": [
                "ext-math-discrete-probability-expectation"
              ],
              "blocks": [
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Remainders and Congruence"
                },
                {
                  "kind": "prose",
                  "text": "For a positive integer $m$, $a \\bmod m$ is the remainder $r$ with $0 \\le r < m$ and $a = qm + r$ for some integer $q$. Two integers are **congruent modulo $m$**, written $a \\equiv b \\pmod m$, when $m$ divides $a - b$, that is, when they leave the same remainder. $17 \\equiv 5 \\pmod{12}$ is clock arithmetic: 17:00 is 5 o'clock."
                },
                {
                  "kind": "prose",
                  "text": "Congruence survives addition, subtraction and multiplication: if $a \\equiv a'$ and $b \\equiv b' \\pmod m$, then $a + b \\equiv a' + b'$ and $ab \\equiv a'b' \\pmod m$. You can therefore reduce after every step and keep the numbers small; the last digit of $7^{100}$ needs only arithmetic mod 10."
                },
                {
                  "kind": "callout",
                  "tone": "warn",
                  "title": "Common Mistake: Dividing Inside a Mod",
                  "text": "Division does not survive. $6 \\equiv 16 \\pmod{10}$, yet halving both gives 3 and 8, which are not congruent. To divide by $b$, multiply by an inverse of $b$, which exists only when $\\gcd(b, m) = 1$. Watch negative numbers too: Python's `-7 % 3` is 2, while C, Java and Go return -1."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Greatest Common Divisor: Euclid's Algorithm"
                },
                {
                  "kind": "prose",
                  "text": "$\\gcd(a, b)$ is the largest integer that divides both $a$ and $b$. Any common divisor of $a$ and $b$ also divides $a - qb$, which gives Euclid's algorithm:"
                },
                {
                  "kind": "prose",
                  "text": "$$\\gcd(a, b) = \\gcd(b,\\ a \\bmod b), \\qquad \\gcd(a, 0) = a$$"
                },
                {
                  "kind": "prose",
                  "text": "For example, $\\gcd(252, 198) = \\gcd(198, 54) = \\gcd(54, 36) = \\gcd(36, 18) = \\gcd(18, 0) = 18$. The first argument at least halves every two steps, so Euclid needs $O(\\log \\min(a, b))$ steps even for numbers with hundreds of digits."
                },
                {
                  "kind": "prose",
                  "text": "**Bézout's identity** says there are integers $x$ and $y$ with $ax + by = \\gcd(a, b)$. The **extended Euclidean algorithm** finds them by running Euclid and substituting each remainder back. For 17 and 3120 it finds $17 \\cdot (-367) + 3120 \\cdot 2 = 1$."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Modular Inverses"
                },
                {
                  "kind": "prose",
                  "text": "An **inverse** of $b$ modulo $m$ is an $x$ with $bx \\equiv 1 \\pmod m$. It exists exactly when $\\gcd(b, m) = 1$, and Bézout's $x$ is one: from $17 \\cdot (-367) + 3120 \\cdot 2 = 1$, the inverse of 17 mod 3120 is $-367 \\equiv 2753$. Textbook RSA derives its private exponent this way."
                },
                {
                  "kind": "prose",
                  "text": "**Fermat's little theorem**: if $p$ is prime and $p$ does not divide $a$, then $a^{p-1} \\equiv 1 \\pmod p$. Splitting off one factor gives $a \\cdot a^{p-2} \\equiv 1$, so $a^{-1} \\equiv a^{p-2} \\pmod p$. Python 3.8 and later also compute inverses directly with `pow(b, -1, m)`."
                },
                {
                  "kind": "prose",
                  "text": "Fermat also explains why powers cycle. The powers of 3 mod 7 run 1, 3, 2, 6, 4, 5 and then repeat, because $3^6 \\equiv 1 \\pmod 7$, so an exponent can be reduced mod 6: $3^{100} \\equiv 3^{4} \\equiv 4 \\pmod 7$."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Fast Modular Exponentiation"
                },
                {
                  "kind": "prose",
                  "text": "Computing $a^e$ with $e - 1$ multiplications is hopeless for $e = 10^{18}$. **Square-and-multiply** reads $e$ in binary: square the base once per bit, and multiply it into the result when the bit is 1. Since $13 = 1101_2$, $a^{13} = a^8 \\cdot a^4 \\cdot a^1$. An exponent with $k$ bits needs at most $2k$ multiplications, about 120 for $e = 10^{18}$, and reducing mod $m$ after each one keeps every number below $m^2$."
                },
                {
                  "kind": "callout",
                  "tone": "note",
                  "title": "CS Bridge: Where Modular Arithmetic Runs",
                  "text": "Hash tables reduce hash codes modulo the table size, ring buffers wrap indexes modulo their capacity, and programming contests report huge counts mod $10^9 + 7$, a prime, so every nonzero value has an inverse. RSA, Diffie–Hellman and digital signatures are modular exponentiation with numbers hundreds of digits long."
                },
                {
                  "kind": "heading",
                  "level": 2,
                  "text": "Practice: Euclid, inverses and fast powers in Python"
                },
                discreteModular.lab,
                {
                  "kind": "keyPoints",
                  "points": [
                    "a ≡ b (mod m) when m divides a − b; reduce after every addition and multiplication.",
                    "Euclid's algorithm gcd(a, b) = gcd(b, a mod b) finishes in O(log min(a, b)) steps.",
                    "b has an inverse mod m exactly when gcd(b, m) = 1: extended Euclid finds it, and for a prime p it is b^(p − 2).",
                    "Square-and-multiply computes aᵉ mod m in O(log e) multiplications.",
                    "Python's % returns a non-negative result for a positive modulus; C, Java and Go can return a negative one."
                  ]
                }
              ],
              "book": discreteModular.book
            }
          ],
          "checkpoints": [
            {
              "id": "ext-math-discrete-probability-checkpoint",
              "title": "Discrete Math & Probability Checkpoint",
              "summary": "Count with sets and combinations, reason about conditional probability and expectation, and compute with remainders.",
              "learningObjectives": [
                "Count unions, arrangements and selections, and reason with implications.",
                "Apply Bayes' rule, independence and linearity of expectation, and compute modular powers and inverses."
              ],
              "contentVersion": "1.0.0",
              "prereqs": [
                "ext-math-discrete-modular-arithmetic"
              ],
              "questions": [
                {
                  "id": "math-discrete-q1",
                  "prompt": "How many integers from 1 to 60 are divisible by 3 or by 5?",
                  "explain": "There are 20 multiples of 3 and 12 multiples of 5. The 4 multiples of 15 were counted twice, so inclusion–exclusion gives 20 + 12 − 4 = 28.",
                  "choices": [
                    { "id": "a", "label": "32", "correct": false },
                    { "id": "b", "label": "28", "correct": true },
                    { "id": "c", "label": "24", "correct": false },
                    { "id": "d", "label": "36", "correct": false }
                  ]
                },
                {
                  "id": "math-discrete-q2",
                  "prompt": "Which statement is logically equivalent to \"If the build passes, the tests ran\"?",
                  "explain": "The contrapositive ¬q ⇒ ¬p is always equivalent to p ⇒ q. The converse and the inverse (\"if the build does not pass, the tests did not run\") are different claims.",
                  "choices": [
                    { "id": "a", "label": "If the tests ran, the build passes.", "correct": false },
                    { "id": "b", "label": "If the build does not pass, the tests did not run.", "correct": false },
                    { "id": "c", "label": "If the tests did not run, the build does not pass.", "correct": true },
                    { "id": "d", "label": "The tests ran and the build passes.", "correct": false }
                  ]
                },
                {
                  "id": "math-discrete-q3",
                  "prompt": "How many different 5-card hands can be dealt from a 52-card deck? The order of the cards in a hand does not matter.",
                  "explain": "A hand is an unordered selection, so the count is C(52, 5) = 52·51·50·49·48 / 5! = 2,598,960. The ordered count P(52, 5) = 311,875,200 counts each hand 5! = 120 times.",
                  "choices": [
                    { "id": "a", "label": "2,598,960", "correct": true },
                    { "id": "b", "label": "311,875,200", "correct": false },
                    { "id": "c", "label": "380,204,032", "correct": false },
                    { "id": "d", "label": "260", "correct": false }
                  ]
                },
                {
                  "id": "math-discrete-q4",
                  "prompt": "What is C(8, 0) + C(8, 1) + … + C(8, 8), the sum of row 8 of Pascal's triangle?",
                  "explain": "Row n counts the subsets of an n-element set by size, so it sums to 2ⁿ = 256. The binomial theorem with x = y = 1 gives the same result.",
                  "choices": [
                    { "id": "a", "label": "64", "correct": false },
                    { "id": "b", "label": "128", "correct": false },
                    { "id": "c", "label": "40320", "correct": false },
                    { "id": "d", "label": "256", "correct": true }
                  ]
                },
                {
                  "id": "math-discrete-q5",
                  "prompt": "A bug affects 2% of builds. A detector flags 90% of buggy builds and 10% of clean builds. A build is flagged. About how likely is it to be buggy?",
                  "explain": "P(flag) = 0.02 · 0.9 + 0.98 · 0.1 = 0.116, and the buggy share of that is 0.018 / 0.116 ≈ 0.155. The clean builds are so numerous that their false alarms outnumber the real bugs.",
                  "choices": [
                    { "id": "a", "label": "About 90%", "correct": false },
                    { "id": "b", "label": "About 50%", "correct": false },
                    { "id": "c", "label": "About 16%", "correct": true },
                    { "id": "d", "label": "About 2%", "correct": false }
                  ]
                },
                {
                  "id": "math-discrete-q6",
                  "prompt": "A 52-card deck is shuffled uniformly at random. What is the expected number of cards that end up in their original position?",
                  "explain": "Each card stays in place with probability 1/52. Linearity of expectation adds 52 such indicators, giving 52 · 1/52 = 1, even though the indicators are not independent.",
                  "choices": [
                    { "id": "a", "label": "0", "correct": false },
                    { "id": "b", "label": "1", "correct": true },
                    { "id": "c", "label": "1/52", "correct": false },
                    { "id": "d", "label": "26", "correct": false }
                  ]
                },
                {
                  "id": "math-discrete-q7",
                  "prompt": "Events A and B have P(A) = 1/2, P(B) = 1/3 and P(A ∩ B) = 1/6. Which statement is true?",
                  "explain": "P(A) · P(B) = 1/6 = P(A ∩ B), so A and B are independent. They overlap, so they are not mutually exclusive; P(A | B) = (1/6)/(1/3) = 1/2 and P(A ∪ B) = 1/2 + 1/3 − 1/6 = 2/3.",
                  "choices": [
                    { "id": "a", "label": "A and B are mutually exclusive.", "correct": false },
                    { "id": "b", "label": "P(A | B) = 1/3", "correct": false },
                    { "id": "c", "label": "P(A ∪ B) = 5/6", "correct": false },
                    { "id": "d", "label": "A and B are independent.", "correct": true }
                  ]
                },
                {
                  "id": "math-discrete-q8",
                  "prompt": "What is 3¹⁰⁰ mod 7?",
                  "explain": "By Fermat's little theorem 3⁶ ≡ 1 (mod 7), and 100 = 16 · 6 + 4, so 3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4 (mod 7).",
                  "choices": [
                    { "id": "a", "label": "4", "correct": true },
                    { "id": "b", "label": "1", "correct": false },
                    { "id": "c", "label": "3", "correct": false },
                    { "id": "d", "label": "5", "correct": false }
                  ]
                },
                {
                  "id": "math-discrete-q9",
                  "prompt": "What is the inverse of 3 modulo 11?",
                  "explain": "3 · 4 = 12 ≡ 1 (mod 11), so 4 is the inverse. One exists because gcd(3, 11) = 1; Fermat gives the same answer as 3⁹ mod 11 = 4.",
                  "choices": [
                    { "id": "a", "label": "3", "correct": false },
                    { "id": "b", "label": "8", "correct": false },
                    { "id": "c", "label": "4", "correct": true },
                    { "id": "d", "label": "No inverse exists", "correct": false }
                  ]
                }
              ]
            }
          ]
};
