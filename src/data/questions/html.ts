import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "html-01",
    level: "easy",
    prompt: "Which element should wrap the main content of a page, the part that is unique to it rather than repeated headers, nav or footers?",
    options: ["<section>", "<main>", "<article>", "<div id=\"content\">"],
    answer: 1,
    explain:
      "<main> marks the page's primary content and should appear only once visibly. Screen reader users can jump straight to it.",
  },
  {
    id: "html-02",
    level: "easy",
    prompt: "Which <img> attribute holds the text the browser shows in place of an image that fails to load?",
    options: ["title", "aria-label", "alt", "longdesc"],
    answer: 2,
    explain:
      "alt is the image's text alternative: it's read by screen readers and displayed when the image can't load. title is just a tooltip.",
  },
  {
    id: "html-03",
    level: "easy",
    prompt: "Which attribute on an <a> makes the link open in a new tab or window?",
    options: ["target=\"_blank\"", "rel=\"external\"", "target=\"_top\"", "rel=\"noopener\""],
    answer: 0,
    explain:
      "target=\"_blank\" opens a new browsing context. Modern browsers also apply noopener to it by default, so the new page can't reach window.opener.",
  },
  {
    id: "html-04",
    level: "easy",
    prompt: "Which markup gives an email-friendly mobile keyboard AND built-in email format validation?",
    options: [
      "<input inputmode=\"email\">",
      "<input type=\"text\" pattern=\"email\">",
      "<input type=\"mail\">",
      "<input type=\"email\">",
    ],
    answer: 3,
    explain:
      "type=\"email\" both validates the format and hints the keyboard. inputmode only changes the keyboard, and an unknown type like \"mail\" falls back to text.",
  },
  {
    id: "html-05",
    level: "easy",
    prompt: "What does <!DOCTYPE html> at the top of a page actually do?",
    options: [
      "Enables HTML5 elements like <section> and <video>",
      "Makes the browser render in standards mode, not quirks mode",
      "Tells the browser to fetch the HTML5 DTD for validation",
      "Switches the browser's parser from XHTML to HTML",
    ],
    answer: 1,
    explain:
      "Without a doctype, browsers fall back to quirks mode and emulate old layout bugs. HTML5 elements work either way.",
  },
  {
    id: "html-06",
    level: "medium",
    prompt: "What happens when the Clear button is clicked?",
    code: "<form action=\"/search\">\n  <input name=\"q\">\n  <button>Clear</button>\n</form>",
    options: [
      "Nothing, because it has no click handler",
      "The form fields are reset",
      "The form is submitted to /search",
      "Only the q field is cleared",
    ],
    answer: 2,
    explain:
      "A <button> inside a form defaults to type=\"submit\". Add type=\"button\" (or type=\"reset\") when it shouldn't submit.",
  },
  {
    id: "html-07",
    level: "medium",
    prompt: "Is this input enabled or disabled?",
    code: "<input type=\"text\" disabled=\"false\">",
    options: [
      "Disabled, because the attribute is present",
      "Enabled, because the value is \"false\"",
      "Enabled, but the browser logs a warning",
      "Disabled only until the user focuses it",
    ],
    answer: 0,
    explain:
      "disabled is a boolean attribute: its presence means true, whatever the value. Remove the attribute entirely to enable the input.",
  },
  {
    id: "html-08",
    level: "medium",
    prompt: "This form submits, but the server never receives the email. What's the bug?",
    code: "<form action=\"/subscribe\" method=\"post\">\n  <input type=\"email\" id=\"email\" required>\n  <button>Join</button>\n</form>",
    options: [
      "The button needs type=\"submit\"",
      "method=\"post\" also requires an enctype",
      "required stops the value being sent",
      "The input has no name attribute",
    ],
    answer: 3,
    explain:
      "Only controls with a name are included in the submitted form data. The id is for labels, CSS and scripts, not submission.",
  },
  {
    id: "html-09",
    level: "medium",
    prompt: "Which <script> attribute downloads the script in parallel and runs it after parsing finishes, in document order?",
    options: ["async", "defer", "blocking=\"render\"", "fetchpriority=\"low\""],
    answer: 1,
    explain:
      "defer scripts run in order once the document has been parsed. async scripts run as soon as each one arrives, in no guaranteed order.",
  },
  {
    id: "html-10",
    level: "medium",
    prompt: "A <form> has no method attribute. How does it send its data when submitted?",
    options: [
      "As a POST request with fields in the body",
      "As GET for small forms and POST for large ones",
      "As POST, but only if it has a password field",
      "As a GET request with fields in the query string",
    ],
    answer: 3,
    explain:
      "The default method is GET, so fields end up in the URL. Use method=\"post\" for anything that changes data or is sensitive.",
  },
  {
    id: "html-11",
    level: "medium",
    prompt: "Which of these is NOT valid HTML?",
    options: [
      "<label>Name <input name=\"n\"></label>",
      "<button><span>Save</span></button>",
      "<a href=\"/cart\"><button>Cart</button></a>",
      "<li><p>Item</p></li>",
    ],
    answer: 2,
    explain:
      "An <a> must not contain interactive content such as a <button>. Pick one element and style it to look like the other.",
  },
  {
    id: "html-12",
    level: "hard",
    prompt: "How does the browser parse this markup into the DOM?",
    code: "<p>Hello <div>world</div></p>",
    options: [
      "<p>Hello <div>world</div></p>",
      "<p>Hello </p><div>world</div><p></p>",
      "<p>Hello </p><div>world</div>",
      "<p>Hello world</p>",
    ],
    answer: 1,
    explain:
      "The <div> start tag implicitly closes the open <p>, and the stray </p> then creates a new empty paragraph. That's why block elements don't belong inside <p>.",
  },
  {
    id: "html-13",
    level: "hard",
    prompt: "What does dialog.showModal() do that dialog.show() does not?",
    options: [
      "Puts the dialog in the top layer and makes the rest of the page inert",
      "Centers the dialog by adding inline position styles to it",
      "Returns a Promise that resolves when the dialog closes",
      "Pauses JavaScript execution until the dialog is closed",
    ],
    answer: 0,
    explain:
      "A modal dialog renders in the top layer with a ::backdrop, and everything outside it is inert until it closes. show() opens it in place, with the page still interactive.",
  },
  {
    id: "html-14",
    level: "hard",
    prompt: "What happens when the user clicks Delete?",
    code: "<dialog id=\"confirm\" open>\n  <form method=\"dialog\">\n    <button value=\"no\">Cancel</button>\n    <button value=\"yes\">Delete</button>\n  </form>\n</dialog>",
    options: [
      "The form posts to the current URL and the page reloads",
      "Nothing until a submit listener calls dialog.close()",
      "The dialog closes and returnValue stays an empty string",
      "The dialog closes and its returnValue becomes \"yes\"",
    ],
    answer: 3,
    explain:
      "method=\"dialog\" doesn't send a request; it closes the enclosing dialog and sets returnValue to the submitting button's value. Read it in the dialog's close event.",
  },
  {
    id: "html-15",
    level: "hard",
    prompt: "An <img> uses srcset with width descriptors (like 800w) but has no sizes attribute. What slot width does the browser assume when picking a file?",
    options: ["100vw", "The width attribute's value", "The image's intrinsic width", "The width of its parent element"],
    answer: 0,
    explain:
      "Without sizes the browser assumes the image fills the viewport, so it may download a far larger file than needed. Describe the real layout width in sizes.",
  },
];

export default questions;
