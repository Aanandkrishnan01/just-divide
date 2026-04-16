import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameHeader, SubtitleBanner, CatBadgeRow } from './components/Header';
import { GameGrid } from './components/GameGrid';
import { ActionPanel, KeepSlot, TileQueue, TrashSlot } from './components/ActionPanel';
import { GameOverModal } from './components/GameOverModal';
import { getRandomTile, processMerges, checkGameOver } from './logic/gameLogic';

const INITIAL_TRASH = 3;
const UNDO_LIMIT = 10;

function App() {
  // State
  const [grid, setGrid] = useState(Array(16).fill(null));
  const [queue, setQueue] = useState([getRandomTile(1), getRandomTile(1), getRandomTile(1)]);
  const [keepVal, setKeepVal] = useState(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(parseInt(localStorage.getItem('justdivide_best') || '0'));
  const [undoStack, setUndoStack] = useState([]);
  const [level, setLevel] = useState(1);
  const [trashCount, setTrashCount] = useState(INITIAL_TRASH);
  const [hintsEnabled, setHintsEnabled] = useState(false);
  const [timer, setTimer] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  
  const timerRef = useRef(null);
  const catImg = "/cute_cat_math_mascot_1776330648542.png"; // Using the generated image name

  // Initialize and persist best score
  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('justdivide_best', score.toString());
    }
  }, [score, bestScore]);

  // Timer
  useEffect(() => {
    if (!gameOver) {
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [gameOver]);

  // Level Logic
  useEffect(() => {
    const newLevel = Math.floor(score / 10) + 1;
    if (newLevel > level) {
      setLevel(newLevel);
      setTrashCount(prev => prev + 2);
    }
  }, [score, level]);

  // Save state for undo
  const saveState = useCallback(() => {
    const currentState = { grid, queue, keepVal, score, level, trashCount };
    setUndoStack(prev => [currentState, ...prev].slice(0, UNDO_LIMIT));
  }, [grid, queue, keepVal, score, level, trashCount]);

  const undo = useCallback(() => {
    if (undoStack.length === 0) return;
    const [lastState, ...rest] = undoStack;
    setGrid(lastState.grid);
    setQueue(lastState.queue);
    setKeepVal(lastState.keepVal);
    setScore(lastState.score);
    setLevel(lastState.level);
    setTrashCount(lastState.trashCount);
    setUndoStack(rest);
  }, [undoStack]);

  const restart = () => {
    setGrid(Array(16).fill(null));
    setQueue([getRandomTile(1), getRandomTile(1), getRandomTile(1)]);
    setKeepVal(null);
    setScore(0);
    setLevel(1);
    setTrashCount(INITIAL_TRASH);
    setUndoStack([]);
    setTimer(0);
    setGameOver(false);
  };

  // Drag handlers
  const onDragStart = (e) => {
    e.dataTransfer.setData('source', 'queue');
  };

  const onKeepDragStart = (e) => {
    e.dataTransfer.setData('source', 'keep');
  };

  const handleDropOnGrid = (index) => {
    if (gameOver || grid[index] !== null) return;
    
    saveState();
    const activeTile = queue[0];
    const newGrid = [...grid];
    newGrid[index] = activeTile;

    // Process Merges
    const { grid: mergedGrid, scoreGain } = processMerges(newGrid, index);
    
    setGrid(mergedGrid);
    setScore(prev => prev + scoreGain);
    
    // Update queue
    const newQueue = [...queue.slice(1), getRandomTile(level)];
    setQueue(newQueue);

    // Check Game Over
    if (checkGameOver(mergedGrid, newQueue[0])) {
      setGameOver(true);
    }
  };

  const handleKeep = () => {
    if (gameOver) return;
    saveState();
    const active = queue[0];
    const held = keepVal;
    
    setKeepVal(active);
    if (held !== null) {
      setQueue([held, queue[1], queue[2]]);
    } else {
      setQueue([queue[1], queue[2], getRandomTile(level)]);
    }
  };

  const handleTrash = () => {
    if (gameOver || trashCount <= 0) return;
    saveState();
    setTrashCount(prev => prev - 1);
    setQueue([...queue.slice(1), getRandomTile(level)]);
  };

  // Hints
  const getHints = () => {
    if (!hintsEnabled) return Array(16).fill(false);
    const activeTile = queue[0];
    return grid.map((val, i) => {
      if (val !== null) return false;
      const neighbors = [i-4, i+4, i-1, i+1];
      return neighbors.some(nIdx => {
        if (nIdx < 0 || nIdx >= 16) return false;
        // Check grid boundary for left/right
        const row = Math.floor(i / 4);
        const nRow = Math.floor(nIdx / 4);
        if ((i % 4 === 0 && nIdx === i - 1) || (i % 4 === 3 && nIdx === i + 1)) return false;
        
        const neighborVal = grid[nIdx];
        if (neighborVal === null) return false;
        return activeTile === neighborVal || Math.max(activeTile, neighborVal) % Math.min(activeTile, neighborVal) === 0;
      });
    });
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (key === 'z') undo();
      if (key === 'r') restart();
      if (key === 'g') setHintsEnabled(prev => !prev);
      // Mode change shortcuts as requested (1,2,3) - though concept didn't define difficulty levels in rules, I'll map them to level bias
      if (key === '1') setLevel(1);
      if (key === '2') setLevel(5);
      if (key === '3') setLevel(15);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo]);

  return (
    <div className="game-container">
      {/* Background circles */}
      <div className="bg-decoration">
        <div className="circle" style={{ width: '400px', height: '400px', background: 'var(--accent-pink)', top: '-10%', left: '-10%' }}></div>
        <div className="circle" style={{ width: '300px', height: '300px', background: 'var(--accent-purple)', bottom: '5%', right: '5%' }}></div>
        <div className="circle" style={{ width: '200px', height: '200px', background: 'var(--primary-teal)', top: '20%', right: '15%' }}></div>
      </div>

      <GameHeader score={score} timer={timer} onHelp={() => alert("Drag tiles to the grid. Match equal numbers to remove them, or divide larger numbers by smaller ones!")} />
      <SubtitleBanner />
      
      <CatBadgeRow level={level} score={score} catImg={catImg} />

      <main className="main-layout" style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '20px' }}>
        <div className="grid-area" style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <GameGrid 
            grid={grid} 
            onDrop={handleDropOnGrid} 
            hints={getHints()}
          />
        </div>

        <ActionPanel>
          <KeepSlot 
            value={keepVal} 
            onKeep={handleKeep} 
            onDragStart={onKeepDragStart}
          />
          <TileQueue 
            queue={queue} 
            onDragStart={onDragStart}
          />
          <TrashSlot 
            count={trashCount} 
            onTrash={handleTrash}
          />
        </ActionPanel>
      </main>

      {gameOver && (
        <GameOverModal 
          score={score} 
          bestScore={bestScore} 
          onRestart={restart} 
        />
      )}
    </div>
  );
}

export default App;
