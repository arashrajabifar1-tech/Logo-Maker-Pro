# Roadmap

## 0.4.0 — Modular Design Studio foundation
- [x] Define one product shell with isolated Logo/Vector, 2D Drafting and 3D Modeling workspaces.
- [x] Keep the current Logo Maker Pro editor intact as the first workspace.
- [x] Add a non-destructive concept workspace selector under /studio/.
- [x] Define workspace boundaries and a versioned document envelope.
- [ ] Add shared workspace registry and route loading.
- [ ] Add migration tests for existing Logo Maker Pro JSON files.
- [ ] Complete browser and Android QA for the workspace selector.

## 0.5.0 — 2D Drafting MVP
- [ ] Coordinate-aware geometry model and explicit units (mm/cm/m).
- [ ] Grid, pan/zoom, orthographic mode and configurable snapping.
- [ ] Line, polyline, rectangle, circle and arc commands.
- [ ] Dimension and measurement tools.
- [ ] Layers, selection, transforms, undo/redo and local save.
- [ ] SVG export and geometry/serialization tests.
- [ ] Evaluate DXF import/export after geometry tests pass.

## 0.6.0 — 3D Modeling MVP
- [ ] Lazy-loaded 3D viewport adapter.
- [ ] Primitive geometry and object hierarchy.
- [ ] X/Y/Z transforms and orbit/pan/zoom camera controls.
- [ ] Materials, lighting and scene serialization.
- [ ] Local export workflow and performance tests on mobile.
- [ ] Decide whether a CAD kernel is justified for parametric solids.

## 0.7.0 — Advanced CAD evaluation
- [ ] Evaluate OpenCascade.js or another kernel for parametric/solid operations.
- [ ] Validate boolean operations, constraints and STEP/IGES workflows.
- [ ] Review licensing, bundle size, memory use and mobile compatibility before adoption.

## Existing editor backlog
- [ ] Real selection bounds and resize handles.
- [ ] Rotation control in the inspector.
- [ ] Multi-select and group/ungroup.
- [ ] Snap-to-center and alignment guides.
- [ ] Zoom and pan.
- [ ] Better text measurement and multiline text controls.
- [ ] Brand color palettes, reusable templates and project thumbnails.
- [ ] Browser compatibility and accessibility QA.

## Product principles
1. Core editing must work without an account, external API, or paid service.
2. Projects remain portable through documented, versioned files.
3. Design data must not be lost when a workspace is refactored.
4. Load heavy engines only when their workspace is opened.
5. Each workspace owns its geometry, renderer and tests; only contracts are shared.
6. No merge to main or public deployment without explicit owner approval.
