# 🥟 Bao Chess v0.1

**Designed with Stitch Design. Evolved continuously by Stitch Loop.**

Bao Chess starts as an intentionally barebones `v0.1` online chess app starring **Bao**, an overconfident steamed-bun robot who barely knows chess and knows Stitch Loop is upgrading it based on real player friction signals.

## How the Continuous Improvement Loop Works
1. Players play against **Bao v0.1**—the app automatically tracks real product telemetry (`Games finished`, `Rage-quits`, `Win rate`, `Avg think time`, `Bao dignity`).
2. After every match (or rage-quit, or anytime via **Give Feedback**), players tap a **1-Tap Product Pulse** (`🔥 Fun`, `😵 Clunky UI`, `🥱 Too easy`, `🤬 Unfair`) and optionally add their own text note.
3. Clicking **Send Feedback to Stitch Loop** logs the signal + telemetry snapshot into the **Loop Feedback Queue** AND creates a structured GitHub Issue labeled `loop-feedback` (+ pulse tag).
4. **Stitch Loop** observes incoming `loop-feedback` issues + repo quality signals, diagnoses the root friction, opens a PR to genuinely improve the product, and logs the glow-up in **`CHANGELOG.md`** (and `CHANGELOG` in `app.js`).

## Repo Files (Zero Build Steps — Ready for GitHub Pages)
- `index.html` — Stitch-designed gameplay layout, post-game roast & feedback modal, changelog modal, strict CSP.
- `styles.css` — Stitch Design tokens (`#FFFBF2`, `#2B2120`, `#F6EAD7`, `#B7CEB5`, `#FF8599`, `#FFD166`).
- `app.js` — Full legal chess engine, Bao v0.1 AI + deadpan dialogue, Petty Telemetry, and Stitch Loop feedback pipeline.
  - Update `CONFIG.githubRepo` on line 12 to `"YOUR_USERNAME/bao-chess"`.
- `CHANGELOG.md` — Public evolution log for players to track Bao's upgrades.

## Security Rules for Stitch Loop PRs
- Never introduce raw HTML string sinks, `alert()`, `confirm()`, or `prompt()`.
- Always use `textContent`, `document.createElement()`, and `document.createElementNS()` for DOM/SVG updates.
- Keep `index.html`'s strict Content Security Policy intact (`script-src 'self'; style-src 'self'`).
