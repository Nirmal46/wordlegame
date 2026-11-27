# 3–5 minute screen-recording walkthrough

This is a recording checklist/script; the actual screen recording must be made on your Mac so it captures your running application.

**0:00–0:30 — Introduction**
- Start the Vite server with `npm run dev`.
- Open the local URL and show the six rows and five columns.

**0:30–1:15 — Input architecture**
- Type `PLANT` using the physical keyboard.
- Press a sixth letter to show the five-character limit.
- Press Backspace twice.
- Use the on-screen keyboard to enter the remaining letters and show that virtual input works.

**1:15–2:15 — Evaluation and keyboard sync**
- Submit a valid five-letter guess such as `CRANE`.
- Explain green (correct position), yellow (present elsewhere), and gray (absent).
- Point out that the virtual keyboard receives the same status colors.

**2:15–3:00 — Win path**
- Restart, enter `REACT`, and press Enter.
- Show the success modal and the locked input state.
- Select Play again.

**3:00–3:45 — Loss path**
- Enter six five-letter guesses that are not `REACT` (for example: PLANT, BRICK, MOUSE, CLOUD, TIGER, SHADY).
- Show the loss modal and revealed solution.

**3:45–4:30 — Source and build**
- Briefly show `src/App.jsx`, `src/utils/gameLogic.js`, and reusable components.
- Run `npm run build` and show the successful output.

Keep the recording between 3 and 5 minutes. Save it as `wordle-walkthrough.mp4`.
