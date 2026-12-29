# 📜 Bao Chess Changelog

Watch **Bao the Overconfident Bot** evolve from a barebones `v0.1` into a genuinely great chess app—driven by real player friction signals and **Stitch Loop**.

---

## `v0.2` — Accessible Pawn Promotion Piece Picker *(Current)*
- **Triggered by:** Player promotion UX gap (pawns auto-promoted to Queen without a piece choice or promotion square cue).
- **What's upgraded:**
  - Added an accessible, CSP-safe pawn promotion picker modal letting players choose **Queen**, **Rook**, **Bishop**, or **Knight** on quiet pushes and captures, with **Cancel**, backdrop click, and **Escape** dismissal.
  - Updated algebraic Move Log notation to record every promoted piece accurately (`=Q`, `=R`, `=B`, `=N`).
  - Added visual promotion target cues and descriptive `aria-label` hints on promotion squares.
  - Scaled Bao's AI promotion scoring by piece value so Bao prefers Queens unless an underpromotion delivers checkmate, and aligned Bao's promotion banter with underpromotions.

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
