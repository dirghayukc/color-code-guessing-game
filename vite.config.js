import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/color-code-guessing-game/",
  plugins: [react()],
});
