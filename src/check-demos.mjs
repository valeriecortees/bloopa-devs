// Run after node build.mjs. Check static output without a browser or third-party dependencies.
import fs from "node:fs";
import assert from "node:assert/strict";
const root = new URL("../dist/", import.meta.url);
const files = fs.readdirSync(root).filter(path => path.endsWith(".html"));
const pages = new Map(files.map(file => [file, fs.readFileSync(new URL(file, root), "utf8")]));
const base = "https://example.org/";
for (const [file, html] of pages) {
  const photos = new Set();
  for (const [, photo] of html.matchAll(/<img\b[^>]*?src="(assets\/[^"]+\.webp)"/g)) {
    assert(!photos.has(photo), file + " repeats " + photo);
    photos.add(photo);
  }
  for (const [, path] of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g))
    assert(fs.existsSync(new URL(path, root)), file + " missing " + path);
  for (const [, link] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const url = new URL(link, base + file);
    if (url.origin !== base.slice(0,-1)) continue;
    const target = pages.get(url.pathname.slice(1) || "index.html");
    assert(target, file + " missing destination " + link);
    if (!url.hash) continue;
    if (url.hash === "#preview") assert(target.includes('id="inquiry"'), file);
    else assert(target.includes(`id="${url.hash.slice(1)}"`), file + " broken anchor " + link);
  }
  assert(!/Bloopa Devs|nails3\.webp|Made with ♥/.test(html), file);
}
const paths = ["starter", "growth", "pro"].map(level => `sunny-${level}.html`);
for (const [i, path] of paths.entries()) {
  const html = pages.get(path);
  assert(html.includes("A free weekend.") && html.includes('id="builder"'));
  assert.equal(html.includes('name="size"'), i > 0);
  assert.equal(html.includes('name="oven"'), i === 2);
  assert(html.includes('href="pricing.html#pricing"'));
  for (const target of paths) assert(html.includes(`href="${target}"`));
  for (const file of ["pricing.html", "index.html"]) assert(pages.get(file).includes(`href="${path}"`));
}
assert.equal([...pages.values()].filter(page => page.includes('class="dashboard"')).length, 1);
console.log(`Verified ${files.length} pages and redirects, local links, photos and Sunnyday tier controls.`);
