# Visual Design System — 0.2.0

Logo Maker Pro uses a compact, dark studio interface designed to keep the artwork visually dominant.

## Design principles

- The artboard is the primary focus; surrounding controls stay quiet.
- Use compact controls with clear labels instead of oversized icon buttons.
- Prefer inline SVG symbols so icon geometry, stroke weight, and sizing stay consistent.
- Avoid external icon fonts, icon CDNs, and runtime UI dependencies.
- Preserve legibility and usable touch targets on narrow screens.

## Color tokens

| Token | Purpose |
| --- | --- |
| `--bg` | Main application background |
| `--surface` | Panel and inspector surfaces |
| `--surface-2` | Secondary surface |
| `--stroke` | Main separators and panel borders |
| `--text` | Primary text |
| `--muted` | Secondary text |
| `--accent` | Focus, selection, and brand accent |
| `--mint` | Live/ready status |
| `--gold` | Restrained decorative highlight |

## Icon system

The icon sprite is defined once in `index.html` as SVG `symbol` elements. UI controls reference symbols through `use href="#i-..."`.

- Default control icon: 13–17 px.
- Brand mark icon: 19 px.
- Stroke: currentColor, rounded caps and joins.
- Icons are decorative when a readable text label is present; icon-only actions have an accessible label or title.

## Layout

- Header: 72 px desktop height.
- Tool rail: 72 px desktop width.
- Inspector: 286 px desktop width.
- Artboard: centered and capped at 920 px wide.
- Compact breakpoints: 1100 px, 820 px, 560 px, and 370 px.

## Component patterns

- Primary action: restrained violet gradient.
- Secondary action: low-contrast outlined surface.
- Tool selection: subtle violet tint and a thin active indicator.
- Inspector fields: dark inset surface, compact labels, and visible focus border.
- Layers: compact rows with small type icons and a clear selected state.

## Accessibility

- All controls remain native buttons, inputs, selects, or textareas.
- Icon-only controls include `aria-label` and/or `title`.
- Focus-visible outlines are retained.
- Reduced-motion preferences are respected.

## Change policy

New UI components should use existing tokens and icon conventions. Avoid introducing a component library solely for visual polish.
