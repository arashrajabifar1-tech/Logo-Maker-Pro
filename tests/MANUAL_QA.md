# Manual QA checklist

## Automated checks (0.3.0)

- [x] `node --check src/project-schema.js`
- [x] `npm run check` — syntax checks and 8 automated tests passed in GitHub Actions run #15.
- [ ] Confirm the GitHub Actions CI run for the pull request.

## 0.3.0 project-data validation

- [ ] Import a valid project JSON and confirm all editable fields remain intact.
- [ ] Import malformed JSON and confirm the current design remains unchanged.
- [ ] Import a project with duplicate IDs and confirm selection/layer actions remain unique.
- [ ] Import a project with unsupported types or more than 500 objects and confirm it is rejected.
- [ ] Refresh with an older local draft and confirm it is normalized safely.

## 0.2.0 visual refresh

- [ ] Verify compact SVG icons render consistently in toolbar, inspector, and layer list.
- [ ] Verify icon-only actions expose an accessible label or title.
- [ ] Verify the artboard remains visually dominant at desktop and mobile widths.
- [ ] Verify inspector controls remain readable and usable at narrow widths.
- [ ] Verify reduced-motion preference does not break interaction.
- [ ] Verify app loads without an external font or icon request.


Run these checks after opening index.html in a current desktop browser and on a mobile browser.

## Startup

- [ ] The studio loads without a server-side dependency.
- [ ] The canvas is visible and sized 1000 × 700.
- [ ] No uncaught errors appear in the browser console.

## Editing

- [ ] Add each supported object type.
- [ ] Select an object from the canvas and from the layer list.
- [ ] Drag an object and confirm the inspector position updates.
- [ ] Change object name, dimensions, fill, outline, and opacity.
- [ ] Change text content, font, size, weight, and alignment.
- [ ] Duplicate and delete an object.
- [ ] Move a layer forward and backward.

## History and persistence

- [ ] Undo and redo adding, moving, deleting, and property changes.
- [ ] Save a draft, refresh the page, and confirm it is restored.
- [ ] Download a JSON project and open that file again.
- [ ] Try an invalid JSON file and confirm the app reports an error without crashing.

## Export

- [ ] Export PNG and confirm the selection outline is absent.
- [ ] Export SVG and open it in a browser or vector editor.
- [ ] Confirm the exported document dimensions match the canvas settings.

## Responsive checks

- [ ] Use the editor at desktop width.
- [ ] Use a narrow mobile viewport and verify controls remain reachable.
- [ ] Test touch dragging on a phone.
- [ ] Test with a slow device and a project containing several dozen objects.

Record browser, device, test date, and any reproducible issue below.

## Results

Not run yet.