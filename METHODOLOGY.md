# Skyline Clutch — Methodology

## The problem (Category 3: Event Mini Game)

At a Cloud9 booth, a fan has ~90 seconds between queue steps. A game that
needs a tutorial, a login, or network access fails on the spot. Last year's
winning minigame (Junie's Arcade) proved fans will replay a fast arcade loop
for a leaderboard — but its three games were generic (jump / click / memory),
with no connection to the esports skills Cloud9 coaches actually train.

Skyline Clutch keeps the 90-second arcade loop and makes every second a
coaching skill: **draft** (pick the counter), **peek** (click only the real
threat, fast), **call** (read a tendency, make the decision).

## Design decisions

1. **One run, three phases, 90 seconds total.** Draft Dash (30s) → Operator
   Peek (30s) → Clutch Call (30s) → results (5s) → auto-reset (15s idle).
   A single run fits the booth queue; three phases in one run make it a
   complete product, not a minigame compilation.
2. **Mouse-only, zero tutorial.** Each phase has one line of instruction and
   oversized targets. No keyboard, no login, no account.
3. **Web, zero dependencies, no build step.** Judges open the GitHub Pages
   link and play in one click; a booth kiosk runs it from any browser; it
   keeps working with no network after load. A Unity/Rider build would have
   added download friction and install risk for the same game.
4. **Offline leaderboard.** Top 10 of the day in localStorage, `?board=1`
   for a second screen, CSV export. No server, no personal data, no Wi-Fi
   dependency — the rules call this out as a "massive plus".
5. **Original everything.** Six original roles (Sharpshooter / Warden /
   Scout / Controller / Breacher / Duelist), CSS glyphs, WebAudio bleeps.
   No Riot names, artwork, or assets; no copyrighted music.

## Data — GRID aggregates only (measured 2026-12-02)

Coach intel comes from the official GRID starter data
(`cloud9esports/stl-hackathon-2026-grid-starter`, 2025–2026 seasons).
Method:

- Role pick shares: `meta/characters.csv` (VALORANT 20,811 agent-games
  across 29 agents; LoL 17,390 champion-games across 155 champions).
- Team tendencies: `meta/rosters.csv` (C9 VAL 19 series / 45 games;
  C9 GC 9 series / 21 games; C9 Kia 53 series / 142 games).
- Role mapping is standard VALORANT roles (KAY/O = Initiator).

Measured facts used in-game (each intel line cites its sample):

- Omen is the most-picked VALORANT agent: 2,642 games (12.7%).
- Sentinel is the rarest role: 18.3% of 20,811 agent-games.
- Controller 27.4% / Initiator 28.7% / Duelist 25.6% / Sentinel 18.3%.
- C9 plays Omen in 30 of 45 games (67%); Viper 23, Jett/Sova/Vyse 16.
- C9 GC plays Neon in 20 of 21 games (95%); Omen and Fade 19 each.
- LoL top picks: Xin Zhao 501, Rumble 479, Ezreal 423 games.

**What we deliberately did NOT do:** use the live GRID API (needs a key,
network, and error handling a booth cannot afford), or claim positional
tendencies (e.g. trap locations by site) — the GRID license and the
supplement README both state landing locations are not provided, so any
such number would be invented. The game's intel is pick-rate and tendency
data only, which is what the sample actually supports.

**License compliance:** GRID data is proprietary, licensed only for
building this hackathon project during the hackathon — no redistribution.
The raw data repo lives outside this repository and is never committed
(no `.zst`, `.jsonl`, Parquet, SQLite, or `meta/` copies; `.gitignore`
enforces it). Only aggregate results (percentages + sample sizes) are
baked into `js/insights.js`. Verified before every push:
`git ls-files | grep -Ei '\.(zst|jsonl|parquet|sqlite|duckdb)$|stl-hackathon-2026-grid-starter'`
must print nothing.

## Scoring

- Draft: +100 per correct counter-pick, streaks pay double (max x2).
- Peek: +50 per Sharpshooter hit, +50 if reaction < 250ms, combo bonus up
  to +50; wrong target −50.
- Clutch: +150 per correct call.
- Ranks: Bronze <600, Silver 600–999, Gold 1000–1499, Cloud9 Clutch ≥1500.

## Verification

- Full 90-second run driven in headless Chromium (Playwright): start →
  draft pick → peek click → clutch call → results → leaderboard save.
  0 JS errors. Attract, draft, clutch, and results screens screenshot-checked.
- Deployed at https://kle518314.github.io/skyline-clutch/ (HTTP 200).
