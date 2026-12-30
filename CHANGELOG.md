# 📜 Bao Chess Changelog

Watch **Bao the Overconfident Bot** evolve from a barebones `v0.1` into a genuinely great chess app—driven by real player friction signals and **Stitch Loop**.

---

## `v0.4` — Persistent Board DOM, Web Audio Cues, Drag-and-Drop & Capture Trays *(Current)*
- **Triggered by:** Day 1 changelog note (`CHANGELOG.md`) flagging missing sound effects and drag-and-drop moves, plus tactile board interaction audit identifying full 64-square DOM teardown on every click, shared `#FFD166` last-move/selection collision, and missing captured-piece trays.
- **What's upgraded:**
  - Replaced full board DOM rebuilds with 64 persistent square nodes updated in place, preserving focus and enabling brief piece landing, capture impact, and check pulse animations (respecting `prefers-reduced-motion`).
  - Separated `.sq-last` (soft butter wash) from `.sq-selected` (solid butter fill with dark inset ring), and added `.sq-drop-target` hover highlights during pointer drags.
  - Added zero-dependency synthesized Web Audio cues for moves, captures, checks, and game end, paired with a header mute toggle (`#btn-sound-toggle`) persisted in `localStorage`.
  - Added pointer drag-and-drop moves with a 6px threshold, floating piece ghost, and promotion-picker integration while preserving click-to-move and keyboard play.
  - Added sorted captured-piece trays (`#captured-by-bao` and `#captured-by-player`) in both player strips, including en passant captures.

---

## `v0.3` — Accessible Pawn Promotion Piece Picker
- **Triggered by:** Player promotion UX gap (pawns auto-promoted to Queen without a piece choice or promotion square cue).
- **What's upgraded:**
  - Added an accessible, CSP-safe pawn promotion picker modal letting players choose **Queen**, **Rook**, **Bishop**, or **Knight** on quiet pushes and captures, with **Cancel**, backdrop click, and **Escape** dismissal.
  - Updated algebraic Move Log notation to record every promoted piece accurately (`=Q`, `=R`, `=B`, `=N`).
  - Added visual promotion target cues and descriptive `aria-label` hints on promotion squares.
  - Scaled Bao's AI promotion scoring by piece value so Bao prefers Queens unless an underpromotion delivers checkmate, and aligned Bao's promotion banter with underpromotions.

---

## `v0.2` — Dialogue Engine, Speech Pacing & Scored Diagnosis
- **Triggered by:** Player session telemetry & dialogue simulation showing repeated in-match commentary, static rematch/end-match banners, fast bot replies overwriting player commentary, and `Certified Pawn Donator` dominating post-game titles.
- **What's new:**
  - **Shuffle-bag dialogue engine & expanded Bao voice:** Expanded all commentary, excuse, end-match banner, and rematch pools to 8–12 deadpan lines each, using per-category shuffle bags with zero back-to-back repeats.
  - **Outcome- and streak-aware rematches:** First-game intro plays once; rematches now react to whether you won, lost, drew, rage-quit, or started a streak, with separate end-match banners that never duplicate the roast card quote.
  - **Speech pacing arbitrator:** Priority-ranked commentary with a 1,200ms hold window prevents fast bot captures and checks from clobbering big player reactions, and lowers quiet-move chatter with a turn cooldown.
  - **Scored playstyle diagnosis:** Replaced the single-threshold `if` chain with a priority-scored selector across 11 archetypes (tracking checks, castling, promotions, captures, speed, and pawn attrition) with repeat-title penalties.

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
