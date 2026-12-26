<div align="center">
<img src="icon.png" width="100" alt="Two mirrored spirits">

# Twinwake
**One swipe. Two tides.**

[**Play on GitHub Pages →**](https://taslimzafar.github.io/twinwake/)

120 puzzles · Four modes · Zero runtime dependencies
</div>

## A wall can be a helping hand

Swipe up. The square goes up and the circle goes down. Trap one against the edge to let the other catch up. Collect every light with either spirit and land both inside their matching outlines on the same turn.

| Chapter | Change |
| --- | --- |
| 01–08 | Learn the mirror rule and use walls to separate the pair |
| 09–24 | Collect ✦ before escaping |
| 25–40 | Jump through paired ◎ portals |
| 41–64 | Time your moves around alternating gates |
| 65–84 | Ride currents through cascading moves |
| 85–120 | Watch for gravity pads that pull both spirits together |

**Controls** · Swipe or drag anywhere on the board, or use arrow keys / WASD. Tap the board for rules. Z undoes a move, H finds a shortest continuation, R resets, and Escape returns home.

**Classic** saves your route and best move count. **Daily** rotates a shared puzzle at midnight UTC with streak XP. **Endless** generates fresh boards and adjusts the next challenge using hints, time and efficiency. **Time Attack** counts escapes in 120 seconds.

Match the shortest route without hints for a perfect finish. Consecutive moves toward a shortest solution build Flow. Unlock star spirits at 20 XP, amber colors at 60 and hearts at 100.

## Play offline

Open the [game](https://taslimzafar.github.io/twinwake/) once online and let the assets finish caching. Use Install or Add to Home Screen in a supporting browser. Save data stays in local browser storage. The public leaderboard needs an internet connection.

The XP button opens the logbook. Daily wins sync automatically to the [global board](https://twinwake-ranks.springycycle8.chatgpt.site/daily). No login is needed. The app sends a random browser ID, UTC puzzle day and moves. The Worker replays the solution and stores only the player ID, day and shortest move count in D1. The top 20 show an abbreviated alias and score. Equal scores share a rank. Clearing browser storage creates a new player. This is a casual competition and cannot prevent multiple identities or automated play.

Switch off Automatic ranking in Settings to keep new results local and clear queued submissions. Offline runs retry on reconnection or reopening through the following UTC day. Scores older than yesterday are removed on the next accepted write.

### Performance and ranking tests

Run `node test.cjs` for all hint tables or `node test.cjs --live` to also check replay rejection and duplicate handling on the isolated /check board. The worker in `routes.js` computes shortest remaining distances and hints once per puzzle. Movement uses transform animations and updates dynamic tiles only.

The API is deployed separately from Pages. Source and migration live in backend/. To package, copy engine.js, levels.js and backend/ into a Sites Worker project with a DB binding for D1 and a drizzle directory. Run `node backend/build.mjs` in that project and publish the resulting dist directory. Keep server and client puzzle data in sync.

## Development

Run `python -m http.server 8080` in the repository and open http://localhost:8080. No bundler, install or API keys required.

- `node verify.cjs` checks unique boards, optimal paths, legal positions and generated examples.
- `node build.cjs` regenerates the campaign deterministically. Verify again after changing the rules.
- `engine.js` shares the movement function between play, hint search and ranking verification. Breadth-first search visits at most 5,000 combinations of two positions, light mask and gate phase.
- `scene.js` draws the landscape and mixes an original Sound loop with synthesized effects. `music.js` stores companded mono audio.
- GitHub Pages serves the root of main. Update the cache version in `sw.js` when the asset list changes.

## Design notes

[ThinkFun’s Rush Hour](https://www.ravensburger.us/en-US/products/games/thinkfun/rush-hour-76582) shows how a single escape objective supports a long difficulty curve. [Mini Metro](https://dinopoloclub.com/press/mini-metro/) pairs a spare visual vocabulary with multiple modes and shared challenges. Twinwake keeps the two destinations visible from the start and reuses one movement rule across the entire game.
