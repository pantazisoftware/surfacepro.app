/*
 * The walk map's terrain as a solid model: the layers of /app/terrain.webp stacked to their real height and drawn with
 * WebGL, so the camera can start near the ground and rise until it looks straight down. From there, with no perspective
 * left, the model and the flat picture are the same image.
 */
export const LAND = { w: 1600, h: 1000 };
/** One layer is 10 ft; the drawing has 0.25 m to a unit. */
export const LAYER_FT = 10;
export const LAYER = (LAYER_FT * 0.3048) / 0.25;
const LOWEST = 0.12;
const STEP = 0.075;
const BASE = 34;

const hills = [[380, 300, 260, 1], [1180, 250, 330, 1.25], [860, 760, 300, 0.9], [1500, 840, 240, 0.8], [60, 860, 260, 0.7], [700, 120, 170, 0.45]];
/** The same field the picture was made from. */
function field(x: number, y: number) {
  let v = 0.05 * Math.sin(x / 150) * Math.cos(y / 120) + 0.018 * Math.sin(x / 61 + y / 83) + 0.012 * Math.sin(x / 37 - y / 49);
  for (const [cx, cy, r, h] of hills) v += h * Math.exp(-((x - cx) ** 2 / (1.5 * r * r) + (y - cy) ** 2 / (r * r)));
  return v;
}

/** How many layers lie under a spot, and how high its surface is. */
export const layersAt = (x: number, y: number) => Math.max(0, Math.floor((field(x, y) - LOWEST) / STEP) + 1);
/** The smooth ground just over the steps, so a line laid on it bends with the hills instead of stumbling over every layer. */
export const groundAt = (x: number, y: number) => Math.max(0, (field(x, y) - LOWEST) / STEP + 1) * LAYER;

/** `tilt` and `yaw` in radians, 0 is straight down; `lens` is the strength of the perspective; shifts are in pixels. */
export type View = { tilt: number; yaw: number; zoom: number; lens: number; dy: number; lit: number };
export type Size = { w: number; h: number };
const cover = ({ w, h }: Size) => Math.max(w / LAND.w, h / LAND.h);

/** Where a point of the model lands on the stage, in pixels. The shader does the same. */
export function project(view: View, size: Size, x: number, y: number, z: number): [number, number] {
  const [px, py] = [x - LAND.w / 2, y - LAND.h / 2];
  const [cy, sy, ct, st] = [Math.cos(view.yaw), Math.sin(view.yaw), Math.cos(view.tilt), Math.sin(view.tilt)];
  const across = px * cy - py * sy;
  const back = px * sy + py * cy;
  const s = (cover(size) * view.zoom) / (1 - (back * st + z * ct) * view.lens);
  return [size.w / 2 + across * s, size.h / 2 + view.dy + (back * ct - z * st) * s];
}
/** From pixels on the finished map to the terrain's own units. */
export const locate = (size: Size, px: number, py: number): [number, number] => [LAND.w / 2 + (px - size.w / 2) / cover(size), LAND.h / 2 + (py - size.h / 2) / cover(size)];

export const RAD = Math.PI / 180;
/** Length of the rise, in milliseconds, and of the stems the pins stand on. */
export const RISE = 6200;
export const STEM = 70;
export const clamp = (v: number) => Math.min(1, Math.max(0, v));
const glide = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** The camera's way up: low and close to the ground at 0, straight down on the finished map at 1. */
export function camera(t: number, size: Size, layers: number): View {
  // A slow start leaves time to read the altitudes.
  const left = 1 - glide(clamp(t) ** 1.3);
  const low = size.w < 640 ? 1.25 : 0.76;
  const zoom = Math.min(1, (size.w / 1600 / Math.max(size.w / 1600, size.h / 1000)) * low);
  return {
    tilt: 78 * RAD * left,
    yaw: -20 * RAD * left,
    zoom: 1 - (1 - zoom) * left,
    lens: left / 2600,
    // Halfway up, the hilltops lean toward the top edge: lower the view to keep them inside, most of all on a wide, short stage.
    dy: size.h * (0.05 * left + Math.min(0.18, (0.06 * size.w) / size.h) * 4 * left * (1 - left)),
    lit: ((t * RISE - 250) / 1900) * (layers + 2),
  };
}

