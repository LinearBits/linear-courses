import type { CheckpointDef } from './types.js';
import { checkpointMetadata } from './checkpointMeta.js';

export const goMicroCheckpoint: CheckpointDef = {
  ...checkpointMetadata,
  questions: [
  {
    "id": "go-micro-entrypoint",
    "prompt": "Which declaration is the entry point of a runnable Go program?",
    "choices": [
      {
        "label": "func main() in package main",
        "correct": true
      },
      {
        "label": "public static void main in any package"
      },
      {
        "label": "def main() in package go"
      }
    ],
    "explain": "The Go tool starts execution at func main in package main."
  },
  {
    "id": "go-micro-constant-overflow",
    "prompt": "What happens? const limit = 1 << 40; var small int32 = limit",
    "choices": [
      {
        "label": "It does not compile: the constant overflows int32",
        "correct": true
      },
      {
        "label": "small holds 0 after the value wraps"
      },
      {
        "label": "small holds 1099511627776"
      },
      {
        "label": "It panics at run time"
      }
    ],
    "explain": "An untyped constant takes its type from context at compile time, and the compiler checks that the value fits. 1 << 40 does not fit in int32, so the declaration is rejected. Only non-constant values wrap silently."
  },
  {
    "id": "go-micro-slice-append",
    "prompt": "Why should the result of append usually be assigned back to the slice?",
    "choices": [
      {
        "label": "append may return a new slice header backed by a new array",
        "correct": true
      },
      {
        "label": "append always sorts the slice before returning"
      },
      {
        "label": "append converts the slice into a fixed-size array"
      }
    ],
    "explain": "When capacity is exhausted, append allocates new backing storage and returns a new slice header."
  },
  {
    "id": "go-micro-copy-shorter",
    "prompt": "What does this print? dst := make([]int, 2); n := copy(dst, []int{7, 8, 9}); fmt.Println(n, dst)",
    "choices": [
      {
        "label": "2 [7 8]",
        "correct": true
      },
      {
        "label": "3 [7 8 9]"
      },
      {
        "label": "2 [8 9]"
      },
      {
        "label": "It panics: dst is too short"
      }
    ],
    "explain": "copy transfers min(len(dst), len(src)) elements from the front and returns that count. It never grows dst, so the 9 is not copied."
  },
  {
    "id": "go-micro-map-lookup",
    "prompt": "How do you distinguish a missing map key from a stored zero value?",
    "choices": [
      {
        "label": "Use value, ok := values[key] and inspect ok",
        "correct": true
      },
      {
        "label": "Compare the returned value with nil for every map type"
      },
      {
        "label": "Read values.length before every lookup"
      }
    ],
    "explain": "The second map lookup result reports whether the key was present."
  },
  {
    "id": "go-micro-map-order",
    "prompt": "In what order does for key := range counts visit the keys of a Go map?",
    "choices": [
      {
        "label": "An unspecified order that can change between runs",
        "correct": true
      },
      {
        "label": "The order in which the keys were inserted"
      },
      {
        "label": "Sorted key order"
      }
    ],
    "explain": "Go leaves map iteration order unspecified and deliberately varies it between runs. When output must be deterministic, collect the keys, sort them, and range over the sorted slice."
  },
  {
    "id": "go-micro-switch-first-match",
    "prompt": "What does this print? x := 7; switch { case x > 2: fmt.Println(\"big\"); case x > 5: fmt.Println(\"huge\"); default: fmt.Println(\"small\") }",
    "choices": [
      {
        "label": "big",
        "correct": true
      },
      {
        "label": "huge"
      },
      {
        "label": "big, then huge"
      },
      {
        "label": "small"
      }
    ],
    "explain": "A switch with no tag tests its cases from top to bottom and runs only the first true one. x > 2 matches first, so the more specific x > 5 case is never reached; list cases from most to least specific."
  },
  {
    "id": "go-micro-return-every-result",
    "prompt": "Why does this fail to compile? func find(xs []int, t int) (int, bool) { for i, x := range xs { if x == t { return i } }; return -1, false }",
    "choices": [
      {
        "label": "return i must also return a bool",
        "correct": true
      },
      {
        "label": "A function cannot return from inside a range loop"
      },
      {
        "label": "-1 is not a valid int result"
      }
    ],
    "explain": "Every return statement must supply all declared results, so return i is missing the bool; write return i, true. Only a bare return in a function with named results may omit the values, and it returns their current values."
  },
  {
    "id": "go-micro-pointer-method-set",
    "prompt": "Adder requires Add(int), and Counter declares func (c *Counter) Add(d int). Which line compiles?",
    "choices": [
      {
        "label": "var a Adder = &Counter{}",
        "correct": true
      },
      {
        "label": "var a Adder = Counter{}"
      },
      {
        "label": "var a *Adder = &Counter{}"
      }
    ],
    "explain": "Add has a pointer receiver, so only *Counter has Add in its method set and satisfies Adder. A Counter value does not, and a pointer to an interface is a different type that *Counter cannot be assigned to."
  },
  {
    "id": "go-micro-monotonic-stack",
    "prompt": "What does this print? nums := []int{2, 1, 3}; next := []int{-1, -1, -1}; var st []int; for i, x := range nums { for len(st) > 0 && nums[st[len(st)-1]] < x { next[st[len(st)-1]] = x; st = st[:len(st)-1] }; st = append(st, i) }; fmt.Println(next)",
    "choices": [
      {
        "label": "[3 3 -1]",
        "correct": true
      },
      {
        "label": "[3 -1 -1]"
      },
      {
        "label": "[-1 3 -1]"
      },
      {
        "label": "[1 3 -1]"
      }
    ],
    "explain": "The stack holds indexes still waiting for a larger value. 1 does not pop 2, so both wait; 3 then pops index 1 and index 0, setting both answers to 3. Nothing larger follows 3, so it keeps -1."
  },
  {
    "id": "go-micro-search-insertion-point",
    "prompt": "What does this print? nums := []int{2, 4, 4, 8}; fmt.Println(sort.Search(len(nums), func(i int) bool { return nums[i] >= 5 }))",
    "choices": [
      {
        "label": "3",
        "correct": true
      },
      {
        "label": "-1"
      },
      {
        "label": "2"
      },
      {
        "label": "4"
      }
    ],
    "explain": "sort.Search returns the first index whose predicate is true. 5 is absent, so it returns the insertion point 3, where 8 sits. It never returns -1; compare nums[i] with the target to test membership."
  },
  {
    "id": "go-micro-heap-top-k",
    "prompt": "A min-heap receives every value of a stream, and after each heap.Push, heap.Pop runs whenever h.Len() > k. What does the heap hold at the end?",
    "choices": [
      {
        "label": "The k largest values",
        "correct": true
      },
      {
        "label": "The k smallest values"
      },
      {
        "label": "The last k values pushed"
      },
      {
        "label": "The first k values pushed"
      }
    ],
    "explain": "Every pop removes the smallest value the heap holds, so small values are evicted while the k largest seen so far remain. Keeping the k smallest instead needs a max-heap."
  },
  {
    "id": "go-micro-reverse-postorder",
    "prompt": "DFS on graph [][]int{{1, 2}, {}, {}} starts at 0, visits neighbors in slice order, and appends each node after its children. What is the reversed post-order?",
    "choices": [
      {
        "label": "[0 2 1]",
        "correct": true
      },
      {
        "label": "[1 2 0]"
      },
      {
        "label": "[0 1 2]"
      },
      {
        "label": "[2 1 0]"
      }
    ],
    "explain": "Post-order is [1 2 0] because 0 finishes after both children. Reversing it gives [0 2 1], a topological order in which every edge points forward. [0 1 2] is the visiting order, not the reversed post-order."
  },
  {
    "id": "go-micro-memo-sentinel",
    "prompt": "A memo slice uses 0 to mean not computed, but many states have the true answer 0. What happens?",
    "choices": [
      {
        "label": "Those states are recomputed on every visit",
        "correct": true
      },
      {
        "label": "Those states return stale, wrong answers"
      },
      {
        "label": "The program panics on the first zero"
      }
    ],
    "explain": "A stored 0 looks the same as an empty slot, so every lookup of a zero-answer state misses and recomputes it. The answers stay correct, but the memo stops saving work. Use -1 or a separate seen table as the empty marker."
  },
  {
    "id": "go-micro-test-function",
    "prompt": "Which declaration does go test run automatically?",
    "choices": [
      {
        "label": "func TestDivide(t *testing.T) in divide_test.go",
        "correct": true
      },
      {
        "label": "func testDivide(t *testing.T) in divide_test.go"
      },
      {
        "label": "func TestDivide() in divide.go"
      },
      {
        "label": "func main() in divide_test.go"
      }
    ],
    "explain": "go test compiles files ending in _test.go and runs functions named TestXxx that take a *testing.T. A lowercase name is never called, and a test file needs no main."
  }
],
};
