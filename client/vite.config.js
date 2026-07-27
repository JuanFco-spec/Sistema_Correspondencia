import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // El frontend llama a /api y Vite lo reenvia al backend en :4000
      "/api": "http://localhost:4000",
      "/uploads": "http://localhost:4000",
    },
  },
});
