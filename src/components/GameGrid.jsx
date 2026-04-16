import React from 'react';

const getTileColor = (val) => {
  if (val <= 6) return 'linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)'; 
  if (val <= 12) return 'linear-gradient(135deg, #A18CD1 0%, #FBC2EB 100%)'; 
  if (val <= 24) return 'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)'; 
  return 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)'; 
};

export const Tile = ({ value, isDragging, scale = 1 }) => {
  if (!value) return null;
  return (
    <div 
      className={`tile ${isDragging ? 'dragging' : 'animate-pop'}`}
      style={{ 
        background: getTileColor(value),
        transform: `scale(${scale})`,
      }}
    >
      {value}
    </div>
  );
};

export const GridCell = ({ index, value, onDrop, isHinted }) => {
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (!value) onDrop(index);
  };

  return (
    <div 
      className={`grid-cell ${isHinted ? 'hinted' : ''}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {value && <Tile value={value} />}
    </div>
  );
};

export const GameGrid = ({ grid, onDrop, hints }) => {
  return (
    <div className="game-grid">
      {grid.map((val, i) => (
        <GridCell 
          key={i} 
          index={i} 
          value={val} 
          onDrop={onDrop}
          isHinted={hints?.[i]}
        />
      ))}
    </div>
  );
};
