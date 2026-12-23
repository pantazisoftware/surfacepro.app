import { contains, type Pos, type Shape } from "./shapes";

/** The standard map of OpenStreetMap. Its rules: name the source on the map, fetch only what is on screen, and keep the browser's cache. */
const tileUrl = (z: number, x: number, y: number) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
const TILE = 256;
const DEEPEST = 19;
/** Closest and furthest view, as powers of two of the whole world in one tile. */
const [NEAR, FAR] = [22, 1];
const palette = ["#0071e3", "#e8590c", "#2b8a3e", "#9c36b5", "#c92a2a", "#0c8599", "#e67700", "#5f3dc4"];

export type MapText = { name: string; size: string };
type Path = { points: Float64Array; closed: boolean; area: number };
type Item = {
  index: number;
  color: string;
  paths: Path[];
  dots: [number, number][];
  box: [x0: number, y0: number, x1: number, y1: number];
  /** Where the name goes. */
  spot: [number, number];
};
type View = { x: number; y: number; zoom: number };

/** The world as a square from 0 to 1, the way web maps are drawn. */
const world = ([lon, lat]: Pos): [number, number] => {
  const s = Math.sin((Math.max(-85.0511, Math.min(85.0511, lat)) * Math.PI) / 180);
  return [(lon + 180) / 360, 0.5 - Math.atanh(s) / (2 * Math.PI)];
};
const place = (x: number, y: number): Pos => [x * 360 - 180, (Math.atan(Math.sinh((0.5 - y) * 2 * Math.PI)) * 180) / Math.PI];
const ease = (t: number) => 1 - (1 - t) ** 3;

export const colorOf = (s: Shape, i: number) => {
  // Very light colors do not show on a light map.
  const light = s.color && [1, 3, 5].reduce((sum, at, n) => sum + parseInt(s.color!.slice(at, at + 2), 16) * [0.299, 0.587, 0.114][n], 0) > 205;
  return s.color && !light ? s.color : palette[i % palette.length];
};

/** How much wider than high a label is. */
const LABEL = 2.3;