const VIEW = `
uniform vec4 uTurn; uniform vec2 uScale; uniform float uLens, uShift;
vec4 place(vec3 p) {
  vec2 q = p.xy - vec2(${LAND.w / 2}., ${LAND.h / 2}.);
  q = vec2(q.x * uTurn.x - q.y * uTurn.y, q.x * uTurn.y + q.y * uTurn.x);
  float near = q.y * uTurn.w + p.z * uTurn.z, w = 1. - near * uLens;
  return vec4(q.x * uScale.x, (p.z * uTurn.w - q.y * uTurn.z) * uScale.y - uShift * w, -near / 3000., w);
}`;
const HEAD = "#version 300 es\nprecision highp float;\n";
const shaders = {
  top: [`${HEAD}in vec2 aSpot; uniform float uZ; out vec2 vSpot; ${VIEW} void main() { vSpot = aSpot; gl_Position = place(vec3(aSpot, uZ)); }`,
    `${HEAD}in vec2 vSpot; uniform sampler2D uMap; uniform highp sampler2D uField; uniform vec2 uGrid; uniform float uLevel, uGlow; out vec4 color;
    void main() {
      vec2 uv = vSpot / vec2(${LAND.w}., ${LAND.h}.);
      // Near an edge the height is read exactly: filtered textures are too coarse for the flat hilltops.
      vec2 g = uv * (uGrid - 1.), k = fract(g); ivec2 c0 = ivec2(g), c1 = min(c0 + 1, ivec2(uGrid) - 1);
      float v = texelFetch(uField, c0, 0).r, far = v - uLevel;
      if (abs(far) < .15) v = mix(mix(v, texelFetch(uField, ivec2(c1.x, c0.y), 0).r, k.x), mix(texelFetch(uField, ivec2(c0.x, c1.y), 0).r, texelFetch(uField, c1, 0).r, k.x), k.y);
      float slope = fwidth(v), edge = abs(far) < .15 ? (v - uLevel) / max(slope, 1e-7) : far * 1e3, a = clamp(edge + .5, 0., 1.);
      if (a <= 0.) discard;
      vec3 c = texture(uMap, uv).rgb;
      color = vec4(mix(c, vec3(1), uGlow * (.16 + .84 * (1. - smoothstep(1., 5., edge)))), a);
    }`],
  wall: [`${HEAD}in vec3 aSpot; in vec4 aSide; uniform vec3 uTint[24]; uniform float uGlows[24]; out vec3 vColor; ${VIEW}
    void main() {
      int n = int(aSide.w);
      float light = .8 - .2 * dot(aSide.xy, vec2(.63, .78));
      vColor = mix(uTint[n] * light * mix(.74, 1., aSide.z), vec3(1), uGlows[n] * .9);
      gl_Position = place(aSpot);
    }`, `${HEAD}in vec3 vColor; out vec4 color; void main() { color = vec4(vColor, 1); }`],
  shadow: [`${HEAD}in vec2 aSpot; out vec2 vSpot; ${VIEW} void main() { vSpot = (aSpot - vec2(${LAND.w / 2}., ${LAND.h / 2}.)) * 1.8; gl_Position = place(vec3(vSpot + vec2(${LAND.w / 2}., ${LAND.h / 2}.), -${BASE}.)); }`,
    `${HEAD}in vec2 vSpot; out vec4 color; void main() { vec2 d = max(abs(vSpot - vec2(14, 26)) - vec2(${LAND.w / 2 - 30}., ${LAND.h / 2 - 30}.), 0.); float a = .42 * exp(-dot(d, d) / 9000.); color = vec4(vec3(.13, .16, .1) * a, a); }`],
};

