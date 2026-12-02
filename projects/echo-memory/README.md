# Echo

**[Try the live project](https://nikmehr-portfolio.vercel.app/projects/echo-memory/)** · **[Portfolio](https://nikmehr-portfolio.vercel.app/)**

A pattern memory game: watch four pads light up, repeat the sequence, and add one more each round.

## Features

- Click, tap, or use A / S / D / F.
- Replay the current pattern without adding a new pad.
- Optional sound generated using Web Audio; no audio downloads.
- A personal best saved locally, with graceful fallback if browser storage is blocked.
- Different shapes as well as colors, visible focus states, reduced-motion styles, and no response timer.
- An interrupted playback restarts when returning to the tab.

## Run

Serve this folder over HTTP using `python3 -m http.server 3000`, or run the complete portfolio from its root with `npm run dev`.

## Tests

With Node.js 20 or newer:

```sh
npm test
```

`engine.js` separates sequence and scoring rules from the DOM. Injected randomness makes tests deterministic. Tests cover growing patterns, incorrect answers, replay, restarts, invalid pad input, and preventing skipped rounds.

No dependencies, backend, API keys, analytics, or external assets. Developed collaboratively with AI assistance. MIT license.
