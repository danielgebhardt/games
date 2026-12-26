# Games

One page that lists all my games, with a screenshot of each and links to play
or install it:

**https://danielgebhardt.github.io/games/**

Each game has:

- **Play**: the web app on GitHub Pages. It runs in any browser and installs
  to the Home Screen on iPhone/iPad (Safari: Share, then Add to Home Screen)
  and Android (Chrome: Install app).
- **Android app**: the latest `.apk`, where the game has one.
- **iPhone app**: the latest unsigned `.ipa` for sideloading, where the game
  has one.

## Adding a game

1. Put a screenshot in `screenshots/` (PNG or JPG; a phone screenshot is fine).
2. Add an entry at the top of the list in `games.js`. Set `added` to today's
   date and the game gets a "New" badge for 30 days. The page always shows
   puzzle games first, so give a puzzle game a `kind` with "Puzzle" in it.
3. Push to `main`. GitHub Actions publishes the page within a minute or two.

## How it's built

Plain HTML, CSS and a few lines of JavaScript: no build step, no backend, no
dependencies. Open `index.html` in a browser to preview it.
`.github/workflows/pages.yml` deploys the repository as it is to GitHub Pages
(one-time setup: Settings, Pages, Source: GitHub Actions).
