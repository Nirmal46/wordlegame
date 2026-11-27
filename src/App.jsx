import React, { useCallback, useEffect, useMemo, useState } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import GameModal from './components/GameModal.jsx';
import { evaluateGuess, updateKeyboardStatuses } from './utils/gameLogic.js';

// A fixed word makes the project easy to demonstrate and test. Change it to play a new puzzle.
const SOLUTION = 'REACT';

export default function App() {
  const [solutionWord, setSolutionWord] = useState(SOLUTION);
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [results, setResults] = useState([]);

  const keyboardStatuses = useMemo(
    () => updateKeyboardStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  const handleKey = useCallback((key) => {
    if (gameStatus !== 'IN_PROGRESS') return;

    if (key === 'BACKSPACE') {
      setCurrentGuess((guess) => guess.slice(0, -1));
      return;
    }

    if (key === 'ENTER') {
      if (currentGuess.length !== 5) return;
      const marks = evaluateGuess(currentGuess, solutionWord);
      const nextGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(nextGuesses);
      setResults((old) => [...old, marks]);
      setCurrentGuess('');
      if (currentGuess === solutionWord) setGameStatus('WON');
      else if (nextGuesses.length === 6) setGameStatus('LOST');
      return;
    }

    if (/^[a-z]$/i.test(key)) {
      setCurrentGuess((guess) => guess.length < 5 ? guess + key.toUpperCase() : guess);
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Enter') handleKey('ENTER');
      else if (event.key === 'Backspace') handleKey('BACKSPACE');
      else if (/^[a-z]$/i.test(event.key)) handleKey(event.key);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const restart = () => {
    setCurrentGuess('');
    setPastGuesses([]);
    setResults([]);
    setGameStatus('IN_PROGRESS');
    // Keep a predictable word for repeatable marking and demonstration.
    setSolutionWord(SOLUTION);
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="icon-button" type="button" aria-label="How to play" onClick={() => window.alert('Guess the five-letter word in six tries. Green = correct place, yellow = wrong place, gray = not in the word.')}>ⓘ</button>
        <h1>WORDLE</h1>
        <button className="icon-button" type="button" aria-label="Restart game" onClick={restart}>↻</button>
      </header>
      <div className="divider" />
      <p className="subtitle">Guess the hidden five-letter word in six tries.</p>
      <GameBoard pastGuesses={pastGuesses} currentGuess={currentGuess} results={results} />
      <Keyboard onKey={handleKey} statuses={keyboardStatuses} />
      <footer>React implementation · 6 attempts · 5 letters</footer>
      <GameModal status={gameStatus} solution={solutionWord} onRestart={restart} />
    </main>
  );
}
