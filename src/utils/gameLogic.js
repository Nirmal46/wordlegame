// Evaluate duplicate letters in two passes, matching Wordle's tile rules.
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const remaining = solution.split('');

  // First pass: exact-position matches consume the solution letter.
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
      remaining[i] = null;
    }
  }

  // Second pass: present letters consume only one remaining occurrence.
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === 'correct') continue;
    const matchIndex = remaining.indexOf(guess[i]);
    if (matchIndex !== -1) {
      result[i] = 'present';
      remaining[matchIndex] = null;
    }
  }
  return result;
}

export function updateKeyboardStatuses(guesses, solution) {
  const priority = { absent: 1, present: 2, correct: 3 };
  const statuses = {};
  guesses.forEach((guess) => {
    const marks = evaluateGuess(guess, solution);
    guess.split('').forEach((letter, index) => {
      const next = marks[index];
      if (!statuses[letter] || priority[next] > priority[statuses[letter]]) {
        statuses[letter] = next;
      }
    });
  });
  return statuses;
}
