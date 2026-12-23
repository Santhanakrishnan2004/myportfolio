/**
 * The landscape outside the train: Chennai, Tamil Nadu, the sea bridge, the world.
 * Everything is drawn on canvas in "units"; the rail is y = 0 and up is positive.
 */
type RGB = [number, number, number];
const hex = (h: string): RGB => {
  const v = parseInt(h.slice(1), 16);
  return [v >> 16, (v >> 8) & 255, v & 255];
};
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// Time of day: 0 dawn, 1 golden, 2 morning, 3 noon, 4 sunset, 5 night. [top, middle, horizon]
const SKY = [
  ["#f58f86", "#ffb98f", "#ffe3a6"],
  ["#ffb765", "#ffd68c", "#fff1bd"],
  ["#4fb3cf", "#9ad8d8", "#f3f3d2"],
  ["#2496c9", "#74c8e0", "#dff3e6"],
  ["#5a2a7d", "#d4477a", "#ffa24a"],
  ["#0a0e33", "#1c1f5c", "#4a3f8f"],
].map((s) => s.map(hex) as RGB[]);
const skyAt = (time: number, i: number) => {
  const k = Math.min(4, Math.floor(time));
  return mix(SKY[k][i], SKY[k + 1][i], clamp(time - k));
};
const NIGHT = hex("#1a1a55");
const DUSK = hex("#a8325e");

export const STOPS = [
  { x: 0, time: 0 }, // Chennai
  { x: 1150, time: 1.25 }, // college
  { x: 2250, time: 2.05 }, // IIT Madras
  { x: 3350, time: 2.85 }, // today
  { x: 4500, time: 3.3 }, // work
  { x: 5600, time: 3.75 }, // tools
  { x: 6900, time: 4.12 }, // about, on the sea bridge
  { x: 8350, time: 5 }, // world
];
const SEA = [6150, 7650];

export type View = { cam: number; time: number; size: number; clock: number };

