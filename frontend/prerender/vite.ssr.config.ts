import { defineConfig } from "vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
export default defineConfig({
  plugins: [tsConfigPaths(), tanstackRouter({ target: "react", autoCodeSplitting: false }), viteReact()],
  build: { ssr: "prerender/entry-server.tsx", outDir: "prerender/out", emptyOutDir: true, rollupOptions: { output: { format: "esm" } } },
  ssr: { noExternal: true },
});
