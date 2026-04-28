import { useState, useEffect, useCallback } from 'react';
import { getSession, startGame, toggleSquare, resetGame, dismissModal } from './api';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import BingoModal from './components/BingoModal';

function getSessionId() {
  let id = localStorage.getItem('bingo_session_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('bingo_session_id', id);
  }
  return id;
}

const SESSION_ID = getSessionId();

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getSession(SESSION_ID).then(setSession).catch((err) => setError(err.message));
  }, []);

  const handleStart = useCallback(async () => {
    setLoading(true);
    try {
      const updated = await startGame(SESSION_ID);
      setSession(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleToggle = useCallback(async (squareId) => {
    try {
      const updated = await toggleSquare(SESSION_ID, squareId);
      setSession(updated);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const handleReset = useCallback(async () => {
    setLoading(true);
    try {
      const updated = await resetGame(SESSION_ID);
      setSession(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDismissModal = useCallback(async () => {
    try {
      const updated = await dismissModal(SESSION_ID);
      setSession(updated);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  if (error) {
    return (
      <div className="error-screen">
        <p>Connection error: {error}</p>
        <button onClick={() => { setError(null); window.location.reload(); }}>Retry</button>
      </div>
    );
  }

  if (!session) return <div className="loading">Loading...</div>;

  const winningSquareIds = session.winning_line
    ? new Set(session.winning_line.squares)
    : new Set();

  return (
    <div className="app">
      {session.game_state === 'start' && (
        <StartScreen onStart={handleStart} loading={loading} />
      )}
      {(session.game_state === 'playing' || session.game_state === 'bingo') && (
        <GameScreen
          session={session}
          winningSquareIds={winningSquareIds}
          onToggle={handleToggle}
          onReset={handleReset}
        />
      )}
      {session.show_bingo_modal && (
        <BingoModal onDismiss={handleDismissModal} />
      )}
    </div>
  );
}
