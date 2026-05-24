import React, { useRef } from 'react';
import { ROWS, COLS, CELL_SIZE, GAP, canPlace } from '../utils/gameLogic';

const TOTAL_CELL = CELL_SIZE + GAP;

export default function Board({
  board, fallingPiece, clearedCells,
  dragInfo, hoverCell, setHoverCell, dropOnCell,
}) {
  const boardRef = useRef(null);

  // Compute ghost row for falling piece
  let ghostRow = null;
  if (fallingPiece && !fallingPiece.locking) {
    let row = fallingPiece.row;
    while (canPlace(board, fallingPiece.piece, row + 1, fallingPiece.col)) row++;
    if (row !== fallingPiece.row) ghostRow = row;
  }

  // Cells occupied by falling piece
  const fallingCells = new Set();
  if (fallingPiece) {
    for (const [r, c] of fallingPiece.piece.shape) {
      fallingCells.add(`${fallingPiece.row + r},${fallingPiece.col + c}`);
    }
  }

  const ghostCells = new Set();
  if (ghostRow !== null) {
    for (const [r, c] of fallingPiece.piece.shape) {
      ghostCells.add(`${ghostRow + r},${fallingPiece.col + c}`);
    }
  }

  const clearedSet = new Set(clearedCells.map(([r, c]) => `${r},${c}`));

  // Drag-over preview
  const previewCells = new Set();
  let previewValid = false;
  if (dragInfo && hoverCell) {
    previewValid = canPlace(board, dragInfo.piece, hoverCell.row, hoverCell.col);
    for (const [r, c] of dragInfo.piece.shape) {
      previewCells.add(`${hoverCell.row + r},${hoverCell.col + c}`);
    }
  }

  const getCellFromEvent = (e) => {
    const rect = boardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 8;
    const y = e.clientY - rect.top - 8;
    const col = Math.floor(x / TOTAL_CELL);
    const row = Math.floor(y / TOTAL_CELL);
    if (row >= 0 && row < ROWS && col >= 0 && col < COLS) return { row, col };
    return null;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    const cell = getCellFromEvent(e);
    if (cell) setHoverCell(cell);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const cell = getCellFromEvent(e);
    if (cell) dropOnCell(cell.row, cell.col);
    setHoverCell(null);
  };

  const handleDragLeave = () => setHoverCell(null);

  const boardPx = COLS * TOTAL_CELL - GAP + 16;
  const boardH = ROWS * TOTAL_CELL - GAP + 16;

  return (
    <div
      ref={boardRef}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragLeave={handleDragLeave}
      style={{
        width: boardPx,
        height: boardH,
        background: '#0d0d18',
        border: '1px solid rgba(79,143,255,0.2)',
        borderRadius: 12,
        padding: 8,
        display: 'grid',
        gridTemplateColumns: `repeat(${COLS}, ${CELL_SIZE}px)`,
        gridTemplateRows: `repeat(${ROWS}, ${CELL_SIZE}px)`,
        gap: GAP,
        position: 'relative',
        boxShadow: '0 0 40px rgba(79,143,255,0.08), inset 0 0 60px rgba(0,0,0,0.4)',
      }}
    >
      {Array.from({ length: ROWS }, (_, r) =>
        Array.from({ length: COLS }, (_, c) => {
          const key = `${r},${c}`;
          const isClearing = clearedSet.has(key);
          const isFalling = fallingCells.has(key);
          const isGhost = ghostCells.has(key) && !fallingCells.has(key);
          const isPreview = previewCells.has(key);
          const boardColor = board[r][c];
          const fallingColor = isFalling ? fallingPiece.piece.color : null;

          let bg = '#0f0f1e';
          let shadow = 'none';
          let opacity = 1;
          let border = '1px solid rgba(255,255,255,0.03)';
          let transform = 'scale(1)';

          if (isClearing) {
            bg = '#ffffff';
            shadow = '0 0 16px #fff';
            transform = 'scale(1.1)';
          } else if (isFalling) {
            bg = fallingColor.fill;
            shadow = `0 0 12px ${fallingColor.glow}`;
          } else if (isGhost) {
            bg = 'transparent';
            border = `1.5px dashed ${fallingPiece.piece.color.fill}55`;
            opacity = 0.5;
          } else if (isPreview && !isClearing) {
            bg = previewValid ? (dragInfo.piece.color.fill + '88') : 'rgba(255,60,60,0.4)';
            shadow = previewValid ? `0 0 10px ${dragInfo.piece.color.glow}` : 'none';
          } else if (boardColor) {
            bg = boardColor.fill;
            shadow = `0 0 8px ${boardColor.glow}40`;
          }

          return (
            <div
              key={key}
              style={{
                width: CELL_SIZE,
                height: CELL_SIZE,
                borderRadius: 6,
                background: bg,
                border,
                boxShadow: shadow,
                opacity,
                transform,
                transition: isClearing ? 'transform 0.15s, opacity 0.25s' : 'background 0.08s',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {(isFalling || boardColor) && !isClearing && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)',
                  borderRadius: 5,
                }} />
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
