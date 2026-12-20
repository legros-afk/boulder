# Putting the game on boulder.figaroprojects.com (Cloudflare Workers)

Files:
- `public/index.html`: the whole game (graphics, sound, levels).
- `src/worker.js`: serves the game and the leaderboard at `/api/scores`.
- `wrangler.jsonc`: Worker settings. `name` must match the Worker's name in the Cloudflare dashboard.

## Setup (Workers & Pages → Create → Import a repository)
1. Pick `legros-afk/boulder`. Keep the deploy command `npx wrangler deploy` and leave the build command empty.
2. The first deploy creates the KV store for the leaderboard (binding `SCORES`) by itself.
3. In the Worker: **Settings → Domains & Routes → Add → Custom domain** → `boulder.figaroprojects.com`.

Every push to `main` deploys again automatically.

## How the leaderboard works
- Top 50, 3 capital letters per name, one list per calendar month (UTC). On the 1st the new month starts empty; old months expire after about 400 days.
- Scores are sent by the browser, so a determined player could fake one. Fine for friends; if it becomes a problem we can add checks.

## If pushes stop deploying
Check github.com/settings/installations → Cloudflare Workers and Pages → Configure, and make sure the boulder repo is included. A build can also be started by hand in the Worker's **Deployments** tab.
