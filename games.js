// The list of games, newest first. The page always shows the puzzle games above
// the rest: any game with "puzzle" in its `kind` goes in that top group.
//
// To add a game: put a screenshot in screenshots/ (PNG or JPG, about 780 px wide
// for a portrait phone shot), then add an entry at the top of this list.
// Leave out `apk` or `ipa` if the game doesn't have one yet: the card then
// shows a greyed-out "soon" button in its place, so the cards still line up.
//
//   added:  optional, the date it went on this page (YYYY-MM-DD). For 30
//           days after that the game gets a "New" badge.
//   shot:   the screenshot file; `landscape: true` if it's a sideways game.
//   desktop: true for a game that needs a computer: the card says so in place
//           of the two download buttons.
window.GAMES = [
  {
    name: 'Banneret',
    kind: 'Tactics RPG',
    blurb:
      'Lead a small company through turn-based battles, made for a phone held upright. Match your weapons to theirs, raise your fighters and choose what each one becomes. A prologue, twenty-six chapters, fifteen side battles and a tower of twelve floors. The story is complete.',
    shot: 'screenshots/banneret.jpg',
    web: 'https://danielgebhardt.github.io/fe/',
    source: 'https://github.com/danielgebhardt/fe',
    added: '2026-12-26',
  },
  {
    name: 'Nothing of Value',
    kind: 'Puzzle adventure',
    blurb:
      'A first-person puzzle adventure in one strange old house. Look closely, open things up and work out how they fit together. Seven rooms, playable from start to finish.',
    shot: 'screenshots/nothing-of-value.jpg',
    web: 'https://danielgebhardt.github.io/escape-room-game/',
    source: 'https://github.com/danielgebhardt/escape-room-game',
    added: '2026-12-24',
  },
  {
    name: 'The Ninth Bridge',
    kind: 'Tactics RPG',
    blurb:
      'Turn-based battles on small 3D battlefields where high ground matters. See the turn order coming, and take back a turn up to three times a battle. The first four chapters are playable, with more on the way.',
    shot: 'screenshots/the-ninth-bridge.jpg',
    landscape: true,
    web: 'https://danielgebhardt.github.io/rpg-strategy-game/',
    source: 'https://github.com/danielgebhardt/rpg-strategy-game',
    added: '2026-12-24',
  },
  {
    name: 'Dawnshard II: The Long Noon',
    kind: 'RPG',
    blurb:
      'The sequel to Dawnshard, in a richer 2D-meets-3D look. Battles show the turn order ahead, with sun and shade to plan around. Ten chapters. Installing Dawnshard gets you both games.',
    shot: 'screenshots/dawnshard-the-long-noon.jpg',
    web: 'https://danielgebhardt.github.io/rpg-game/experiments/long-noon/',
    source: 'https://github.com/danielgebhardt/rpg-game',
    added: '2026-12-24',
  },
  {
    name: 'Dawnshard',
    kind: 'RPG',
    blurb:
      'A turn-based pixel RPG. Lead a party of heroes from the village of Brindle into the wilds to recover the shards of a broken dawn. Ten chapters, start to finish.',
    shot: 'screenshots/dawnshard.png',
    web: 'https://danielgebhardt.github.io/rpg-game/',
    source: 'https://github.com/danielgebhardt/rpg-game',
    added: '2026-12-18',
  },
  {
    name: 'Marching Orders',
    kind: 'Puzzle',
    blurb:
      'An ant-picnic puzzle. Send squads of ants marching round the plate to carry off the crumbs of their colour, in the right order. 150 levels.',
    shot: 'screenshots/marching-orders.png',
    web: 'https://danielgebhardt.github.io/marching-orders/',
    source: 'https://github.com/danielgebhardt/marching-orders',
  },
  {
    name: 'Blockers Gonna Block',
    kind: 'Puzzle',
    blurb:
      'Slide coloured blocks around a box and push each one out through a gate of its own colour. They are all in each other’s way. 340 levels.',
    shot: 'screenshots/blockers-gonna-block.png',
    web: 'https://danielgebhardt.github.io/blockers-gonna-block/',
    apk: 'https://github.com/danielgebhardt/blockers-gonna-block/releases/download/latest/blockers-gonna-block.apk',
    ipa: 'https://github.com/danielgebhardt/blockers-gonna-block/releases/download/latest/blockers-gonna-block.ipa',
    source: 'https://github.com/danielgebhardt/blockers-gonna-block',
  },
  {
    name: 'Sorty McSort Sort',
    kind: 'Puzzle',
    blurb:
      'Tap a block and it slides off the way its arrow points. If something’s in the way it bounces back and you lose a heart. 600 levels, then endless.',
    shot: 'screenshots/sortymcsortsort.png',
    web: 'https://danielgebhardt.github.io/sortymcsortsort/',
    apk: 'https://github.com/danielgebhardt/sortymcsortsort/releases/download/latest/sorty-mcsort-sort.apk',
    ipa: 'https://github.com/danielgebhardt/sortymcsortsort/releases/download/latest/sorty-mcsort-sort.ipa',
    source: 'https://github.com/danielgebhardt/sortymcsortsort',
  },
  {
    name: 'Cylinder Protection',
    kind: 'Tower defense',
    blurb:
      'The Blight creeps along the moon-roads toward the Moonwell. Plant elemental blooms, spread the Moonwell’s glow and hold the line until dawn. Play it sideways.',
    shot: 'screenshots/cylinder-protection.jpg',
    landscape: true,
    web: 'https://danielgebhardt.github.io/Cylinder-Protection/',
    apk: 'https://github.com/danielgebhardt/Cylinder-Protection/releases/download/latest/cylinder-protection.apk',
    ipa: 'https://github.com/danielgebhardt/Cylinder-Protection/releases/download/latest/cylinder-protection.ipa',
    source: 'https://github.com/danielgebhardt/Cylinder-Protection',
  },
  {
    name: 'The Warden’s Flame',
    kind: 'Dungeon crawler',
    blurb:
      'The town’s beacon is dying. Descend 20 floors of ancient ruins, defeat the Ember Warden and carry its flame home, if you can survive the way back.',
    shot: 'screenshots/the-wardens-flame.png',
    web: 'https://danielgebhardt.github.io/the-wardens-flame/',
    apk: 'https://github.com/danielgebhardt/the-wardens-flame/releases/download/latest/wardens-flame.apk',
    ipa: 'https://github.com/danielgebhardt/the-wardens-flame/releases/download/latest/wardens-flame.ipa',
    source: 'https://github.com/danielgebhardt/the-wardens-flame',
  },
];
