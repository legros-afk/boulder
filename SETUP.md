# Putting Crystal Burrow on boulder.figaroprojects.com (Cloudflare Pages)

Files:
- `index.html`: the whole game (graphics, sound, levels).
- `functions/api/scores.js`: the leaderboard, a Cloudflare Pages Function at `/api/scores`.

## One-time setup in the Cloudflare dashboard
1. **Storage & Databases → KV → Create namespace**, name it `crystal-burrow-scores`.
2. **Workers & Pages → Create → Pages → Upload assets** (or connect a GitHub repo later). Project name e.g. `crystal-burrow`. Upload this whole `game` folder, keeping `functions/` beside `index.html`.
   - Note: drag-and-drop upload does not run Functions. Use Wrangler instead (step 2b) or a Git repo.
   - 2b. From a computer with Node: `npx wrangler pages deploy . --project-name crystal-burrow` run inside the `game` folder.
3. In the Pages project: **Settings → Bindings → Add → KV namespace**, variable name `SCORES`, namespace `crystal-burrow-scores`. Redeploy after adding it.
4. **Custom domains → Set up a custom domain** → `boulder.figaroprojects.com`. If figaroprojects.com is already on this Cloudflare account, the DNS record is added for you.

## How the leaderboard works
- Top 50, 3 capital letters per name, one list per calendar month (UTC). On the 1st the new month starts empty; old months expire after about 400 days.
- Scores are sent by the browser, so a determined player could fake one. Fine for friends; if it becomes a problem we can add checks.
