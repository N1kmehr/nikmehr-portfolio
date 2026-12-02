# Nikmehr Davoodi — Portfolio

**[Visit the live portfolio](https://nikmehr-portfolio.vercel.app)**

A responsive portfolio with two playable browser projects, a previous hackathon project, résumé download, and contact links. Built with HTML, CSS, and JavaScript. No runtime dependencies, accounts, API keys, or tracking.

## Explore

- **[RouteLab](https://github.com/N1kmehr/route-lab)** (`projects/route-lab/`): edit a grid and compare breadth-first search with A*. Includes wall drawing, movable endpoints, presets, animation controls, path metrics, and keyboard editing.
- **[Echo](https://github.com/N1kmehr/echo-memory)** (`projects/echo-memory/`): repeat an expanding four-pad pattern. Includes keyboard controls, optional synthesized audio, replay, a local personal best, and distinct shapes.
- **Delatio**: a description of the earlier team project, kept separate from the playable browser projects. No public Delatio demo or source is claimed.

## Run locally

Requires Node.js 20 or newer. No installation is required.

```sh
npm run dev
```

Open the local URL printed by the server. Serve over HTTP; JavaScript modules will not run reliably when HTML is opened directly with `file://`.

## Validate and build

```sh
npm test
npm run build
```

Nine tests cover shortest paths, impossible paths, grid boundaries, invalid inputs, 100 deterministic obstacle layouts, sequence growth, mistakes, replay, and game restarts. The build checks every local HTML link and resource and emits a static `dist/` directory.

Browser QA also covered both search algorithms, a blocked start, Echo progression and mistakes, replay, saved best after reload, and desktop/mobile layouts. Project engines are independent of rendering, so they can be extended without browser dependencies.

## Deploy to Vercel

Import this repository into Vercel. The included `vercel.json` sets:

- Build: `npm run build`
- Output: `dist`
- Framework: Other / static

No environment variables or paid services are needed. The production site is deployed at https://nikmehr-portfolio.vercel.app.

## Structure

```text
index.html / style.css / main.js  Portfolio
assets/                          Résumé, icon, project source archives
projects/route-lab/               Pathfinding UI, engine, tests
projects/echo-memory/             Memory game UI, engine, tests
scripts/                         Dependency-free build and local server
```

## Design and development

Semantic headings, visible keyboard focus, reduced-motion styles, touch controls, and responsive layouts. Echo uses shapes as well as color; sound is off by default. The best score stays in the current browser. No analytics or external font requests.

Developed collaboratively with AI assistance. Source and tests are included to make the implementation easy to inspect, understand, and extend.

## Contact

[GitHub](https://github.com/N1kmehr) · [LinkedIn](https://www.linkedin.com/in/nikmehr-davoodi-5b511a3b1)

MIT license for project code. Personal résumé and identity assets are not offered as reusable templates.
