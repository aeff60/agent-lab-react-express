import BingoBoard from './BingoBoard';

export default function GameScreen({ session, winningSquareIds, onToggle, onReset }) {
  return (
    <div className="game-screen">
      <div className="game-header">
        <h1>Social Bingo</h1>
        <button className="btn-secondary" onClick={onReset}>
          New Game
        </button>
      </div>
      {session.game_state === 'bingo' && (
        <div className="bingo-banner">🎉 BINGO!</div>
      )}
      <BingoBoard
        board={session.board}
        winningSquareIds={winningSquareIds}
        onToggle={onToggle}
        gameState={session.game_state}
      />
    </div>
  );
}
