import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const algorithmsPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-go-streetlight-hops": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n, m, start, goal int
	fmt.Fscan(in, &n, &m, &start, &goal)
	edges := make([][]int, n)
	for i := 0; i < m; i++ {
		var u, v int
		fmt.Fscan(in, &u, &v)
		edges[u] = append(edges[u], v)
	}
	distance := make([]int, n)
	for i := range distance {
		distance[i] = -1
	}
	queue := []int{start}
	distance[start] = 0
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		if u == goal {
			break
		}
		for _, v := range edges[u] {
			if distance[v] == -1 {
				distance[v] = distance[u] + 1
				queue = append(queue, v)
			}
		}
	}
	fmt.Println(distance[goal])
}
`,
    cases: [
      { stdin: "3 1 0 2\n2 0\n", stdout: "-1\n" },
      { stdin: "1 0 0 0\n", stdout: "0\n" },
    ],
  },
  "ext-go-pond-count": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var rows, cols int
	fmt.Fscan(in, &rows, &cols)
	grid := make([][]byte, rows)
	for r := range grid {
		var line string
		fmt.Fscan(in, &line)
		grid[r] = []byte(line)
	}
	directions := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	ponds := 0
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if grid[r][c] != '#' {
				continue
			}
			ponds++
			grid[r][c] = '.'
			queue := [][2]int{{r, c}}
			for head := 0; head < len(queue); head++ {
				cell := queue[head]
				for _, delta := range directions {
					nextRow, nextCol := cell[0]+delta[0], cell[1]+delta[1]
					if nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols ||
						grid[nextRow][nextCol] != '#' {
						continue
					}
					grid[nextRow][nextCol] = '.'
					queue = append(queue, [2]int{nextRow, nextCol})
				}
			}
		}
	}
	fmt.Println(ponds)
}
`,
    cases: [
      { stdin: "1 1\n.\n", stdout: "0\n" },
      { stdin: "2 2\n##\n##\n", stdout: "1\n" },
      { stdin: "2 2\n#.\n.#\n", stdout: "2\n" },
      { stdin: "3 3\n#.#\n.#.\n#.#\n", stdout: "5\n" },
    ],
  },
  "ext-go-toll-stairs": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	var last int64
	fmt.Fscan(in, &n, &last)
	var prior int64
	for i := 1; i < n; i++ {
		var toll int64
		fmt.Fscan(in, &toll)
		best := prior
		if last < prior {
			best = last
		}
		prior, last = last, best+toll
	}
	fmt.Println(last)
}
`,
    cases: [
      { stdin: "1\n7\n", stdout: "7\n" },
      { stdin: "2\n9 0\n", stdout: "0\n" },
      { stdin: "4\n1 8 2 4\n", stdout: "7\n" },
    ],
  },
  "ext-go-lock-combos": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	var k, target int
	fmt.Scan(&k, &target)
	combos := make([][]int, 0)
	path := make([]int, 0, k)
	var dfs func(next, remaining int)
	dfs = func(next, remaining int) {
		if len(path) == k {
			if remaining == 0 {
				combos = append(combos, append([]int(nil), path...))
			}
			return
		}
		for digit := next; digit <= 9 && digit <= remaining; digit++ {
			path = append(path, digit)
			dfs(digit+1, remaining-digit)
			path = path[:len(path)-1]
		}
	}
	dfs(1, target)

	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	if len(combos) == 0 {
		fmt.Fprintln(out, "none")
		return
	}
	for _, combo := range combos {
		for i, digit := range combo {
			if i > 0 {
				fmt.Fprint(out, " ")
			}
			fmt.Fprint(out, digit)
		}
		fmt.Fprintln(out)
	}
}
`,
    cases: [
      { stdin: "1 9\n", stdout: "9\n" },
      { stdin: "2 18\n", stdout: "none\n" },
      { stdin: "9 45\n", stdout: "1 2 3 4 5 6 7 8 9\n" },
      { stdin: "4 1\n", stdout: "none\n" },
      { stdin: "2 5\n", stdout: "1 4\n2 3\n" },
    ],
  },
  "ext-go-unicode-stamps": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"unicode"
)