/** Green in the valleys, through sand, to brown tops: the picture's own colors. */
const stops: [number, number[]][] = [[0, [112, 148, 108]], [0.2, [139, 170, 124]], [0.4, [176, 195, 146]], [0.56, [213, 208, 168]], [0.7, [208, 184, 143]], [0.85, [182, 148, 111]], [1, [150, 115, 84]]];
function tint(n: number) {
  const t = Math.min(1, n / 17);
  const i = Math.max(1, stops.findIndex(([at]) => at >= t));
  const [[a, from], [b, to]] = [stops[i - 1], stops[i]];
  return from.map((v, j) => (v + ((to[j] - v) * (t - a)) / (b - a)) / 255);
}

const CELL = 5;
const [COLS, ROWS] = [LAND.w / CELL + 1, LAND.h / CELL + 1];

/** The upright faces: every layer's outline, and the cut sides of the block. x, y, z, facing x, facing y, height in the face, layer. */
function walls(grid: Float32Array) {
  const v: number[] = [];
  const face = (ax: number, ay: number, bx: number, by: number, nx: number, ny: number, low: number, high: number, n: number) =>
    v.push(ax, ay, low, nx, ny, 0, n, bx, by, low, nx, ny, 0, n, bx, by, high, nx, ny, 1, n, ax, ay, high, nx, ny, 1, n);
  for (let r = 0; r < ROWS - 1; r++) for (let c = 0; c < COLS - 1; c++) {
    const i = r * COLS + c;
    const q = [grid[i], grid[i + 1], grid[i + COLS + 1], grid[i + COLS]];
    const lowest = Math.max(0, Math.ceil((Math.min(...q) - LOWEST) / STEP));
    const highest = Math.floor((Math.max(...q) - LOWEST) / STEP);
    for (let n = lowest; n <= highest; n++) {
      const level = LOWEST + n * STEP;
      const cut: number[] = [];
      for (let e = 0; e < 4; e++) {
        const [a, b] = [q[e], q[(e + 1) % 4]];
        if (a >= level === b >= level) continue;
        const t = (level - a) / (b - a);
        cut.push((c + [t, 1, 1 - t, 0][e]) * CELL, (r + [0, t, 1, 1 - t][e]) * CELL);
      }
      const [gx, gy] = [q[0] + q[3] - q[1] - q[2], q[0] + q[1] - q[2] - q[3]];
      const g = Math.hypot(gx, gy) || 1;
      for (let k = 0; k + 3 < cut.length; k += 4) face(cut[k], cut[k + 1], cut[k + 2], cut[k + 3], gx / g, gy / g, n * LAYER, (n + 1) * LAYER, n + 1);
    }
  }
  const side = (ax: number, ay: number, bx: number, by: number, nx: number, ny: number) => {
    face(ax, ay, bx, by, nx, ny, -BASE, 0, 0);
    const count = Math.round(Math.hypot(bx - ax, by - ay) / CELL);
    const spot = (t: number) => [ax + (bx - ax) * t, ay + (by - ay) * t];
    for (let k = 0; k < count; k++) {
      let [s, e] = [k / count, (k + 1) / count];
      const [a, b] = [spot(s), spot(e)].map(([x, y]) => grid[Math.round(y / CELL) * COLS + Math.round(x / CELL)]);
      const [s0, e0] = [s, e];
      for (let n = 0; LOWEST + n * STEP <= Math.max(a, b); n++) {
        const t = (LOWEST + n * STEP - a) / (b - a);
        [s, e] = [a < LOWEST + n * STEP ? s0 + (e0 - s0) * t : s0, b < LOWEST + n * STEP ? s0 + (e0 - s0) * t : e0];
        const [p, o] = [spot(s), spot(e)];
        face(p[0], p[1], o[0], o[1], nx, ny, n * LAYER, (n + 1) * LAYER, n + 1);
      }
    }
  };
  side(0, LAND.h, LAND.w, LAND.h, 0, 1);
  side(0, 0, 0, LAND.h, -1, 0);
  side(LAND.w, 0, LAND.w, LAND.h, 1, 0);
  side(0, 0, LAND.w, 0, 0, -1);
  return new Float32Array(v);
}

