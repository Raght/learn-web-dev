import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import apiMiddleware from "./server/server.js";

export default defineConfig({
  plugins: [react(), apiMiddleware()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
});
