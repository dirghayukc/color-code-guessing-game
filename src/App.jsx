//dirghayu kc//
import { useCallback, useEffect, useMemo, useState } from "react";
import ColorBoard from "./components/ColorBoard.jsx";
import ColorPalette from "./components/ColorPalette.jsx";
import Help from "./components/Help.jsx";
import Modal from "./components/Modal.jsx";
import Statistics from "./components/Statistics.jsx";
import { COLORS, createSecretCode, evaluateGuess } from "./data/colors.js";
import "./App.css";

const MAX_ATTEMPTS = 6;
const CODE_LENGTH = 4;
const STATS_KEY = "color-code-game-stats";

function loadStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STATS_KEY));
    if (saved && Number.isFinite(saved.played) && Number.isFinite(saved.won)) {
      return saved;
    }
  } catch {
    // Ignore invalid or unavailable saved data and use the defaults.
  }
  return { played: 0, won: 0 };
}

export default function App() {
  const [solution, setSolution] = useState(() => createSecretCode());
  const [currentGuess, setCurrentGuess] = useState([]);
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [stats, setStats] = useState(loadStats);
  const [showHelp, setShowHelp] = useState(false);

  const remaining = MAX_ATTEMPTS - pastGuesses.length;
  const canPlay = gameStatus === "IN_PROGRESS";

  const submitGuess = useCallback(() => {
    if (!canPlay || currentGuess.length !== CODE_LENGTH) return;

    const result = evaluateGuess(currentGuess, solution);
    const nextGuesses = [...pastGuesses, { guess: currentGuess, result }];
    setPastGuesses(nextGuesses);
    setCurrentGuess([]);

    const won = result.every((status) => status === "correct");
    if (won) {
      setGameStatus("WON");
      setStats((previous) => ({
        played: previous.played + 1,
        won: previous.won + 1,
      }));
    } else if (nextGuesses.length === MAX_ATTEMPTS) {
      setGameStatus("LOST");
      setStats((previous) => ({ ...previous, played: previous.played + 1 }));
    }
  }, [canPlay, currentGuess, pastGuesses, solution]);

  const handleKeyPress = useCallback(
    (key) => {
      if (!canPlay) return;
      if (key === "BACKSPACE" || key === "DELETE") {
        setCurrentGuess((guess) => guess.slice(0, -1));
        return;
      }
      if (key === "ENTER") {
        submitGuess();
        return;
      }
      const selected = COLORS.find(
        (color) => color.id.toLowerCase() === key.toLowerCase(),
      );
      if (selected) {
        setCurrentGuess((guess) =>
          guess.length < CODE_LENGTH ? [...guess, selected.id] : guess,
        );
      }
    },
    [canPlay, submitGuess],
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Backspace") {
        event.preventDefault();
        handleKeyPress("BACKSPACE");
      } else if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (!event.repeat) {
        const key = event.key.toUpperCase();
        if (COLORS.some((color) => color.id === key)) handleKeyPress(key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKeyPress]);

  useEffect(() => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  const keyboardStatuses = useMemo(() => {
    const priority = { absent: 1, present: 2, correct: 3 };
    const statuses = {};
    pastGuesses.forEach(({ guess, result }) => {
      guess.forEach((color, index) => {
        const status = result[index];
        if (!statuses[color] || priority[status] > priority[statuses[color]]) {
          statuses[color] = status;
        }
      });
    });
    return statuses;
  }, [pastGuesses]);

  const restartGame = () => {
    setSolution(createSecretCode());
    setCurrentGuess([]);
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark" aria-hidden="true">
          ●
        </div>
        <div>
          <p className="eyebrow">A LOGIC & COLOUR PUZZLE</p>
          <h1>
            Color Code <span>Challenge</span>
          </h1>
        </div>
        <button
          className="help-button"
          onClick={() => setShowHelp(true)}
          aria-label="Open game instructions"
        >
          ?
        </button>
      </header>

      <section className="game-layout">
        <div className="game-panel">
          <div className="panel-heading">
            <div>
              <h2>Crack the secret code</h2>
              <p>Find the correct sequence of four colors.</p>
            </div>
            <span className="attempt-counter">
              {remaining} {remaining === 1 ? "TRY" : "TRIES"} LEFT
            </span>
          </div>

          <ColorBoard
            pastGuesses={pastGuesses}
            currentGuess={currentGuess}
            maxAttempts={MAX_ATTEMPTS}
            codeLength={CODE_LENGTH}
          />

          <div className="feedback-key">
            <span>
              <i className="feedback-dot correct" /> Correct spot
            </span>
            <span>
              <i className="feedback-dot present" /> Wrong spot
            </span>
            <span>
              <i className="feedback-dot absent" /> Not in code
            </span>
          </div>

          <ColorPalette
            colors={COLORS}
            currentGuess={currentGuess}
            onSelect={handleKeyPress}
            onClear={() => setCurrentGuess([])}
            onSubmit={submitGuess}
            disabled={!canPlay}
            keyboardStatuses={keyboardStatuses}
          />
          <p className="keyboard-hint">
            Tip: You can also use keyboard keys <b>R, B, G, Y, P, O</b>,
            Backspace and Enter.
          </p>
        </div>

        <aside className="side-panel">
          <Statistics stats={stats} />
          <div className="side-card">
            <div className="side-icon">✦</div>
            <h3>Think in patterns</h3>
            <p>
              Use each clue to narrow down the secret sequence. The order
              matters!
            </p>
          </div>
          <button className="new-game-button" onClick={restartGame}>
            ↻ &nbsp; New Game
          </button>
        </aside>
      </section>

      <footer>
        COLOR CODE CHALLENGE <span>•</span> BUILT WITH REACT
      </footer>

      {showHelp && <Help onClose={() => setShowHelp(false)} />}
      {gameStatus !== "IN_PROGRESS" && (
        <Modal
          status={gameStatus}
          solution={solution}
          attempts={pastGuesses.length}
          onRestart={restartGame}
        />
      )}
    </main>
  );
}
