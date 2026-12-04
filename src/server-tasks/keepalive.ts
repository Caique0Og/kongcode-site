import { defineTask } from "nitro/task";

// "Despertador": roda pelo Cron Trigger da Cloudflare (ver vite.config.ts) e faz uma
// leitura simples no Supabase, para o banco grátis nunca pausar por inatividade.
export default defineTask({
  meta: { name: "keepalive", description: "Mantém o Supabase ativo" },
  async run() {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) return { result: "sem configuração" };
    const res = await fetch(`${url}/rest/v1/products?select=id&limit=1`, {
      headers: { apikey: key },
    });
    console.log(`[keepalive] supabase ${res.status}`);
    return { result: String(res.status) };
  },
});
