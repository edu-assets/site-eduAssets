import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: { tsconfigPaths: true },
  // The CSP allows only hashed inline scripts: never inline bundled assets into the HTML.
  build: { assetsInlineLimit: 0 },
});
