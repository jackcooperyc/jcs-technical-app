import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tunnelHost = process.env.VITE_TUNNEL_HOST;

export default defineConfig({
  plugins: [react()],
  publicDir: path.resolve(__dirname, "../public"),
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("node_modules/react") ||
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react-markdown") ||
            id.includes("node_modules/remark-gfm") ||
            id.includes("node_modules/micromark") ||
            id.includes("node_modules/mdast") ||
            id.includes("node_modules/unist") ||
            id.includes("node_modules/hast")
          ) {
            return "vendor-ui";
          }
          if (id.includes("/src/content/") || id.includes(".md?raw")) {
            return "app-content";
          }
        },
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    ...(tunnelHost ? { allowedHosts: [tunnelHost] } : {}),
  },
});
