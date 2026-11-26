# Color Code Guessing Game

A React + Vite color-sequence guessing game. Find the secret sequence of four colors in six attempts.

## Requirements
- Node.js 18 or newer
- Visual Studio Code (recommended)

## Run in VS Code
1. Extract `color-code-guessing-game.zip`.
2. Open the extracted `color-code-guessing-game` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for deployment
```bash
npm run build
npm run preview
```

## Game rules
- The secret code contains four colors.
- Select four colors and press **SUBMIT GUESS**.
- Green means the color and position are correct.
- Yellow means the color is in the secret code but in a different position.
- Grey means the color is not in the secret code.
- You have six attempts.
- Use **Clear** to remove the current selection and **New Game** to restart.

The game allows repeated colors in the secret code and in guesses. Feedback is calculated without counting a color more times than it occurs in the secret code.
