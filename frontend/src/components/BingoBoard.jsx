export default function BingoBoard({ board, winningSquareIds, onToggle, gameState }) {
  const isPlayable = gameState === 'playing';
  return (
    <div className="bingo-grid">
      {board.map((square) => (
        <button
          key={square.id}
          className={[
            'bingo-square',
            square.is_marked ? 'marked' : '',
            square.is_free_space ? 'free-space' : '',
            winningSquareIds.has(square.id) ? 'winning' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          onClick={() => isPlayable && !square.is_free_space && onToggle(square.id)}
          disabled={square.is_free_space || !isPlayable}
          aria-pressed={square.is_marked}
          aria-label={square.text}
        >
          {square.text}
        </button>
      ))}
    </div>
  );
}
