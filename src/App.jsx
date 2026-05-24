import React from 'react';
import Board from './components/Board';
import PieceTray from './components/PieceTray';
import ScoreBoard from './components/ScoreBoard';
import GameOverOverlay from './components/GameOverOverlay';
import Controls from './components/Controls';
import { useGameState } from './hooks/useGameState';

export default function App() {
  const {
    board, fallingPiece, tray, score, best, comboText,
    clearedCells, gameOver, phase, dragInfo, setDragInfo,
    hoverCell, setHoverCell,
    launchPiece, dropOnCell, resetGame,
  } = useGameState();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 0,
      minHeight: '100vh',
      justifyContent: 'center',
      background: '#0a0a0f',
      position: 'relative',
    }}>
      {/* Background grid shimmer */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(79,143,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(79,143,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }} />

      {/* Title */}
      <div style={{
        fontFamily: "'Black Han Sans', sans-serif",
        fontSize: 32,
        letterSpacing: 6,
        color: '#f0f0f8',
        marginBottom: 20,
        zIndex: 1,
        textShadow: '0 0 30px rgba(79,143,255,0.4)',
      }}>
        BLOCK<span style={{ color: '#ff4f8f', textShadow: '0 0 30px rgba(255,79,143,0.5)' }}>BLAST</span>
      </div>

      {/* Main game area */}
      <div style={{
        display: 'flex',
        gap: 20,
        alignItems: 'flex-start',
        zIndex: 1,
      }}>
        {/* Left: Score */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingTop: 4 }}>
          <ScoreBoard score={score} best={best} comboText={comboText} />
          <button
            onClick={resetGame}
            style={{
              marginTop: 16,
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#556688',
              fontFamily: "'DM Mono', monospace",
              fontSize: 10,
              letterSpacing: 1,
              padding: '6px 14px',
              borderRadius: 6,
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.target.style.color = '#aabbcc'; e.target.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            onMouseLeave={e => { e.target.style.color = '#556688'; e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            NEW GAME
          </button>
        </div>

        {/* Center: Board */}
        <div style={{ position: 'relative' }}>
          <Board
            board={board}
            fallingPiece={fallingPiece}
            clearedCells={clearedCells}
            dragInfo={dragInfo}
            hoverCell={hoverCell}
            setHoverCell={setHoverCell}
            dropOnCell={dropOnCell}
          />
          <GameOverOverlay
            show={gameOver}
            score={score}
            best={best}
            onRestart={resetGame}
          />
        </div>

        {/* Right: Tray */}
        <div style={{ display: 'flex', flexDirection: 'column', paddingTop: 4 }}>
          <PieceTray
            tray={tray}
            phase={phase}
            dragInfo={dragInfo}
            setDragInfo={setDragInfo}
            launchPiece={launchPiece}
          />
          <Controls phase={phase} />
        </div>
      </div>
    </div>
  );
}
