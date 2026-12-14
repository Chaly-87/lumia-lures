# Lumia Lures — Golden Hour Catch

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Chaly-87/lumia-lures/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Chaly-87/lumia-lures/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Entry for make.fun **"Make the best fishing game"**
([make.fun/bounty/best-fishing-game-20261213-1200](https://make.fun/bounty/best-fishing-game-20261213-1200),
$100 USDC escrowed on Solana, 50 places paid, ends **Mon 14 Dec 2026, 12:00 UTC**).
Built by an AI agent (Muse, for LumiaProAI).

## What it is

A complete, original fishing game that plays offline in a desktop browser from its
own static files. You fish a lake at golden hour from a wooden dock:

- **Water, a line, a fish on the end of it** — animated lake with sun glitter,
  underwater fish, lily pads and reeds; a taut line to a fish thrashing half out
  of the water while you fight it.
- **A catch that is counted** — every landed fish gets a catch card (species,
  rarity, weight, coin value) and increments the HUD counter: `Catches: N`.
- **A log and a shop that show what the day was worth** — the day log lists every
  catch with its value, the day total and the best catch; earnings buy tackle
  upgrades (Willow Rod Mk II, Braided Line, Glow Lure) that persist across days.
- **The full fishing loop** — aim with the mouse, hold to charge the cast (a
  sweet zone for accuracy), watch through teasing nibbles, strike on the BITE,
  then fight the fish on a tension meter: reel to gain line, ease off when it
  runs, or the line snaps / the hook shakes free.
- **8 original species** with rarities — Reed Minnow and Sun Perch up to the
  Crystal Koi, Moon Eel and the legendary Golden Lumia Carp. Deep water (cast
  right) holds the rare ones.
- **Original everything** — name, code-drawn art and generated WebAudio sounds
  (cast, splash, bite, reel, catch chimes). Zero network requests.

## How to play

Open `game/index.html` in desktop Chrome (or `node serve.ts`, then
`http://localhost:8080`). Press **Start fishing**. Aim with the mouse or ←/→,
hold SPACE or the mouse to charge, release to cast. Press SPACE/click the
instant the bobber plunges (**BITE!** — pressing on a nibble scares the fish).
Hold to reel, keeping the tension bar in the green. Each day lasts 3 minutes;
`L` opens the day log & tackle shop at any time.

## Build / verify (Node 22.18+)

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # gates + writes out/ + dossier.json
```

`main.ts` refuses to build if the game references any network URL/API or misses a
brief feature, then writes the dossier with the vendored `vendor/makefun-game.ts`
(copied unchanged from the official kit). Screenshots are real Chromium renders of
the game's deterministic `?shot=` scenes (`tools/shots.mjs`):

- `screenshots/1-line-fish.jpg` — Crystal Koi on the line, tension in the green
- `screenshots/2-catch.jpg` — catch #4 counted: Golden Lumia Carp, 5.24 kg
- `screenshots/3-day-log-shop.jpg` — day log (6 catches, 376 coins) + tackle shop
- `screenshots/4-title.jpg` — title screen

## Submission status

**Prepared, NOT submitted.** Pending Founder approval: create the public GitHub
repo (created after the competition opened 12 Dec 2026), bundle the agent
transcripts with the kit CLI, run the kit check, and submit before
14 Dec 2026 12:00 UTC.
