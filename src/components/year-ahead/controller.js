// Runs the wheel and its date controls, plus the sign chart, the list of dates, and the video
// on pages that have them (/astrology/2027 has all of it). The markup is server-rendered;
// this finds its parts by `data-ya` and returns a function that takes everything down again.
// Loaded after the page is up, so none of it is in the first download.
//
// To put the wheel on another page: render <Wheel from to /> inside an element with
// `data-ya-root`, and <YearAheadRuntime from to /> next to it, with the same two dates.
// Positions run from mid November 2026 to early January 2028.
import { SCENES } from "@/lib/planets-2027/scenes";
import { FONT, Sky as S } from "@/lib/planets-2027/sky";
import DATA from "@/lib/planets-2027/events.json";

const { DAY, SIGNS, OUTER, COL, fmt, pt } = S;
const { events: EVENTS, bars: BARS, rx: RX, cuts: CUTS } = DATA;
const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );
const BAR0 = Date.parse("2027-01-01T06:00Z");
const BAR1 = Date.parse("2028-01-01T06:00Z");

// US Central: UTC-5 from March 14 to November 7, 2027, and UTC-6 the rest of the year.
const offset = (t) =>
  t >= Date.parse("2027-03-14T08:00Z") && t < Date.parse("2027-11-07T07:00Z") ? 5 : 6;
