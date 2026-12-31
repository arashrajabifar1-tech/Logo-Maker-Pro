"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "studio/index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "studio/studio.css"), "utf8");

test("studio shell exposes all three workspaces with truthful availability labels", () => {
  assert.match(html, /طراحی لوگو و گرافیک/);
  assert.match(html, /نقشه‌کشی دوبعدی/);
  assert.match(html, /مدل‌سازی سه‌بعدی/);
  assert.match(html, /نسخه اولیه موجود/);
  assert.match(html, /در حال برنامه‌ریزی/);
  assert.match(html, /href="\\.\\.\\/index\\.html"/);
});

test("studio assets are local and the layout includes a mobile breakpoint", () => {
  assert.match(html, /href="\\.\\/studio\\.css"/);
  assert.doesNotMatch(html, /<(?:script|link)\\b[^>]*(?:src|href)="https?:\\/\\//i);
  assert.match(css, /@media\\(max-width:760px\\)/);
});
