# Architecture

## Product architecture

Design Studio Pro is planned as one browser application shell containing independent workspaces. The existing logo editor remains the first workspace and must continue working while other workspaces are introduced.

The product must not become one giant canvas with unrelated tools mixed together. Each workspace owns its document model, rendering surface, input handling and editor-specific tests.

## Proposed application layers

1. **Application shell** — navigation, workspace selection, project hub, responsive layout and global status.
2. **Shared services** — project metadata, versioned file envelope, local persistence, import/export helpers, history interfaces, keyboard routing and asset registry.
3. **Workspace adapters** — register a workspace, validate its document, mount/unmount its editor and expose supported file operations.
4. **Independent editors**:
   - Logo & 2D Graphics: current Canvas 2D editor.
   - Plan & Draft: scale-aware SVG/vector geometry editor.
   - 3D Workshop: lazily loaded Three.js scene editor.
5. **Quality layer** — schema tests, geometry tests, exporter tests, smoke tests, browser/device QA and performance budgets.

## Workspace contract

A workspace should expose a small, stable contract:

- `id` and user-facing name
- supported document schema and migration function
- create/open/validate/serialize operations
- mount/unmount lifecycle
- workspace-specific export capabilities
- capability/performance hints

The shell should not know the details of wall geometry, logo text rendering or Three.js meshes.

## Document model and compatibility

Use separate, versioned document formats:
- `logo-project` for existing logo documents
- `plan-project` for measured 2D drawings
- `scene-3d-project` for 3D scenes

A shared envelope may contain `format`, `schemaVersion`, `workspaceId`, `projectId`, `name`, `createdAt` and `updatedAt`. Workspace-specific payloads remain separate. Never silently interpret one workspace's data as another's.

The current logo project format must remain readable. Add explicit migrations and regression fixtures before changing its schema.

## 2D plan workspace

Use a geometry-first model with real-world units independent of screen pixels. SVG is a suitable first renderer for crisp walls, room polygons, labels, dimensions and furniture symbols. Keep snapping, intersection and area calculations in pure tested geometry modules, not in DOM event handlers.

Initial scope is conceptual floor-plan drafting, not certified CAD, BIM, structural engineering or construction documentation.

## 3D workspace

Use Three.js behind a lazy-loaded workspace boundary. The logo and 2D plan workspaces must not download or initialize the 3D engine. Start with primitives, transforms, camera controls, basic materials and validated GLB/glTF interchange. Add low-performance mode and context-loss handling before complex models.

## Performance and mobile

- Keep the shared shell small and avoid mandatory framework/runtime migration.
- Avoid loading 3D libraries until the user enters the 3D workspace.
- Use pointer events and touch-friendly controls.
- Add object-count and scene-complexity limits.
- Provide reduced-quality rendering for devices with limited GPU or memory.
- Benchmark on a modest Android phone and older desktop before expanding scene complexity.

## Runtime flow (current logo workspace)

1. Editor state stores canvas size, background, editable objects and selected object ID.
2. User actions update state.
3. Renderer clears the canvas and redraws background and objects.
4. Inspector and layer list synchronize from the same state.
5. PNG and SVG exporters serialize artwork without selection overlays.

## Current logo object model

Each editable object is a plain JSON-compatible object with an ID, type, name, x/y/w/h bounds, fill, stroke, stroke width, opacity and rotation. Text objects additionally include text, font family, font size, font weight and alignment.

## Persistence and validation

The current quick-save slot uses browser localStorage. Portable projects use JSON. Imported data passes through `src/project-schema.js` before entering editor state. The normalizer enforces supported object types, object limits, bounded dimensions, safe colors/fonts, bounded text and unique IDs.

Future workspaces must add their own schema validators rather than extending the logo schema with unrelated object types.

## Export strategy

- Logo: PNG and SVG.
- Plan: SVG and PNG first; later PDF only after dimension/scale fidelity is tested.
- 3D: GLB/glTF, with optional screenshot export.
- Shared project hub: portable JSON with explicit workspace format and schema version.

## Testing strategy

- Unit-test pure geometry, transforms, schema validation and migrations.
- Test import/export round trips with fixtures.
- Keep static smoke checks for script order, IDs and local assets.
- Add real browser interaction tests before release claims.
- Run manual desktop and Android touch QA for selection, drawing, save/open and exports.