const local = (t) => new Date(t - offset(t) * 36e5);
const longDay = (t) => `${MONTHS[local(t).getUTCMonth()]} ${local(t).getUTCDate()}`;
const shortDay = (t) => `${MONTHS[local(t).getUTCMonth()].slice(0, 3)} ${local(t).getUTCDate()}`;
const clock = (t) => {
  const d = local(t);
  const h = d.getUTCHours();
  return `${h % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};

const ALL_MOMENTS = SCENES.filter((s) => s.at)
  .map((s) => ({ ...s, at: Date.parse(s.at) }))
  .sort((a, b) => a.at - b.at);
// Moments given as a day and not a minute: seasons, and the slow outer planets.
const dayOnly = (m) => m.kind === "season" || m.b.some((b) => OUTER.includes(b));

const TALKERS = ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
const PAIRS = TALKERS.flatMap((a, i) => TALKERS.slice(i + 1).map((b) => [a, b]));
const ASPECTS = [
  [0, "meets"],
  [60, "sextile"],
  [90, "square"],
  [120, "trine"],
  [180, "opposite"],
];

/** Which of the six are within `orb` degrees of an exact aspect, closest first. */
function talking(t, orb) {
  const out = [];
  for (const [a, b] of PAIRS) {
    const A = S.at(a, t).lon;
    const B = S.at(b, t).lon;
    const apart = Math.abs(((A - B + 540) % 360) - 180);
    for (const [angle, name] of ASPECTS) {
      const off = Math.abs(apart - angle);
      if (off < orb) out.push({ a, b, name, off, lon: A + (((B - A + 540) % 360) - 180) / 2 });
    }
  }
  return out.sort((x, y) => x.off - y.off);
}

/**
 * @param {HTMLElement} root
 * @param {{ from: string; to: string; onWatch?: () => void }} options `from` and `to` are the
 *   first and last day on the slider, as YYYY-MM-DD. `onWatch` runs once, when the video plays.
 * @returns {() => void}
 */
export function mount(root, { from, to, onWatch }) {
  const $ = (name) => root.querySelector(`[data-ya="${name}"]`);
  const FIRST = Date.parse(`${from}T00:00Z`);
  const LAST = Math.round((Date.parse(`${to}T00:00Z`) - FIRST) / DAY);
  /** Noon Central on the nth day of the slider. */
  const noon = (n) => {
    const d = FIRST + n * DAY;
    return d + (offset(d + 18 * 36e5) + 12) * 36e5;
  };
  const dayNo = (t) => Math.max(0, Math.min(LAST, Math.floor((local(t) - FIRST) / DAY)));
  const Y0 = noon(0);
  const Y1 = noon(LAST);
  const MOMENTS = ALL_MOMENTS.filter((m) => m.at > Y0 - DAY / 2 && m.at < Y1 + DAY / 2);
  const abort = new AbortController();
  const on = (target, type, fn) => target.addEventListener(type, fn, { signal: abort.signal });
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = calm ? "auto" : "smooth";

  // next/font gives the families generated names, so read them off the page.
  const css = getComputedStyle(document.body);
  FONT.body = css.getPropertyValue("--font-geist-sans") || FONT.body;
  FONT.head = css.getPropertyValue("--font-montserrat") || FONT.head;

  let t = Y0;
  /** Set while the wheel is on an exact moment: { m: index, dayOnly }. */
  let exact = null;
  let follow = null;
  let allPaths = false;
  let playing = false;
  let current = -2;
  let last = 0;
  let glide = null;
  let dirty = true;
  let settle = 0;
  let geo = null;
  let returnTo = null;
  let head = null;
  const labels = {};

  // ---- the wheel
  const canvas = $("wheel");
  const c = canvas.getContext("2d");

  function draw() {
    const W = canvas.clientWidth;
    if (!W) return;
    const dpr = Math.min(3, devicePixelRatio || 1);
    const px = Math.round(W * dpr);
    if (canvas.width !== px) canvas.width = canvas.height = px;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, W);
    const R = W / 2 - 3;
    geo = { cx: W / 2, cy: W / 2, R };

    const m = MOMENTS[current];
    const reach = 2.5 * DAY;
    const near = m && Math.abs(t - m.at) < reach ? 1 - (Math.abs(t - m.at) / reach) * 0.7 : 0;
    const signs = {};
    const lines = [];
    const rays = [];
    const marks = [];
    if (near && !follow) {
      for (const i of m.signs ?? []) signs[i] = near;
      for (const [a, b, kind] of m.lines ?? []) lines.push({ a, b, kind, k: near });
      if (m.mark != null) marks.push({ lon: m.mark, k: near });
    }
    for (const x of talking(t, 1.5)) {
      const k = 1 - x.off / 1.5;
      const known = lines.some((l) => (l.a === x.a && l.b === x.b) || (l.a === x.b && l.b === x.a));
      if (x.name === "meets") rays.push({ lon: x.lon, k });
      else if (!known) {
        const easy = x.name === "trine" || x.name === "sextile";
        lines.push({
          a: x.a,
          b: x.b,
          kind: easy ? "trine" : "square",
          k: x.name === "sextile" ? k * 0.45 : k,
        });
      }
    }

    const start = Y0 - 6 * 36e5;
    const end = Y1 + 6 * 36e5;
    const trails = [];
    if (follow && follow !== "Moon") {
      trails.push(
        { b: follow, t0: start, t1: end, a: 0.45 },
        { b: follow, t0: start, t1: t, a: 1 },
      );
    } else if (allPaths) {
      for (const b of ["Saturn", "Jupiter", "Mars", "Venus", "Mercury"])
        trails.push({ b, t0: start, t1: end, a: 0.85 });
    } else {
      for (const b of ["Mercury", "Venus", "Mars", "Jupiter", "Saturn"])
        trails.push({ b, t0: t - 45 * DAY, t1: t, a: 0.6, fade: 1 });
    }

    // The Moon laps the wheel every four weeks, so it sits out the fastest speed.
    const fast = playing && Number($("speed").value) > 10;
    const dim = (b) => {
      if (follow) return b === follow ? 1 : 0.32;
      if (OUTER.includes(b)) return 0.6;
      return b === "Moon" && fast ? 0 : 1;
    };
    S.draw(c, {
      ...geo,
      t,
      u: R * 1.06,
      fs: Math.max(13, R * 0.05),
      dim,
      signs,
      lines,
      rays,
      marks,
      trails,
      mem: labels,
      box: [0, 0, W, W],
    });
  }

  // ---- everything that changes with the day
  function paint() {
    $("date").textContent = longDay(t);
    $("clock").textContent = exact
      ? exact.dayOnly
        ? "around this day"
        : `${clock(t)} Central`
      : playing
        ? ""
        : "at noon, Central";
    const n = dayNo(t);
    const day = $("day");
    day.value = n;
    day.style.setProperty("--p", `${(n / LAST) * 100}%`);
    day.setAttribute("aria-valuetext", longDay(t));
    $("pick").value = local(t).toISOString().slice(0, 10);
    let k = -1;
    MOMENTS.forEach((m, i) => {
      if (m.at <= t + (exact ? 6e4 : DAY / 2)) k = i;
    });
    if (exact?.m != null) k = exact.m;
    if (k !== current) {
      current = k;
      card();
    }
    if (head) head.style.left = `calc(78px + (100% - 78px) * ${(t - BAR0) / (BAR1 - BAR0)})`;
    if (!playing || n % 2 === 0) table();
    dirty = true;
  }

  function card() {
    const m = MOMENTS[current];
    const s = m ?? SCENES.find((x) => x.id === "map");
    $("card-act").textContent = m ? root.dataset[`act${m.ch}`] : "Before anything happens";
    $("card-head").textContent = s.head;
    $("card-text").textContent = s.text;
    const facts = $("card-facts");
    facts.hidden = !m;
    if (m) {
      const where = m.b
        .filter((b) => !(b === "Sun" && m.b.includes("Moon")))
        .map((b) => `${b} at ${fmt(S.at(b, m.at).lon, 1)}`)
        .join(", ");
      facts.textContent = `${longDay(m.at)}${dayOnly(m) ? "" : `, ${clock(m.at)} Central`}. ${where}.`;
    }
    $("prev").disabled = current < 0;
    $("next").disabled = current >= MOMENTS.length - 1;
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === current));
  }

  const rows = {};
  const positions = $("positions");
  positions.textContent = "";
  for (const b of ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", ...OUTER]) {
    const dot = el("i");
    dot.style.background = COL[b];
    const where = el("span");
    const button = el("button", { type: "button" }, dot, el("b", { textContent: b }), where);
    on(button, "click", () => followBody(b));
    rows[b] = [button, where];
    positions.append(el("li", {}, button));
  }

  function table() {
    for (const b in rows) {
      const p = S.at(b, t);
      const where = rows[b][1];
      where.textContent = fmt(p.lon, 1);
      if (p.retro) where.append(", ", el("em", { textContent: "retrograde" }));
    }
    const now = talking(t, 2).slice(0, 3);
    const line = $("now");
    if (!now.length) {
      line.textContent = "Nobody's lined up closely today.";
      return;
    }
    line.textContent = "Lined up right now: ";
    now.forEach((x, i) => {
      if (i) line.append(i < now.length - 1 ? ", " : now.length > 2 ? ", and " : " and ");
      line.append(
        el("b", {
          textContent: x.name === "meets" ? `${x.a} with ${x.b}` : `${x.a} ${x.name} ${x.b}`,
        }),
      );
    });
    line.append(".");
  }

  const pressed = () => {
    for (const b in rows) rows[b][0].setAttribute("aria-pressed", String(b === follow));
  };
  function followBody(b) {
    follow = follow === b ? null : b;
    pressed();
    dirty = true;
  }

  function stop() {
    playing = false;
    glide = null;
    $("play").textContent = "Play";
  }
  function go(x, moment = null) {
    stop();
    t = Math.max(Y0 - DAY / 2, Math.min(Y1 + DAY / 2, x));
    exact = moment;
    paint();
  }
  function glideTo(x, moment = null) {
    if (calm) return go(x, moment);
    stop();
    exact = null;
    glide = {
      a: t,
      b: x,
      start: performance.now(),
      ms: Math.min(1400, 350 + (Math.abs(x - t) / DAY) * 12),
      moment,
    };
  }
  const jump = (i) => {
    const m = MOMENTS[i];
    if (m) glideTo(m.at, { m: i, dayOnly: dayOnly(m) });
  };

  const sky = $("sky");
  const top = () => sky.getBoundingClientRect().top;
  /** Brings the wheel into view, and offers the way back when it was far off. */
  function show(source) {
    const away = top();
    if (away > -120 && away < innerHeight * 0.4) return;
    returnTo = source ?? null;
    $("return").hidden = !source;
    sky.scrollIntoView({ behavior });
  }
  on($("return"), "click", () => {
    returnTo?.scrollIntoView({ behavior, block: "center" });
    returnTo?.focus({ preventScroll: true });
    $("return").hidden = true;
  });

  on($("play"), "click", () => {
    if (playing) {
      stop();
      return paint();
    }
    glide = null;
    if (t >= Y1 - DAY) t = Y0;
    exact = null;
    playing = true;
    last = 0;
    $("play").textContent = "Pause";
  });
  on($("back"), "click", () => go(noon(Math.max(0, dayNo(t) - 1))));
  on($("forward"), "click", () => go(noon(Math.min(LAST, dayNo(t) + 1))));
  on($("day"), "input", (e) => go(noon(Number(e.target.value))));
  on($("pick"), "change", (e) => {
    const n = Math.round((Date.parse(`${e.target.value}T00:00Z`) - FIRST) / DAY);
    if (n >= 0 && n <= LAST) go(noon(n));
  });
  on($("prev"), "click", () => (current > 0 ? jump(current - 1) : glideTo(Y0)));
  on($("next"), "click", () => jump(current + 1));
  on($("paths"), "click", (e) => {
    allPaths = !allPaths;
    follow = null;
    pressed();
    e.target.setAttribute("aria-pressed", String(allPaths));
    e.target.textContent = allPaths ? "Hide the paths" : "Show every path";
    dirty = true;
  });
  on(canvas, "click", (e) => {
    if (!geo) return;
    const r = canvas.getBoundingClientRect();
    let hit = null;
    let best = 26;
    for (const b of S.ALL) {
      const p = S.at(b, t);
      const [x, y] = pt(geo, p.lon, p.r);
      const d = Math.hypot(x - (e.clientX - r.left), y - (e.clientY - r.top));
      if (d < best) {
        best = d;
        hit = b;
      }
    }
    if (hit ?? follow) followBody(hit ?? follow);
  });

  const dots = $("dots");
  dots.textContent = "";
  MOMENTS.forEach((m) => {
    const i = el("i");
    i.style.left = `${(dayNo(m.at) / LAST) * 100}%`;
    dots.append(i);
  });

  // ---- who's in which sign
  const pc = (x) => `${((x - BAR0) / (BAR1 - BAR0)) * 100}%`;
  const width = (a, b) => `${((b - a) / (BAR1 - BAR0)) * 100}%`;
  const bars = $("bars");
  if (bars) buildBars();
  function buildBars() {
    bars.textContent = "";
    const months = el("div", { className: "lane" });
    MONTHS.forEach((m, i) => {
      const s = el("span", { textContent: m.slice(0, 3) });
      s.style.left = pc(Date.UTC(2027, i, 1, 6));
      months.append(s);
    });
    bars.append(el("div", { className: "bar months-row" }, el("b"), months));
    for (const b of ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", ...OUTER]) {
      const lane = el("div", { className: "lane" });
      for (const [sign, a, z] of BARS[b]) {
        const days = (z - a) / DAY;
        const name = SIGNS[sign];
        const s = el("s", {
          textContent: days > 21 ? name : days > 11 ? name.slice(0, 3) : "",
          title: `${b} in ${name}, ${shortDay(a)} to ${shortDay(z - 6e4)}`,
        });
        s.style.left = pc(a);
        s.style.width = width(a, z);
        s.style.background = COL[b];
        if (sign % 2) s.style.filter = "brightness(0.86)";
        lane.append(s);
      }
      for (const [a, z] of RX[b]) {
        const u = el("u");
        u.style.left = pc(a);
        u.style.width = width(a, z);
        lane.append(u);
      }
      bars.append(el("div", { className: "bar" }, el("b", { textContent: b }), lane));
    }
    head = el("div", { className: "playhead" });
    bars.append(head);
    on(bars, "click", (e) => {
      const r = bars.getBoundingClientRect();
      const f = (e.clientX - r.left - 78) / (r.width - 78);
      if (f < 0 || f > 1) return;
      go(noon(dayNo(BAR0 + f * (BAR1 - BAR0))));
      show(bars);
    });
  }

  // ---- the list of dates
  const FILTERS = [
    "Big moments",
    "Sun",
    "Mercury",
    "Venus",
    "Mars",
    "Jupiter",
    "Saturn",
    "Moon",
    "Everything",
  ];
  let filter = FILTERS[0];
  const filters = $("filters");
  if (filters) filters.textContent = "";
  for (const f of filters ? FILTERS : []) {
    const b = el("button", { type: "button", textContent: f });
    on(b, "click", () => {
      filter = f;
      list();
    });
    filters.append(b);
  }
  const momentOf = (e) =>
    MOMENTS.findIndex(
      (m) => Math.abs(m.at - e.t) < 9e5 && e.b.every((b) => m.b.includes(b) || b === "Sun"),
    );
  // `q` marks the outer planets, which stay in the background here.
  const isBig = (e) => {
    if (e.k === "eclipse" || momentOf(e) >= 0) return true;
    if (e.k === "enters") return e.b[0] === "Jupiter";
    if (e.k === "meets" && e.b.includes("Mercury") && e.b.includes("Sun")) return true;
    if (e.q) return false;
    if (e.k === "turns" || (e.k === "meets" && e.b.includes("Jupiter"))) return true;
    return (
      e.b[1] === "Saturn" && (e.b[0] === "Jupiter" || e.n.includes("opposite") || e.k === "meets")
    );
  };
  function list() {
    for (const b of filters.children)
      b.setAttribute("aria-pressed", String(b.textContent === filter));
    const whole = filter === "Everything";
    const big = filter === "Big moments";
    const found = whole ? EVENTS : EVENTS.filter((e) => (big ? isBig(e) : e.b.includes(filter)));
    const the = filter === "Sun" || filter === "Moon" ? "the " : "";
    $("count").textContent = `${found.length} dates${whole || big ? "" : ` for ${the}${filter}`}.`;
    const box = $("list");
    box.textContent = "";
    let month = -1;
    let section;
    for (const e of found) {
      const m = local(e.t).getUTCMonth();
      if (m !== month) {
        month = m;
        section = el("section", {}, el("h4", { textContent: MONTHS[m] }));
        box.append(section);
      }
      const k = momentOf(e);
      const name = e.k === "meets" && e.n.endsWith("the Sun") ? `${e.n}, cazimi` : e.n;
      const detail = [e.d, e.s ? "" : clock(e.t)].filter(Boolean).join(", ");
      const b = el(
        "button",
        { type: "button", className: k >= 0 ? "big" : "" },
        el("span", { textContent: shortDay(e.t) }),
        el("span", {}, el("b", { textContent: name }), el("small", { textContent: detail })),
      );
      b.dataset.at = e.t;
      if (k >= 0) b.dataset.m = k;
      if (e.s) b.dataset.day = "1";
      section.append(b);
    }
  }
  if (filters)
    on($("list"), "click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      glideTo(Number(b.dataset.at), {
        m: b.dataset.m ? Number(b.dataset.m) : null,
        dayOnly: Boolean(b.dataset.day),
      });
      show(b);
    });
  if (filters) list();

  // ---- the video
  const video = $("video");
  let watched = false;
  if (video)
    on(video, "play", () => {
      if (!watched) onWatch?.();
      watched = true;
    });
  function watch(id) {
    const cut = CUTS.find((q) => q[0] === id);
    if (!cut) return;
    const start = () => {
      video.currentTime = cut[1] + 0.02;
      video.play().catch(() => {});
    };
    // Nothing of the video is downloaded until somebody asks for it.
    if (video.readyState >= 1) start();
    else {
      video.addEventListener("loadedmetadata", start, { once: true, signal: abort.signal });
      video.preload = "metadata";
      video.load();
    }
    video.scrollIntoView({ behavior, block: "center" });
  }

  // Links in the page's own copy: data-go is a scene id or a UTC time, data-watch a scene id.
  on(root, "click", (e) => {
    const link = e.target.closest("[data-go], [data-watch]");
    if (!link) return;
    e.preventDefault();
    if (link.dataset.watch) return watch(link.dataset.watch);
    const i = MOMENTS.findIndex((m) => m.id === link.dataset.go);
    video?.pause();
    if (i >= 0) jump(i);
    else glideTo(Date.parse(link.dataset.go), { m: null, dayOnly: false });
    show(link);
  });

  // ---- start on today while it's 2027, and on January 1 the rest of the time
  const now = Date.now();
  if (now >= Y0 - DAY / 2 && now < Y1 + DAY / 2) {
    t = noon(dayNo(now));
    $("today").hidden = false;
    on($("today"), "click", () => go(noon(dayNo(Date.now()))));
  }

  let frame = 0;
  function tick(n) {
    frame = requestAnimationFrame(tick);
    if (glide) {
      const p = Math.min(1, (n - glide.start) / glide.ms);
      t = glide.a + (glide.b - glide.a) * Math.max(0, p * p * (3 - 2 * p));
      if (p >= 1) {
        t = glide.b;
        exact = glide.moment;
        glide = null;
      }
      paint();
    } else if (playing) {
      if (last) t += (Math.min(60, n - last) / 1000) * Number($("speed").value) * DAY;
      last = n;
      if (t >= Y1) {
        t = Y1;
        stop();
      }
      paint();
    }
    // A few extra frames after a change let the name labels finish gliding.
    if (dirty || settle > 0) {
      settle = dirty ? 14 : settle - 1;
      dirty = false;
      draw();
    }
  }
  const resize = new ResizeObserver(() => (dirty = true));
  resize.observe(canvas);
  const symbols = document.fonts.load("500 20px OMZodiac", "\u2648").catch(() => {});
  Promise.all([symbols, document.fonts.ready]).then(() => (dirty = true));
  pressed();
  paint();
  frame = requestAnimationFrame(tick);
  root.dataset.ready = "true";

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    abort.abort();
    video?.pause();
    delete root.dataset.ready;
  };
}
