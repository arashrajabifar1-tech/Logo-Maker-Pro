# Tizandish Design Studio

A local-first browser design suite, evolving from Logo Maker Pro into three separate workspaces: logo/vector design, precision 2D drafting and 3D modeling.

Repository: https://github.com/arashrajabifar1-tech/Logo-Maker-Pro

## Current development status

- Version track: 0.4.0 — modular studio foundation.
- Current branch: feat/0.4-modular-design-studio.
- The existing root editor remains the Logo Maker Pro application.
- A non-destructive studio concept is available at studio/index.html.
- The logo editor is the only workspace currently connected to a functional editor. 2D Drafting and 3D Modeling are clearly marked as planned; they are not implemented yet.
- No merge to main or deployment has been performed.

## Workspaces

### Logo & Vector
The existing Canvas-based editor supports text and basic shapes, layer ordering, undo/redo, local JSON save/open, and PNG/SVG export. Its existing project format is preserved during this transition.

### 2D Drafting — planned
A separate geometry-first workspace targeting explicit units, coordinate input, grid, pan/zoom, snapping, orthographic drawing, dimensions, layers, measurement and SVG export. DXF is a later interoperability milestone.

### 3D Modeling — planned
A separate scene-based workspace targeting primitives, X/Y/Z transforms, camera controls, materials, lighting and local scene files. Parametric CAD and STEP/IGES are explicitly later-stage evaluations, not part of the first 3D milestone.

## Architecture

See docs/PRODUCT_DIRECTION.md for the product decision, workspace boundaries and delivery sequence. See docs/ARCHITECTURE.md for the document envelope and technical contracts.

Key rules:
- One product shell; independent editor engines and payload schemas.
- Load a workspace only when selected; keep 3D code out of logo-only sessions.
- Local-first, portable files; no required paid APIs or accounts.
- Preserve existing logo projects through explicit migration tests.
- Do not describe planned modules as working features.

## Quality checks

Development checks use Node.js built-ins:
- npm run check — JavaScript syntax and automated tests.
- Existing project-schema tests protect the logo editor's import boundary.
- Studio-shell smoke tests validate the workspace selector and local asset wiring.

End users do not need to install npm packages to open the static application. Contributors need Node.js 20 or newer.

## Open locally

- Logo editor: open index.html.
- Studio workspace selector: open studio/index.html.
- For local HTTP testing, serve the repository root with any static HTTP server.

## Privacy

The current logo editor stores its quick draft in browser localStorage. Portable files are exported/imported by the user. No design upload service is required.

## Deployment

GitHub Pages must be configured in repository Settings → Pages with Source = GitHub Actions before the workflow can publish. Deployment is not part of this feature branch and has not been performed.

## License

MIT. See LICENSE.
