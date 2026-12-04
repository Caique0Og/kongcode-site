import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";
import path from "node:path";

export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      // Usa src/server.ts (wrapper de erros do SSR) como entrada do servidor.
      server: { entry: "server" },
    }),
    // Gera o Worker da Cloudflare em .output/ (só no build).
    ...(command === "build"
      ? [
          nitro({
            preset: "cloudflare-module",
            // Despertador: a cada 6 horas faz uma leitura no Supabase (Cron Trigger da Cloudflare).
            experimental: { tasks: true },
            tasks: {
              keepalive: {
                handler: path.resolve(import.meta.dirname, "src/server-tasks/keepalive.ts"),
              },
            },
            scheduledTasks: { "0 */6 * * *": ["keepalive"] },
          }),
        ]
      : []),
    viteReact(),
  ],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  server: { host: "::", port: 8080 },
}));
