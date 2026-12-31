(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.LogoProjectSchema = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const TYPES = new Set(["text", "rect", "circle", "triangle", "star"]);
  const FONTS = new Set(["Arial", "Tahoma", "Georgia", "Verdana", "serif", "sans-serif"]);
  const WEIGHTS = new Set(["400", "600", "700"]);
  const ALIGNS = new Set(["left", "center", "right"]);
  const clamp = (value, min, max, fallback) =>
    Number.isFinite(Number(value)) ? Math.min(max, Math.max(min, Number(value))) : fallback;
  const color = (value, fallback) => /^#[0-9a-f]{6}$/i.test(String(value || "")) ? value : fallback;

  function normalizeProject(input) {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new TypeError("Project must be a JSON object.");
    }
    if (!Number.isFinite(Number(input.width)) || !Number.isFinite(Number(input.height))) {
      throw new TypeError("Project dimensions must be finite numbers.");
    }
    if (!Array.isArray(input.objects) || input.objects.length > 500) {
      throw new TypeError("Project objects must be an array of at most 500 items.");
    }
    const ids = new Set();
    const objects = input.objects.map((raw, index) => {
      if (!raw || typeof raw !== "object" || Array.isArray(raw) || !TYPES.has(raw.type)) {
        throw new TypeError("Project contains an unsupported object at index " + index + ".");
      }
      let id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim().slice(0, 80) : "obj-import-" + (index + 1);
      if (ids.has(id)) {
        const base = "obj-import-" + (index + 1);
        id = base;
        let suffix = 2;
        while (ids.has(id)) id = base + "-" + suffix++;
      }
      ids.add(id);
      return {
        id, type: raw.type,
        name: String(raw.name || (raw.type === "text" ? "متن" : "شکل")).trim().slice(0, 40) || "بدون نام",
        x: clamp(raw.x, -10000, 10000, 0), y: clamp(raw.y, -10000, 10000, 0),
        w: clamp(raw.w, 1, 6000, 100), h: clamp(raw.h, 1, 6000, 100),
        fill: color(raw.fill, raw.type === "text" ? "#25213b" : "#7257e8"),
        stroke: color(raw.stroke, "#202033"), strokeWidth: clamp(raw.strokeWidth, 0, 40, 0),
        opacity: clamp(raw.opacity, 10, 100, 100), rotation: clamp(raw.rotation, -3600, 3600, 0),
        text: String(raw.text == null ? "" : raw.text).slice(0, 120),
        fontFamily: FONTS.has(raw.fontFamily) ? raw.fontFamily : "Arial",
        fontSize: clamp(raw.fontSize, 8, 240, 72),
        fontWeight: WEIGHTS.has(String(raw.fontWeight)) ? String(raw.fontWeight) : "700",
        align: ALIGNS.has(raw.align) ? raw.align : "center"
      };
    });
    return {
      app: "Logo Maker Pro", schemaVersion: 1,
      width: clamp(input.width, 200, 3000, 1000),
      height: clamp(input.height, 200, 3000, 700),
      background: color(input.background, "#ffffff"), objects
    };
  }
  return Object.freeze({ normalizeProject });
});
