# Roadmap

## 0.2.0 — Premium studio refresh

- [x] Refined dark design system and editor hierarchy
- [x] Compact inline SVG icon system without an icon CDN
- [x] Smaller, consistent buttons and tool controls
- [x] Improved artboard framing and metadata
- [x] Responsive layout refinements for narrow screens
- [ ] Complete hands-on desktop and mobile browser QA

## 0.3.0 — Reliability baseline

- [x] Shared project-data normalizer for imported and locally saved projects
- [x] Reject malformed project structures and unsupported object types
- [x] Bound object count, dimensions, text, colors, fonts, and numeric properties
- [x] Node.js built-in tests for project normalization
- [x] GitHub Actions CI for syntax and test checks
- [ ] Browser-based desktop and Android interaction QA
- [ ] Validate SVG and PNG exports in multiple viewers

## 0.4.0 — Product shell and modular foundation

- [ ] Rename visible product branding to Design Studio Pro without renaming the repository
- [ ] Add a workspace picker and Project Hub landing screen
- [ ] Extract shared project metadata, persistence, history and file utilities
- [ ] Define independent versioned document schemas for logo, plan and 3D scene projects
- [ ] Keep the existing logo editor working as the default workspace
- [ ] Add migration tests and regression tests before moving editor code

## 0.5.0 — Logo & 2D Graphics workspace

- [ ] Real selection bounds, resize handles and rotation controls
- [ ] Multi-select and group/ungroup
- [ ] Snap-to-center, alignment guides, zoom and pan
- [ ] Brand palettes, icon library and reusable logo templates
- [ ] Transparent PNG export and safe SVG import
- [ ] Project thumbnails and recent-project screen

## 0.6.0 — Plan & Draft workspace (2D)

- [ ] Scale-aware drawing with configurable units (mm, cm, m)
- [ ] Grid, pan/zoom, snapping and orthogonal drawing
- [ ] Walls, rooms, openings, labels and dimension annotations
- [ ] Furniture/equipment symbols as reusable 2D blocks
- [ ] Room area and perimeter calculations with unit tests
- [ ] Import/export a documented plan JSON format and SVG/PNG
- [ ] Clearly label outputs as conceptual drawings, not certified construction documents

## 0.7.0 — 3D Workshop foundation

- [ ] Lazy-load Three.js only when the 3D workspace opens
- [ ] Scene graph and versioned 3D document schema
- [ ] Add, select, move, rotate and scale primitive objects
- [ ] Orbit, pan, zoom, perspective and orthographic camera modes
- [ ] Basic materials, lights, grid and object hierarchy
- [ ] GLB/glTF export/import with file validation
- [ ] Device capability checks and a low-performance mode

## 0.8.0 — Plan-to-3D bridge

- [ ] Convert supported plan walls/rooms into a basic 3D preview
- [ ] Map 2D furniture blocks to a limited set of 3D placeholders
- [ ] Preserve source plan and allow one-way regeneration without overwriting it
- [ ] Add cross-workspace integration tests and performance budgets

## Product principles

1. One application shell; independent editors and schemas for each workspace.
2. Keep the core local-first, usable without an account, paid API or required cloud service.
3. Load heavyweight capabilities only when the relevant workspace is opened.
4. Preserve editable project data and provide explicit schema migrations.
5. Test geometry and file formats independently of UI rendering.
6. Keep human approval for repository writes and deployment.
7. Do not claim professional CAD/BIM precision without validated engineering-grade geometry and workflows.
