import React from 'react';

const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export default function Keyboard({ onKey, statuses }) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {rows.map((row, rowIndex) => (
        <div className="key-row" key={row}>
          {rowIndex === 2 && (
            <button className="key wide" onClick={() => onKey('ENTER')} type="button">ENTER</button>
          )}
          {row.split('').map((letter) => (
            <button
              className={`key ${statuses[letter] || ''}`}
              key={letter}
              onClick={() => onKey(letter)}
              type="button"
              aria-label={`Type ${letter}`}
            >{letter}</button>
          ))}
          {rowIndex === 2 && (
            <button className="key wide" onClick={() => onKey('BACKSPACE')} type="button" aria-label="Backspace">⌫</button>
          )}
        </div>
      ))}
    </div>
  );
}
