import React from 'react';

export const GameOverModal = ({ score, bestScore, onRestart }) => (
  <div className="modal-overlay">
    <div className="modal-content animate-pop">
      <h2>GAME OVER!</h2>
      <div className="score-rows">
        <div className="score-row">
          <span>FINAL SCORE</span>
          <strong>{score}</strong>
        </div>
        <div className="score-row">
          <span>BEST SCORE</span>
          <strong>{bestScore}</strong>
        </div>
      </div>
      <button className="restart-btn" onClick={onRestart}>PLAY AGAIN</button>
    </div>
  </div>
);
