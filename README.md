<p align="center">
  <a href="https://taslimzafar.github.io/twinwake/"><img src="docs/cover.svg" width="100%" alt="Twinwake — One swipe. Two tides. A mirror-motion puzzle game."></a>
</p>
<p align="center">
  <a href="https://taslimzafar.github.io/twinwake/"><img src="docs/play.svg" width="240" alt="Play Twinwake"></a>
</p>
<p align="center">
  <strong>120 puzzles &nbsp; · &nbsp; Four modes &nbsp; · &nbsp; No sign-in</strong><br>
  <a href="https://taslimzafar.github.io/twinwake/">Open in your browser</a> &nbsp; · &nbsp; <a href="#how-to-play">How to play</a> &nbsp; · &nbsp; <a href="#play-offline">Play offline</a>
</p>

## From the first swipe to gravity shifts

<p align="center">
  <a href="https://taslimzafar.github.io/twinwake/"><img src="docs/first-tide.gif" width="32%" alt="Level 1 animation. Two swipes up and one right bring both spirits home."></a>
  <a href="docs/level46.jpg"><img src="docs/level46.jpg" width="32%" alt="Level 46 with linked portals, a light and a timed gate"></a>
  <a href="docs/level89.jpg"><img src="docs/level89.jpg" width="32%" alt="Level 89 with gravity pads, currents and two lights"></a>
</p>

**01 · Mirror motion** &nbsp; Two swipes up, one right. Watch the spirits land together.

**46 · Tide gates** &nbsp; Time the gate and use the paired portals to reach the light.

**89 · Gravity shifts** &nbsp; Step onto a gravity pad to pull both spirits in the same direction. The pull reverses each turn.

## How to play

Swipe up and the **mint square** moves up while the **coral circle** moves down. Guide both into their matching outlines on the same turn. When lights ✦ appear, collect them with either spirit first.

> **First trick** &nbsp; Let a wall hold one spirit still while the other moves into place.

| Action | Touch or mouse | Keyboard |
| --- | --- | --- |
| Move both spirits | Swipe or drag | Arrow keys or WASD |
| Mute or restore audio | Speaker beside Settings | M |
| Undo a move | Undo | Z |
| Find the next move | Hint | H |
| Start over | Reset | R |
| Return home | Twinwake logo | Esc |

## Choose your challenge

| Mode | Goal |
| --- | --- |
| **Classic** | Solve 120 puzzles at your own pace. Your route and best move counts are saved. |
| **Daily Challenge** | Play the same puzzle as everyone else. Fewest moves wins. A new board arrives at midnight UTC. |
| **Endless** | Explore generated puzzles that adapt to your solving time, hints and efficiency. |
| **Time Attack** | Escape as many boards as you can in 120 seconds. |

<details>
<summary><strong>Explore the six chapters and unlocks</strong></summary>

| Chapter | Change |
| --- | --- |
| 01–08 | Learn the mirror rule and use walls to separate the pair |
| 09–24 | Collect ✦ before escaping |
| 25–40 | Jump through paired ◎ portals |
| 41–64 | Time your moves around alternating gates |
| 65–84 | Ride currents through cascading moves |
| 85–120 | Watch for gravity pads that pull both spirits together |

Match the shortest route without hints for a perfect finish. Consecutive moves toward a shortest solution build Flow. Unlock star spirits at 20 XP, amber colors at 60 and hearts at 100.

</details>

## Play offline

Open [Twinwake](https://taslimzafar.github.io/twinwake/) online once and let the game load. Tap **Install Game** on the home screen. Confirm the browser prompt or follow the steps shown for your device. Open Twinwake from its new icon to play offline and in fullscreen where supported. Progress is stored locally.

## Daily rankings

Tap **XP → Global daily board** to see the top 20. Your best Daily finish syncs automatically under a generated alias. Ties share a rank. To keep future wins local, turn off **Automatic ranking** in Settings.

<details>
<summary><strong>Privacy and offline sync</strong></summary>

The app sends a random browser ID, UTC puzzle day and moves. The Worker replays the solution and stores only the player ID, day and shortest move count in D1. The top 20 show an abbreviated alias and score. Equal scores share a rank. Clearing browser storage creates a new player. This is a casual competition and cannot prevent multiple identities or automated play.

Switch off Automatic ranking in Settings to keep new results local and clear queued submissions. Offline runs retry on reconnection or reopening through the following UTC day. Scores older than yesterday are removed on the next accepted write.

</details>

<details>
<summary><strong>Run, test and deploy Twinwake</strong></summary>

## Development

Run `python -m http.server 8080` in the repository and open http://localhost:8080. No bundler, install or API keys required.

- `node verify.cjs` checks unique boards, optimal paths, legal positions and generated examples.
- `node build.cjs` regenerates the campaign deterministically. Verify again after changing the rules.
- `engine.js` shares the movement function between play, hint search and ranking verification. Breadth-first search visits at most 5,000 combinations of two positions, light mask and gate phase.
- `scene.js` draws the landscape and mixes an original Sound loop with synthesized effects. `music.js` stores companded mono audio.
- GitHub Pages serves the root of main. Update the cache version in `sw.js` when the asset list changes.

### Performance and ranking tests

Run `node test.cjs` for all hint tables or `node test.cjs --live` to also check replay rejection and duplicate handling on the isolated /check board. The worker in `routes.js` computes shortest remaining distances and hints once per puzzle. Movement uses transform animations and updates dynamic tiles only.

The API is deployed separately from Pages. Source and migration live in backend/. To package, copy engine.js, levels.js and backend/ into a Sites Worker project with a DB binding for D1 and a drizzle directory. Run `node backend/build.mjs` in that project and publish the resulting dist directory. Keep server and client puzzle data in sync.

</details>

<details>
<summary><strong>Design influences</strong></summary>

[ThinkFun’s Rush Hour](https://www.ravensburger.us/en-US/products/games/thinkfun/rush-hour-76582) shows how a single escape objective supports a long difficulty curve. [Mini Metro](https://dinopoloclub.com/press/mini-metro/) pairs a spare visual vocabulary with multiple modes and shared challenges. Twinwake keeps the two destinations visible from the start and reuses one movement rule across the entire game.

</details>
