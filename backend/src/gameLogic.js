const { FREE_SPACE } = require('./data');

const BOARD_SIZE = 5;
const CENTER_INDEX = 12; // 5x5 grid center

/**
 * Shuffle an array using Fisher-Yates.
 * @param {any[]} arr
 */
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generate a new 5x5 bingo board.
 * @param {string[]} questions
 */
function generateBoard(questions) {
  const pool = shuffle(questions).slice(0, 24);
  let qIndex = 0;
  return Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, i) => {
    if (i === CENTER_INDEX) {
      return { id: i, text: FREE_SPACE, is_marked: true, is_free_space: true };
    }
    return { id: i, text: pool[qIndex++], is_marked: false, is_free_space: false };
  });
}

/**
 * Toggle a square's marked state. Returns a new board array.
 * @param {object[]} board
 * @param {number} squareId
 */
function toggleSquare(board, squareId) {
  return board.map((sq) =>
    sq.id === squareId && !sq.is_free_space
      ? { ...sq, is_marked: !sq.is_marked }
      : sq,
  );
}

/** All possible winning lines (rows, cols, diagonals). */
const WINNING_LINES = (() => {
  const lines = [];
  for (let row = 0; row < BOARD_SIZE; row++) {
    lines.push({
      type: 'row',
      index: row,
      squares: Array.from({ length: BOARD_SIZE }, (_, col) => row * BOARD_SIZE + col),
    });
  }
  for (let col = 0; col < BOARD_SIZE; col++) {
    lines.push({
      type: 'column',
      index: col,
      squares: Array.from({ length: BOARD_SIZE }, (_, row) => row * BOARD_SIZE + col),
    });
  }
  lines.push({ type: 'diagonal', index: 0, squares: [0, 6, 12, 18, 24] });
  lines.push({ type: 'diagonal', index: 1, squares: [4, 8, 12, 16, 20] });
  return lines;
})();

/**
 * Check if a board has a bingo. Returns the winning line or null.
 * @param {object[]} board
 */
function checkBingo(board) {
  return WINNING_LINES.find((line) => line.squares.every((idx) => board[idx].is_marked)) ?? null;
}

module.exports = { generateBoard, toggleSquare, checkBingo };
