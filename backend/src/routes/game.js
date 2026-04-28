const { Router } = require('express');
const pool = require('../db');
const { generateBoard, toggleSquare, checkBingo } = require('../gameLogic');
const { QUESTIONS } = require('../data');

const router = Router();

// Validate session ID to prevent injection (alphanumeric + hyphens, max 64 chars)
const SESSION_ID_RE = /^[a-zA-Z0-9_-]{1,64}$/;

function validateSessionId(id) {
  return SESSION_ID_RE.test(id);
}

async function getOrCreateSession(id) {
  const result = await pool.query('SELECT * FROM game_sessions WHERE id = $1', [id]);
  if (result.rows.length > 0) return result.rows[0];

  const created = await pool.query(
    `INSERT INTO game_sessions (id, game_state, board, winning_line, show_bingo_modal)
     VALUES ($1, 'start', '[]', NULL, FALSE)
     RETURNING *`,
    [id],
  );
  return created.rows[0];
}

async function saveSession(id, { game_state, board, winning_line, show_bingo_modal }) {
  const result = await pool.query(
    `UPDATE game_sessions
     SET game_state = $2,
         board = $3,
         winning_line = $4,
         show_bingo_modal = $5,
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [
      id,
      game_state,
      JSON.stringify(board),
      winning_line ? JSON.stringify(winning_line) : null,
      show_bingo_modal,
    ],
  );
  return result.rows[0];
}

// GET /api/session/:id — get or create session
router.get('/:id', async (req, res) => {
  if (!validateSessionId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid session ID' });
  }
  try {
    const session = await getOrCreateSession(req.params.id);
    res.json(session);
  } catch (err) {
    console.error('GET session error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/session/:id/start — start a new game
router.post('/:id/start', async (req, res) => {
  if (!validateSessionId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid session ID' });
  }
  try {
    await getOrCreateSession(req.params.id);
    const board = generateBoard(QUESTIONS);
    const updated = await saveSession(req.params.id, {
      game_state: 'playing',
      board,
      winning_line: null,
      show_bingo_modal: false,
    });
    res.json(updated);
  } catch (err) {
    console.error('POST start error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/session/:id/toggle/:squareId — toggle a square
router.post('/:id/toggle/:squareId', async (req, res) => {
  if (!validateSessionId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid session ID' });
  }
  const squareId = parseInt(req.params.squareId, 10);
  if (isNaN(squareId) || squareId < 0 || squareId >= 25) {
    return res.status(400).json({ error: 'Invalid square ID' });
  }
  try {
    const session = await getOrCreateSession(req.params.id);
    if (session.game_state !== 'playing') {
      return res.json(session);
    }

    const board = toggleSquare(session.board, squareId);
    const winningLine = session.winning_line ?? checkBingo(board);
    const isNewBingo = !session.winning_line && winningLine;
    const gameState = winningLine ? 'bingo' : 'playing';
    const showModal = isNewBingo ? true : session.show_bingo_modal;

    const updated = await saveSession(req.params.id, {
      game_state: gameState,
      board,
      winning_line: winningLine,
      show_bingo_modal: showModal,
    });
    res.json(updated);
  } catch (err) {
    console.error('POST toggle error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/session/:id/reset — reset game to start state
router.post('/:id/reset', async (req, res) => {
  if (!validateSessionId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid session ID' });
  }
  try {
    await getOrCreateSession(req.params.id);
    const updated = await saveSession(req.params.id, {
      game_state: 'start',
      board: [],
      winning_line: null,
      show_bingo_modal: false,
    });
    res.json(updated);
  } catch (err) {
    console.error('POST reset error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/session/:id/dismiss-modal — dismiss bingo modal, keep playing
router.post('/:id/dismiss-modal', async (req, res) => {
  if (!validateSessionId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid session ID' });
  }
  try {
    const session = await getOrCreateSession(req.params.id);
    const updated = await saveSession(req.params.id, {
      game_state: 'playing',
      board: session.board,
      winning_line: session.winning_line,
      show_bingo_modal: false,
    });
    res.json(updated);
  } catch (err) {
    console.error('POST dismiss-modal error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
