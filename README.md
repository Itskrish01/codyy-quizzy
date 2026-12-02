# Coddy Quzzy

Short, practical coding quizzes: 180 questions across HTML, CSS, JavaScript, TypeScript, React, Python, Java, C++, Go, Rust, SQL and Git. Every answer comes with a one-line explanation, so you learn something even when you get it wrong.

Live: https://itskrish01-coddy-quzzy.netlify.app/

## What it does

- Pick a topic or a mixed bag from every topic, then choose 5, 10 or 15 questions and a 30s, 15s or no timer.
- Questions are drawn at random each time and played roughly easy to hard. The options are shuffled too, so you can't memorise positions.
- Answer with the mouse or the keyboard (`1`–`4` or `A`–`D`, then `Enter`).
- The results screen shows accuracy, average time and your best streak, then reviews every question with the right answer and why. You can replay just the ones you missed.
- Best scores per topic are kept in localStorage. No accounts, no backend.

## How it's built

React 18, TypeScript, Vite, Tailwind and Framer Motion. There's one quiz engine (`src/pages/Quiz.tsx`) driven by data, so adding a topic means adding a file of questions in `src/data/questions/` and registering it in `src/data/topics.ts`.

Code snippets are coloured by a small regex highlighter in `src/components/Code.tsx` rather than a full syntax library, which keeps the bundle small. The output-prediction questions were checked by actually running the snippets.

## Run it locally

```bash
npm install
npm run dev
```
