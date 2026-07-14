import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Fills the %VITE_…% placeholders in index.html with your env values, with a
// sensible default so the tab title always looks right.
function htmlEnv(env: Record<string, string>): Plugin {
  const name = env.VITE_COMMUNITY_NAME || "Bitcoin Indonesia";
  return {
    name: "html-env",
    transformIndexHtml(html) {
      return html.replaceAll("%VITE_COMMUNITY_NAME%", name);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [react(), htmlEnv(env)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
