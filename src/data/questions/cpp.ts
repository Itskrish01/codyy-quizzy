import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "cpp-01",
    prompt: "What does this print?",
    code: 'int a = 5;\nint b = a++;\nstd::cout << a << " " << b;',
    options: ["5 6", "6 6", "6 5", "5 5"],
    answer: 2,
    explain:
      "Post-increment returns the old value and then bumps the variable, so `b` gets 5 and `a` ends up as 6.",
    level: "easy",
  },
  {
    id: "cpp-02",
    prompt: "What does this print?",
    code: "int a = 1;\nint& r = a;\nr = 5;\nstd::cout << a;",
    options: ["5", "1", "It doesn't compile", "The address of a"],
    answer: 0,
    explain:
      "A reference is just another name for the same object, so assigning through `r` changes `a`.",
    level: "easy",
  },
  {
    id: "cpp-03",
    prompt: "What does this print?",
    code: "void inc(int n) { n++; }\n\nint main() {\n    int x = 1;\n    inc(x);\n    std::cout << x;\n}",
    options: ["2", "0", "It doesn't compile", "1"],
    answer: 3,
    explain:
      "`inc` takes its parameter by value, so it increments a copy. Declare it as `int& n` to modify the caller's variable.",
    level: "easy",
  },
  {
    id: "cpp-04",
    prompt: "Which literal has type std::nullptr_t and converts to any pointer type, but not to int?",
    options: ["NULL", "nullptr", "0", "(void*)0"],
    answer: 1,
    explain:
      "`nullptr` was added in C++11 so null pointers stop being confused with the integer 0, which matters for overload resolution.",
    level: "easy",
  },
  {
    id: "cpp-05",
    prompt: "What type is x deduced as?",
    code: "auto x = 5 / 2.0;",
    options: ["int", "float", "double", "long"],
    answer: 2,
    explain:
      "`2.0` is a `double` literal, so the int is converted and the result is `double` (2.5).",
    level: "easy",
  },
  {
    id: "cpp-06",
    prompt: "What does this print?",
    code: 'std::vector<int> a(3, 7);\nstd::vector<int> b{3, 7};\nstd::cout << a.size() << " " << b.size();',
    options: ["3 2", "3 3", "2 2", "2 3"],
    answer: 0,
    explain:
      "Parentheses call the (count, value) constructor, giving three 7s. Braces prefer the initializer_list constructor, giving the two elements 3 and 7.",
    level: "medium",
  },
  {
    id: "cpp-07",
    prompt: "What does show(Derived{}) print?",
    code: 'struct Base {\n    virtual std::string name() const { return "Base"; }\n};\nstruct Derived : Base {\n    std::string name() const override { return "Derived"; }\n};\n\nvoid show(Base b) { std::cout << b.name(); }',
    options: ["Derived", "Base", "BaseDerived", "It doesn't compile"],
    answer: 1,
    explain:
      "Passing by value copies only the `Base` part of the object (slicing), so virtual dispatch sees a real `Base`. Take `const Base&` to keep polymorphism.",
    level: "medium",
  },
  {
    id: "cpp-08",
    prompt: "What happens with this code?",
    code: "auto p = std::make_unique<int>(5);\nauto q = p;",
    options: [
      "p and q share ownership of the int",
      "q gets its own deep copy of the int",
      "p is moved into q and becomes null",
      "It doesn't compile",
    ],
    answer: 3,
    explain:
      "`unique_ptr` has a deleted copy constructor because ownership must stay unique. Transfer it explicitly with `auto q = std::move(p);`.",
    level: "medium",
  },
  {
    id: "cpp-09",
    prompt: "What is the result of delete p here?",
    code: "struct Base { ~Base() {} };\nstruct Derived : Base { std::string data; };\n\nBase* p = new Derived;\ndelete p;",
    options: [
      "Undefined behavior",
      "Both destructors run correctly",
      "It doesn't compile",
      "Only ~Base runs, which is safe",
    ],
    answer: 0,
    explain:
      "Deleting a derived object through a base pointer is undefined behavior unless the base destructor is `virtual`.",
    level: "medium",
  },
  {
    id: "cpp-10",
    prompt: "What does this print?",
    code: 'std::map<std::string, int> m;\nif (m["x"] == 0) {}\nstd::cout << m.size();',
    options: ["0", "It throws std::out_of_range", "1", "It doesn't compile"],
    answer: 2,
    explain:
      "`operator[]` inserts a value-initialized entry when the key is missing, even if you only read it. Use `find` or `contains` to check without inserting.",
    level: "medium",
  },
  {
    id: "cpp-11",
    prompt: "What does this print?",
    code: "std::vector<int> v{1, 2, 3};\nfor (auto x : v) x *= 2;\nstd::cout << v[0] + v[1] + v[2];",
    options: ["12", "6", "It doesn't compile", "24"],
    answer: 1,
    explain:
      "`auto x` copies each element, so the vector is never modified. Use `auto& x` to change the elements in place.",
    level: "medium",
  },
  {
    id: "cpp-12",
    prompt: "What does this print?",
    code: "unsigned int a = 1;\nint b = -1;\nstd::cout << (b < a);",
    options: ["1", "-1", "It doesn't compile", "0"],
    answer: 3,
    explain:
      "Mixing `int` and `unsigned int` converts the int to unsigned, so -1 becomes a huge value and the comparison is false. C++20's `std::cmp_less` avoids this trap.",
    level: "hard",
  },
  {
    id: "cpp-13",
    prompt: "What's the bug?",
    code: "std::vector<int> v{1, 2, 3};\nint& first = v[0];\nv.push_back(4);\nstd::cout << first;",
    options: [
      "push_back may reallocate, leaving first dangling",
      "References to vector elements are not allowed",
      "push_back inserts at the front, so first is 4",
      "v[0] returns a copy, so first binds a temporary",
    ],
    answer: 0,
    explain:
      "If `push_back` needs more capacity it moves the elements to new storage, invalidating existing references, and reading `first` is then undefined behavior.",
    level: "hard",
  },
  {
    id: "cpp-14",
    prompt: "What happens with this C++20 code?",
    code: "consteval int square(int n) { return n * n; }\n\nint x = 3;\nint y = square(x);",
    options: [
      "y is computed at runtime",
      "y is computed at compile time",
      "It doesn't compile",
      "square is silently treated as constexpr",
    ],
    answer: 2,
    explain:
      "A `consteval` function must be evaluated at compile time, and `x` isn't a constant expression. With `constexpr` instead, this would just run at runtime.",
    level: "hard",
  },
  {
    id: "cpp-15",
    prompt: "What does s contain after this runs?",
    code: 'const std::string s = "hi";\nstd::string t = std::move(s);',
    options: [
      "An empty string, since it was moved from",
      "\"hi\", because the const string was copied",
      "Nothing: moving from a const doesn't compile",
      "An unspecified value",
    ],
    answer: 1,
    explain:
      "`std::move` is just a cast, and a `const` rvalue can't bind to the move constructor, so the copy constructor is chosen and `s` is untouched.",
    level: "hard",
  },
];

export default questions;
