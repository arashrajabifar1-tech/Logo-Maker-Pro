# Logo Maker Pro

A lightweight, browser-based logo design studio. The first release focuses on a useful, dependency-free editor that runs directly in a modern browser.

Repository: https://github.com/arashrajabifar1-tech/Logo-Maker-Pro

## Current release

- Version: 0.3.0 — reliability and QA baseline
- Status: Feature branch under review; browser/device QA is still pending
- Runtime: Modern browser; no build step or package installation required

## Features

### Studio experience (0.2.0)

- Refined dark studio layout with a clearer visual hierarchy.
- Compact, consistent inline SVG icon system for toolbar and controls.
- Focused inspector sections, compact actions, and updated layer presentation.
- Responsive workspace layout with reduced visual clutter.
- No external icon library, font CDN, or required runtime dependency.


- Add text, rectangles, circles, triangles, and stars.
- Select, drag, duplicate, rename, and delete design elements.
- Edit position, dimensions, color, outline, opacity, font, and text alignment.
- Reorder layers.
- Undo and redo recent editing operations.
- Change canvas background and dimensions.
- Export artwork as PNG or SVG.
- Save a working draft in browser storage.
- Import and export project files as JSON.
- Responsive Persian interface for desktop and mobile.
- Validated project import and browser quick-save data with bounded schema rules.

## Quality checks (0.3.0)

The editor remains dependency-free at runtime. Development checks use only Node.js built-ins:

- `npm run check` validates JavaScript syntax, checks editor HTML/DOM wiring and local assets, and runs project-schema tests.
- Imported JSON projects are normalized before entering editor state: object types, dimensions, numeric ranges, colors, fonts, text length, and duplicate IDs are checked.
- GitHub Actions runs the checks for pushes to the main/feature branches and pull requests targeting main.

No npm package installation is needed by end users. For contributors, run `npm run check` with Node.js 20 or newer.

## Deploy to GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** and save.
3. Open the **Actions** tab and run **Deploy Logo Maker Pro to GitHub Pages** (or push a new commit to `main`).
4. Wait for the deployment workflow to finish successfully, then open https://arashrajabifar1-tech.github.io/Logo-Maker-Pro/.

The workflow deploys the repository root as a static site; `index.html` is already at that root. The workflow cannot enable Pages automatically with the default `GITHUB_TOKEN`; GitHub requires Pages to be enabled/configured in repository settings first. No VPN is required to enable the Pages setting, although network restrictions may affect opening the published site.

## Run locally

1. Download or clone this repository.
2. Open index.html in a modern browser.
3. Start creating a logo. No server or dependency installation is required for the current version.

For local web-server testing, serve the repository root with any static HTTP server.

## Project structure

~~~text
Logo-Maker-Pro/
├── index.html
├── src/
│   ├── app.js
│   └── styles.css
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   └── ROADMAP.md
├── tests/
│   └── MANUAL_QA.md
├── .gitignore
├── LICENSE
└── README.md
~~~

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl/Cmd + Z | Undo |
| Ctrl/Cmd + Y | Redo |
| Ctrl/Cmd + S | Save draft in this browser |
| Delete / Backspace | Delete selected object |
| Escape | Clear selection |

## Data and privacy

The current editor stores its quick draft in the browser localStorage. Portable project files are exported and imported by the user. The application does not upload designs to a server. Do not store passwords, API keys, or private customer information in project files.

## Known limitations in 0.1.0

- Object selection uses rectangular hit areas; rotated objects do not yet have precision hit-testing.
- The editor uses a Canvas rendering surface. Individual objects are editable while the project is open, but there is no collaborative editing.
- Text appearance depends on fonts available in the user's browser and operating system.
- Browser storage can be cleared by the browser; use Save Project and download JSON backups for important work.
- The 0.2.0 visual refresh has passed static source checks, but full browser and device testing is still pending.

## Development principles

- Keep the core dependency-free and fast.
- Preserve editable project data separately from rendering.
- Keep exports local and predictable.
- Avoid uploading artwork or requiring paid APIs.
- Add features behind small, testable modules.

## License

MIT. See LICENSE.