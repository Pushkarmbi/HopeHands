import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const routes = await readFile(new URL("../src/app/app.routes.ts", import.meta.url), "utf8");
const indexHtml = await readFile(new URL("../dist/angular/browser/index.html", import.meta.url), "utf8");

test("all required public routes are declared", () => {
  for (const route of [
    "about", "our-work", "stories", "donate", "transparency",
    "volunteer", "contact", "privacy", "terms"
  ]) {
    assert.match(routes, new RegExp(`path:\\s*['\"]${route}['\"]`));
  }
});

test("production index has HopeHands metadata", () => {
  assert.match(indexHtml, /HopeHands Foundation/);
  assert.doesNotMatch(indexHtml, /Starter Project/);
});
