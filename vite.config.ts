import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standard Vite React tooling. Application routing is defined in src/App.tsx.
export default defineConfig({
    plugins: [react()],
});
