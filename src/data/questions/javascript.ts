import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "js-01",
    level: "easy",
    prompt: "What does this log?",
    code: "console.log(typeof null);",
    options: ["null", "object", "undefined", "symbol"],
    answer: 1,
    explain:
      "It's a bug from the first version of JavaScript that can't be fixed without breaking the web. Check for null with value === null.",
  },
  {
    id: "js-02",
    level: "easy",
    prompt: "What does this log?",
    code: "console.log(0.1 + 0.2 === 0.3);",
    options: ["false", "true", "0.30000000000000004", "NaN"],
    answer: 0,
    explain:
      "Numbers are binary floating point, so 0.1 + 0.2 is actually 0.30000000000000004. Compare with a tolerance like Number.EPSILON instead.",
  },
  {
    id: "js-03",
    level: "easy",
    prompt: "What does this log?",
    code: "const nums = [1];\nnums.push(2);\nconsole.log(nums);",
    options: ["[1, 2]", "[1]", "TypeError: Assignment to constant variable.", "SyntaxError"],
    answer: 0,
    explain:
      "const stops you reassigning the variable, not mutating the value it points to. Use Object.freeze if you need the array itself to be immutable.",
  },
  {
    id: "js-04",
    level: "easy",
    prompt: "What does this log?",
    code: "console.log(3 + 4 + \"5\");",
    options: ["12", "345", "75", "NaN"],
    answer: 2,
    explain:
      "+ is evaluated left to right: 3 + 4 is the number 7, then 7 + \"5\" concatenates to the string \"75\".",
  },
  {
    id: "js-05",
    level: "easy",
    prompt: "What does this log?",
    code: "console.log(\"5\" == 5, \"5\" === 5);",
    options: ["true true", "false false", "false true", "true false"],
    answer: 3,
    explain:
      "== converts the string to a number before comparing, while === also requires the same type. Prefer === to avoid surprises.",
  },
  {
    id: "js-06",
    level: "medium",
    prompt: "What does this log?",
    code: "for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i));\n}",
    options: ["0 1 2", "3 3 3", "2 2 2", "0 0 0"],
    answer: 1,
    explain:
      "var is function-scoped, so all three callbacks share one i, which is 3 by the time they run. With let, each iteration gets its own binding and you get 0 1 2.",
  },
  {
    id: "js-07",
    level: "medium",
    prompt: "In what order are the numbers logged?",
    code: "console.log(1);\nsetTimeout(() => console.log(2));\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);",
    options: ["1 2 3 4", "1 4 2 3", "1 4 3 2", "1 3 4 2"],
    answer: 2,
    explain:
      "Synchronous code runs first (1, 4). Then the microtask queue, which holds promise callbacks, drains before the next timer task runs.",
  },
  {
    id: "js-08",
    level: "medium",
    prompt: "What does this log?",
    code: "console.log([10, 1, 2].sort());",
    options: ["[1, 2, 10]", "[10, 2, 1]", "[2, 1, 10]", "[1, 10, 2]"],
    answer: 3,
    explain:
      "Without a compare function, sort converts elements to strings and compares them, and \"10\" comes before \"2\". Use sort((a, b) => a - b) for numbers.",
  },
  {
    id: "js-09",
    level: "medium",
    prompt: "What does this log?",
    code: "const a = 0 || \"default\";\nconst b = 0 ?? \"default\";\nconsole.log(a, b);",
    options: ["default 0", "0 default", "default default", "0 0"],
    answer: 0,
    explain:
      "|| falls back on any falsy value, including 0. ?? only falls back on null or undefined, so it keeps the 0.",
  },
  {
    id: "js-10",
    level: "medium",
    prompt: "What does this log?",
    code: "const a = { user: { name: \"Ann\" } };\nconst b = { ...a };\nb.user.name = \"Bob\";\nconsole.log(a.user.name);",
    options: ["Ann", "Bob", "undefined", "TypeError"],
    answer: 1,
    explain:
      "Spread makes a shallow copy, so a.user and b.user are the same object. Use structuredClone for a deep copy.",
  },
  {
    id: "js-11",
    level: "medium",
    prompt: "What happens when this runs?",
    code: "console.log(x);\nlet x = 1;",
    options: ["It logs undefined", "It logs 1", "It throws a ReferenceError", "It logs null"],
    answer: 2,
    explain:
      "let declarations are hoisted but stay in the temporal dead zone until their line runs. Only var would give you undefined here.",
  },
  {
    id: "js-12",
    level: "hard",
    prompt: "This code runs as an ES module. What happens?",
    code: "const counter = {\n  count: 0,\n  inc() { return ++this.count; },\n};\nconst inc = counter.inc;\nconsole.log(inc());",
    options: ["It throws a TypeError", "It logs 1", "It logs NaN", "It logs undefined"],
    answer: 0,
    explain:
      "Calling inc on its own loses the receiver, and modules are strict, so this is undefined and reading this.count throws. Use counter.inc.bind(counter).",
  },
  {
    id: "js-13",
    level: "hard",
    prompt: "What does this log?",
    code: "const arr = [NaN];\nconsole.log(arr.includes(NaN), arr.indexOf(NaN));",
    options: ["true 0", "false -1", "false 0", "true -1"],
    answer: 3,
    explain:
      "includes uses SameValueZero, which treats NaN as equal to itself. indexOf uses strict equality, and NaN === NaN is false.",
  },
  {
    id: "js-14",
    level: "hard",
    prompt: "What does this log?",
    code: "function f() {\n  try {\n    return \"try\";\n  } finally {\n    return \"finally\";\n  }\n}\nconsole.log(f());",
    options: ["try", "finally", "undefined", "SyntaxError"],
    answer: 1,
    explain:
      "finally always runs, and a return inside it overrides the one from try. That's why returning from finally is almost always a bug.",
  },
  {
    id: "js-15",
    level: "hard",
    prompt: "What does this log in Node.js?",
    code: "const arr = new Array(3).map(() => 0);\nconsole.log(arr);",
    options: ["[ 0, 0, 0 ]", "[ undefined, undefined, undefined ]", "[]", "[ <3 empty items> ]"],
    answer: 3,
    explain:
      "new Array(3) creates three holes, and map skips holes, so nothing gets filled. Use Array.from({ length: 3 }, () => 0) or new Array(3).fill(0).",
  },
];

export default questions;
