import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart1PracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-java-window-distinct": {
    code: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int k = in.nextInt();
        String[] tags = new String[n];
        for (int i = 0; i < n; i++) {
            tags[i] = in.next();
        }
        Map<String, Integer> counts = new HashMap<>();
        StringJoiner out = new StringJoiner(" ");
        for (int i = 0; i < n; i++) {
            counts.merge(tags[i], 1, Integer::sum);
            if (i >= k) {
                counts.merge(tags[i - k], -1, (oldVal, delta) -> oldVal + delta == 0 ? null : oldVal + delta);
            }
            if (i >= k - 1) {
                out.add(Integer.toString(counts.size()));
            }
        }
        System.out.println(out);
    }
}
`,
    cases: [
      { stdin: "1 1\nsolo\n", stdout: "1\n" },
      { stdin: "4 4\na a a a\n", stdout: "1\n" },
      { stdin: "5 2\na b a c c\n", stdout: "2 2 2 1\n" },
      { stdin: "5 1\nx y x z z\n", stdout: "1 1 1 1 1\n" },
    ],
  },
  "ext-java-shuttle-departures": {
    code: `import java.util.NavigableSet;
import java.util.Scanner;
import java.util.StringJoiner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int q = in.nextInt();
        NavigableSet<Integer> shuttles = new TreeSet<>();
        StringJoiner answers = new StringJoiner(" ");
        for (int i = 0; i < q; i++) {
            String op = in.next();
            int minute = in.nextInt();
            if ("+".equals(op)) {
                shuttles.add(minute);
            } else if ("-".equals(op)) {
                shuttles.remove(minute);
            } else {
                Integer next = shuttles.ceiling(minute);
                answers.add(Integer.toString(next == null ? -1 : next));
            }
        }
        System.out.println(answers);
    }
}
`,
    cases: [
      { stdin: "3\n? 0\n+ 0\n? 0\n", stdout: "-1 0\n" },
      { stdin: "6\n+ 10\n+ 10\n- 10\n? 10\n+ 50\n? 10\n", stdout: "-1 50\n" },
      { stdin: "5\n+ 1000000000\n? 999999999\n? 1000000000\n- 999999999\n? 1000000000\n", stdout: "1000000000 1000000000 1000000000\n" },
      { stdin: "6\n+ 30\n+ 10\n+ 20\n? 11\n- 20\n? 11\n", stdout: "20 30\n" },
    ],
  },
  "ext-java-dock-schedule": {
    code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[][] spans = new int[n][2];
        for (int i = 0; i < n; i++) {
            spans[i][0] = in.nextInt();
            spans[i][1] = in.nextInt();
        }
        Arrays.sort(
            spans,
            Comparator.comparingInt((int[] s) -> s[0])
                .thenComparingInt(s -> s[1])
        );
        List<int[]> merged = new ArrayList<>();
        for (int[] span : spans) {
            if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < span[0]) {
                merged.add(new int[]{span[0], span[1]});
            } else {
                int[] last = merged.get(merged.size() - 1);
                last[1] = Math.max(last[1], span[1]);
            }
        }
        StringJoiner out = new StringJoiner(" ");
        for (int[] span : merged) {
            out.add(span[0] + ":" + span[1]);
        }
        System.out.println(out);
    }
}
`,
    cases: [
      { stdin: "3\n2000000000 2147483647\n-2147483648 -2000000000\n2000000005 2000000010\n", stdout: "-2147483648:-2000000000 2000000000:2147483647\n" },
      { stdin: "3\n1 5\n5 9\n9 9\n", stdout: "1:9\n" },
      { stdin: "1\n-7 -7\n", stdout: "-7:-7\n" },
      { stdin: "4\n10 20\n12 14\n1 3\n2 25\n", stdout: "1:25\n" },
    ],
  },
  "ext-java-sensor-overlap": {
    code: `import java.util.BitSet;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int a = in.nextInt();
        int b = in.nextInt();
        BitSet first = new BitSet();
        for (int i = 0; i < a; i++) {
            first.set(in.nextInt());
        }
        BitSet second = new BitSet();
        for (int i = 0; i < b; i++) {
            second.set(in.nextInt());
        }
        first.and(second);
        int count = first.cardinality();
        if (count == 0) {
            System.out.println(0);
        } else {
            int low = first.nextSetBit(0);
            int high = first.previousSetBit(first.length() - 1);
            System.out.println(count + " " + low + ":" + high);
        }
    }
}
`,
    cases: [
      { stdin: "2 2\n1 2\n3 4\n", stdout: "0\n" },
      { stdin: "0 2\n0 10\n", stdout: "0\n" },
      { stdin: "3 3\n4095 0 4095\n0 100 4095\n", stdout: "2 0:4095\n" },
      { stdin: "2 2\n64 64\n64 128\n", stdout: "1 64:64\n" },
    ],
  },
  "ext-java-gauge-gap-fill": {
    code: `import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Integer latest = null;
        StringJoiner filled = new StringJoiner(" ");
        for (int i = 0; i < n; i++) {
            String token = in.next();
            if (!token.equals("-")) {
                latest = Integer.valueOf(token);
            }
            filled.add(latest == null ? "-" : latest.toString());
        }
        System.out.println(filled);
    }
}
`,
    cases: [
      { stdin: "3\n- - -\n", stdout: "- - -\n" },
      { stdin: "3\n- 0 -\n", stdout: "- 0 0\n" },
      { stdin: "4\n2147483647 - -2147483648 -\n", stdout: "2147483647 2147483647 -2147483648 -2147483648\n" },
      { stdin: "1\n-5\n", stdout: "-5\n" },
      { stdin: "4\n- +4 - -0\n", stdout: "- 4 4 0\n" },
      { stdin: "3\n007 - -0012\n", stdout: "7 7 -12\n" },
    ],
  },
  "ext-java-frost-spread": {
    code: `import java.util.Scanner;

public class Main {
    private static final int[][] MOVES = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int rows = in.nextInt();
        int cols = in.nextInt();
        int hours = in.nextInt();
        int[][] grid = new int[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                grid[r][c] = in.nextInt();
            }
        }
        int[][] next = new int[rows][cols];
        for (int hour = 0; hour < hours; hour++) {
            for (int r = 0; r < rows; r++) {
                for (int c = 0; c < cols; c++) {
                    int coldest = grid[r][c];
                    for (int[] move : MOVES) {
                        int nr = r + move[0];
                        int nc = c + move[1];
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                            coldest = Math.min(coldest, grid[nr][nc]);
                        }
                    }
                    next[r][c] = coldest;
                }
            }
            int[][] swap = grid;
            grid = next;
            next = swap;
        }
        int frozen = 0;
        for (int[] row : grid) {
            for (int temperature : row) {
                if (temperature <= 0) {
                    frozen++;
                }
            }
        }
        System.out.println(frozen);
    }
}
`,
    cases: [
      { stdin: "1 1 5\n7\n", stdout: "0\n" },
      { stdin: "1 1 0\n0\n", stdout: "1\n" },
      { stdin: "3 3 1\n5 5 5\n5 -1 5\n5 5 5\n", stdout: "5\n" },
      { stdin: "2 3 100\n9 9 9\n9 9 -50\n", stdout: "6\n" },
    ],
  },
  "ext-java-garage-tariff": {
    code: `import java.util.Scanner;

public class Main {
    private static final int FREE_MINUTES = 15;
    private static final int MAX_CHARGED_HOURS = 8;

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int total = 0;
        int free = 0;
        for (int i = 0; i < n; i++) {
            String vehicle = in.next();
            int minutes = in.nextInt();
            if (minutes <= FREE_MINUTES) {
                free++;
                continue;
            }
            int rate = switch (vehicle) {
                case "B" -> 1;
                case "C" -> 3;
                case "V" -> 5;
                default -> throw new IllegalArgumentException("unknown vehicle " + vehicle);
            };
            int startedHours = (minutes + 59) / 60;
            total += Math.min(startedHours, MAX_CHARGED_HOURS) * rate;
        }
        System.out.println(total + " " + free);
    }
}
`,
    cases: [
      { stdin: "1\nB 15\n", stdout: "0 1\n" },
      { stdin: "3\nV 1440\nC 480\nC 481\n", stdout: "88 0\n" },
      { stdin: "4\nB 16\nB 60\nB 61\nC 1\n", stdout: "4 1\n" },
      { stdin: "2\nV 120\nV 121\n", stdout: "25 0\n" },
    ],
  },
  "ext-java-price-rule-chain": {
    code: `import java.util.Scanner;
import java.util.StringJoiner;
import java.util.function.LongUnaryOperator;

public class Main {
    private static LongUnaryOperator rule(String name, long amount) {
        return switch (name) {
            case "fee" -> price -> price + amount;
            case "off" -> price -> Math.max(0, price - amount);
            case "pct" -> price -> price * (100 - amount) / 100;
            case "cap" -> price -> Math.min(price, amount);
            default -> throw new IllegalArgumentException("unknown rule " + name);
        };
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int r = in.nextInt();
        LongUnaryOperator chain = LongUnaryOperator.identity();
        for (int i = 0; i < r; i++) {
            String name = in.next();
            long amount = in.nextLong();
            chain = chain.andThen(rule(name, amount));
        }
        int q = in.nextInt();
        StringJoiner prices = new StringJoiner(" ");
        for (int i = 0; i < q; i++) {
            prices.add(Long.toString(chain.applyAsLong(in.nextLong())));
        }
        System.out.println(prices);
    }
}
`,
    cases: [
      { stdin: "0\n3\n0 7 1000000000\n", stdout: "0 7 1000000000\n" },
      { stdin: "2\nfee 1000000000\nfee 1000000000\n1\n1000000000\n", stdout: "3000000000\n" },
      { stdin: "2\npct 50\nfee 9\n1\n7\n", stdout: "12\n" },
      { stdin: "3\npct 100\nfee 3\npct 0\n2\n999 5\n", stdout: "3 3\n" },
      { stdin: "2\ncap 10\noff 4\n3\n3 10 25\n", stdout: "0 6 6\n" },
    ],
  },
};
