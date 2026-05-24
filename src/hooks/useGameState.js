import { useState, useEffect, useCallback, useRef } from 'react';
import {
  ROWS, COLS, FALL_INTERVAL,
  randomPiece, canPlace, placePiece, clearLines, anyPieceFits
} from '../utils/gameLogic';

const emptyBoard = () => Array.from({ length: ROWS }, () => Array(COLS).fill(null));

export function useGameState() {
  const [board, setBoard] = useState(emptyBoard());
  const [fallingPiece, setFallingPiece] = useState(null); // { piece, row, col }
  const [tray, setTray] = useState([null, null, null]);   // 3 pieces in tray
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => parseInt(localStorage.getItem('bb-best') || '0'));
  const [combo, setCombo] = useState(0);
  const [comboText, setComboText] = useState('');
  const [clearedCells, setClearedCells] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [phase, setPhase] = useState('tray'); // 'tray' | 'falling'
  const [dragInfo, setDragInfo] = useState(null); // { pieceIndex, piece }

  const boardRef = useRef(board);
  const fallingRef = useRef(fallingPiece);
  boardRef.current = board;
  fallingRef.current = fallingPiece;

  // Fill tray with 3 pieces
  const dealTray = useCallback(() => {
    setTray([randomPiece(), randomPiece(), randomPiece()]);
    setPhase('tray');
  }, []);

  useEffect(() => {
    dealTray();
  }, []);

  // FALLING LOGIC: auto-drop the falling piece
  const fallTimer = useRef(null);

  const lockFallingPiece = useCallback((fp, currentBoard) => {
    const newBoard = placePiece(currentBoard, fp.piece, fp.row, fp.col);
    const result = clearLines(newBoard);

    if (result.clearedCells.length > 0) {
      setClearedCells(result.clearedCells);
      setTimeout(() => setClearedCells([]), 350);
    }

    const newScore = result.score;
    const lines = result.lines;
    setScore(s => {
      const next = s + newScore;
      setBest(b => {
        const nb = Math.max(b, next);
        localStorage.setItem('bb-best', nb);
        return nb;
      });
      return next;
    });

    if (lines > 1) {
      setComboText(`COMBO x${lines}! +${newScore}`);
      setCombo(c => c + 1);
      setTimeout(() => setComboText(''), 1500);
    }

    setBoard(result.board);
    setFallingPiece(null);
    setPhase('tray');

    // Check if any tray piece can fit
    setTimeout(() => {
      setTray(tr => {
        const remaining = tr.filter(Boolean);
        if (remaining.length === 0) {
          dealTray();
          return tr;
        }
        const fits = anyPieceFits(result.board, remaining);
        if (!fits) setGameOver(true);
        return tr;
      });
    }, 50);
  }, [dealTray]);

  useEffect(() => {
    if (!fallingPiece || phase !== 'falling') return;
    clearInterval(fallTimer.current);
    fallTimer.current = setInterval(() => {
      setFallingPiece(fp => {
        if (!fp) return null;
        const nextRow = fp.row + 1;
        if (!canPlace(boardRef.current, fp.piece, nextRow, fp.col)) {
          // Lock immediately in effect below
          return { ...fp, locking: true };
        }
        return { ...fp, row: nextRow };
      });
    }, FALL_INTERVAL);
    return () => clearInterval(fallTimer.current);
  }, [fallingPiece?.piece, phase]);

  // Handle locking when locking flag is set
  useEffect(() => {
    if (fallingPiece?.locking) {
      clearInterval(fallTimer.current);
      lockFallingPiece(fallingPiece, boardRef.current);
    }
  }, [fallingPiece?.locking]);

  // Launch a piece from tray into falling mode
  const launchPiece = useCallback((pieceIndex) => {
    const piece = tray[pieceIndex];
    if (!piece) return;
    // Start at top, horizontally centered
    const startCol = Math.max(0, Math.floor((COLS - piece.cols) / 2));
    const startRow = 0;
    if (!canPlace(board, piece, startRow, startCol)) return;

    setTray(tr => tr.map((p, i) => (i === pieceIndex ? null : p)));
    setFallingPiece({ piece, row: startRow, col: startCol });
    setPhase('falling');
  }, [tray, board]);

  // Move falling piece left/right
  const moveFalling = useCallback((dir) => {
    setFallingPiece(fp => {
      if (!fp) return fp;
      const nextCol = fp.col + dir;
      if (canPlace(boardRef.current, fp.piece, fp.row, nextCol)) {
        return { ...fp, col: nextCol };
      }
      return fp;
    });
  }, []);

  // Hard drop
  const hardDrop = useCallback(() => {
    setFallingPiece(fp => {
      if (!fp) return fp;
      let row = fp.row;
      while (canPlace(boardRef.current, fp.piece, row + 1, fp.col)) row++;
      return { ...fp, row, locking: true };
    });
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handler = (e) => {
      if (gameOver) return;
      if (phase === 'falling') {
        if (e.key === 'ArrowLeft') { e.preventDefault(); moveFalling(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); moveFalling(1); }
        if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); hardDrop(); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, gameOver, moveFalling, hardDrop]);

  // Drag-and-drop: drop onto a board cell
  const dropOnCell = useCallback((row, col) => {
    if (!dragInfo) return;
    const { pieceIndex, piece } = dragInfo;
    if (!canPlace(board, piece, row, col)) return;

    const newBoard = placePiece(board, piece, row, col);
    const result = clearLines(newBoard);

    if (result.clearedCells.length > 0) {
      setClearedCells(result.clearedCells);
      setTimeout(() => setClearedCells([]), 350);
    }

    setScore(s => {
      const next = s + result.score;
      setBest(b => { const nb = Math.max(b, next); localStorage.setItem('bb-best', nb); return nb; });
      return next;
    });

    if (result.lines > 1) {
      setComboText(`COMBO x${result.lines}! +${result.score}`);
      setTimeout(() => setComboText(''), 1500);
    }

    setBoard(result.board);
    const newTray = tray.map((p, i) => (i === pieceIndex ? null : p));
    const remaining = newTray.filter(Boolean);
    if (remaining.length === 0) {
      setTray([randomPiece(), randomPiece(), randomPiece()]);
    } else {
      setTray(newTray);
      if (!anyPieceFits(result.board, remaining)) setGameOver(true);
    }
    setDragInfo(null);
  }, [dragInfo, board, tray]);

  const [hoverCell, setHoverCell] = useState(null); // { row, col } when dragging

  const resetGame = useCallback(() => {
    setBoard(emptyBoard());
    setFallingPiece(null);
    setScore(0);
    setCombo(0);
    setComboText('');
    setClearedCells([]);
    setGameOver(false);
    setDragInfo(null);
    setHoverCell(null);
    dealTray();
  }, [dealTray]);

  return {
    board, fallingPiece, tray, score, best, combo, comboText,
    clearedCells, gameOver, phase, dragInfo, setDragInfo, hoverCell, setHoverCell,
    launchPiece, moveFalling, hardDrop, dropOnCell, resetGame,
  };
}
