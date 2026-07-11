# Ceylora — The Tea Capsule 🍃

Official website for **Ceylora**, the chewable tea capsule from Sri Lanka.
Real Ceylon tea · natural caffeine + L-theanine · edible rice shell.
**Pop. Chew. Go.**

Built by **Group 04**.

## Project structure

```
├── index.html            # The whole site (single-page scroll story)
├── css/style.css         # Brand styling (tea green & creamy gold)
├── js/main.js            # Scroll reveals, nav, counters
├── assets/img/           # Brand photography (AI-generated, optimized WebP)
├── vercel.json           # Vercel config (clean URLs, caching, security headers)
└── brand-guidelines.md   # Ceylora brand guidelines v1 — colors, type, voice

High-resolution PNG originals of the imagery live outside the repo in
`../brand-assets/` — use those for the deck, print and packaging work.
```

No build step, no dependencies — plain HTML/CSS/JS.

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
npx serve .
```

## Deploy to Vercel (via GitHub)

1. Push this folder to a GitHub repository (it should be the **repo root**).
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Other**. Leave build command and output directory **empty**.
4. Click **Deploy**. Done — you'll get `https://<project>.vercel.app`.

Every push to `main` auto-deploys. Pull requests get preview URLs automatically.

## Editing

- Colors, fonts and voice rules live in [brand-guidelines.md](brand-guidelines.md) — follow them.
- All content is in `index.html`; each section is marked with a `<!-- ===== NAME ===== -->` comment.
- Contact email is a placeholder (`hello@ceylora.lk`) — update before launch.

---

*Contains caffeine (~30 mg per capsule) — not recommended for children. Prototype phase: figures pending lab verification and food-safety certification.*
