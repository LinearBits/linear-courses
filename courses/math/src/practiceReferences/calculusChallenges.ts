import type { PracticeReference } from '@linearbits/sdk/course-practice';

export const calculusChallengesPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-math-growth-ladder": {
    code: `def main():
    n = int(input())
    functions = []
    for index in range(n):
        label, k, c, a, b = input().split()
        functions.append(((int(c), int(a), int(b)), index, label))
    functions.sort()
    parts = [functions[0][2]]
    for (key, _, label), (previous, _, _) in zip(functions[1:], functions):
        parts.append("=" if key == previous else "<")
        parts.append(label)
    print(" ".join(parts))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\nonly 5 1 0 0\n", stdout: "only\n" },
      { stdin: "4\ncubic 1 1 3 0\nexpo 1 2 0 0\nsqlog 9 1 2 5\ntri 2 3 0 0\n", stdout: "sqlog < cubic < expo < tri\n" },
      { stdin: "3\na 1 1 0 0\nb 100 1 0 0\nc 1 1 0 2\n", stdout: "a = b < c\n" },
      { stdin: "4\nfast 1 100 0 0\nslow 1000000000 1 0 0\npoly 1 1 100 100\nexpo 1 2 0 0\n", stdout: "slow < poly < expo < fast\n" },
    ],
  },
  "ext-math-limit-by-factoring": {
    code: `from fractions import Fraction

def value(coeffs, x):
    total = 0
    for c in coeffs:
        total = total * x + c
    return total

def divide(coeffs, a):
    quotient, carry = [], 0
    for c in coeffs[:-1]:
        carry = carry * a + c
        quotient.append(carry)
    return quotient

def main():
    top = list(map(int, input().split()))
    bottom = list(map(int, input().split()))
    a = int(input())
    while value(top, a) == 0 and value(bottom, a) == 0 and any(top):
        top, bottom = divide(top, a), divide(bottom, a)
    if not any(top):
        print("0/1")
        return
    p, q = value(top, a), value(bottom, a)
    if q != 0:
        limit = Fraction(p, q)
        print(f"{limit.numerator}/{limit.denominator}")
        return
    order = 0
    while value(bottom, a) == 0:
        bottom = divide(bottom, a)
        order += 1
    if order % 2 == 1:
        print("dne")
    else:
        print("inf" if p * value(bottom, a) > 0 else "-inf")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 0 -3 2\n1 -2 1\n1\n", stdout: "3/1\n" },
      { stdin: "1 0 0\n1 -4 4\n2\n", stdout: "inf\n" },
      { stdin: "-1 0\n1 0 0\n0\n", stdout: "dne\n" },
      { stdin: "-1\n1 -2 1\n1\n", stdout: "-inf\n" },
      { stdin: "0\n1 -1\n1\n", stdout: "0/1\n" },
      { stdin: "2 -3 1\n1 0 -1\n1\n", stdout: "1/2\n" },
    ],
  },
  "ext-math-batch-sweet-spot": {
    code: `from fractions import Fraction
from math import isqrt

def main():
    a, b = map(int, input().split())
    low = isqrt(b // a)
    best = None
    for x in (low, low + 1):
        if x >= 1:
            cost = Fraction(a * x * x + b, x)
            if best is None or cost < best[1]:
                best = (x, cost)
    x, cost = best
    print(x, f"{cost.numerator}/{cost.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 50\n", stdout: "5 20/1\n" },
      { stdin: "1 1\n", stdout: "1 2/1\n" },
      { stdin: "1 2\n", stdout: "1 3/1\n" },
      { stdin: "10 1000000\n", stdout: "316 499640/79\n" },
      { stdin: "1 1000000000000\n", stdout: "1000000 2000000/1\n" },
    ],
  },
  "ext-math-odometer": {
    code: `from fractions import Fraction

def main():
    k, p, q, t_end = map(int, input().split())

    def position(t):
        t = Fraction(t)
        return k * (t**3 / 3 - Fraction(p + q, 2) * t**2 + p * q * t)

    cuts = sorted({0, t_end, *(r for r in (p, q) if 0 < r < t_end)})
    displacement = position(t_end) - position(0)
    distance = sum(abs(position(right) - position(left)) for left, right in zip(cuts, cuts[1:]))
    for value in (displacement, distance):
        print(f"{value.numerator}/{value.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 0 2 2\n", stdout: "-4/3\n4/3\n" },
      { stdin: "-2 1 1 3\n", stdout: "-6/1\n6/1\n" },
      { stdin: "1 5 9 3\n", stdout: "81/1\n81/1\n" },
      { stdin: "2 -1 4 6\n", stdout: "-12/1\n188/3\n" },
    ],
  },
  "ext-math-tail-cutoff": {
    code: `from fractions import Fraction

def main():
    p, d = map(int, input().split())
    target = 10**d
    low, high = 1, 1
    while (p - 1) * high ** (p - 1) < target:
        high *= 2
    while low < high:
        mid = (low + high) // 2
        if (p - 1) * mid ** (p - 1) >= target:
            high = mid
        else:
            low = mid + 1
    bound = Fraction(1, (p - 1) * low ** (p - 1))
    print(low, f"{bound.numerator}/{bound.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 3\n", stdout: "1000 1/1000\n" },
      { stdin: "2 1\n", stdout: "10 1/10\n" },
      { stdin: "6 9\n", stdout: "46 1/1029814880\n" },
      { stdin: "4 2\n", stdout: "4 1/192\n" },
      { stdin: "2 15\n", stdout: "1000000000000000 1/1000000000000000\n" },
    ],
  },
  "ext-math-reciprocal-series": {
    code: `from fractions import Fraction

def main():
    coeffs = list(map(int, input().split()))
    n = int(input())
    inverse = []
    for k in range(n):
        total = Fraction(1 if k == 0 else 0)
        for j in range(1, min(k, len(coeffs) - 1) + 1):
            total -= coeffs[j] * inverse[k - j]
        inverse.append(total / coeffs[0])
    print(" ".join(str(c.numerator) if c.denominator == 1 else f"{c.numerator}/{c.denominator}" for c in inverse))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 -1\n4\n", stdout: "1/2 1/4 1/8 1/16\n" },
      { stdin: "1 0 1\n7\n", stdout: "1 0 -1 0 1 0 -1\n" },
      { stdin: "3\n3\n", stdout: "1/3 0 0\n" },
      { stdin: "1 -2 1\n5\n", stdout: "1 2 3 4 5\n" },
      { stdin: "1 1 1\n6\n", stdout: "1 -1 0 1 -1 0\n" },
    ],
  },
};
