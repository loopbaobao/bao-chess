# 📜 Bao Chess Changelog

Watch **Bao the Overconfident Bot** evolve from a barebones `v0.1` into a genuinely great chess app—driven by real player friction signals and **Stitch Loop**.

---

## `v0.2` — Undo, Intentional Resign & Safe Match Controls *(Current)*
- **Triggered by:** Player friction signals (`clunky-ui` — misclick recovery, single-click accidental resets, and lack of a clean resign option).
- **What's new:**
  - Added a full-turn **Undo** button in the Move Log footer that cancels pending Bao moves and restores the board, castling rights, en passant state, and move log to your previous turn.
  - Added a dedicated **Resign** button separate from **Rage-Quit**, logging intentional concessions as finished games (`Games finished`) instead of rage-quits with dedicated Bao dialogue.
  - Added inline two-click confirmations (4-second auto-disarm, outside-click disarm, and screen-reader announcements) to **New Game** (during active matches), **Resign**, and **Rage-Quit**.
  - Added **Abandoned** mid-game reset tracking to Petty Telemetry and Stitch Loop feedback snapshots.

---

## `v0.1` — Day 1: Barebones Launch
- **Designed with:** Stitch Design (`DESIGN.md` warm steamed-bun cream palette, espresso borders, tactile toy buttons, custom Bao-Bot & Staunton SVG pieces).
- **What's live:**
  - Full playable legal chess rules against **Bao v0.1** (castling, en passant, promotion, check/checkmate/stalemate) with standard algebraic Move Log (`1. e4 e5`).
  - Bao's deadpan trash talk, 8.5s hesitation roasts, and self-aware Stitch Loop commentary.
  - Transparent **Petty Telemetry** strip (`Games finished`, `Rage-quits`, `Win rate`, `Bao dignity`).
  - Post-game **Roast Card** with playstyle diagnosis, shareable X card, **1-Tap Product Pulse** (`🔥 Fun`, `😵 Clunky UI`, `🥱 Too easy`, `🤬 Unfair`), and custom text feedback box piped into GitHub Issues (`loop-feedback`) for Stitch Loop.
- **Known Day 1 flaws (intentionally left for Stitch Loop to diagnose & fix!):**
  - No Undo button.
  - Bao's AI is intentionally lightweight `v0.1` (beatable, occasionally overconfident).
  - No sound effects, drag-and-drop moves, or difficulty selector yet.

---

<!-- Stitch Loop: append each new version above this line with the player signal that triggered it! -->
