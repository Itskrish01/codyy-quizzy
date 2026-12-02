import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "sql-01",
    level: "easy",
    prompt: "Which clause filters groups after GROUP BY has aggregated them?",
    options: ["WHERE", "HAVING", "FILTER", "ON"],
    answer: 1,
    explain:
      "WHERE filters rows before grouping; HAVING filters the groups afterwards, so it can use aggregates like COUNT(*) > 5.",
  },
  {
    id: "sql-02",
    level: "easy",
    prompt: "users has several rows with a NULL email. What does this query return?",
    code: "SELECT * FROM users WHERE email = NULL;",
    options: ["No rows", "Only the rows with a NULL email", "Every row", "A syntax error"],
    answer: 0,
    explain:
      "Comparing anything to NULL with = gives NULL (unknown), which WHERE treats as not true. Use email IS NULL.",
  },
  {
    id: "sql-03",
    level: "easy",
    prompt: "Which join returns every row from the left table, with NULLs where there's no match on the right?",
    options: ["INNER JOIN", "RIGHT JOIN", "LEFT JOIN", "CROSS JOIN"],
    answer: 2,
    explain:
      "A LEFT (OUTER) JOIN keeps all left rows and fills the right side's columns with NULL when nothing matches.",
  },
  {
    id: "sql-04",
    level: "easy",
    prompt: "With ORDER BY created_at and no ASC or DESC, how are rows sorted?",
    options: ["Ascending", "Descending", "In insertion order", "Unsorted unless there's an index"],
    answer: 0,
    explain: "ASC is the default sort direction. Add DESC to get newest first.",
  },
  {
    id: "sql-05",
    level: "easy",
    prompt: "What does a PRIMARY KEY constraint guarantee about a column?",
    options: [
      "Values auto-increment starting from 1",
      "Values are unique but may be NULL",
      "Values are indexed but may repeat",
      "Values are unique and never NULL",
    ],
    answer: 3,
    explain:
      "A primary key is UNIQUE plus NOT NULL. Auto-incrementing is a separate feature, such as an identity column.",
  },
  {
    id: "sql-06",
    level: "medium",
    prompt: "users has 5 rows, and 2 of them have a NULL email. What does this return?",
    code: "SELECT COUNT(*), COUNT(email) FROM users;",
    options: ["5, 5", "3, 3", "5, 3", "3, 5"],
    answer: 2,
    explain:
      "COUNT(*) counts rows, while COUNT(column) skips NULLs in that column.",
  },
  {
    id: "sql-07",
    level: "medium",
    prompt: "Users with no paid orders are missing from the results. Why?",
    code: "SELECT u.name, o.id\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid';",
    options: [
      "LEFT JOIN drops left rows that have no match",
      "o.status must be compared with IS, not =",
      "LEFT JOIN can't be combined with a WHERE clause",
      "WHERE rejects the rows where o.status is NULL",
    ],
    answer: 3,
    explain:
      "Unmatched users get NULL for o.status, which fails the WHERE, so it acts like an INNER JOIN. Move the condition into the ON clause to keep them.",
  },
  {
    id: "sql-08",
    level: "medium",
    prompt: "In PostgreSQL, what happens when you run this?",
    code: "SELECT price * qty AS total\nFROM items\nWHERE total > 100;",
    options: [
      "Rows with a total over 100 are returned",
      "total is treated as NULL, so no rows match",
      "It works only if total is also in GROUP BY",
      "Error: column \"total\" does not exist",
    ],
    answer: 3,
    explain:
      "WHERE is evaluated before SELECT, so the alias doesn't exist yet. Repeat the expression or move the query into a subquery or CTE.",
  },
  {
    id: "sql-09",
    level: "medium",
    prompt: "In PostgreSQL, how many rows does this return?",
    code: "SELECT 1\nUNION\nSELECT 1\nUNION\nSELECT 2;",
    options: ["3", "2", "1", "An error, because there's no FROM"],
    answer: 1,
    explain:
      "UNION removes duplicate rows; UNION ALL keeps them and would return 3. Prefer UNION ALL when you know there are no duplicates, since it skips that work.",
  },
  {
    id: "sql-10",
    level: "medium",
    prompt: "employees has columns id (primary key), department and name. In PostgreSQL, what happens?",
    code: "SELECT department, name, COUNT(*)\nFROM employees\nGROUP BY department;",
    options: [
      "One row per department, with an arbitrary name",
      "One row per employee, with a count of 1",
      "An error: name must be in GROUP BY or an aggregate",
      "One row per department, with name set to NULL",
    ],
    answer: 2,
    explain:
      "Each department has many names, and PostgreSQL won't pick one for you. Add name to GROUP BY or aggregate it, e.g. string_agg(name, ', ').",
  },
  {
    id: "sql-11",
    level: "medium",
    prompt: "In PostgreSQL, what does this return?",
    code: "SELECT 5 / 2;",
    options: ["2", "2.5", "3", "2.5000000000000000"],
    answer: 0,
    explain:
      "Both operands are integers, so PostgreSQL does integer division and truncates toward zero. Make one side numeric, e.g. 5 / 2.0.",
  },
  {
    id: "sql-12",
    level: "hard",
    prompt: "banned.user_id contains the values 7 and NULL. What does this return?",
    code: "SELECT name FROM users\nWHERE id NOT IN (SELECT user_id FROM banned);",
    options: [
      "Every user except user 7",
      "No rows at all",
      "Every user, including user 7",
      "An error about NULL in a subquery",
    ],
    answer: 1,
    explain:
      "id NOT IN (7, NULL) means id <> 7 AND id <> NULL, and the second part is never true. Use NOT EXISTS, or filter NULLs out of the subquery.",
  },
  {
    id: "sql-13",
    level: "hard",
    prompt: "scores holds 100, 90, 90 and 80. What ranks come out, highest score first?",
    code: "SELECT score, RANK() OVER (ORDER BY score DESC)\nFROM scores;",
    options: ["1, 2, 3, 4", "1, 2, 2, 3", "1, 2, 2, 4", "1, 1, 2, 3"],
    answer: 2,
    explain:
      "RANK gives ties the same number and then skips ahead, so 80 is 4th. DENSE_RANK would give 1, 2, 2, 3 and ROW_NUMBER 1, 2, 3, 4.",
  },
  {
    id: "sql-14",
    level: "hard",
    prompt: "In PostgreSQL, why can't this query use users_email_idx?",
    code: "CREATE INDEX users_email_idx ON users (email);\n\nSELECT * FROM users\nWHERE lower(email) = 'ann@example.com';",
    options: [
      "The index is on email, not the expression lower(email)",
      "B-tree indexes can't be used for text equality checks",
      "Indexes are never used when the query uses SELECT *",
      "Calling lower() takes a lock that blocks index scans",
    ],
    answer: 0,
    explain:
      "A plain index stores raw email values, so it can't answer a lookup on lower(email). Create an expression index: CREATE INDEX ON users (lower(email)).",
  },
  {
    id: "sql-15",
    level: "hard",
    prompt: "In PostgreSQL, where do rows with a NULL score appear?",
    code: "SELECT score FROM results\nORDER BY score DESC;",
    options: ["Last", "First", "They're left out", "Where they were inserted"],
    answer: 1,
    explain:
      "PostgreSQL sorts NULL as larger than any value, so NULLs come last with ASC and first with DESC. Add NULLS LAST to change that.",
  },
];

export default questions;