/** Null when the browser can't draw it; the map then stays flat. */
export function createRelief(canvas: HTMLCanvasElement, picture: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, powerPreference: "high-performance" });
  if (!gl || gl.isContextLost()) return null;

  const programs = Object.fromEntries(Object.entries(shaders).map(([name, sources]) => {
    const program = gl.createProgram();
    sources.forEach((source, i) => {
      const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.bindAttribLocation(program, 0, "aSpot");
    gl.bindAttribLocation(program, 1, "aSide");
    gl.linkProgram(program);
    const at: Record<string, WebGLUniformLocation | null> = {};
    const set = (uniform: string) => (at[uniform] ??= gl.getUniformLocation(program, uniform));
    return [name, { program, set }];
  }));
  if (Object.values(programs).some(({ program }) => !gl.getProgramParameter(program, gl.LINK_STATUS))) return null;

  const grid = new Float32Array(COLS * ROWS);
  let most = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) most = Math.max(most, (grid[r * COLS + c] = field(c * CELL, r * CELL)));
  const layers = Math.floor((most - LOWEST) / STEP) + 1;

  const texture = (unit: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  };
  texture(0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
  if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  texture(1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, COLS, ROWS, 0, gl.RED, gl.FLOAT, grid);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);

  const array = (data: Float32Array, sizes: number[]) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const stride = sizes.reduce((a, b) => a + b) * 4;
    sizes.forEach((size, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride, i ? sizes[0] * 4 : 0);
    });
    return vao;
  };
  const sheet = array(new Float32Array([0, 0, LAND.w, 0, 0, LAND.h, LAND.w, LAND.h]), [2]);
  const sides = walls(grid);
  const upright = array(sides, [3, 4]);
  const faces = sides.length / 28;
  const index = new Uint32Array(faces * 6);
  for (let i = 0; i < faces; i++) index.set([0, 1, 2, 0, 2, 3].map((k) => i * 4 + k), i * 6);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  const tints = new Float32Array(72);
  for (let n = 0; n < 24; n++) tints.set(tint(n), n * 3);

  return {
    layers,
    draw(view: View, size: Size) {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const [w, h] = [Math.round(size.w * ratio), Math.round(size.h * ratio)];
      if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const s = cover(size) * view.zoom;
      const pick = (name: string) => {
        const { program, set } = programs[name];
        gl.useProgram(program);
        gl.uniform4f(set("uTurn"), Math.cos(view.yaw), Math.sin(view.yaw), Math.cos(view.tilt), Math.sin(view.tilt));
        gl.uniform2f(set("uScale"), (2 * s) / size.w, (2 * s) / size.h);
        gl.uniform1f(set("uLens"), view.lens);
        gl.uniform1f(set("uShift"), (2 * view.dy) / size.h);
        return set;
      };
      // A layer glows as the light climbs past it.
      const glow = (n: number) => Math.exp(-(((n - view.lit) / 0.75) ** 2));

      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendEquation(gl.FUNC_ADD);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      pick("shadow");
      gl.bindVertexArray(sheet);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.disable(gl.BLEND);
      let set = pick("wall");
      gl.uniform3fv(set("uTint"), tints);
      gl.uniform1fv(set("uGlows"), Float32Array.from({ length: 24 }, (_, n) => (n ? glow(n) : 0)));
      gl.bindVertexArray(upright);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);

      // Tops, lowest first. Their edges are smoothed by coverage; the picture underneath keeps the pixel solid.
      gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.BLEND);
      gl.blendEquationSeparate(gl.FUNC_ADD, gl.MAX);
      gl.blendFunc(gl.ONE, gl.ZERO);
      set = pick("top");
      gl.uniform1i(set("uMap"), 0);
      gl.uniform1i(set("uField"), 1);
      gl.uniform2f(set("uGrid"), COLS, ROWS);
      gl.bindVertexArray(sheet);
      for (let n = 0; n <= layers; n++) {
        gl.uniform1f(set("uZ"), n * LAYER);
        gl.uniform1f(set("uLevel"), n ? LOWEST + (n - 1) * STEP : -9);
        gl.uniform1f(set("uGlow"), n ? glow(n) : 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    },
    dispose: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}
