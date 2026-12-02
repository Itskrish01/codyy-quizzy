import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "rust-01",
    prompt: "What happens with this code?",
    code: 'let s = String::from("hi");\nlet t = s;\nprintln!("{}", s);',
    options: ["It prints hi", "It prints an empty line", "It fails to compile", "It panics at runtime"],
    answer: 2,
    explain:
      "`let t = s` moves the String's ownership into `t`, so `s` can no longer be used. Clone it (`s.clone()`) if you need both.",
    level: "easy",
  },
  {
    id: "rust-02",
    prompt: "What happens with this code?",
    code: 'let x = 5;\nx = 6;\nprintln!("{x}");',
    options: ["It fails to compile", "It prints 6", "It panics at runtime", "It prints 5"],
    answer: 0,
    explain:
      "Bindings are immutable by default, so assigning twice is a compile error. Declare it with `let mut x` to allow changes.",
    level: "easy",
  },
  {
    id: "rust-03",
    prompt: "What does this print?",
    code: 'let x = 5;\nlet x = x * 2;\nprintln!("{x}");',
    options: ["5", "It fails to compile", "It panics at runtime", "10"],
    answer: 3,
    explain:
      "The second `let` shadows the first, creating a new binding from the old value. That's allowed even though `x` isn't `mut`.",
    level: "easy",
  },
  {
    id: "rust-04",
    prompt: "Which standard library type represents a value that is either a success or an error?",
    options: ["Option<T>", "Result<T, E>", "Either<L, R>", "Maybe<T>"],
    answer: 1,
    explain:
      "`Result` has `Ok(T)` and `Err(E)` variants and is Rust's standard way to report recoverable errors. `Option` only models a value being present or absent.",
    level: "easy",
  },
  {
    id: "rust-05",
    prompt: "What does this print?",
    code: 'let a = 5;\nlet b = a;\nprintln!("{a} {b}");',
    options: ["It fails to compile", "5 0", "5 5", "0 5"],
    answer: 2,
    explain:
      "Integers implement `Copy`, so `let b = a` copies the value instead of moving it and `a` stays usable.",
    level: "easy",
  },
  {
    id: "rust-06",
    prompt: "What does this print?",
    code: 'println!("{:?}", 250u8.checked_add(10));',
    options: ["None", "Some(4)", "Some(260)", "It panics"],
    answer: 0,
    explain:
      "260 doesn't fit in a `u8`, and `checked_add` reports overflow by returning `None` instead of wrapping or panicking.",
    level: "medium",
  },
  {
    id: "rust-07",
    prompt: "What does this print?",
    code: 'let v = vec![1, 2, 3];\nv.iter().map(|x| println!("{x}"));',
    options: ["1, 2 and 3 on separate lines", "It fails to compile", "Only 1", "Nothing"],
    answer: 3,
    explain:
      "Iterator adapters are lazy: `map` does nothing until something consumes it. The compiler warns about the unused `Map`; use a `for` loop or `for_each` for side effects.",
    level: "medium",
  },
  {
    id: "rust-08",
    prompt: "Given fn greet(name: &str) and let s = String::from(\"Ann\"), which call compiles?",
    options: ["greet(s)", "greet(&s)", "greet(*s)", "greet(s.clone())"],
    answer: 1,
    explain:
      "`&s` is a `&String`, which deref-coerces to `&str`. The other calls pass a `String` or an unsized `str`, which don't match the parameter type.",
    level: "medium",
  },
  {
    id: "rust-09",
    prompt: "What happens with this code?",
    code: 'let n: i32 = 3;\nlet s = match n {\n    1 => "one",\n    2 => "two",\n};',
    options: ["s is an empty string", "It panics at runtime", "It fails to compile", "s is \"two\""],
    answer: 2,
    explain:
      "`match` must be exhaustive, and these arms don't cover every `i32`. Add a catch-all arm like `_ => \"many\"`.",
    level: "medium",
  },
  {
    id: "rust-10",
    prompt: "In a function returning Result, what does the ? operator do when the expression is an Err?",
    options: [
      "Returns early with the error, converted via From",
      "Panics with the error's message",
      "Replaces the error with a default value",
      "Ignores the error and continues",
    ],
    answer: 0,
    explain:
      "`?` unwraps an `Ok` value, or returns the `Err` from the enclosing function after converting it with `From::from`.",
    level: "medium",
  },
  {
    id: "rust-11",
    prompt: "What happens with this code?",
    code: 'let mut v = vec![1, 2, 3];\nlet first = &v[0];\nv.push(4);\nprintln!("{first}");',
    options: ["It prints 1", "It fails to compile", "It panics at runtime", "It prints 4"],
    answer: 1,
    explain:
      "`first` is an immutable borrow still in use, so `v` can't be mutably borrowed by `push`. This prevents a dangling reference if the vector reallocates.",
    level: "medium",
  },
  {
    id: "rust-12",
    prompt: "What does this program print?",
    code: 'struct D(&\'static str);\nimpl Drop for D { fn drop(&mut self) { print!("{}", self.0); } }\n\nfn main() {\n    let _a = D("a");\n    let _b = D("b");\n}',
    options: ["ab", "It prints nothing", "It doesn't compile", "ba"],
    answer: 3,
    explain:
      "Local variables are dropped in reverse order of declaration when they go out of scope, so `_b` is dropped before `_a`.",
    level: "hard",
  },
  {
    id: "rust-13",
    prompt: "What does this program print?",
    code: 'struct D(&\'static str);\nimpl Drop for D { fn drop(&mut self) { print!("{}", self.0); } }\n\nfn main() {\n    let _ = D("1");\n    let _x = D("2");\n    print!("3");\n}',
    options: ["123", "312", "132", "321"],
    answer: 2,
    explain:
      "`let _ =` doesn't bind the value, so it's dropped immediately. `_x` is a real binding that lives until the end of `main`.",
    level: "hard",
  },
  {
    id: "rust-14",
    prompt: "What happens when this runs?",
    code: "use std::cell::RefCell;\n\nlet c = RefCell::new(5);\nlet a = c.borrow_mut();\nlet b = c.borrow_mut();",
    options: [
      "It fails to compile",
      "It panics at runtime",
      "The second borrow waits for the first",
      "Both mutable borrows succeed",
    ],
    answer: 1,
    explain:
      "`RefCell` moves borrow checking to runtime, and a second active `borrow_mut` panics. Use `try_borrow_mut` if you want to handle it.",
    level: "hard",
  },
  {
    id: "rust-15",
    prompt: "A function returns one of two different closures, each capturing a local, based on a runtime flag. Which return type works?",
    options: [
      "Box<dyn Fn(i32) -> i32>",
      "impl Fn(i32) -> i32",
      "fn(i32) -> i32",
      "dyn Fn(i32) -> i32",
    ],
    answer: 0,
    explain:
      "Every closure has its own type, and `impl Fn` must resolve to a single one. Capturing closures can't become `fn` pointers, and a bare `dyn` is unsized, so you box it.",
    level: "hard",
  },
];

export default questions;
