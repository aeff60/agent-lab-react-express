export default function BingoModal({ onDismiss }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Bingo!">
      <div className="modal">
        <h2>🎉 BINGO!</h2>
        <p>Congratulations! You completed a line!</p>
        <button className="btn-primary" onClick={onDismiss}>
          Continue Playing
        </button>
      </div>
    </div>
  );
}
