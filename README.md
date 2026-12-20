# Crystal Burrow

A colourful cave-digging puzzle game for the browser, designed with Henry.
Steer Bob the Miner, a cat with a hard hat and pickaxe, dig through soil, dodge falling rocks and buzzers, and collect crystals to open the portal.

- `public/index.html`: the whole game. Levels are text maps near the top of the script, so new ones are easy to draw.
- `src/worker.js` + `wrangler.jsonc`: Cloudflare Worker that serves the game and the monthly top 50 leaderboard (3-letter names, stored in KV).
- `SETUP.md`: how to deploy to boulder.figaroprojects.com on Cloudflare Workers.

Play locally by opening `public/index.html` in a browser (the leaderboard needs the Cloudflare deploy).
