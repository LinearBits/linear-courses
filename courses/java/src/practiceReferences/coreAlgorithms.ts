import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const coreAlgorithmsPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-java-dispatch-desk": {
    code: `import java.util.ArrayDeque;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        ArrayDeque<Integer> waiting = new ArrayDeque<>();
        StringJoiner served = new StringJoiner(" ");
        for (int i = 0; i < n; i++) {
            int command = in.nextInt();
            if (command > 0) {
                waiting.addLast(command);
            } else {
                Integer request = waiting.pollFirst();
                if (request != null) {
                    served.add(request.toString());
                }
            }
        }
        System.out.println(served.length() == 0 ? "empty" : served.toString());
    }
}
`,
    cases: [
      { stdin: "3\n0 3 4\n", stdout: "empty\n" },
      { stdin: "5\n9 0 8 1 0\n", stdout: "9 8\n" },
    ],
  },
  "ext-java-coldest-window": {
    code: `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int k = in.nextInt();
        int[] temps = new int[n];
        Deque<Integer> deque = new ArrayDeque<>();
        StringJoiner lows = new StringJoiner(" ");
        for (int right = 0; right < n; right++) {
            temps[right] = in.nextInt();
            if (!deque.isEmpty() && deque.peekFirst() <= right - k) {
                deque.removeFirst();
            }
            while (!deque.isEmpty() && temps[deque.peekLast()] >= temps[right]) {
                deque.removeLast();
            }
            deque.addLast(right);
            if (right >= k - 1) {
                lows.add(Integer.toString(temps[deque.peekFirst()]));
            }
        }
        System.out.println(lows);
    }
}
`,
    cases: [
      { stdin: "3 1\n5 -1 7\n", stdout: "5 -1 7\n" },
      { stdin: "4 4\n3 3 3 3\n", stdout: "3\n" },
      { stdin: "5 3\n1 2 3 4 5\n", stdout: "1 2 3\n" },
      { stdin: "5 2\n-2147483648 2147483647 0 0 -1\n", stdout: "-2147483648 0 0 -1\n" },
    ],
  },
  "ext-java-rank-stations": {
    code: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    private static final class Station {
        private final String id;
        private final int score;

        Station(String id, int score) {
            this.id = id;
            this.score = score;
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int count = in.nextInt();
        List<Station> stations = new ArrayList<>();
        for (int i = 0; i < count; i++) {
            stations.add(new Station(in.next(), in.nextInt()));
        }
        stations.sort(Comparator.comparingInt((Station station) -> station.score)
                .reversed()
                .thenComparing(station -> station.id));
        StringJoiner order = new StringJoiner(" ");
        for (Station station : stations) {
            order.add(station.id);
        }
        System.out.println(order.toString());
    }
}
`,
    cases: [
      { stdin: "2\nb -2147483648\na 2147483647\n", stdout: "a b\n" },
      { stdin: "3\nz 0\nx 0\ny 0\n", stdout: "x y z\n" },
    ],
  },
  "ext-java-delivery-windows": {
    code: `import java.util.Arrays;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    private static int firstAtLeast(int[] sorted, int target) {
        int left = 0;
        int right = sorted.length;
        while (left < right) {
            int middle = left + (right - left) / 2;
            if (sorted[middle] < target) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }
        return left;
    }

    private static int firstAbove(int[] sorted, int target) {
        int left = 0;
        int right = sorted.length;
        while (left < right) {
            int middle = left + (right - left) / 2;
            if (sorted[middle] <= target) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }
        return left;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int q = in.nextInt();
        int[] times = new int[n];
        for (int i = 0; i < n; i++) {
            times[i] = in.nextInt();
        }
        Arrays.sort(times);
        StringJoiner counts = new StringJoiner(" ");
        for (int i = 0; i < q; i++) {
            int from = in.nextInt();
            int to = in.nextInt();
            counts.add(Integer.toString(firstAbove(times, to) - firstAtLeast(times, from)));
        }
        System.out.println(counts);
    }
}
`,
    cases: [
      { stdin: "3 1\n2147483647 -2147483648 0\n-2147483648 2147483647\n", stdout: "3\n" },
      { stdin: "4 2\n5 5 5 5\n5 5\n6 9\n", stdout: "4 0\n" },
      { stdin: "1 1\n3\n1 2\n", stdout: "0\n" },
    ],
  },
  "ext-java-cable-islands": {
    code: `import java.util.Scanner;

