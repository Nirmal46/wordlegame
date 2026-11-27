import React from 'react';
import Tile from './Tile.jsx';

export default function Row({ guess = '', result = [], active = false }) {
  return (
    <div className="row" role="group" aria-label="Guess row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ''}
          status={result[index] || ''}
          active={active && index === guess.length}
        />
      ))}
    </div>
  );
}
