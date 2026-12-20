# Crystal Burrow

A colourful cave-digging puzzle game for the browser, designed with Henry.
Steer Bob the Miner, a cat with a hard hat and pickaxe, dig through soil, dodge falling rocks and buzzers, and collect crystals to open the portal.

- `index.html`: the whole game. Levels are text maps near the top of the script, so new ones are easy to draw.
- `functions/api/scores.js`: monthly top 50 leaderboard (3-letter names) as a Cloudflare Pages Function with KV.
- `SETUP.md`: how to deploy to boulder.figaroprojects.com on Cloudflare Pages.

Play locally by opening `index.html` in a browser (the leaderboard needs the Cloudflare deploy).
