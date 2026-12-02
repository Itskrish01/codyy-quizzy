import {
  siCplusplus,
  siCss,
  siGit,
  siGo,
  siHtml5,
  siJavascript,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siRust,
  siTypescript,
} from "simple-icons";
import type { Question } from "./types";
import html from "./questions/html";
import css from "./questions/css";
import javascript from "./questions/javascript";
import typescript from "./questions/typescript";
import react from "./questions/react";
import sql from "./questions/sql";
import python from "./questions/python";
import java from "./questions/java";
import cpp from "./questions/cpp";
import go from "./questions/go";
import rust from "./questions/rust";
import git from "./questions/git";

export type Group = "Web" | "Languages" | "Data & tools";

export type Topic = {
  id: string;
  name: string;
  group: Group;
  blurb: string;
  /** Brand colour, used for the logo tile */
  color: string;
  /** SVG path of the logo, 24x24 viewBox */
  icon: string;
  /** Logo colour on top of the tile */
  ink: string;
  questions: Question[];
};

export const GROUPS: Group[] = ["Web", "Languages", "Data & tools"];

export const TOPICS: Topic[] = [
  { id: "html", name: "HTML", group: "Web", blurb: "Semantics, forms and the bits browsers quietly fix for you", color: "#E34F26", ink: "#fff", icon: siHtml5.path, questions: html },
  { id: "css", name: "CSS", group: "Web", blurb: "Cascade, specificity, flexbox, grid and modern selectors", color: "#663399", ink: "#fff", icon: siCss.path, questions: css },
  { id: "javascript", name: "JavaScript", group: "Web", blurb: "Closures, coercion, the event loop and other surprises", color: "#F7DF1E", ink: "#0b2b33", icon: siJavascript.path, questions: javascript },
  { id: "typescript", name: "TypeScript", group: "Web", blurb: "Narrowing, generics and what the compiler actually checks", color: "#3178C6", ink: "#fff", icon: siTypescript.path, questions: typescript },
  { id: "react", name: "React", group: "Web", blurb: "Hooks, rendering, keys and state that won't update", color: "#61DAFB", ink: "#0b2b33", icon: siReact.path, questions: react },
  { id: "python", name: "Python", group: "Languages", blurb: "Mutability, comprehensions and the classic default-argument trap", color: "#3776AB", ink: "#FFD43B", icon: siPython.path, questions: python },
  { id: "java", name: "Java", group: "Languages", blurb: "OOP, collections, records and what == really compares", color: "#E76F00", ink: "#fff", icon: siOpenjdk.path, questions: java },
  { id: "cpp", name: "C++", group: "Languages", blurb: "References, RAII, the STL and undefined behaviour", color: "#00599C", ink: "#fff", icon: siCplusplus.path, questions: cpp },
  { id: "go", name: "Go", group: "Languages", blurb: "Goroutines, channels, slices and nil interfaces", color: "#00ADD8", ink: "#fff", icon: siGo.path, questions: go },
  { id: "rust", name: "Rust", group: "Languages", blurb: "Ownership, borrowing, lifetimes and the borrow checker", color: "#B7410E", ink: "#fff", icon: siRust.path, questions: rust },
  { id: "sql", name: "SQL", group: "Data & tools", blurb: "Joins, grouping, NULLs and window functions", color: "#4169E1", ink: "#fff", icon: siPostgresql.path, questions: sql },
  { id: "git", name: "Git", group: "Data & tools", blurb: "Rebase, reset, stash and getting out of a mess", color: "#F05032", ink: "#fff", icon: siGit.path, questions: git },
];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);

export const TOTAL_QUESTIONS = TOPICS.reduce((n, t) => n + t.questions.length, 0);
