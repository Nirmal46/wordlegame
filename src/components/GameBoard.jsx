import React from 'react';
import Row from './Row.jsx';

export default function GameBoard({ pastGuesses, currentGuess, results }) {
  return (
    <section className="board" aria-label="Six by five game board">
      {Array.from({ length: 6 }, (_, index) => {
        const submitted = pastGuesses[index] || '';
        const isCurrent = index === pastGuesses.length;
        return (
          <Row
            key={index}
            guess={submitted || (isCurrent ? currentGuess : '')}
            result={results[index] || []}
            active={isCurrent}
          />
        );
      })}
    </section>
  );
}
