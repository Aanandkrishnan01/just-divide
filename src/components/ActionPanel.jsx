import React from 'react';
import { Tile } from './GameGrid';

export const ActionPanel = ({ children }) => (
  <aside className="action-panel">
    {children}
  </aside>
);

export const KeepSlot = ({ value, onKeep, onDragStart }) => {
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    onKeep();
  };

  return (
    <div className="action-box keep-box">
      <div 
        className="slot keep-slot" 
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {value ? (
          <div draggable onDragStart={onDragStart} style={{width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
             <Tile value={value} scale={0.9} />
          </div>
        ) : (
          <span className="placeholder">EMPTY</span>
        )}
      </div>
      <label>KEEP</label>
    </div>
  );
};

export const TileQueue = ({ queue, onDragStart }) => {
  return (
    <div className="queue-container">
      {queue.map((val, i) => (
        <div 
          key={i} 
          className={`queue-slot ${i === 0 ? 'active' : ''}`}
          draggable={i === 0}
          onDragStart={i === 0 ? onDragStart : undefined}
        >
          <div style={{width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <Tile value={val} scale={i === 0 ? 1 : 0.7 - (i * 0.1)} />
          </div>
          {i === 0 && <span className="active-label">NEXT</span>}
        </div>
      ))}
    </div>
  );
};

export const TrashSlot = ({ count, onTrash }) => {
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    onTrash();
  };

  return (
    <div className="action-box trash-box">
      <div 
        className="slot trash-slot"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="trash-icon">🗑️</div>
      </div>
      <label>TRASH ×{count}</label>
    </div>
  );
};
