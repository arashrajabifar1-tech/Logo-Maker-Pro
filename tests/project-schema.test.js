"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeProject } = require("../src/project-schema.js");

test("normalizes a valid project without changing supported content", () => {
  const project = normalizeProject({
    width: 1200, height: 800, background: "#abcdef",
    objects: [{ id: "obj-1", type: "text", name: "Brand", x: 20, y: 30, w: 300, h: 90,
      text: "Hello", fill: "#112233", fontFamily: "Tahoma", fontSize: 48, fontWeight: "600", align: "right" }]
  });
  assert.equal(project.width, 1200);
  assert.equal(project.objects[0].text, "Hello");
  assert.equal(project.objects[0].fontFamily, "Tahoma");
  assert.equal(project.objects[0].align, "right");
});

test("clamps dimensions and numeric object properties to safe limits", () => {
  const project = normalizeProject({
    width: 9000, height: 10, objects: [{ type: "rect", x: 50000, y: -50000, w: 9000, h: 0, opacity: 300, strokeWidth: 99 }]
  });
  assert.equal(project.width, 3000);
  assert.equal(project.height, 200);
  assert.equal(project.objects[0].x, 10000);
  assert.equal(project.objects[0].y, -10000);
  assert.equal(project.objects[0].w, 6000);
  assert.equal(project.objects[0].h, 1);
  assert.equal(project.objects[0].opacity, 100);
  assert.equal(project.objects[0].strokeWidth, 40);
});

test("repairs duplicate or missing object identifiers", () => {
  const project = normalizeProject({ width: 1000, height: 700, objects: [
    { id: "same", type: "rect" }, { id: "same", type: "circle" }, { type: "star" }
  ] });
  assert.equal(new Set(project.objects.map(item => item.id)).size, 3);
});

test("uses safe defaults for invalid colors and unsupported font values", () => {
  const project = normalizeProject({ width: 1000, height: 700, objects: [
    { type: "text", fill: "url(javascript:alert(1))", fontFamily: "not-a-font", fontWeight: "900", align: "justify" }
  ] });
  assert.equal(project.objects[0].fill, "#25213b");
  assert.equal(project.objects[0].fontFamily, "Arial");
  assert.equal(project.objects[0].fontWeight, "700");
  assert.equal(project.objects[0].align, "center");
});

test("rejects malformed projects and unsupported object types", () => {
  assert.throws(() => normalizeProject(null), /JSON object/);
  assert.throws(() => normalizeProject({ width: "wide", height: 700, objects: [] }), /dimensions/);
  assert.throws(() => normalizeProject({ width: 1000, height: 700, objects: [{ type: "script" }] }), /unsupported object/);
  assert.throws(() => normalizeProject({ width: 1000, height: 700, objects: new Array(501).fill({ type: "rect" }) }), /500 items/);
});
