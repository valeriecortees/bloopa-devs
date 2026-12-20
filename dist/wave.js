import { contour, createSurface, points, width, height } from "./jelly.js";

const limit = (v, m) => Math.max(-m, Math.min(m, v));
const axis = (x = 0) => ({ value: x, speed: 0 });
function step(s, goal, dt, k = 178, damping = 18) {
  s.speed += ((goal - s.value) * k - s.speed * damping) * dt;
  s.value += s.speed * dt;
}
const localPoint = ([x, y]) => ({ x: axis(x), y: axis(y), ox: x, oy: y, weight: 0 });
export class SoftBody {
  nodes = points.map(localPoint);
  eyes = [
    [284, 239],
    [342, 239],
  ].map(localPoint);
  all = [...this.nodes, ...this.eyes];
  x = axis();
  y = axis();
  gazeX = axis();
  gazeY = axis();
  press = axis();
  awake = axis();
  breath = 0;
  look = [0, 0];
  over = false;
  held = false;
  pull = [0, 0];
  key = false;
  scroll = 0;
  grab(x, y) {
    this.held = true;
    this.pull = [0, 0];
    for (const node of this.all) {
      const dx = node.x.value - x,
        dy = node.y.value - y;
      node.weight = Math.exp(-(dx * dx + dy * dy) / 13800);
    }
  }
  stretch(dx, dy) {
    // Smooth resistance limits local strain, even if dragged outside the frame.
    this.pull = [53 * Math.tanh(dx / 80), 48 * Math.tanh(dy / 75)];
  }
  release(vx = 0, vy = 0) {
    if (!this.held) return;
    this.held = false;
    this.key = false;
    this.x.speed += limit(vx * 0.31, 480);
    this.y.speed += limit(vy * 0.28, 365) - 130;
    this.pull = [0, 0];
  }
  tick(dt) {
    this.breath += dt * 1.55;
    step(this.awake, Number(this.over || this.held), dt, 135, 16);
    step(this.press, Number(this.held), dt, 245, 17);
    step(this.gazeX, this.look[0], dt, 130, 19);
    step(this.gazeY, this.look[1], dt, 130, 19);
    const press = this.press.value,
      wake = this.awake.value;
    const gx = this.gazeX.value,
      gy = this.gazeY.value;
    const [px, py] = this.pull;
    const breath = Math.sin(this.breath);
    step(this.x, px * 0.32, dt, 71, 8);
    step(this.y, py * 0.27, dt, 82, 9);
    for (const [s, bound] of [
      [this.x, 38],
      [this.y, 30],
    ]) {
      if (Math.abs(s.value) > bound) {
        s.value = limit(s.value, bound);
        s.speed *= -0.51;
        this.press.speed += 1.2;
      }
    }
    this.scroll *= Math.exp(-dt * 7);
    const sx = 1 + 0.094 * press + 0.018 * wake - 0.008 * breath;
    const sy = 1 - 0.188 * press + 0.029 * wake + 0.014 * breath;
    const lift = 4 * breath - 10 * wake + 22 * press;
    for (const node of this.all) {
      const dx = node.ox - 270,
        dy = node.oy - 222;
      const tilt = (gx * 0.083 + this.scroll) * dy;
      const flex = node.weight * (this.held ? 1 : 0);
      // Separate targets for the crest, shoulders, base and eyes keep the wave continuous.
      const tx = 270 + dx * sx - tilt + gx * 8 + px * flex + this.x.value;
      const ty =
        222 +
        dy * sy +
        gy * 4 +
        lift +
        py * flex +
        this.y.value +
        dx * (gx * 0.034 + this.scroll * 0.3) +
        Math.sin(this.breath + dx * 0.014) * 2.5;
      step(node.x, 270 + limit(tx - 270, 263), dt, 320, 21);
      step(node.y, 216 + limit(ty - 216, 207), dt, 345, 21);
    }
  }
  get shape() {
    return contour(this.nodes.map((n) => [n.x.value, n.y.value]));
  }
}
function drawEyes(ctx, body, blink) {
  const gx = body.gazeX.value,
    gy = body.gazeY.value;
  for (const e of body.eyes) {
    ctx.save();
    ctx.translate(e.x.value + gx * 11, e.y.value + gy * 7);
    ctx.rotate(gx * 0.048 + body.scroll * 0.45);
    const radius = 13.6 + body.awake.value * 0.6;
    const tall = 21.4 * (1 + body.awake.value * 0.075 - 0.26 * body.press.value) * (1 - blink * 0.91);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, tall, 0, 0, Math.PI * 2);
    ctx.shadowColor = "rgba(81,54,37,.34)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    const shader = ctx.createRadialGradient(-4, -tall * 0.49, 0, 0, 0, 23);
    shader.addColorStop(0, "#49434a");
    shader.addColorStop(0.48, "#302c32");
    shader.addColorStop(1, "#211f26");
    ctx.fillStyle = shader;
    ctx.fill();
    if (blink < 0.46) {
      ctx.shadowColor = "transparent";
      ctx.beginPath();
      ctx.ellipse(-4 + 2 * gx, -0.45 * tall + gy, 2.8, 3.35, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,253,246,.82)";
      ctx.fill();
    }
    ctx.restore();
  }
}
export function mountClute(host) {
  const canvas = host.querySelector("canvas"),
    target = host.querySelector("path"),
    shadow = host.nextElementSibling;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const body = new SoftBody();
  let buffer,
    raster,
    active = false,
    frame = 0,
    previous = 0,
    nextBlink = performance.now() + 3100,
    drag = null;
  const relayout = () => {
    // Bound CPU and memory cost even on high-density phones.
    const size = Math.round(
      Math.min(880, Math.max(360, host.clientWidth * Math.max(1.44, devicePixelRatio))),
    );
    if (buffer && size === canvas.width) return;
    canvas.width = size;
    canvas.height = Math.round((size * height) / width);
    buffer = ctx.createImageData(canvas.width, canvas.height);
    raster = createSurface(buffer.data, canvas.width, canvas.height);
    ctx.setTransform(size / width, 0, 0, size / width, 0, 0);
    paint(0);
  };
  const paint = (blink) => {
    const { edges, path } = body.shape;
    target.setAttribute("d", path);
    raster(edges);
    ctx.putImageData(buffer, 0, 0);
    drawEyes(ctx, body, blink);
    shadow.style.transform =
      "translateX(" +
      (body.x.value / width) * 100 +
      "%) scale(" +
      (1 + 0.1 * body.press.value + 0.05 * Math.sin(body.breath)) +
      ")";
    shadow.style.opacity = String(0.8 + 0.2 * body.press.value - 0.17 * body.awake.value);
  };
  function animate(now) {
    frame = 0;
    if (!active || document.hidden || reduce.matches) return;
    const seconds = Math.min(0.048, (now - previous) / 1000);
    // Idle frames may be coalesced. Short fixed substeps stabilize spring integration.
    if (
      seconds > 0.025 ||
      body.over ||
      drag ||
      Math.abs(body.press.speed) > 0.01 ||
      Math.abs(body.gazeX.speed) + Math.abs(body.gazeY.speed) > 0.04
    ) {
      previous = now;
      const steps = Math.ceil(seconds * 120);
      for (let k = 0; k < steps; k++) body.tick(seconds / steps);
      const since = now - nextBlink;
      const blink = since > 0 && since < 160 ? Math.sin((since * Math.PI) / 160) : 0;
      if (since > 160) nextBlink = now + 2900 + Math.random() * 3200;
      paint(blink);
    }
    frame = requestAnimationFrame(animate);
  }
  const run = () => {
    if (!frame && active && !document.hidden && !reduce.matches) {
      previous = performance.now();
      frame = requestAnimationFrame(animate);
    }
  };
  function coords(e) {
    const box = host.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width) * width, ((e.clientY - box.top) / box.height) * height];
  }
  const finish = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const decay = Math.exp(-Math.max(0, e.timeStamp - drag.time - 32) / 58);
    body.release(drag.vx * decay, drag.vy * decay);
    drag = null;
    if (target.hasPointerCapture(e.pointerId)) target.releasePointerCapture(e.pointerId);
    if (e.pointerType === "touch") {
      body.over = false;
      body.look = [0, 0];
    }
    host.classList.remove("pressed");
  };
  function move(e) {
    if (!active || !e.isPrimary || reduce.matches) return;
    if (e.pointerType === "touch" && !drag) return;
    const [x, y] = coords(e);
    body.look = [Math.tanh((x - 280) / 190), Math.tanh((y - 220) / 170)];
    if (!drag || e.pointerId !== drag.id) return;
    const dt = Math.max(8, e.timeStamp - drag.time) / 1000;
    drag.vx = 0.35 * drag.vx + (0.65 * (x - drag.x)) / dt;
    drag.vy = 0.35 * drag.vy + (0.65 * (y - drag.y)) / dt;
    Object.assign(drag, { time: e.timeStamp, x, y });
    body.stretch(x - drag.startX, y - drag.startY);
  }
  target.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary || drag || body.key) return;
    const [x, y] = coords(e);
    drag = { id: e.pointerId, x, y, startX: x, startY: y, vx: 0, vy: 0, time: e.timeStamp };
    target.setPointerCapture(e.pointerId);
    host.classList.add("pressed");
    body.grab(x, y);
    body.over = true;
  });
  target.addEventListener("pointerenter", () => (body.over = true));
  target.addEventListener("pointerleave", () => {
    body.over = false;
  });
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    target.addEventListener(name, finish);
  window.addEventListener("pointermove", move, { passive: true });
  const key = (e) => e.key === "Enter" || e.key === " ";
  const keyUp = () => {
    if (body.key) {
      body.release();
      host.classList.remove("pressed");
    }
  };
  target.addEventListener("keydown", (e) => {
    if (!key(e)) return;
    e.preventDefault();
    if (e.repeat || drag) return;
    body.key = true;
    body.grab(270, 190);
    host.classList.add("pressed");
  });
  target.addEventListener("keyup", (e) => {
    if (key(e)) keyUp();
  });
  target.addEventListener("blur", keyUp);
  target.addEventListener("click", (e) => {
    if (e.detail === 0 && !body.held && !reduce.matches) {
      body.y.speed = -285;
      body.press.speed = 4;
    }
  });
  const clear = () => {
    body.over = false;
    body.look = [0, 0];
    if (drag) finish({ pointerId: drag.id, timeStamp: performance.now() });
    keyUp();
  };
  window.addEventListener("blur", clear);
  document.documentElement.addEventListener("pointerleave", () => {
    if (!drag) body.look = [0, 0];
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? clear() : run()));
  let last = scrollY;
  window.addEventListener(
    "scroll",
    () => {
      if (active && !reduce.matches) body.scroll = limit((scrollY - last) * 0.004, 0.09);
      last = scrollY;
    },
    { passive: true },
  );
  reduce.addEventListener("change", () => {
    clear();
    if (reduce.matches) {
      Object.assign(body, new SoftBody());
      paint(0);
    } else run();
  });
  relayout();
  new ResizeObserver(relayout).observe(host);
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) run();
    else clear();
  }).observe(host);
  host.querySelector("img").hidden = true;
  canvas.hidden = false;
}
if (typeof document !== "undefined")
  for (const host of document.querySelectorAll(".mascot")) mountClute(host);
