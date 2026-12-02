import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "css-01",
    level: "easy",
    prompt: "How wide is .box on screen, from outer border edge to outer border edge?",
    code: ".box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n}",
    options: ["250px", "240px", "200px", "210px"],
    answer: 2,
    explain:
      "With border-box, width includes padding and border, so the box is exactly 200px and the content area shrinks to 150px.",
  },
  {
    id: "css-02",
    level: "easy",
    prompt: "What does margin: 10px 20px; set?",
    options: [
      "10px top and bottom, 20px left and right",
      "10px left and right, 20px top and bottom",
      "10px top, 20px bottom, 0 left and right",
      "10px top and left, 20px bottom and right",
    ],
    answer: 0,
    explain:
      "With two values, the first is the vertical margins and the second is the horizontal ones. The full order with four values is top, right, bottom, left.",
  },
  {
    id: "css-03",
    level: "easy",
    prompt: "Which unit is relative to the root element's font size?",
    options: ["em", "ch", "vh", "rem"],
    answer: 3,
    explain:
      "rem means \"root em\": it always refers to the <html> font size, so it doesn't compound through nesting the way em does.",
  },
  {
    id: "css-04",
    level: "easy",
    prompt: "Which selector matches only <li> elements that are direct children of a <ul>?",
    options: ["ul li", "ul > li", "ul + li", "ul ~ li"],
    answer: 1,
    explain:
      "> is the child combinator. A space matches descendants at any depth, while + and ~ match following siblings.",
  },
  {
    id: "css-05",
    level: "easy",
    prompt: "Which display value on a container lays its children out side by side in a row by default?",
    options: ["block", "grid", "flex", "inline-block"],
    answer: 2,
    explain:
      "flex-direction defaults to row, so flex items sit side by side. A grid with no column template stacks its items in a single column.",
  },
  {
    id: "css-06",
    level: "medium",
    prompt: "What color is the heading?",
    code: "/* <section id=\"main\"><div class=\"card\">\n     <h2 class=\"title\">Hi</h2></div></section> */\n.card .title { color: blue; }\n#main h2 { color: red; }\nh2.title { color: green; }",
    options: ["Red", "Blue", "Green", "Black, because the rules conflict"],
    answer: 0,
    explain:
      "#main h2 contains an ID selector, which beats any number of classes. Source order only decides between rules with equal specificity.",
  },
  {
    id: "css-07",
    level: "medium",
    prompt: "In normal block flow, .a sits directly above its sibling .b. How much vertical space separates them?",
    code: ".a { margin-bottom: 30px; }\n.b { margin-top: 20px; }",
    options: ["50px", "20px", "30px", "25px"],
    answer: 2,
    explain:
      "Adjacent vertical margins of block siblings collapse into the larger of the two. Flex and grid items don't collapse margins.",
  },
  {
    id: "css-08",
    level: "medium",
    prompt: ".badge is a plain block element (not a flex or grid item) with no other styles. Why does its z-index do nothing?",
    code: ".badge {\n  z-index: 10;\n}",
    options: [
      "z-index needs position other than static to apply",
      "z-index needs a value above 999 to take effect",
      "z-index only works when opacity is below 1",
      "z-index requires display: inline-block",
    ],
    answer: 0,
    explain:
      "z-index is ignored on non-positioned boxes in normal flow. Add position: relative (or absolute, fixed, sticky) and it takes effect.",
  },
  {
    id: "css-09",
    level: "medium",
    prompt: "In a <ul> containing only <li> elements, which items does li:nth-child(2n+1) match?",
    options: [
      "The even items: 2, 4, 6...",
      "The odd items: 1, 3, 5...",
      "Every item after the second",
      "Only the third item",
    ],
    answer: 1,
    explain:
      "n counts up from 0, so 2n+1 gives 1, 3, 5 and so on. It's the same as :nth-child(odd).",
  },
  {
    id: "css-10",
    level: "medium",
    prompt: "What is the computed font-size of the <p>?",
    code: "/* <div class=\"a\"><p class=\"b\">Text</p></div> */\nhtml { font-size: 16px; }\n.a { font-size: 1.5em; }\n.b { font-size: 1.5em; }",
    options: ["24px", "36px", "32px", "27px"],
    answer: 1,
    explain:
      "em in font-size is relative to the parent's font size, so it compounds: 16 x 1.5 = 24, then 24 x 1.5 = 36. Using rem would give 24px.",
  },
  {
    id: "css-11",
    level: "medium",
    prompt: "What does the shorthand flex: 1 expand to?",
    options: ["flex: 1 0 auto", "flex: 1 1 auto", "flex: 1 1 0%", "flex: 0 1 auto"],
    answer: 2,
    explain:
      "A single unitless number sets flex-grow and resets flex-basis to 0%, so items share space equally regardless of content. flex: auto is 1 1 auto.",
  },
  {
    id: "css-12",
    level: "hard",
    prompt: ".header is inside .page, and the window is what scrolls. Why doesn't the header stick?",
    code: ".page {\n  overflow: hidden;\n}\n.header {\n  position: sticky;\n  top: 0;\n}",
    options: [
      "Sticky elements also need a z-index to stick",
      "top: 0 is ignored without a unit like px",
      "Sticky only works on direct children of <body>",
      "overflow: hidden makes .page its scroll container",
    ],
    answer: 3,
    explain:
      "A sticky element sticks within its nearest scrolling ancestor, and overflow: hidden creates one. .page never scrolls, so neither does the header; overflow: clip avoids this.",
  },
  {
    id: "css-13",
    level: "hard",
    prompt: "What is the specificity of :where(#app .nav) a, written as (IDs, classes, types)?",
    options: ["(1, 1, 1)", "(0, 1, 1)", "(1, 0, 1)", "(0, 0, 1)"],
    answer: 3,
    explain:
      ":where() always contributes zero specificity, so only the a counts. :is() would instead take the specificity of its most specific argument.",
  },
  {
    id: "css-14",
    level: "hard",
    prompt: "Two grid columns declared as 1fr 1fr end up unequal because one holds a long unbreakable URL. Which grid-template-columns makes them equal?",
    options: [
      "repeat(2, minmax(0, 1fr))",
      "repeat(2, 1fr)",
      "repeat(2, auto)",
      "repeat(2, fit-content(50%))",
    ],
    answer: 0,
    explain:
      "1fr really means minmax(auto, 1fr), so a column can't shrink below its content's minimum width. minmax(0, 1fr) removes that floor.",
  },
  {
    id: "css-15",
    level: "hard",
    prompt: ".tooltip is inside .main. Why does it render beneath .sidebar where they overlap?",
    code: ".sidebar { position: relative; z-index: 2; }\n.main { position: relative; z-index: 1; }\n.main .tooltip { position: absolute; z-index: 9999; }",
    options: [
      "Browsers clamp z-index values above 999",
      "Absolute elements ignore z-index without top/left",
      ".sidebar comes later in the DOM, so it paints on top",
      ".main forms a stacking context below .sidebar",
    ],
    answer: 3,
    explain:
      "A positioned element with a z-index creates a stacking context, and its children are painted as one unit at its level. The tooltip's 9999 only competes inside .main.",
  },
];

export default questions;
