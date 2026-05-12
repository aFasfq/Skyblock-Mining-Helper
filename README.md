# MinePulse

A Hypixel SkyBlock mining dashboard for player lookup, setup analysis, Bazaar prices, manual calculations, and session tracking.

## What is included

- Player search through a private server API route
- Selected SkyBlock profile detection
- API values for Mining XP, HOTM, powders, commissions, nucleus runs, and mining collections
- Bazaar price display for common mining products
- First-pass setup detection from decoded inventory NBT when inventory API data is available
- Estimated Mining Fortune, Gemstone Fortune, Mining Speed, Pristine, Mining Spread, setup score, and coins/hour
- Manual mining calculator and session tracker

## Run locally

This project now has server API routes, so direct `index.html` viewing only works for the sample mode.

Install Node, then run a Vercel-compatible dev server:

```bash
npm install
npx vercel dev
```

Use the **Dev** button in the top bar to open the lookup trace. It shows request timing, selected profile, decoded item count, server notes, and the raw response preview. The **Test MonkePants / Orange** button fills the normal test account and profile.

## Publishing notes

Deploy on a host that supports serverless API routes, such as Vercel.

The browser calls `api/mining-helper.js`, which reads `HYPIXEL_API_KEY` from server environment variables. Keep the real key in `.env.local` for local development and add the same variable in your hosting provider's dashboard before deploying.

Inventory and gear detection uses `prismarine-nbt` to decode Hypixel item data. If a player has inventory API disabled, MinePulse still shows profile stats but setup estimates will be less complete.

Hypixel's official API docs are at <https://api.hypixel.net/>.
