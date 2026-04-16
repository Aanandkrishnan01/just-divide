import React from 'react';

export const GameHeader = ({ score, timer, onHelp }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="game-header">
      <div className="header-left">
        <span className="score-icon">🏆</span>
        <span className="score-text">{score.toString().padStart(2, '0')}</span>
      </div>
      <div className="header-center">
        <h1>JUST DIVIDE</h1>
        <div className="timer">⏱ {formatTime(timer)}</div>
      </div>
      <div className="header-right">
        <button className="help-btn" onClick={onHelp}>?</button>
      </div>
    </header>
  );
};

export const SubtitleBanner = () => (
  <div className="subtitle-banner">
    DIVIDE WITH THE NUMBERS TO SOLVE THE ROWS AND COLUMNS
  </div>
);

export const CatBadgeRow = ({ level, score, catImg }) => (
  <div className="cat-badge-row">
    <div className="badge level-badge">LEVEL {level}</div>
    <div className="cat-container">
      <img src={catImg} alt="Cat Mascot" className="cat-illustration" />
    </div>
    <div className="badge score-badge">SCORE {score}</div>
  </div>
);
