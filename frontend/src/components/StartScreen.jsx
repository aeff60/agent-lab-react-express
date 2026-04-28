export default function StartScreen({ onStart, loading }) {
  return (
    <div className="start-screen">
      <div className="start-card">
        <h1>Social Bingo</h1>
        <p>Find people who match these descriptions and mark off your card!</p>
        <button className="btn-primary" onClick={onStart} disabled={loading}>
          {loading ? 'Setting up...' : 'Start Game'}
        </button>
      </div>
    </div>
  );
}
