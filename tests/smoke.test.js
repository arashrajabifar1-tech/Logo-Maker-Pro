"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "src/app.js"), "utf8");

test("loads local project schema before the editor", () => {
  const schemaAt = html.indexOf('src="src/project-schema.js"');
  const appAt = html.indexOf('src="src/app.js"');
  assert.ok(schemaAt >= 0, "project schema script is missing");
  assert.ok(appAt > schemaAt, "project schema must load before app.js");
});

test("all static editor ID selectors exist in the HTML", () => {
  const htmlIds = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(htmlIds).size, htmlIds.length, "HTML contains duplicate IDs");
  const known = new Set(htmlIds);
  const referenced = [...app.matchAll(/\\$\\("#([^"]+)"\\)/g)].map(match => match[1]);
  const missing = [...new Set(referenced)].filter(id => !known.has(id));
  assert.deepEqual(missing, [], "app.js references missing HTML IDs");
});

test("editor assets are local and the canvas is present", () => {
  assert.match(html, /<canvas\\b[^>]*id="logoCanvas"/);
  assert.match(html, /href="src\\/styles\\.css"/);
  assert.doesNotMatch(html, /<(?:script|link)\\b[^>]*(?:src|href)="https?:\\/\\//i);
});