public class Main {
    private static int find(int[] parent, int node) {
        if (parent[node] != node) {
            parent[node] = find(parent, parent[node]);
        }
        return parent[node];
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int m = in.nextInt();
        int[] parent = new int[n];
        int[] size = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        int groups = n;
        for (int i = 0; i < m; i++) {
            int a = find(parent, in.nextInt());
            int b = find(parent, in.nextInt());
            if (a == b) {
                continue;
            }
            if (size[a] < size[b]) {
                int swap = a;
                a = b;
                b = swap;
            }
            parent[b] = a;
            size[a] += size[b];
            groups--;
        }
        System.out.println(groups);
    }
}
`,
    cases: [
      { stdin: "3 0\n", stdout: "3\n" },
      { stdin: "3 5\n0 0\n0 1\n1 0\n2 1\n1 1\n", stdout: "1\n" },
    ],
  },
  "ext-java-rope-splicing": {
    code: `import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        PriorityQueue<Long> ropes = new PriorityQueue<>();
        for (int i = 0; i < n; i++) {
            ropes.add(in.nextLong());
        }
        long cost = 0;
        while (ropes.size() > 1) {
            long spliced = ropes.poll() + ropes.poll();
            cost += spliced;
            ropes.add(spliced);
        }
        System.out.println(cost);
    }
}
`,
    cases: [
      { stdin: "1\n7\n", stdout: "0\n" },
      { stdin: "3\n1000000000 1000000000 1000000000\n", stdout: "5000000000\n" },
      { stdin: "3\n5 5 5\n", stdout: "25\n" },
      { stdin: "2\n1 1000000000\n", stdout: "1000000001\n" },
    ],
  },
  "ext-java-rescue-zones": {
    code: `import java.util.ArrayDeque;
import java.util.Scanner;

public class Main {
    private static final int[] DR = {-1, 1, 0, 0};
    private static final int[] DC = {0, 0, -1, 1};

    private static void fill(char[][] grid, int row, int col) {
        int width = grid[0].length;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        grid[row][col] = '0';
        queue.add(row * width + col);
        while (!queue.isEmpty()) {
            int next = queue.removeFirst();
            for (int k = 0; k < DR.length; k++) {
                int r = next / width + DR[k];
                int c = next % width + DC[k];
                if (r >= 0 && r < grid.length && c >= 0 && c < width
                        && grid[r][c] == '1') {
                    grid[r][c] = '0';
                    queue.addLast(r * width + c);
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int rows = in.nextInt();
        int cols = in.nextInt();
        char[][] grid = new char[rows][];
        for (int r = 0; r < rows; r++) {
            grid[r] = in.next().toCharArray();
        }
        int zones = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == '1') {
                    zones++;
                    fill(grid, r, c);
                }
            }
        }
        System.out.println(zones);
    }
}
`,
    cases: [
      { stdin: "2 2\n10\n01\n", stdout: "2\n" },
      { stdin: "1 4\n0000\n", stdout: "0\n" },
      { stdin: "1 3\n111\n", stdout: "1\n" },
    ],
  },
  "ext-java-station-distances": {
    code: `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Deque;