export function drawSky(g: CanvasRenderingContext2D, W: number, H: number, v: View) {
  const s = g.createLinearGradient(0, 0, 0, H * (1 - v.size * 0.45));
  s.addColorStop(0, css(skyAt(v.time, 0)));
  s.addColorStop(0.55, css(skyAt(v.time, 1)));
  s.addColorStop(1, css(skyAt(v.time, 2)));
  g.fillStyle = s;
  g.fillRect(0, 0, W, H);

  const horizon = H * (1 - v.size * 0.36);
  const night = clamp((v.time - 4.35) / 0.6);
  if (night > 0) {
    g.fillStyle = "#fff";
    for (let i = 0; i < 130; i++) {
      const tw = 0.55 + 0.45 * Math.sin(v.clock * 1.4 + i * 2.1);
      g.globalAlpha = night * tw * 0.9;
      const r = i % 9 === 0 ? 1.8 : 1;
      g.beginPath();
      g.arc((i * 137.508 * 7.3) % W, ((i * 91.7) % 100) / 100 * horizon * 0.95, r, 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
  }
  // Sun climbs, then sets; the moon follows.
  const day = v.time / 4.35;
  const R = Math.min(W, H) * 0.12;
  if (day < 1.12) {
    const x = W * (0.6 + day * 0.24);
    const y = horizon - Math.sin(clamp(day * 0.86 + 0.13) * Math.PI) * H * 0.56 + R * 0.4 + Math.max(0, day - 0.97) * H * 2.4;
    const c = mix(hex("#fff3b8"), hex("#ff5a3c"), Math.max(clamp(1 - day * 4), clamp((day - 0.72) * 4)));
    g.fillStyle = css(c, 0.22);
    g.beginPath(); g.arc(x, y, R * 1.45, 0, 7); g.fill();
    g.fillStyle = css(c);
    g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  }
  if (night > 0) {
    const x = W * 0.88;
    const y = horizon - night * H * 0.12;
    g.fillStyle = "#fdf3cf";
    g.beginPath(); g.arc(x, y, R * 0.7, 0, 7); g.fill();
    g.fillStyle = "rgba(214,196,150,.5)";
    for (const [a, b, r] of [[-0.2, -0.15, 0.15], [0.22, 0.1, 0.1], [-0.05, 0.28, 0.12]]) {
      g.beginPath(); g.arc(x + a * R, y + b * R, r * R, 0, 7); g.fill();
    }
  }
  // Clouds
  const cloud = mix(hex("#ffffff"), skyAt(v.time, 1), 0.25 + night * 0.6);
  g.fillStyle = css(cloud, 0.5);
  for (let i = 0; i < 6; i++) {
    const span = W + 500;
    const x = ((((i * 0.37 * span + v.clock * (5 + i) - v.cam * 0.07 * (1 + i * 0.2)) % span) + span) % span) - 250;
    const y = H * (0.13 + ((i * 0.29) % 0.42));
    const k = 0.55 + ((i * 7) % 5) * 0.13;
    g.beginPath();
    g.roundRect(x, y, 190 * k, 22 * k, 11 * k);
    g.roundRect(x + 38 * k, y - 17 * k, 100 * k, 34 * k, 17 * k);
    g.fill();
  }
}

export function drawLand(g: CanvasRenderingContext2D, W: number, H: number, v: View) {
  g.clearRect(0, 0, W, H);
  const U = (H * v.size) / 250; // pixels per unit
  const base = H - 34 * U; // rail height on screen
  const night = clamp((v.time - 4) / 0.9);
  const dusk = clamp(1 - Math.abs(v.time - 4.1) / 0.8);
  const memo = new Map<string, string>();
  /** Colour under the current light. `far` fades towards the horizon. */
  const c = (h: string, far = 0) => {
    const k = h + far;
    let s = memo.get(k);
    if (!s) {
      let o = mix(hex(h), DUSK, dusk * 0.28);
      o = mix(o, NIGHT, night * 0.66);
      s = css(mix(o, skyAt(v.time, 2), far));
      memo.set(k, s);
    }
    return s;
  };
  const lit = (day: string) => (night > 0.25 ? "#ffd86b" : c(day));
  const halfW = W / 2 / U;

  let ox = 0; // current object origin, in units from screen centre
  const X = (x: number) => W / 2 + (ox + x) * U;
  const Y = (y: number) => base - y * U;
  const fill = (s: string) => ((g.fillStyle = s), g.fill());
  const R = (x: number, y: number, w: number, h: number, s: string) => ((g.fillStyle = s), g.fillRect(X(x), Y(y + h), w * U + 0.6, h * U + 0.6));
  const P = (pts: number[], s: string) => {
    g.beginPath();
    for (let i = 0; i < pts.length; i += 2) g.lineTo(X(pts[i]), Y(pts[i + 1]));
    fill(s);
  };
  const O = (x: number, y: number, r: number, s: string, ry = r) => (g.beginPath(), g.ellipse(X(x), Y(y), r * U, ry * U, 0, 0, 7), fill(s));
  const L = (pts: number[], w: number, s: string) => {
    g.beginPath();
    for (let i = 0; i < pts.length; i += 2) g.lineTo(X(pts[i]), Y(pts[i + 1]));
    g.lineWidth = w * U;
    g.strokeStyle = s;
    g.stroke();
  };
  /** A window or door with a round top. */
  const A = (x: number, y: number, w: number, h: number, s: string) => {
    g.beginPath();
    g.moveTo(X(x), Y(y));
    g.lineTo(X(x), Y(y + h - w / 2));
    g.arc(X(x + w / 2), Y(y + h - w / 2), (w / 2) * U, Math.PI, 0);
    g.lineTo(X(x + w), Y(y));
    fill(s);
  };
  g.lineCap = "round";
  g.lineJoin = "round";

  // ---- pieces ----
  const palm = (h: number, lean = 8) => {
    g.beginPath();
    g.moveTo(X(-1.6), Y(0));
    g.quadraticCurveTo(X(lean * 0.2), Y(h * 0.6), X(lean), Y(h));
    g.quadraticCurveTo(X(lean * 0.2 + 3), Y(h * 0.6), X(2.4), Y(0));
    fill(c("#8a5a3a"));
    const sway = Math.sin(v.clock * 0.9 + h) * 1.4;
    for (let i = 0; i < 9; i++) {
      const a = (i / 8) * Math.PI * 1.24 - 0.38;
      const ex = lean + Math.cos(a) * 25 + sway;
      const ey = h + Math.sin(a) * 15 - 5;
      g.beginPath();
      g.moveTo(X(lean), Y(h));
      g.quadraticCurveTo(X(lean + Math.cos(a) * 15), Y(h + Math.sin(a) * 19 + 8), X(ex), Y(ey));
      g.quadraticCurveTo(X(lean + Math.cos(a) * 13), Y(h + Math.sin(a) * 13 + 1), X(lean), Y(h));
      fill(c(i % 2 ? "#1f7a4d" : "#2f9a5b"));
    }
    O(lean - 2, h - 2, 2.3, c("#c98b2b"));
    O(lean + 2.4, h - 2.6, 2.3, c("#c98b2b"));
  };
  const tree = (h: number) => {
    R(-2, 0, 4, h * 0.5, c("#6e452f"));
    O(0, h * 0.72, h * 0.36, c("#2a8a55"));
    O(-h * 0.12, h * 0.8, h * 0.2, c("#47a866"));
  };
  const central = () => {
    const brick = c("#c23f2d");
    const shade = c("#9c2f27");
    const trim = c("#fff3df");
    R(-190, 0, 380, 58, brick);
    R(-190, 0, 380, 7, shade);
    R(-190, 30, 380, 2.5, trim);
    R(-190, 57, 380, 4, trim);
    for (let i = 0; i < 17; i++) {
      const x = -184 + i * 21.8;
      if (Math.abs(x + 6) < 26) continue;
      A(x, 7, 13, 20, trim); A(x + 1.8, 7, 9.4, 17, lit("#4a2140"));
      A(x + 2, 36, 9, 15, trim); A(x + 3.4, 37, 6.2, 11.5, lit("#4a2140"));
    }
    for (const x of [-190, -96, 70, 164]) {
      R(x, 0, 26, 88, brick); R(x + 18, 0, 8, 88, shade);
      R(x - 2, 86, 30, 4, trim); R(x, 60, 26, 2.5, trim);
      A(x + 8, 66, 9, 15, trim); A(x + 9.6, 67, 5.8, 12, lit("#4a2140"));
      P([x - 2, 90, x + 13, 116, x + 28, 90], c("#fff3df")); P([x + 13, 116, x + 28, 90, x + 14, 90], c("#e2cdb4"));
    }
    R(-24, 0, 48, 142, brick); R(10, 0, 14, 142, shade);
    A(-15, 0, 30, 46, trim); A(-11, 0, 22, 41, lit("#3b1a3a"));
    for (const y of [60, 100, 140]) R(-27, y, 54, 4, trim);
    A(-13, 68, 10, 25, trim); A(3, 68, 10, 25, trim);
    A(-11, 69, 6, 21, lit("#4a2140")); A(5, 69, 6, 21, lit("#4a2140"));
    O(0, 122, 13, trim); O(0, 122, 10.5, night > 0.25 ? "#ffe9a8" : c("#fffdf5"));
    const now = new Date();
    const m = (now.getMinutes() / 60) * 6.283;
    const h = ((now.getHours() % 12) / 12) * 6.283 + m / 12;
    L([0, 122, Math.sin(h) * 5.5, 122 + Math.cos(h) * 5.5], 1.6, "#2a1540");
    L([0, 122, Math.sin(m) * 8.5, 122 + Math.cos(m) * 8.5], 1.1, "#2a1540");
    for (const x of [-27, 21]) P([x, 144, x + 3, 158, x + 6, 144], trim);
    P([-22, 144, 0, 190, 22, 144], c("#fff3df")); P([0, 190, 22, 144, 3, 144], c("#e2cdb4"));
    L([0, 188, 0, 204], 0.9, c("#4a2140"));
    const f = Math.sin(v.clock * 3) * 1.2;
    P([0, 204, 16, 203 + f, 16, 200 + f, 0, 201], "#ff9933");
    P([0, 201, 16, 200 + f, 16, 197 + f, 0, 198], "#ffffff");
    P([0, 198, 16, 197 + f, 16, 194 + f, 0, 195], "#138808");
  };
  const lighthouse = () => {
    for (let i = 0; i < 7; i++) {
      const a = 12 - i * 0.75;
      P([-a, i * 20, a, i * 20, a - 0.75, i * 20 + 20, -a + 0.75, i * 20 + 20], c(i % 2 ? "#fff6e6" : "#d8392b"));
    }
    P([3, 0, 12, 0, 6.8, 140, 2, 140], "rgba(40,10,60,.16)");
    R(-11, 140, 22, 4, c("#fff6e6")); R(-6, 144, 12, 11, night > 0.2 ? "#fff2a8" : c("#9adbe2"));
    P([-8, 155, 0, 165, 8, 155], c("#d8392b"));
    if (night > 0.1) {
      g.globalAlpha = night * 0.3;
      const s = Math.sin(v.clock * 0.6) * 40;
      P([0, 150, -180, 170 + s, -180, 120 + s], "#fff2a8");
      g.globalAlpha = 1;
    }
  };
  const gopuram = () => {
    const tone = ["#e8a13a", "#1b9a94", "#e2577a", "#f2c84b", "#3d79c2", "#e0683a", "#57ad66"];
    R(-46, 0, 92, 30, c("#e6cfa4")); R(-46, 27, 92, 4, c("#c7a873"));
    A(-9, 0, 18, 25, c("#5a3140"));
    for (const x of [-38, -26, 19, 31]) R(x, 3, 7, 21, c("#cfb381"));
    let w = 42;
    let y = 31;
    for (let i = 0; i < 7; i++) {
      const h = 17 - i * 0.9;
      P([-w, y, w, y, w - 4.2, y + h, -w + 4.2, y + h], c(tone[i]));
      R(-w - 1.5, y, w * 2 + 3, 2.6, c("#fbe7bd"));
      const n = 7 - Math.floor(i / 2);
      for (let k = 0; k < n; k++) {
        const x = (k - (n - 1) / 2) * ((w * 2 - 10) / n);
        if (Math.abs(x) < 1) A(-3, y + 2.6, 6, h - 4, lit("#4b2140"));
        else { O(x, y + h * 0.7, 1.7, c("#fff0cf")); R(x - 1.6, y + 3, 3.2, h * 0.5, c(tone[(i + k + 2) % 7])); }
      }
      y += h;
      w -= 4.4;
    }
    g.beginPath(); g.ellipse(X(0), Y(y), 15 * U, 11 * U, 0, Math.PI, 0); fill(c("#e8a13a"));
    for (const x of [-9, -3, 3, 9]) { O(x, y + 11, 1.6, c("#ffd24a")); L([x, y + 11, x, y + 17], 0.9, c("#ffd24a")); }
  };
  const campus = () => {
    R(-80, 0, 160, 52, c("#f4e3c4")); R(-80, 48, 160, 5, c("#c9573c"));
    R(-22, 0, 44, 68, c("#fff4dc")); P([-27, 68, 0, 84, 27, 68], c("#c9573c"));
    for (let f = 0; f < 3; f++) for (let i = 0; i < 9; i++) {
      const x = -74 + i * 17.4;
      if (Math.abs(x + 5) > 24) R(x, 6 + f * 15, 10, 9, lit("#3b7f95"));
    }
    for (const x of [-16, -6, 4, 14]) R(x, 0, 3.4, 48, c("#e6cfa4"));
    A(-5, 0, 10, 24, c("#7c3a34"));
  };
  const banyan = () => {
    for (const x of [-46, -31, -17, 17, 32, 47]) L([x, 0, x + 1.5, 46], 1.6, c("#7a5138"));
    P([-14, 0, -7, 50, 8, 50, 15, 0, 6, 6, 0, 0, -6, 6], c("#6b432f"));
    for (const [x, y, r, s] of [[-44, 56, 24, "#1f7048"], [44, 56, 25, "#1f7048"], [0, 62, 34, "#1f7048"], [-24, 70, 25, "#2f8f58"], [26, 72, 25, "#2f8f58"], [-8, 82, 21, "#4dab68"], [-42, 63, 13, "#4dab68"]] as const) O(x, y, r, c(s));
  };
  const deer = (flip = 1) => {
    const p = (a: number[]) => a.map((n, i) => (i % 2 ? n : n * flip));
    for (const x of [-7, -5, 5, 7]) L(p([x, 0, x, 9]), 1.1, c("#a55f2d"));
    O(0, 12, 9, c("#c67a3b"), 4.6);
    L(p([7, 13, 11, 21]), 3, c("#c67a3b"));
    O(12.5 * flip, 22, 3.4, c("#c67a3b"), 2.2);
    L(p([11, 23, 9, 30, 12, 33]), 0.8, c("#7a4a28")); L(p([12, 23, 14, 30, 11, 34]), 0.8, c("#7a4a28"));
    for (const [x, y] of [[-5, 13], [-1, 14.5], [3, 13], [-3, 11], [1, 11]]) O(x * flip, y, 0.8, c("#fff1d8"));
  };
  const tower = (w: number, h: number, s: string, glass: string) => {
    R(-w / 2, 0, w, h, c(s)); R(w * 0.22, 0, w * 0.28, h, "rgba(20,10,60,.14)");
    const cols = Math.floor(w / 9);
    for (let y = 8; y < h - 9; y += 11) for (let i = 0; i < cols; i++) {
      const on = night > 0.25 && (i * 7 + y * 3) % 5 < 3;
      R(-w / 2 + 4 + i * ((w - 6) / cols), y, 6, 6.4, on ? "#ffd86b" : c(glass));
    }
  };
  const turbine = (h: number, phase: number) => {
    P([-1.8, 0, 1.8, 0, 0.8, h, -0.8, h], c("#fffaf0"));
    for (let i = 0; i < 3; i++) {
      const a = v.clock * 0.9 + phase + (i * Math.PI * 2) / 3;
      const r = h * 0.4;
      P([0, h, Math.sin(a + 0.09) * r * 0.35, h + Math.cos(a + 0.09) * r * 0.35, Math.sin(a) * r, h + Math.cos(a) * r], c("#fffaf0"));
    }
    O(0, h, 2.2, c("#e4573d"));
  };
  const auto = () => {
    P([-13, 4, -13, 13, 9, 13, 14, 6, 14, 4], c("#f6b80f"));
    P([-13, 13, -11, 23, 5, 23, 10, 13], c("#1d1b2e")); R(-9, 13.5, 6, 6.5, c("#fbeccb")); P([-1, 13.5, -1, 20, 4, 20, 7.5, 13.5], c("#a9dfe4"));
    R(-13, 8, 25, 1.6, c("#1d7a4a"));
    for (const x of [-8, 9]) { O(x, 3.6, 3.6, "#17142b"); O(x, 3.6, 1.3, c("#d8d2c4")); }
  };
  const stall = () => {
    R(-26, 0, 52, 22, c("#1b8f8a")); R(-26, 18, 52, 3, c("#f7c843"));
    R(-24, 21, 2, 20, c("#6e452f")); R(22, 21, 2, 20, c("#6e452f")); R(-22, 21, 44, 20, lit("#5a2c3d"));
    for (let i = 0; i < 8; i++) P([-30 + i * 7.5, 40, -22.5 + i * 7.5, 40, -20 + i * 6.25 - 1 + 1, 50, -26 + i * 6.25 + 1, 50], c(i % 2 ? "#fff4dc" : "#d8392b"));
    R(-14, 21, 9, 12, c("#d9b15a")); O(-9.5, 33, 4.5, c("#d9b15a"), 2.5);
    for (const x of [2, 8, 14]) { R(x, 21, 3.6, 5, c("#e8e2d6")); }
    g.globalAlpha = 0.5;
    for (let i = 0; i < 3; i++) O(-9 + Math.sin(v.clock * 1.5 + i) * 2, 40 + ((v.clock * 6 + i * 8) % 24), 2 + i * 0.6, "#fff");
    g.globalAlpha = 1;
  };
  const boat = (s: string) => {
    const b = Math.sin(v.clock * 1.3 + ox) * 0.8;
    P([-18, 8 + b, 20, 10 + b, 13, 1 + b, -12, 1 + b], c(s));
    L([0, 8 + b, 0, 40 + b], 1.1, c("#6e452f"));
    P([1.5, 38 + b, 19, 13 + b, 1.5, 13 + b], c("#fff4dc")); P([-1.5, 34 + b, -13, 13 + b, -1.5, 13 + b], c("#f7c843"));
  };
  // World landmarks
  const eiffel = () => {
    const s = c("#d98d4e");
    P([-30, 0, -20, 0, -7, 62, -9, 62], s); P([30, 0, 20, 0, 7, 62, 9, 62], s);
    g.beginPath(); g.arc(X(0), Y(4), 20 * U, Math.PI, 0); g.lineWidth = 2.5 * U; g.strokeStyle = s; g.stroke();
    R(-20, 32, 40, 4, s); R(-12, 60, 24, 4, s);
    P([-9, 64, 9, 64, 2, 150, -2, 150], s); R(-4, 138, 8, 4, s); L([0, 150, 0, 170], 1, s);
    for (let i = 0; i < 6; i++) L([-7 + i, 68 + i * 11, 7 - i, 78 + i * 11], 0.9, c("#8f4f3b"));
    if (night > 0.3) for (let i = 0; i < 22; i++) if (Math.sin(v.clock * 5 + i * 3) > 0) O(Math.sin(i * 5) * (24 - i), i * 7, 1, "#fff6c9");
  };
  const bigBen = () => {
    R(-11, 0, 22, 108, c("#d9b36c")); R(4, 0, 7, 108, c("#b88f52"));
    for (let y = 8; y < 90; y += 13) for (const x of [-7, -1.4, 4.2]) R(x, y, 2.6, 9, lit("#6b4a3a"));
    R(-14, 104, 28, 24, c("#e8c783")); O(0, 116, 9, "#fff8df"); L([0, 116, 0, 122], 1, "#2a1540"); L([0, 116, 4, 114], 1, "#2a1540");
    P([-14, 128, -6, 146, 6, 146, 14, 128], c("#3f6f7c")); R(-6, 146, 12, 7, c("#e8c783")); P([-7, 153, 0, 174, 7, 153], c("#3f6f7c"));
  };
  const gate = () => {
    for (let i = 0; i < 6; i++) R(-42 + i * 15.6, 0, 6, 46, c(i % 2 ? "#e6cfa4" : "#f1ddb8"));
    R(-46, 46, 92, 8, c("#f4e3c4")); R(-42, 54, 84, 9, c("#dcc194")); R(-24, 63, 48, 6, c("#f4e3c4"));
    for (const x of [-9, -3, 3, 9]) { L([x, 69, x + 2, 78], 2, c("#3c9483")); O(x + 3, 79, 1.8, c("#3c9483")); }
    L([-13, 69, -13, 86], 1.8, c("#3c9483")); O(-13, 88, 2.4, c("#3c9483"));
  };
  const burj = () => {
    const w = [22, 17, 13, 10, 7, 4.5, 2.4];
    w.forEach((k, i) => { R(-k, i * 27, k * 2, 27, c(i % 2 ? "#b9d5df" : "#a5c6d4")); for (let y = 4; y < 27; y += 6) R(-k + 1.5, i * 27 + y, k * 2 - 3, 1.7, lit("#6b93aa")); });
    L([0, 189, 0, 222], 1.1, c("#b9d5df"));
  };
  const opera = () => {
    R(-60, 0, 120, 9, c("#c99b78"));
    for (const [x, w, h] of [[-52, 34, 34], [-30, 42, 50], [-2, 36, 40], [24, 28, 28]]) {
      g.beginPath(); g.moveTo(X(x), Y(9)); g.quadraticCurveTo(X(x + 2), Y(9 + h * 0.9), X(x + w * 0.8), Y(9 + h)); g.quadraticCurveTo(X(x + w * 0.75), Y(9 + h * 0.4), X(x + w), Y(9));
      fill(c("#fffaf0"));
      g.beginPath(); g.moveTo(X(x + w * 0.8), Y(9 + h)); g.quadraticCurveTo(X(x + w * 0.75), Y(9 + h * 0.4), X(x + w), Y(9)); g.lineTo(X(x + w * 0.66), Y(9)); fill(c("#e3d3c2"));
    }
  };
  const empire = () => {
    [[30, 60], [23, 100], [15, 132], [8, 146]].forEach(([w, h], i) => R(-w, 0, w * 2, h, c(["#c9a58c", "#dbb99d", "#e8cbb0", "#f2dcc4"][i])));
    for (let y = 8; y < 128; y += 9) for (let x = -11; x <= 10; x += 7) R(x, y, 3.6, 5.4, (x * 3 + y) % 4 < 3 ? lit("#7c5b62") : c("#7c5b62"));
    L([0, 146, 0, 178], 1.6, c("#f2dcc4"));
  };
  const pagoda = () => {
    for (let i = 0; i < 5; i++) {
      const w = 26 - i * 3.6;
      const y = i * 21;
      R(-w * 0.62, y, w * 1.24, 14, c("#d8452f")); R(-w * 0.3, y + 3, w * 0.6, 8, lit("#fff0d0"));
      P([-w - 5, y + 13, -w * 0.5, y + 21, w * 0.5, y + 21, w + 5, y + 13, w, y + 12, -w, y + 12], c("#2f4b5e"));
    }
    L([0, 104, 0, 128], 1.4, c("#e7b84a"));
  };

  // ---- far hills ----
  const inSea = v.cam > SEA[0] - 260 && v.cam < SEA[1] + 260;
  for (const [par, h, s, far, f] of [[0.12, 105, "#6d8fc0", 0.5, 0.011], [0.25, 66, "#3f8f86", 0.3, 0.017]] as const) {
    const sink = clamp(Math.min(v.cam - 5750, 8150 - v.cam) / 500);
    g.beginPath();
    g.moveTo(0, H);
    for (let px = 0; px <= W + 12; px += 12) {
      const x = (px - W / 2) / U + v.cam * par;
      const y = h * (0.42 + 0.3 * Math.sin(x * f) + 0.2 * Math.sin(x * f * 2.3 + 1) + 0.08 * Math.sin(x * f * 5.1)) * (1 - sink) - sink * 40;
      g.lineTo(px, base - Math.max(-40, y) * U);
    }
    g.lineTo(W + 12, H);
    fill(c(s, far));
  }

  // ---- sea behind the land ----
  ox = 0;
  const sea = (from: number, to: number, top: number) => {
    const a = Math.max(0, W / 2 + (from - v.cam) * U);
    const b = Math.min(W, W / 2 + (to - v.cam) * U);
    if (b <= a) return;
    g.fillStyle = c("#1f8fa8", 0.12);
    g.fillRect(a, Y(top), b - a, H);
    g.strokeStyle = night > 0.5 ? "rgba(255,240,190,.35)" : "rgba(255,255,255,.45)";
    g.lineWidth = 1.2 * U;
    g.beginPath();
    for (let i = 0; i < 46; i++) {
      const y = top - 5 - ((i * 13) % (top + 32));
      const w = 10 + ((i * 7) % 16);
      const x = a + (((i * 173 - v.cam * 0.7 * U + v.clock * 9 * (1 + (i % 3))) % (b - a)) + (b - a)) % (b - a);
      g.moveTo(x, Y(y));
      g.lineTo(Math.min(b, x + w * U), Y(y));
    }
    g.stroke();
  };
  sea(200, 780, 17);

  // ---- ground ----
  const ground = (from: number, to: number) => {
    const a = Math.max(-10, W / 2 + (from - v.cam) * U);
    const b = Math.min(W + 10, W / 2 + (to - v.cam) * U);
    if (b <= a) return;
    g.fillStyle = c("#5fae5b"); g.fillRect(a, Y(5), b - a, H);
    g.fillStyle = c("#3f8f53"); g.fillRect(a, Y(-6), b - a, H);
    g.fillStyle = c("#b98a5e"); g.fillRect(a, Y(-1), b - a, 9 * U);
  };
  ground(-3000, 215);
  ground(765, SEA[0]);
  ground(SEA[1], 12000);
  if (v.cam + halfW > 200 && v.cam - halfW < 780) { ox = -v.cam; R(200, -10, 580, 9, c("#e9cf94")); R(200, -40, 580, 30, c("#d9b877")); }

  // ---- landmarks: [x, half width, draw] ----
  const things: [number, number, () => void][] = [
    [-420, 60, () => tower(70, 80, "#e9b7a0", "#7d5a78")], [-330, 60, () => tower(48, 108, "#8cc1b6", "#3f6f86")],
    [0, 200, central], [-235, 40, () => palm(62)], [235, 40, () => palm(74, -9)], [262, 40, () => palm(56)], [150, 20, auto],
    [430, 200, lighthouse], [330, 40, () => boat("#d8392b")], [560, 40, () => boat("#1f5fa8")], [690, 40, () => boat("#1b8f6a")], [745, 40, () => palm(66, -10)],
    [900, 60, gopuram], [810, 40, () => palm(78)], [985, 40, () => tree(48)],
    [1150, 90, campus], [1270, 40, () => palm(60, -8)], [1300, 40, () => tree(56)], [1390, 40, () => palm(82)], [1365, 20, auto],
    [1700, 60, () => tree(62)], [1790, 60, () => tree(50)], [1880, 40, () => palm(70)],
    [2060, 80, banyan], [2170, 20, () => deer()], [2205, 20, () => deer(-1)], [2330, 90, campus], [2470, 80, banyan], [2560, 20, () => deer()], [2640, 40, () => tree(58)],
    [2960, 60, () => tower(62, 92, "#f0c27a", "#4f7f9c")], [3040, 60, () => tower(54, 146, "#6fb7c9", "#2c6d8e")], [3120, 60, () => tower(78, 112, "#e98f72", "#6b3f63")],
    [3350, 60, () => tower(70, 172, "#4fa3b8", "#c9eef0")], [3262, 60, () => tower(56, 126, "#f4dcae", "#3b7f95")], [3440, 60, () => tower(74, 134, "#d9607a", "#ffd9c9")], [3530, 60, () => tower(60, 96, "#8cc1b6", "#3f6f86")],
    [3620, 40, () => palm(68)], [3400, 20, auto], [3300, 20, auto],
    [3980, 60, () => turbine(130, 0)], [4120, 60, () => turbine(150, 1)], [4260, 60, () => turbine(120, 2)], [4430, 60, () => turbine(158, 0.6)], [4600, 60, () => turbine(136, 1.7)], [4760, 60, () => turbine(150, 2.4)],
    [4060, 40, () => palm(58)], [4350, 40, () => palm(72, -8)], [4680, 40, () => palm(62)],
    [5130, 60, gopuram], [5230, 40, () => palm(74)], [5420, 40, () => tree(52)], [5600, 40, stall], [5670, 20, auto], [5520, 40, () => palm(80, -8)], [5760, 40, () => palm(66)], [5960, 40, () => palm(84)], [6060, 40, () => palm(60, -10)],
    [7760, 40, () => tree(44)], [7850, 70, opera], [7960, 40, pagoda], [8060, 40, burj], [8160, 40, bigBen], [8270, 50, gate], [8390, 50, eiffel], [8500, 50, empire], [8590, 60, () => tower(44, 110, "#8f86c9", "#3f3a7a")], [8660, 40, pagoda], [8750, 60, () => tower(60, 88, "#c98fb5", "#5a3a72")], [8840, 40, burj], [8960, 60, () => tower(52, 128, "#7fa9d6", "#33507f")],
  ];
  // Fields near the wind farm
  if (v.cam + halfW > 3800 && v.cam - halfW < 4950) {
    ox = -v.cam;
    for (let i = 0; i < 24; i++) P([3800 + i * 48, 5, 3848 + i * 48, 5, 3838 + i * 48, 17, 3810 + i * 48, 17], c(i % 2 ? "#a9cf4e" : "#7dbd55"));
  }
  for (const [x, w, draw] of things) {
    ox = x - v.cam;
    if (Math.abs(ox) - w - 190 > halfW) continue;
    draw();
  }

  // ---- sea and the bridge ----
  if (inSea || v.cam + halfW > SEA[0]) {
    ox = -v.cam;
    sea(SEA[0], SEA[1], 24);
    for (const [x, s] of [[6330, "#d8392b"], [6610, "#1f5fa8"], [7060, "#1b8f6a"], [7420, "#d8392b"]] as const) { ox = x - v.cam; if (Math.abs(ox) < halfW + 40) { g.save(); g.translate(0, -12 * U); boat(s); g.restore(); } }
    ox = -v.cam;
    for (let x = SEA[0]; x <= SEA[1]; x += 46) {
      if (Math.abs(x - v.cam) > halfW + 60) continue;
      R(x - 5, -40, 10, 38, c("#cdbfae")); R(x - 7.5, -7, 15, 4, c("#e6dac8"));
    }
    R(SEA[0], -5, SEA[1] - SEA[0], 4.4, c("#8a4a3c"));
    // The lifting span in the middle
    const s = c("#a9574a");
    for (const [a, b] of [[6780, 6896], [6904, 7020]]) {
      const peak = a < 6850 ? b - 34 : a + 34;
      for (const d of [0, 3]) { L([a + d, 0, peak + d, 78 - d], 2.6, s); L([peak + d, 78 - d, b - d, 0], 2.6, s); }
      for (let k = 1; k < 6; k++) { const x = a + ((b - a) * k) / 6; const top = x < peak ? (78 * (x - a)) / (peak - a) : (78 * (b - x)) / (b - peak); L([x, 0, x, top], 1.3, s); }
    }
  }

  // ---- track and wires ----
  ox = 0;
  const first = Math.floor((v.cam - halfW) / 7) * 7;
  for (let x = first; x < v.cam + halfW + 7; x += 7) R(x - v.cam, -3.4, 3.6, 2, c("#6b4a3a"));
  R(-halfW - 1, -1.6, halfW * 2 + 2, 1.6, c("#5b5870"));
  for (let x = Math.floor((v.cam - halfW) / 130) * 130; x < v.cam + halfW + 130; x += 130) {
    L([x - v.cam, 0, x - v.cam, 64], 1.7, c("#6d6a86")); L([x - v.cam, 60, x - v.cam + 15, 57], 1.2, c("#6d6a86"));
  }
  L([-halfW, 56, halfW, 56], 0.6, c("#3b3757")); L([-halfW, 53, halfW, 53], 0.5, c("#3b3757"));

  // ---- train ----
  const roll = v.cam / 5;
  const nose = Math.min(halfW * 0.42, 190);
  const wheel = (x: number) => {
    O(x, 4.4, 4.4, "#1d1a33"); O(x, 4.4, 3, c("#8d8aa5"));
    for (const a of [0, 1.57]) L([x + Math.cos(roll + a) * -2.6, 4.4 + Math.sin(roll + a) * 2.6, x + Math.cos(roll + a) * 2.6, 4.4 - Math.sin(roll + a) * 2.6], 0.7, "#1d1a33");
  };
  const bump = Math.sin(v.cam / 9) * 0.25;
  for (let i = 1; i < 14; i++) {
    const x = nose - 92 - i * 104 + 6;
    if (x + 104 < -halfW) break;
    R(x - 5, 9, 8, 2, "#1d1a33");
    R(x, 7 + bump, 98, 34, c("#1c4f9e")); R(x, 7 + bump, 98, 5, c("#143a78")); R(x, 27 + bump, 98, 2, c("#8fc3ea"));
    g.beginPath(); g.roundRect(X(x), Y(45 + bump), 98 * U, 8 * U, [6 * U, 6 * U, 0, 0]); fill(c("#b9b6c9"));
    for (const d of [3, 88]) { R(x + d, 10 + bump, 7, 27, c("#143a78")); R(x + d + 1.5, 25 + bump, 4, 9, lit("#d5eef0")); }
    for (let k = 0; k < 7; k++) {
      R(x + 15 + k * 10.2, 18.5 + bump, 7.4, 8, lit("#e9f6ee"));
      if ((i * 5 + k * 3) % 4 === 0) { O(x + 18.7 + k * 10.2, 22.4 + bump, 1.7, "#5b3226"); R(x + 16.6 + k * 10.2, 18.5 + bump, 4.2, 2.3, ["#e2577a", "#f2b63a", "#1b9a94"][(i + k) % 3]); }
    }
    for (const w of [12, 24, 74, 86]) wheel(x + w);
  }
  const e = nose - 92;
  R(e - 5, 9, 8, 2, "#1d1a33");
  P([e, 8 + bump, e, 42 + bump, e + 76, 42 + bump, e + 90, 25 + bump, e + 92, 8 + bump], c("#e23b2c"));
  P([e, 15 + bump, e, 23 + bump, e + 90.5, 23 + bump, e + 91.4, 15 + bump], c("#fff4dc"));
  P([e + 63, 27 + bump, e + 63, 38 + bump, e + 75, 38 + bump, e + 84, 27 + bump], lit("#bfe8ee"));
  for (let k = 0; k < 4; k++) R(e + 8 + k * 12, 27 + bump, 8, 8, c("#a5261f"));
  R(e + 2, 42 + bump, 68, 3, c("#7f7c98")); P([e + 84, 8, e + 98, 3, e + 84, 3], c("#f7c843"));
  O(e + 90, 27.5 + bump, 2, "#fff6c9");
  L([e + 24, 45 + bump, e + 34, 50, e + 25, 56], 1.1, c("#3b3757")); L([e + 18, 56, e + 33, 56], 1.3, c("#3b3757"));
  if (night > 0.1) { g.globalAlpha = night * 0.42; P([e + 91, 29, e + 330, 50, e + 330, -6, e + 91, 25], "#fff2a8"); g.globalAlpha = 1; }
  for (const w of [12, 25, 38, 58, 71, 84]) wheel(e + w);

  // ---- foreground ----
  for (let i = 0; i < 40; i++) {
    const x = i * 230 - 300;
    const s = (x - v.cam) * 1.35;
    if (Math.abs(s) > halfW + 40 || (x > 5900 && x < 7750) || (x > 100 && x < 800)) continue;
    ox = s;
    g.save(); g.translate(0, 30 * U);
    O(0, 2, 13, c("#1d6b45"), 9); O(11, 0, 11, c("#2a8352"), 8); O(-12, 0, 9, c("#2a8352"), 7);
    if (i % 3 === 0) for (const [a, b] of [[-6, 7], [3, 9], [10, 5]]) O(a, b, 1.7, c("#ff5d8f"));
    g.restore();
  }
}
