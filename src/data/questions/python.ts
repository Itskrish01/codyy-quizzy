import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "py-01",
    prompt: "What does this print?",
    code: "print(7 // 2, 7 % 2)",
    options: ["3 1", "3.5 1", "3 1.0", "4 1"],
    answer: 0,
    explain:
      "`//` is floor division on two ints, so it returns the int 3, and `%` gives the remainder 1.",
    level: "easy",
  },
  {
    id: "py-02",
    prompt: "What does this print?",
    code: "nums = [10, 20, 30, 40, 50]\nprint(nums[1:4])",
    options: ["[20, 30, 40, 50]", "[10, 20, 30, 40]", "[20, 30, 40]", "[20, 30]"],
    answer: 2,
    explain:
      "Slices include the start index and stop just before the end index, so you get indices 1, 2 and 3.",
    level: "easy",
  },
  {
    id: "py-03",
    prompt: "What happens when this runs?",
    code: 's = "abc"\ns[0] = "z"',
    options: [
      "s becomes \"zbc\"",
      "It raises a TypeError",
      "It raises an IndexError",
      "A new string \"zbc\" is returned",
    ],
    answer: 1,
    explain:
      "Strings are immutable, so item assignment raises `TypeError`. Build a new string instead, e.g. `\"z\" + s[1:]`.",
    level: "easy",
  },
  {
    id: "py-04",
    prompt: "What does this print?",
    code: "print(bool([]), bool([0]))",
    options: ["False False", "True True", "True False", "False True"],
    answer: 3,
    explain:
      "Empty containers are falsy and non-empty ones are truthy. `[0]` has one element, so it's truthy even though that element is 0.",
    level: "easy",
  },
  {
    id: "py-05",
    prompt: "What does this print?",
    code: 'd = {"a": 1}\nprint(d.get("b", 0))',
    options: ["None", "It raises a KeyError", "0", "1"],
    answer: 2,
    explain:
      "`dict.get` returns the default you pass when the key is missing, instead of raising like `d[\"b\"]` would.",
    level: "easy",
  },
  {
    id: "py-06",
    prompt: "What does this print?",
    code: "def add(item, bucket=[]):\n    bucket.append(item)\n    return bucket\n\nadd(1)\nprint(add(2))",
    options: ["[2]", "[1, 2]", "[1]", "[2, 2]"],
    answer: 1,
    explain:
      "Default values are evaluated once, when the function is defined, so every call shares the same list. Use `bucket=None` and create the list inside.",
    level: "medium",
  },
  {
    id: "py-07",
    prompt: "What does this print?",
    code: "fns = [lambda: i for i in range(3)]\nprint([f() for f in fns])",
    options: ["[0, 1, 2]", "[0, 0, 0]", "[1, 2, 3]", "[2, 2, 2]"],
    answer: 3,
    explain:
      "Closures look up `i` when they're called, not when they're created, and by then the loop has finished with `i == 2`. Bind it early with `lambda i=i: i`.",
    level: "medium",
  },
  {
    id: "py-08",
    prompt: "What does this print?",
    code: "a = [[0] * 2] * 2\na[0][0] = 1\nprint(a)",
    options: ["[[1, 0], [1, 0]]", "[[1, 0], [0, 0]]", "[[1, 1], [0, 0]]", "[[1, 1], [1, 1]]"],
    answer: 0,
    explain:
      "`* 2` on the outer list copies the reference, so both rows are the same inner list. Use `[[0] * 2 for _ in range(2)]` to get independent rows.",
    level: "medium",
  },
  {
    id: "py-09",
    prompt: "What does this print?",
    code: "g = (x * x for x in range(3))\nprint(sum(g), sum(g))",
    options: ["5 5", "0 5", "5 0", "14 0"],
    answer: 2,
    explain:
      "A generator can only be consumed once. The first `sum` uses up 0 + 1 + 4, so the second one sees nothing and returns 0.",
    level: "medium",
  },
  {
    id: "py-10",
    prompt: "What does this print?",
    code: 'words = ["pear", "fig", "apple"]\nprint(sorted(words, key=len))',
    options: [
      "['fig', 'pear', 'apple']",
      "['apple', 'fig', 'pear']",
      "['apple', 'pear', 'fig']",
      "[3, 4, 5]",
    ],
    answer: 0,
    explain:
      "`key=len` sorts the words by their length (3, 4, 5) but still returns the original words, not the keys.",
    level: "medium",
  },
  {
    id: "py-11",
    prompt: "What does this print?",
    code: "x = [1, 2, 3]\ny = x\ny += [4]\nprint(x)",
    options: ["[1, 2, 3]", "[4, 1, 2, 3]", "[[1, 2, 3], 4]", "[1, 2, 3, 4]"],
    answer: 3,
    explain:
      "`y = x` doesn't copy, and `+=` on a list extends it in place, so `x` sees the change. `y = y + [4]` would have built a new list instead.",
    level: "medium",
  },
  {
    id: "py-12",
    prompt: "What does this print?",
    code: 'class Dog:\n    tricks = []\n    def add(self, t):\n        self.tricks.append(t)\n\na, b = Dog(), Dog()\na.add("sit")\nprint(b.tricks)',
    options: ["[]", "['sit']", "It raises an AttributeError", "None"],
    answer: 1,
    explain:
      "`tricks` is a class attribute, so every instance shares one list. Create per-instance state in `__init__` with `self.tricks = []`.",
    level: "hard",
  },
  {
    id: "py-13",
    prompt: "What does this print?",
    code: 'def f():\n    try:\n        return "try"\n    finally:\n        return "finally"\n\nprint(f())',
    options: ["finally", "try", "try finally", "None"],
    answer: 0,
    explain:
      "The `finally` block always runs, and a `return` inside it replaces the pending return value from `try`.",
    level: "hard",
  },
  {
    id: "py-14",
    prompt: "What does this print?",
    code: 'class A:\n    def hi(self): return "A"\nclass B(A):\n    def hi(self): return "B" + super().hi()\nclass C(A):\n    def hi(self): return "C" + super().hi()\nclass D(B, C): pass\n\nprint(D().hi())',
    options: ["BA", "BACA", "BCA", "CBA"],
    answer: 2,
    explain:
      "`super()` follows the MRO of the actual instance, which for `D` is D, B, C, A. So B's `super()` call goes to C, not straight to A.",
    level: "hard",
  },
  {
    id: "py-15",
    prompt: "What happens when bump() is called?",
    code: "count = 0\n\ndef bump():\n    count += 1\n\nbump()",
    options: [
      "The global count becomes 1",
      "It raises an UnboundLocalError",
      "A local count becomes 1; the global stays 0",
      "It raises a SyntaxError when bump is defined",
    ],
    answer: 1,
    explain:
      "Assigning to `count` anywhere in the function makes it local, so `count += 1` reads it before it has a value. Add `global count` to modify the module variable.",
    level: "hard",
  },
];

export default questions;
