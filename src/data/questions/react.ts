import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "react-01",
    level: "easy",
    prompt: "Where is it valid to call useState?",
    options: [
      "Inside a condition, as long as it runs every time",
      "At the top level of a component or custom Hook",
      "Inside an event handler, when the state is needed",
      "Inside a useEffect callback, after the first render",
    ],
    answer: 1,
    explain:
      "React matches Hooks to state by call order, so they must run unconditionally at the top level of a component or custom Hook on every render.",
  },
  {
    id: "react-02",
    level: "easy",
    prompt: "Why does React ask for a key prop on list items?",
    options: [
      "To match items across renders so state stays with the right one",
      "To let CSS select individual items without extra classes",
      "To keep the list sorted in a stable order between renders",
      "To make each item focusable with the keyboard by default",
    ],
    answer: 0,
    explain:
      "Keys tell React which item is which when the list changes. Use a stable id; array indexes break when items are inserted or reordered.",
  },
  {
    id: "react-03",
    level: "easy",
    prompt: "Which JSX prop sets an element's CSS class?",
    options: ["class", "cssClass", "className", "classList"],
    answer: 2,
    explain:
      "JSX props map to DOM properties, and the DOM property for the class attribute is className.",
  },
  {
    id: "react-04",
    level: "easy",
    prompt: "What's the bug?",
    code: "<button onClick={save()}>Save</button>",
    options: [
      "onClick must be written in lowercase as onclick",
      "Handlers must always be inline arrow functions",
      "The button needs type=\"button\" for onClick to fire",
      "save runs during render instead of on click",
    ],
    answer: 3,
    explain:
      "save() is called while rendering and its return value becomes the handler. Pass the function itself: onClick={save}.",
  },
  {
    id: "react-05",
    level: "easy",
    prompt: "What does the <>...</> wrapper add to the DOM?",
    code: "return (\n  <>\n    <h1>Title</h1>\n    <p>Body</p>\n  </>\n);",
    options: [
      "A <div> around the children",
      "A <fragment> element",
      "Nothing; it only groups the children",
      "An empty text node before the children",
    ],
    answer: 2,
    explain:
      "A Fragment lets a component return several elements without adding a wrapper node to the DOM.",
  },
  {
    id: "react-06",
    level: "medium",
    prompt: "count starts at 0. What is it after one click?",
    code: "const [count, setCount] = useState(0);\n\nfunction handleClick() {\n  setCount(count + 1);\n  setCount(count + 1);\n  setCount(count + 1);\n}",
    options: ["3", "1", "0", "2"],
    answer: 1,
    explain:
      "Each call reads count from the current render, which is 0, so all three set it to 1. Use setCount(c => c + 1) to build on the pending value.",
  },
  {
    id: "react-07",
    level: "medium",
    prompt: "What renders when count is 0?",
    code: "function Inbox({ count }) {\n  return <div>{count && <p>{count} new</p>}</div>;\n}",
    options: [
      "An empty <div>",
      "<div><p>0 new</p></div>",
      "Nothing; the component returns null",
      "<div>0</div>",
    ],
    answer: 3,
    explain:
      "0 && ... evaluates to 0, and React renders numbers, so a stray 0 appears. Use count > 0 && ... or a ternary.",
  },
  {
    id: "react-08",
    level: "medium",
    prompt: "Why doesn't the list update on screen?",
    code: "const [items, setItems] = useState([]);\n\nfunction add(item) {\n  items.push(item);\n  setItems(items);\n}",
    options: [
      "push is asynchronous when used on state",
      "setItems gets the same array, so React bails out",
      "useState can't hold arrays without useReducer",
      "setItems must be called before push",
    ],
    answer: 1,
    explain:
      "React compares the new state with Object.is, and a mutated array is still the same object. Create a new one: setItems([...items, item]).",
  },
  {
    id: "react-09",
    level: "medium",
    prompt: "Nothing else causes a re-render. What does the user see after clicking the button three times?",
    code: "const clicks = useRef(0);\n\nreturn (\n  <button onClick={() => { clicks.current += 1; }}>\n    Clicked {clicks.current} times\n  </button>\n);",
    options: [
      "Clicked 3 times",
      "An error, because refs are read-only",
      "Clicked 6 times in StrictMode",
      "Clicked 0 times",
    ],
    answer: 3,
    explain:
      "Updating ref.current doesn't trigger a re-render, so the screen keeps showing the old value. Use state for anything the UI displays.",
  },
  {
    id: "react-10",
    level: "medium",
    prompt: "This input has a value prop but no onChange. What happens when the user types?",
    code: "<input value={name} />",
    options: [
      "The input updates and name updates too",
      "The input updates but name stays the same",
      "The text stays fixed to the value of name",
      "React throws and unmounts the input",
    ],
    answer: 2,
    explain:
      "Passing value makes the input controlled, so React keeps it showing name and warns in the console. Add onChange, or use defaultValue for an uncontrolled input.",
  },
  {
    id: "react-11",
    level: "medium",
    prompt: "In development with <StrictMode>, what's logged when this component first mounts?",
    code: "useEffect(() => {\n  console.log(\"setup\");\n  return () => console.log(\"cleanup\");\n}, []);",
    options: ["setup", "setup, setup", "setup, cleanup, setup", "cleanup, setup"],
    answer: 2,
    explain:
      "StrictMode runs one extra setup and cleanup cycle in development to expose effects that don't clean up properly. Production logs setup once.",
  },
  {
    id: "react-12",
    level: "hard",
    prompt: "Without the React Compiler, why does Chart re-render every time Dashboard renders?",
    code: "const Chart = memo(function Chart({ options }) {\n  return <canvas data-color={options.color} />;\n});\n\nfunction Dashboard() {\n  return <Chart options={{ color: \"blue\" }} />;\n}",
    options: [
      "memo only works on class components",
      "options is a new object each render, so the comparison fails",
      "memo skips re-renders only for components without props",
      "Object props always force child components to re-render",
    ],
    answer: 1,
    explain:
      "memo compares props with Object.is, and an object literal is a new object on every render. Hoist it outside the component or wrap it in useMemo.",
  },
  {
    id: "react-13",
    level: "hard",
    prompt: "What's the problem with this component?",
    code: "function Profile({ id }) {\n  const [user, setUser] = useState(null);\n  const options = { id };\n  useEffect(() => {\n    fetchUser(options).then(setUser);\n  }, [options]);\n  // ...\n}",
    options: [
      "The effect re-runs after every render, causing a fetch loop",
      "The effect never runs because options is created after useState",
      "fetchUser runs during render instead of after it",
      "setUser can't be passed directly to then",
    ],
    answer: 0,
    explain:
      "options is a new object each render, so the dependency always changes; each fetch sets state, re-renders and fetches again. Depend on id and build the object inside the effect.",
  },
  {
    id: "react-14",
    level: "hard",
    prompt: "When userId changes, you want <EditForm> to throw away all its internal state. What's the idiomatic fix?",
    options: [
      "Render it as <EditForm key={userId} />",
      "Reset every field with setState in a useEffect on userId",
      "Wrap EditForm in memo so it re-initializes",
      "Pass userId to useState as the initial value",
    ],
    answer: 0,
    explain:
      "A different key makes React treat it as a new component, so it unmounts the old one and mounts with fresh state. Resetting in an effect renders once with stale values first.",
  },
  {
    id: "react-15",
    level: "hard",
    prompt: "What's the performance problem here?",
    code: "const [rows, setRows] = useState(parseCsv(bigFile));",
    options: [
      "parseCsv runs only once, but it blocks the first paint",
      "useState deep-copies rows on every render",
      "React calls parseCsv twice on every state update",
      "parseCsv runs on every render, though only the first result is used",
    ],
    answer: 3,
    explain:
      "The argument is evaluated on every render even though React ignores it after the first. Pass a function, useState(() => parseCsv(bigFile)), so it runs once.",
  },
];

export default questions;
