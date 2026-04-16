export const TILE_POOL = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 36];

export const getRandomTile = (level = 1) => {
  // Higher levels bias towards later indices in TILE_POOL
  const maxIdx = Math.min(TILE_POOL.length, Math.floor(level * 1.5) + 6);
  const minIdx = Math.max(0, Math.floor(level / 2) - 2);
  const idx = Math.floor(Math.random() * (maxIdx - minIdx)) + minIdx;
  return TILE_POOL[Math.min(idx, TILE_POOL.length - 1)];
};

export const getNeighbors = (index) => {
  const neighbors = [];
  const row = Math.floor(index / 4);
  const col = index % 4;

  if (row > 0) neighbors.push(index - 4); // Up
  if (row < 3) neighbors.push(index + 4); // Down
  if (col > 0) neighbors.push(index - 1); // Left
  if (col < 3) neighbors.push(index + 1); // Right

  return neighbors;
};

export const processMerges = (currentGrid, startIndex) => {
  let scoreGain = 0;
  let grid = [...currentGrid];
  
  if (grid[startIndex] === null) return { grid, scoreGain };

  const checkAndMerge = (idx) => {
    if (grid[idx] === null) return false;
    
    const neighbors = getNeighbors(idx);
    let merged = false;

    for (const nIdx of neighbors) {
      if (grid[nIdx] === null) continue;

      const a = grid[idx];
      const b = grid[nIdx];

      // Rule 1: Equal tiles
      if (a === b) {
        grid[idx] = null;
        grid[nIdx] = null;
        scoreGain += 10;
        merged = true;
        break; 
      }

      // Rule 2: Divisible
      const larger = Math.max(a, b);
      const smaller = Math.min(a, b);
      
      if (larger % smaller === 0) {
        const quotient = larger / smaller;
        
        // Rule 3: Result of 1 vanishes
        if (quotient === 1) {
          grid[idx] = null;
          grid[nIdx] = null;
          scoreGain += 10; // Same as equal tiles
        } else {
          // Replace larger with quotient, remove smaller
          if (a === larger) {
            grid[idx] = quotient;
            grid[nIdx] = null;
          } else {
            grid[nIdx] = quotient;
            grid[idx] = null;
          }
          scoreGain += 5;
        }
        merged = true;
        break;
      }
    }

    if (merged) {
      // If we merged, we need to check neighbors of the remaining tile (if any)
      // and potentially re-check around where a tile was removed
      // To keep it simple and recursive as requested:
      // Re-check everything that might have changed
      grid.forEach((val, i) => {
        if (val !== null) checkAndMerge(i);
      });
    }
    
    return merged;
  };

  checkAndMerge(startIndex);
  
  return { grid, scoreGain };
};

export const checkGameOver = (grid, activeTile) => {
  const isFull = grid.every(cell => cell !== null);
  if (!isFull) return false;

  // Check if active tile can merge anywhere
  for (let i = 0; i < grid.length; i++) {
    const neighbors = getNeighbors(i);
    for (const nIdx of neighbors) {
      if (grid[nIdx] !== null) {
        const a = activeTile;
        const b = grid[nIdx];
        if (a === b || Math.max(a, b) % Math.min(a, b) === 0) return false;
      }
    }
  }

  return true;
};
