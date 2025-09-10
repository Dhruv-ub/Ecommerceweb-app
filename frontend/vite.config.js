import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/": "https://vercel-backend-8d2v.onrender.com",
      "/uploads/": "https://vercel-backend-8d2v.onrender.com",
    },
  },
});
