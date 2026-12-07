import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const foundationAPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-go-invoice-in-cents": {
    code: `package main

import "fmt"

func main() {
	var price, fee int32
	var units int64
	fmt.Scan(&price, &units, &fee)
	total := int64(price)*units + int64(fee)
	fmt.Println(total)
}
`,
    cases: [
      { stdin: "2000000000 3 25\n", stdout: "6000000025\n" },
      { stdin: "199 0 25\n", stdout: "25\n" },
    ],
  },
  "ext-go-stopwatch-readout": {
    code: `package main

import "fmt"

const (
	secondsPerMinute = 60
	secondsPerHour   = 60 * secondsPerMinute
)

func main() {
	var total int64
	fmt.Scan(&total)
	hours := total / secondsPerHour
	minutes := total % secondsPerHour / secondsPerMinute
	seconds := total % secondsPerMinute
	fmt.Printf("%d:%02d:%02d\\n", hours, minutes, seconds)
}
`,
    cases: [
      { stdin: "0\n", stdout: "0:00:00\n" },
      { stdin: "59\n", stdout: "0:00:59\n" },
      { stdin: "360000\n", stdout: "100:00:00\n" },
      { stdin: "1000000000000\n", stdout: "277777777:46:40\n" },
    ],
  },
  "ext-go-temperature-window": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n, left, right int
	fmt.Fscan(in, &n, &left, &right)
	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		var change int64
		fmt.Fscan(in, &change)
		prefix[i+1] = prefix[i] + change
	}
	fmt.Println(prefix[right] - prefix[left])
}
`,
    cases: [
      { stdin: "3 2 2\n7 -9 2\n", stdout: "0\n" },
      { stdin: "3 0 3\n-2 -3 1\n", stdout: "-4\n" },
    ],
  },
  "ext-go-playlist-rotation": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n int
	var k int64
	fmt.Fscan(in, &n, &k)
	if n == 0 {
		fmt.Fprintln(out, "empty")
		return
	}
	tracks := make([]int, n)
	for i := range tracks {
		fmt.Fscan(in, &tracks[i])
	}
	shift := int(k % int64(n))
	rotated := make([]int, n)
	copy(rotated, tracks[n-shift:])
	copy(rotated[shift:], tracks[:n-shift])
	for i, track := range rotated {
		if i > 0 {
			fmt.Fprint(out, " ")
		}
		fmt.Fprint(out, track)
	}
	fmt.Fprintln(out)
}
`,
    cases: [
      { stdin: "0 7\n", stdout: "empty\n" },
      { stdin: "3 0\n7 8 9\n", stdout: "7 8 9\n" },
      { stdin: "3 1000000000000000001\n7 8 9\n", stdout: "8 9 7\n" },
      { stdin: "1 5\n42\n", stdout: "42\n" },
    ],
  },
  "ext-go-duplicate-parcel": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	first := make(map[string]int)
	for i := 0; i < n; i++ {
		var id string
		fmt.Fscan(in, &id)
		if _, seen := first[id]; seen {
			fmt.Println(i)
			return
		}
		first[id] = i
	}
	fmt.Println(-1)
}
`,
    cases: [
      { stdin: "0\n", stdout: "-1\n" },
      { stdin: "4\nA a B B\n", stdout: "3\n" },
    ],
  },
  "ext-go-top-request": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	counts := make(map[string]int)
	for i := 0; i < n; i++ {
		var song string
		fmt.Fscan(in, &song)
		counts[song]++
	}
	best, bestCount := "", 0
	for song, count := range counts {
		if count > bestCount || (count == bestCount && song < best) {
			best, bestCount = song, count
		}
	}
	fmt.Println(best, bestCount)
}
`,
    cases: [
      { stdin: "1\nzed\n", stdout: "zed 1\n" },
      { stdin: "4\nb c a d\n", stdout: "a 1\n" },
      { stdin: "3\nGo go Go\n", stdout: "Go 2\n" },
      { stdin: "5\nb a b a c\n", stdout: "a 2\n" },
    ],
  },
  "ext-go-forked-timeline": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func writeSlice(out *bufio.Writer, values []int) {
	if len(values) == 0 {
		fmt.Fprintln(out, "empty")
		return
	}
	for i, v := range values {
		if i > 0 {
			fmt.Fprint(out, " ")
		}
		fmt.Fprint(out, v)
	}
	fmt.Fprintln(out)
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()

	var n, k int
	fmt.Fscan(in, &n, &k)
	base := make([]int, n)
	for i := 0; i < n; i++ {
		fmt.Fscan(in, &base[i])
	}
	var a, b int
	fmt.Fscan(in, &a, &b)

	prefix := base[:k:k]
	branchA := append(prefix, a)
	branchB := append(prefix, b)

	writeSlice(out, branchA)
	writeSlice(out, branchB)
	writeSlice(out, base)
}
`,
    cases: [
      { stdin: "3 0\n5 6 7\n1 2\n", stdout: "1\n2\n5 6 7\n" },
      { stdin: "0 0\n\n8 9\n", stdout: "8\n9\nempty\n" },
      { stdin: "3 3\n4 5 6\n10 11\n", stdout: "4 5 6 10\n4 5 6 11\n4 5 6\n" },
      { stdin: "4 1\n100 200 300 400\n-5 -6\n", stdout: "100 -5\n100 -6\n100 200 300 400\n" },
    ],
  },
  "ext-go-sorted-ledger": {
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

	var n int
	fmt.Fscan(in, &n)
	balances := make(map[string]int64)
	for i := 0; i < n; i++ {
		var category string
		var delta int64
		fmt.Fscan(in, &category, &delta)
		balances[category] += delta
	}

	keys := make([]string, 0, len(balances))
	for category, net := range balances {
		if net != 0 {
			keys = append(keys, category)
		}
	}
	if len(keys) == 0 {
		fmt.Fprintln(out, "empty")
		return
	}
	sort.Strings(keys)
	for _, category := range keys {
		fmt.Fprintf(out, "%s:%d\\n", category, balances[category])
	}
}
`,
    cases: [
      { stdin: "0\n", stdout: "empty\n" },
      { stdin: "4\na 5\nb -3\na -5\nb 3\n", stdout: "empty\n" },
      { stdin: "3\nzoo 3000000000\nalpha -2500000000\nzoo 1000000000\n", stdout: "alpha:-2500000000\nzoo:4000000000\n" },
      { stdin: "1\ncache 42\n", stdout: "cache:42\n" },
    ],
  },
  "ext-go-courier-quote": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

