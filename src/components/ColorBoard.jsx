import ColorRow from "./ColorRow.jsx";

export default function ColorBoard({
  pastGuesses,
  currentGuess,
  maxAttempts,
  codeLength,
}) {
  return (
    <div className="board" aria-label="Six-row color guessing board">
      {Array.from({ length: maxAttempts }, (_, index) => {
        const previous = pastGuesses[index];
        const isCurrent = index === pastGuesses.length;
        return (
          <ColorRow
            key={index}
            guess={previous?.guess || (isCurrent ? currentGuess : [])}
            result={previous?.result || []}
            codeLength={codeLength}
            active={isCurrent}
            rowNumber={index + 1}
          />
        );
      })}
    </div>
  );
}
