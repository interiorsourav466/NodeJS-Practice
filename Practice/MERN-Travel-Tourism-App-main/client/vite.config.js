import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8001", // CHANGE THIS from 8000 to 8001
        secure: false,
        changeOrigin: true, // Add this for better proxy stability
      },
    },
  },
  plugins: [react()],
});