import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite config runs in Node; this avoids pulling @types/node in just for one env read.
declare const process: { env: Record<string, string | undefined> };

// Set VITE_BASE_PATH when deploying under a subpath (e.g. GitHub Pages).
export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react()],
});
