import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "java-01",
    prompt: "What does this print?",
    code: 'String a = "hi";\nString b = new String("hi");\nSystem.out.println(a == b);',
    options: ["true", "false", "It doesn't compile", "It throws a NullPointerException"],
    answer: 1,
    explain:
      "`==` compares object references, and `new String` always creates a separate object. Use `a.equals(b)` to compare contents.",
    level: "easy",
  },
  {
    id: "java-02",
    prompt: "What does this print?",
    code: "System.out.println(5 / 2);",
    options: ["2", "2.5", "3", "2.0"],
    answer: 0,
    explain:
      "Both operands are `int`, so Java does integer division and drops the fraction. Write `5 / 2.0` to get 2.5.",
    level: "easy",
  },
  {
    id: "java-03",
    prompt: "What does this print?",
    code: "int[] arr = new int[3];\nSystem.out.println(arr[1]);",
    options: ["null", "It throws an exception", "0", "It doesn't compile"],
    answer: 2,
    explain:
      "Array elements are always initialized to their type's default value, which is 0 for `int`.",
    level: "easy",
  },
  {
    id: "java-04",
    prompt: "What does this print?",
    code: 'System.out.println("1" + 2 + 3);',
    options: ["6", "15", "33", "123"],
    answer: 3,
    explain:
      "`+` is evaluated left to right, and once the left side is a String every following `+` is concatenation.",
    level: "easy",
  },
  {
    id: "java-05",
    prompt: "Which of these collections never stores duplicate elements?",
    options: ["ArrayList", "HashSet", "LinkedList", "ArrayDeque"],
    answer: 1,
    explain:
      "A `Set` holds each element at most once (based on `equals`/`hashCode`). Lists and deques happily store duplicates.",
    level: "easy",
  },
  {
    id: "java-06",
    prompt: "What does this print?",
    code: 'System.out.println(1 + 2 + "3" + 4 + 5);',
    options: ["15", "12345", "3345", "339"],
    answer: 2,
    explain:
      "Evaluation is left to right: `1 + 2` is numeric addition (3), then hitting the String switches everything after it to concatenation.",
    level: "medium",
  },
  {
    id: "java-07",
    prompt: "What does this print?",
    code: 'Object o = 42;\nString s = switch (o) {\n    case Integer i when i > 40 -> "big";\n    case Integer i -> "int";\n    default -> "other";\n};\nSystem.out.println(s);',
    options: ["big", "int", "other", "It doesn't compile"],
    answer: 0,
    explain:
      "Java 21 pattern matching for switch tests cases top to bottom, and the guarded `case Integer i when i > 40` matches 42 first.",
    level: "medium",
  },
  {
    id: "java-08",
    prompt: "What happens when this runs?",
    code: "List<Integer> list = List.of(1, 2, 3);\nlist.add(4);",
    options: [
      "The list becomes [1, 2, 3, 4]",
      "It fails to compile",
      "add returns false and nothing changes",
      "It throws UnsupportedOperationException",
    ],
    answer: 3,
    explain:
      "`List.of` returns an unmodifiable list, so any mutating call throws at runtime. Wrap it in `new ArrayList<>(...)` if you need to change it.",
    level: "medium",
  },
  {
    id: "java-09",
    prompt: "For `record Point(int x, int y) {}`, which accessor method does the compiler generate for x?",
    options: ["x()", "getX()", "readX()", "get_x()"],
    answer: 0,
    explain:
      "Records generate accessors named exactly after their components, so it's `p.x()`, not the JavaBeans-style `getX()`.",
    level: "medium",
  },
  {
    id: "java-10",
    prompt: "A class overrides equals() but not hashCode(). What is the most likely problem?",
    options: [
      "The class no longer compiles",
      "HashSet and HashMap may fail to find equal objects",
      "ArrayList.contains ignores the new equals()",
      "Collections.sort throws on these objects",
    ],
    answer: 1,
    explain:
      "Hash-based collections check `hashCode` first, so two \"equal\" objects with different hash codes land in different buckets and lookups miss.",
    level: "medium",
  },
  {
    id: "java-11",
    prompt: "What does this print?",
    code: "System.out.println('a' + 1);",
    options: ["b", "a1", "98", "It doesn't compile"],
    answer: 2,
    explain:
      "A `char` plus an `int` is numeric promotion, not concatenation: 'a' is 97, so the result is the int 98.",
    level: "medium",
  },
  {
    id: "java-12",
    prompt: "What does f() return?",
    code: "static int f() {\n    int x = 1;\n    try {\n        return x;\n    } finally {\n        x = 2;\n    }\n}",
    options: ["2", "It doesn't compile", "0", "1"],
    answer: 3,
    explain:
      "The return value is captured when `return x` runs. Changing the local `x` in `finally` afterwards doesn't affect what's returned.",
    level: "hard",
  },
  {
    id: "java-13",
    prompt: "What does this print?",
    code: "List<Integer> list = new ArrayList<>(List.of(10, 20, 30));\nlist.remove(1);\nSystem.out.println(list);",
    options: ["[10, 30]", "[20, 30]", "[10, 20, 30]", "[10, 20]"],
    answer: 0,
    explain:
      "With an `int` argument, overload resolution picks `remove(int index)`, so the element at index 1 goes. Use `remove(Integer.valueOf(1))` to remove by value.",
    level: "hard",
  },
  {
    id: "java-14",
    prompt: "What does p(null) print?",
    code: 'static void p(Object o) { System.out.println("Object"); }\nstatic void p(String s) { System.out.println("String"); }\n\np(null);',
    options: ["Object", "It doesn't compile: ambiguous call", "String", "It throws a NullPointerException"],
    answer: 2,
    explain:
      "`null` fits both overloads, and Java picks the most specific one. `String` is a subtype of `Object`, so `p(String)` wins.",
    level: "hard",
  },
  {
    id: "java-15",
    prompt: "What does this print?",
    code: "List<String> a = new ArrayList<>();\nList<Integer> b = new ArrayList<>();\nSystem.out.println(a.getClass() == b.getClass());",
    options: ["false", "true", "It doesn't compile", "It throws a ClassCastException"],
    answer: 1,
    explain:
      "Generics are erased at runtime, so both objects are plain `ArrayList` instances and share the same `Class` object.",
    level: "hard",
  },
];

export default questions;
