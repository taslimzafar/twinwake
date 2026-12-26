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

The XP button opens the logbook. Daily submissions are optional and require a GitHub account. Submitting creates a public issue containing the day and moves under your GitHub username. The client replays routes from the 100 most recent issues and ranks the shortest valid entries per account. This is a casual leaderboard with public solutions and GitHub API rate limits.

## Development

Run `python -m http.server 8080` in the repository and open http://localhost:8080. No bundler, install or API keys required.

- `node verify.cjs` checks unique boards, optimal paths, legal positions and generated examples.
- `node build.cjs` regenerates the campaign deterministically. Verify again after changing the rules.
- `engine.js` shares the movement function between play, hint search and ranking verification. Breadth-first search visits at most 5,000 combinations of two positions, light mask and gate phase.
- `scene.js` draws the landscape and mixes an original Sound loop with synthesized effects. `music.js` stores companded mono audio.
- GitHub Pages serves the root of main. Update the cache version in `sw.js` when the asset list changes.

## Design notes

[ThinkFun’s Rush Hour](https://www.ravensburger.us/en-US/products/games/thinkfun/rush-hour-76582) shows how a single escape objective supports a long difficulty curve. [Mini Metro](https://dinopoloclub.com/press/mini-metro/) pairs a spare visual vocabulary with multiple modes and shared challenges. Twinwake keeps the two destinations visible from the start and reuses one movement rule across the entire game.
