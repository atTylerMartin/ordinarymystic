// Planet positions for any moment of 2027, and the wheel they are drawn on. The
// video in public/videos/planets-2027.mp4 is drawn by this same code.
//
// Positions: tropical, geocentric, true ecliptic of date, computed with PyEphem and
// checked against Astronomy Engine. The path a planet draws is real: distance from
// Earth moves it in and out inside its lane, which is why a retrograde makes a loop.
import SKY from "./sky-data.json";

const DAY = 864e5,
  TAU = Math.PI * 2,
  rad = (d) => (d * Math.PI) / 180;
export const FONT = { head: "Montserrat,sans-serif", body: "Geist,sans-serif" };
const SIGNS = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];
const GLYPH = [..."♈♉♊♋♌♍♎♏♐♑♒♓"];
const MAIN = ["Moon", "Mercury", "Venus", "Sun", "Mars", "Jupiter", "Saturn"],
  OUTER = ["Uranus", "Neptune", "Pluto"],
  ALL = [...MAIN, ...OUTER];
const COL = {
  Sun: "#f3c469",
  Moon: "#e6ebf3",
  Mercury: "#7fd0cf",
  Venus: "#f2b8a6",
  Mars: "#ef7257",
  Jupiter: "#b3a5ee",
  Saturn: "#dccf9f",
  Uranus: "#93bcdc",
  Neptune: "#7f9ae6",
  Pluto: "#a4aac0",
};
// lanes run in the old order: Moon closest, Saturn farthest
const LANE = {
  Moon: 0.142,
  Mercury: 0.232,
  Venus: 0.322,
  Sun: 0.408,
  Mars: 0.503,
  Jupiter: 0.612,
  Saturn: 0.718,
  Uranus: 0.803,
  Neptune: 0.803,
  Pluto: 0.803,
};
const AMP = {
  Moon: 0,
  Mercury: 0.042,
  Venus: 0.04,
  Sun: 0,
  Mars: 0.045,
  Jupiter: 0.04,
  Saturn: 0.034,
  Uranus: 0,
  Neptune: 0,
  Pluto: 0,
};
const SIZE = {
  Sun: 0.041,
  Moon: 0.025,
  Mercury: 0.025,
  Venus: 0.031,
  Mars: 0.031,
  Jupiter: 0.043,
  Saturn: 0.032,
  Uranus: 0.017,
  Neptune: 0.017,
  Pluto: 0.014,
};
const RING = 0.848;
const mm = {};
for (const b of ALL) {
  const d = SKY.bodies[b].dist;
  if (d) mm[b] = [Math.min(...d), Math.max(...d)];
}
function interp(a, x) {
  const n = a.length;
  x = Math.max(1, Math.min(n - 3.001, x));
  const i = x | 0,
    f = x - i,
    p0 = a[i - 1],
    p1 = a[i],
    p2 = a[i + 1],
    p3 = a[i + 2];
  return (
    p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)))
  );
}
const mod = (x) => ((x % 360) + 360) % 360;
function raw(b, t) {
  const o = SKY.bodies[b];
  return interp(o.lon, (t - SKY.t0) / o.step);
}
function at(b, t) {
  const o = SKY.bodies[b],
    x = (t - SKY.t0) / o.step,
    l = interp(o.lon, x),
    v = (raw(b, t + DAY / 4) - raw(b, t - DAY / 4)) * 2,
    d = o.dist ? interp(o.dist, x) : 0;
  let r = LANE[b];
  if (AMP[b]) r += AMP[b] * ((2 * Math.log(d / mm[b][0])) / Math.log(mm[b][1] / mm[b][0]) - 1);
  return { lon: mod(l), speed: v, retro: v < 0, dist: d, r };
}
function fmt(l, min) {
  l = mod(l);
  // At the minute a planet changes signs, name the sign it is walking into.
  if (30 - (l % 30) < 0.004) l = mod(l + 0.004);
  const s = (l / 30) | 0,
    d = l % 30,
    D = d | 0;
  return D + "°" + (min ? String(((d - D) * 60) | 0).padStart(2, "0") + "′" : "") + " " + SIGNS[s];
}
const ang = (l) => rad(180 + l); // Aries starts on the left, signs run counterclockwise
const pt = (o, l, r) => {
  const a = ang(l);
  return [o.cx + o.R * r * Math.cos(a), o.cy - o.R * r * Math.sin(a)];
};
const mix = (h, a) => {
  const n = parseInt(h.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};

const solid = (h, a) => {
  const n = parseInt(h.slice(1), 16),
    q = (s, g) => Math.round(((n >> s) & 255) * a + g * (1 - a));
  return `rgb(${q(16, 27)},${q(8, 37)},${q(0, 68)})`;
}; // blended ahead of time, so round line ends don't show as beads

function planet(c, b, x, y, r, a = 1) {
  c.save();
  c.globalAlpha *= a;
  const k = COL[b];
  if (b === "Sun") {
    const g = c.createRadialGradient(x, y, r * 0.5, x, y, r * 2.7);
    g.addColorStop(0, "rgba(243,196,105,.55)");
    g.addColorStop(0.4, "rgba(243,196,105,.17)");
    g.addColorStop(1, "rgba(243,196,105,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r * 2.7, 0, TAU);
    c.fill();
  }
  const ringHalf = (s, e) => {
    c.save();
    c.translate(x, y);
    c.rotate(-0.35);
    c.beginPath();
    c.ellipse(0, 0, r * 1.95, r * 0.62, 0, s, e);
    c.lineWidth = r * 0.3;
    c.strokeStyle = "#a99c74";
    c.stroke();
    c.beginPath();
    c.ellipse(0, 0, r * 1.72, r * 0.54, 0, s, e);
    c.lineWidth = r * 0.1;
    c.strokeStyle = "#efe6c4";
    c.stroke();
    c.restore();
  };
  if (b === "Saturn") ringHalf(Math.PI, TAU);
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.clip();
  c.fillStyle = k;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
  if (b === "Jupiter") {
    c.translate(x, y);
    c.rotate(-0.12);
    for (const [p, h, q] of [
      [-0.78, 0.2, "#9486d6"],
      [-0.36, 0.22, "#d6cdf8"],
      [-0.06, 0.2, "#8577c9"],
      [0.3, 0.16, "#d6cdf8"],
      [0.55, 0.24, "#9486d6"],
    ]) {
      c.fillStyle = q;
      c.fillRect(-r, p * r, 2 * r, h * r);
    }
    c.fillStyle = "#ef9b86";
    c.beginPath();
    c.ellipse(r * 0.32, r * 0.36, r * 0.24, r * 0.14, 0, 0, TAU);
    c.fill();
    c.setTransform(c.getTransform().rotate(6.8755).translate(-x, -y));
  }
  if (b === "Moon" || b === "Mercury") {
    c.fillStyle = "rgba(20,30,60,.16)";
    for (const [p, q, s] of [
      [-0.3, -0.25, 0.26],
      [0.35, 0.1, 0.2],
      [-0.1, 0.42, 0.17],
      [0.2, -0.5, 0.13],
      [-0.55, 0.2, 0.12],
    ]) {
      c.beginPath();
      c.arc(x + p * r, y + q * r, s * r, 0, TAU);
      c.fill();
    }
  }
  if (b === "Mars") {
    c.fillStyle = "rgba(120,30,25,.3)";
    c.beginPath();
    c.ellipse(x + r * 0.1, y + r * 0.18, r * 0.62, r * 0.2, 0.25, 0, TAU);
    c.fill();
    c.fillStyle = "rgba(255,240,230,.8)";
    c.beginPath();
    c.ellipse(x, y - r * 0.92, r * 0.4, r * 0.16, 0, 0, TAU);
    c.fill();
  }
  if (b === "Venus") {
    c.strokeStyle = "rgba(255,240,228,.55)";
    c.lineWidth = r * 0.16;
    for (const q of [-0.45, 0, 0.45]) {
      c.beginPath();
      c.moveTo(x - r, y + q * r);
      c.quadraticCurveTo(x, y + (q + 0.3) * r, x + r, y + (q - 0.1) * r);
      c.stroke();
    }
  }
  if (b === "Saturn") {
    c.fillStyle = "rgba(120,100,60,.25)";
    c.fillRect(x - r, y - r * 0.1, 2 * r, r * 0.28);
  }
  if (b !== "Sun") {
    const g = c.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r * 1.15);
    g.addColorStop(0, "rgba(255,255,255,.38)");
    g.addColorStop(0.45, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(10,10,35,.55)");
    c.fillStyle = g;
  } else {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "#fff3d2");
    g.addColorStop(0.7, "#f7cd76");
    g.addColorStop(1, "#eeb04e");
    c.fillStyle = g;
  }
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
  if (b === "Saturn") ringHalf(0, Math.PI);
  c.restore();
}

function earth(c, x, y, r) {
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = "#3f86b0";
  c.fill();
  c.clip();
  c.fillStyle = "#bfe0c4";
  for (const [p, q, a, b2, o] of [
    [-0.45, -0.3, 0.5, 0.34, 0.5],
    [-0.2, 0.45, 0.24, 0.42, -0.3],
    [0.55, -0.1, 0.36, 0.55, 0.2],
    [0.1, -0.8, 0.4, 0.14, 0],
  ]) {
    c.beginPath();
    c.ellipse(x + p * r, y + q * r, a * r, b2 * r, o, 0, TAU);
    c.fill();
  }
  const g = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r * 1.1);
  g.addColorStop(0, "rgba(255,255,255,.35)");
  g.addColorStop(0.5, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(5,10,40,.55)");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
}

function arcText(c, o, s, mid, r, font, fill) {
  c.font = font;
  c.fillStyle = fill;
  c.textBaseline = "middle";
  c.textAlign = "center";
  const a = ang(mid),
    down = Math.sin(a) < -0.01,
    ws = [...s].map((h, i) => c.measureText(s.slice(0, i + 1)).width),
    W = ws[ws.length - 1];
  [...s].forEach((h, i) => {
    const w = ws[i] - (i ? ws[i - 1] : 0),
      m = ws[i] - w / 2 - W / 2,
      th = down ? a + m / r : a - m / r;
    c.save();
    c.translate(o.cx + r * Math.cos(th), o.cy - r * Math.sin(th));
    c.rotate(down ? -th - Math.PI / 2 : -th + Math.PI / 2);
    c.fillText(h, 0, 0);
    c.restore();
  });
}

// o: cx cy R t  | u: size base (defaults to R) | dim(name)->0..1 | trails[{b,t0,t1,a,fade}] | lines[{a,b,kind,k}] | rays[{lon,k}] | signs{i:k} | pulses[{b,p}] | marks[{lon,k,kind}] | labels
function draw(c, o) {
  const R = o.R,
    u = o.u || R,
    dim = o.dim || (() => 1),
    signs = o.signs || {};
  // sign ring
  for (let i = 0; i < 12; i++) {
    const a0 = -ang(i * 30),
      a1 = -ang(i * 30 + 30);
    c.beginPath();
    c.arc(o.cx, o.cy, R, a0, a1, true);
    c.arc(o.cx, o.cy, R * RING, a1, a0, false);
    c.closePath();
    c.fillStyle = i % 2 ? "#2d2a4a" : "#262a4c";
    c.fill();
    const k = signs[i] || 0;
    if (k > 0.003) {
      c.fillStyle = mix("#d8b26e", 0.92 * k);
      c.fill();
      c.beginPath();
      c.moveTo(o.cx, o.cy);
      c.arc(o.cx, o.cy, R * RING, a0, a1, true);
      c.closePath();
      const g = c.createRadialGradient(o.cx, o.cy, R * 0.1, o.cx, o.cy, R * RING);
      g.addColorStop(0, "rgba(216,178,110,0)");
      g.addColorStop(1, `rgba(216,178,110,${0.17 * k})`);
      c.fillStyle = g;
      c.fill();
    }
  }
  // lanes and spokes
  c.lineWidth = Math.max(1, u * 0.0022);
  for (const b of MAIN) {
    c.beginPath();
    c.arc(o.cx, o.cy, R * LANE[b], 0, TAU);
    c.strokeStyle = mix("#9fb3d6", 0.13);
    c.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const p = pt(o, i * 30, 0.09),
      q = pt(o, i * 30, 1);
    c.beginPath();
    c.moveTo(...p);
    c.lineTo(...q);
    c.strokeStyle = mix("#9fb3d6", 0.2);
    c.stroke();
  }
  for (let d = 0; d < 360; d += u / R < 0.75 || R > 700 ? 1 : 5) {
    const l = d % 10 === 0 ? 0.022 : d % 5 === 0 ? 0.015 : 0.008,
      p = pt(o, d, RING),
      q = pt(o, d, RING - l);
    c.beginPath();
    c.moveTo(...p);
    c.lineTo(...q);
    c.strokeStyle = mix("#d8b26e", d % 5 ? 0.35 : 0.6);
    c.stroke();
  }
  c.strokeStyle = "#d8b26e";
  c.lineWidth = Math.max(1.2, u * 0.0045);
  for (const r of [1, RING]) {
    c.beginPath();
    c.arc(o.cx, o.cy, R * r, 0, TAU);
    c.stroke();
  }
  const big = R >= 290;
  for (let i = 0; i < 12; i++) {
    const k = signs[i] || 0,
      f = k > 0.5 ? "#151326" : "#eef1f5",
      fs = big ? Math.min(R * 0.05, 40) : Math.max(12, R * 0.062);
    arcText(c, o, SIGNS[i], i * 30 + 15, R * (big ? 0.945 : 0.922), `700 ${fs}px ${FONT.head}`, f);
    if (big)
      arcText(
        c,
        o,
        GLYPH[i] + "\uFE0E",
        i * 30 + 15,
        R * 0.886,
        `500 ${fs * 0.98}px OMZodiac,"Noto Sans Symbols",sans-serif`,
        k > 0.5 ? "#2d2a4a" : "#d8b26e",
      );
  }
  if (o.inner && o.inner.k > 0.01)
    for (let i = 0; i < 12; i++)
      arcText(
        c,
        o,
        SIGNS[i],
        i * 30 + 15,
        R * o.inner.r,
        `700 ${o.inner.fs}px ${FONT.head}`,
        mix(
          (signs[i] || 0) > 0.5 ? "#d8b26e" : "#9fb3d6",
          o.inner.k * ((signs[i] || 0) > 0.5 ? 0.95 : 0.4),
        ),
      );
  // trails: the loop is real, distance from Earth moves the planet in and out of its lane
  for (const T of o.trails || []) {
    if (T.a <= 0.003 || T.t1 <= T.t0) continue;
    const n = Math.max(2, Math.ceil((T.t1 - T.t0) / (DAY * (T.b === "Mercury" ? 0.5 : 1))));
    let pr = null;
    c.lineCap = "round";
    for (let i = 0; i <= n; i++) {
      const t = T.t0 + ((T.t1 - T.t0) * i) / n,
        p = at(T.b, t),
        q = pt(o, p.lon, p.r);
      if (pr) {
        const f = T.fade ? 0.3 + (0.7 * i) / n : 1;
        c.beginPath();
        c.moveTo(...pr);
        c.lineTo(...q);
        c.strokeStyle = solid(p.retro ? "#ffffff" : COL[T.b], T.a * f * (p.retro ? 1 : 0.8));
        c.lineWidth = u * (p.retro ? 0.0105 : 0.0065);
        c.stroke();
      }
      pr = q;
    }
  }
  // rays through a meeting, chords between planets
  for (const l of o.rays || []) {
    if (l.k <= 0.003) continue;
    const p = pt(o, l.lon, 0.06),
      q = pt(o, l.lon, RING);
    c.beginPath();
    c.moveTo(...p);
    c.lineTo(...q);
    c.strokeStyle = `rgba(255,236,196,${0.2 * l.k})`;
    c.lineWidth = u * 0.05;
    c.stroke();
    c.strokeStyle = `rgba(255,236,196,${0.9 * l.k})`;
    c.lineWidth = u * 0.006;
    c.stroke();
  }
  for (const l of o.lines || []) {
    if (l.k <= 0.003) continue;
    const A = at(l.a, o.t),
      B = at(l.b, o.t),
      p = pt(o, A.lon, A.r),
      q = pt(o, B.lon, B.r),
      k = l.k,
      col = l.kind === "trine" || l.kind === "sextile" ? "#7fd0cf" : "#ef7257",
      g = Math.min(1, l.g ?? 1),
      e = [p[0] + (q[0] - p[0]) * g, p[1] + (q[1] - p[1]) * g];
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(...p);
    c.lineTo(...e);
    c.strokeStyle = mix(col, 0.2 * k);
    c.lineWidth = u * 0.03;
    c.stroke();
    c.strokeStyle = mix(col, k);
    c.lineWidth = u * 0.0085;
    c.stroke();
  }
  for (const m of o.marks || []) {
    if (m.k <= 0.003) continue;
    const [x, y] = pt(o, m.lon, RING),
      r = u * 0.024;
    c.globalAlpha = m.k;
    c.beginPath();
    c.arc(x, y, r * 1.5, 0, TAU);
    c.fillStyle = "rgba(243,196,105,.35)";
    c.fill();
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fillStyle = "#f3c469";
    c.fill();
    c.beginPath();
    c.arc(x, y, r * 0.78, 0, TAU);
    c.fillStyle = "#151326";
    c.fill();
    c.globalAlpha = 1;
  }
  earth(c, o.cx, o.cy, u * 0.042);
  const put = [];
  for (const b of [...OUTER, "Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"]) {
    const k = dim(b);
    if (k <= 0.003) continue;
    const p = at(b, o.t),
      [x, y] = pt(o, p.lon, p.r),
      s = u * SIZE[b] * (o.grow ? 1 + 0.35 * (o.grow[b] || 0) : 1);
    put.push([b, p, x, y, s, k]);
  }
  for (const f of o.pulses || []) {
    const q = put.find((e) => e[0] === f.b);
    if (!q || f.p <= 0 || f.p >= 1) continue;
    for (const d of [0, 0.22]) {
      const p = (f.p - d) / (1 - d);
      if (p <= 0) continue;
      c.beginPath();
      c.arc(q[2], q[3], q[4] * (1.2 + 3.6 * p), 0, TAU);
      c.strokeStyle = mix(COL[f.b], (1 - p) * 0.9);
      c.lineWidth = u * 0.008 * (1 - p * 0.6);
      c.stroke();
    }
  }
  for (const [b, p, x, y, s, k] of put) planet(c, b, x, y, s, k);
  if (o.labels !== 0) names(c, o, u, put);
}

// names: pick the clearest spot around each planet, keep it steady, and glide when it has to change
const SPOT = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [0.8, 0.8],
  [0.8, -0.8],
  [-0.8, 0.8],
  [-0.8, -0.8],
];
function names(c, o, u, put) {
  const L = o.labels || 1,
    mem = o.mem || {},
    done = [],
    W = o.box || [-1e9, -1e9, 1e9, 1e9],
    over = (a, b) =>
      Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) *
      Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  for (const [b, p, x, y, s, k] of [...put].sort(
    (a, b) => Math.round((b[5] - a[5]) * 3) || MAIN.indexOf(b[0]) - MAIN.indexOf(a[0]),
  )) {
    const out = OUTER.includes(b),
      fs = (out ? 0.84 : 1) * (o.fs || Math.max(13, u * 0.05)),
      ro = p.retro && !out && k > 0.6;
    c.font = `600 ${fs}px ${FONT.body}`;
    const w = Math.max(c.measureText(b).width, ro ? fs * 4.3 : 0),
      h = fs * (ro ? 2.05 : 1.15),
      sx = s * (b === "Saturn" ? 1.85 : b === "Sun" ? 1.25 : 1.12),
      m = mem[b];
    let best = null;
    SPOT.forEach(([i, j], n) => {
      const dx = i * (sx * (j ? 0.75 : 1) + fs * 0.3 + w / 2),
        dy = j * (s * (i ? 0.75 : 1.1) + fs * 0.2 + h / 2),
        r = [x + dx - w / 2, y + dy - h / 2, x + dx + w / 2, y + dy + h / 2];
      let v = [0, 0.25, 0.1, 0.12, 0.5, 0.5, 0.6, 0.6][n] * fs * fs * 0.4;
      for (const d of done) v += over(r, d) * 6;
      for (const q of put)
        if (q[0] !== b)
          v += over(r, [q[2] - q[4], q[3] - q[4], q[2] + q[4], q[3] + q[4]]) * 5 * q[5];
      v += over(r, [o.cx - u * 0.05, o.cy - u * 0.05, o.cx + u * 0.05, o.cy + u * 0.05]) * 12;
      if (x > W[0] && x < W[2] && y > W[1] && y < W[3]) v += (w * h - over(r, W)) * 8;
      const far =
        Math.hypot((r[0] + r[2]) / 2 - o.cx, (r[1] + r[3]) / 2 - o.cy) + w * 0.3 - o.R * RING;
      if (far > 0) v += far * fs * 2;
      if (m && m.n === n) v -= fs * fs * 1.1;
      if (!best || v < best.v) best = { v, n, dx, dy, w, h };
    });
    const e = m ? 0.2 : 1,
      q = (mem[b] = {
        n: best.n,
        dx: (m?.dx || 0) * (1 - e) + best.dx * e,
        dy: (m?.dy || 0) * (1 - e) + best.dy * e,
      }),
      X = x + q.dx,
      Y = y + q.dy;
    done.push([x + best.dx - w / 2, y + best.dy - h / 2, x + best.dx + w / 2, y + best.dy + h / 2]);
    c.globalAlpha = L * (k >= 0.99 ? 1 : k * 0.8);
    c.lineWidth = fs * 0.28;
    c.strokeStyle = "rgba(22,24,48,.85)";
    const y1 = ro ? Y - fs * 0.45 : Y;
    c.strokeText(b, X, y1);
    c.fillStyle = out ? "#b9c3d9" : "#fff";
    c.fillText(b, X, y1);
    if (ro) {
      c.font = `600 ${fs * 0.82}px ${FONT.body}`;
      c.strokeText("retrograde", X, y1 + fs * 0.95);
      c.fillStyle = "#ffd9a0";
      c.fillText("retrograde", X, y1 + fs * 0.95);
    }
    c.globalAlpha = 1;
  }
}

