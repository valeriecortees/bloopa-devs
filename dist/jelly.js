// Coordinates in Bloopa's local frame. Each point is an independent spring anchor.
export const width = 540,
  height = 430;
export const points = [
  [66, 260],
  [73, 231],
  [95, 205],
  [129, 191],
  [167, 180],
  [195, 159],
  [220, 127],
  [246, 99],
  [277, 80],
  [309, 72],
  [341, 74],
  [373, 86],
  [403, 110],
  [429, 146],
  [450, 189],
  [464, 236],
  [469, 284],
  [464, 326],
  [448, 351],
  [418, 364],
  [377, 365],
  [336, 357],
  [288, 344],
  [249, 341],
  [207, 348],
  [167, 350],
  [130, 343],
  [95, 323],
  [73, 293],
];
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// A periodic cubic spline drives both the silhouette and its exact pointer target.
export function contour(nodes) {
  let path = "M" + nodes[0].join(" ");
  const edges = [],
    N = nodes.length;
  for (let i = 0; i < N; i++) {
    const a = nodes[(i + N - 1) % N],
      b = nodes[i],
      c = nodes[(i + 1) % N],
      d = nodes[(i + 2) % N];
    const u = b[0] + (c[0] - a[0]) / 6,
      v = b[1] + (c[1] - a[1]) / 6;
    const q = c[0] - (d[0] - b[0]) / 6,
      r = c[1] - (d[1] - b[1]) / 6;
    path += "C" + [u, v, q, r, ...c].map((x) => x.toFixed(2)).join(" ");
    for (let j = 0; j < 14; j++) {
      const t = j / 14,
        s = 1 - t;
      edges.push([
        s * s * s * b[0] + 3 * s * s * t * u + 3 * s * t * t * q + t * t * t * c[0],
        s * s * s * b[1] + 3 * s * s * t * v + 3 * s * t * t * r + t * t * t * c[1],
      ]);
    }
  }
  return { path: path + "Z", edges };
}

// Material capture in normal space. Precompute the large light, window reflection,
// cool rim and warm bounce once, instead of evaluating every light at every pixel.
function material() {
  const colors = new Uint8ClampedArray(512 * 512 * 4);
  const gauss = (t, w) => Math.exp((-t * t) / (w * w));
  for (let j = 0; j < 512; j++)
    for (let i = 0; i < 512; i++) {
      let x = (i - 255.5) / 255.5,
        y = (j - 255.5) / 255.5;
      const len = Math.max(1, Math.sqrt(x * x + y * y));
      x /= len;
      y /= len;
      const z = Math.sqrt(Math.max(0, 1 - x * x - y * y));
      const offset = 4 * (j * 512 + i);
      const light = clamp(0.54 - 0.37 * x - 0.64 * y + 0.09 * z, 0, 1);
      const ambient = 0.57 * light + 0.43 * z;
      const edge = Math.pow(1 - z, 3);
      const floor = Math.pow(Math.max(0, y), 3);
      const windowLight = gauss(x + 0.34, 0.24) * gauss(y + 0.71 + 0.45 * (x + 0.34), 0.071);
      const strip = gauss(x - 0.82, 0.08) * gauss(y + 0.26, 0.37);
      const plume = gauss(x + 0.28, 0.52) * gauss(y + 0.55, 0.32);
      const shine = clamp(0.83 * windowLight + 0.18 * strip + 0.32 * plume + 0.55 * edge, 0, 1);
      const rim = gauss(z - 0.32, 0.15);
      const bounce = gauss(y - 0.78, 0.145) * gauss(x + 0.13, 0.7);
      const haze = gauss(z - 0.23, 0.22) * Math.max(0, x + 0.1);
      let red = 178 + 80 * ambient + 8 * floor + 26 * rim + 18 * bounce;
      let green = 150 + 101 * ambient + 18 * floor + 28 * rim + 21 * bounce + 12 * haze;
      let blue = 128 + 110 * ambient + 27 * floor + 33 * rim + 27 * bounce + 28 * haze;
      colors[offset] = red + (255 - red) * shine;
      colors[offset + 1] = green + (255 - green) * shine;
      colors[offset + 2] = blue + (255 - blue) * shine;
      colors[offset + 3] = 255;
    }
  return new Uint32Array(colors.buffer);
}
let palette;
export function createSurface(pixels, w, h) {
  palette ??= material();
  const rgba = new Uint32Array(pixels.buffer);
  const top = new Float32Array(w),
    base = new Float32Array(w),
    radius = new Float32Array(w),
    depth = new Float32Array(w);
  const scale = w / width;
  return (edges) => {
    top.fill(h);
    base.fill(0);
    rgba.fill(0);
    let left = w,
      right = -1;
    for (let n = 0; n < edges.length; n++) {
      const a = edges[n],
        b = edges[(n + 1) % edges.length];
      const x0 = a[0] * scale,
        x1 = b[0] * scale;
      const lo = Math.ceil(Math.min(x0, x1) - 0.5),
        hi = Math.floor(Math.max(x0, x1) - 0.5);
      if (x0 === x1) continue;
      for (let x = Math.max(0, lo); x <= Math.min(w - 1, hi); x++) {
        let y = scale * (a[1] + ((b[1] - a[1]) * (x + 0.5 - x0)) / (x1 - x0));
        top[x] = Math.min(top[x], y);
        base[x] = Math.max(base[x], y);
        left = Math.min(x, left);
        right = Math.max(x, right);
      }
    }
    // Inflate an elliptical cross section along the deformed spine of the wave.
    for (let x = left; x <= right; x++) {
      const r = (radius[x] = Math.max(0.01, (base[x] - top[x]) * 0.5));
      const side = (2 * x - left - right) / (right - left + 1);
      depth[x] = 0.57 * r + 0.37 * scale * 133 * Math.sqrt(1 - side * side);
    }
    for (let x = left; x <= right; x++) {
      const aa = Math.max(left, x - 2),
        bb = Math.min(right, x + 2);
      const inv = 1 / (bb - aa || 1);
      const dr = (radius[bb] - radius[aa]) * inv;
      const dc = (top[bb] - top[aa]) * inv + dr;
      const dz = (depth[bb] - depth[aa]) * inv;
      const r = radius[x],
        ratio = depth[x] / r;
      const first = Math.max(0, Math.floor(top[x])),
        last = Math.min(h - 1, Math.floor(base[x]));
      for (let y = first; y <= last; y++) {
        const t = clamp((y + 0.5 - top[x]) / r - 1, -1, 1);
        const ny = ratio * t,
          nz2 = 1 - t * t;
        const nx = -dz * nz2 - ny * (dc + dr * t);
        const f = 255.5 / Math.sqrt(nx * nx + ny * ny + nz2);
        const col = palette[((256 + ny * f) | 0) * 512 + ((256 + nx * f) | 0)];
        const pos = y * w + x;
        rgba[pos] = col;
        if (y === first || y === last) pixels[pos * 4 + 3] = 255 * Math.min(base[x] - y, y + 1 - top[x]);
      }
    }
  };
}
