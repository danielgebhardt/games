# Games hub: notes for Claude

A static one-page site listing the user's games (screenshot, Play link to each
game's GitHub Pages web app, and the latest .apk / .ipa where they exist).

- No build, no backend, no dependencies. `index.html` + `style.css` render the
  list in `games.js`. Keep it that way.
- Deployed to https://danielgebhardt.github.io/games/ by
  `.github/workflows/pages.yml` on every push to main.
- New game: add a screenshot to `screenshots/` and an entry at the top of
  `games.js` (with `added: 'YYYY-MM-DD'` for the New badge). Omit `apk`/`ipa`
  if that game has none, and set `desktop: true` if it needs a computer; check the release URLs return 200 before adding.
- Puzzle games always come first on the page (the owner's rule: they are what
  most visitors play). `index.html` does this for every game with "puzzle" in
  its `kind`, so `games.js` itself stays newest first.
- Screenshots are captured from the live web apps with Playwright at a phone
  viewport (390x844 portrait, 844x390 for landscape games), deviceScaleFactor 2.
