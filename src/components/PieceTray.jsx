import React, { useRef } from 'react';

const MINI = 20;
const GAP = 3;

function PiecePreview({ piece }) {
  if (!piece) return null;
  const maxRow = Math.max(...piece.shape.map(([r]) => r));
  const maxCol = Math.max(...piece.shape.map(([, c]) => c));
  const cells = new Set(piece.shape.map(([r, c]) => `${r},${c}`));
  const w = (maxCol + 1) * (MINI + GAP) - GAP;
  const h = (maxRow + 1) * (MINI + GAP) - GAP;

  return (
    <div style={{ position: 'relative', width: w, height: h }}>
      {Array.from({ length: maxRow + 1 }, (_, r) =>
        Array.from({ length: maxCol + 1 }, (_, c) => {
          const filled = cells.has(`${r},${c}`);
          return (
            <div key={`${r},${c}`} style={{
              position: 'absolute',
              left: c * (MINI + GAP),
              top: r * (MINI + GAP),
              width: MINI,
              height: MINI,
              borderRadius: 4,
              background: filled ? piece.color.fill : 'transparent',
              boxShadow: filled ? `0 0 8px ${piece.color.glow}` : 'none',
              transition: 'background 0.1s',
            }}>
              {filled && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 60%)',
                  borderRadius: 3,
                }} />
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default function PieceTray({ tray, phase, dragInfo, setDragInfo, launchPiece }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}>
      <div style={{ fontSize: 10, letterSpacing: 2, color: '#4466aa', textTransform: 'uppercase', marginBottom: 4 }}>
        Next Pieces
      </div>
      {tray.map((piece, i) => (
        <PieceSlot
          key={i}
          piece={piece}
          index={i}
          phase={phase}
          isSelected={dragInfo?.pieceIndex === i}
          setDragInfo={setDragInfo}
          launchPiece={launchPiece}
        />
      ))}
      <div style={{ fontSize: 9, color: '#334466', lineHeight: 1.7, marginTop: 4, letterSpacing: 0.5 }}>
        Drag to board<br />or click to drop
      </div>
    </div>
  );
}

function PieceSlot({ piece, index, phase, isSelected, setDragInfo, launchPiece }) {
  const dragImgRef = useRef(null);

  const handleDragStart = (e) => {
    if (!piece) return;
    setDragInfo({ pieceIndex: index, piece });
    // Transparent drag image
    const blank = document.createElement('div');
    blank.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px';
    document.body.appendChild(blank);
    e.dataTransfer.setDragImage(blank, 0, 0);
    setTimeout(() => document.body.removeChild(blank), 0);
  };

  const handleDragEnd = () => {
    setDragInfo(null);
  };

  const handleClick = () => {
    if (piece && phase === 'tray') launchPiece(index);
  };

  return (
    <div
      draggable={!!piece}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      style={{
        width: 120,
        height: 90,
        background: isSelected ? 'rgba(79,143,255,0.12)' : '#0f0f1e',
        border: `1px solid ${isSelected ? 'rgba(79,143,255,0.5)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: piece ? 'grab' : 'default',
        opacity: piece ? 1 : 0.25,
        transition: 'all 0.15s',
        transform: isSelected ? 'scale(0.95)' : 'scale(1)',
        boxShadow: isSelected ? '0 0 20px rgba(79,143,255,0.2)' : 'none',
        userSelect: 'none',
      }}
    >
      {piece && <PiecePreview piece={piece} />}
    </div>
  );
}
