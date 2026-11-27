import React from 'react';

export default function Tile({ letter = '', status = '', active = false }) {
  const classes = ['tile', letter ? 'filled' : '', status, active ? 'active' : '']
    .filter(Boolean).join(' ');
  return <div className={classes} aria-label={letter ? `${letter} ${status}` : 'empty tile'}>{letter}</div>;
}
