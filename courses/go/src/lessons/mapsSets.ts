import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const mapsSetsMeta: GoTinyTopicMeta = {
    id: 'go-maps-sets',
    title: 'Maps & Sets',
    summary: 'Map CRUD, presence checks, sets, frequencies, and nested maps.',
  };

export const mapsSetsSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-map-crud-comma-ok',
    topicId: 'go-maps-sets',
    title: 'Map CRUD and the comma-ok lookup',
    summary:
      'Create, read, update, and delete map entries while distinguishing absence from a stored zero value.',
    estimatedMinutes: 7,
    tags: ['go', 'maps', 'lookup'],
    intro:
      'Map indexing returns the value type zero when a key is absent. The second comma-ok result reports whether the key actually exists, which removes ambiguity around legitimate zero values.',
    syntax: [
      ['`make(map[string]int)`', 'Create an initialized empty map.'],
      ['`ages["Ada"] = 36`', 'Insert or update one entry.'],
      ['`age, ok := ages["Ada"]`', 'Read a value and its presence bit.'],
      ['`delete(ages, "Ada")`', 'Remove a key; missing keys are harmless.'],
      ['`len(ages)`', 'Count current entries.'],
    ],
    code: `package main

import "fmt"

func main() {
	ages := make(map[string]int)
	ages["Ada"] = 36
	ages["Lin"] = 28
	ages["Ada"]++

	age, exists := ages["Ada"]
	missing, found := ages["Grace"]
	delete(ages, "Lin")

	fmt.Println(age, exists)
	fmt.Println(missing, found, len(ages))
}
`,
    expectedStdout: '37 true\n0 false 1\n',
    challenge:
      'Store Grace with age zero and use comma-ok to show how that differs from an absent key.',
    seenIn:
      'memoization, lookup tables, counting, graph adjacency, caches, and deduplicating previously seen states',
    variations: [
      'Use a map literal when initial key-value pairs are already known.',
      'Update counters directly with `counts[key]++` because a missing integer value reads as zero.',
      'Go 1.21+ adds `clear(ages)` to empty a map in place, which is not runnable in Linear Pad (Go 1.16 runner); on Go 1.16, `for key := range ages { delete(ages, key) }` does the same.',
    ],
    warning:
      'Writing to a nil map panics. A nil map is safe to read, but initialize it with make or a literal before inserting.',
    keyPoints: [
      'The same index syntax inserts, reads, and updates map entries.',
      'Comma-ok separates an absent key from a present key whose value is zero.',
      'delete is safe whether or not the requested key exists.',
    ],
  },
  {
    id: 'go-tiny-deterministic-map-keys',
    topicId: 'go-maps-sets',
    title: 'Sort map keys and index with struct keys',
    summary:
      'Extract and sort keys for reproducible map traversal, and hash composite coordinates directly with comparable struct keys.',
    estimatedMinutes: 8,
    tags: ['go', 'maps', 'sorting', 'structs'],
    intro:
      'Go randomizes map iteration order so callers never accidentally rely on hash bucket layout. When output or folds must be deterministic, collect keys into a pre-sized slice and sort them first. And when a lookup depends on two or three fields, define a small comparable value struct as the map key instead of concatenating strings.',
    syntax: [
      ['`keys := make([]string, 0, len(m))`', 'Preallocate exact space for every map key.'],
      ['`sort.Strings(keys)`', 'Put extracted string keys into deterministic lexicographical order.'],
      ['`type RouteKey struct { Zone string; Priority int }`', 'Define a comparable composite key.'],
      ['`hits[RouteKey{Zone: "east", Priority: 1}]++`', 'Hash multi-field keys with zero string allocations.'],
    ],
    code: `package main

import (
	"fmt"
	"sort"
)

type RouteKey struct {
	Zone     string
	Priority int
}

func main() {
	quotas := map[string]int{"west": 4, "east": 9, "north": 6}
	keys := make([]string, 0, len(quotas))
	for zone := range quotas {
		keys = append(keys, zone)
	}
	sort.Strings(keys)
	for _, zone := range keys {
		fmt.Printf("%s=%d\\n", zone, quotas[zone])
	}

	hits := map[RouteKey]int{
		{Zone: "east", Priority: 1}: 3,
		{Zone: "west", Priority: 2}: 5,
	}
	hits[RouteKey{Zone: "east", Priority: 1}]++
	fmt.Println(hits[RouteKey{Zone: "east", Priority: 1}], hits[RouteKey{Zone: "east", Priority: 2}])
}
`,
    expectedStdout: 'east=9\nnorth=6\nwest=4\n4 0\n',
    challenge:
      'Sort `keys` by descending quota (breaking ties alphabetically with `sort.Slice`) and predict the new three-line order.',
    seenIn:
      'reproducible reports, canonical serialization, DP memoization over `(index, state)` pairs, sparse grid tables, and grouped ledgers',
    variations: [
      'Use `[2]int{row, col}` when a composite key holds two integers of the same type.',
      'Use `sort.Ints(keys)` or `sort.Slice` when extracted keys are integers or custom structs.',
      'Avoid `fmt.Sprintf("%s:%d", a, b)` keys in hot loops: struct keys avoid heap formatting and delimiter collisions.',
    ],
    warning:
      'A struct is comparable — and valid as a map key — only when every field is comparable. Adding a slice, map, or function field makes the struct invalid as a map key at compile time.',
    keyPoints: [
      'Never assert on or print direct map range order; sort an extracted key slice first.',
      'Comparable structs and fixed arrays hash by value without delimiter-collision bugs.',
      'Pre-sizing `make([]K, 0, len(m))` extracts keys in a single allocation.',
    ],
  },
  {
    id: 'go-tiny-sets-frequency-nested-maps',
    topicId: 'go-maps-sets',
    title: 'Sets, frequencies, and nested maps',
    summary:
      'Model membership, count repeated values, and initialize inner maps before nested assignment.',
    estimatedMinutes: 9,
    tags: ['go', 'maps', 'sets', 'frequency'],
    intro:
      'Go builds set and frequency structures from maps. `map[T]struct{}` stores membership without payload, integer map zero values make counting direct, and nested maps need an initialized inner map before assignment.',
    syntax: [
      ['`map[string]struct{}{}`', 'Create a set keyed by strings.'],
      ['`set[key] = struct{}{}`', 'Add one key with a zero-size value.'],
      ['`_, ok := set[key]`', 'Test membership with comma-ok.'],
      ['`frequency[value]++`', 'Count a value from an implicit zero.'],
      ['`outer[key] = make(map[string]int)`', 'Initialize an inner map before writing through it.'],
    ],
    code: `package main

import "fmt"

func main() {
	seen := make(map[string]struct{})
	seen["go"] = struct{}{}
	_, hasGo := seen["go"]
	_, hasRust := seen["rust"]

	frequency := make(map[rune]int)
	for _, letter := range "go gopher" {
		frequency[letter]++
	}

	scores := make(map[string]map[string]int)
	scores["Ada"] = make(map[string]int)
	scores["Ada"]["arrays"] = 9

	fmt.Println(hasGo, hasRust)
	fmt.Println(frequency['g'], frequency['o'], frequency['x'])
	fmt.Println(scores["Ada"]["arrays"], scores["Ada"]["maps"])
}
`,
    expectedStdout: 'true false\n2 2 0\n9 0\n',
    challenge:
      'Add a second learner with two topic scores, then print one fixed lookup without ranging over the maps.',
    seenIn:
      'visited sets, duplicate detection, character counts, histograms, grouped records, and sparse two-dimensional tables',
    variations: [
      'Use `map[T]bool` when direct boolean reads improve clarity and the extra value storage is acceptable.',
      'Use `map[K][]V` for grouping when each outer key owns an ordered collection.',
      'Wrap nested-map insertion in a helper that creates the inner map on first use.',
    ],
    warning:
      'Reading through a missing inner map returns zero values, but assigning through a nil inner map panics. Initialize the inner map first.',
    keyPoints: [
      'A map to empty structs is the conventional allocation-light set shape.',
      'Frequency maps need no explicit zero initialization for each new key.',
      'Nested maps model sparse relationships but each written inner map must be initialized.',
    ],
  },
];
