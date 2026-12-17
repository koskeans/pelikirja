import { defineConfig } from "vite";
import solidPlugin from "vite-plugin-solid";

export default defineConfig({
  base: "/pelikirja/",
  plugins: [solidPlugin()],
});
