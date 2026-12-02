import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "ts-01",
    level: "easy",
    prompt: "What type does TypeScript infer for greeting?",
    code: "const greeting = \"hello\";",
    options: ["string", "\"hello\"", "String", "any"],
    answer: 1,
    explain:
      "A const can never be reassigned, so TypeScript keeps the literal type \"hello\". With let it would widen to string.",
  },
  {
    id: "ts-02",
    level: "easy",
    prompt: "With strict mode on, what is the type of age?",
    code: "type User = { name: string; age?: number };\ndeclare const user: User;\nconst age = user.age;",
    options: ["number", "number | null", "number | undefined", "any"],
    answer: 2,
    explain:
      "An optional property might be missing, so reading it gives number | undefined. Handle the undefined case before doing maths with it.",
  },
  {
    id: "ts-03",
    level: "easy",
    prompt: "Given let value: unknown, which line is a compile error?",
    options: [
      "value = 42;",
      "const copy: unknown = value;",
      "if (typeof value === \"string\") {}",
      "value.toUpperCase();",
    ],
    answer: 3,
    explain:
      "unknown accepts any value but lets you do nothing with it until you narrow it, for example with typeof. any would have allowed the call.",
  },
  {
    id: "ts-04",
    level: "easy",
    prompt: "Why does this fail to compile?",
    code: "function format(x: string | number) {\n  return x.toFixed(2);\n}",
    options: [
      "toFixed doesn't exist on the string part of the union",
      "Functions with union parameters need a return type",
      "toFixed only accepts a number literal argument",
      "Union types can't be used for parameters",
    ],
    answer: 0,
    explain:
      "You can only use members that exist on every type in a union. Narrow first with typeof x === \"number\".",
  },
  {
    id: "ts-05",
    level: "easy",
    prompt: "Which modifier makes assigning to x after creation a compile error?",
    code: "type Point = { ____ x: number };",
    options: ["const", "final", "readonly", "sealed"],
    answer: 2,
    explain:
      "readonly turns assignments to the property into compile errors. It's compile-time only: nothing is frozen at runtime.",
  },
  {
    id: "ts-06",
    level: "medium",
    prompt: "What is Keys?",
    code: "type Keys = keyof { id: number; name: string };",
    options: ["string", "number | string", "[\"id\", \"name\"]", "\"id\" | \"name\""],
    answer: 3,
    explain:
      "keyof produces a union of an object type's property names as string literal types.",
  },
  {
    id: "ts-07",
    level: "medium",
    prompt: "What is Role?",
    code: "const roles = [\"admin\", \"editor\"] as const;\ntype Role = (typeof roles)[number];",
    options: ["string", "string[]", "\"admin\" | \"editor\"", "readonly [\"admin\", \"editor\"]"],
    answer: 2,
    explain:
      "as const makes the array a readonly tuple of literals, and indexing it with number gives the union of its element types.",
  },
  {
    id: "ts-08",
    level: "medium",
    prompt: "Which lines fail to compile?",
    code: "type Point = { x: number };\nconst raw = { x: 1, y: 2 };\n\nconst a: Point = { x: 1, y: 2 }; // line A\nconst b: Point = raw;            // line B",
    options: ["Only line A", "Only line B", "Both lines", "Neither line"],
    answer: 0,
    explain:
      "Excess property checks only apply to fresh object literals. raw has everything Point needs, so assigning it structurally is fine.",
  },
  {
    id: "ts-09",
    level: "medium",
    prompt: "Which call is a compile error?",
    code: "function len<T extends { length: number }>(v: T) {\n  return v.length;\n}",
    options: ["len(\"hello\")", "len([1, 2, 3])", "len({ length: 5 })", "len(42)"],
    answer: 3,
    explain:
      "The constraint requires a length: number property. Strings, arrays and that object all have one; number doesn't.",
  },
  {
    id: "ts-10",
    level: "medium",
    prompt: "What is Handler?",
    code: "type Handler = `on${Capitalize<\"click\" | \"focus\">}`;",
    options: ["\"onclick\" | \"onfocus\"", "\"onClick\" | \"onFocus\"", "\"onClickFocus\"", "string"],
    answer: 1,
    explain:
      "Template literal types distribute over unions, producing one string literal per member, and Capitalize uppercases the first letter.",
  },
  {
    id: "ts-11",
    level: "medium",
    prompt: "What is Busy?",
    code: "type Status = \"idle\" | \"loading\" | \"error\";\ntype Busy = Exclude<Status, \"idle\">;",
    options: ["\"loading\" | \"error\"", "\"idle\"", "Status", "never"],
    answer: 0,
    explain:
      "Exclude removes the union members assignable to the second type. Extract does the opposite and would give \"idle\".",
  },
  {
    id: "ts-12",
    level: "hard",
    prompt: "What is R?",
    code: "type ToArray<T> = T extends any ? T[] : never;\ntype R = ToArray<string | number>;",
    options: ["(string | number)[]", "never", "[string, number]", "string[] | number[]"],
    answer: 3,
    explain:
      "A conditional type on a bare type parameter distributes over unions, so it runs once per member. Wrap it as [T] extends [any] to get (string | number)[].",
  },
  {
    id: "ts-13",
    level: "hard",
    prompt: "What is the type of config.port?",
    code: "const config = {\n  port: 3000,\n  host: \"localhost\",\n} satisfies Record<string, string | number>;",
    options: ["string | number", "number", "3000", "unknown"],
    answer: 1,
    explain:
      "satisfies checks the value against the type without changing what's inferred, so port stays number. A type annotation would have widened it to string | number.",
  },
  {
    id: "ts-14",
    level: "hard",
    prompt: "What are A and B?",
    code: "type Unwrap<T> = T extends Promise<infer U> ? U : T;\ntype A = Unwrap<Promise<string[]>>;\ntype B = Unwrap<number>;",
    options: ["string[] and number", "Promise<string[]> and number", "string and never", "string[] and never"],
    answer: 0,
    explain:
      "infer U captures the promise's value type when T matches, and the false branch returns T unchanged. The built-in Awaited<T> works the same way, recursively.",
  },
  {
    id: "ts-15",
    level: "hard",
    prompt: "What does the compiler do with this code?",
    code: "type Shape = \"circle\" | \"square\" | \"triangle\";\nfunction sides(s: Shape) {\n  switch (s) {\n    case \"circle\": return 0;\n    case \"square\": return 4;\n    default: { const check: never = s; return check; }\n  }\n}",
    options: [
      "Compiles fine, since default is unreachable",
      "Errors, because s can still be \"triangle\" there",
      "Errors, because a const can't have type never",
      "Compiles, but check is inferred as any",
    ],
    answer: 1,
    explain:
      "In default, s narrows to the unhandled \"triangle\", which isn't assignable to never. This pattern turns a forgotten case into a compile error.",
  },
];

export default questions;
