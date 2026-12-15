export const SUPPORTED_LANGUAGES = new Set(['go', 'java', 'python']);

export function clip(text, max) {
  const flat = String(text).trim().replace(/\s+/g, ' ');
  return flat.length <= max ? flat : `${flat.slice(0, max - 1).trimEnd()}…`;
}

export function starterCodeForLanguage(language, id) {
  const shortTag = clip(id, 4);
  if (language === 'go') {
    return {
      shortTag,
      lessonCode: [
        'package main',
        '',
        'import "fmt"',
        '',
        'func main() {',
        `  label := "${id}"`,
        '  fmt.Println(label + " ready")',
        '}',
      ].join('\n'),
      lessonStdout: `${id} ready\n`,
      echoSolution: [
        'package main',
        '',
        'import (',
        '  "bufio"',
        '  "fmt"',
        '  "os"',
        '  "strings"',
        ')',
        '',
        'func main() {',
        '  in := bufio.NewReader(os.Stdin)',
        "  line, _ := in.ReadString('\\n')",
        '  label := strings.TrimSpace(line)',
        '  fmt.Println(label + " ready")',
        '}',
      ].join('\n'),
      countSolution: [
        'package main',
        '',
        'import (',
        '  "bufio"',
        '  "fmt"',
        '  "os"',
        '  "strings"',
        ')',
        '',
        'func main() {',
        '  in := bufio.NewReader(os.Stdin)',
        "  line, _ := in.ReadString('\\n')",
        '  words := strings.Fields(line)',
        '  fmt.Println(len(words))',
        '}',
      ].join('\n'),
      anatomyLines: [
        { code: `label := "${id}"`, note: 'bind input label', tone: 'blue' },
        { code: 'fmt.Println(label + " ready")', note: 'emit verified banner', tone: 'green' },
      ],
      codeMatch: 'fmt.Println(label + " ready")',
    };
  }
  if (language === 'java') {
    return {
      shortTag,
      lessonCode: [
        'public class Main {',
        '  public static void main(String[] args) {',
        `    String label = "${id}";`,
        '    System.out.println(label + " ready");',
        '  }',
        '}',
      ].join('\n'),
      lessonStdout: `${id} ready\n`,
      echoSolution: [
        'import java.io.BufferedReader;',
        'import java.io.InputStreamReader;',
        '',
        'public class Main {',
        '  public static void main(String[] args) throws Exception {',
        '    BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));',
        '    String line = reader.readLine();',
        '    String label = line == null ? "" : line.trim();',
        '    System.out.println(label + " ready");',
        '  }',
        '}',
      ].join('\n'),
      countSolution: [
        'import java.io.BufferedReader;',
        'import java.io.InputStreamReader;',
        '',
        'public class Main {',
        '  public static void main(String[] args) throws Exception {',
        '    BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));',
        '    String line = reader.readLine();',
        '    String trimmed = line == null ? "" : line.trim();',
        '    System.out.println(trimmed.isEmpty() ? 0 : trimmed.split("\\\\s+").length);',
        '  }',
        '}',
      ].join('\n'),
      anatomyLines: [
        { code: `String label = "${id}";`, note: 'bind input label', tone: 'blue' },
        {
          code: 'System.out.println(label + " ready");',
          note: 'emit verified banner',
          tone: 'green',
        },
      ],
      codeMatch: 'System.out.println(label + " ready");',
    };
  }
  return {
    shortTag,
    lessonCode: [
      'def format_banner(label: str) -> str:',
      '    return f"{label} ready"',
      '',
      '',
      `print(format_banner("${id}"))`,
    ].join('\n'),
    lessonStdout: `${id} ready\n`,
    echoSolution: [
      'import sys',
      '',
      'label = sys.stdin.readline().strip()',
      'print(f"{label} ready")',
    ].join('\n'),
    countSolution: [
      'import sys',
      '',
      'words = sys.stdin.readline().split()',
      'print(len(words))',
    ].join('\n'),
    anatomyLines: [
      { code: 'def format_banner(label: str) -> str:', note: 'pure helper contract', tone: 'blue' },
      { code: 'return f"{label} ready"', note: 'append status suffix', tone: 'green' },
    ],
    codeMatch: 'return f"{label} ready"',
  };
}