/** A point inside an area, for its label: the middle, or the roomiest place if the middle is outside or close to a hole. */
function middle(paths: Path[]): [number, number] {
  const [ring, ...holes] = paths.map(({ points }) => Array.from({ length: points.length / 2 }, (_, i) => [points[i * 2], points[i * 2 + 1]]));
  let [sum, cx, cy] = [0, 0, 0];
  const [ox, oy] = ring[0];
  ring.forEach(([x, y], i) => {
    const [nx, ny] = ring[(i + 1) % ring.length];
    const cross = (x - ox) * (ny - oy) - (nx - ox) * (y - oy);
    sum += cross;
    cx += (x + nx - 2 * ox) * cross;
    cy += (y + ny - 2 * oy) * cross;
  });
  const center: [number, number] = sum ? [ox + cx / (3 * sum), oy + cy / (3 * sum)] : [ox, oy];
  if (contains(ring, ...center) && !holes.length) return center;
  // Long outlines are thinned out: the label needs no more than their rough form.
  const rings = [ring, ...holes.slice(0, 12)].map((r) => r.filter((_, i) => i % Math.ceil(r.length / 90) === 0));
  const [xs, ys] = [rings[0].map((p) => p[0]), rings[0].map((p) => p[1])];
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  let best = { room: 0, at: center };
  for (let row = 1; row < 20; row++) for (let column = 1; column < 20; column++) {
    const [x, y] = [x0 + ((x1 - x0) * column) / 20, y0 + ((y1 - y0) * row) / 20];
    if (!contains(rings[0], x, y) || rings.slice(1).some((r) => contains(r, x, y))) continue;
    let room = Infinity;
    for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [ax, ay, bx, by] = [(r[j][0] - x) / LABEL, r[j][1] - y, (r[i][0] - x) / LABEL, r[i][1] - y];
      const t = Math.max(0, Math.min(1, -(ax * (bx - ax) + ay * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
      room = Math.min(room, Math.hypot(ax + (bx - ax) * t, ay + (by - ay) * t));
    }
    if (room > best.room) best = { room, at: [x, y] };
  }
  return best.at;
}

function toItem(s: Shape, index: number): Item {
  const path = (line: Pos[], closed: boolean, area: number): Path => {
    const points = new Float64Array(line.length * 2);
    let last = line[0][0];
    line.forEach(([lon, lat], i) => {
      // Across the 180th meridian the line goes on instead of jumping around the world.
      last = lon - 360 * Math.round((lon - last) / 360);
      points.set(world([last, lat]), i * 2);
    });
    return { points, closed, area };
  };
  const paths = [...s.areas.flatMap((a, n) => a.map((ring) => path(ring, true, n))), ...s.lines.map((l) => path(l, false, -1))];
  const dots = s.points.map(world);
  const box: Item["box"] = [Infinity, Infinity, -Infinity, -Infinity];
  const add = (x: number, y: number) => {
    box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y);
  };
  paths.forEach(({ points }) => { for (let i = 0; i < points.length; i += 2) add(points[i], points[i + 1]); });
  dots.forEach((d) => add(...d));
  const half = paths[0] && Math.floor(paths[0].points.length / 4) * 2;
  const spot: [number, number] = s.areas.length ? middle(paths.filter((p) => p.area === 0)) : paths.length ? [paths[0].points[half], paths[0].points[half + 1]] : dots[0];
  return { index, color: colorOf(s, index), paths, dots, box, spot };
}

/**
 * A map that draws shapes on a canvas, over map tiles when it is asked to. One finger or the mouse moves it, two fingers or
 * the wheel zoom. The wheel belongs to the page until the map has been pressed, so scrolling past never gets caught.
 */
export class MapView {
  private items: Item[] = [];
  private view: View = { x: 0.5, y: 0.5, zoom: 2 };
  private picked: number | undefined;
  private tiles = new Map<string, HTMLImageElement>();
  private online = false;
  private frame = 0;
  /** The zoom a flight ends at. Levels it only passes are not fetched. */
  private goal: number | undefined;
  private motion = 0;
  private fingers = new Map<number, { x: number; y: number }>();
  private active = false;
  private moved = 0;
  private speed = { x: 0, y: 0, at: 0 };
  private resizer: ResizeObserver;
  private canvas: HTMLCanvasElement;
  private ground: HTMLElement;
  private stop = new AbortController();
  /** Space that something else covers: top, right, bottom, left. */
  cover: () => [number, number, number, number] = () => [0, 0, 0, 0];
  text: (index: number) => MapText = () => ({ name: "", size: "" });
  side: (a: Pos, b: Pos) => string = () => "";
  onPick: (index: number | undefined) => void = () => {};

  constructor(private root: HTMLElement, private still = false) {
    this.ground = root.querySelector<HTMLElement>("[data-tiles]")!;
    this.canvas = root.querySelector("canvas")!;
    this.resizer = new ResizeObserver(() => { if (!this.active) this.fit(this.picked, false); this.draw(); });
    this.resizer.observe(root);
    if (still) return;
    const on = <K extends keyof HTMLElementEventMap>(name: K, run: (e: HTMLElementEventMap[K]) => void) => root.addEventListener(name, run, { signal: this.stop.signal, passive: false });
    on("pointerdown", (e) => this.down(e));
    on("pointermove", (e) => this.drag(e));
    on("pointerup", (e) => this.up(e));
    on("pointercancel", (e) => this.up(e, true));
    on("pointerleave", (e) => { if (e.pointerType === "mouse" && !this.fingers.size) this.root.removeAttribute("data-wheel"); });
    on("wheel", (e) => this.wheel(e));
    on("dblclick", (e) => { if (this.own(e)) this.zoomAt(1, this.place(e), true); });
    on("keydown", (e) => this.key(e));
  }

  destroy() {
    this.stop.abort();
    this.resizer.disconnect();
    cancelAnimationFrame(this.frame);
    cancelAnimationFrame(this.motion);
    this.tiles.forEach((t) => t.remove());
  }

  set(shapes: Shape[]) {
    this.items = shapes.map(toItem);
    this.picked = undefined;
    this.active = false;
    this.fit(undefined, false);
  }

  setOnline(online: boolean) {
    this.online = online;
    this.draw();
  }

  pick(index: number | undefined, go: boolean) {
    if (index === this.picked && !go) return;
    this.picked = index;
    if (go) this.fit(index, true);
    this.draw();
  }

  zoom(by: number) {
    const [t, r, b, l] = this.cover();
    this.zoomAt(by, { x: l + (this.width - l - r) / 2, y: t + (this.height - t - b) / 2 }, true);
  }

  /** Shows one shape, or all of them. */
  fit(index: number | undefined, animate: boolean) {
    const boxes = (index === undefined ? this.items : [this.items[index]]).map((i) => i.box);
    if (!boxes.length || !this.width) return;
    const [x0, y0] = [Math.min(...boxes.slice(0, 5e4).map((b) => b[0])), Math.min(...boxes.slice(0, 5e4).map((b) => b[1]))];
    const [x1, y1] = [Math.max(...boxes.slice(0, 5e4).map((b) => b[2])), Math.max(...boxes.slice(0, 5e4).map((b) => b[3]))];
    const [t, r, b, l] = this.cover();
    const pad = Math.min(56, this.width / 9);
    const [w, h] = [Math.max(60, this.width - l - r - pad * 2), Math.max(60, this.height - t - b - pad * 2)];
    const zoom = Math.max(FAR, Math.min(17.5, Math.log2(Math.min(w / Math.max(x1 - x0, 1e-9), h / Math.max(y1 - y0, 1e-9)) / TILE)));
    const scale = TILE * 2 ** zoom;
    this.go({ x: (x0 + x1) / 2 + (r - l) / 2 / scale, y: (y0 + y1) / 2 + (b - t) / 2 / scale, zoom }, animate);
  }

  private get width() { return this.root.clientWidth; }
  private get height() { return this.root.clientHeight; }
  private place = (e: MouseEvent) => { const box = this.root.getBoundingClientRect(); return { x: e.clientX - box.left, y: e.clientY - box.top }; };
  /** Buttons and lists on top of the map keep their own clicks. */
  private own = (e: Event) => e.target === this.canvas || e.target === this.root;

  private go(to: View, animate: boolean) {
    cancelAnimationFrame(this.motion);
    this.goal = undefined;
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.view = to;
      return this.draw();
    }
    const from = { ...this.view };
    this.goal = to.zoom;
    let start = 0;
    const step = (time: number) => {
      start ||= time;
      const t = ease(Math.min(1, (time - start) / 520));
      const zoom = from.zoom + (to.zoom - from.zoom) * t;
      // While the scale changes, the ground has to move with it, or the view would swing past its goal.
      const change = 2 ** to.zoom - 2 ** from.zoom;
      const share = Math.abs(to.zoom - from.zoom) < 0.01 ? t : ((2 ** zoom - 2 ** from.zoom) / change) * 2 ** (to.zoom - zoom);
      this.view = { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share, zoom };
      if (t < 1) this.motion = requestAnimationFrame(step);
      else this.goal = undefined;
      this.draw();
    };
    this.motion = requestAnimationFrame(step);
  }

  private zoomAt(by: number, at: { x: number; y: number }, animate: boolean) {
    const zoom = Math.max(FAR, Math.min(NEAR, this.view.zoom + by));
    const [before, after] = [TILE * 2 ** this.view.zoom, TILE * 2 ** zoom];
    const [dx, dy] = [at.x - this.width / 2, at.y - this.height / 2];
    this.active = true;
    this.go({ x: this.view.x + dx / before - dx / after, y: this.view.y + dy / before - dy / after, zoom }, animate);
  }

  private down(e: PointerEvent) {
    if (!this.own(e) || e.button) return;
    cancelAnimationFrame(this.motion);
    this.goal = undefined;
    this.root.setPointerCapture(e.pointerId);
    this.fingers.set(e.pointerId, this.place(e));
    this.moved = this.fingers.size > 1 ? 99 : 0;
    this.speed = { x: 0, y: 0, at: e.timeStamp };
    this.active = true;
    this.root.dataset.wheel = "true";
  }

  private drag(e: PointerEvent) {
    const last = this.fingers.get(e.pointerId);
    if (!last) return;
    const now = this.place(e);
    const other = [...this.fingers].find(([id]) => id !== e.pointerId)?.[1];
    this.fingers.set(e.pointerId, now);
    const [dx, dy] = [now.x - last.x, now.y - last.y];
    this.moved += Math.hypot(dx, dy);
    if (this.moved < 4) return;
    const scale = TILE * 2 ** this.view.zoom;
    if (other) {
      const by = Math.log2(Math.max(8, Math.hypot(now.x - other.x, now.y - other.y)) / Math.max(8, Math.hypot(last.x - other.x, last.y - other.y)));
      this.view = { ...this.view, x: this.view.x - dx / 2 / scale, y: this.view.y - dy / 2 / scale };
      this.zoomAt(by, { x: (now.x + other.x) / 2, y: (now.y + other.y) / 2 }, false);
      return;
    }
    const dt = Math.max(1, e.timeStamp - this.speed.at);
    const mix = Math.min(1, dt / 40);
    this.speed = { x: this.speed.x * (1 - mix) + (dx / dt) * mix, y: this.speed.y * (1 - mix) + (dy / dt) * mix, at: e.timeStamp };
    this.view = { ...this.view, x: this.view.x - dx / scale, y: this.view.y - dy / scale };
    this.root.dataset.drag = "true";
    this.draw();
  }

  private up(e: PointerEvent, cancelled = false) {
    if (!this.fingers.delete(e.pointerId)) return;
    delete this.root.dataset.drag;
    if (cancelled || this.fingers.size) return;
    if (this.moved < 4) {
      const index = this.find(this.place(e));
      if (index !== this.picked) this.onPick(index);
      return;
    }
    // Let go while moving, the map glides to a halt.
    let { x, y } = this.speed;
    if (e.timeStamp - this.speed.at > 60 || Math.hypot(x, y) < 0.15 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    const step = (time: number) => {
      const dt = last ? Math.min(40, time - last) : 16;
      last = time;
      const scale = TILE * 2 ** this.view.zoom;
      this.view = { ...this.view, x: this.view.x - (x * dt) / scale, y: this.view.y - (y * dt) / scale };
      [x, y] = [x, y].map((v) => v * Math.exp(-dt / 180));
      this.draw();
      if (Math.hypot(x, y) > 0.02) this.motion = requestAnimationFrame(step);
    };
    this.motion = requestAnimationFrame(step);
  }

  private wheel(e: WheelEvent) {
    // A pinch on a trackpad arrives as a wheel with the control key.
    if (!this.own(e) || !(e.ctrlKey || e.metaKey || this.root.dataset.wheel)) return;
    e.preventDefault();
    const size = e.deltaY * (e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 20 : 1);
    this.zoomAt(-Math.max(-0.6, Math.min(0.6, size / (e.ctrlKey ? 90 : 320))), this.place(e), false);
  }

  private key(e: KeyboardEvent) {
    if (e.target !== this.root || e.metaKey || e.ctrlKey || e.altKey) return;
    const move = { ArrowLeft: [-80, 0], ArrowRight: [80, 0], ArrowUp: [0, -80], ArrowDown: [0, 80] }[e.key];
    if (move) {
      const scale = TILE * 2 ** this.view.zoom;
      this.active = true;
      this.go({ ...this.view, x: this.view.x + move[0] / scale, y: this.view.y + move[1] / scale }, true);
    } else if (e.key === "+" || e.key === "=") this.zoom(1);
    else if (e.key === "-") this.zoom(-1);
    else return;
    e.preventDefault();
  }

  /** The shape under a finger: a place or a line close by, or else the smallest area around it. */
  private find({ x, y }: { x: number; y: number }) {
    const scale = TILE * 2 ** this.view.zoom;
    const [wx, wy] = [this.view.x + (x - this.width / 2) / scale, this.view.y + (y - this.height / 2) / scale];
    const reach = 14 / scale;
    let best: { index: number; score: number } | undefined;
    const offer = (index: number, score: number) => { if (!best || score < best.score) best = { index, score }; };
    for (const { index, box, dots, paths } of this.items) {
      if (wx < box[0] - reach || wx > box[2] + reach || wy < box[1] - reach || wy > box[3] + reach) continue;
      for (const [dx, dy] of dots) if (Math.hypot(dx - wx, dy - wy) < reach * 1.4) offer(index, -2);
      let inside = false;
      for (const { points: p, closed } of paths) {
        for (let i = closed ? 0 : 2, j = closed ? p.length - 2 : 0; i < p.length; j = i, i += 2) {
          const [ax, ay, bx, by] = [p[j], p[j + 1], p[i], p[i + 1]];
          const t = Math.max(0, Math.min(1, ((wx - ax) * (bx - ax) + (wy - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
          if (Math.hypot(ax + (bx - ax) * t - wx, ay + (by - ay) * t - wy) < reach / 2) offer(index, -1);
          if (closed && ay > wy !== by > wy && wx < ((bx - ax) * (wy - ay)) / (by - ay) + ax) inside = !inside;
        }
      }
      if (inside) offer(index, (box[2] - box[0]) * (box[3] - box[1]));
    }
    return best?.index;
  }

  /* ---------------------------------------------------------- Drawing */

  draw() {
    this.frame ||= requestAnimationFrame(() => {
      this.frame = 0;
      this.paint();
    });
  }

  private paint() {
    const [w, h] = [this.width, this.height];
    if (!w || !h) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
    }
    this.view.y = Math.max(0, Math.min(1, this.view.y));
    this.paintTiles(w, h, dpr);
    const c = this.canvas.getContext("2d")!;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    c.lineJoin = "round";
    c.lineCap = "round";
    const scale = TILE * 2 ** this.view.zoom;
    const px = (x: number) => (x - this.view.x) * scale + w / 2;
    const py = (y: number) => (y - this.view.y) * scale + h / 2;
    const seen = this.items.filter(({ box }) => px(box[2]) > -20 && px(box[0]) < w + 20 && py(box[3]) > -20 && py(box[1]) < h + 20);
    seen.sort((a, b) => Number(a.index === this.picked) - Number(b.index === this.picked));

    for (const item of seen) {
      const chosen = item.index === this.picked;
      const areas = new Path2D();
      const edges = new Path2D();
      for (const { points: p, closed } of item.paths) {
        const line = new Path2D();
        let [lx, ly] = [px(p[0]), py(p[1])];
        line.moveTo(lx, ly);
        for (let i = 2; i < p.length; i += 2) {
          const [x, y] = [px(p[i]), py(p[i + 1])];
          // Points closer than a pixel to the last one drawn do not show.
          if (i < p.length - 2 && Math.abs(x - lx) + Math.abs(y - ly) < 1) continue;
          line.lineTo(x, y);
          [lx, ly] = [x, y];
        }
        if (closed) {
          line.closePath();
          areas.addPath(line);
        }
        edges.addPath(line);
      }
      c.fillStyle = item.color;
      c.globalAlpha = chosen ? 0.34 : 0.2;
      c.fill(areas, "evenodd");
      c.globalAlpha = 1;
      if (item.paths.length) {
        c.strokeStyle = "#fff";
        c.lineWidth = chosen ? 7.5 : 5.5;
        c.stroke(edges);
        c.strokeStyle = item.color;
        c.lineWidth = chosen ? 4 : 2.75;
        c.stroke(edges);
      }
    }
    this.paintCorners(c, seen, px, py);
    if (!this.still) this.paintLabels(c, seen, px, py, w, h, scale);
  }

  private paintCorners(c: CanvasRenderingContext2D, seen: Item[], px: (v: number) => number, py: (v: number) => number) {
    const dot = (x: number, y: number, size: number, color: string) => {
      c.beginPath();
      c.arc(x, y, size, 0, 7);
      c.fillStyle = "#fff";
      c.fill();
      c.beginPath();
      c.arc(x, y, size - 2, 0, 7);
      c.fillStyle = color;
      c.fill();
    };
    for (const { index, color, paths, dots, box } of seen) {
      const chosen = index === this.picked;
      for (const { points: p } of paths) {
        const count = p.length / 2;
        const wide = Math.max(px(box[2]) - px(box[0]), py(box[3]) - py(box[1]));
        if (count > 120 || wide / count < (chosen ? 6 : 14)) continue;
        for (let i = 0; i < p.length; i += 2) dot(px(p[i]), py(p[i + 1]), chosen ? 6 : 5, color);
      }
      c.shadowColor = "rgb(20 30 12 / 0.35)";
      c.shadowBlur = 5;
      c.shadowOffsetY = 1.5;
      for (const [x, y] of dots) dot(px(x), py(y), chosen ? 9 : 7, color);
      c.shadowColor = "transparent";
    }
  }

  /** Names and sizes, the largest shapes first. One that would cover another is left out until there is room. */
  private paintLabels(c: CanvasRenderingContext2D, seen: Item[], px: (v: number) => number, py: (v: number) => number, w: number, h: number, scale: number) {
    const taken: [number, number, number, number][] = [];
    const font = getComputedStyle(this.root).fontFamily;
    const [t, r, b, l] = this.cover();
    const put = (lines: { text: string; size: number; color: string }[], x: number, y: number, pad: [number, number], [roomX, roomY] = [Infinity, Infinity]) => {
      const widths = lines.map((line) => { c.font = `600 ${line.size}px ${font}`; return c.measureText(line.text).width; });
      const [bw, bh] = [Math.max(...widths) + pad[0] * 2, lines.reduce((sum, line) => sum + line.size * 1.28, 0) + pad[1] * 2];
      const spot: [number, number, number, number] = [x - bw / 2, y - bh / 2, x + bw / 2, y + bh / 2];
      if (bw > roomX || bh > roomY) return;
      if (spot[0] < l + 6 || spot[1] < t + 6 || spot[2] > w - r - 6 || spot[3] > h - b - 6) return;
      if (taken.some((o) => spot[0] < o[2] + 5 && spot[2] > o[0] - 5 && spot[1] < o[3] + 5 && spot[3] > o[1] - 5)) return;
      taken.push(spot);
      c.shadowColor = "rgb(20 30 12 / 0.28)";
      c.shadowBlur = 10;
      c.shadowOffsetY = 3;
      c.fillStyle = "#fff";
      c.beginPath();
      c.roundRect(spot[0], spot[1], bw, bh, Math.min(10, bh / 2.6));
      c.fill();
      c.shadowColor = "transparent";
      c.textAlign = "center";
      c.textBaseline = "alphabetic";
      let at = spot[1] + pad[1];
      for (const line of lines) {
        c.font = `600 ${line.size}px ${font}`;
        c.fillStyle = line.color;
        c.fillText(line.text, x, at + line.size * 0.98);
        at += line.size * 1.28;
      }
    };
    const size = ({ box }: Item) => (box[2] - box[0] + box[3] - box[1]) * scale;
    // The chosen shape first, then areas, places and lines.
    const rank = (i: Item) => (i.index === this.picked ? 0 : i.paths[0]?.closed ? 1 : i.dots.length ? 2 : 3);
    const small = w < 520;
    const order = [...seen].sort((a, z) => rank(a) - rank(z) || size(z) - size(a)).slice(0, 400);
    for (const item of order) {
      const chosen = item.index === this.picked;
      const text = this.text(item.index);
      const cut = text.name.length > 30 ? `${text.name.slice(0, 29).trim()}…` : text.name;
      const lines = [...(text.size ? [{ text: text.size, size: small ? 13 : 15, color: "#1d1d1f" }] : []), ...(cut ? [{ text: cut, size: text.size ? (small ? 11 : 12) : 13, color: text.size ? "#6e6e73" : "#1d1d1f" }] : [])];
      if (!lines.length) continue;
      // Under a place, on a line, or inside an area that is large enough to carry it.
      if (item.dots.length && !item.paths.length) put(lines, px(item.spot[0]), py(item.spot[1]) + 14 + lines.length * 10, [9, 5]);
      else put(lines, px(item.spot[0]), py(item.spot[1]), small ? [8, 5] : [11, 7], chosen ? undefined : item.paths[0].closed ? [(item.box[2] - item.box[0]) * scale, (item.box[3] - item.box[1]) * scale * 0.6] : [size(item), Infinity]);
    }
    // The length of every side, for the chosen shape or the only one.
    const only = this.items.length === 1 ? this.items[0] : this.items[this.picked ?? -1];
    if (!only || !seen.includes(only)) return;
    for (const { points: p, closed } of only.paths) {
      if (p.length > 160) continue;
      for (let i = closed ? 0 : 2, j = closed ? p.length - 2 : 0; i < p.length; j = i, i += 2) {
        const [ax, ay, bx, by] = [px(p[j]), py(p[j + 1]), px(p[i]), py(p[i + 1])];
        if (Math.hypot(bx - ax, by - ay) < 62) continue;
        put([{ text: this.side(place(p[j], p[j + 1]), place(p[i], p[i + 1])), size: 12, color: "#1d1d1f" }], (ax + bx) / 2, (ay + by) / 2, [7, 3]);
      }
    }
  }

  private paintTiles(w: number, h: number, dpr: number) {
    if (!this.online) {
      this.tiles.forEach((t) => t.remove());
      this.tiles.clear();
      return;
    }
    const level = (zoom: number) => Math.max(0, Math.min(DEEPEST, Math.round(zoom + (dpr > 1.4 ? 0.35 : 0))));
    const z = level(this.view.zoom);
    const passing = this.goal !== undefined && level(this.goal) !== z;
    const size = TILE * 2 ** (this.view.zoom - z);
    const count = 2 ** z;
    const [cx, cy] = [this.view.x * count * size - w / 2, this.view.y * count * size - h / 2];
    const wanted = new Set<string>();
    for (let x = Math.floor(cx / size); x <= Math.floor((cx + w) / size); x++) {
      for (let y = Math.max(0, Math.floor(cy / size)); y <= Math.min(count - 1, Math.floor((cy + h) / size)); y++) wanted.add(`${z}/${x}/${y}`);
    }
    for (const key of wanted) {
      if (passing || this.tiles.has(key)) continue;
      const [, x, y] = key.split("/").map(Number);
      const img = new Image(TILE, TILE);
      img.alt = "";
      img.draggable = false;
      img.decoding = "async";
      img.onload = () => { img.dataset.on = "true"; this.draw(); };
      img.onerror = () => { img.dataset.failed = "true"; };
      img.src = tileUrl(z, ((x % count) + count) % count, y);
      this.tiles.set(key, img);
      this.ground.append(img);
    }
    // The old level stays below until the new one has arrived, so the map never flashes.
    const ready = [...wanted].every((key) => { const t = this.tiles.get(key); return t?.dataset.on || t?.dataset.failed; });
    this.tiles.forEach((img, key) => {
      const [tz, x, y] = key.split("/").map(Number);
      if (!wanted.has(key) && (tz === z || ready)) {
        img.remove();
        this.tiles.delete(key);
        return;
      }
      const s = TILE * 2 ** (this.view.zoom - tz);
      const [ox, oy] = [this.view.x * 2 ** tz * s - w / 2, this.view.y * 2 ** tz * s - h / 2];
      img.style.zIndex = tz === z ? "1" : "0";
      // Whole device pixels, and a hair larger, so no seams show between tiles.
      img.style.transform = `translate(${Math.round((x * s - ox) * dpr) / dpr}px,${Math.round((y * s - oy) * dpr) / dpr}px) scale(${(s + 1 / dpr) / TILE})`;
    });
  }
}
