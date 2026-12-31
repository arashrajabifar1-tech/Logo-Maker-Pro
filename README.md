# Design Studio Pro

A lightweight, browser-based creative workspace that is evolving from a focused logo editor into a modular 2D/3D design studio. The existing logo editor remains the first stable workspace; floor-plan drafting and 3D modeling are planned as independent workspaces rather than being mixed into one overloaded canvas.

Repository: https://github.com/arashrajabifar1-tech/Logo-Maker-Pro

## Product direction

**One application shell, multiple independent studios.** Keep this repository and its existing logo editor, then add separate workspaces behind a common project hub:

- **Logo & 2D Graphics** — the current editor for text, vector-like shapes, layers, brand assets and exports.
- **Plan & Draft** — a measured 2D drawing workspace for floor plans, rooms, walls, dimensions, grids and furniture layouts.
- **3D Workshop** — a separate 3D viewport for basic geometry, transforms, materials, camera controls and model export.
- **Project Hub** — recent projects, file import/export, templates and workspace selection.

The product name shown in the interface can evolve to **Design Studio Pro** while the GitHub repository name remains unchanged for compatibility. Each workspace must have its own document schema and editor state. Shared services should be limited to shell navigation, project metadata, local persistence, history contracts, asset handling and export utilities.

## Current release

- Version: 0.3.0 — reliability and QA baseline
- Status: Feature branch under review; browser/device QA is still pending
- Runtime: Modern browser; no build step or package installation required for the current logo workspace

## Existing logo editor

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

## Planned workspace boundaries

| Workspace | First useful scope | Suggested core |
| --- | --- | --- |
| Logo & 2D Graphics | Improve selection, resize/rotate, snapping, templates, SVG safety | Existing Canvas 2D editor; progressively modularized |
| Plan & Draft | Scale-aware 2D canvas, walls/rooms, dimension tool, snapping, furniture blocks, area calculations | SVG-first geometry model; no paid service |
| 3D Workshop | Primitives, transform gizmos, orbit/pan/zoom, materials, scene tree, GLB/glTF export | Three.js as an isolated optional module |
| Shared Project Hub | Workspace picker, recent projects, file validation, local backups | Vanilla JS contracts and versioned JSON |

## Development principles

- Keep the application shell light and usable on modest Android phones and older PCs.
- Load the 3D engine only when the 3D workspace is opened; do not burden the logo editor with a large 3D runtime.
- Keep editable document data separate from rendering.
- Use separate versioned schemas for logo, plan and 3D scene documents.
- Make import/export local-first; no account, cloud upload, paid API or external service is required for core editing.
- Prefer SVG for measured 2D plans and Three.js for interactive 3D; do not force both into the existing logo canvas.
- Add capabilities in small, testable modules. Do not claim CAD/BIM-grade precision or professional engineering suitability.
- Keep deployment and public product launch behind explicit approval.

## Deploy to GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** and save.
3. Open the **Actions** tab and run **Deploy Logo Maker Pro to GitHub Pages** (or push a new commit to `main`).
4. Wait for the deployment workflow to finish successfully, then open https://arashrajabifar1-tech.github.io/Logo-Maker-Pro/.

The workflow deploys the repository root as a static site; `index.html` is already at that root. The workflow cannot enable Pages automatically with the default `GITHUB_TOKEN`; GitHub requires Pages to be enabled/configured in repository settings first.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Start in the current logo workspace. No server or dependency installation is required for this workspace.

For local web-server testing, serve the repository root with any static HTTP server.

## Project structure

~~~text
Design-Studio-Pro/
├── index.html
├── src/
│   ├── app.js
│   ├── project-schema.js
│   └── styles.css
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── PRODUCT_VISION.md
│   └── ROADMAP.md
├── tests/
│   ├── MANUAL_QA.md
│   ├── project-schema.test.js
│   └── smoke.test.js
└── .github/workflows/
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

The current editor stores its quick draft in browser localStorage. Portable projects use user-controlled JSON files. The application does not upload designs to a server. Keep passwords, API keys and private customer information out of project files.

## Known limitations

- Full browser interaction QA on desktop and Android remains pending.
- The current logo editor uses rectangular hit areas for selection; advanced transform handles and precision geometry are not yet complete.
- Floor-plan and 3D workspaces are product direction only; they are not implemented in this release.
- The current editor is not a CAD/BIM tool and must not be used for certified architectural or engineering drawings.

## License

MIT. See LICENSE.