func main() {
	in := bufio.NewScanner(os.Stdin)
	in.Scan()
	seen := make(map[rune]struct{})
	for _, r := range in.Text() {
		if !unicode.IsSpace(r) {
			seen[r] = struct{}{}
		}
	}
	fmt.Println(len(seen))
}
`,
    cases: [
      { stdin: " \t　\n", stdout: "0\n" },
      { stdin: "A A a é\n", stdout: "4\n" },
    ],
  },
  "ext-go-sensor-log": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var sum int64
	invalid := 0
	for i := 0; i < n; i++ {
		var token string
		fmt.Fscan(in, &token)
		value, err := strconv.ParseInt(token, 10, 64)
		if err != nil {
			invalid++
			continue
		}
		sum += value
	}
	fmt.Println(sum, invalid)
}
`,
    cases: [
      { stdin: "3\n0 -0 +0\n", stdout: "0 0\n" },
      { stdin: "2\n99999999999999999999 1\n", stdout: "1 1\n" },
      { stdin: "4\nabc 12a - +\n", stdout: "0 4\n" },
      { stdin: "2\n1_000 7\n", stdout: "7 1\n" },
      { stdin: "2\n1000000000000 -1000000000000\n", stdout: "0 0\n" },
    ],
  },
  "ext-go-run-length-banner": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func compressRuns(token string) string {
	var builder strings.Builder
	builder.Grow(len(token))
	i := 0
	for i < len(token) {
		ch := token[i]
		j := i + 1
		for j < len(token) && token[j] == ch {
			j++
		}
		builder.WriteByte(ch)
		if count := j - i; count > 1 {
			builder.WriteString(strconv.Itoa(count))
		}
		i = j
	}
	return builder.String()
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var token string
	fmt.Fscan(in, &token)
	fmt.Println(compressRuns(token))
}
`,
    cases: [
      { stdin: "z\n", stdout: "z\n" },
      { stdin: "golang\n", stdout: "golang\n" },
      { stdin: "aaaaaaaaaaabbb\n", stdout: "a11b3\n" },
      { stdin: "ababcc\n", stdout: "ababc2\n" },
    ],
  },
  "ext-go-wifi-reach": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var rows, cols int
	fmt.Fscan(in, &rows, &cols)
	grid := make([]string, rows)
	distance := make([][]int, rows)
	queue := make([][2]int, 0)
	for r := range grid {
		fmt.Fscan(in, &grid[r])
		distance[r] = make([]int, cols)
		for c := range distance[r] {
			distance[r][c] = -1
			if grid[r][c] == 'R' {
				distance[r][c] = 0
				queue = append(queue, [2]int{r, c})
			}
		}
	}
	directions := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	farthest := 0
	for head := 0; head < len(queue); head++ {
		cell := queue[head]
		hops := distance[cell[0]][cell[1]]
		if hops > farthest {
			farthest = hops
		}
		for _, delta := range directions {
			nextRow, nextCol := cell[0]+delta[0], cell[1]+delta[1]
			if nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols ||
				grid[nextRow][nextCol] == '#' || distance[nextRow][nextCol] != -1 {
				continue
			}
			distance[nextRow][nextCol] = hops + 1
			queue = append(queue, [2]int{nextRow, nextCol})
		}
	}
	dark := 0
	for r := range grid {
		for c := range distance[r] {
			if grid[r][c] == '.' && distance[r][c] == -1 {
				dark++
			}
		}
	}
	fmt.Println(farthest, dark)
}
`,
    cases: [
      { stdin: "1 3\n.#.\n", stdout: "0 2\n" },
      { stdin: "1 2\nRR\n", stdout: "0 0\n" },
      { stdin: "1 5\nR....\n", stdout: "4 0\n" },
      { stdin: "2 3\nR#.\n.#.\n", stdout: "1 2\n" },
      { stdin: "3 3\n.R.\nR#R\n.R.\n", stdout: "1 0\n" },
    ],
  },
  "ext-go-deployment-waves": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"sort"
)

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n, m int
	fmt.Fscan(in, &n, &m)
	graph := make([][]int, n)
	indegree := make([]int, n)
	for i := 0; i < m; i++ {
		var from, to int
		fmt.Fscan(in, &from, &to)
		graph[from] = append(graph[from], to)
		indegree[to]++
	}
	queue := make([]int, 0, n)
	for service, degree := range indegree {
		if degree == 0 {
			queue = append(queue, service)
		}
	}
	waveEnds := make([]int, 0)
	for head := 0; head < len(queue); {
		end := len(queue)
		sort.Ints(queue[head:end])
		for ; head < end; head++ {
			for _, next := range graph[queue[head]] {
				indegree[next]--
				if indegree[next] == 0 {
					queue = append(queue, next)
				}
			}
		}
		waveEnds = append(waveEnds, end)
	}
	fmt.Fprintln(out, len(waveEnds))
	start := 0
	for _, end := range waveEnds {
		for i := start; i < end; i++ {
			if i > start {
				fmt.Fprint(out, " ")
			}
			fmt.Fprint(out, queue[i])
		}
		fmt.Fprintln(out)
		start = end
	}
	if stuck := n - len(queue); stuck > 0 {
		fmt.Fprintln(out, "stuck", stuck)
	}
}
`,
    cases: [
      { stdin: "3 0\n", stdout: "1\n0 1 2\n" },
      { stdin: "3 2\n2 1\n1 0\n", stdout: "3\n2\n1\n0\n" },
      { stdin: "2 2\n0 1\n1 0\n", stdout: "0\nstuck 2\n" },
      { stdin: "3 3\n0 1\n0 1\n2 2\n", stdout: "2\n0\n1\nstuck 1\n" },
      { stdin: "4 3\n3 0\n3 2\n3 1\n", stdout: "2\n3\n0 1 2\n" },
      { stdin: "4 3\n0 1\n1 0\n1 2\n", stdout: "1\n3\nstuck 3\n" },
    ],
  },
  "ext-go-orchard-path": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

const unreachable = -1

func main() {
	in := bufio.NewReader(os.Stdin)
	var rows, cols int
	fmt.Fscan(in, &rows, &cols)
	best := make([][]int, rows)
	for r := range best {
		best[r] = make([]int, cols)
		for c := range best[r] {
			var apples int
			fmt.Fscan(in, &apples)
			best[r][c] = unreachable
			if apples < 0 {
				continue
			}
			from := unreachable
			if r == 0 && c == 0 {
				from = 0
			}
			if r > 0 && best[r-1][c] > from {
				from = best[r-1][c]
			}
			if c > 0 && best[r][c-1] > from {
				from = best[r][c-1]
			}
			if from != unreachable {
				best[r][c] = from + apples
			}
		}
	}
	fmt.Println(best[rows-1][cols-1])
}
`,
    cases: [
      { stdin: "1 2\n-1 5\n", stdout: "-1\n" },
      { stdin: "1 1\n0\n", stdout: "0\n" },
      { stdin: "2 2\n1 -1\n-1 1\n", stdout: "-1\n" },
      { stdin: "3 1\n4\n0\n6\n", stdout: "10\n" },
      { stdin: "2 3\n1000000 -1 1000000\n1000000 1000000 1000000\n", stdout: "4000000\n" },
    ],
  },
  "ext-go-feature-flags": {
    code: `package main

import (
	"bufio"
	"fmt"
	"math/bits"
	"os"
)

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n int
	fmt.Fscan(in, &n)
	var mask uint64
	for i := 0; i < n; i++ {
		var command string
		var flag uint
		fmt.Fscan(in, &command, &flag)
		bit := uint64(1) << flag
		switch command {
		case "on":
			mask |= bit
		case "off":
			mask &^= bit
		case "flip":
			mask ^= bit
		case "test":
			if mask&bit != 0 {
				fmt.Fprintln(out, "yes")
			} else {
				fmt.Fprintln(out, "no")
			}
		}
	}
	fmt.Fprintln(out, mask, bits.OnesCount64(mask))
}
`,
    cases: [
      { stdin: "1\ntest 0\n", stdout: "no\n0 0\n" },
      { stdin: "4\noff 7\nflip 7\nflip 7\ntest 7\n", stdout: "no\n0 0\n" },
      { stdin: "3\non 63\ntest 63\non 0\n", stdout: "yes\n9223372036854775809 2\n" },
      { stdin: "4\non 1\non 2\non 4\nflip 2\n", stdout: "18 2\n" },
    ],
  },
};
