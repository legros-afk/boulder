// Cloudflare Worker for Bob the Miner / Crystal Burrow.
// Serves the game from ./public and a monthly top 50 leaderboard at /api/scores.
// Leaderboard data lives in the KV namespace bound as SCORES (see wrangler.jsonc).
// Each month gets its own key (lb:2026-12), so the board resets on the 1st (UTC).

const MAX = 50;
const monthKey = () => {
  const d = new Date();
  return `lb:${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
};
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
const read = async (env) => (await env.SCORES.get(monthKey(), "json")) || [];

async function scores(request, env) {
  if (request.method === "GET") return json({ month: monthKey().slice(3), scores: await read(env) });
  if (request.method !== "POST") return json({ error: "method not allowed" }, 405);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "bad json" }, 400);
  }
  const name = String(body.name || "").toUpperCase();
  const score = Math.floor(Number(body.score));
  const level = Math.floor(Number(body.level)) || 1;
  if (!/^[A-Z]{3}$/.test(name)) return json({ error: "name must be 3 letters" }, 400);
  if (!Number.isFinite(score) || score < 1 || score > 1_000_000) return json({ error: "bad score" }, 400);
  if (level < 1 || level > 999) return json({ error: "bad level" }, 400);

  const id = crypto.randomUUID();
  const list = await read(env);
  list.push({ id, name, score, level, at: Date.now() });
  list.sort((a, b) => b.score - a.score || a.at - b.at);
  const top = list.slice(0, MAX);
  // Old months expire after about 400 days.
  await env.SCORES.put(monthKey(), JSON.stringify(top), { expirationTtl: 60 * 60 * 24 * 400 });
  return json({ id, scores: top });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/scores") return scores(request, env);
    return env.ASSETS.fetch(request);
  },
};
