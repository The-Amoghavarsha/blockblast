import React from 'react';

export default function Controls({ phase }) {
  return (
    <div style={{
      marginTop: 16,
      fontSize: 9,
      color: '#334466',
      lineHeight: 2,
      letterSpacing: 0.5,
    }}>
      {phase === 'falling' ? (
        <>
          <Key k="←→" /> Move &nbsp; <Key k="↓ / Space" /> Drop
        </>
      ) : (
        <>Click piece to launch · Drag to place</>
      )}
    </div>
  );
}

function Key({ k }) {
  return (
    <span style={{
      background: '#1a1a2e',
      border: '1px solid #334466',
      borderRadius: 4,
      padding: '1px 5px',
      fontSize: 9,
      letterSpacing: 0.5,
      color: '#5577aa',
    }}>{k}</span>
  );
}
