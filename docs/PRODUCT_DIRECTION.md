# Product Direction — Tizandish Design Studio

## Decision
Evolve Logo Maker Pro into the first workspace of a broader product suite: **Tizandish Design Studio**. Keep one product shell, but isolate each editor as an independently loaded workspace with its own document model, renderer, tools, tests, and export adapters.

Do not merge unrelated geometry into the existing logo editor and do not replace its current entry point until the new workspace shell and migration path pass QA.

## Workspaces
### 1. Logo & Vector
- Preserve the existing Canvas-based logo editor and project compatibility.
- Future vector paths, text, layers, templates, brand palettes, SVG/PNG export.
- Keep this workspace fast and usable offline.

### 2. 2D Drafting
- A separate geometry-first editor, not a logo canvas with extra buttons.
- Coordinate system, units, scale, grid, pan/zoom, snapping, orthographic drawing, line/polyline, rectangle, circle, arc, dimensions, layers, and measurement.
- Interchange roadmap: SVG first; DXF import/export after geometry and unit tests.
- Do not claim professional CAD precision until dimensions, transforms, serialization, and DXF interoperability are tested.

### 3. 3D Modeling
- A separate 3D scene editor with X/Y/Z transforms, orbit/pan/zoom camera, primitive solids, object hierarchy, materials, lighting, and scene save/load.
- Start with a lightweight WebGL viewport adapter (Three.js is a candidate, not yet a committed dependency).
- Treat parametric/solid CAD (boolean operations, STEP/IGES, constraints) as a later tier requiring a CAD kernel such as OpenCascade.js; a simple Three.js viewport is not a full CAD system.

## Architecture boundaries
- src/platform/: shared shell, workspace registry, project routing, preferences, file utilities.
- src/workspaces/logo/: existing logo editor, migrated gradually without changing its data semantics.
- src/workspaces/drafting/: 2D geometry model, drafting commands, renderer, snapping, dimensions, SVG/DXF adapters.
- src/workspaces/model3d/: scene graph, camera controls, modeling commands, renderer and model adapters.
- src/shared/: versioned document envelope, validation, units, command/history contracts, import/export contracts.
- Load a workspace only when selected. Heavy 3D code must not be downloaded for logo-only or drafting sessions.
- Shared contracts may be reused; rendering engines and document entity types must remain separate.
- No mandatory paid APIs, accounts, analytics, or cloud storage. Local-first project files remain portable.
- Check maintenance, license, bundle size, mobile behavior and offline implications before adopting a dependency.

## Unified document envelope
Use a versioned outer envelope while preserving workspace-specific payloads:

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

Each workspace validates its own payload. Migrations must be explicit and must never silently discard unsupported entities. Existing Logo Maker Pro JSON files need a dedicated importer/migration path.

## Delivery sequence
1. Stabilize the existing logo editor and preserve compatibility.
2. Ship the studio workspace selector as a non-destructive entry point.
3. Build 2D Drafting MVP: grid, coordinate-aware geometry, selection, snapping, dimensions, undo/redo, local save, SVG export and tests.
4. Build 3D Modeling MVP: primitives, transforms, camera, scene hierarchy, local save and export; load its renderer on demand.
5. Evaluate parametric CAD only after the 2D and 3D foundations are stable.

## Release gates
- No replacement of the existing root editor or merge to main without explicit approval.
- Every workspace must have isolated tests and a documented file format.
- Test low-memory Android and desktop browsers before calling a workspace usable.
- CI must test schema migrations, geometry, commands/history, serialization and exports.
- The studio shell must clearly label planned workspaces; no fake or non-functional controls.
