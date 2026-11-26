export default function ColorPalette({
  colors,
  currentGuess,
  onSelect,
  onClear,
  onSubmit,
  disabled,
  keyboardStatuses,
}) {
  return (
    <section className="palette-section">
      <div className="palette-heading">
        <h3>Choose your colors</h3>
        <span>{currentGuess.length}/4 selected</span>
      </div>
      <div className="palette">
        {colors.map((color) => (
          <button
            key={color.id}
            className={`palette-color ${keyboardStatuses[color.id] || ""}`}
            style={{ "--swatch": color.hex }}
            onClick={() => onSelect(color.id)}
            disabled={disabled || currentGuess.length >= 4}
            title={color.name}
            aria-label={`Select ${color.name}`}
          >
            <span />
            <small>{color.name}</small>
          </button>
        ))}
      </div>
      <div className="action-row">
        <button
          className="clear-button"
          onClick={onClear}
          disabled={disabled || currentGuess.length === 0}
        >
          Clear
        </button>
        <button
          className="submit-button"
          onClick={onSubmit}
          disabled={disabled || currentGuess.length !== 4}
        >
          Submit Guess <span>→</span>
        </button>
      </div>
    </section>
  );
}
