# Repository Guidelines

## Project Structure & Module Organization
This repository contains a small browser game implemented with plain web technologies:

- `index.html`: app shell, HUD, board container, and script/style includes.
- `styles.css`: layout, responsive rules, and game visuals.
- `script.js`: board layout, game loop, input handling, scoring, and ghost movement.

Keep the project flat unless it grows. If assets are added, place them in `assets/` and reference them with relative paths.

## Build, Test, and Development Commands
No build step is required.

- `start index.html`
  Opens the game locally in the default browser on Windows.
- `Get-Content script.js`
  Quick inspection of game logic from the terminal.

If the project becomes more complex, add a local dev server instead of relying on direct file opening.

## Coding Style & Naming Conventions
Use 2-space indentation in `HTML`, `CSS`, and `JavaScript`, matching the existing files.

- Prefer descriptive names: `buildBoard`, `moveGhosts`, `scoreEl`.
- Use `camelCase` for variables and functions.
- Use lowercase, hyphen-free filenames for top-level web files unless a framework is introduced.
- Keep functions focused and short; separate rendering, state updates, and input handling where possible.

There is currently no formatter or linter configured. If one is added, document the command here and apply it consistently.

## Testing Guidelines
There is no automated test suite yet. Validate changes manually in the browser.

- Verify movement with arrow keys and `WASD`.
- Confirm score updates when dots are collected.
- Confirm lives decrease on ghost collision.
- Confirm the restart button resets state correctly.

When tests are added, place them in `tests/` and use names that mirror the source behavior, for example `game-loop.test.js`.

## Commit & Pull Request Guidelines
Git metadata is not available in this directory, so no existing commit convention can be inferred. Use clear, imperative commit messages such as:

- `Add restart button behavior`
- `Fix ghost collision reset`

Pull requests should include:

- A short description of the gameplay or UI change
- Manual test notes
- Screenshots or a short video for visible UI updates

## Security & Configuration Tips
Keep the project dependency-free unless there is a clear need. If external libraries are introduced, document why they are needed and avoid embedding secrets or API keys in client-side files.
