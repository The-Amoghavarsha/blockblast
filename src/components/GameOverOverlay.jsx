import React from 'react';

export default function GameOverOverlay({ score, best, onRestart, show }) {
  if (!show) return null;
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(5,5,15,0.92)',
      borderRadius: 12,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 50,
      backdropFilter: 'blur(4px)',
      animation: 'overlayIn 0.3s ease',
    }}>
      <div style={{
        fontSize: 36,
        fontFamily: "'Black Han Sans', sans-serif",
        color: '#ff4f8f',
        letterSpacing: 4,
        marginBottom: 8,
        textShadow: '0 0 24px rgba(255,79,143,0.7)',
      }}>
        GAME OVER
      </div>
      <div style={{ fontSize: 13, color: '#6677aa', marginBottom: 4, letterSpacing: 1 }}>
        SCORE
      </div>
      <div style={{ fontSize: 42, color: '#f0f0f8', fontWeight: 600, marginBottom: 6, letterSpacing: 2 }}>
        {score.toLocaleString()}
      </div>
      {score >= best && score > 0 && (
        <div style={{
          fontSize: 11, color: '#ffb04f', letterSpacing: 2, marginBottom: 16,
          textShadow: '0 0 8px rgba(255,176,79,0.6)',
        }}>
          ★ NEW BEST ★
        </div>
      )}
      <div style={{ marginBottom: 16 }} />
      <button
        onClick={onRestart}
        style={{
          background: 'transparent',
          border: '1px solid rgba(79,143,255,0.5)',
          color: '#4f8fff',
          fontFamily: "'DM Mono', monospace",
          fontSize: 13,
          letterSpacing: 2,
          padding: '10px 32px',
          borderRadius: 8,
          cursor: 'pointer',
          transition: 'all 0.15s',
          textTransform: 'uppercase',
        }}
        onMouseEnter={e => {
          e.target.style.background = 'rgba(79,143,255,0.15)';
          e.target.style.boxShadow = '0 0 20px rgba(79,143,255,0.3)';
        }}
        onMouseLeave={e => {
          e.target.style.background = 'transparent';
          e.target.style.boxShadow = 'none';
        }}
      >
        PLAY AGAIN
      </button>
      <style>{`@keyframes overlayIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </div>
  );
}
