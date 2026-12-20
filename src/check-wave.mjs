// Run with Node 22.7+ (ES modules) from the project root.
import assert from "node:assert/strict";
import { SoftBody, eyeCenters } from "../dist/wave.js";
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
  for (const [ex,ey] of eyeCenters(body,edges)) {
    const x = Math.round(ex);
    const y = Math.round(ey);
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
console.log("Bloopa passes squish, rebound, tracking and 28 extreme drag/release scenarios.");
// No pointer press. Skim the top edge, swipe across the face, then leave.
const hover = new SoftBody(),
  idle = new SoftBody();
hover.skim(...points[9]);
tick(hover, 14);
tick(idle, 14);
assert(!hover.held);
assert(hover.nodes[9].y.value > idle.nodes[9].y.value + 14, "Rim should dent within 120 ms");
check(hover);
for (let i = 0; i < 120; i++) {
  hover.skim(267 + 202 * Math.sin(i / 9), 220 + 136 * Math.cos(i / 6));
  tick(hover, 2);
  tick(idle, 2);
  check(hover);
}
hover.skim(900, 720);
assert(!hover.over);
hover.leave();
hover.look = [0, 0];
tick(hover, 280);
tick(idle, 280);
assert(Math.abs(hover.nodes[9].y.value - idle.nodes[9].y.value) < 0.01);
console.log("Hover ripples pass 120 pointer positions and settle back to idle.");

// The gaze must track the full viewport, even when the pointer never touches the body.
const far = new SoftBody();
for (const [x,y] of [[-950, 239], [1700,239], [313,-1000], [313,1550]]) {
  far.skim(x,y);
  tick(far, 90);
  assert(!far.over);
  const direction = x === 313 ? far.gazeY.value * Math.sign(y-239) : far.gazeX.value * Math.sign(x-313);
  assert(direction > 0.95);
  check(far);
}
console.log("Eyes follow the pointer at all four viewport edges.");
