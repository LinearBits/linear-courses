import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding control-flow and methods lessons (flow set 1). */
export const JAVA_MICRO_FLOW_1: Record<string, NotebookLessonContent> = {
  'java-micro-if-switch-ternary': {
    definition: {
      keyword: 'ONE NEXT STEP',
      examples: [
        'if (number < 0) return "negative";',
        'case 0 -> "small";',
        'number % 2 == 0 ? "even" : "odd"',
      ],
    },
    anatomy: {
      title: 'Anatomy of a branching method',
      lines: [
        {
          code: 'static String classify(int number) {',
          note: 'one value in, one label out',
          tone: 'pink',
        },
        { code: '  if (number < 0) return "negative";', note: 'guard: exit early!', tone: 'blue' },
        {
          code: '  if (number == 0) return "zero";',
          note: 'zero claimed before parity',
          tone: 'orange',
        },
        {
          code: '  String parity = number % 2 == 0 ? "even" : "odd";',
          note: 'one compact choice',
          tone: 'green',
        },
        {
          code: '  String size = switch (number / 10) {',
          note: 'switch produces a value',
          tone: 'purple',
        },
        { code: '    case 0 -> "small";', note: 'no fall-through!', tone: 'pink' },
        { code: '  return parity + " " + size;' },
      ],
      caption: 'Guards exit first; what remains is one calm expression per decision.',
    },
    verbFlow: {
      title: 'classify(24), step by step',
      format: 'guards, then ternary, then switch',
      verbs: [
        { verb: 'guard', value: '24 < 0? 24 == 0?', render: 'both false — pass', tone: 'pink' },
        { verb: 'ternary', value: '24 % 2 == 0', render: '"even"', tone: 'blue' },
        { verb: 'switch', value: '24 / 10 = 2', render: 'default -> "large"', tone: 'green' },
      ],
      output: 'even large',
      caption: 'Each stage owns exactly one decision — and its position gives it priority.',
    },
    comic: {
      title: 'The chain shuffle',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'n == 0 ? "zero" : n % 2 == 0 ? "even" : "odd"',
          output: 'n = 0 → "zero"',
          bubble: 'A whole if-else chain on one line — I am unstoppable!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'n % 2 == 0 ? "even" : n == 0 ? "zero" : "odd"',
          output: 'n = 0 → "even"',
          bubble: 'I swapped two questions and zero came out "even" — the priority was invisible!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does classify(24) print?',
          choices: ['even large', 'odd large', 'even medium', 'large even'],
          answerIndex: 0,
          explanation:
            '24 % 2 == 0 gives "even"; 24 / 10 is 2, so the switch falls to default -> "large".',
        },
        {
          prompt: 'In an arrow switch, what happens after case 1 -> "medium" matches?',
          choices: [
            'Execution falls into default',
            'Only that case runs — no fall-through',
            'A break statement is still required',
            'The next case also runs',
          ],
          answerIndex: 1,
          explanation:
            'Arrow cases run exactly one branch and exit the switch — fall-through needs the old colon form.',
        },
        {
          prompt: 'if (n % 2 == 0) return "even"; runs before if (n == 0). What does 0 return?',
          choices: ['"zero"', '"odd"', '"even"', 'A compile error'],
          answerIndex: 2,
          explanation:
            '0 % 2 == 0 is true, so the earlier branch wins — order decides overlapping conditions.',
        },
      ],
    },
  },
  'java-micro-loop-forms': {
    definition: {
      keyword: 'LOOP FORMS',
      examples: [
        'for (int i = 0; i < n; i++)',
        'for (int value : values)',
        'while (countdown > 1)',
        'do { attempts++; } while (attempts < 3);',
      ],
    },
    anatomy: {
      title: 'Anatomy of the four loop forms',
      lines: [
        {
          code: 'for (int index = 0; index < values.length; index++)',
          note: 'index does the work',
          tone: 'pink',
        },
        { code: '  indexed += values[index];' },
        {
          code: 'for (int value : values) ranged += value;',
          note: 'values only, no index',
          tone: 'blue',
        },
        {
          code: 'while (countdown > 1) countdown--;',
          note: 'body advances the check!',
          tone: 'orange',
        },
        {
          code: 'do { attempts++; } while (attempts < 3);',
          note: 'runs before checking',
          tone: 'green',
        },
        {
          code: 'System.out.println(countdown + " " + attempts);',
          note: 'lands on 1 and 3',
          tone: 'purple',
        },
      ],
      caption: 'Four headers, four different promises about what changes each pass.',
    },
    verbFlow: {
      title: 'A do-while pays after each lap',
      format: 'do { attempts++; } while (attempts < 3);',
      verbs: [
        { verb: 'lap 1', value: 'attempts 0 → 1', render: '1 < 3, go again', tone: 'pink' },
        { verb: 'lap 2', value: 'attempts 1 → 2', render: '2 < 3, go again', tone: 'blue' },
        { verb: 'lap 3', value: 'attempts 2 → 3', render: '3 < 3 fails, stop', tone: 'green' },
      ],
      output: 'attempts == 3',
      caption: 'The body always runs before the ticket check — one lap is guaranteed.',
    },
    comic: {
      title: 'The loop that nobody stops',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'while (countdown > 1) countdown--;',
          output: 'countdown → 1',
          bubble: 'The condition guards the gate — loops just know when to quit!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'while (countdown > 1) total += countdown;',
          output: '(no output — still looping)',
          bubble: 'The condition reads countdown, the body never touches it — nobody is coming!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'The lab prints countdown and attempts on one line. What appears?',
          choices: ['3 3', '1 3', '1 2', '0 3'],
          answerIndex: 1,
          explanation:
            'while (countdown > 1) stops at 1; the do-while runs 3 times, leaving attempts at 3.',
        },
        {
          prompt:
            'The condition is false before the loop starts. Which form still runs its body once?',
          choices: ['while', 'counted for', 'do-while', 'enhanced-for'],
          answerIndex: 2,
          explanation:
            'do-while checks its condition only after the body, so one run is guaranteed.',
        },
        {
          prompt: 'You need each position AND its neighbor values[i + 1]. Which header fits?',
          choices: [
            'for (int value : values)',
            'do { … } while (more);',
            'while (true)',
            'for (int i = 0; i + 1 < n; i++)',
          ],
          answerIndex: 3,
          explanation:
            'When the index participates in the logic, a counted loop says so in its header.',
        },
      ],
    },
  },
  'java-micro-two-pointers-window': {
    definition: {
      keyword: 'BOUNDARY MOVES',
      examples: [
        'while (left < right)',
        'if (sum < target) left++;',
        'while (total > limit) total -= values[left++];',
      ],
    },
    anatomy: {
      title: 'Anatomy of a converging pair search',
      lines: [
        { code: 'int left = 0;', note: 'smallest end', tone: 'pink' },
        { code: 'int right = sorted.length - 1;', note: 'largest end', tone: 'blue' },
        { code: 'while (left < right) {', note: 'meeting = no pair left', tone: 'orange' },
        { code: '  long sum = (long) sorted[left] + sorted[right];', note: 'widen before adding' },
        { code: '  if (sum == target) return new int[]{left, right};', note: 'exact hit exits' },
        { code: '  if (sum < target) left++;', note: 'left is too small!', tone: 'green' },
        { code: '  else right--;', note: 'overshoot? drop right', tone: 'purple' },
        { code: '}' },
      ],
      caption: 'Sorted order turns every comparison into proof about which end to drop.',
    },
    nestedCircles: {
      title: 'Where the answer can still hide',
      outer: 'sorted array',
      chain: ['live range [left..right]', 'candidate pair'],
      aside: 'discarded ends',
      caption: 'Every move shrinks the live range — the discarded ends are proven useless.',
    },
    verbFlow: {
      title: 'The window over {2, 1, 3, 1}, limit 5',
      format: 'grow right; shrink left until total <= limit',
      verbs: [
        { verb: 'grow', value: 'take 2, 1, 3', render: 'total 6 — over!', tone: 'pink' },
        { verb: 'shrink', value: 'drop values[0] = 2', render: 'total 4, valid', tone: 'blue' },
        { verb: 'grow', value: 'take the last 1', render: 'total 5, length 3', tone: 'green' },
      ],
      output: '3',
      caption: 'Each edge only moves forward, so the whole scan stays linear.',
    },
    comic: {
      title: 'The negative number heist',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'longestAtMost(new int[]{2, 1, 3, 1}, 5)',
          output: '3',
          bubble: 'Window too heavy? Evict from the left. Justice is simple!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'longestAtMost(new int[]{3, 3, -4, 1}, 4)',
          output: '3',
          bubble:
            'The whole array sums to 3 — the answer was 4! I evicted the 3 that -4 was about to pay for!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'In pairSum, sum < target. Why is left++ the right move?',
          choices: [
            'left might still pair with a larger right later',
            'It keeps the loop from running forever',
            'right-- was already tried on a previous pass',
            'Even sorted[right], the biggest partner left, was too small',
          ],
          answerIndex: 3,
          explanation:
            'right only shrinks, so no remaining partner beats sorted[right] — sorted[left] is hopeless.',
        },
        {
          prompt: 'Over one longestAtMost scan of n values, how much can each boundary move?',
          choices: [
            'n² steps in the worst case',
            'At most n steps each, so the scan is O(n)',
            'log n steps each',
            'There is no bound',
          ],
          answerIndex: 1,
          explanation:
            'left and right only move forward, so grows and shrinks each total at most n.',
        },
        {
          prompt: 'values gets a negative number. What can go wrong in longestAtMost?',
          choices: [
            'Nothing — the window logic is fully general',
            'The program throws an exception',
            'A shrink may evict values a later negative would have redeemed',
            'total overflows immediately',
          ],
          answerIndex: 2,
          explanation:
            'Growth no longer only raises total, so "shrink while too big" can discard a longer valid window.',
        },
      ],
    },
  },
  'java-micro-method-signatures-returns': {
    definition: {
      keyword: 'METHOD CONTRACT',
      examples: [
        'static int[] minMax(int... values)',
        'return new int[]{minimum, maximum};',
        'doubled(Arrays.asList(2, 3))',
      ],
    },
    anatomy: {
      title: 'Anatomy of a varargs contract',
      lines: [
        {
          code: 'static int[] minMax(int... values) {',
          note: 'callers pass 0+ ints',
          tone: 'pink',
        },
        { code: '  int minimum = values[0];', note: 'assumes at least one!', tone: 'blue' },
        { code: '  int maximum = values[0];' },
        { code: '  for (int value : values) {' },
        {
          code: '    minimum = Math.min(minimum, value);',
          note: 'fold the extremes',
          tone: 'orange',
        },
        { code: '    maximum = Math.max(maximum, value);' },
        {
          code: '  return new int[]{minimum, maximum};',
          note: 'two values, one array',
          tone: 'green',
        },
        { code: 'minMax(9, 1, 5)', note: 'arrives as int[3]', tone: 'purple' },
      ],
      caption: 'The signature promises what goes in and exactly what shape comes back.',
    },
    nestedCircles: {
      title: 'What a varargs call carries',
      outer: 'minMax(9, 1, 5)',
      chain: ['int[] values, length 3', 'each int element'],
      aside: 'minMax() packs length 0!',
      caption: 'Loose arguments are packed into one array before the body ever runs.',
    },
    comic: {
      title: 'The empty box delivery',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'minMax(9, 1, 5)',
          output: '[1, 9]',
          bubble: 'int... eats any argument list I throw at it. Feed me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'minMax()',
          output: 'ArrayIndexOutOfBoundsException: Index 0 out of bounds for length 0',
          bubble: 'Zero arguments is a LEGAL call — values[0] just opened an empty box!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Inside minMax(9, 1, 5), what exactly is values?',
          choices: [
            'Three separate int parameters',
            'A List<Integer> of size 3',
            'An int[] of length 3',
            'A lazy stream of ints',
          ],
          answerIndex: 2,
          explanation:
            'Varargs are packaging: the three loose ints arrive inside the method as one int[].',
        },
        {
          prompt: 'minMax returns new int[]{minimum, maximum}. When should that become a class?',
          choices: [
            'Never — arrays are always faster',
            'When positional slots like [0] = min are easy to confuse',
            'Only once there are four or more fields',
            'Whenever the method is public',
          ],
          answerIndex: 1,
          explanation:
            'Named fields beat positional indexes once a reader could mix up which slot means what.',
        },
        {
          prompt: 'A caller writes minMax(). What happens?',
          choices: [
            'It fails to compile',
            'It returns [0, 0]',
            'It returns null',
            'It compiles, then values[0] throws at runtime',
          ],
          answerIndex: 3,
          explanation:
            'Empty varargs are legal, so values[0] throws ArrayIndexOutOfBoundsException — check length first.',
        },
      ],
    },
  },
  'java-micro-lambdas-captured-state': {
    definition: {
      keyword: 'LAMBDA CAPTURE',
      examples: [
        'IntUnaryOperator scale = value -> value * factor;',
        'scale.applyAsInt(index + 1)',
        'int[] total = {0};',
      ],
    },
    anatomy: {
      title: 'Anatomy of a capturing lambda',
      lines: [
        { code: 'final int factor = 3;', note: 'frozen by capture', tone: 'pink' },
        { code: 'int[] total = {0};', note: 'mutable box, fixed name', tone: 'blue' },
        {
          code: 'IntUnaryOperator scale = value -> {',
          note: 'one method, implemented',
          tone: 'orange',
        },
        { code: '  int result = value * factor;', note: 'reads the frozen 3', tone: 'green' },
        { code: '  total[0] += result;', note: 'contents still move!', tone: 'purple' },
        { code: '  return result;' },
        { code: '};' },
      ],
      caption: 'The lambda freezes the names it captures — not the objects behind them.',
    },
    nestedCircles: {
      title: 'The scopes around a lambda',
      outer: 'main() locals',
      chain: ['lambda body', 'captured: factor, total'],
      aside: 'reassignment banned!',
      caption: 'Captured names point outward into the enclosing scope, frozen at capture time.',
    },
    verbFlow: {
      title: 'Three calls, one quiet ledger',
      format: 'scale.applyAsInt(1 .. 3)',
      verbs: [
        { verb: 'call(1)', value: '1 * factor', render: '3 — total 3', tone: 'pink' },
        { verb: 'call(2)', value: '2 * factor', render: '6 — total 9', tone: 'blue' },
        { verb: 'call(3)', value: '3 * factor', render: '9 — total 18', tone: 'green' },
      ],
      output: '[3, 6, 9] … then 18',
      caption: 'factor never changes, while the captured array quietly keeps score.',
    },
    comic: {
      title: 'The sealed vault',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'factor = 4;',
          output: 'error: cannot assign a value to final variable factor',
          bubble: 'See? Java BANS touching captured state. My vault is sealed!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'total[0] += result;',
          output: 'total[0] → 18',
          bubble: 'Reassigning the NAME is banned — editing the contents was legal all along?!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does IntUnaryOperator scale = value -> value * factor; create?',
          choices: [
            'A named static method',
            'An object implementing applyAsInt',
            'A macro expanded at compile time',
            'A new thread per call',
          ],
          answerIndex: 1,
          explanation:
            'A lambda is a compact implementation of the single abstract method — here applyAsInt.',
        },
        {
          prompt: 'A lambda does count++ on a captured local int. What happens?',
          choices: [
            'It compiles and updates count',
            'It compiles but updates a copy',
            'It does not compile — count must be effectively final',
            'It throws at runtime',
          ],
          answerIndex: 2,
          explanation:
            'A local referenced from a lambda cannot be reassigned anywhere — capture needs a stable name.',
        },
        {
          prompt: 'After the three applyAsInt calls, what does total[0] hold?',
          choices: ['0', '9', '3', '18'],
          answerIndex: 3,
          explanation:
            'Each call added its result (3 + 6 + 9); the array contents mutated behind the final name.',
        },
      ],
    },
  },
};
