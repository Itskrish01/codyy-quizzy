import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "go-01",
    prompt: "What does this print?",
    code: "var s []int\nfmt.Println(s == nil, len(s))",
    options: ["false 0", "true nil", "It panics", "true 0"],
    answer: 3,
    explain:
      "The zero value of a slice is `nil`, and `len` of a nil slice is simply 0. You can even `append` to it without initializing it first.",
    level: "easy",
  },
  {
    id: "go-02",
    prompt: "A function declares x := 5 and never uses x. What happens?",
    options: [
      "It compiles with a warning",
      "It fails to compile",
      "It compiles and x is optimized away",
      "It panics when the function runs",
    ],
    answer: 1,
    explain:
      "Unused local variables are a compile error in Go (\"declared and not used\"). Assign to `_` if you really need to discard a value.",
    level: "easy",
  },
  {
    id: "go-03",
    prompt: "Which identifier is exported from its package?",
    options: ["ParseURL", "parseURL", "_ParseURL", "parse_URL"],
    answer: 0,
    explain:
      "In Go, a name is exported if it starts with an uppercase letter. There are no `public`/`private` keywords.",
    level: "easy",
  },
  {
    id: "go-04",
    prompt: "What does this print?",
    code: "for i := 0; i < 3; i++ {\n    defer fmt.Print(i)\n}",
    options: ["012", "333", "210", "222"],
    answer: 2,
    explain:
      "Deferred calls run last-in, first-out when the function returns, and their arguments are evaluated when `defer` executes.",
    level: "easy",
  },
  {
    id: "go-05",
    prompt: "What does this print?",
    code: 'm := map[string]int{"a": 1}\nv, ok := m["b"]\nfmt.Println(v, ok)',
    options: ["nil false", "0 false", "It panics", "0 true"],
    answer: 1,
    explain:
      "Reading a missing key returns the value type's zero value, and the comma-ok form tells you whether the key was actually present.",
    level: "easy",
  },
  {
    id: "go-06",
    prompt: "With Go 1.22 or later, what does this print?",
    code: "var fns []func()\nfor i := 0; i < 3; i++ {\n    fns = append(fns, func() { fmt.Print(i) })\n}\nfor _, f := range fns {\n    f()\n}",
    options: ["012", "333", "222", "It doesn't compile"],
    answer: 0,
    explain:
      "Since Go 1.22, each loop iteration gets its own copy of `i`, so each closure captures a different value. Before 1.22 this printed 333.",
    level: "medium",
  },
  {
    id: "go-07",
    prompt: "What does this print?",
    code: "a := []int{1, 2, 3}\nb := a[:2]\nb[0] = 9\nfmt.Println(a)",
    options: ["[1 2 3]", "[9 2]", "[9 2 3]", "[1 9 3]"],
    answer: 2,
    explain:
      "Slicing doesn't copy: `b` shares `a`'s backing array, so writing through `b` changes `a` too.",
    level: "medium",
  },
  {
    id: "go-08",
    prompt: "What does this print?",
    code: 'fmt.Println(len("héllo"))',
    options: ["5", "7", "It doesn't compile", "6"],
    answer: 3,
    explain:
      "`len` on a string counts bytes, not characters. Go strings are UTF-8 and \"é\" takes two bytes; use `utf8.RuneCountInString` for 5.",
    level: "medium",
  },
  {
    id: "go-09",
    prompt: "What happens when this runs?",
    code: 'var m map[string]int\nm["a"] = 1',
    options: [
      "m is created automatically",
      "It panics at runtime",
      "It fails to compile",
      "The write is silently ignored",
    ],
    answer: 1,
    explain:
      "A nil map can be read but not written to; the assignment panics. Initialize it with `make(map[string]int)` or a literal first.",
    level: "medium",
  },
  {
    id: "go-10",
    prompt: "What does this print?",
    code: "type Counter struct{ n int }\n\nfunc (c Counter) Inc() { c.n++ }\n\nfunc main() {\n    c := Counter{}\n    c.Inc()\n    fmt.Println(c.n)\n}",
    options: ["0", "1", "It doesn't compile", "It panics"],
    answer: 0,
    explain:
      "`Inc` has a value receiver, so it increments a copy of the struct. Use a pointer receiver, `func (c *Counter) Inc()`, to modify the original.",
    level: "medium",
  },
  {
    id: "go-11",
    prompt: "With Go 1.22 or later, what does this print?",
    code: "for i := range 3 {\n    fmt.Print(i)\n}",
    options: ["123", "0123", "012", "It doesn't compile"],
    answer: 2,
    explain:
      "Go 1.22 added ranging over an integer: `range n` yields 0 up to n-1.",
    level: "medium",
  },
  {
    id: "go-12",
    prompt: "What does this print?",
    code: "a := make([]int, 3, 10)\nb := append(a, 4)\nc := append(a, 5)\nfmt.Println(b[3], c[3])",
    options: ["4 5", "4 4", "It panics", "5 5"],
    answer: 3,
    explain:
      "`a` has spare capacity, so both appends write into the same backing array at index 3; the second append overwrites the first.",
    level: "hard",
  },
  {
    id: "go-13",
    prompt: "What does this print?",
    code: 'type MyErr struct{}\n\nfunc (*MyErr) Error() string { return "boom" }\n\nfunc get() error {\n    var p *MyErr = nil\n    return p\n}\n\nfunc main() { fmt.Println(get() == nil) }',
    options: ["true", "false", "It panics", "It doesn't compile"],
    answer: 1,
    explain:
      "An interface is nil only if both its type and value are nil. Here it holds type `*MyErr` with a nil value, so it's not equal to nil; return a literal `nil` instead.",
    level: "hard",
  },
  {
    id: "go-14",
    prompt: "What happens when this main function runs?",
    code: "ch := make(chan int)\nch <- 1\nfmt.Println(<-ch)",
    options: ["Fatal error: deadlock", "It prints 1", "It prints 0", "It doesn't compile"],
    answer: 0,
    explain:
      "A send on an unbuffered channel blocks until another goroutine receives, and there is none, so the runtime detects that every goroutine is asleep.",
    level: "hard",
  },
  {
    id: "go-15",
    prompt: "What does this print?",
    code: "ch := make(chan int, 1)\nch <- 5\nclose(ch)\na, ok1 := <-ch\nb, ok2 := <-ch\nfmt.Println(a, ok1, b, ok2)",
    options: ["5 false 0 false", "It panics", "5 true 0 false", "5 true 5 true"],
    answer: 2,
    explain:
      "Buffered values can still be received after `close`. Once the buffer is drained, receives return the zero value with `ok == false`.",
    level: "hard",
  },
];

export default questions;
