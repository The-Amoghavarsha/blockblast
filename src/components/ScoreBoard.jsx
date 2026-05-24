import React from 'react';

export default function ScoreBoard({ score, best, comboText }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }}>
      <ScoreCard label="SCORE" value={score} accent="#4f8fff" />
      <ScoreCard label="BEST" value={best} accent="#ff4f8f" />
      {comboText && (
        <div style={{
          fontSize: 13,
          fontWeight: 600,
          color: '#ffb04f',
          letterSpacing: 1,
          textAlign: 'right',
          animation: 'fadeIn 0.2s ease',
          textShadow: '0 0 12px rgba(255,176,79,0.6)',
        }}>
          {comboText}
        </div>
      )}
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}

function ScoreCard({ label, value, accent }) {
  return (
    <div style={{
      background: '#0f0f1e',
      border: `1px solid ${accent}33`,
      borderRadius: 8,
      padding: '8px 16px',
      minWidth: 120,
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 9, letterSpacing: 2, color: accent + 'aa', marginBottom: 2 }}>{label}</div>
      <div style={{
        fontSize: 26,
        fontWeight: 600,
        color: '#f0f0f8',
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: 1,
      }}>
        {value.toLocaleString()}
      </div>
    </div>
  );
}
