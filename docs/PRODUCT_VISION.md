# Product Vision — Design Studio Pro

## Decision

Build one application with multiple independent workspaces in the existing repository. Do not start a separate app yet, and do not bolt floor-plan or 3D controls into the current logo canvas.

The existing repository already has a browser shell, responsive studio styling, local project persistence, JSON import/export and CI. Reusing these foundations reduces duplicated maintenance. The boundaries between editors must remain strict so the project can later be split into separate repositories if one workspace grows into a specialized product.

## Product promise

A lightweight, local-first creative workbench for visual design, measured 2D planning and accessible 3D composition — not a replacement for professional CAD/BIM suites.

## Workspaces

### 1. Logo & 2D Graphics
The current editor. It will gain more precise transforms, grouping, alignment, reusable brand assets and robust vector export.

### 2. Plan & Draft
A separate 2D drafting surface for room layouts and conceptual plans. It will support units, scale, grid, walls, room polygons, openings, dimensions, furniture symbols and area/perimeter calculations. The document geometry must use real-world units and not depend on screen pixels.

### 3. 3D Workshop
A separate scene editor for basic 3D objects, transform controls, camera navigation, materials, lights and model import/export. Three.js should be loaded only when this workspace is opened.

### 4. Project Hub
A shared home for creating, opening, renaming, duplicating and organizing projects. Each project clearly identifies its workspace and file format.

## Shared vs separate

**Share:** app shell, project hub, file envelope, local storage adapter, validation utilities, asset registry, keyboard routing, theme tokens and common history interface.

**Keep separate:** document schemas, geometry engines, renderers, editor tools, selection logic, export formats and workspace-specific tests.

## Technical choices

- Keep the current vanilla JavaScript foundation for the first modularization steps.
- Use SVG for the first measured 2D plan renderer.
- Use Three.js as an optional, lazy-loaded 3D engine.
- Keep all essential editing and file operations local-first.
- Avoid paid APIs, mandatory accounts and large CDNs.
- Prefer MIT/BSD/Apache-2.0 compatible libraries and inspect licenses before adopting code.
- Treat third-party repositories as research references, not code to copy blindly.

## Delivery sequence

1. Stabilize the existing logo editor and complete desktop/mobile QA.
2. Add the shared application shell and workspace registry without changing logo project compatibility.
3. Improve the logo workspace.
4. Build the 2D plan workspace and test geometry independently.
5. Add the 3D workspace as a lazy-loaded module.
6. Add a carefully limited plan-to-3D preview bridge.

## Non-goals for the first releases

- Professional CAD/BIM, structural analysis or construction certification.
- Full Blender/SketchUp feature parity.
- Real-time collaboration, cloud storage or mandatory user accounts.
- AI-generated designs as a required dependency.
- Loading a heavy 3D engine on the initial logo-editor page.

## Research references

- Three.js documentation: https://threejs.org/docs/
- Example 2D/3D floor-planning implementation for architectural study: https://github.com/KaiSingL/floor-planner
- Open-source 2D/3D floor-plan project for architectural study: https://github.com/thelodgebots/open3dfloorplan

These are research references only. Evaluate code quality, license, maintenance, dependencies and mobile performance before adopting any implementation.
