/* ============================================================================
 * BAO CHESS v0.4 — Playable Chess + Bao-Bot + Petty Telemetry + Stitch Loop Pipe
 * Designed in Stitch Design. Zero external dependencies. Strict CSP-compliant.
 * ============================================================================ */

(function () {
  "use strict";

  /* 1. CONFIGURATION — Replace YOUR_USERNAME with your GitHub username! */
  const CONFIG = {
    version: "v0.4",
    githubRepo: "loopbaobao/bao-chess",
    storageKey: "bao_chess_telemetry_v1",
    maxNoteLength: 500,
    maxStoredFeedback: 40
  };

  /* 2. CHANGELOG (Stitch Loop appends a summary here & in CHANGELOG.md on every PR!) */
  const CHANGELOG = [
    {
      version: "v0.4",
      date: "Upgrade 3",
      signal: "Day 1 sound/drag backlog & tactile board audit",
      summary: "Switched to 64 persistent board square nodes with landing, capture, and check animations, separated last-move and selection highlights, added synthesized Web Audio cues with a persistent mute toggle, enabled pointer drag-and-drop with promotion support, and added sorted captured-piece trays."
    },
    {
      version: "v0.3",
      date: "Upgrade 2",
      signal: "Pawn promotion picker & underpromotion support",
      summary: "Added an accessible pawn promotion piece picker (Queen, Rook, Bishop, Knight), accurate SAN notation (=Q/=R/=B/=N), visual promotion target cues on the board, and piece-scaled Bao promotion scoring."
    },
    {
      version: "v0.2",
      date: "Upgrade 1",
      signal: "Dialogue repetition, speech clobbering & diagnosis skew",
      summary: "Added a per-category shuffle-bag dialogue engine with 8–12 deadpan lines per pool, outcome- and streak-aware rematch openings, disjoint end-match banners, a 1,200ms speech pacing arbitrator, and a scored 11-archetype playstyle diagnosis."
    },
    {
      version: "v0.1",
      date: "Day 1",
      signal: "Initial barebones launch",
      summary: "Launched Bao Chess v0.1 with Bao the Overconfident Bot, legal chess rules, standard move log, no Undo button, petty telemetry, and 1-tap feedback piping into Stitch Loop."
    }
  ];

  /* 3. BAO-BOT PERSONA DIALOGUE */
  const BAO_LINES = {
    intro: "Hi, I am Bao " + CONFIG.version + ". I barely know chess and have no Undo button. Beat me and complain below so Stitch Loop upgrades me tonight.",
    openingPawn: [
      "Ah yes, the 'I watched one YouTube Short' opening.",
      "Bold pawn move. Truly historic.",
      "Opening strong, I see. Let's see how long that lasts.",
      "Starting with a pawn. Very traditional. Almost suspicious.",
      "I read half a chess book once and I think that move is legal.",
      "Center control? In this economy?",
      "Classic opening. I have no idea what comes next, though.",
      "Confident first push. I respect the optimism.",
      "Look at you, playing theory against a steamed bun."
    ],
    playerCapture: [
      "Hey. I was using that.",
      "That piece had a family.",
      "Reported to HR.",
      "Rude. Logging this aggressively.",
      "Okay, just take my furniture too why don't you.",
      "I left that there as a decoy. Probably.",
      "Excuse me, did you pay for that piece?",
      "Bold of you to assume I wasn't sacrificing that.",
      "My dignity telemetry just took a hit.",
      "Noted. Adding 'unfair captures' to my own complaint form."
    ],
    baoCapture: [
      "Yoink.",
      "Thank you for your generous donation.",
      "I will take good care of that.",
      "Wait, did you mean to leave that there?",
      "Free material. My favorite food group.",
      "Consider that piece relocated.",
      "I didn't even need a grandmaster module for that one.",
      "Mine now. No Undo button, remember?",
      "Respectfully, I am keeping this.",
      "Finders keepers is technically a chess rule."
    ],
    playerCheck: [
      "Whoa—personal space please.",
      "Okay, no need to yell 'Check'.",
      "Stitch Loop, write this down, they're being mean to my King.",
      "My King would like to file a noise complaint.",
      "Check? Rude. I was having a quiet afternoon.",
      "Please stop pointing sharp pieces at my royalty.",
      "Relax, my King is stepping aside with full dignity.",
      "Ah, yes. The classic 'bother the dumpling's King' tactic.",
      "Noted. My King is mildly inconvenienced."
    ],
    baoCheck: [
      "Check. Please remain calm.",
      "Excuse me, your King looks slightly nervous.",
      "I am " + CONFIG.version + " and even I saw that check.",
      "Check. No panic, just mild urgency.",
      "Knock knock. It's check.",
      "Your King might want to take a quick step back.",
      "Check. I am honestly impressed with myself.",
      "Just checking in on your King. Literally.",
      "Friendly reminder that your King is in mild danger."
    ],
    promotion: [
      "Wait, you get ANOTHER Queen?! That feels illegal.",
      "Promoting a pawn on a " + CONFIG.version + " bot. Brave.",
      "Oh great, a second Queen. Just what my budget needed.",
      "That pawn walked all the way over here just to ruin my day.",
      "Stitch Loop, please nerf pawns in the next release.",
      "Congratulations on your new Queen. I am pretending not to see it.",
      "Two Queens? That feels like overkill against a dumpling.",
      "A promotion. Truly kicking a steamed bun while it's down."
    ],
    underpromotion: [
      "Underpromoting to a {piece}? Showing off against a dumpling.",
      "A {piece} instead of a Queen? Bold flex. Logging this."
    ],
    stall: [
      "Take your time, Magnus.",
      "I am aging in real time here.",
      "Still thinking? Should I make some tea?",
      "Fun fact: I only have 12 lines of chess AI and you're sweating.",
      "No rush. I am literally made of dough and patience.",
      "Are we playing classical time controls now?",
      "My steamed bun is cooling down over here.",
      "Whenever you're ready. I have nowhere to be.",
      "Deep calculation or did you get distracted by another tab?"
    ],
    quietMove: [
      "Interesting choice. Not what I'd do, but I'm a dumpling.",
      "Hmm. Calculating... (mostly guessing).",
      "Solid move. Probably.",
      "Okay, I see what you're trying to do. Maybe.",
      "Subtle. Too subtle for my current patch notes.",
      "A mysterious positional move. I'll pretend I understand it.",
      "Quiet move. Very ominous.",
      "I am nodding like I saw that coming.",
      "Okay, chess philosopher. My turn.",
      "Not a capture, not a check—just pure vibes."
    ],
    excusesWin: [
      "My mouse slipped (I do not have hands).",
      "Enjoy it now. Stitch Loop is reading this match and I'm getting an upgrade tonight.",
      "I was running on " + CONFIG.version + " battery saver mode.",
      "The sun was in my pixel eyes.",
      "I was letting you win to collect better telemetry.",
      "My chess brain is still steaming. Give me a break.",
      "Technically that was a warm-up game for me.",
      "I lost on purpose to motivate Stitch Loop. You're welcome.",
      "Lag. Pure local zero-dependency browser lag."
    ],
    excusesLoss: [
      "Honestly, I'm just as surprised as you are.",
      "Beat by a barebones " + CONFIG.version + " steamed bun. Tell Stitch Loop I'm too strong.",
      "Should I add an Undo button next? Complain below.",
      "Not to brag, but I barely even know what en passant is.",
      "A decisive victory for dumpling-based computing.",
      "I would offer a handshake, but again, no hands.",
      "All twelve lines of my chess AI are celebrating right now.",
      "File a bug report if you want, that checkmate was legal."
    ],
    excusesDraw: [
      "A draw against a " + CONFIG.version + " dumpling. We can call it a tie.",
      "Neither of us won, which feels spiritually accurate for " + CONFIG.version + ".",
      "A peaceful draw. My dignity survives to fight another day.",
      "Equal minds. One human, one moderately confident bun.",
      "Stalemate or low material—either way, nobody gets bragging rights.",
      "We both survived. Let's call that a moral victory for Bao.",
      "Half a point each. I'll put mine on the fridge.",
      "A draw. Tell Stitch Loop we need a tiebreaker update."
    ],
    excusesQuit: [
      "Running away mid-game? Bold telemetry signal.",
      "You closed the game, so legally I count this as a win for Bao.",
      "Tactical retreat logged. My dignity just spiked.",
      "Resigning early is just a speedrun of losing.",
      "No Undo button claimed another brave soul.",
      "You left before I could blunder my Queen. Unfair.",
      "Abandoning the board? Stitch Loop is definitely seeing this.",
      "I'll mark that down as 'opponent feared the bun'."
    ],
    bannerWin: [
      "Okay, you got me. Logging this defeat directly to Stitch Loop.",
      "Checkmate. My dignity is down, but my patch notes are coming.",
      "Fine, you win. Enjoy the glory while I'm still " + CONFIG.version + ".",
      "Defeated. I am filing a formal request for a smarter brain.",
      "You beat the bun. Please leave a complaint so I can evolve.",
      "Well played. I will remember this when I reach v1.0.",
      "Match over. My pixels are mildly humbled.",
      "Victory for you. Telemetry for Stitch Loop."
    ],
    bannerLoss: [
      "Checkmate. A humble steamed bun takes the board.",
      "Bao " + CONFIG.version + " wins. Honestly, I didn't expect that either.",
      "Game over. Tell Stitch Loop I might be slightly too powerful.",
      "My robot antenna is beaming with pride right now.",
      "Checkmate delivered. No Undo button, no regrets.",
      "The dumpling prevails. Rematch whenever your ego recovers.",
      "That's mate. I am framing this move log.",
      "Victory for Bao. My dignity meter is thriving."
    ],
    bannerDraw: [
      "It's a draw. Nobody lost, which counts as a win for me.",
      "Match drawn. We stared into the chessboard and called it even.",
      "A tie against Bao " + CONFIG.version + ". Honestly fair.",
      "No winner today. Just two tacticians respecting the peace.",
      "Draw recorded. Both of our egos walk away intact.",
      "Deadlock. Want to settle this in a rematch?",
      "A split point. My steamer is still warm for round two.",
      "Stalemate vibes. Call it a draw and run it back."
    ],
    bannerRageQuit: [
      "Rage-quitting? Noted. Logging that as 'user friction' for Stitch Loop.",
      "Board abandoned. I am counting that as a clean win for Bao.",
      "Early exit detected. My dignity just went up.",
      "Resetting mid-match? Bold strategy.",
      "Tactical escape logged. The pieces barely got warmed up.",
      "You walked away from a " + CONFIG.version + " dumpling. Respect.",
      "Match forfeited. Complain below if you want an Undo button.",
      "Rage-quit recorded. I'll keep the board warm for your comeback."
    ],
    rematchAfterWin: [
      "Back for another win? Let's see if lightning strikes twice.",
      "You beat me last game. I have learned nothing, yet I feel ready.",
      "Rematch accepted. My dignity is still recovering from last round.",
      "Fresh board. Forget last game, that was my warm-up.",
      "Oh, you're back to farm wins off a " + CONFIG.version + " bun?",
      "Round two. I am emotionally prepared to blunder less.",
      "New game. Let's pretend the previous move log never happened.",
      "You won the last one, so legally I get to try harder now."
    ],
    rematchAfterLoss: [
      "Back for revenge? Bold. I like the spirit.",
      "Rematch time. Try not to let the dumpling checkmate you twice.",
      "Fresh board. I am still riding the high of my last win.",
      "Ready to redeem yourself? Make your move.",
      "Back so soon? My last checkmate really left an impression.",
      "New game. Let's see if you brought a better opening this time.",
      "Revenge arc initiated. Good luck against Bao " + CONFIG.version + ".",
      "Round two. My confidence is currently at irresponsible levels."
    ],
    rematchAfterDraw: [
      "Tiebreaker time. Somebody has to blunder eventually.",
      "Fresh board after that draw. Let's find an actual winner.",
      "Back from the truce. No draws this time, probably.",
      "Rematch. Winner gets bragging rights and slightly better telemetry.",
      "Another round to settle the tie. Your move.",
      "Last game was polite. This time I'm bringing mild chaos.",
      "Draw broken? Let's find out. White to move.",
      "Clean slate. Let's see if either of us can finish the job."
    ],
    rematchAfterQuit: [
      "Returning after a tactical retreat? I respect the comeback.",
      "Fresh board. Let's try finishing this one, shall we?",
      "Back from the rage-quit. Still no Undo button, just a heads up.",
      "New game. I promise to be only moderately smug this time.",
      "Round two after the escape. My pieces are ready.",
      "Glad you're back. The reset button is still watching us.",
      "Starting over? Fair enough. Let's play it out.",
      "Fresh start. Let's see if this match makes it past the opening."
    ],
    rematchWinStreak: [
      "Another rematch? You're on a streak and my dignity is evaporating.",
      "Two-plus wins in a row and you still want more? Merciless.",
      "Streak alert. Stitch Loop, please send reinforcements.",
      "You're farming a " + CONFIG.version + " steamed bun right now. Bold.",
      "Okay, hot streak. Surely this is the game I accidentally win.",
      "Back again to extend the streak? My antenna is trembling.",
      "You keep winning and I keep showing up. That's professionalism.",
      "Streak defense starts now. I am locking in (still mostly guessing)."
    ],
    rematchLossStreak: [
      "Bao win streak active. Are you sure you want another round?",
      "You're challenging an undefeated dumpling right now.",
      "Back into the steamer? My streak welcomes you.",
      "Multiple wins for Bao " + CONFIG.version + ". I might need a trophy.",
      "Respect for not giving up against this unstoppable bun.",
      "My streak is intact and my confidence is completely uncalibrated.",
      "Another challenger steps up. Let's keep the Bao dynasty rolling.",
      "Bold rematch. Let's see if you can finally break my streak."
    ],
    rematchGeneral: [
      "Fresh board. Same overconfident dumpling.",
      "New game, clean move log. Show me what you've got.",
      "Pieces reset. Let's make some questionable decisions together.",
      "Another match? My steamer is always on.",
      "Board is set. Still no Undo button, still maximum confidence.",
      "Welcome back to the board. Your move.",
      "Fresh start. Let's generate some quality telemetry.",
      "New round. I am ready to judge your opening all over again."
    ]
  };

  const PULSE_LABELS = {
    fun: { label: "🔥 Fun", ghLabel: "pulse-fun" },
    clunky: { label: "😵 Clunky UI", ghLabel: "clunky-ui" },
    easy: { label: "🥱 Too easy", ghLabel: "too-easy" },
    unfair: { label: "🤬 Unfair", ghLabel: "unfair" }
  };

  /* 4. SAFE SVG HELPERS (Zero raw HTML sinks — pure DOM SVG construction) */
  const SVG_NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach(function (k) {
      el.setAttribute(k, String(attrs[k]));
    });
    return el;
  }

  function buildBaoSvg(mood) {
    const svg = svgEl("svg", { viewBox: "0 0 112 112", class: "bao-svg", fill: "none" });
    const flustered = mood === "flustered";
    const smug = mood === "smug";

    // Antenna
    svg.appendChild(svgEl("line", {
      x1: "56", y1: "25", x2: flustered ? "66" : "56", y2: "12",
      stroke: "#2B2120", "stroke-width": "3", "stroke-linecap": "round"
    }));
    svg.appendChild(svgEl("circle", {
      cx: flustered ? "67" : "56", cy: "10", r: "5",
      fill: flustered ? "#FFD166" : "#FF8599", stroke: "#2B2120", "stroke-width": "2.5"
    }));

    // Steamed-bun body + bottom shading + pleats
    svg.appendChild(svgEl("path", {
      d: "M18 66C18 41 33.5 25 56 25C78.5 25 94 41 94 66C94 79.5 82.5 85 56 85C29.5 85 18 79.5 18 66Z",
      fill: "#FFFFFF", stroke: "#2B2120", "stroke-width": "3"
    }));
    svg.appendChild(svgEl("path", {
      d: "M23 72C29 79.5 41 82 56 82C71 82 83 79.5 89 72C86 78 74 83.5 56 83.5C38 83.5 26 78 23 72Z",
      fill: "#F6EAD7"
    }));
    svg.appendChild(svgEl("path", { d: "M44 27.5C47.5 33 51.5 35.5 56 35.5C60.5 35.5 64.5 33 68 27.5", stroke: "#2B2120", "stroke-width": "2.5", "stroke-linecap": "round" }));
    svg.appendChild(svgEl("path", { d: "M36 31C41 35 46 37 50 37", stroke: "#2B2120", "stroke-width": "2.2", "stroke-linecap": "round" }));
    svg.appendChild(svgEl("path", { d: "M76 31C71 35 66 37 62 37", stroke: "#2B2120", "stroke-width": "2.2", "stroke-linecap": "round" }));

    // Eyes & Mouth by mood
    if (flustered) {
      svg.appendChild(svgEl("path", { d: "M38 52L46 56L38 60", stroke: "#2B2120", "stroke-width": "2.8", "stroke-linecap": "round", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("path", { d: "M74 52L66 56L74 60", stroke: "#2B2120", "stroke-width": "2.8", "stroke-linecap": "round", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("ellipse", { cx: "34", cy: "64", rx: "7", ry: "4", fill: "#FF8599", opacity: "0.9" }));
      svg.appendChild(svgEl("ellipse", { cx: "78", cy: "64", rx: "7", ry: "4", fill: "#FF8599", opacity: "0.9" }));
      svg.appendChild(svgEl("path", { d: "M49 65C51 63 53 67 56 65C59 63 61 67 63 65", stroke: "#2B2120", "stroke-width": "2.4", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("path", { d: "M84 36C84 36 89 42 89 45.5C89 48.2 86.8 50 84 50C81.2 50 79 48.2 79 45.5C79 42 84 36 84 36Z", fill: "#B7CEB5", stroke: "#2B2120", "stroke-width": "2" }));
    } else if (smug) {
      svg.appendChild(svgEl("path", { d: "M37 56C39 52 46 52 48 56", stroke: "#2B2120", "stroke-width": "2.8", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("path", { d: "M64 56C66 52 73 52 75 56", stroke: "#2B2120", "stroke-width": "2.8", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("ellipse", { cx: "34.5", cy: "63", rx: "6", ry: "3.4", fill: "#FF8599", opacity: "0.75" }));
      svg.appendChild(svgEl("ellipse", { cx: "77.5", cy: "63", rx: "6", ry: "3.4", fill: "#FF8599", opacity: "0.75" }));
      svg.appendChild(svgEl("path", { d: "M50 63C53 67 59 67 62 62", stroke: "#2B2120", "stroke-width": "2.5", "stroke-linecap": "round" }));
    } else {
      svg.appendChild(svgEl("circle", { cx: "43", cy: "56", r: "3.8", fill: "#2B2120" }));
      svg.appendChild(svgEl("circle", { cx: "69", cy: "56", r: "3.8", fill: "#2B2120" }));
      svg.appendChild(svgEl("ellipse", { cx: "34.5", cy: "63", rx: "6", ry: "3.4", fill: "#FF8599", opacity: "0.72" }));
      svg.appendChild(svgEl("ellipse", { cx: "77.5", cy: "63", rx: "6", ry: "3.4", fill: "#FF8599", opacity: "0.72" }));
      svg.appendChild(svgEl("line", { x1: "51.5", y1: "63", x2: "60.5", y2: "63", stroke: "#2B2120", "stroke-width": "2.5", "stroke-linecap": "round" }));
    }

    // Mechanical base
    svg.appendChild(svgEl("rect", { x: "31", y: "85", width: "50", height: "14", rx: "7", fill: "#B7CEB5", stroke: "#2B2120", "stroke-width": "3" }));
    [42, 56, 70].forEach(function (cx) {
      svg.appendChild(svgEl("circle", { cx: String(cx), cy: "92", r: "2", fill: "#2B2120" }));
    });
    return svg;
  }

  function buildPieceSvg(code) {
    const isWhite = code[0] === "w";
    const type = code[1];
    const fill = isWhite ? "#FFFBF2" : "#2B2120";
    const stroke = "#2B2120";
    const detail = isWhite ? "#2B2120" : "#FFFBF2";
    const svg = svgEl("svg", { viewBox: "0 0 45 42", class: "piece-svg" });

    if (type === "p") {
      svg.appendChild(svgEl("circle", { cx: "22.5", cy: "14", r: "4.5", fill: fill, stroke: stroke, "stroke-width": "2.2" }));
      svg.appendChild(svgEl("path", { d: "M16 20.5C16 18.8 18.8 18 22.5 18C26.2 18 29 18.8 29 20.5L27 29.5H18L16 20.5Z", fill: fill, stroke: stroke, "stroke-width": "2.2", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("rect", { x: "13", y: "30", width: "19", height: "4.5", rx: "2", fill: fill, stroke: stroke, "stroke-width": "2.2" }));
    } else if (type === "r") {
      svg.appendChild(svgEl("path", { d: "M13 11H17V14H20.5V11H24.5V14H28V11H32V17L29.5 19.5V29.5H15.5V19.5L13 17V11Z", fill: fill, stroke: stroke, "stroke-width": "2.2", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("rect", { x: "12.5", y: "30", width: "20", height: "4.5", rx: "2", fill: fill, stroke: stroke, "stroke-width": "2.2" }));
    } else if (type === "n") {
      svg.appendChild(svgEl("path", { d: "M14 30L16 21C16 16.5 19 12 24.5 11.5L26 9L28.5 11.8C31 13.5 32 17 31 21.5L27.5 22L25.5 20.5L23 23.5C26 24.5 29 26.5 29.5 30H14Z", fill: fill, stroke: stroke, "stroke-width": "2.2", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("circle", { cx: "24", cy: "15.5", r: "1.3", fill: detail }));
      svg.appendChild(svgEl("rect", { x: "12.5", y: "30", width: "20", height: "4.5", rx: "2", fill: fill, stroke: stroke, "stroke-width": "2.2" }));
    } else if (type === "b") {
      svg.appendChild(svgEl("circle", { cx: "22.5", cy: "9.5", r: "2.3", fill: fill, stroke: stroke, "stroke-width": "2" }));
      svg.appendChild(svgEl("path", { d: "M16 21.5C16 15.5 22.5 12 22.5 12C22.5 12 29 15.5 29 21.5C29 25.5 26.5 28 26.5 29.5H18.5C18.5 28 16 25.5 16 21.5Z", fill: fill, stroke: stroke, "stroke-width": "2.2", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("line", { x1: "20", y1: "20", x2: "25", y2: "20", stroke: detail, "stroke-width": "2", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("line", { x1: "22.5", y1: "17.5", x2: "22.5", y2: "22.5", stroke: detail, "stroke-width": "2", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("rect", { x: "13", y: "30", width: "19", height: "4.5", rx: "2", fill: fill, stroke: stroke, "stroke-width": "2.2" }));
    } else if (type === "q") {
      [[12, 14, 2], [17, 11, 2], [22.5, 9.5, 2.2], [28, 11, 2], [33, 14, 2]].forEach(function (d) {
        svg.appendChild(svgEl("circle", { cx: String(d[0]), cy: String(d[1]), r: String(d[2]), fill: fill, stroke: stroke, "stroke-width": "1.8" }));
      });
      svg.appendChild(svgEl("path", { d: "M13 16.5L16.5 29.5H28.5L32 16.5L27 21.5L22.5 13.5L18 21.5L13 16.5Z", fill: fill, stroke: stroke, "stroke-width": "2.2", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("rect", { x: "12.5", y: "30", width: "20", height: "4.5", rx: "2", fill: fill, stroke: stroke, "stroke-width": "2.2" }));
    } else if (type === "k") {
      svg.appendChild(svgEl("line", { x1: "22.5", y1: "7.5", x2: "22.5", y2: "13.5", stroke: stroke, "stroke-width": "2.4", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("line", { x1: "19.5", y1: "10.5", x2: "25.5", y2: "10.5", stroke: stroke, "stroke-width": "2.4", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("path", { d: "M13.5 19C13.5 15.5 17 13.5 22.5 15.5C28 13.5 31.5 15.5 31.5 19C31.5 23 28 26.5 27.5 29.5H17.5C17 26.5 13.5 23 13.5 19Z", fill: fill, stroke: stroke, "stroke-width": "2.2", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("rect", { x: "12.5", y: "30", width: "20", height: "4.5", rx: "2", fill: fill, stroke: stroke, "stroke-width": "2.2" }));
    }
    return svg;
  }

  /* 5. CLEAN CHESS ENGINE (Full legal moves, castling, en passant, promotion, check/mate) */
  const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const PIECE_VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const PROMO_PIECES = ["q", "r", "b", "n"];
  const PROMO_LABELS = { q: "Queen", r: "Rook", b: "Bishop", n: "Knight" };

  function initialBoard() {
    return [
      ["br", "bn", "bb", "bq", "bk", "bb", "bn", "br"],
      ["bp", "bp", "bp", "bp", "bp", "bp", "bp", "bp"],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["wp", "wp", "wp", "wp", "wp", "wp", "wp", "wp"],
      ["wr", "wn", "wb", "wq", "wk", "wb", "wn", "wr"]
    ];
  }

  function cloneBoard(b) {
    return b.map(function (row) { return row.slice(); });
  }

  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function sqName(r, c) {
    return FILES[c] + String(8 - r);
  }

  function findKing(board, color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c] === color + "k") return { r: r, c: c };
      }
    }
    return null;
  }

  function isSquareAttacked(board, tr, tc, byColor) {
    const pawnDir = byColor === "w" ? 1 : -1;
    for (let dc = -1; dc <= 1; dc += 2) {
      const pr = tr + pawnDir;
      const pc = tc + dc;
      if (inBounds(pr, pc) && board[pr][pc] === byColor + "p") return true;
    }
    const knightD = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (let i = 0; i < knightD.length; i++) {
      const nr = tr + knightD[i][0];
      const nc = tc + knightD[i][1];
      if (inBounds(nr, nc) && board[nr][nc] === byColor + "n") return true;
    }
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const kr = tr + dr;
        const kc = tc + dc;
        if (inBounds(kr, kc) && board[kr][kc] === byColor + "k") return true;
      }
    }
    const diag = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    for (let i = 0; i < diag.length; i++) {
      let r = tr + diag[i][0];
      let c = tc + diag[i][1];
      while (inBounds(r, c)) {
        const p = board[r][c];
        if (p) {
          if (p === byColor + "b" || p === byColor + "q") return true;
          break;
        }
        r += diag[i][0];
        c += diag[i][1];
      }
    }
    const ortho = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (let i = 0; i < ortho.length; i++) {
      let r = tr + ortho[i][0];
      let c = tc + ortho[i][1];
      while (inBounds(r, c)) {
        const p = board[r][c];
        if (p) {
          if (p === byColor + "r" || p === byColor + "q") return true;
          break;
        }
        r += ortho[i][0];
        c += ortho[i][1];
      }
    }
    return false;
  }

  function inCheck(board, color) {
    const k = findKing(board, color);
    if (!k) return false;
    return isSquareAttacked(board, k.r, k.c, color === "w" ? "b" : "w");
  }

  function applyMoveToBoard(board, move) {
    const nb = cloneBoard(board);
    const piece = nb[move.fr][move.fc];
    nb[move.fr][move.fc] = "";
    if (move.enPassant) {
      nb[move.fr][move.tc] = "";
    }
    if (move.castle === "K") {
      nb[move.fr][5] = nb[move.fr][7];
      nb[move.fr][7] = "";
    } else if (move.castle === "Q") {
      nb[move.fr][3] = nb[move.fr][0];
      nb[move.fr][0] = "";
    }
    nb[move.tr][move.tc] = move.promo ? piece[0] + move.promo : piece;
    return nb;
  }

  function generateLegalMoves(board, color, castling, epTarget) {
    const moves = [];
    const opp = color === "w" ? "b" : "w";

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p || p[0] !== color) continue;
        const type = p[1];

        if (type === "p") {
          const dir = color === "w" ? -1 : 1;
          const startR = color === "w" ? 6 : 1;
          const promoR = color === "w" ? 0 : 7;
          if (inBounds(r + dir, c) && !board[r + dir][c]) {
            if (r + dir === promoR) {
              PROMO_PIECES.forEach(function (promo) {
                moves.push({ fr: r, fc: c, tr: r + dir, tc: c, promo: promo });
              });
            } else {
              moves.push({ fr: r, fc: c, tr: r + dir, tc: c, promo: null });
            }
            if (r === startR && !board[r + dir * 2][c]) {
              moves.push({ fr: r, fc: c, tr: r + dir * 2, tc: c, doublePush: true });
            }
          }
          for (let dc = -1; dc <= 1; dc += 2) {
            const nr = r + dir;
            const nc = c + dc;
            if (!inBounds(nr, nc)) continue;
            if (board[nr][nc] && board[nr][nc][0] === opp) {
              if (nr === promoR) {
                PROMO_PIECES.forEach(function (promo) {
                  moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: board[nr][nc], promo: promo });
                });
              } else {
                moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: board[nr][nc], promo: null });
              }
            } else if (epTarget && epTarget.r === nr && epTarget.c === nc) {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: opp + "p", enPassant: true });
            }
          }
        } else if (type === "n") {
          [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(function (d) {
            const nr = r + d[0];
            const nc = c + d[1];
            if (inBounds(nr, nc) && (!board[nr][nc] || board[nr][nc][0] === opp)) {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: board[nr][nc] || null });
            }
          });
        } else if (type === "b" || type === "r" || type === "q") {
          const dirs = type === "b"
            ? [[-1, -1], [-1, 1], [1, -1], [1, 1]]
            : type === "r"
            ? [[-1, 0], [1, 0], [0, -1], [0, 1]]
            : [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]];
          dirs.forEach(function (d) {
            let nr = r + d[0];
            let nc = c + d[1];
            while (inBounds(nr, nc)) {
              if (!board[nr][nc]) {
                moves.push({ fr: r, fc: c, tr: nr, tc: nc });
              } else {
                if (board[nr][nc][0] === opp) moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: board[nr][nc] });
                break;
              }
              nr += d[0];
              nc += d[1];
            }
          });
        } else if (type === "k") {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = r + dr;
              const nc = c + dc;
              if (inBounds(nr, nc) && (!board[nr][nc] || board[nr][nc][0] === opp)) {
                moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: board[nr][nc] || null });
              }
            }
          }
          const homeR = color === "w" ? 7 : 0;
          if (r === homeR && c === 4 && !isSquareAttacked(board, homeR, 4, opp)) {
            if (castling[color + "K"] && !board[homeR][5] && !board[homeR][6] && board[homeR][7] === color + "r" &&
                !isSquareAttacked(board, homeR, 5, opp) && !isSquareAttacked(board, homeR, 6, opp)) {
              moves.push({ fr: homeR, fc: 4, tr: homeR, tc: 6, castle: "K" });
            }
            if (castling[color + "Q"] && !board[homeR][1] && !board[homeR][2] && !board[homeR][3] && board[homeR][0] === color + "r" &&
                !isSquareAttacked(board, homeR, 3, opp) && !isSquareAttacked(board, homeR, 2, opp)) {
              moves.push({ fr: homeR, fc: 4, tr: homeR, tc: 2, castle: "Q" });
            }
          }
        }
      }
    }

    return moves.filter(function (m) {
      const next = applyMoveToBoard(board, m);
      return !inCheck(next, color);
    });
  }

  function isInsufficientMaterial(board) {
    const pieces = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p[1] !== "k") pieces.push(p[1]);
      }
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1 && (pieces[0] === "n" || pieces[0] === "b")) return true;
    return false;
  }

  function formatSan(board, move, nextBoard, nextOppMoves, oppColor) {
    if (move.castle === "K") return "O-O";
    if (move.castle === "Q") return "O-O-O";
    const piece = board[move.fr][move.fc];
    const type = piece[1];
    let san = "";
    if (type === "p") {
      if (move.capture) san += FILES[move.fc] + "x";
      san += sqName(move.tr, move.tc);
      if (move.promo) san += "=" + move.promo.toUpperCase();
    } else {
      san += type.toUpperCase();
      if (move.capture) san += "x";
      san += sqName(move.tr, move.tc);
    }
    if (inCheck(nextBoard, oppColor)) {
      san += nextOppMoves.length === 0 ? "#" : "+";
    }
    return san;
  }

  function materialScore(board) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        score += (p[0] === "w" ? 1 : -1) * PIECE_VAL[p[1]];
      }
    }
    return score;
  }

  /* Bao v0.1 AI — Playable, captures free stuff, occasionally overconfident */
  function pickBaoMove(board, castling, epTarget) {
    const legal = generateLegalMoves(board, "b", castling, epTarget);
    if (!legal.length) return null;

    let bestScore = -9999;
    const scored = legal.map(function (m) {
      const nb = applyMoveToBoard(board, m);
      let s = (Math.random() - 0.5) * 1.4; // v0.1 playful human-like imperfection
      if (m.capture) s += PIECE_VAL[m.capture[1]] * 4.5;
      if (m.promo) s += PIECE_VAL[m.promo] * 3;
      if (m.castle) s += 1.6;
      // Mild center preference
      const centerDist = Math.abs(m.tr - 3.5) + Math.abs(m.tc - 3.5);
      s += (4 - centerDist) * 0.25;
      // Check bonus
      if (inCheck(nb, "w")) {
        const replies = generateLegalMoves(nb, "w", castling, null);
        s += replies.length === 0 ? 500 : 1.4;
      }
      // Mild self-preservation (avoid hanging big pieces onto guarded squares)
      const movedType = nb[m.tr][m.tc][1];
      if (isSquareAttacked(nb, m.tr, m.tc, "w")) {
        s -= PIECE_VAL[movedType] * 2.2;
      }
      if (s > bestScore) bestScore = s;
      return { move: m, score: s };
    });

    // Pick among top moves so Bao doesn't play identically every game
    const pool = scored.filter(function (x) { return x.score >= bestScore - 1.2; });
    return randChoice(pool).move;
  }

  /* 6. STATE & PETTY TELEMETRY */
  const SPEECH_PRIORITY = {
    QUIET: 1,
    MEDIUM: 2,
    HIGH: 3,
    LIFECYCLE: 4
  };
  const SPEECH_HOLD_MS = 1200;
  const QUIET_MOVE_CHANCE = 0.25;
  const QUIET_MOVE_COOLDOWN = 3;
  const VALID_OUTCOMES = { win: true, loss: true, draw: true, ragequit: true };

  const game = {
    board: initialBoard(),
    turn: "w",
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    epTarget: null,
    selected: null,
    legalFromSelected: [],
    lastMove: null,
    moveLog: [], // array of { num, white, black }
    over: false,
    outcome: null, // "win" | "loss" | "draw" | "ragequit"
    lastDiagnosis: null,
    baoMood: "deadpan",
    playerPawnsLost: 0,
    playerCaptures: 0,
    baoCaptures: 0,
    capturedByWhite: [],
    capturedByBlack: [],
    playerChecksGiven: 0,
    playerCastled: false,
    playerPromotions: 0,
    moveTimes: [],
    lastTurnTimestamp: Date.now(),
    stallTimer: null,
    botTimer: null,
    pendingPromotion: null,
    promoReturnFocus: null,
    selectedPulse: "fun",
    introShown: false,
    speech: {
      lastSpokenAt: 0,
      lastPriority: 0,
      lastSource: "system",
      pendingTimer: null,
      quietCooldownTurns: 0
    }
  };

  /* TODO(security): Only non-sensitive public game stats & user feedback notes
   * are saved in localStorage (zero auth tokens, credentials, or PII). */
  const telemetry = {
    gamesFinished: 0,
    wins: 0,
    rageQuits: 0,
    dignity: 100,
    lastOutcome: null, // "win" | "loss" | "draw" | "ragequit" | null
    winStreak: 0,
    lossStreak: 0,
    recentTitles: [], // up to 3 most recent diagnosis titles, newest first
    soundMuted: false,
    feedbackQueue: [] // { id, pulse, note, outcome, moves, rageQuits, avgThinkSec, viewport, timestampIso }
  };

  const dialogueBags = Object.create(null);

  function randChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function pickDialogueLine(category) {
    const pool = BAO_LINES[category];
    if (!Array.isArray(pool) || pool.length === 0) return "";
    if (pool.length === 1) return pool[0];

    let bag = dialogueBags[category];
    if (!bag) {
      bag = { queue: [], lastLine: null };
      dialogueBags[category] = bag;
    }

    if (bag.queue.length === 0) {
      const shuffled = shuffleArray(pool);
      if (bag.lastLine !== null && shuffled[shuffled.length - 1] === bag.lastLine) {
        const swapIdx = Math.floor(Math.random() * (shuffled.length - 1));
        const tmp = shuffled[shuffled.length - 1];
        shuffled[shuffled.length - 1] = shuffled[swapIdx];
        shuffled[swapIdx] = tmp;
      }
      bag.queue = shuffled;
    }

    const chosen = bag.queue.pop();
    bag.lastLine = chosen;
    return chosen;
  }

  function sanitizeNote(raw) {
    if (typeof raw !== "string") return "";
    return raw.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, CONFIG.maxNoteLength);
  }

  function isValidRepo(slug) {
    return typeof slug === "string" && slug !== "YOUR_USERNAME/bao-chess" && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(slug);
  }

  function saveTelemetry() {
    try {
      window.localStorage.setItem(CONFIG.storageKey, JSON.stringify({
        gamesFinished: telemetry.gamesFinished,
        wins: telemetry.wins,
        rageQuits: telemetry.rageQuits,
        dignity: telemetry.dignity,
        lastOutcome: telemetry.lastOutcome,
        winStreak: telemetry.winStreak,
        lossStreak: telemetry.lossStreak,
        recentTitles: telemetry.recentTitles.slice(0, 3),
        soundMuted: Boolean(telemetry.soundMuted),
        feedbackQueue: telemetry.feedbackQueue.slice(0, CONFIG.maxStoredFeedback)
      }));
    } catch (_e) {}
  }

  function loadTelemetry() {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(CONFIG.storageKey) || "null");
      if (!parsed || typeof parsed !== "object") return;
      if (Number.isFinite(parsed.gamesFinished)) telemetry.gamesFinished = Math.max(0, Math.floor(parsed.gamesFinished));
      if (Number.isFinite(parsed.wins)) telemetry.wins = Math.max(0, Math.floor(parsed.wins));
      if (Number.isFinite(parsed.rageQuits)) telemetry.rageQuits = Math.max(0, Math.floor(parsed.rageQuits));
      if (Number.isFinite(parsed.dignity)) telemetry.dignity = Math.max(0, Math.min(100, Math.floor(parsed.dignity)));
      if (typeof parsed.lastOutcome === "string" && VALID_OUTCOMES[parsed.lastOutcome]) {
        telemetry.lastOutcome = parsed.lastOutcome;
      }
      if (Number.isFinite(parsed.winStreak)) telemetry.winStreak = Math.max(0, Math.floor(parsed.winStreak));
      if (Number.isFinite(parsed.lossStreak)) telemetry.lossStreak = Math.max(0, Math.floor(parsed.lossStreak));
      if (Array.isArray(parsed.recentTitles)) {
        telemetry.recentTitles = parsed.recentTitles
          .filter(function (t) { return typeof t === "string" && t.trim().length > 0; })
          .map(function (t) { return t.trim().slice(0, 60); })
          .slice(0, 3);
      }
      if (typeof parsed.soundMuted === "boolean") {
        telemetry.soundMuted = parsed.soundMuted;
      }
      if (Array.isArray(parsed.feedbackQueue)) {
        parsed.feedbackQueue.slice(0, CONFIG.maxStoredFeedback).forEach(function (f) {
          if (!f || typeof f !== "object") return;
          const pulse = PULSE_LABELS[f.pulse] ? f.pulse : "fun";
          telemetry.feedbackQueue.push({
            id: "fb_" + Math.random().toString(36).slice(2, 7),
            pulse: pulse,
            note: sanitizeNote(f.note || ""),
            outcome: typeof f.outcome === "string" ? f.outcome.slice(0, 20) : "mid-game",
            moves: Number.isFinite(f.moves) ? Math.floor(f.moves) : 0,
            rageQuits: Number.isFinite(f.rageQuits) ? Math.floor(f.rageQuits) : 0,
            avgThinkSec: Number.isFinite(f.avgThinkSec) ? Number(f.avgThinkSec) : 0,
            viewport: typeof f.viewport === "string" ? f.viewport.slice(0, 24) : "web",
            timestampIso: typeof f.timestampIso === "string" ? f.timestampIso : new Date().toISOString()
          });
        });
      }
    } catch (_e) {}
  }

  /* 7. FEEDBACK -> STITCH LOOP PIPELINE */
  function buildGitHubIssueUrl(entry) {
    if (!isValidRepo(CONFIG.githubRepo)) return null;
    const pulseInfo = PULSE_LABELS[entry.pulse] || PULSE_LABELS.fun;
    const shortNote = entry.note ? entry.note.slice(0, 56) : pulseInfo.label + " after " + entry.outcome;
    const title = "[Bao Chess " + CONFIG.version + " · " + pulseInfo.ghLabel + "] " + shortNote;
    const body = [
      "### Player Product Feedback for Stitch Loop",
      "",
      "- **Product Pulse:** " + pulseInfo.label,
      "- **Player Note:** " + (entry.note ? entry.note : "_(No extra text — 1-tap pulse only)_"),
      "",
      "### Automatic Telemetry Snapshot",
      "- **Version:** `" + CONFIG.version + "`",
      "- **Match Outcome:** `" + entry.outcome + "`",
      "- **Moves Played:** `" + entry.moves + "`",
      "- **Avg Player Think Time:** `" + entry.avgThinkSec + "s`",
      "- **Session Rage-Quits:** `" + entry.rageQuits + "`",
      "- **Viewport:** `" + entry.viewport + "`",
      "- **Logged At:** `" + entry.timestampIso + "`",
      "",
      "_Use this friction signal + telemetry to propose the next product improvement PR for Bao Chess and append an entry to `CHANGELOG.md`._"
    ].join("\n");
    const labels = "loop-feedback," + pulseInfo.ghLabel;
    return "https://github.com/" + CONFIG.githubRepo + "/issues/new?labels=" + encodeURIComponent(labels) + "&title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
  }

  function buildLoopBatchMarkdown() {
    const winRate = telemetry.gamesFinished > 0 ? Math.round((telemetry.wins / telemetry.gamesFinished) * 100) + "%" : "N/A";
    const lines = [
      "# Bao Chess " + CONFIG.version + " — Player Feedback & Telemetry Report for Stitch Loop",
      "",
      "## Session Product Signals",
      "- Games finished: " + telemetry.gamesFinished,
      "- Player win rate: " + winRate,
      "- Rage-quits: " + telemetry.rageQuits,
      "- Bao dignity: " + telemetry.dignity + "%",
      "",
      "## Logged Player Pulses & Friction Notes"
    ];
    if (!telemetry.feedbackQueue.length) {
      lines.push("_(No player feedback logged yet.)_");
    } else {
      telemetry.feedbackQueue.forEach(function (f, i) {
        const p = (PULSE_LABELS[f.pulse] || PULSE_LABELS.fun).label;
        lines.push((i + 1) + ". **" + p + "** (`" + f.outcome + "`, " + f.moves + " moves, " + f.avgThinkSec + "s/move, `" + f.viewport + "`): " + (f.note || "(1-tap pulse only)"));
      });
    }
    return lines.join("\n");
  }

  /* 8. AUDIO CUES (Zero-dependency Web Audio synthesis) */
  let audioCtx = null;

  function ensureAudioContext() {
    if (telemetry.soundMuted) return null;
    try {
      if (!audioCtx) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return null;
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        const p = audioCtx.resume();
        if (p && typeof p.catch === "function") p.catch(function () {});
      }
      return audioCtx;
    } catch (_e) {
      return null;
    }
  }

  function scheduleTone(ctx, startAt, opts) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type || "triangle";
    osc.frequency.setValueAtTime(opts.freqStart, startAt);
    if (opts.freqEnd && opts.freqEnd !== opts.freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), startAt + opts.duration);
    }
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(opts.volume || 0.12, startAt + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + opts.duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + opts.duration + 0.015);
  }

  function playSound(kind) {
    if (telemetry.soundMuted) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      if (kind === "move") {
        scheduleTone(ctx, now, { type: "triangle", freqStart: 250, freqEnd: 135, duration: 0.065, volume: 0.11 });
      } else if (kind === "capture") {
        scheduleTone(ctx, now, { type: "triangle", freqStart: 210, freqEnd: 88, duration: 0.085, volume: 0.15 });
        scheduleTone(ctx, now + 0.02, { type: "sine", freqStart: 420, freqEnd: 240, duration: 0.055, volume: 0.08 });
      } else if (kind === "check") {
        scheduleTone(ctx, now, { type: "sine", freqStart: 640, freqEnd: 660, duration: 0.07, volume: 0.11 });
        scheduleTone(ctx, now + 0.075, { type: "sine", freqStart: 860, freqEnd: 880, duration: 0.095, volume: 0.12 });
      } else if (kind === "win") {
        scheduleTone(ctx, now, { type: "triangle", freqStart: 523.25, freqEnd: 523.25, duration: 0.09, volume: 0.11 });
        scheduleTone(ctx, now + 0.09, { type: "triangle", freqStart: 659.25, freqEnd: 659.25, duration: 0.09, volume: 0.11 });
        scheduleTone(ctx, now + 0.18, { type: "triangle", freqStart: 783.99, freqEnd: 783.99, duration: 0.16, volume: 0.13 });
      } else if (kind === "loss" || kind === "ragequit") {
        scheduleTone(ctx, now, { type: "triangle", freqStart: 392, freqEnd: 370, duration: 0.1, volume: 0.1 });
        scheduleTone(ctx, now + 0.1, { type: "triangle", freqStart: 329.63, freqEnd: 311, duration: 0.1, volume: 0.1 });
        scheduleTone(ctx, now + 0.2, { type: "triangle", freqStart: 261.63, freqEnd: 246, duration: 0.16, volume: 0.11 });
      } else if (kind === "draw") {
        scheduleTone(ctx, now, { type: "sine", freqStart: 440, freqEnd: 440, duration: 0.09, volume: 0.09 });
        scheduleTone(ctx, now + 0.1, { type: "sine", freqStart: 392, freqEnd: 392, duration: 0.14, volume: 0.09 });
      }
    } catch (_e) {}
  }

  function renderSoundToggle() {
    const btn = document.getElementById("btn-sound-toggle");
    if (!btn) return;
    const enabled = !telemetry.soundMuted;
    btn.setAttribute("aria-pressed", enabled ? "true" : "false");
    btn.setAttribute("aria-label", enabled ? "Sound effects on" : "Sound effects muted");
    const iconEl = document.getElementById("sound-toggle-icon");
    const labelEl = document.getElementById("sound-toggle-label");
    if (iconEl) iconEl.textContent = enabled ? "🔊" : "🔇";
    if (labelEl) labelEl.textContent = enabled ? "Sound" : "Muted";
  }

  /* 9. UI RENDERING (Safe DOM only) */
  let toastTimeout = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("is-hidden");
    if (toastTimeout) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(function () { el.classList.add("is-hidden"); }, 3000);
  }

  function clearPendingSpeech() {
    if (game.speech.pendingTimer) {
      window.clearTimeout(game.speech.pendingTimer);
      game.speech.pendingTimer = null;
    }
  }

  function applyBaoSpeechNow(text, mood, priority, source, now) {
    game.baoMood = mood || "deadpan";
    document.getElementById("bao-speech").textContent = "\"" + text + "\"";
    const slot = document.getElementById("bao-avatar-slot");
    slot.replaceChildren(buildBaoSvg(game.baoMood));
    game.speech.lastSpokenAt = now;
    game.speech.lastPriority = priority;
    game.speech.lastSource = source;
  }

  function setBaoSpeech(text, mood, opts) {
    const options = opts || {};
    const priority = typeof options.priority === "number" ? options.priority : SPEECH_PRIORITY.LIFECYCLE;
    const source = options.source || "system";
    const now = typeof options.now === "number" ? options.now : Date.now();
    const elapsed = now - game.speech.lastSpokenAt;

    if (priority >= SPEECH_PRIORITY.LIFECYCLE) {
      clearPendingSpeech();
      applyBaoSpeechNow(text, mood, priority, source, now);
      return "shown";
    }

    if (source === "bao") {
      if (game.speech.lastSource === "player" && game.speech.lastPriority >= SPEECH_PRIORITY.MEDIUM && elapsed < SPEECH_HOLD_MS) {
        clearPendingSpeech();
        const waitMs = Math.max(10, SPEECH_HOLD_MS - elapsed);
        game.speech.pendingTimer = window.setTimeout(function () {
          game.speech.pendingTimer = null;
          if (game.over) return;
          applyBaoSpeechNow(text, mood, priority, source, Date.now());
        }, waitMs);
        return "deferred";
      }
      clearPendingSpeech();
      applyBaoSpeechNow(text, mood, priority, source, now);
      return "shown";
    }

    if (source === "player") {
      clearPendingSpeech();
      if (priority <= SPEECH_PRIORITY.QUIET && game.speech.lastPriority >= SPEECH_PRIORITY.HIGH && elapsed < SPEECH_HOLD_MS) {
        return "suppressed";
      }
      applyBaoSpeechNow(text, mood, priority, source, now);
      return "shown";
    }

    clearPendingSpeech();
    applyBaoSpeechNow(text, mood, priority, source, now);
    return "shown";
  }

  function renderTelemetry() {
    document.getElementById("stat-finished").textContent = "Games finished: " + telemetry.gamesFinished;
    document.getElementById("stat-ragequits").textContent = "Rage-quits: " + telemetry.rageQuits;
    const wr = telemetry.gamesFinished > 0 ? Math.round((telemetry.wins / telemetry.gamesFinished) * 100) + "%" : "—";
    document.getElementById("stat-winrate").textContent = "Win rate: " + wr;
    document.getElementById("stat-dignity").textContent = "Bao dignity: " + telemetry.dignity + "%";
    document.getElementById("feedback-badge").textContent = String(telemetry.feedbackQueue.length);
  }

  const CAPTURE_SORT_ORDER = { q: 5, r: 4, b: 3, n: 2, p: 1, k: 0 };

  function sortCapturedPieces(pieces) {
    return pieces.slice().sort(function (a, b) {
      const valDiff = (PIECE_VAL[b[1]] || 0) - (PIECE_VAL[a[1]] || 0);
      if (valDiff !== 0) return valDiff;
      return (CAPTURE_SORT_ORDER[b[1]] || 0) - (CAPTURE_SORT_ORDER[a[1]] || 0);
    });
  }

  function renderCaptureTray(trayEl, pieces) {
    if (!trayEl) return;
    trayEl.replaceChildren();
    const sorted = sortCapturedPieces(pieces);
    sorted.forEach(function (code) {
      const slot = document.createElement("span");
      slot.className = "capture-piece";
      slot.setAttribute("data-piece", code);
      slot.setAttribute("aria-hidden", "true");
      const svg = buildPieceSvg(code);
      svg.setAttribute("aria-hidden", "true");
      slot.appendChild(svg);
      trayEl.appendChild(slot);
    });
  }

  function renderCaptureTrays() {
    renderCaptureTray(document.getElementById("captured-by-player"), game.capturedByWhite);
    renderCaptureTray(document.getElementById("captured-by-bao"), game.capturedByBlack);
  }

  function renderMoveLog() {
    const body = document.getElementById("move-log-body");
    body.replaceChildren();
    document.getElementById("turn-counter").textContent = "Turn " + Math.max(1, game.moveLog.length);
    const mat = materialScore(game.board);
    document.getElementById("material-pill").textContent = (mat > 0 ? "+" : "") + mat.toFixed(1);
    renderCaptureTrays();

    if (!game.moveLog.length) {
      const p = document.createElement("p");
      p.className = "move-log-empty";
      p.textContent = "Make the first move. Bao is already judging your opening.";
      body.appendChild(p);
      return;
    }

    game.moveLog.forEach(function (row, idx) {
      const div = document.createElement("div");
      div.className = idx % 2 === 0 ? "move-row move-row-alt" : "move-row";

      const num = document.createElement("span");
      num.className = "move-num";
      num.textContent = row.num + ".";

      const wCell = document.createElement("span");
      const isLatestWhite = idx === game.moveLog.length - 1 && !row.black;
      if (isLatestWhite) {
        const badge = document.createElement("span");
        badge.className = "move-latest";
        badge.textContent = row.white;
        wCell.appendChild(badge);
      } else {
        wCell.textContent = row.white;
      }

      const bCell = document.createElement("span");
      const isLatestBlack = idx === game.moveLog.length - 1 && Boolean(row.black);
      if (isLatestBlack) {
        const badge = document.createElement("span");
        badge.className = "move-latest";
        badge.textContent = row.black;
        bCell.appendChild(badge);
      } else {
        bCell.textContent = row.black || "";
      }

      div.appendChild(num);
      div.appendChild(wCell);
      div.appendChild(bCell);
      body.appendChild(div);
    });
    body.scrollTop = body.scrollHeight;
  }

  const boardCells = [];
  let dragState = null;
  let suppressClickUntil = 0;

  function initBoardDom() {
    const boardEl = document.getElementById("chessboard");
    boardEl.replaceChildren();
    boardCells.length = 0;

    for (let r = 0; r < 8; r++) {
      const rowCells = [];
      for (let c = 0; c < 8; c++) {
        const btn = document.createElement("button");
        btn.type = "button";
        const isLight = (r + c) % 2 === 0;
        btn.className = "sq " + (isLight ? "sq-light" : "sq-dark");
        btn.setAttribute("data-r", String(r));
        btn.setAttribute("data-c", String(c));
        btn.setAttribute("aria-label", sqName(r, c) + " empty");

        if (c === 0) {
          const rankSpan = document.createElement("span");
          rankSpan.className = "sq-coord-rank";
          rankSpan.textContent = String(8 - r);
          btn.appendChild(rankSpan);
        }
        if (r === 7) {
          const fileSpan = document.createElement("span");
          fileSpan.className = "sq-coord-file";
          fileSpan.textContent = FILES[c];
          btn.appendChild(fileSpan);
        }

        boardEl.appendChild(btn);
        rowCells.push({
          btn: btn,
          pieceEl: null,
          pieceCode: "",
          indicatorEl: null,
          promoCueEl: null
        });
      }
      boardCells.push(rowCells);
    }
  }

  function clearBoardAnimations() {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = boardCells[r] && boardCells[r][c];
        if (!cell) continue;
        cell.btn.classList.remove("sq-anim-land", "sq-anim-capture", "sq-anim-check");
      }
    }
  }

  function triggerBoardAnimations(move, oppInCheck, oppColor) {
    if (!boardCells.length) return;
    clearBoardAnimations();

    const destCell = boardCells[move.tr] && boardCells[move.tr][move.tc];
    if (destCell) {
      void destCell.btn.offsetWidth;
      destCell.btn.classList.add(move.capture ? "sq-anim-capture" : "sq-anim-land");
    }

    if (move.castle === "K" || move.castle === "Q") {
      const rookCol = move.castle === "K" ? 5 : 3;
      const rookCell = boardCells[move.fr] && boardCells[move.fr][rookCol];
      if (rookCell) {
        void rookCell.btn.offsetWidth;
        rookCell.btn.classList.add("sq-anim-land");
      }
    }

    if (oppInCheck) {
      const kingPos = findKing(game.board, oppColor);
      const kingCell = kingPos && boardCells[kingPos.r] && boardCells[kingPos.r][kingPos.c];
      if (kingCell) {
        void kingCell.btn.offsetWidth;
        kingCell.btn.classList.add("sq-anim-check");
      }
    }
  }

  function renderBoard() {
    if (!boardCells.length) initBoardDom();

    const whiteInCheck = inCheck(game.board, "w");
    const blackInCheck = inCheck(game.board, "b");
    const legalTargets = new Map();
    game.legalFromSelected.forEach(function (m) {
      legalTargets.set(m.tr + "," + m.tc, m);
    });

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = boardCells[r][c];
        const btn = cell.btn;
        const isLight = (r + c) % 2 === 0;
        const classes = ["sq", isLight ? "sq-light" : "sq-dark"];

        if (game.lastMove && ((game.lastMove.fr === r && game.lastMove.fc === c) || (game.lastMove.tr === r && game.lastMove.tc === c))) {
          classes.push("sq-last");
        }
        if (game.selected && game.selected.r === r && game.selected.c === c) {
          classes.push("sq-selected");
        }
        const piece = game.board[r][c];
        if ((piece === "wk" && whiteInCheck) || (piece === "bk" && blackInCheck)) {
          classes.push("sq-check");
        }

        const legalMove = legalTargets.get(r + "," + c);
        if (legalMove && legalMove.promo) {
          classes.push("sq-promo");
        }
        if (dragState && dragState.active && dragState.fr === r && dragState.fc === c) {
          classes.push("sq-dragging");
        }
        if (dragState && dragState.active && dragState.hoverSq && dragState.hoverSq.r === r && dragState.hoverSq.c === c) {
          classes.push("sq-drop-target");
        }

        btn.className = classes.join(" ");

        let ariaLabel = sqName(r, c) + (piece ? " " + piece : " empty");
        if (legalMove && legalMove.promo) {
          ariaLabel += piece ? ", capture and promote pawn" : ", promote pawn";
        }
        btn.setAttribute("aria-label", ariaLabel);

        if (cell.pieceCode !== piece) {
          if (cell.pieceEl) {
            cell.pieceEl.remove();
            cell.pieceEl = null;
          }
          if (piece) {
            const svg = buildPieceSvg(piece);
            cell.pieceEl = svg;
            btn.appendChild(svg);
          }
          cell.pieceCode = piece;
        }

        if (cell.indicatorEl) {
          cell.indicatorEl.remove();
          cell.indicatorEl = null;
        }
        if (cell.promoCueEl) {
          cell.promoCueEl.remove();
          cell.promoCueEl = null;
        }

        if (legalMove) {
          const indicator = document.createElement("span");
          const isCaptureTarget = Boolean(piece || legalMove.enPassant);
          if (legalMove.promo) {
            indicator.className = isCaptureTarget ? "legal-ring-promo" : "legal-dot-promo";
            btn.appendChild(indicator);
            cell.indicatorEl = indicator;
            const cue = document.createElement("span");
            cue.className = "promo-cue";
            cue.setAttribute("aria-hidden", "true");
            cue.textContent = "↑";
            btn.appendChild(cue);
            cell.promoCueEl = cue;
          } else {
            indicator.className = isCaptureTarget ? "legal-ring" : "legal-dot";
            btn.appendChild(indicator);
            cell.indicatorEl = indicator;
          }
        }
      }
    }

    const turnPill = document.getElementById("turn-status-pill");
    const baoPill = document.getElementById("bao-status-pill");
    if (game.over) {
      turnPill.className = "status-pill status-neutral";
      turnPill.textContent = "Match ended";
      baoPill.className = "status-pill status-neutral";
      baoPill.textContent = "logging signals";
    } else if (game.turn === "w") {
      turnPill.className = whiteInCheck ? "status-pill status-danger" : "status-pill status-active";
      turnPill.textContent = whiteInCheck ? "Check!" : "Your turn";
      baoPill.className = "status-pill status-neutral";
      baoPill.textContent = "watching";
    } else {
      turnPill.className = "status-pill status-neutral";
      turnPill.textContent = "Waiting";
      baoPill.className = "status-pill status-active";
      baoPill.textContent = "thinking...";
    }
  }

  /* 9. TURN EXECUTION & GAME LIFECYCLE */
  function clearStallTimer() {
    if (game.stallTimer) {
      window.clearTimeout(game.stallTimer);
      game.stallTimer = null;
    }
  }

  function armStallTimer() {
    clearStallTimer();
    if (game.over || game.turn !== "w") return;
    game.stallTimer = window.setTimeout(function () {
      if (!game.over && game.turn === "w") {
        setBaoSpeech(pickDialogueLine("stall"), "deadpan", {
          priority: SPEECH_PRIORITY.MEDIUM,
          source: "stall"
        });
      }
    }, 8500);
  }

  function updateCastlingRights(piece, move) {
    if (piece === "wk") { game.castling.wK = false; game.castling.wQ = false; }
    if (piece === "bk") { game.castling.bK = false; game.castling.bQ = false; }
    if (move.fr === 7 && move.fc === 0) game.castling.wQ = false;
    if (move.fr === 7 && move.fc === 7) game.castling.wK = false;
    if (move.fr === 0 && move.fc === 0) game.castling.bQ = false;
    if (move.fr === 0 && move.fc === 7) game.castling.bK = false;
    if (move.tr === 7 && move.tc === 0) game.castling.wQ = false;
    if (move.tr === 7 && move.tc === 7) game.castling.wK = false;
    if (move.tr === 0 && move.tc === 0) game.castling.bQ = false;
    if (move.tr === 0 && move.tc === 7) game.castling.bK = false;
  }

  function executeMove(move, color) {
    const prevBoard = game.board;
    const movedPiece = prevBoard[move.fr][move.fc];
    const nextBoard = applyMoveToBoard(prevBoard, move);
    updateCastlingRights(movedPiece, move);
    const nextEp = move.doublePush ? { r: (move.fr + move.tr) / 2, c: move.fc } : null;
    const opp = color === "w" ? "b" : "w";
    const oppMoves = generateLegalMoves(nextBoard, opp, game.castling, nextEp);
    const san = formatSan(prevBoard, move, nextBoard, oppMoves, opp);

    game.board = nextBoard;
    game.epTarget = nextEp;
    game.lastMove = move;
    game.selected = null;
    game.legalFromSelected = [];

    const oppInCheck = inCheck(nextBoard, opp);

    if (color === "w") {
      const thinkSec = Math.max(0.2, (Date.now() - game.lastTurnTimestamp) / 1000);
      game.moveTimes.push(thinkSec);
      if (move.capture) {
        game.playerCaptures += 1;
        game.capturedByWhite.push(move.capture);
      }
      if (move.castle) game.playerCastled = true;
      if (move.promo) game.playerPromotions += 1;
      if (oppInCheck) game.playerChecksGiven += 1;
      game.moveLog.push({ num: game.moveLog.length + 1, white: san, black: "" });
    } else {
      if (move.capture) {
        game.baoCaptures += 1;
        game.capturedByBlack.push(move.capture);
      }
      if (move.capture && move.capture[1] === "p") game.playerPawnsLost += 1;
      if (game.moveLog.length) game.moveLog[game.moveLog.length - 1].black = san;
    }

    // Check game end
    if (oppMoves.length === 0) {
      clearStallTimer();
      game.over = true;
      if (oppInCheck) {
        endMatch(color === "w" ? "win" : "loss");
      } else {
        endMatch("draw");
      }
      renderMoveLog();
      renderBoard();
      triggerBoardAnimations(move, oppInCheck, opp);
      return;
    }

    if (isInsufficientMaterial(nextBoard)) {
      clearStallTimer();
      game.over = true;
      endMatch("draw");
      renderMoveLog();
      renderBoard();
      triggerBoardAnimations(move, oppInCheck, opp);
      return;
    }

    if (oppInCheck) {
      playSound("check");
    } else if (move.capture) {
      playSound("capture");
    } else {
      playSound("move");
    }

    // Pick deadpan Bao reaction with speech pacing arbitrator
    if (color === "w") {
      if (game.speech.quietCooldownTurns > 0) {
        game.speech.quietCooldownTurns -= 1;
      }

      if (move.promo) {
        if (move.promo === "q") {
          setBaoSpeech(pickDialogueLine("promotion"), "flustered", {
            priority: SPEECH_PRIORITY.HIGH,
            source: "player"
          });
        } else {
          const promoName = PROMO_LABELS[move.promo] || "piece";
          setBaoSpeech(pickDialogueLine("underpromotion").replace("{piece}", promoName), "flustered", {
            priority: SPEECH_PRIORITY.HIGH,
            source: "player"
          });
        }
        game.speech.quietCooldownTurns = Math.max(game.speech.quietCooldownTurns, 1);
      } else if (oppInCheck) {
        setBaoSpeech(pickDialogueLine("playerCheck"), "flustered", {
          priority: SPEECH_PRIORITY.HIGH,
          source: "player"
        });
        game.speech.quietCooldownTurns = Math.max(game.speech.quietCooldownTurns, 1);
      } else if (move.capture) {
        telemetry.dignity = Math.max(5, telemetry.dignity - 4);
        setBaoSpeech(pickDialogueLine("playerCapture"), "flustered", {
          priority: SPEECH_PRIORITY.HIGH,
          source: "player"
        });
        game.speech.quietCooldownTurns = Math.max(game.speech.quietCooldownTurns, 1);
      } else if (game.moveLog.length === 1 && movedPiece === "wp") {
        setBaoSpeech(pickDialogueLine("openingPawn"), "deadpan", {
          priority: SPEECH_PRIORITY.MEDIUM,
          source: "player"
        });
        game.speech.quietCooldownTurns = Math.max(game.speech.quietCooldownTurns, 1);
      } else if (game.speech.quietCooldownTurns === 0 && Math.random() < QUIET_MOVE_CHANCE) {
        const quietStatus = setBaoSpeech(pickDialogueLine("quietMove"), "deadpan", {
          priority: SPEECH_PRIORITY.QUIET,
          source: "player"
        });
        if (quietStatus === "shown") {
          game.speech.quietCooldownTurns = QUIET_MOVE_COOLDOWN;
        }
      }
      game.turn = "b";
      clearStallTimer();
      renderMoveLog();
      renderBoard();
      triggerBoardAnimations(move, oppInCheck, opp);
      renderTelemetry();
      saveTelemetry();
      scheduleBaoTurn();
    } else {
      if (oppInCheck) {
        setBaoSpeech(pickDialogueLine("baoCheck"), "smug", {
          priority: SPEECH_PRIORITY.HIGH,
          source: "bao"
        });
      } else if (move.capture) {
        telemetry.dignity = Math.min(100, telemetry.dignity + 3);
        setBaoSpeech(pickDialogueLine("baoCapture"), "smug", {
          priority: SPEECH_PRIORITY.HIGH,
          source: "bao"
        });
      }
      game.turn = "w";
      game.lastTurnTimestamp = Date.now();
      renderMoveLog();
      renderBoard();
      triggerBoardAnimations(move, oppInCheck, opp);
      renderTelemetry();
      saveTelemetry();
      armStallTimer();
    }
  }

  function scheduleBaoTurn() {
    if (game.botTimer) window.clearTimeout(game.botTimer);
    game.botTimer = window.setTimeout(function () {
      if (game.over || game.turn !== "b") return;
      const move = pickBaoMove(game.board, game.castling, game.epTarget);
      if (move) executeMove(move, "b");
    }, 450 + Math.floor(Math.random() * 250));
  }

  function computeAvgThinkSec() {
    if (!game.moveTimes.length) return 0;
    const sum = game.moveTimes.reduce(function (acc, v) { return acc + v; }, 0);
    return Number((sum / game.moveTimes.length).toFixed(1));
  }

  function diagnosePlaystyle(outcome) {
    if (outcome === "ragequit") return "Tactical Escape Artist";

    const moves = game.moveLog.length;
    const avg = computeAvgThinkSec();
    const pawnsLost = game.playerPawnsLost;
    const captures = game.playerCaptures;
    const baoCaptures = game.baoCaptures;
    const checks = game.playerChecksGiven;
    const castled = game.playerCastled;
    const promotions = game.playerPromotions;

    const candidates = [
      {
        title: "Royal Promotion Specialist",
        score: promotions >= 1 ? 48 + promotions * 16 + (outcome === "win" ? 8 : 0) : -100
      },
      {
        title: "Speedrun Menace",
        score: (outcome === "win" && moves <= 16)
          ? 56 + (17 - moves) * 2
          : (avg > 0 && avg <= 2.4 && moves <= 24 ? 36 + (2.6 - avg) * 6 : -100)
      },
      {
        title: "Check-Happy Menace",
        score: checks >= 2 ? 26 + checks * 7 + (outcome === "win" ? 4 : 0) : -100
      },
      {
        title: "Fortress Architect",
        score: castled
          ? 36 + (pawnsLost <= 4 ? 10 : 0) + (avg >= 4 ? 8 : 0) - Math.max(0, pawnsLost - 4) * 3
          : -100
      },
      {
        title: "Relentless Piece Collector",
        score: captures >= 4
          ? 26 + (captures - 3) * 6 + (captures > baoCaptures ? 8 : 0)
          : -100
      },
      {
        title: "Suspiciously Cautious",
        score: avg >= 6.5 ? 36 + Math.min(24, (avg - 6) * 5) : -100
      },
      {
        title: "Certified Pawn Donator",
        score: (pawnsLost >= 4 && pawnsLost >= captures - 1)
          ? 24 + (pawnsLost - 3) * 6 - (outcome === "win" ? 12 : 0) - (castled ? 6 : 0)
          : -100
      },
      {
        title: "Endgame Grinder",
        score: outcome === "draw"
          ? 46 + (moves >= 25 ? 8 : 0)
          : (moves >= 25 ? 28 + Math.min(22, (moves - 24) * 2) : -100)
      },
      {
        title: "Certified Bot Conqueror",
        score: outcome === "win"
          ? 32 + (pawnsLost <= 3 ? 10 : 0) + (captures >= baoCaptures ? 6 : 0)
          : -100
      },
      {
        title: "Chaotic Improviser",
        score: 24 + (outcome === "loss" ? 10 : 0) + (avg > 0 && avg < 3.5 ? 6 : 0)
      }
    ];

    const lastTitle = telemetry.recentTitles[0] || null;
    const prevTitle = telemetry.recentTitles[1] || null;

    let best = candidates[0];
    let bestScore = -9999;

    for (let i = 0; i < candidates.length; i++) {
      let s = candidates[i].score;
      if (s <= -50) continue;
      if (candidates[i].title === lastTitle) s -= 22;
      else if (candidates[i].title === prevTitle) s -= 8;
      if (s > bestScore) {
        bestScore = s;
        best = candidates[i];
      }
    }

    return best.title;
  }

  function recordMatchDiagnosis(title) {
    if (!title) return;
    telemetry.recentTitles.unshift(title);
    if (telemetry.recentTitles.length > 3) {
      telemetry.recentTitles.length = 3;
    }
  }

  function pickOpeningSpeech() {
    const isFirstGame = telemetry.gamesFinished === 0 &&
      telemetry.rageQuits === 0 &&
      telemetry.lastOutcome === null &&
      !game.introShown;

    if (isFirstGame) {
      game.introShown = true;
      return { text: BAO_LINES.intro, mood: "deadpan" };
    }

    if (telemetry.winStreak >= 2) {
      return { text: pickDialogueLine("rematchWinStreak"), mood: "flustered" };
    }
    if (telemetry.lossStreak >= 2) {
      return { text: pickDialogueLine("rematchLossStreak"), mood: "smug" };
    }
    if (telemetry.lastOutcome === "win") {
      return { text: pickDialogueLine("rematchAfterWin"), mood: "flustered" };
    }
    if (telemetry.lastOutcome === "loss") {
      return { text: pickDialogueLine("rematchAfterLoss"), mood: "smug" };
    }
    if (telemetry.lastOutcome === "draw") {
      return { text: pickDialogueLine("rematchAfterDraw"), mood: "deadpan" };
    }
    if (telemetry.lastOutcome === "ragequit") {
      return { text: pickDialogueLine("rematchAfterQuit"), mood: "smug" };
    }
    return { text: pickDialogueLine("rematchGeneral"), mood: "deadpan" };
  }

  function endMatch(outcome) {
    cancelActiveDrag();
    closePromotionPicker(false);
    game.over = true;
    game.outcome = outcome;
    clearStallTimer();
    clearPendingSpeech();
    if (game.botTimer) window.clearTimeout(game.botTimer);
    playSound(outcome);

    game.lastDiagnosis = diagnosePlaystyle(outcome);
    recordMatchDiagnosis(game.lastDiagnosis);
    telemetry.lastOutcome = outcome;

    if (outcome === "ragequit") {
      telemetry.rageQuits += 1;
      telemetry.winStreak = 0;
      telemetry.lossStreak += 1;
      telemetry.dignity = Math.min(100, telemetry.dignity + 8);
      setBaoSpeech(pickDialogueLine("bannerRageQuit"), "smug", {
        priority: SPEECH_PRIORITY.LIFECYCLE,
        source: "system"
      });
    } else {
      telemetry.gamesFinished += 1;
      if (outcome === "win") {
        telemetry.wins += 1;
        telemetry.winStreak += 1;
        telemetry.lossStreak = 0;
        telemetry.dignity = Math.max(4, telemetry.dignity - 18);
        setBaoSpeech(pickDialogueLine("bannerWin"), "flustered", {
          priority: SPEECH_PRIORITY.LIFECYCLE,
          source: "system"
        });
      } else if (outcome === "loss") {
        telemetry.winStreak = 0;
        telemetry.lossStreak += 1;
        telemetry.dignity = Math.min(100, telemetry.dignity + 15);
        setBaoSpeech(pickDialogueLine("bannerLoss"), "smug", {
          priority: SPEECH_PRIORITY.LIFECYCLE,
          source: "system"
        });
      } else {
        telemetry.winStreak = 0;
        telemetry.lossStreak = 0;
        setBaoSpeech(pickDialogueLine("bannerDraw"), "deadpan", {
          priority: SPEECH_PRIORITY.LIFECYCLE,
          source: "system"
        });
      }
    }

    renderTelemetry();
    saveTelemetry();
    openRoastModal(outcome);
  }

  function startNewGame() {
    cancelActiveDrag();
    closePromotionPicker(false);
    clearStallTimer();
    clearPendingSpeech();
    if (game.botTimer) window.clearTimeout(game.botTimer);
    game.board = initialBoard();
    game.turn = "w";
    game.castling = { wK: true, wQ: true, bK: true, bQ: true };
    game.epTarget = null;
    game.selected = null;
    game.legalFromSelected = [];
    game.lastMove = null;
    game.moveLog = [];
    game.over = false;
    game.outcome = null;
    game.lastDiagnosis = null;
    game.playerPawnsLost = 0;
    game.playerCaptures = 0;
    game.baoCaptures = 0;
    game.capturedByWhite = [];
    game.capturedByBlack = [];
    game.playerChecksGiven = 0;
    game.playerCastled = false;
    game.playerPromotions = 0;
    game.moveTimes = [];
    game.lastTurnTimestamp = Date.now();
    game.speech.quietCooldownTurns = 0;
    closeRoastModal();
    const opening = pickOpeningSpeech();
    setBaoSpeech(opening.text, opening.mood, {
      priority: SPEECH_PRIORITY.LIFECYCLE,
      source: "system"
    });
    renderMoveLog();
    renderBoard();
    armStallTimer();
  }

  /* 10. MODALS: POST-GAME ROAST + 1-TAP PULSE + CUSTOM FEEDBACK + CHANGELOG */
  function openRoastModal(mode) {
    const titleEl = document.getElementById("roast-modal-title");
    const diagEl = document.getElementById("roast-diagnosis");
    const quoteEl = document.getElementById("roast-quote");
    const baoSlot = document.getElementById("roast-bao-slot");
    const rematchBtn = document.getElementById("btn-play-rematch");

    if (mode === "mid-game") {
      titleEl.textContent = "Help Stitch Loop Upgrade Bao";
      diagEl.textContent = "Live Beta Tester · " + CONFIG.version;
      quoteEl.textContent = "\"Tell Stitch Loop what feels clunky, confusing, or missing right now.\"";
      baoSlot.replaceChildren(buildBaoSvg("deadpan"));
      rematchBtn.textContent = "Back to Board";
    } else if (mode === "win") {
      titleEl.textContent = "You Beat Bao " + CONFIG.version + "!";
      diagEl.textContent = game.lastDiagnosis || diagnosePlaystyle("win");
      quoteEl.textContent = "\"" + pickDialogueLine("excusesWin") + "\"";
      baoSlot.replaceChildren(buildBaoSvg("flustered"));
      rematchBtn.textContent = "Play Rematch";
    } else if (mode === "loss") {
      titleEl.textContent = "Bao " + CONFIG.version + " Beat You!";
      diagEl.textContent = game.lastDiagnosis || diagnosePlaystyle("loss");
      quoteEl.textContent = "\"" + pickDialogueLine("excusesLoss") + "\"";
      baoSlot.replaceChildren(buildBaoSvg("smug"));
      rematchBtn.textContent = "Play Rematch";
    } else if (mode === "draw") {
      titleEl.textContent = "Draw vs. Bao " + CONFIG.version;
      diagEl.textContent = game.lastDiagnosis || diagnosePlaystyle("draw");
      quoteEl.textContent = "\"" + pickDialogueLine("excusesDraw") + "\"";
      baoSlot.replaceChildren(buildBaoSvg("deadpan"));
      rematchBtn.textContent = "Play Rematch";
    } else {
      titleEl.textContent = "Rage-Quit Detected!";
      diagEl.textContent = game.lastDiagnosis || diagnosePlaystyle("ragequit");
      quoteEl.textContent = "\"" + pickDialogueLine("excusesQuit") + "\"";
      baoSlot.replaceChildren(buildBaoSvg("smug"));
      rematchBtn.textContent = "Play Rematch";
    }

    document.getElementById("feedback-note").value = "";
    document.getElementById("feedback-sent-bar").classList.add("is-hidden");
    document.getElementById("roast-modal-backdrop").classList.remove("is-hidden");
  }

  function closeRoastModal() {
    document.getElementById("roast-modal-backdrop").classList.add("is-hidden");
  }

  function openPromotionPicker(moves, triggerEl) {
    cancelActiveDrag();
    game.pendingPromotion = moves;
    game.promoReturnFocus = triggerEl || document.activeElement;
    clearStallTimer();

    const firstMove = moves[0];
    const targetSq = sqName(firstMove.tr, firstMove.tc);
    const subEl = document.getElementById("promo-modal-sub");
    subEl.textContent = firstMove.capture
      ? "Capture on " + targetSq + " — choose your promoted piece."
      : "Pawn reached " + targetSq + " — choose your promoted piece.";

    const container = document.getElementById("promo-options");
    container.replaceChildren();

    let firstBtn = null;
    PROMO_PIECES.forEach(function (code) {
      const matchingMove = moves.find(function (m) { return m.promo === code; });
      if (!matchingMove) return;

      const label = PROMO_LABELS[code];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "promo-option toy-btn";
      btn.setAttribute("data-promo", code);
      btn.setAttribute("aria-label", "Promote to " + label);

      const pieceWrap = document.createElement("span");
      pieceWrap.className = "promo-piece-wrap";
      pieceWrap.setAttribute("aria-hidden", "true");
      const svg = buildPieceSvg("w" + code);
      svg.setAttribute("aria-hidden", "true");
      pieceWrap.appendChild(svg);

      const labelSpan = document.createElement("span");
      labelSpan.className = "promo-label";
      labelSpan.textContent = label;

      btn.appendChild(pieceWrap);
      btn.appendChild(labelSpan);
      btn.addEventListener("click", function () {
        commitPromotion(code);
      });

      if (!firstBtn) firstBtn = btn;
      container.appendChild(btn);
    });

    document.getElementById("promo-modal-backdrop").classList.remove("is-hidden");
    if (firstBtn) firstBtn.focus();
  }

  function closePromotionPicker(shouldRearmStall) {
    const wasOpen = Boolean(game.pendingPromotion);
    const returnFocus = game.promoReturnFocus;
    game.pendingPromotion = null;
    game.promoReturnFocus = null;
    const backdrop = document.getElementById("promo-modal-backdrop");
    if (backdrop) backdrop.classList.add("is-hidden");

    if (wasOpen && shouldRearmStall) {
      armStallTimer();
      if (returnFocus && typeof returnFocus.focus === "function" && document.contains(returnFocus)) {
        returnFocus.focus();
      }
    }
  }

  function commitPromotion(promoCode) {
    if (!game.pendingPromotion) return;
    const chosen = game.pendingPromotion.find(function (m) { return m.promo === promoCode; });
    closePromotionPicker(false);
    if (chosen) {
      executeMove(chosen, "w");
    }
  }

  function renderInfoModal(defaultTab) {
    const chList = document.getElementById("changelog-list");
    chList.replaceChildren();
    CHANGELOG.forEach(function (c) {
      const card = document.createElement("div");
      card.className = "entry-card";
      const head = document.createElement("div");
      head.className = "entry-head";
      const tag = document.createElement("span");
      tag.className = "entry-tag";
      tag.textContent = c.version + " · " + c.signal;
      const meta = document.createElement("span");
      meta.className = "entry-meta";
      meta.textContent = c.date;
      const body = document.createElement("p");
      body.className = "entry-body";
      body.textContent = c.summary;
      head.appendChild(tag);
      head.appendChild(meta);
      card.appendChild(head);
      card.appendChild(body);
      chList.appendChild(card);
    });

    const qList = document.getElementById("feedback-queue-list");
    qList.replaceChildren();
    if (!telemetry.feedbackQueue.length) {
      const empty = document.createElement("p");
      empty.className = "move-log-empty";
      empty.textContent = "No player feedback logged yet. Finish a game or click '+ Add Feedback' to record signals for Stitch Loop.";
      qList.appendChild(empty);
    } else {
      telemetry.feedbackQueue.forEach(function (f) {
        const card = document.createElement("div");
        card.className = "entry-card";
        const head = document.createElement("div");
        head.className = "entry-head";
        const tag = document.createElement("span");
        tag.className = "entry-tag";
        tag.textContent = (PULSE_LABELS[f.pulse] || PULSE_LABELS.fun).label;
        const meta = document.createElement("span");
        meta.className = "entry-meta";
        meta.textContent = f.outcome + " · " + f.moves + " moves";
        const body = document.createElement("p");
        body.className = "entry-body";
        body.textContent = f.note || "(1-tap product pulse logged with automatic telemetry)";
        head.appendChild(tag);
        head.appendChild(meta);
        card.appendChild(head);
        card.appendChild(body);
        qList.appendChild(card);
      });
    }

    const chLink = document.getElementById("gh-changelog-link");
    const issLink = document.getElementById("gh-issues-link");
    if (isValidRepo(CONFIG.githubRepo)) {
      chLink.setAttribute("href", "https://github.com/" + CONFIG.githubRepo + "/blob/main/CHANGELOG.md");
      chLink.classList.remove("is-hidden");
      issLink.setAttribute("href", "https://github.com/" + CONFIG.githubRepo + "/issues?q=is%3Aissue+label%3Aloop-feedback");
      issLink.classList.remove("is-hidden");
    } else {
      chLink.classList.add("is-hidden");
      issLink.classList.add("is-hidden");
    }

    switchInfoTab(defaultTab || "changelog");
    document.getElementById("info-modal-backdrop").classList.remove("is-hidden");
  }

  function switchInfoTab(tab) {
    const tC = document.getElementById("tab-changelog");
    const tQ = document.getElementById("tab-loop-queue");
    const pC = document.getElementById("panel-changelog");
    const pQ = document.getElementById("panel-loop-queue");
    const showLog = tab === "changelog";
    tC.classList.toggle("is-active", showLog);
    tQ.classList.toggle("is-active", !showLog);
    tC.setAttribute("aria-selected", showLog ? "true" : "false");
    tQ.setAttribute("aria-selected", !showLog ? "true" : "false");
    pC.classList.toggle("is-hidden", !showLog);
    pQ.classList.toggle("is-hidden", showLog);
  }

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const note = sanitizeNote(document.getElementById("feedback-note").value);
    const entry = {
      id: "fb_" + Math.random().toString(36).slice(2, 7),
      pulse: PULSE_LABELS[game.selectedPulse] ? game.selectedPulse : "fun",
      note: note,
      outcome: game.outcome || "mid-game",
      moves: game.moveLog.length,
      rageQuits: telemetry.rageQuits,
      avgThinkSec: computeAvgThinkSec(),
      viewport: window.innerWidth + "x" + window.innerHeight,
      timestampIso: new Date().toISOString()
    };
    telemetry.feedbackQueue.unshift(entry);
    if (telemetry.feedbackQueue.length > CONFIG.maxStoredFeedback) telemetry.feedbackQueue.pop();
    saveTelemetry();
    renderTelemetry();

    const sentBar = document.getElementById("feedback-sent-bar");
    const sentMsg = document.getElementById("feedback-sent-msg");
    const ghLink = document.getElementById("feedback-gh-link");
    const issueUrl = buildGitHubIssueUrl(entry);

    if (issueUrl) {
      sentMsg.textContent = "Logged for Stitch Loop! Click to post directly to GitHub:";
      ghLink.setAttribute("href", issueUrl);
      ghLink.classList.remove("is-hidden");
    } else {
      sentMsg.textContent = "Logged in Loop Feedback Queue! (Set CONFIG.githubRepo in app.js for 1-click GitHub Issues.)";
      ghLink.classList.add("is-hidden");
    }
    sentBar.classList.remove("is-hidden");
    document.getElementById("feedback-note").value = "";
    showToast("💌 Feedback + telemetry logged for Stitch Loop!");
  }

  function copyShareCard() {
    const title = document.getElementById("roast-modal-title").textContent;
    const diag = document.getElementById("roast-diagnosis").textContent;
    const quote = document.getElementById("roast-quote").textContent;
    const text = [
      "🥟 Bao Chess " + CONFIG.version + " (Evolved by Stitch Loop)",
      title + " · " + game.moveLog.length + " moves",
      "Diagnosis: " + diag,
      "Bao says: " + quote,
      "Bao dignity: " + telemetry.dignity + "%"
    ].join("\n");

    const label = document.getElementById("copy-share-label");
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () {
          label.textContent = "Copied Share Card!";
          window.setTimeout(function () { label.textContent = "Copy Share Card"; }, 1800);
        },
        function () { showToast("Could not access clipboard in this view."); }
      );
    } else {
      showToast("Clipboard unavailable in this browser.");
    }
  }

  /* 11. EVENT WIRING & POINTER DRAG-AND-DROP */
  const DRAG_THRESHOLD_PX = 6;

  function updateDragGhostPosition(ghostEl, clientX, clientY, size) {
    if (!ghostEl) return;
    const x = Math.round(clientX - size / 2);
    const y = Math.round(clientY - size / 2);
    ghostEl.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
  }

  function clearDropTargetHighlight() {
    if (!dragState || !dragState.hoverSq) return;
    const prev = boardCells[dragState.hoverSq.r] && boardCells[dragState.hoverSq.r][dragState.hoverSq.c];
    if (prev) prev.btn.classList.remove("sq-drop-target");
    dragState.hoverSq = null;
  }

  function getSquareFromPoint(clientX, clientY) {
    const hit = document.elementFromPoint(clientX, clientY);
    if (!hit || typeof hit.closest !== "function") return null;
    const sq = hit.closest(".sq");
    if (!sq) return null;
    const r = Number(sq.getAttribute("data-r"));
    const c = Number(sq.getAttribute("data-c"));
    if (!Number.isInteger(r) || !Number.isInteger(c)) return null;
    return { r: r, c: c, el: sq };
  }

  function updateDropTarget(clientX, clientY) {
    if (!dragState || !dragState.active) return;
    const target = getSquareFromPoint(clientX, clientY);
    const isLegal = target && game.legalFromSelected.some(function (m) {
      return m.tr === target.r && m.tc === target.c;
    });
    if (!isLegal) {
      clearDropTargetHighlight();
      return;
    }
    if (dragState.hoverSq && dragState.hoverSq.r === target.r && dragState.hoverSq.c === target.c) {
      return;
    }
    clearDropTargetHighlight();
    dragState.hoverSq = { r: target.r, c: target.c };
    const cell = boardCells[target.r] && boardCells[target.r][target.c];
    if (cell) cell.btn.classList.add("sq-drop-target");
  }

  function cancelActiveDrag() {
    if (!dragState) return;
    const prev = dragState;
    clearDropTargetHighlight();
    if (prev.ghostEl) {
      prev.ghostEl.remove();
    }
    const srcCell = boardCells[prev.fr] && boardCells[prev.fr][prev.fc];
    if (srcCell) srcCell.btn.classList.remove("sq-dragging");
    const boardEl = document.getElementById("chessboard");
    if (boardEl && typeof boardEl.releasePointerCapture === "function") {
      try {
        if (boardEl.hasPointerCapture && boardEl.hasPointerCapture(prev.pointerId)) {
          boardEl.releasePointerCapture(prev.pointerId);
        }
      } catch (_e) {}
    }
    dragState = null;
  }

  function handleBoardPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (game.over || game.turn !== "w" || game.pendingPromotion) return;
    const sq = e.target.closest(".sq");
    if (!sq) return;
    const r = Number(sq.getAttribute("data-r"));
    const c = Number(sq.getAttribute("data-c"));
    const piece = game.board[r] && game.board[r][c];
    if (!piece || piece[0] !== "w") return;

    cancelActiveDrag();
    dragState = {
      pointerId: e.pointerId,
      fr: r,
      fc: c,
      piece: piece,
      startX: e.clientX,
      startY: e.clientY,
      active: false,
      ghostEl: null,
      ghostSize: 56,
      hoverSq: null,
      sourceSqEl: sq
    };
  }

  function handleBoardPointerMove(e) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    if (game.over || game.turn !== "w" || game.pendingPromotion) {
      cancelActiveDrag();
      return;
    }

    if (!dragState.active) {
      const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
      if (dist < DRAG_THRESHOLD_PX) return;

      dragState.active = true;
      const allWhite = generateLegalMoves(game.board, "w", game.castling, game.epTarget);
      game.selected = { r: dragState.fr, c: dragState.fc };
      game.legalFromSelected = allWhite.filter(function (m) {
        return m.fr === dragState.fr && m.fc === dragState.fc;
      });
      renderBoard();

      const boardEl = document.getElementById("chessboard");
      if (boardEl && typeof boardEl.setPointerCapture === "function") {
        try {
          boardEl.setPointerCapture(e.pointerId);
        } catch (_e) {}
      }

      const rect = dragState.sourceSqEl.getBoundingClientRect();
      const size = Math.max(32, Math.round(rect.width || 56));
      dragState.ghostSize = size;

      const ghost = document.createElement("div");
      ghost.className = "drag-ghost";
      ghost.setAttribute("aria-hidden", "true");
      ghost.style.width = size + "px";
      ghost.style.height = size + "px";
      const svg = buildPieceSvg(dragState.piece);
      svg.setAttribute("aria-hidden", "true");
      ghost.appendChild(svg);
      document.body.appendChild(ghost);
      dragState.ghostEl = ghost;
    }

    updateDragGhostPosition(dragState.ghostEl, e.clientX, e.clientY, dragState.ghostSize);
    updateDropTarget(e.clientX, e.clientY);
  }

  function handleBoardPointerUp(e) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    if (!dragState.active) {
      dragState = null;
      return;
    }

    suppressClickUntil = Date.now() + 250;
    const target = getSquareFromPoint(e.clientX, e.clientY);
    cancelActiveDrag();

    if (target && !game.over && game.turn === "w" && !game.pendingPromotion) {
      const matching = game.legalFromSelected.filter(function (m) {
        return m.tr === target.r && m.tc === target.c;
      });
      if (matching.length > 0) {
        if (matching.some(function (m) { return Boolean(m.promo); })) {
          openPromotionPicker(matching, target.el);
        } else {
          executeMove(matching[0], "w");
        }
        return;
      }
    }

    renderBoard();
  }

  function handleBoardPointerCancel(e) {
    if (!dragState) return;
    if (e && typeof e.pointerId === "number" && e.pointerId !== dragState.pointerId) return;
    cancelActiveDrag();
    renderBoard();
  }

  function handleSquareClick(e) {
    if (Date.now() < suppressClickUntil) {
      suppressClickUntil = 0;
      return;
    }
    const sq = e.target.closest(".sq");
    if (!sq || game.over || game.turn !== "w" || game.pendingPromotion) return;
    const r = Number(sq.getAttribute("data-r"));
    const c = Number(sq.getAttribute("data-c"));

    // If clicking a legal target square, open promotion picker or execute move!
    const matching = game.legalFromSelected.filter(function (m) { return m.tr === r && m.tc === c; });
    if (matching.length > 0) {
      if (matching.some(function (m) { return Boolean(m.promo); })) {
        openPromotionPicker(matching, sq);
      } else {
        executeMove(matching[0], "w");
      }
      return;
    }

    // Otherwise select own piece
    const piece = game.board[r][c];
    if (piece && piece[0] === "w") {
      const allWhite = generateLegalMoves(game.board, "w", game.castling, game.epTarget);
      game.selected = { r: r, c: c };
      game.legalFromSelected = allWhite.filter(function (m) { return m.fr === r && m.fc === c; });
      renderBoard();
    } else {
      game.selected = null;
      game.legalFromSelected = [];
      renderBoard();
    }
  }

  function wireEvents() {
    const boardEl = document.getElementById("chessboard");
    boardEl.addEventListener("click", handleSquareClick);
    boardEl.addEventListener("pointerdown", handleBoardPointerDown);
    boardEl.addEventListener("pointermove", handleBoardPointerMove);
    boardEl.addEventListener("pointerup", handleBoardPointerUp);
    boardEl.addEventListener("pointercancel", handleBoardPointerCancel);
    boardEl.addEventListener("animationend", function (e) {
      const sq = e.target && typeof e.target.closest === "function" ? e.target.closest(".sq") : null;
      if (sq) {
        sq.classList.remove("sq-anim-land", "sq-anim-capture", "sq-anim-check");
      }
    });
    window.addEventListener("pointermove", function (e) {
      if (dragState && !boardEl.contains(e.target)) handleBoardPointerMove(e);
    });
    window.addEventListener("pointerup", function (e) {
      if (dragState && !boardEl.contains(e.target)) handleBoardPointerUp(e);
    });
    window.addEventListener("pointercancel", function (e) {
      if (dragState) handleBoardPointerCancel(e);
    });

    const soundBtn = document.getElementById("btn-sound-toggle");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        telemetry.soundMuted = !telemetry.soundMuted;
        renderSoundToggle();
        saveTelemetry();
        if (!telemetry.soundMuted) {
          playSound("move");
        }
      });
    }

    document.getElementById("btn-new-game").addEventListener("click", startNewGame);
    document.getElementById("btn-rage-quit").addEventListener("click", function () {
      if (game.moveLog.length === 0) {
        setBaoSpeech("You haven't even moved yet and you're already resetting?", "smug");
        showToast("Make at least 1 move to unlock a certified Rage-Quit.");
        return;
      }
      endMatch("ragequit");
    });

    document.getElementById("btn-changelog").addEventListener("click", function () { renderInfoModal("changelog"); });
    document.getElementById("btn-feedback-nav").addEventListener("click", function () { renderInfoModal("queue"); });
    document.getElementById("btn-open-feedback-side").addEventListener("click", function () { openRoastModal("mid-game"); });

    document.getElementById("btn-close-roast").addEventListener("click", closeRoastModal);
    document.getElementById("btn-play-rematch").addEventListener("click", function () {
      if (game.over) startNewGame();
      else closeRoastModal();
    });
    document.getElementById("btn-copy-share").addEventListener("click", copyShareCard);
    document.getElementById("feedback-form").addEventListener("submit", handleFeedbackSubmit);

    const pulseBtns = document.querySelectorAll(".pulse-pill");
    pulseBtns.forEach(function (pill) {
      pill.addEventListener("click", function () {
        const val = pill.getAttribute("data-pulse");
        if (!PULSE_LABELS[val]) return;
        game.selectedPulse = val;
        pulseBtns.forEach(function (p) {
          const active = p === pill;
          p.classList.toggle("is-selected", active);
          p.classList.toggle("toy-pill", active);
          p.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });

    document.getElementById("btn-close-info").addEventListener("click", function () {
      document.getElementById("info-modal-backdrop").classList.add("is-hidden");
    });

    document.getElementById("btn-cancel-promo").addEventListener("click", function () {
      closePromotionPicker(true);
    });
    document.getElementById("btn-close-promo").addEventListener("click", function () {
      closePromotionPicker(true);
    });
    document.getElementById("promo-modal-backdrop").addEventListener("click", function (e) {
      if (e.target === e.currentTarget) {
        closePromotionPicker(true);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && game.pendingPromotion) {
        e.preventDefault();
        closePromotionPicker(true);
      }
    });
    document.getElementById("tab-changelog").addEventListener("click", function () { switchInfoTab("changelog"); });
    document.getElementById("tab-loop-queue").addEventListener("click", function () { switchInfoTab("queue"); });
    document.getElementById("btn-quick-feedback").addEventListener("click", function () {
      document.getElementById("info-modal-backdrop").classList.add("is-hidden");
      openRoastModal("mid-game");
    });
    document.getElementById("btn-copy-loop-report").addEventListener("click", function () {
      const md = buildLoopBatchMarkdown();
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(md).then(
          function () { showToast("📋 Copied Feedback + Telemetry report for Stitch Loop!"); },
          function () { showToast("Could not access clipboard."); }
        );
      } else {
        showToast("Clipboard unavailable in this browser.");
      }
    });
  }

  /* 12. BOOT */
  loadTelemetry();
  initBoardDom();
  renderSoundToggle();
  wireEvents();
  const initialOpening = pickOpeningSpeech();
  setBaoSpeech(initialOpening.text, initialOpening.mood, {
    priority: SPEECH_PRIORITY.LIFECYCLE,
    source: "system"
  });
  renderMoveLog();
  renderBoard();
  renderTelemetry();
  armStallTimer();
})();
