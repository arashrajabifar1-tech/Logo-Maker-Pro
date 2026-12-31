# Architecture

## Overview

Logo Maker Pro 0.1.0 is a static client-side application. It uses semantic HTML for controls, CSS for the responsive studio layout, and the Canvas 2D API for rendering.

There is no build system, backend, authentication service, analytics SDK, or third-party runtime dependency.

## Runtime flow

1. The editor state stores the canvas size, background, editable object list, and selected object ID.
2. User actions update this state.
3. The renderer clears the canvas and redraws the background and every object.
4. The inspector and layer list are synchronized from the same state.
5. PNG and SVG exporters serialize the current artwork without the selection outline.

## Object model

Each editable object is a plain JSON-compatible object:

- id: stable identifier within the project.
- type: text, rect, circle, triangle, or star.
- name: human-readable layer name.
- x, y, w, h: canvas-space bounds.
- fill, stroke, strokeWidth, opacity: appearance.
- rotation: rotation in degrees.
- Text objects additionally use text, fontFamily, fontSize, fontWeight, and align.

## Persistence

The quick-save slot uses the browser key logo-maker-pro-project. Portable projects use JSON with app, schemaVersion, savedAt, canvas settings, and objects.

The project schema is intentionally versioned so future releases can migrate old files instead of silently breaking them.

## Export

- PNG: exports the canvas bitmap at the document's configured dimensions.
- SVG: serializes each supported object as vector markup.

The selection overlay is a temporary editor affordance and is not part of exported artwork.

## Next architecture improvements

- Split state, rendering, input, persistence, and exporters into independent modules.
- Add schema validation and explicit migration functions.
- Add unit tests for geometry, project serialization, and exporters.
- Add zoom/pan controls without changing document coordinates.
## Project input validation (0.3.0)

All portable JSON projects and browser quick-save data pass through `src/project-schema.js` before entering editor state. The normalizer enforces supported object types, a 500-object limit, bounded canvas and object dimensions, safe color values, a short font allowlist, bounded text, and unique IDs. Invalid project structures are rejected instead of partially replacing the current design.

The schema helper is shared by the browser and Node's built-in test runner; it adds no browser runtime dependency.
