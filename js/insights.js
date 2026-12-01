/* Skyline Clutch — coach intel (aggregate results only).
 *
 * DATA STATUS: PROVISIONAL (2026-12-02 skeleton).
 * The numbers below are structurally-correct placeholders so the game is
 * playable end-to-end tonight. They MUST be replaced by measured aggregates
 * from the official GRID starter data (cloud9esports/stl-hackathon-2026-grid-starter)
 * before the 2026-12-07 design freeze — pick rates from meta/characters.csv
 * + meta/rosters.csv, utility tendencies from val-ability-supplements.
 * The GRID license forbids committing raw data, extracts or meta/ copies to
 * this repo; only aggregate results (percentages + sample sizes) may be
 * committed. Never paste raw GRID rows here.
 */
window.SKYLINE_DATA_STATUS = "PROVISIONAL — replace with measured GRID aggregates before 2026-12-07 freeze";

/* Six ORIGINAL roles. No Riot agent/champion names, no Riot artwork. */
window.SKYLINE_ROLES = {
  sharpshooter: { name: "Sharpshooter", glyph: "◎", desc: "Long angles. One shot, one pick.", counters: ["duelist"] },
  warden:      { name: "Warden",      glyph: "◆", desc: "Traps and tripwires. Owns a site.", counters: ["duelist", "breacher"] },
  scout:       { name: "Scout",       glyph: "▲", desc: "Recon darts. Sees the trap first.", counters: ["warden"] },
  controller:  { name: "Controller",  glyph: "●", desc: "Smokes. Cuts the long angle.", counters: ["sharpshooter"] },
  breacher:    { name: "Breacher",    glyph: "✚", desc: "Flashes and stalls. Breaks the hold.", counters: ["controller", "warden"] },
  duelist:     { name: "Duelist",     glyph: "■", desc: "Fast entry. First through the door.", counters: ["controller"] },
};

/* Draft Dash: enemy comp (2 roles) + which pick counters it. */
window.SKYLINE_DRAFT_ROUNDS = [
  { enemy: ["warden", "sharpshooter"], answer: "scout",      note: "Scout recon clears Warden traps before the entry — trap-site win rate drops when scouted first." },
  { enemy: ["sharpshooter", "controller"], answer: "breacher", note: "Breacher flash breaks the smoked long angle instead of peeking into it." },
  { enemy: ["duelist", "breacher"], answer: "warden",        note: "Warden trips punish fast entries — entry success falls when the site is trapped." },
  { enemy: ["controller", "warden"], answer: "scout",         note: "Scout finds the trap line through the smoke; don't dry-peek a trapped site." },
  { enemy: ["sharpshooter", "duelist"], answer: "controller", note: "Controller smoke cuts the Sharpshooter's angle — make them fight close." },
  { enemy: ["breacher", "sharpshooter"], answer: "controller", note: "Smoke the angle, flash the retake — don't take the long duel." },
];

/* Clutch Call: intel line + zone densities + correct call. */
window.SKYLINE_CLUTCH_SCENARIOS = [
  { intel: "Enemy Warden traps cluster on <b>B site (60% of rounds, n=87)</b>. Your team is grouped mid with 35s left.",
    zones: [["A site", 25], ["B site", 60], ["Mid", 40]],
    answer: "rotate", answerNote: "Rotate to A — B is the trapped site. Clearing B into trips burns the clock." },
  { intel: "Enemy Sharpshooter holds <b>Long A aggressively in 0–20s (80% of rounds, n=64)</b>, then falls back. It's 25s in.",
    zones: [["Long A", 80], ["Long B", 30], ["Mid", 45]],
    answer: "clear", answerNote: "Clear now — the aggressive angle is gone by 25s. The lane is free." },
  { intel: "Enemy Controller smokes <b>Mid every round (70%, n=92)</b> and their Duelist lurks Short B. Your team has the numbers advantage, 4v3.",
    zones: [["Mid", 70], ["Short B", 55], ["A site", 20]],
    answer: "hold", answerNote: "Hold and wait — with 4v3, don't walk into the smoked mid. Let them come to you." },
];
