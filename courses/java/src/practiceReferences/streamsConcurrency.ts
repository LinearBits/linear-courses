import type { PracticeReference } from '@linearbits/sdk/course-practice';

export const streamsConcurrencyPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-java-length-buckets": {
    code: `import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.StringTokenizer;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        List<String> words = new ArrayList<>(n);
        StringTokenizer tokens = new StringTokenizer("");
        while (words.size() < n) {
            while (!tokens.hasMoreTokens()) {
                tokens = new StringTokenizer(in.readLine());
            }
            words.add(tokens.nextToken());
        }
        Map<Integer, List<String>> byLength = words.stream()
                .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.toList()));
        StringBuilder out = new StringBuilder();
        byLength.forEach((length, group) ->
                out.append(length).append(' ').append(String.join(" ", group)).append('\\n'));
        System.out.print(out);
    }
}
`,
    cases: [
      { stdin: "1\nz\n", stdout: "1 z\n" },
      { stdin: "4\nab ab ba ab\n", stdout: "2 ab ab ba ab\n" },
      { stdin: "5\nbanana\nkiwi\napple\nfig\nplum\n", stdout: "3 fig\n4 kiwi plum\n5 apple\n6 banana\n" },
    ],
  },
  "ext-java-shard-sums": {
    code: `import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.StringJoiner;
import java.util.StringTokenizer;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class Main {
    private static BufferedReader in;
    private static StringTokenizer tokens = new StringTokenizer("");

    private static int nextInt() throws IOException {
        while (!tokens.hasMoreTokens()) {
            tokens = new StringTokenizer(in.readLine());
        }
        return Integer.parseInt(tokens.nextToken());
    }

    public static void main(String[] args) throws IOException, InterruptedException, ExecutionException {
        in = new BufferedReader(new InputStreamReader(System.in));
        int n = nextInt();
        int k = nextInt();
        int[] readings = new int[n];
        for (int i = 0; i < n; i++) {
            readings[i] = nextInt();
        }

        ExecutorService pool = Executors.newFixedThreadPool(Math.min(k, 4));
        try {
            List<Future<Long>> shards = new ArrayList<>();
            int start = 0;
            for (int shard = 0; shard < k; shard++) {
                int size = n / k + (shard < n % k ? 1 : 0);
                final int from = start;
                final int to = start + size;
                shards.add(pool.submit(() -> {
                    long sum = 0;
                    for (int i = from; i < to; i++) {
                        sum += readings[i];
                    }
                    return sum;
                }));
                start = to;
            }

            StringJoiner line = new StringJoiner(" ");
            long total = 0;
            for (Future<Long> shard : shards) {
                long sum = shard.get();
                line.add(Long.toString(sum));
                total += sum;
            }
            System.out.println(line);
            System.out.println(total);
        } finally {
            pool.shutdown();
        }
    }
}
`,
    cases: [
      { stdin: "0 2\n", stdout: "0 0\n0\n" },
      { stdin: "3 5\n1 2 3\n", stdout: "1 2 3 0 0\n6\n" },
      { stdin: "4 1\n2147483647 2147483647 -5 1\n", stdout: "4294967290\n4294967290\n" },
      { stdin: "5 2\n-3 -3 -3 -3 -3\n", stdout: "-9 -6\n-15\n" },
    ],
  },
  "ext-java-tag-tally": {
    code: `import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.StringTokenizer;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

public class Main {
    static <K extends Comparable<K>> List<Map.Entry<K, Integer>> topK(Map<K, Integer> counts, int k) {
        return counts.entrySet().stream()
                .sorted((left, right) -> {
                    int byCount = Integer.compare(right.getValue(), left.getValue());
                    return byCount != 0 ? byCount : left.getKey().compareTo(right.getKey());
                })
                .limit(k)
                .collect(Collectors.toList());
    }

    public static void main(String[] args) throws IOException, InterruptedException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer header = new StringTokenizer(in.readLine());
        int n = Integer.parseInt(header.nextToken());
        int k = Integer.parseInt(header.nextToken());
        List<String[]> posts = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            StringTokenizer line = new StringTokenizer(in.readLine());
            String[] tags = new String[Integer.parseInt(line.nextToken())];
            for (int j = 0; j < tags.length; j++) {
                tags[j] = line.nextToken();
            }
            posts.add(tags);
        }

        ConcurrentHashMap<String, Integer> counts = new ConcurrentHashMap<>();
        ExecutorService pool = Executors.newFixedThreadPool(4);
        for (String[] post : posts) {
            pool.execute(() -> {
                for (String tag : post) {
                    counts.merge(tag, 1, Integer::sum);
                }
            });
        }
        pool.shutdown();
        pool.awaitTermination(1, TimeUnit.MINUTES);

        StringBuilder out = new StringBuilder();
        for (Map.Entry<String, Integer> entry : topK(counts, k)) {
            out.append(entry.getKey()).append(' ').append(entry.getValue()).append('\\n');
        }
        System.out.print(out);
    }
}
`,
    cases: [
      { stdin: "1 5\n1 solo\n", stdout: "solo 1\n" },
      { stdin: "3 2\n2 b a\n2 a b\n2 c c\n", stdout: "a 2\nb 2\n" },
      { stdin: "2 1\n4 x x x y\n3 y y z\n", stdout: "x 3\n" },
      { stdin: "3 3\n1 delta\n2 alpha delta\n3 beta alpha delta\n", stdout: "delta 3\nalpha 2\nbeta 1\n" },
    ],
  },
};
