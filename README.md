# Wordle React Clone

A responsive Wordle-style game built with React 19 and Vite.

## Features
- Exactly six rows and five tiles per row.
- Physical keyboard and clickable virtual keyboard.
- A maximum of five letters per guess; Backspace and Enter support.
- Correct / present / absent evaluation, including repeated-letter handling.
- Keyboard colors synchronized with submitted guesses.
- Win and loss states, solution-revealing modal, and restart control.
- Centralized React state and cleaned-up `keydown` event listener.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Demo puzzle
The target is `REACT` in `src/App.jsx` so the evaluator can reproduce the win path. Change `SOLUTION` to another five-letter word for another fixed puzzle.

## GitHub publication
Create a public repository named `wordle-react-clone`, then from this folder run:

```bash
git init
git add .
git commit -m "Build Wordle React clone"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wordle-react-clone.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username and verify the repository opens in a signed-out/private browser window.

## Walkthrough recording
Record your screen with QuickTime Player (File → New Screen Recording) or macOS Screenshot toolbar (Shift-Command-5). Demonstrate:
1. Empty six-by-five board and both input methods.
2. Type letters, attempt a sixth letter, and use Backspace.
3. Submit a five-letter guess and show green/yellow/gray tile feedback and keyboard sync.
4. Win by entering REACT, then restart.
5. Lose by submitting six incorrect guesses; show the solution modal.
6. Show the project structure and run `npm run build`.

Suggested duration: 3–5 minutes. See `WALKTHROUGH_SCRIPT.md`.
# wordlegame
# wordlegame
# wordlegame
