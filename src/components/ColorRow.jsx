import ColorTile from "./ColorTile.jsx";

export default function ColorRow({
  guess,
  result,
  codeLength,
  active,
  rowNumber,
}) {
  return (
    <div
      className={`board-row ${active ? "active-row" : ""}`}
      aria-label={`Attempt ${rowNumber}`}
    >
      <span className="row-number">{String(rowNumber).padStart(2, "0")}</span>
      <div className="tile-group">
        {Array.from({ length: codeLength }, (_, index) => (
          <ColorTile
            key={index}
            colorId={guess[index]}
            status={result[index]}
            active={active}
          />
        ))}
      </div>
      <div className="row-feedback" aria-label="Feedback">
        {result.map((status, index) => (
          <i key={index} className={`feedback-dot ${status}`} />
        ))}
      </div>
    </div>
  );
}
