export const ROWS = 8;
export const COLS = 8;
export const CELL_SIZE = 52;
export const GAP = 3;
export const FALL_INTERVAL = 900; // ms per row drop

export const COLORS = [
  { fill: '#4f8fff', glow: 'rgba(79,143,255,0.6)', dark: '#1a3a7a' },
  { fill: '#ff4f8f', glow: 'rgba(255,79,143,0.6)', dark: '#7a1a3a' },
  { fill: '#4fffb0', glow: 'rgba(79,255,176,0.6)', dark: '#1a7a4f' },
  { fill: '#ffb04f', glow: 'rgba(255,176,79,0.6)', dark: '#7a4f1a' },
  { fill: '#c44fff', glow: 'rgba(196,79,255,0.6)', dark: '#4f1a7a' },
  { fill: '#ff6b4f', glow: 'rgba(255,107,79,0.6)', dark: '#7a2a1a' },
  { fill: '#4fffff', glow: 'rgba(79,255,255,0.6)', dark: '#1a6a7a' },
];

// Each piece: array of [row, col] offsets from origin
export const PIECE_SHAPES = [
  // 2x2 square
  [[0,0],[0,1],[1,0],[1,1]],
  // L
  [[0,0],[1,0],[2,0],[2,1]],
  // J
  [[0,1],[1,1],[2,1],[2,0]],
  // T
  [[0,1],[1,0],[1,1],[1,2]],
  // S
  [[0,1],[0,2],[1,0],[1,1]],
  // Z
  [[0,0],[0,1],[1,1],[1,2]],
  // I horizontal
  [[0,0],[0,1],[0,2],[0,3]],
  // I vertical
  [[0,0],[1,0],[2,0],[3,0]],
  // 3x1
  [[0,0],[0,1],[0,2]],
  // 1x3
  [[0,0],[1,0],[2,0]],
  // Small L
  [[0,0],[1,0],[1,1]],
  // Small J
  [[0,1],[1,0],[1,1]],
  // Small S
  [[0,0],[0,1],[1,1]],
  // 2x1
  [[0,0],[0,1]],
  // 1x2
  [[0,0],[1,0]],
  // single
  [[0,0]],
  // big L
  [[0,0],[1,0],[2,0],[2,1],[2,2]],
  // plus
  [[0,1],[1,0],[1,1],[1,2],[2,1]],
  // corner
  [[0,0],[0,1],[0,2],[1,0],[2,0]],
];

export function randomPiece() {
  const shape = PIECE_SHAPES[Math.floor(Math.random() * PIECE_SHAPES.length)];
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  // Bounding box
  const maxRow = Math.max(...shape.map(([r]) => r));
  const maxCol = Math.max(...shape.map(([, c]) => c));
  return { shape, color, rows: maxRow + 1, cols: maxCol + 1 };
}

export function canPlace(board, piece, originRow, originCol) {
  for (const [r, c] of piece.shape) {
    const br = originRow + r;
    const bc = originCol + c;
    if (br < 0 || br >= ROWS || bc < 0 || bc >= COLS) return false;
    if (board[br][bc]) return false;
  }
  return true;
}

export function placePiece(board, piece, originRow, originCol) {
  const newBoard = board.map(row => [...row]);
  for (const [r, c] of piece.shape) {
    newBoard[originRow + r][originCol + c] = piece.color;
  }
  return newBoard;
}

export function clearLines(board) {
  let cleared = 0;
  const newBoard = board.map(row => [...row]);
  const clearedRows = [];
  const clearedCols = [];

  for (let r = 0; r < ROWS; r++) {
    if (newBoard[r].every(cell => cell !== null)) clearedRows.push(r);
  }
  for (let c = 0; c < COLS; c++) {
    if (newBoard.every(row => row[c] !== null)) clearedCols.push(c);
  }

  const toClear = new Set();
  clearedRows.forEach(r => { for (let c = 0; c < COLS; c++) toClear.add(`${r},${c}`); });
  clearedCols.forEach(c => { for (let r = 0; r < ROWS; r++) toClear.add(`${r},${c}`); });

  toClear.forEach(key => {
    const [r, c] = key.split(',').map(Number);
    newBoard[r][c] = null;
    cleared++;
  });

  const lines = clearedRows.length + clearedCols.length;
  const score = lines > 0 ? toClear.size * 10 * lines : 0;

  return { board: newBoard, score, lines, clearedCells: [...toClear].map(k => k.split(',').map(Number)) };
}

export function anyPieceFits(board, pieces) {
  return pieces.some(p => {
    if (!p) return false;
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++)
        if (canPlace(board, p, r, c)) return true;
    return false;
  });
}
