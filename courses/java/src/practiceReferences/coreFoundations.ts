import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const coreFoundationsPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-java-telemetry-gap": {
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int first = in.nextInt();
        int second = in.nextInt();
        long difference = (long) first - (long) second;
        System.out.println(Math.abs(difference));
    }
}
`,
    cases: [
      { stdin: "-2147483648 2147483647\n", stdout: "4294967295\n" },
      { stdin: "66 66\n", stdout: "0\n" },
      { stdin: "15 -12\n", stdout: "27\n" },
    ],
  },
  "ext-java-rover-heading": {
    code: `import java.util.Scanner;

public class Main {
    private enum Heading {
        NORTH, EAST, SOUTH, WEST
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Heading[] clockwise = Heading.values();
        Heading heading = Heading.NORTH;
        for (int i = 0; i < n; i++) {
            int quarterTurns = switch (in.next()) {
                case "R" -> 1;
                case "U" -> 2;
                case "L" -> 3;
                default -> throw new IllegalArgumentException("unknown command");
            };
            heading = clockwise[(heading.ordinal() + quarterTurns) % clockwise.length];
        }
        System.out.println(heading);
    }
}
`,
    cases: [
      { stdin: "0\n", stdout: "NORTH\n" },
      { stdin: "4\nL L L L\n", stdout: "NORTH\n" },
      { stdin: "1\nL\n", stdout: "WEST\n" },
      { stdin: "3\nU R U\n", stdout: "EAST\n" },
    ],
  },
  "ext-java-active-tickets": {
    code: `import java.util.ArrayList;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int count = in.nextInt();
        ArrayList<Integer> tickets = new ArrayList<>();
        for (int i = 0; i < count; i++) {
            int command = in.nextInt();
            if (command > 0) {
                tickets.add(command);
            } else {
                tickets.remove(Integer.valueOf(-command));
            }
        }
        StringJoiner line = new StringJoiner(" ");
        for (int ticket : tickets) {
            line.add(Integer.toString(ticket));
        }
        System.out.println(tickets.isEmpty() ? "empty" : line.toString());
    }
}
`,
    cases: [
      { stdin: "3\n-1 1 -1\n", stdout: "empty\n" },
      { stdin: "5\n10 10 3 -10 4\n", stdout: "10 3 4\n" },
    ],
  },
  "ext-java-trail-elevation": {
    code: `import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int q = in.nextInt();
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + in.nextInt();
        }
        StringJoiner totals = new StringJoiner(" ");
        for (int i = 0; i < q; i++) {
            int left = in.nextInt();
            int right = in.nextInt();
            totals.add(Long.toString(prefix[right + 1] - prefix[left]));
        }
        System.out.println(totals);
    }
}
`,
    cases: [
      { stdin: "3 1\n1000000000 1000000000 1000000000\n0 2\n", stdout: "3000000000\n" },
      { stdin: "3 2\n-1000000000 -1000000000 -1000000000\n0 2\n1 1\n", stdout: "-3000000000 -1000000000\n" },
      { stdin: "1 2\n-5\n0 0\n0 0\n", stdout: "-5 -5\n" },
      { stdin: "4 2\n1 -1 1 -1\n0 3\n1 2\n", stdout: "0 0\n" },
    ],
  },
  "ext-java-exhibit-votes": {
    code: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Map<String, Integer> counts = new HashMap<>();
        for (int i = 0; i < n; i++) {
            counts.merge(in.next(), 1, Integer::sum);
        }
        String winner = "";
        int best = 0;
        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            String name = entry.getKey();
            int votes = entry.getValue();
            if (votes > best || (votes == best && name.compareTo(winner) < 0)) {
                winner = name;
                best = votes;
            }
        }
        System.out.println(winner + " " + best);
    }
}
`,
    cases: [
      { stdin: "1\nowl\n", stdout: "owl 1\n" },
      { stdin: "5\nab aa bc aa bc\n", stdout: "aa 2\n" },
    ],
  },
  "ext-java-anagram-shelves": {
    code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Map<String, List<String>> shelves = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String word = in.next();
            char[] letters = word.toCharArray();
            Arrays.sort(letters);
            shelves.computeIfAbsent(new String(letters), key -> new ArrayList<>()).add(word);
        }
        int largest = 0;
        for (List<String> shelf : shelves.values()) {
            largest = Math.max(largest, shelf.size());
        }
        System.out.println(shelves.size() + " " + largest);
    }
}
`,
    cases: [
      { stdin: "3\naa aa aa\n", stdout: "1 3\n" },
      { stdin: "1\nx\n", stdout: "1 1\n" },
      { stdin: "3\nab abb ba\n", stdout: "2 2\n" },
      { stdin: "2\nab abc\n", stdout: "2 1\n" },
    ],
  },
  "ext-java-budget-window": {
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long budget = in.nextLong();
        int[] charges = new int[n];
        long total = 0;
        int left = 0;
        int best = 0;
        for (int right = 0; right < n; right++) {
            charges[right] = in.nextInt();
            total += charges[right];
            while (total > budget) {
                total -= charges[left++];
            }
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}
`,
    cases: [
      { stdin: "3 0\n0 0 1\n", stdout: "2\n" },
      { stdin: "3 2\n3 4 5\n", stdout: "0\n" },
      { stdin: "4 6\n2 2 2 1\n", stdout: "3\n" },
    ],
  },
  "ext-java-ferry-pairs": {
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long limit = in.nextLong();
        int[] weights = new int[n];
        for (int i = 0; i < n; i++) {
            weights[i] = in.nextInt();
        }
        int left = 0;
        int right = n - 1;
        int trips = 0;
        while (left <= right) {
            if ((long) weights[left] + weights[right] <= limit) {
                left++;
            }
            right--;
            trips++;
        }
        System.out.println(trips);
    }
}
`,
    cases: [
      { stdin: "1 10\n10\n", stdout: "1\n" },
      { stdin: "4 1000000000\n1000000000 1000000000 1000000000 1000000000\n", stdout: "4\n" },
      { stdin: "3 4\n1 1 1\n", stdout: "2\n" },
      { stdin: "4 10\n5 5 5 5\n", stdout: "2\n" },
    ],
  },
  "ext-java-mirror-serial": {
    code: `import java.util.Scanner;

