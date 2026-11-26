import { getColor } from "../data/colors.js";

export default function Modal({ status, solution, attempts, onRestart }) {
  const won = status === "WON";
  return (
    <div className="modal-backdrop">
      <section
        className="dialog result-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-title"
      >
        <div className={`result-symbol ${won ? "win-symbol" : "loss-symbol"}`}>
          {won ? "✓" : "!"}
        </div>
        <p className="eyebrow">GAME COMPLETE</p>
        <h2 id="result-title">
          {won ? "You cracked the code!" : "Good effort!"}
        </h2>
        <p className="dialog-intro">
          {won
            ? `You found the secret sequence in ${attempts} ${attempts === 1 ? "attempt" : "attempts"}.`
            : "You used all six attempts. Try another round!"}
        </p>
        <p className="solution-label">THE SECRET CODE</p>
        <div className="solution-colors">
          {solution.map((id, index) => {
            const color = getColor(id);
            return (
              <span
                key={index}
                style={{ background: color.hex }}
                title={color.name}
              />
            );
          })}
        </div>
        <button className="submit-button full-button" onClick={onRestart}>
          Play Again <span>↻</span>
        </button>
      </section>
    </div>
  );
}
