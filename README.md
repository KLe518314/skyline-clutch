# Skyline Clutch

**Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3 (Event Mini Game)**

A 90-second booth game that plays like a coach thinks: draft, peek, call it.
Fans waiting at a Cloud9 booth play one full run in 90 seconds — mouse only,
no tutorial, no login, no network needed.

## Play

**Live demo:** https://kle518314.github.io/skyline-clutch/ *(after first deploy)*

1. **Draft Dash (0–30s)** — The enemy comp is shown. Pick the counter from
   3 original role cards. Correct pick: +100, streaks pay double.
2. **Operator Peek (30–60s)** — Targets pop up on five lanes. Click the
   Sharpshooter only — never teammates or drones. Under 250ms pays +50 bonus.
3. **Clutch Call (60–90s)** — Read the heatmap and the intel line, then make
   the call: Clear / Rotate / Hold. Right call: +150.

Results show your rank (Bronze / Silver / Gold / **Cloud9 Clutch**), a
breakdown, and a 3-letter arcade tag on **today's local Top 10 leaderboard**.
The game auto-resets 15 seconds after a run, so the next fan can step up.
`?board=1` opens the leaderboard on a second screen; `?booth=1` is the
attract loop. Sound is WebAudio bleeps with a mute button — no copyrighted
music. All art is original CSS/SVG-style glyphs; no Riot artwork, names or
assets are used.

## Run it locally

```bash
# any static server works — no build step, no dependencies
python3 -m http.server 8000
# open http://localhost:8000/
```

## Tech & JetBrains tools

- **Stack** — zero-dependency static site (vanilla HTML/CSS/JS, no build
  step, no node_modules). One click on the GitHub Pages link and it plays.
- **v0.1 (2026-12-02)** — built by an AI agent (Muse) from the approved
  scheme, verified by a scripted 90-second headless playthrough.
- **JetBrains tools (polish phase, Dec 9–28)** — once the trial codes
  arrive (registration Dec 2; codes by email within 5 business days):
  **WebStorm** becomes the IDE for all polish work, **Junie** (Junie Lite,
  free until 2026-12-31) takes the stress-test harness and leaderboard
  edge cases, **JetBrains Air** runs the polish streams per phase. Each
  change is reviewed in the IDE diff view and verified by a headless run
  before commit. `.idea/` / `.junie/` / `.air/` will be committed then as
  evidence. See `AI_SHOWCASE.md` for the workflow story (bonus entry) —
  currently a draft, to be rewritten with the real JetBrains usage.

## Data — GRID, aggregates only

Coach intel (counter picks, trap densities, peek angles) is informed by
**aggregate results** from the official GRID starter data
(`cloud9esports/stl-hackathon-2026-grid-starter`: VALORANT + League of
Legends, 2025–2026 seasons, VCT Americas / Game Changers / LCK / LEC /
LTA / LCS). Each intel line cites its sample size (e.g. `n=87 rounds`).

**License red line:** the GRID data is proprietary, licensed only for
building this hackathon project during the hackathon — no redistribution,
no commercial use. The raw data repo lives **outside** this repository and
is never committed here: no `.zst`, `.jsonl`, Parquet, SQLite or `meta/`
copies. Only aggregate results (percentages + sample sizes) are baked into
`js/insights.js`. Verified before every push with:

```bash
git ls-files | grep -Ei '\.(zst|jsonl|parquet|sqlite|duckdb)$|stl-hackathon-2026-grid-starter'
# must print nothing
```

Data status: `MEASURED 2026-12-02` — every number in `js/insights.js` is a
real aggregate from the GRID starter meta CSVs (VAL n=20,811 agent-games;
LoL n=17,390 champion-games; C9 VAL 45 games, C9 GC 21 games, C9 Kia 142
games). No placeholder values remain. Method: role pick shares from
`meta/characters.csv`, team tendencies from `meta/rosters.csv`.

## Booth-ready checklist

- [x] One run < 3 minutes (90s + 5s results)
- [x] Mouse-only, zero tutorial, big text, high contrast
- [x] Clean reset between players + 15s idle auto-reset
- [x] Local offline leaderboard (localStorage, Top 10 today, CSV export)
- [x] Responsive during sustained use (state rebuilt every run, no listener leaks)
- [x] Works with no network after load

## License

MIT — see `LICENSE`.
