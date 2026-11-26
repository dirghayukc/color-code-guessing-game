export default function Help({ onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="dialog help-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close instructions"
        >
          ×
        </button>
        <p className="eyebrow">HOW TO PLAY</p>
        <h2 id="help-title">Crack the color code</h2>
        <p className="dialog-intro">
          Discover the hidden sequence of four colors in six attempts or fewer.
        </p>
        <ol className="instruction-list">
          <li>
            <b>Choose four colors</b>
            <span>
              Select colors from the palette. Repeated colors are allowed.
            </span>
          </li>
          <li>
            <b>Submit your guess</b>
            <span>Use the Submit Guess button or press Enter.</span>
          </li>
          <li>
            <b>Read the clues</b>
            <span>
              Green means correct color and position; yellow means correct
              color, wrong position; grey means the color is not in the code.
            </span>
          </li>
        </ol>
        <div className="example-feedback">
          <span>
            <i className="feedback-dot correct" /> Correct spot
          </span>
          <span>
            <i className="feedback-dot present" /> Wrong spot
          </span>
          <span>
            <i className="feedback-dot absent" /> Not included
          </span>
        </div>
        <button className="submit-button full-button" onClick={onClose}>
          Got it
        </button>
      </section>
    </div>
  );
}
