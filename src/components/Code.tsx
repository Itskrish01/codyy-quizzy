import { Fragment, useMemo } from "react";

/*
 * A small syntax colourer for quiz snippets. It doesn't try to be a parser:
 * it picks out comments, strings, numbers, keywords and a few language-specific
 * bits, which is plenty for ten-line snippets and keeps the bundle tiny.
 */

const KEYWORDS: Record<string, string> = {
  js: "const let var function return if else for while do of in new class extends super this typeof instanceof await async yield import export from default try catch finally throw switch case break continue null undefined true false void delete static get set",
  ts: "type interface enum implements keyof readonly as satisfies infer never unknown any string number boolean declare namespace public private protected abstract",
  python: "def return if elif else for while in not and or is None True False class import from as with try except finally raise lambda yield pass break continue global nonlocal async await print len range self",
  java: "public private protected static final void class interface extends implements new return if else for while do switch case break continue try catch finally throw throws int long double float boolean char byte short String var record this super null true false import package",
  cpp: "int long double float bool char void auto const constexpr static struct class public private protected virtual override return if else for while do switch case break continue new delete nullptr true false template typename using namespace std include sizeof unsigned",
  go: "package import func return if else for range go chan select defer var const type struct interface map make new nil true false switch case break continue default fallthrough string int error any",
  rust: "fn let mut const static struct enum impl trait pub use mod match if else loop while for in return self Self move ref where as true false Some None Ok Err String Vec Box",
  sql: "SELECT FROM WHERE AND OR NOT NULL IS IN AS JOIN LEFT RIGHT INNER OUTER FULL ON GROUP BY ORDER HAVING LIMIT OFFSET DISTINCT COUNT SUM AVG MIN MAX INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX PRIMARY KEY UNION ALL OVER PARTITION ROW_NUMBER RANK CASE WHEN THEN ELSE END WITH COALESCE LIKE BETWEEN EXISTS DESC ASC",
  git: "git commit push pull fetch merge rebase reset revert checkout switch restore branch stash log diff add status cherry-pick tag clone init reflog origin main HEAD",
};

const LANG: Record<string, string[]> = {
  javascript: ["js"], react: ["js"], typescript: ["js", "ts"], python: ["python"], java: ["java"],
  cpp: ["cpp"], go: ["go"], rust: ["rust"], sql: ["sql"], git: ["git"], html: [], css: [],
};

const COMMENT: Record<string, string> = {
  python: "#[^\\n]*", git: "#[^\\n]*", sql: "--[^\\n]*", html: "<!--[\\s\\S]*?-->", css: "\\/\\*[\\s\\S]*?\\*\\/",
};

type Tok = { t: string; c?: string };

function tokenize(code: string, topic: string): Tok[] {
  const words = new Set((LANG[topic] ?? ["js"]).flatMap((l) => KEYWORDS[l].split(" ")));
  const comment = COMMENT[topic] ?? "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/";
  const parts = [
    `(?<comment>${comment})`,
    `(?<string>"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\`(?:\\\\.|[^\`\\\\])*\`)`,
    topic === "html" ? `(?<tag></?[a-zA-Z][\\w-]*|/?>)|(?<attr>[\\w-]+(?==))` : "",
    topic === "css" ? `(?<prop>[\\w-]+(?=\\s*:[^:]))|(?<sel>[.#:]{1,2}[\\w-]+|@[\\w-]+)` : "",
    `(?<num>\\b\\d+(?:\\.\\d+)?\\b)`,
    `(?<word>[A-Za-z_][\\w-]*|[A-Za-z_]\\w*)`,
  ].filter(Boolean);
  const re = new RegExp(parts.join("|"), "g");
  const out: Tok[] = [];
  let last = 0;
  for (const m of code.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ t: code.slice(last, i) });
    const g = m.groups ?? {};
    const text = m[0];
    let c: string | undefined;
    if (g.comment) c = "text-[#7fa9b3] italic";
    else if (g.string) c = "text-[#a6f4c5]";
    else if (g.tag || g.sel) c = "text-[#ff9fb2]";
    else if (g.attr || g.prop) c = "text-[#9fe3ff]";
    else if (g.num) c = "text-[#ffcf7a]";
    else if (g.word) {
      if (words.has(text) || (topic === "sql" && words.has(text.toUpperCase()))) c = "text-[#ff9fb2] font-semibold";
      else if (/^[A-Z][a-z]/.test(text)) c = "text-[#ffe38a]";
      else if (code[i + text.length] === "(") c = "text-[#9fe3ff]";
    }
    out.push({ t: text, c });
    last = i + text.length;
  }
  if (last < code.length) out.push({ t: code.slice(last) });
  return out;
}

const Code = ({ code, topic }: { code: string; topic: string }) => {
  const tokens = useMemo(() => tokenize(code, topic), [code, topic]);
  return (
    <div className="relative overflow-hidden rounded-xl border-[2.5px] border-ink bg-[#0b2b33] shadow-block-sm">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2">
        <span className="size-2.5 rounded-full bg-[#ff6b6b]" />
        <span className="size-2.5 rounded-full bg-[#ffd166]" />
        <span className="size-2.5 rounded-full bg-[#06d6a0]" />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 text-left font-mono text-[13px] leading-relaxed text-[#e6fbff] sm:text-sm">
        <code>
          {tokens.map((tok, i) =>
            tok.c ? (
              <span key={i} className={tok.c}>
                {tok.t}
              </span>
            ) : (
              <Fragment key={i}>{tok.t}</Fragment>
            ),
          )}
        </code>
      </pre>
    </div>
  );
};

export default Code;
