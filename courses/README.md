# Course packs

Seven LinearBits course packs. Each directory is an npm workspace with its own version, tests, CLI and README.

| Directory | Package | Format | Subject |
| --- | --- | --- | --- |
| [`algorithms/`](algorithms/README.md) | `@linearbits/course-algorithms` | JSON track | Graphs, dynamic programming, backtracking, binary search, greedy choices and 24 patterns |
| [`data-structures/`](data-structures/README.md) | `@linearbits/course-data-structures` | JSON track | Arrays, strings, hash maps, lists, trees, heaps, matrices and SQL |
| [`design/`](design/README.md) | `@linearbits/course-design` | JSON track | Class and system design with a 30-problem atlas |
| [`go/`](go/README.md) | `@linearbits/course-go` | TypeScript pack | Go code shapes and idioms |
| [`java/`](java/README.md) | `@linearbits/course-java` | TypeScript pack | Java code shapes and idioms |
| [`math/`](math/README.md) | `@linearbits/course-math` | TypeScript pack | Calculus, discrete math and probability |
| [`python/`](python/README.md) | `@linearbits/course-python` | TypeScript pack | Python code shapes and idioms |

[Two pack formats](../docs/ARCHITECTURE.md#two-pack-formats) explains the difference between a JSON track and a TypeScript pack. TypeScript packs build against the authoring entry points of `@linearbits/sdk`: `plugin`, `course-authoring`, `course-practice`, `course-toolkit` and `micro-coding-authoring`.

Work on one course from the repository root:

```sh
npm test -w @linearbits/course-go
npm run preview -w @linearbits/course-go
npm run --silent cli -w @linearbits/course-go -- stats
```

To add a lesson or start a course, see [Author a course](../docs/AUTHORING.md). Packs never import each other; `npm run arch` checks this.