public class Main {
    private static boolean mirrors(String value, int left, int right) {
        if (left >= right) {
            return true;
        }
        return value.charAt(left) == value.charAt(right)
                && mirrors(value, left + 1, right - 1);
    }

    public static void main(String[] args) {
        String serial = new Scanner(System.in).next();
        System.out.println(mirrors(serial, 0, serial.length() - 1) ? "YES" : "NO");
    }
}
`,
    cases: [
      { stdin: "Aa\n", stdout: "NO\n" },
      { stdin: "X\n", stdout: "YES\n" },
      { stdin: "abcca\n", stdout: "NO\n" },
    ],
  },
  "ext-java-stepping-stones": {
    code: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    private static long ways(int stone, boolean[] cracked, long[] memo) {
        int goal = cracked.length - 1;
        if (stone == goal) {
            return 1;
        }
        if (stone > goal || cracked[stone]) {
            return 0;
        }
        if (memo[stone] != -1) {
            return memo[stone];
        }
        long total = 0;
        for (int hop = 1; hop <= 3; hop++) {
            total += ways(stone + hop, cracked, memo);
        }
        memo[stone] = total;
        return total;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int k = in.nextInt();
        boolean[] cracked = new boolean[n + 1];
        for (int i = 0; i < k; i++) {
            cracked[in.nextInt()] = true;
        }
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1);
        System.out.println(ways(0, cracked, memo));
    }
}
`,
    cases: [
      { stdin: "1 0\n", stdout: "1\n" },
      { stdin: "4 3\n1 2 3\n", stdout: "0\n" },
      { stdin: "3 2\n1 2\n", stdout: "1\n" },
      { stdin: "60 0\n", stdout: "4680045560037375\n" },
    ],
  },
  "ext-java-odometer-snapshot": {
    code: `import java.util.Scanner;

public class Main {
    private static final class Odometer {
        private long reading;

        Odometer(long reading) {
            this.reading = reading;
        }

        void add(long increment) {
            reading += increment;
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Odometer original = new Odometer(in.nextLong());
        Odometer alias = original;
        alias.add(in.nextLong());
        Odometer snapshot = new Odometer(original.reading);
        original.add(in.nextLong());
        System.out.println(original.reading + " " + snapshot.reading);
    }
}
`,
    cases: [
      { stdin: "0 0 0\n", stdout: "0 0\n" },
      { stdin: "1000000000 1000000000 1000000000\n", stdout: "3000000000 2000000000\n" },
    ],
  },
  "ext-java-prefix-counter": {
    code: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    private static final class Node {
        private final Map<Character, Node> children = new HashMap<>();
        private int passing;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int q = in.nextInt();
        Node root = new Node();
        for (int i = 0; i < n; i++) {
            Node node = root;
            for (char letter : in.next().toCharArray()) {
                node = node.children.computeIfAbsent(letter, key -> new Node());
                node.passing++;
            }
        }
        StringJoiner counts = new StringJoiner(" ");
        for (int i = 0; i < q; i++) {
            Node node = root;
            for (char letter : in.next().toCharArray()) {
                node = node.children.get(letter);
                if (node == null) {
                    break;
                }
            }
            counts.add(Integer.toString(node == null ? 0 : node.passing));
        }
        System.out.println(counts);
    }
}
`,
    cases: [
      { stdin: "2 2\na a\na aa\n", stdout: "2 0\n" },
      { stdin: "1 1\nabc\nabcd\n", stdout: "0\n" },
      { stdin: "3 2\nab ab abc\nab abc\n", stdout: "3 1\n" },
    ],
  },
};
