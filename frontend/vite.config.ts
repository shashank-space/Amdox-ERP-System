import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("@mui") || id.includes("@emotion")) {
            return "mui-vendor";
          }
          if (id.includes("recharts") || id.includes("d3-")) {
            return "charts-vendor";
          }
          if (id.includes("jspdf") || id.includes("xlsx")) {
            return "export-vendor";
          }
          if (
            id.includes("react-dom") ||
            id.includes("react-router-dom") ||
            id.includes("@reduxjs/toolkit") ||
            id.includes("react-redux")
          ) {
            return "react-vendor";
          }
        },
      },
    },
  },
});
