import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart2PracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-java-archive-drawers": {
    code: `import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    private static final class Folder {
        private final int number;
        private Folder left;
        private Folder right;

        Folder(int number) {
            this.number = number;
        }
    }

    private static Folder file(Folder node, int number) {
        if (node == null) {
            return new Folder(number);
        }
        if (number < node.number) {
            node.left = file(node.left, number);
        } else {
            node.right = file(node.right, number);
        }
        return node;
    }

    private static int comparisons(Folder root, int number) {
        int count = 0;
        for (Folder node = root; node != null; node = number < node.number ? node.left : node.right) {
            count++;
            if (number == node.number) {
                break;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int q = in.nextInt();
        Folder root = null;
        for (int i = 0; i < n; i++) {
            root = file(root, in.nextInt());
        }
        StringJoiner counts = new StringJoiner(" ");
        for (int i = 0; i < q; i++) {
            counts.add(Integer.toString(comparisons(root, in.nextInt())));
        }
        System.out.println(counts);
    }
}
`,
    cases: [
      { stdin: "1 2\n7\n7 8\n", stdout: "1 1\n" },
      { stdin: "5 3\n1 2 3 4 5\n5 0 6\n", stdout: "5 1 5\n" },
      { stdin: "3 2\n-2147483648 2147483647 0\n0 -1\n", stdout: "3 3\n" },
      { stdin: "4 4\n10 5 15 12\n12 15 5 11\n", stdout: "3 2 2 3\n" },
    ],
  },
  "ext-java-rail-yard": {
    code: `import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    private static final class Car {
        private final int id;
        private final int weight;
        private Car next;

        Car(int id, int weight) {
            this.id = id;
            this.weight = weight;
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int limit = in.nextInt();
        Car dummy = new Car(0, 0);
        Car tail = dummy;
        for (int i = 0; i < n; i++) {
            tail.next = new Car(in.nextInt(), in.nextInt());
            tail = tail.next;
        }
        Car before = dummy;
        while (before.next != null) {
            if (before.next.weight > limit) {
                before.next = before.next.next;
            } else {
                before = before.next;
            }
        }
        Car previous = null;
        Car current = dummy.next;
        while (current != null) {
            Car next = current.next;
            current.next = previous;
            previous = current;
            current = next;
        }
        StringJoiner order = new StringJoiner(" ");
        for (Car car = previous; car != null; car = car.next) {
            order.add(Integer.toString(car.id));
        }
        System.out.println(previous == null ? "empty" : order.toString());
    }
}
`,
    cases: [
      { stdin: "1 5\n7 6\n", stdout: "empty\n" },
      { stdin: "3 100\n1 100\n2 100\n3 100\n", stdout: "3 2 1\n" },
      { stdin: "4 10\n9 50\n8 1\n7 50\n6 2\n", stdout: "6 8\n" },
      { stdin: "2 2147483647\n2147483647 2147483647\n1 1\n", stdout: "1 2147483647\n" },
    ],
  },
  "ext-java-whiteboard-undo": {
    code: `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Iterator;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Deque<Integer> visible = new ArrayDeque<>();
        Deque<Integer> undone = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            switch (in.next()) {
                case "draw" -> {
                    visible.push(in.nextInt());
                    undone.clear();
                }
                case "undo" -> {
                    if (!visible.isEmpty()) {
                        undone.push(visible.pop());
                    }
                }
                case "redo" -> {
                    if (!undone.isEmpty()) {
                        visible.push(undone.pop());
                    }
                }
                default -> throw new IllegalArgumentException("unknown action");
            }
        }
        StringJoiner strokes = new StringJoiner(" ");
        Iterator<Integer> oldestFirst = visible.descendingIterator();
        while (oldestFirst.hasNext()) {
            strokes.add(oldestFirst.next().toString());
        }
        System.out.println(visible.isEmpty() ? "empty" : strokes.toString());
    }
}
`,
    cases: [
      { stdin: "2\nundo\nredo\n", stdout: "empty\n" },
      { stdin: "4\ndraw 1\ndraw 2\nundo\nundo\n", stdout: "empty\n" },
      { stdin: "6\ndraw 1\ndraw 2\ndraw 3\nundo\nundo\nredo\n", stdout: "1 2\n" },
      { stdin: "5\ndraw 5\nundo\ndraw 6\nredo\nredo\n", stdout: "6\n" },
    ],
  },
  "ext-java-carry-on-bins": {
    code: `import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long capacity = in.nextLong();
        PriorityQueue<Integer> bins = new PriorityQueue<>(Comparator.reverseOrder());
        long total = 0;
        int checked = 0;
        for (int i = 0; i < n; i++) {
            int bag = in.nextInt();
            bins.add(bag);
            total += bag;
            while (total > capacity) {
                total -= bins.poll();
                checked++;
            }
        }
        System.out.println(checked + " " + total);
    }
}
`,
    cases: [
      { stdin: "1 5\n6\n", stdout: "1 0\n" },
      { stdin: "2 2147483647\n2147483647 2147483647\n", stdout: "1 2147483647\n" },
      { stdin: "4 10\n3 3 3 3\n", stdout: "1 9\n" },
      { stdin: "5 7\n7 7 7 1 1\n", stdout: "3 2\n" },
    ],
  },
  "ext-java-build-critical-path": {
    code: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    private static final int NEW = 0;
    private static final int ACTIVE = 1;
    private static final int DONE = 2;

    private static boolean finish(
            int module, List<List<Integer>> next, long[] minutes, int[] state, long[] chain) {
        state[module] = ACTIVE;
        long longestAfter = 0;
        for (int after : next.get(module)) {
            if (state[after] == ACTIVE) {
                return false;
            }
            if (state[after] == NEW && !finish(after, next, minutes, state, chain)) {
                return false;
            }
            longestAfter = Math.max(longestAfter, chain[after]);
        }
        chain[module] = minutes[module] + longestAfter;
        state[module] = DONE;
        return true;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int m = in.nextInt();
        long[] minutes = new long[n];
        List<List<Integer>> next = new ArrayList<>();
        for (int module = 0; module < n; module++) {
            minutes[module] = in.nextLong();
            next.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int before = in.nextInt();
            next.get(before).add(in.nextInt());
        }
        int[] state = new int[n];
        long[] chain = new long[n];
        long release = 0;
        for (int module = 0; module < n; module++) {
            if (state[module] == NEW && !finish(module, next, minutes, state, chain)) {
                System.out.println("CYCLE");
                return;
            }
            release = Math.max(release, chain[module]);
        }
        System.out.println(release);
    }
}
`,
    cases: [
      { stdin: "1 0\n1000000000\n", stdout: "1000000000\n" },
      { stdin: "3 3\n1 1 1\n0 1\n1 2\n2 0\n", stdout: "CYCLE\n" },
      { stdin: "2 1\n5 5\n1 1\n", stdout: "CYCLE\n" },
      { stdin: "4 3\n1000000000 1000000000 1000000000 1000000000\n0 1\n1 2\n2 3\n", stdout: "4000000000\n" },
      { stdin: "4 4\n2 3 4 5\n0 1\n0 1\n2 3\n1 3\n", stdout: "10\n" },
      { stdin: "3 0\n7 2 9\n", stdout: "9\n" },
    ],
  },
  "ext-java-snowed-in-courier": {
    code: `import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    private static final int[][] MOVES = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int rows = in.nextInt();
        int cols = in.nextInt();
        char[][] city = new char[rows][];
        int start = 0;
        int goal = 0;
        for (int r = 0; r < rows; r++) {
            city[r] = in.next().toCharArray();
            for (int c = 0; c < cols; c++) {
                if (city[r][c] == 'S') {
                    start = r * cols + c;
                } else if (city[r][c] == 'T') {
                    goal = r * cols + c;
                }
            }
        }
        int[] loads = new int[rows * cols];
        Arrays.fill(loads, Integer.MAX_VALUE);
        loads[start] = 0;
        Deque<Integer> deque = new ArrayDeque<>();
        deque.addFirst(start);
        while (!deque.isEmpty()) {
            int cell = deque.pollFirst();
            int r = cell / cols;
            int c = cell % cols;
            for (int[] move : MOVES) {
                int nr = r + move[0];
                int nc = c + move[1];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || city[nr][nc] == 'X') {
                    continue;
                }
                int cost = city[nr][nc] == '#' ? 1 : 0;
                int next = nr * cols + nc;
                if (loads[cell] + cost < loads[next]) {
                    loads[next] = loads[cell] + cost;
                    if (cost == 0) {
                        deque.addFirst(next);
                    } else {
                        deque.addLast(next);
                    }
                }
            }
        }
        System.out.println(loads[goal] == Integer.MAX_VALUE ? -1 : loads[goal]);
    }
}
`,
    cases: [
      { stdin: "1 2\nST\n", stdout: "0\n" },
      { stdin: "1 3\nSXT\n", stdout: "-1\n" },
      { stdin: "3 3\nS#.\n###\n.#T\n", stdout: "2\n" },
      { stdin: "2 4\nS###\nXXXT\n", stdout: "3\n" },
      { stdin: `40 40\nS${'#'.repeat(39)}\n${`${'#'.repeat(40)}\n`.repeat(38)}${'#'.repeat(39)}T\n`, stdout: "77\n" },
    ],
  },
  "ext-java-greenhouse-modes": {
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long fee = in.nextLong();
        long vent = 0;
        long heat = 0;
        long mist = 0;
        for (int hour = 0; hour < n; hour++) {
            long cheapest = Math.min(vent, Math.min(heat, mist));
            long nextVent = in.nextLong() + Math.min(vent, cheapest + fee);
            long nextHeat = in.nextLong() + Math.min(heat, cheapest + fee);
            long nextMist = in.nextLong() + Math.min(mist, cheapest + fee);
            vent = nextVent;
            heat = nextHeat;
            mist = nextMist;
        }
        System.out.println(Math.min(vent, Math.min(heat, mist)));
    }
}
`,
    cases: [
      { stdin: "1 100\n5 0 7\n", stdout: "0\n" },
      { stdin: "3 0\n1 9 9\n9 1 9\n9 9 1\n", stdout: "3\n" },
      { stdin: "3 1000000\n1 2 3\n3 1 2\n2 3 1\n", stdout: "6\n" },
      { stdin: "3 1000000000\n1000000000 1000000000 1000000000\n1000000000 1000000000 1000000000\n1000000000 1000000000 1000000000\n", stdout: "3000000000\n" },
    ],
  },
  "ext-java-drone-zones": {
    code: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long[][] drain = new long[n][n];
        for (int drone = 0; drone < n; drone++) {
            for (int zone = 0; zone < n; zone++) {
                drain[drone][zone] = in.nextLong();
            }
        }
        int full = (1 << n) - 1;
        long[] best = new long[full + 1];
        Arrays.fill(best, Long.MAX_VALUE);
        best[0] = 0;
        for (int used = 0; used < full; used++) {
            int drone = Integer.bitCount(used);
            for (int zone = 0; zone < n; zone++) {
                int bit = 1 << zone;
                if ((used & bit) == 0) {
                    best[used | bit] = Math.min(best[used | bit], best[used] + drain[drone][zone]);
                }
            }
        }
        System.out.println(best[full]);
    }
}
`,
    cases: [
      { stdin: "1\n7\n", stdout: "7\n" },
      { stdin: "2\n5 1\n1 5\n", stdout: "2\n" },
      { stdin: "3\n1000000000 1000000000 1000000000\n1000000000 1000000000 1000000000\n1000000000 1000000000 1000000000\n", stdout: "3000000000\n" },
      {
        stdin: `16\n${Array.from({ length: 16 }, (_, drone) =>
          Array.from({ length: 16 }, (_, zone) => (drone + 1) * (zone + 1)).join(' '),
        ).join('\n')}\n`,
        stdout: "816\n",
      },
    ],
  },
};
