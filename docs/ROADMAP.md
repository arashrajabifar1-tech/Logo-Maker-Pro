# Roadmap

## 0.2.0 — Premium studio refresh

- [x] Refined dark design system and editor hierarchy
- [x] Compact inline SVG icon system without an icon CDN
- [x] Smaller, consistent buttons and tool controls
- [x] Improved artboard framing and metadata
- [x] Responsive layout refinements for narrow screens
- [ ] Complete hands-on desktop and mobile browser QA


## 0.1.0 — Foundation

- [x] Static responsive studio shell
- [x] Canvas-based editable objects
- [x] Basic shape and text tools
- [x] Inspector and layer ordering
- [x] Undo/redo
- [x] Local JSON save and open
- [x] PNG and SVG export

## 0.2.0 — Editing quality

- [ ] Real selection bounds and resize handles
- [ ] Rotation control in the inspector
- [ ] Multi-select and group/ungroup
- [ ] Snap-to-center and alignment guides
- [ ] Zoom and pan
- [ ] Better text measurement and multiline text controls
- [ ] Confirmed undo/redo behavior for every inspector operation

## 0.3.0 — Design workflow

- [ ] Brand color palettes
- [ ] Built-in icon and shape library
- [ ] Reusable logo templates
- [ ] Transparent-background PNG export
- [ ] SVG import with safe parsing
- [ ] Project thumbnails and recent-project screen

## 0.4.0 — Reliability and accessibility

- [ ] Automated tests for project schema and exporters
- [ ] Browser compatibility test matrix
- [ ] Keyboard navigation and improved screen-reader labels
- [ ] Performance testing on low-memory Android devices
- [ ] Offline/PWA support only if it remains lightweight

## Product principles

1. Core editing must work without an account, external API, or paid service.
2. Projects remain portable through documented JSON files.
3. Design data must not be lost when the UI is refactored.
4. No deployment or public product launch without an explicit owner decision.
## 0.3.0 — Reliability baseline

- [x] Shared project-data normalizer for imported and locally saved projects
- [x] Reject malformed project structures and unsupported object types
- [x] Bound object count, dimensions, text, colors, fonts, and numeric properties
- [x] Node.js built-in tests for project normalization
- [x] GitHub Actions CI for syntax and test checks
- [ ] Browser-based desktop and Android interaction QA
- [ ] Validate SVG and PNG exports in multiple viewers
