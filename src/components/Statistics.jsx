export default function Statistics({ stats }) {
  const percentage = stats.played
    ? Math.round((stats.won / stats.played) * 100)
    : 0;
  return (
    <section className="stats-card">
      <p className="eyebrow">YOUR PERFORMANCE</p>
      <h3>Game statistics</h3>
      <div className="stats-grid">
        <div>
          <strong>{stats.played}</strong>
          <span>Played</span>
        </div>
        <div>
          <strong>{stats.won}</strong>
          <span>Won</span>
        </div>
        <div>
          <strong>{percentage}%</strong>
          <span>Win rate</span>
        </div>
      </div>
    </section>
  );
}