import java.util.List;
import java.util.Scanner;
import java.util.StringJoiner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        List<List<Integer>> roads = new ArrayList<>();
        for (int node = 0; node < n; node++) {
            roads.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int a = in.nextInt();
            int b = in.nextInt();
            roads.get(a).add(b);
            roads.get(b).add(a);
        }
        int[] distance = new int[n];
        Arrays.fill(distance, -1);
        Deque<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < k; i++) {
            int station = in.nextInt();
            distance[station] = 0;
            queue.addLast(station);
        }
        while (!queue.isEmpty()) {
            int node = queue.pollFirst();
            for (int next : roads.get(node)) {
                if (distance[next] == -1) {
                    distance[next] = distance[node] + 1;
                    queue.addLast(next);
                }
            }
        }
        StringJoiner line = new StringJoiner(" ");
        for (int d : distance) {
            line.add(Integer.toString(d));
        }
        System.out.println(line);
    }
}
`,
    cases: [
      { stdin: "1 0 1\n0\n", stdout: "0\n" },
      { stdin: "5 4 1\n0 1\n1 2\n2 3\n3 4\n0\n", stdout: "0 1 2 3 4\n" },
      { stdin: "2 2 1\n0 0\n0 1\n1\n", stdout: "1 0\n" },
      { stdin: "4 3 4\n0 1\n1 2\n2 3\n3 2 1 0\n", stdout: "0 0 0 0\n" },
    ],
  },
  "ext-java-choose-demos": {
    code: `import java.util.Scanner;

public class Main {
    private static int count(int[] times, int index, int remaining) {
        if (remaining == 0) {
            return 1;
        }
        if (remaining < 0 || index == times.length) {
            return 0;
        }
        return count(times, index + 1, remaining - times[index])
                + count(times, index + 1, remaining);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int target = in.nextInt();
        int[] times = new int[n];
        for (int i = 0; i < n; i++) {
            times[i] = in.nextInt();
        }
        System.out.println(count(times, 0, target));
    }
}
`,
    cases: [
      { stdin: "3 3\n1 1 2\n", stdout: "2\n" },
      { stdin: "2 0\n3 4\n", stdout: "1\n" },
      { stdin: "2 1\n3 4\n", stdout: "0\n" },
    ],
  },
  "ext-java-robot-routes": {
    code: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    private static long routes(char[][] floor, int row, int col, long[][] memo) {
        if (row == floor.length || col == floor[0].length || floor[row][col] == '#') {
            return 0;
        }
        if (row == floor.length - 1 && col == floor[0].length - 1) {
            return 1;
        }
        if (memo[row][col] != -1) {
            return memo[row][col];
        }
        long total = routes(floor, row + 1, col, memo) + routes(floor, row, col + 1, memo);
        memo[row][col] = total;
        return total;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int rows = in.nextInt();
        int cols = in.nextInt();
        char[][] floor = new char[rows][];
        for (int r = 0; r < rows; r++) {
            floor[r] = in.next().toCharArray();
        }
        long[][] memo = new long[rows][cols];
        for (long[] row : memo) {
            Arrays.fill(row, -1);
        }
        System.out.println(routes(floor, 0, 0, memo));
    }
}
`,
    cases: [
      { stdin: "1 1\n.\n", stdout: "1\n" },
      { stdin: "1 1\n#\n", stdout: "0\n" },
      { stdin: "2 2\n.#\n#.\n", stdout: "0\n" },
      { stdin: "3 3\n...\n...\n..#\n", stdout: "0\n" },
      { stdin: `30 30\n${`${'.'.repeat(30)}\n`.repeat(30)}`, stdout: "30067266499541040\n" },
    ],
  },
  "ext-java-shift-flags": {
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int mask = 0;
        for (int i = 0; i < n; i++) {
            mask ^= 1 << in.nextInt();
        }
        System.out.println(Integer.bitCount(mask));
    }
}
`,
    cases: [
      { stdin: "0\n", stdout: "0\n" },
      { stdin: "4\n30 30 0 30\n", stdout: "2\n" },
      { stdin: "3\n2 2 2\n", stdout: "1\n" },
    ],
  },
  "ext-java-meter-tokens": {
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long sum = 0;
        int invalid = 0;
        for (int i = 0; i < n; i++) {
            String token = in.next();
            try {
                sum += Integer.parseInt(token);
            } catch (NumberFormatException error) {
                invalid++;
            }
        }
        System.out.println(sum + " " + invalid);
    }
}
`,
    cases: [
      { stdin: "3\n- + 007\n", stdout: "7 2\n" },
      { stdin: "2\n2147483647 2147483647\n", stdout: "4294967294 0\n" },
      { stdin: "2\n-2147483648 2147483648\n", stdout: "-2147483648 1\n" },
      { stdin: "2\n1e3 0x1F\n", stdout: "0 2\n" },
    ],
  },
};
