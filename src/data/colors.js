export const COLORS = [
  { id: "R", name: "Red", hex: "#ef5967" },
  { id: "B", name: "Blue", hex: "#4d91f7" },
  { id: "G", name: "Green", hex: "#36c995" },
  { id: "Y", name: "Yellow", hex: "#f5c84c" },
  { id: "P", name: "Purple", hex: "#a879ed" },
  { id: "O", name: "Orange", hex: "#f49a4c" },
];

export function createSecretCode() {
  return Array.from({ length: 4 }, () => {
    return COLORS[Math.floor(Math.random() * COLORS.length)].id;
  });
}

// Exact matches are assigned first. Remaining occurrences are then counted
// so duplicate colors cannot receive more feedback than the solution contains.
export function evaluateGuess(guess, solution) {
  const result = Array(guess.length).fill("absent");
  const remaining = {};

  guess.forEach((color, index) => {
    if (color === solution[index]) {
      result[index] = "correct";
    } else {
      remaining[solution[index]] = (remaining[solution[index]] || 0) + 1;
    }
  });

  guess.forEach((color, index) => {
    if (result[index] === "correct") return;
    if (remaining[color] > 0) {
      result[index] = "present";
      remaining[color] -= 1;
    }
  });

  return result;
}

export function getColor(colorId) {
  return COLORS.find((color) => color.id === colorId);
}
