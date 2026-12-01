/* Skyline Clutch — coach intel (aggregate results only).
 *
 * DATA STATUS: MEASURED 2026-12-02 from the official GRID starter data
 * (cloud9esports/stl-hackathon-2026-grid-starter, meta CSVs only).
 * Sample: VALORANT 20,811 agent-games (29 agents, 2025-2026 seasons:
 * VCT Americas, Masters, Game Changers); LoL 17,390 champion-games
 * (155 champions: LCK, LEC, LTA North/South, LCS).
 * Cloud9 splits: C9 VAL 19 series / 45 games; C9 GC 9 series / 21 games;
 * C9 Kia 53 series / 142 games. Role mapping is standard VALORANT roles
 * (KAY/O counted as Initiator). Every intel line cites its sample size.
 *
 * LICENSE: the GRID data is proprietary — licensed only for building this
 * hackathon project during the hackathon, no redistribution, no commercial
 * use. Raw data lives OUTSIDE this repo (../grid-data, never committed);
 * only these aggregate results (percentages + sample sizes) are baked in.
 * Verified before every push:
 *   git ls-files | grep -Ei '\.(zst|jsonl|parquet|sqlite|duckdb)$|stl-hackathon-2026-grid-starter'
 * must print nothing.
 */
window.SKYLINE_DATA_STATUS = "MEASURED 2026-12-02 — GRID meta-CSV aggregates (VAL n=20,811 agent-games; LoL n=17,390 champion-games)";

/* Six ORIGINAL roles. No Riot agent/champion names, no Riot artwork. */
window.SKYLINE_ROLES = {
  sharpshooter: { name: "Sharpshooter", glyph: "◎", desc: "Long angles. One shot, one pick.", counters: ["duelist"] },
  warden:      { name: "Warden",      glyph: "◆", desc: "Traps and tripwires. Owns a site.", counters: ["duelist", "breacher"] },
  scout:       { name: "Scout",       glyph: "▲", desc: "Recon darts. Sees the trap first.", counters: ["warden"] },
  controller:  { name: "Controller",  glyph: "●", desc: "Smokes. Cuts the long angle.", counters: ["sharpshooter"] },
  breacher:    { name: "Breacher",    glyph: "✚", desc: "Flashes and stalls. Breaks the hold.", counters: ["controller", "warden"] },
  duelist:     { name: "Duelist",     glyph: "■", desc: "Fast entry. First through the door.", counters: ["controller"] },
};

/* Draft Dash: enemy comp (2 roles) + which pick counters it.
 * Each note = counter logic + one measured GRID fact. */
window.SKYLINE_DRAFT_ROUNDS = [
  { enemy: ["warden", "sharpshooter"], answer: "scout",
    note: "Scout recon clears Warden traps before the entry. GRID: Cypher is the 5th most-picked agent (1,262 games) — traps are everywhere, and Sova is #2 overall (1,856)." },
  { enemy: ["sharpshooter", "controller"], answer: "breacher",
    note: "Breacher flash breaks the smoked long angle instead of peeking into it. GRID: Omen is the most-picked agent in the sample (2,642 games, 12.7%) — someone is always smoking your angle." },
  { enemy: ["duelist", "breacher"], answer: "warden",
    note: "Warden trips punish fast entries. GRID: Sentinel is the rarest role — 18.3% of 20,811 agent-games — so a trapped site is a deliberate choice. Respect it." },
  { enemy: ["controller", "warden"], answer: "scout",
    note: "Scout finds the trap line through the smoke; don't dry-peek a trapped site. GRID: C9 plays Omen in 30 of 45 games (67%) — expect the smoke." },
  { enemy: ["sharpshooter", "duelist"], answer: "controller",
    note: "Controller smoke cuts the Sharpshooter's angle — make them fight close. GRID: Neon is C9 GC's most-played agent (20 of 21 games) — fast entries are C9's identity." },
  { enemy: ["breacher", "sharpshooter"], answer: "controller",
    note: "Smoke the angle, flash the retake — don't take the long duel. GRID: Controller is the 2nd most-picked role (27.4% of agent-games) — smokes decide more rounds than duels." },
];

/* Clutch Call: intel line + tendency bars + correct call.
 * Zones are [name, value (0-100), label] — all values measured, see header. */
window.SKYLINE_CLUTCH_SCENARIOS = [
  { intel: "Sentinel is the rarest role in the GRID sample — <b>18.3% of 20,811 agent-games</b>. This site has shown no trap utility all half.",
    zones: [["Controller", 27, "role pick share"], ["Initiator", 29, "role pick share"], ["Sentinel", 18, "role pick share"]],
    answer: "clear", answerNote: "Clear — traps are rare by the numbers, and this site has shown none. Don't give up a free site to a fear." },
  { intel: "C9 plays Omen in <b>30 of 45 games (67%)</b>. The enemy just banned Omen — their smoke cover is gone.",
    zones: [["Omen", 67, "C9 pick rate, 45 games"], ["Viper", 51, "C9 pick rate, 45 games"], ["Jett", 36, "C9 pick rate, 45 games"]],
    answer: "rotate", answerNote: "Rotate — without Omen, their cover collapses. Hit where the smokes aren't." },
  { intel: "C9 GC plays Neon in <b>20 of 21 games (95%)</b> — the fastest entry in the pool. Your team is up 4v3.",
    zones: [["Neon", 95, "C9 GC pick rate, 21 games"], ["Omen", 90, "C9 GC pick rate, 21 games"], ["Fade", 90, "C9 GC pick rate, 21 games"]],
    answer: "hold", answerNote: "Hold — with 4v3, don't peek the fastest entry in the sample. Let them come to you." },
];
