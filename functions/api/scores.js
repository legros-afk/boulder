// Cloudflare Pages Function: monthly top 50 leaderboard for Crystal Burrow.
// Needs a KV namespace bound to this Pages project with the variable name SCORES.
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

async function read(env) {
  return (await env.SCORES.get(monthKey(), "json")) || [];
}

export async function onRequestGet({ env }) {
  return json({ month: monthKey().slice(3), scores: await read(env) });
}

export async function onRequestPost({ request, env }) {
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
  const scores = await read(env);
  scores.push({ id, name, score, level, at: Date.now() });
  scores.sort((a, b) => b.score - a.score || a.at - b.at);
  const top = scores.slice(0, MAX);
  // Keep old months for 400 days, then KV drops them.
  await env.SCORES.put(monthKey(), JSON.stringify(top), { expirationTtl: 60 * 60 * 24 * 400 });
  return json({ id, scores: top });
}
