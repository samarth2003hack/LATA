import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Google sign-in needs this when testing over http://localhost
    headers: { "Referrer-Policy": "no-referrer-when-downgrade" },
    proxy: {
      "/api": { target: "http://localhost:8080", changeOrigin: false },
      "/uploads": { target: "http://localhost:8080", changeOrigin: false },
    },
  },
});
