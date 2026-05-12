# MinePulse

A dependency-free website starter for Hypixel SkyBlock mining stats.

## What is included

- Static HTML/CSS/JavaScript app
- Mojang username to UUID lookup
- Hypixel SkyBlock profiles lookup using `/v2/skyblock/profiles`
- Mining skill, HOTM, powder, commissions, and mining collection cards
- Sample profile mode for design/testing without an API key

## Run locally

Open `index.html` in a browser.

If you install Node later, you can serve it from this folder with any static server, for example:

```bash
npx serve .
```

## Publishing notes

This app is static, so it can be published to GitHub Pages, Netlify, Cloudflare Pages, or Vercel.

Before publishing publicly, consider moving Hypixel API calls behind a serverless function so users do not paste private API keys into a public client app. Hypixel's official API docs are at <https://api.hypixel.net/>.