function eclipse(c, x, y, r, p, kind) {
  // p 0..1, middle at .5
  const s = 1 - Math.min(1, p * 2),
    off = s * s * (3 - 2 * s) * 2.15 * r,
    full = ((q) => q * q * (3 - 2 * q))(Math.max(0, 1 - off / (r * 0.42)));
  c.save();
  const gk = kind === "total" ? 1 - full : 1;
  if (gk > 0) {
    const g = c.createRadialGradient(x, y, r * 0.8, x, y, r * 2.1);
    g.addColorStop(0, `rgba(243,196,105,${0.5 * gk})`);
    g.addColorStop(1, "rgba(243,196,105,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r * 2.1, 0, TAU);
    c.fill();
  }
  if (kind === "total" && full > 0) {
    const g = c.createRadialGradient(x, y, r * 0.9, x, y, r * 2.4);
    g.addColorStop(0, `rgba(255,250,235,${0.95 * full})`);
    g.addColorStop(0.18, `rgba(226,232,255,${0.5 * full})`);
    g.addColorStop(1, "rgba(226,232,255,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r * 2.4, 0, TAU);
    c.fill();
    c.strokeStyle = `rgba(255,250,235,${0.28 * full})`;
    c.lineCap = "round";
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * TAU + Math.sin(i * 7) * 0.07,
        l = 1.35 + 0.55 * Math.abs(Math.sin(i * 2.3) + 0.4 * Math.cos(i * 5));
      c.lineWidth = r * 0.035;
      c.beginPath();
      c.moveTo(x + r * 1.02 * Math.cos(a), y + r * 1.02 * Math.sin(a));
      c.lineTo(x + r * l * Math.cos(a), y + r * l * Math.sin(a));
      c.stroke();
    }
  }
  const h = c.createRadialGradient(x, y, 0, x, y, r);
  h.addColorStop(0, "#fff3d2");
  h.addColorStop(0.75, "#f9d27e");
  h.addColorStop(1, "#efb250");
  c.fillStyle = h;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
  const mr = kind === "total" ? r * 1.03 : r * 0.9;
  c.beginPath();
  c.arc(x + off * 0.94, y - off * 0.34, mr, 0, TAU);
  c.fillStyle = "#12101f";
  c.fill();
  c.restore();
}
function dimMoon(c, x, y, r, k) {
  planet(c, "Moon", x, y, r);
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.clip();
  const g = c.createRadialGradient(
    x + r * 0.9,
    y - r * 0.9,
    r * 0.2,
    x + r * 0.5,
    y - r * 0.5,
    r * 1.9,
  );
  g.addColorStop(0, `rgba(30,28,60,${0.72 * k})`);
  g.addColorStop(1, "rgba(30,28,60,0)");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
}

export const Sky = {
  SIGNS,
  GLYPH,
  MAIN,
  OUTER,
  ALL,
  COL,
  LANE,
  RING,
  DAY,
  at,
  fmt,
  draw,
  planet,
  earth,
  eclipse,
  dimMoon,
  pt,
  ang,
  mix,
  mod,
};
