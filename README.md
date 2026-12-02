# Coddy Quzzy

A coding quiz I started in 2023 to learn React, and rebuilt in 2026. It has 180 multiple-choice questions across 12 topics (HTML, CSS, JavaScript, TypeScript, React, Python, Java, C++, Go, Rust, SQL and Git), each with a short explanation of the answer.

Live: https://itskrish01-coddy-quzzy.netlify.app/

## Notes on how it works

- One quiz screen is driven by data. A topic is just a file of questions in `src/data/questions/` plus an entry in `src/data/topics.ts`.
- Each run picks random questions, sorts them easy to hard, and shuffles the options.
- The timer, streaks and results all live in component state. Best scores are saved to localStorage; there's no backend.
- Snippets are coloured by a small regex highlighter (`src/components/Code.tsx`) instead of a syntax library, to keep the bundle small.
- I checked the output-prediction questions by running the snippets, but if you spot a wrong answer, open an issue.

Built with React, TypeScript, Vite, Tailwind and Framer Motion.

## Run it

```bash
npm install
npm run dev
```
