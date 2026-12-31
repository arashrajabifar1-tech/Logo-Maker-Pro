# Architecture

## Product structure

Tizandish Design Studio is a local-first suite with three independently loaded workspaces:
- Logo & Vector — the existing Logo Maker Pro Canvas editor.
- 2D Drafting — a coordinate- and unit-aware geometry editor.
- 3D Modeling — a scene-based 3D editor.

The current root index.html remains the original logo editor during the transition. The new workspace selector lives at studio/index.html and links to the existing editor. Do not change the default entry point until the shell, workspace routing and legacy-project migration have passed QA.

## Runtime principles
- Static browser-first delivery; no required backend, account, analytics SDK or paid service.
- Load only the selected workspace. In particular, do not load a 3D renderer in logo or drafting sessions.
- Shared contracts are allowed; workspace geometry, renderer state and commands remain isolated.
- Evaluate dependencies against maintenance, license, compressed bundle size, memory use, mobile behavior and offline support before adoption.

## Target module boundaries
- src/platform/: app shell, workspace registry, routing, preferences and file utilities.
- src/shared/: document envelope, validation, units, command/history and import/export contracts.
- src/workspaces/logo/: existing logo editor, migrated gradually with compatibility preserved.
- src/workspaces/drafting/: geometry, drawing commands, snapping, dimensions, renderer and SVG/DXF adapters.
- src/workspaces/model3d/: scene graph, camera, modeling commands, renderer and model adapters.

## Document envelope

The suite uses a versioned outer envelope while each workspace owns its payload schema:

~~~json
{
  "product": "tizandish-design-studio",
  "documentVersion": 1,
  "workspace": "logo | drafting | model3d",
  "units": "px | mm | cm | m",
  "payload": {},
  "metadata": {
    "name": "Untitled",
    "createdAt": "",
    "updatedAt": ""
  }
}
~~~

Existing Logo Maker Pro project files require an explicit legacy importer. Never silently drop unsupported entities or reinterpret pixel dimensions as physical units.

## Existing logo editor

The current editor uses semantic HTML, CSS and Canvas 2D. Its state stores canvas dimensions, background, editable objects and selected object ID. The renderer redraws the document; inspector and layers reflect the same state.

- Objects: text, rect, circle, triangle, star.
- Persistence: browser localStorage plus portable JSON.
- Export: PNG and SVG.
- Validation: src/project-schema.js normalizes imported and locally saved projects.

## 2D Drafting engine

The drafting engine must own a geometry model independent from logo objects. Coordinates are stored in document space, not screen pixels. Units and scale are explicit. Rendering transforms map document coordinates to the viewport. Snapping and orthographic constraints operate on geometry before rendering. Dimensions are derived from geometry and units, not from CSS pixel positions.

Initial target: line, polyline, rectangle, circle and arc; grid, pan/zoom, snap, measurement, dimensions, layers, selection, undo/redo, local save and SVG export. DXF is gated on tests and interoperability checks.

## 3D Modeling engine

The 3D engine owns a scene graph, transforms, camera, materials and lighting. Start with a lazy-loaded WebGL renderer adapter; Three.js is a candidate, not an approved dependency yet. A visual 3D scene editor is not automatically parametric CAD. Boolean solids, constraints, STEP/IGES and engineering-grade operations require separate evaluation of a CAD kernel such as OpenCascade.js.

## Testing and release gates
- Test each workspace independently and test the shared document envelope/migrations.
- Test geometry, units, snapping, transforms, history, serialization and exporters.
- Run desktop and low-memory Android browser QA.
- No merge to main, default-entry replacement or public deployment without explicit owner approval.
