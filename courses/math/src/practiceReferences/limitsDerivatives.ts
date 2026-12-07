import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const limitsDerivativesPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-math-fill-the-hole": {
    code: `def main():
    a, x = map(int, input().split())
    if x == a:
        print("hole", 2 * a)
    else:
        print(x + a)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 2\n", stdout: "5\n" },
      { stdin: "-4 -4\n", stdout: "hole -8\n" },
      { stdin: "-4 4\n", stdout: "0\n" },
    ],
  },
  "ext-math-join-the-ramp": {
    code: `def main():
    a, m, b, c, h = map(int, input().split())
    left, right = m * a + b, a * a + c
    if left != right:
        print("jump", left, right)
    elif left != h:
        print("hole", left)
    else:
        print("continuous")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 3 1 3 7\n", stdout: "continuous\n" },
      { stdin: "2 3 1 2 7\n", stdout: "jump 7 6\n" },
      { stdin: "-1 2 5 2 3\n", stdout: "continuous\n" },
    ],
  },
  "ext-math-ratio-at-infinity": {
    code: `from fractions import Fraction

def main():
    top = list(map(int, input().split()))
    bottom = list(map(int, input().split()))
    if len(top) < len(bottom):
        print(0)
    elif len(top) > len(bottom):
        print("inf" if top[0] * bottom[0] > 0 else "-inf")
    else:
        limit = Fraction(top[0], bottom[0])
        print(f"{limit.numerator}/{limit.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 0 0 0\n-2 5\n", stdout: "-inf\n" },
      { stdin: "7\n3 1\n", stdout: "0\n" },
      { stdin: "-5 3\n10 0\n", stdout: "-1/2\n" },
      { stdin: "4 0 1\n2 9 -9\n", stdout: "2/1\n" },
      { stdin: "-3 0 0\n-1 2\n", stdout: "inf\n" },
    ],
  },
  "ext-math-tangent-offset": {
    code: `def main():
    a, b, c, x = map(int, input().split())
    height = a * x * x + b * x + c
    slope = 2 * a * x + b
    print(slope, height - slope * x)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "-1 0 4 0\n", stdout: "0 4\n" },
      { stdin: "0 3 -5 7\n", stdout: "3 -5\n" },
      { stdin: "1 0 0 -2\n", stdout: "-4 -4\n" },
    ],
  },
  "ext-math-product-rule-reading": {
    code: `def main():
    a, b, c, d, x = map(int, input().split())
    first, second = a * x + b, c * x + d
    print(a * second + first * c)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "0 7 3 0 9\n", stdout: "21\n" },
      { stdin: "5 -2 0 0 0\n", stdout: "0\n" },
      { stdin: "1 0 1 0 -2\n", stdout: "-4\n" },
    ],
  },
  "ext-math-garden-fence": {
    code: `def main():
    half = int(input()) // 2
    width = half // 2
    length = half - width
    print(width, length, width * length)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "4\n", stdout: "1 1 1\n" },
      { stdin: "21\n", stdout: "5 5 25\n" },
      { stdin: "1000000000\n", stdout: "250000000 250000000 62500000000000000\n" },
    ],
  },
  "ext-math-squeeze-corridor": {
    code: `def main():
    a1, b1, c1 = map(int, input().split())
    a2, b2, c2 = map(int, input().split())
    x0 = int(input())
    low = a1 * x0 * x0 + b1 * x0 + c1
    high = a2 * x0 * x0 + b2 * x0 + c2
    if low == high:
        print("squeezed", low)
    else:
        print("gap", low, high)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "-1 0 0\n1 0 0\n0\n", stdout: "squeezed 0\n" },
      { stdin: "0 0 -1\n0 0 1\n0\n", stdout: "gap -1 1\n" },
      { stdin: "2 3 -5\n3 5 -4\n-1\n", stdout: "squeezed -6\n" },
      { stdin: "-2 0 10\n2 0 14\n3\n", stdout: "gap -8 32\n" },
    ],
  },
  "ext-math-sliding-ladder": {
    code: `from fractions import Fraction

def main():
    x, y, vx = map(int, input().split())
    dy_dt = Fraction(-x * vx, y)
    print(f"{dy_dt.numerator}/{dy_dt.denominator}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "6 8 4\n", stdout: "-3/1\n" },
      { stdin: "8 6 3\n", stdout: "-4/1\n" },
      { stdin: "5 12 6\n", stdout: "-5/2\n" },
      { stdin: "24 7 14\n", stdout: "-48/1\n" },
    ],
  },
};
