// Run with Node 22.7+ (ES modules) from the project root.
import assert from "node:assert/strict";
import { SoftBody } from "../dist/wave.js";
import { width, height, createSurface, points } from "../dist/jelly.js";

const tick = (body, n) => {
  for (let i = 0; i < n; i++) body.tick(1 / 120);
};
const pixels = new Uint8ClampedArray(width * height * 4);
const draw = createSurface(pixels, width, height);
const check = (body) => {
  const { edges, path } = body.shape;
  assert(!path.includes("NaN"));
  for (const [x, y] of edges) {
    assert(x >= 0 && x < width && y >= 0 && y < height, "Wave left the interaction area");
  }
  draw(edges);
  for (const eye of body.eyes) {
    const x = Math.round(eye.x.value + body.gazeX.value * 11);
    const y = Math.round(eye.y.value + body.gazeY.value * 7);
    for (const dx of [-15, 0, 15])
      for (const dy of [-23, 0, 23]) {
        assert.equal(pixels[((y + dy) * width + x + dx) * 4 + 3], 255, "Eye outside wave");
      }
  }
};
const body = new SoftBody();
check(body);
const start = body.shape.path;
body.grab(240, 145);
tick(body, 32);
assert(body.nodes[9].y.value > points[9][1] + 25);
assert(body.nodes[0].x.value < points[0][0] - 7);
assert.notEqual(start, body.shape.path);
body.release();
tick(body, 30);
assert(body.nodes[9].y.value < points[9][1]);
tick(body, 360);
assert(Math.abs(body.press.value) < 0.001);
for (const index of [0, 4, 9, 12, 16, 21, 24]) {
  for (const dir of [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ]) {
    const test = new SoftBody();
    test.look = dir;
    test.over = true;
    test.grab(...points[index]);
    test.stretch(dir[0] * 1000, dir[1] * 1000);
    tick(test, 30);
    check(test);
    test.release(2300 * dir[0], 2000 * dir[1]);
    for (let i = 0; i < 5; i++) {
      tick(test, 10);
      check(test);
    }
    tick(test, 400);
    assert(Math.abs(test.x.value) + Math.abs(test.y.value) < 0.05);
  }
}
console.log("Clute passes squish, rebound, tracking and 28 extreme drag/release scenarios.");
