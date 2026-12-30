# 📜 Bao Chess Changelog

Watch **Bao the Overconfident Bot** evolve from a barebones `v0.1` into a genuinely great chess app—driven by real player friction signals and **Stitch Loop**.

---

## `v0.4` — Delayed Post-Game Bar, Promoted Rematch & PNG Roast Card *(Current)*
- **Triggered by:** Post-game flow friction (Roast Card covering the final move before paint, demoted Rematch button on desktop/mobile, no way to reopen a closed Roast Card, and plain 5-line share text with no image or clipboard fallback).
- **What's upgraded:**
  - **1.2-second final-move reveal:** Checkmate, stalemate, and insufficient material now render the final piece move and SAN Move Log immediately, pause 1.2 seconds so you can see the finish, and then open the Roast Card (cancelling cleanly if you start a new game).
  - **Persistent post-game bar & cached Roast Card:** Closing the modal reveals a compact post-game bar under the board with **View Roast Card** and **Play Rematch**, restoring the exact saved diagnosis, mood, and quote on reopen.
  - **Promoted primary Play Rematch:** Moved **Play Rematch** to the top primary coral CTA above feedback controls on both desktop and mobile (`<=600px`).
  - **2x PNG Roast Card & reliable text copy:** Added a zero-dependency Canvas 2D **Download PNG Card** button in Stitch Design tokens (`data:image/png` export) and upgraded **Copy Share Card** with the final SAN move, canonical game URL, `execCommand("copy")` fallback, and an inline selectable copy box.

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