type CourierID int32

type Cents int64

const noQuote Cents = 1 << 62

func main() {
	in := bufio.NewReader(os.Stdin)
	var weight int64
	var n int
	fmt.Fscan(in, &weight, &n)
	best := noQuote
	var bestID CourierID
	for i := 0; i < n; i++ {
		var id CourierID
		var rate Cents
		var limit int64
		fmt.Fscan(in, &id, &rate, &limit)
		if weight > limit {
			continue
		}
		cost := rate * Cents(weight)
		if cost < best || (cost == best && id < bestID) {
			best, bestID = cost, id
		}
	}
	if best == noQuote {
		fmt.Println("none")
		return
	}
	fmt.Println(bestID, best)
}
`,
    cases: [
      { stdin: "50 2\n1 10 20\n2 5 49\n", stdout: "none\n" },
      { stdin: "5 0\n", stdout: "none\n" },
      { stdin: "10 3\n9 50 10\n4 50 10\n6 60 10\n", stdout: "4 500\n" },
      { stdin: "3 2\n0 0 3\n1 5 3\n", stdout: "0 0\n" },
      { stdin: "1000000 2\n4 1000000000 1000000\n2 999999999 1000000\n", stdout: "2 999999999000000\n" },
    ],
  },
  "ext-go-studio-peak-hours": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

const (
	days        = 7
	hoursPerDay = 24
)

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n int
	fmt.Fscan(in, &n)
	var load [days][hoursPerDay]int
	for i := 0; i < n; i++ {
		var day, start, end int
		fmt.Fscan(in, &day, &start, &end)
		for hour := start; hour < end; hour++ {
			load[day][hour]++
		}
	}
	for day, hours := range load {
		peak := 0
		for _, booked := range hours {
			if booked > peak {
				peak = booked
			}
		}
		if day > 0 {
			fmt.Fprint(out, " ")
		}
		fmt.Fprint(out, peak)
	}
	fmt.Fprintln(out)
}
`,
    cases: [
      { stdin: "0\n", stdout: "0 0 0 0 0 0 0\n" },
      { stdin: "1\n6 0 24\n", stdout: "0 0 0 0 0 0 1\n" },
      { stdin: "3\n2 5 6\n2 6 7\n2 5 7\n", stdout: "0 0 2 0 0 0 0\n" },
      { stdin: "4\n1 0 1\n1 0 1\n1 0 1\n5 23 24\n", stdout: "0 3 0 0 0 1 0\n" },
    ],
  },
};
