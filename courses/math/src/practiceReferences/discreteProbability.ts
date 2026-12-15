import type { PracticeReference } from '@linearbits/sdk/course-practice';

export const discreteProbabilityPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-math-divisible-by-any": {
    code: `from math import gcd

def main():
    n, k = map(int, input().split())
    divisors = list(map(int, input().split()))
    total = 0
    for mask in range(1, 1 << k):
        lcm = 1
        for i in range(k):
            if mask >> i & 1:
                lcm = lcm * divisors[i] // gcd(lcm, divisors[i])
                if lcm > n:
                    break
        if lcm <= n:
            total += n // lcm if bin(mask).count("1") % 2 == 1 else -(n // lcm)
    print(total)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "100 3\n2 3 5\n", stdout: "74\n" },
      { stdin: "10 1\n7\n", stdout: "1\n" },
      { stdin: "12 2\n4 6\n", stdout: "4\n" },
      { stdin: "5 2\n3 3\n", stdout: "1\n" },
      { stdin: "1000000000000000000 3\n1000000000 999999999 2\n", stdout: "500000000500000001\n" },
    ],
  },
  "ext-math-lattice-detour": {
    code: `from math import comb

def main():
    r, c, x, y = map(int, input().split())
    through = comb(x + y, x) * comb(r - x + c - y, r - x)
    print(comb(r + c, r) - through)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 2 2 2\n", stdout: "0\n" },
      { stdin: "4 0 2 0\n", stdout: "0\n" },
      { stdin: "5 4 0 4\n", stdout: "125\n" },
      { stdin: "1 1 1 0\n", stdout: "1\n" },
      { stdin: "30 30 15 15\n", stdout: "94203136553911024\n" },
    ],
  },
  "ext-math-dice-sum-odds": {
    code: `from fractions import Fraction

def main():
    k, f, s = map(int, input().split())
    ways = [1]
    for _ in range(k):
        nxt = [0] * (len(ways) + f)
        for total, count in enumerate(ways):
            if count:
                for face in range(1, f + 1):
                    nxt[total + face] += count
        ways = nxt
    hits = ways[s] if 0 <= s < len(ways) else 0
    chance = Fraction(hits, f**k)
    mean = Fraction(k * (f + 1), 2)
    for value in (chance, mean):
        print(f"{value.numerator}/{value.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 6 10\n", stdout: "1/8\n21/2\n" },
      { stdin: "1 6 7\n", stdout: "0/1\n7/2\n" },
      { stdin: "10 2 15\n", stdout: "63/256\n15/1\n" },
      { stdin: "4 6 3\n", stdout: "0/1\n14/1\n" },
    ],
  },
  "ext-math-linear-congruence": {
    code: `def egcd(a, b):
    if b == 0:
        return a, 1, 0
    g, x, y = egcd(b, a % b)
    return g, y, x - (a // b) * y

def main():
    a, b, m = map(int, input().split())
    g, x, _ = egcd(b, m)
    if a % g != 0:
        print("none")
        return
    step = m // g
    print(x * (a // g) % step, g)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 3 7\n", stdout: "5 1\n" },
      { stdin: "3 4 8\n", stdout: "none\n" },
      { stdin: "0 0 5\n", stdout: "0 5\n" },
      { stdin: "1 2 1000000007\n", stdout: "500000004 1\n" },
      { stdin: "6 9 15\n", stdout: "4 3\n" },
      { stdin: "123456789 987654321 1000000000000000000\n", stdout: "7289999999909 1\n" },
    ],
  },
};
