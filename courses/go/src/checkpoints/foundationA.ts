import type { ChapterCheckpoint } from './types.js';

export const foundationACheckpoints: ChapterCheckpoint[] = [
  {
    topicId: "go-values-types",
    id: "go-values-types-checkpoint",
    title: "Values & Types checkpoint",
    summary: "Predict printed output, zero values, numeric conversions, and defined-type rules.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict exactly what Println and Printf write, including spaces and newlines.",
      "Convert numeric and defined types explicitly before combining them.",
    ],
    questions: [
      {
        id: "go-values-types-printf-newline",
        prompt: 'What does this print? fmt.Printf("%d-%t", 3, true); fmt.Println("!")',
        choices: [
          { label: "3-true!", correct: true },
          { label: "3-true !" },
          { label: "3-true, then ! on the next line" },
        ],
        explain: "Printf writes exactly what its format string contains, and this one has no \\n, so the line stays open. Println continues on the same line with ! and adds its newline only after the value.",
      },
      {
        id: "go-values-types-zero-values",
        prompt: "What does this print? var count int; var label string; var head *ListNode; fmt.Println(count, len(label), head == nil)",
        choices: [
          { label: "0 0 true", correct: true },
          { label: "0 1 true" },
          { label: "0 0 false" },
          { label: "It does not compile: the variables are never assigned" },
        ],
        explain: "A var declaration without an initializer stores the type's zero value: 0 for numbers, the empty string for strings, and nil for pointers. Go never leaves a variable uninitialized.",
      },
      {
        id: "go-values-types-integer-division",
        prompt: "What does this print? total := 7; fmt.Println(total/2, float64(total)/2)",
        choices: [
          { label: "3 3.5", correct: true },
          { label: "3.5 3.5" },
          { label: "3 3" },
          { label: "4 3.5" },
        ],
        explain: "total/2 divides two ints, so the fraction is discarded and the result is 3. Converting total to float64 before dividing makes it a floating-point division, which keeps the .5.",
      },
      {
        id: "go-values-types-mixed-widths",
        prompt: "With var small int8 = 12 and var wide int64 = 1000, which line compiles?",
        choices: [
          { label: "total := int64(small) + wide", correct: true },
          { label: "total := small + wide" },
          { label: "total := int(small) + wide" },
          { label: "var total int64 = small + 1000" },
        ],
        explain: "Arithmetic operands must have identical types, and Go never converts between int8, int, and int64 on its own. Converting small to int64 makes both operands int64; int is still a different type from int64.",
      },
      {
        id: "go-values-types-defined-type",
        prompt: "Given type UserID int, var id UserID = 7 and n := 11, which expression compiles?",
        choices: [
          { label: "int(id) + n", correct: true },
          { label: "id + n" },
          { label: "id + int64(n)" },
        ],
        explain: "A defined type is distinct from its underlying type, so a UserID and an int cannot be added directly. Convert at the boundary: int(id) turns the ID into an int.",
      },
    ],
  },
  {
    topicId: "go-arrays-slices",
    id: "go-arrays-slices-checkpoint",
    title: "Arrays & Slices checkpoint",
    summary: "Trace array copies, shared slice storage, make and append, range copies, and prefix ranges.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict when an array is copied and when slices share a backing array.",
      "Choose make, append, and prefix-sum shapes that keep every index valid.",
    ],
    questions: [
      {
        id: "go-arrays-slices-array-copy",
        prompt: "What does this print? a := [3]int{1, 2, 3}; b := a; b[0] = 9; fmt.Println(a[0], b[0])",
        choices: [
          { label: "1 9", correct: true },
          { label: "9 9" },
          { label: "1 1" },
          { label: "It does not compile: arrays cannot be assigned" },
        ],
        explain: "An array is a value, so b := a copies all three elements and b has its own storage. A slice assigned the same way would share its backing array with the original.",
      },
      {
        id: "go-arrays-slices-shared-append",
        prompt: "What does this print? s := []int{1, 2, 3, 4}; t := s[:2]; t = append(t, 9); fmt.Println(s)",
        choices: [
          { label: "[1 2 9 4]", correct: true },
          { label: "[1 2 3 4]" },
          { label: "[1 2 9]" },
          { label: "[1 2 3 4 9]" },
        ],
        explain: "t has length 2 but capacity 4 because it views the backing array of s. The append fits in that capacity, so it writes 9 into index 2 of the shared array, which s also sees. Copy first when t must be independent.",
      },
      {
        id: "go-arrays-slices-make-length",
        prompt: "What does this print? values := make([]int, 3); values = append(values, 7); fmt.Println(values, len(values))",
        choices: [
          { label: "[0 0 0 7] 4", correct: true },
          { label: "[7 0 0] 3" },
          { label: "[7] 1" },
          { label: "[0 0 7] 3" },
        ],
        explain: "make([]int, 3) creates three visible zero elements, and append always adds after the current length. To reserve room without visible elements, use make([]int, 0, 3).",
      },
      {
        id: "go-arrays-slices-range-copy",
        prompt: "Given type Point struct{ X int }, what does this print? ps := []Point{{1}, {2}}; for _, p := range ps { p.X *= 10 }; fmt.Println(ps)",
        choices: [
          { label: "[{1} {2}]", correct: true },
          { label: "[{10} {20}]" },
          { label: "[{10} {2}]" },
        ],
        explain: "The range value p is a copy of each element, so p.X *= 10 changes only that copy. Index the slice, as in ps[i].X *= 10, to update the stored structs.",
      },
      {
        id: "go-arrays-slices-prefix-range",
        prompt: "prefix := []int{0, 3, 4, 8, 9, 14} was built from values {3, 1, 4, 1, 5}. Which expression sums values[1] through values[3], inclusive?",
        choices: [
          { label: "prefix[4] - prefix[1]", correct: true },
          { label: "prefix[3] - prefix[1]" },
          { label: "prefix[4] - prefix[0]" },
          { label: "prefix[3] - prefix[0]" },
        ],
        explain: "Indexes 1 through 3 inclusive form the half-open range [1, 4), and prefix[i] holds the sum of the first i values. prefix[4] - prefix[1] is 9 - 3 = 6, which equals 1 + 4 + 1.",
      },
    ],
  },
  {
    topicId: "go-maps-sets",
    id: "go-maps-sets-checkpoint",
    title: "Maps & Sets checkpoint",
    summary: "Use comma-ok lookups, counting, deletion, nested maps, and comparable keys correctly.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Distinguish a missing key from a stored zero value with the comma-ok form.",
      "Initialize every map and choose comparable key types before writing entries.",
    ],
    questions: [
      {
        id: "go-maps-sets-comma-ok",
        prompt: 'What does this print? ages := map[string]int{"Ada": 0}; a, okA := ages["Ada"]; b, okB := ages["Lin"]; fmt.Println(a, okA, b, okB)',
        choices: [
          { label: "0 true 0 false", correct: true },
          { label: "0 true nil false" },
          { label: "0 false 0 false" },
          { label: "It panics on the missing key" },
        ],
        explain: "Both lookups return 0, the int zero value: one because 0 is stored, the other because Lin is absent. Only the second comma-ok result tells them apart, and reading a missing key never panics.",
      },
      {
        id: "go-maps-sets-frequency-reads",
        prompt: `What does this print? freq := map[rune]int{}; for _, r := range "banana" { freq[r]++ }; fmt.Println(freq['a'], freq['z'], len(freq))`,
        choices: [
          { label: "3 0 3", correct: true },
          { label: "3 0 4" },
          { label: "3 -1 3" },
          { label: "1 0 3" },
        ],
        explain: "freq[r]++ starts each new key from 0, giving a 3, n 2 and b 1. Reading freq['z'] returns 0 without inserting z, so the map still holds three keys.",
      },
      {
        id: "go-maps-sets-delete-missing",
        prompt: 'What does this print? m := map[string]int{"a": 1}; delete(m, "b"); delete(m, "a"); fmt.Println(len(m))',
        choices: [
          { label: "0", correct: true },
          { label: "1" },
          { label: "It panics: key b is not in the map" },
        ],
        explain: "delete removes a key when it exists and does nothing otherwise, so deleting b is harmless. Deleting a then leaves the map empty.",
      },
      {
        id: "go-maps-sets-nested-write",
        prompt: 'What happens? scores := map[string]map[string]int{}; fmt.Println(scores["Lin"]["maps"]); scores["Lin"]["maps"] = 1',
        choices: [
          { label: "It prints 0, then panics on the assignment", correct: true },
          { label: "It panics on the read" },
          { label: "It prints 0, then stores 1" },
          { label: "It does not compile" },
        ],
        explain: 'scores["Lin"] is missing, so it reads as a nil inner map. Reading from a nil map returns 0, but writing to one panics. Create the inner map first with scores["Lin"] = map[string]int{}.',
      },
      {
        id: "go-maps-sets-key-types",
        prompt: "Which map type fails to compile?",
        choices: [
          { label: "map[[]int]bool", correct: true },
          { label: "map[[2]int]bool" },
          { label: "map[string][]int" },
          { label: "map[*TreeNode]bool" },
        ],
        explain: "Map keys must be comparable with ==, and slices are not comparable. Arrays of comparable elements, strings, and pointers all work as keys, and the value type has no such restriction.",
      },
    ],
  },
];
