# Logo Maker Pro

A lightweight, browser-based logo design studio. The first release focuses on a useful, dependency-free editor that runs directly in a modern browser.

Repository: https://github.com/arashrajabifar1-tech/Logo-Maker-Pro

## Current release

- Version: 0.1.0 — foundation release
- Status: Early development
- Runtime: Modern browser; no build step or package installation required

## Features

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
- This foundation release has not yet completed cross-browser or device testing.

## Development principles

- Keep the core dependency-free and fast.
- Preserve editable project data separately from rendering.
- Keep exports local and predictable.
- Avoid uploading artwork or requiring paid APIs.
- Add features behind small, testable modules.

## License

MIT. See LICENSE.