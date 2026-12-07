import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages: https://gyoeun666.github.io/variable-font-playground/
  base: process.env.GITHUB_ACTIONS ? "/variable-font-playground/" : "/",
  plugins: [react()],
});
