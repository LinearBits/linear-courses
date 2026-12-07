import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const integralsSeriesPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-math-right-edge-rectangles": {
    code: `from fractions import Fraction

def main():
    b, n = map(int, input().split())
    index_squares = n * (n + 1) * (2 * n + 1) // 6
    total = Fraction(b**3 * index_squares, n**3)
    print(f"{total.numerator}/{total.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 2\n", stdout: "5/8\n" },
      { stdin: "2 1\n", stdout: "8/1\n" },
      { stdin: "0 8\n", stdout: "0/1\n" },
    ],
  },
  "ext-math-signed-tank-change": {
    code: `def main():
    a, b, c, left, right = map(int, input().split())

    def antiderivative(t):
        return a * t**3 + b * t**2 + c * t

    print(antiderivative(right) - antiderivative(left))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "0 0 -4 1 3\n", stdout: "-8\n" },
      { stdin: "1 0 0 -2 0\n", stdout: "8\n" },
      { stdin: "4 2 7 6 6\n", stdout: "0\n" },
    ],
  },
  "ext-math-endless-tail": {
    code: `from fractions import Fraction

def main():
    c, p, a = map(int, input().split())
    if p <= 1:
        print("diverges")
        return
    area = Fraction(c, (p - 1) * a ** (p - 1))
    print(f"{area.numerator}/{area.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "5 1 3\n", stdout: "diverges\n" },
      { stdin: "1 -2 1\n", stdout: "diverges\n" },
      { stdin: "4 2 1\n", stdout: "4/1\n" },
      { stdin: "12 4 2\n", stdout: "1/2\n" },
      { stdin: "1 20 1000\n", stdout: "1/19" + "0".repeat(57) + "\n" },
    ],
  },
  "ext-math-geometric-sum": {
    code: `from fractions import Fraction

def main():
    a, p, q = map(int, input().split())
    if abs(p) >= q:
        print("diverges")
        return
    total = Fraction(a * q, q - p)
    print(f"{total.numerator}/{total.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 1 2\n", stdout: "6/1\n" },
      { stdin: "4 -1 3\n", stdout: "3/1\n" },
      { stdin: "5 1 1\n", stdout: "diverges\n" },
      { stdin: "-2 -3 2\n", stdout: "diverges\n" },
      { stdin: "-6 1 4\n", stdout: "-8/1\n" },
      { stdin: "1 999999 1000000\n", stdout: "1000000/1\n" },
    ],
  },
  "ext-math-exp-term-by-term": {
    code: `from fractions import Fraction
from math import factorial

def main():
    x, n = map(int, input().split())
    total = sum(Fraction(x**k, factorial(k)) for k in range(n + 1))
    print(f"{total.numerator}/{total.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "0 5\n", stdout: "1/1\n" },
      { stdin: "2 0\n", stdout: "1/1\n" },
      { stdin: "-1 2\n", stdout: "1/2\n" },
      { stdin: "2 4\n", stdout: "7/1\n" },
      { stdin: "-2 3\n", stdout: "-1/3\n" },
    ],
  },
  "ext-math-newton-square-root": {
    code: `from fractions import Fraction

def main():
    s, x0, k = map(int, input().split())
    x = Fraction(x0)
    for _ in range(k):
        x = (x + s / x) / 2
        print(f"{x.numerator}/{x.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "9 3 2\n", stdout: "3/1\n3/1\n" },
      { stdin: "4 1 2\n", stdout: "5/2\n41/20\n" },
      { stdin: "10 3 1\n", stdout: "19/6\n" },
      { stdin: "1000000 1 1\n", stdout: "1000001/2\n" },
    ],
  },
  "ext-math-u-sub-power": {
    code: `from fractions import Fraction

def main():
    a, c, p, left, right = map(int, input().split())
    u_left = a * left * left + c
    u_right = a * right * right + c
    area = Fraction(u_right ** (p + 1) - u_left ** (p + 1), p + 1)
    print(f"{area.numerator}/{area.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 0 3 -2 2\n", stdout: "0/1\n" },
      { stdin: "2 -3 1 1 2\n", stdout: "12/1\n" },
      { stdin: "-1 5 0 0 3\n", stdout: "-9/1\n" },
      { stdin: "1 2 2 1 2\n", stdout: "63/1\n" },
    ],
  },
  "ext-math-alternating-bound": {
    code: `from fractions import Fraction

def main():
    p, m = map(int, input().split())
    n = 1
    while (n + 1) ** p <= m:
        n += 1
    total = sum(Fraction((-1) ** (k - 1), k ** p) for k in range(1, n + 1))
    print(f"{n} {total.numerator}/{total.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 4\n", stdout: "4 7/12\n" },
      { stdin: "3 8\n", stdout: "2 7/8\n" },
      { stdin: "3 7\n", stdout: "1 1/1\n" },
      { stdin: "2 25\n", stdout: "5 3019/3600\n" },
    ],
  },
};
