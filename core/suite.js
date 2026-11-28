/* Local Sea (v1.2.0) — core/suite.js
   One IIFE, one global (Suite). Zero external dependencies.
   Preserves 100% suite.* localStorage compatibility + adds Abyssal Seapunk default,
   Sunlit Reef 99 light toggle, Calm Mode (suite.calm), pure-CSS atmospheric layers,
   inline Seapunk SVG sprite sheet, hardware LED freshness badges, cross-tool summary
   contract (Suite.summary), clipboard/download helpers, global prefs, and hosted PWA telemetry. */
(() => {
"use strict";

/* Safe storage backend: memory fallback when localStorage is unavailable
   (private mode, file:// quirks). Persistence is polite, never fatal. */
let persistentStorage = false;
const backend = (() => {
  try {
    const k = "__suite_t";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
    persistentStorage = true;
    return localStorage;
  } catch (e) {
    persistentStorage = false;
    const mem = new Map();
    return {
      getItem: k => (mem.has(k) ? mem.get(k) : null),
      setItem: (k, v) => { mem.set(k, String(v)); },
      removeItem: k => { mem.delete(k); },
      key: i => Array.from(mem.keys())[i] ?? null,
      get length() { return mem.size; }
    };
  }
})();

function assertNamespaced(key) {
  if (typeof key !== "string" || !key.startsWith("suite.")) {
    throw new Error('Suite.store keys must start with "suite." - got: ' + key);
  }
}

const store = {
  isPersistent() { return persistentStorage; },
  keys(prefix = "suite.") {
    const out = [];
    const p = typeof prefix === "string" && prefix.startsWith("suite.") ? prefix : "suite.";
    try {
      for (let i = 0; i < backend.length; i++) {
        const k = backend.key(i);
        if (k && k.startsWith(p)) out.push(k);
      }
    } catch (e) {}
    return out.sort();
  },
  get(key, fallback = null) {
    assertNamespaced(key);
    const raw = backend.getItem(key);
    if (raw === null) return fallback === undefined ? null : fallback;
    try { return JSON.parse(raw); } catch (e) { return raw; }
  },
  set(key, value) {
    assertNamespaced(key);
    try {
      const raw = typeof value === "string" ? value : JSON.stringify(value);
      backend.setItem(key, raw);
      return backend.getItem(key) === raw;
    } catch (e) { return false; }
  },
  remove(key) {
    assertNamespaced(key);
    try { backend.removeItem(key); return backend.getItem(key) === null; } catch (e) { return false; }
  },
  migrate(fns) {
    const KEY = "suite.meta.schemaVersion";
    let v = store.get(KEY, 0);
    if (typeof v !== "number" || !isFinite(v)) v = 0;
    for (; v < fns.length; v++) fns[v]();
    store.set(KEY, fns.length);
  }
};

/* ---- Local Sea Atmospheric Backdrop & Inline Seapunk SVG Sprites ---- */
const SVG_NS = "http://www.w3.org/2000/svg";
const SEA_SPRITES = [
  ["ico-dolphin", "0 0 32 32", [
    ["path", { d: "M4 22c4-10 14-14 23-10-3 2-5 4-4 7-4-2-9-1-12 3-2 2-5 2-7 0z", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linejoin": "round" }],
    ["circle", { cx: "20", cy: "13", r: "1.2", fill: "currentColor" }]
  ]],
  ["ico-globe", "0 0 32 32", [
    ["circle", { cx: "16", cy: "16", r: "12", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
    ["ellipse", { cx: "16", cy: "16", rx: "6", ry: "12", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }],
    ["line", { x1: "4", y1: "16", x2: "28", y2: "16", stroke: "currentColor", "stroke-width": "1.5" }],
    ["line", { x1: "6", y1: "10", x2: "26", y2: "10", stroke: "currentColor", "stroke-width": "1.2" }],
    ["line", { x1: "6", y1: "22", x2: "26", y2: "22", stroke: "currentColor", "stroke-width": "1.2" }]
  ]],
  ["ico-palm", "0 0 32 32", [
    ["path", { d: "M16 28V12M16 12C12 8 7 9 5 12M16 12C20 8 25 9 27 12M16 12C13 6 19 6 22 7M16 12C11 6 8 6 7 7", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }],
    ["path", { d: "M10 28h12", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }]
  ]],
  ["ico-yinyang", "0 0 32 32", [
    ["circle", { cx: "16", cy: "16", r: "12", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
    ["path", { d: "M16 4a6 6 0 0 1 0 12 6 6 0 0 0 0 12", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
    ["circle", { cx: "16", cy: "10", r: "1.6", fill: "currentColor" }],
    ["circle", { cx: "16", cy: "22", r: "1.6", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }]
  ]],
  ["ico-radar", "0 0 32 32", [
    ["circle", { cx: "16", cy: "16", r: "11", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
    ["circle", { cx: "16", cy: "16", r: "6", fill: "none", stroke: "currentColor", "stroke-width": "1.2", "stroke-dasharray": "2 2" }],
    ["path", { d: "M16 16l8-6", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }],
    ["circle", { cx: "16", cy: "16", r: "2", fill: "currentColor" }]
  ]],
  ["ico-hazard", "0 0 32 32", [
    ["path", { d: "M16 4L3 27h26L16 4z", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linejoin": "round" }],
    ["line", { x1: "16", y1: "12", x2: "16", y2: "19", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }],
    ["circle", { cx: "16", cy: "23", r: "1.4", fill: "currentColor" }]
  ]],
  ["ico-wave", "0 0 32 32", [
    ["path", { d: "M3 15c4-5 8-5 12 0s8 5 14 0M3 22c4-4 8-4 12 0s8 4 14 0", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }]
  ]],
  ["ico-money", "0 0 32 32", [
    ["rect", { x: "4", y: "7", width: "24", height: "18", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
    ["circle", { cx: "16", cy: "16", r: "4", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
    ["line", { x1: "7", y1: "11", x2: "9", y2: "11", stroke: "currentColor", "stroke-width": "2" }],
    ["line", { x1: "23", y1: "21", x2: "25", y2: "21", stroke: "currentColor", "stroke-width": "2" }]
  ]],
  ["ico-news", "0 0 32 32", [
    ["rect", { x: "5", y: "6", width: "22", height: "20", fill: "none", stroke: "currentColor", "stroke-width": "2" }],
    ["line", { x1: "9", y1: "12", x2: "23", y2: "12", stroke: "currentColor", "stroke-width": "2" }],
    ["line", { x1: "9", y1: "17", x2: "23", y2: "17", stroke: "currentColor", "stroke-width": "2" }],
    ["line", { x1: "9", y1: "21", x2: "17", y2: "21", stroke: "currentColor", "stroke-width": "2" }]
  ]],
  ["ico-share", "0 0 32 32", [
    ["path", { d: "M16 5v15M10 11l6-6 6 6M6 21v5h20v-5", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }]
  ]]
];

function injectSeaAtmosphere() {
  if (typeof document === "undefined" || !document.body) return;
  if (!document.querySelector(".caustic-bg")) {
    const caustic = document.createElement("div");
    caustic.className = "caustic-bg";
    caustic.setAttribute("aria-hidden", "true");
    const grid = document.createElement("div");
    grid.className = "wireframe-floor";
    grid.setAttribute("aria-hidden", "true");
    document.body.prepend(caustic, grid);
  }
  if (!document.querySelector(".scanlines")) {
    const scan = document.createElement("div");
    scan.className = "scanlines";
    scan.setAttribute("aria-hidden", "true");
    document.body.append(scan);
  }
  if (!document.getElementById("suiteSeaSprites")) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.id = "suiteSeaSprites";
    svg.style.display = "none";
    svg.setAttribute("aria-hidden", "true");
    for (const [id, vb, shapes] of SEA_SPRITES) {
      const sym = document.createElementNS(SVG_NS, "symbol");
      sym.id = id;
      sym.setAttribute("viewBox", vb);
      for (const [tag, attrs] of shapes) {
        const el = document.createElementNS(SVG_NS, tag);
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
        sym.append(el);
      }
      svg.append(sym);
    }
    document.body.prepend(svg);
  }
}

/* ---- Calm / Emergency High-Contrast Mode (suite.calm) ---- */
const CALM_KEY = "suite.calm";
function paintCalmButtons() {
  const on = calm.isOn();
  document.querySelectorAll("#calmBtn, .calm-btn").forEach(btn => {
    btn.setAttribute("aria-pressed", String(on));
    btn.classList.toggle("on", on);
    btn.title = on ? "Disable Calm Mode (restore Seapunk FX)" : "Enable Calm / High-Contrast Mode (freeze FX)";
  });
}
function applyCalmDom(on) {
  if (on) {
    document.documentElement.dataset.calm = "on";
    if (document.body) document.body.classList.add("calm-mode");
  } else {
    delete document.documentElement.dataset.calm;
    if (document.body) document.body.classList.remove("calm-mode");
  }
  paintCalmButtons();
}
const calm = {
  isOn() { return store.get(CALM_KEY) === "on"; },
  set(on) {
    const val = !!on;
    if (val) store.set(CALM_KEY, "on");
    else store.remove(CALM_KEY);
    applyCalmDom(val);
    try { window.dispatchEvent(new CustomEvent("suite:calmchange", { detail: { calm: val } })); } catch (e) {}
    return val;
  },
  toggle() { return calm.set(!calm.isOn()); },
  init() {
    applyCalmDom(calm.isOn());
    document.querySelectorAll("#calmBtn, .calm-btn").forEach(btn => {
      if (btn.dataset.calmBound) return;
      btn.dataset.calmBound = "1";
      btn.addEventListener("click", calm.toggle);
    });
    paintCalmButtons();
  }
};

/* ---- Theme: Abyssal Seapunk default (dark), Sunlit Reef 99 (light), or OS system ---- */
function activeTheme() {
  const dt = document.documentElement.dataset.theme;
  if (dt === "light") return "light";
  if (dt === "system") {
    return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  return "dark";
}
function paintThemeButtons() {
  const isDark = activeTheme() === "dark";
  document.querySelectorAll("#themeBtn, .theme-btn").forEach(btn => {
    btn.setAttribute("aria-pressed", String(isDark));
    btn.title = isDark ? "Switch to Sunlit Reef 99 (Light)" : "Switch to Abyssal Seapunk (Dark)";
  });
}
let themeListenersWired = false;
const theme = {
  init() {
    const saved = store.get("suite.theme");
    if (saved === "light" || saved === "dark" || saved === "system") {
      document.documentElement.dataset.theme = saved;
    } else {
      document.documentElement.dataset.theme = "dark";
    }
    injectSeaAtmosphere();
    document.querySelectorAll("#themeBtn, .theme-btn").forEach(btn => {
      if (!btn.getAttribute("aria-label")) btn.setAttribute("aria-label", "Toggle Abyssal dark / Sunlit Reef light theme");
      if (btn.closest(".app-bar, .hub-topbar")) {
        btn.classList.add("icon-btn");
        if (/theme/i.test(btn.textContent)) btn.textContent = "◐";
      }
      if (!btn.dataset.themeBound) {
        btn.dataset.themeBound = "1";
        btn.addEventListener("click", theme.toggle);
      }
    });
    paintThemeButtons();
    initToolChrome();
    calm.init();
    if (!themeListenersWired) {
      themeListenersWired = true;
      window.addEventListener("storage", e => {
        if (e.key === "suite.theme") {
          const s = store.get("suite.theme");
          document.documentElement.dataset.theme =
            (s === "light" || s === "dark" || s === "system") ? s : "dark";
          paintThemeButtons();
          try { window.dispatchEvent(new CustomEvent("suite:themechange", { detail: { theme: activeTheme() } })); } catch (_) {}
        }
        if (e.key === CALM_KEY) {
          applyCalmDom(calm.isOn());
          try { window.dispatchEvent(new CustomEvent("suite:calmchange", { detail: { calm: calm.isOn() } })); } catch (_) {}
        }
      });
    }
  },
  toggle() {
    const next = activeTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("suite.theme", next);
    paintThemeButtons();
    try { window.dispatchEvent(new CustomEvent("suite:themechange", { detail: { theme: next } })); } catch (e) {}
  },
  active: activeTheme
};

/* ---- fetch: one helper for the whole suite ---- */
async function fetchJSON(url, opts = {}) {
  const {
    timeout = 12000, cacheKey = null, ttl = 0, fallbackToCache = true,
    accept = "application/json", tries = 1, headers = {}
  } = opts;
  const fullKey = cacheKey ? "suite.cache." + cacheKey : null;
  const locationAtStart = JSON.stringify(store.get("suite.location"));

  let cached = null;
  if (fullKey) {
    const e = store.get(fullKey);
    if (e && typeof e === "object" && "t" in e && "v" in e) cached = e;
  }
  if (cached && ttl > 0 && Date.now() - cached.t < ttl) {
    return { v: cached.v, t: cached.t, stale: false, fromCache: true };
  }

  let lastErr = null;
  const n = Math.max(1, tries);
  for (let i = 0; i < n; i++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    try {
      const r = await fetch(url, {
        signal: ctrl.signal,
        headers: Object.assign(accept ? { "Accept": accept } : {}, headers)
      });
      clearTimeout(timer);
      if (r.ok) {
        const v = await r.json();
        if (JSON.stringify(store.get("suite.location")) !== locationAtStart) {
          const changed = new Error("active location changed during request");
          changed.locationChanged = true;
          throw changed;
        }
        const t = Date.now();
        if (fullKey) store.set(fullKey, { t, v });
        return { v, t, stale: false, fromCache: false };
      }
      lastErr = new Error("HTTP " + r.status);
      if (r.status === 404) break;
    } catch (e) {
      clearTimeout(timer);
      if (e && e.locationChanged) throw e;
      lastErr = (e && e.name === "AbortError") ? new Error("timed out") : e;
    }
    if (i < n - 1) await new Promise(res => setTimeout(res, 600 * (i + 1)));
  }
  if (fallbackToCache && cached) {
    if (JSON.stringify(store.get("suite.location")) !== locationAtStart) {
      const changed = new Error("active location changed during request");
      changed.locationChanged = true;
      throw changed;
    }
    return { v: cached.v, t: cached.t, stale: true, fromCache: true };
  }
  throw lastErr || new Error("fetch failed");
}

/* ---- escaping: mandatory for remote data interpolated into innerHTML ---- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---- a11y: mark an async result container so screen readers hear updates ---- */
function liveRegion(el) {
  el.setAttribute("aria-live", "polite");
  return el;
}

/* ---- shared locations ---- */
const LOCATIONS_KEY = "suite.locations";
const LOCATIONS_SCHEMA = 1;

function validLocation(l) {
  return l && typeof l === "object" && isFinite(l.lat) && isFinite(l.lon) &&
    Math.abs(+l.lat) <= 90 && Math.abs(+l.lon) <= 180;
}

function cleanLocation(l) {
  return { lat: +l.lat, lon: +l.lon, label: String(l.label || "").trim() };
}

const LOCATION_RESET_KEYS = [
  "suite.cache.wildfire.all",
  "suite.radar.station", "suite.tides.station", "suite.normals.station",
  "suite.state", "suite.alerts.seen"
];
function resetLocationState() {
  let n = 0;
  try {
    for (const k of LOCATION_RESET_KEYS) {
      if (backend.getItem(k) !== null) { backend.removeItem(k); n++; }
    }
  } catch (e) {}
  return n;
}

function readLocations() {
  const raw = store.get(LOCATIONS_KEY);
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.items)) return null;
  if (raw.schema !== undefined && raw.schema !== LOCATIONS_SCHEMA) {
    return { schema: raw.schema, activeId: null, items: [], unsupported: true };
  }
  const seen = new Set();
  const items = [];
  let damaged = false;
  for (const x of raw.items) {
    if (!validLocation(x) || typeof x.id !== "string" || !x.id || seen.has(x.id)) {
      damaged = true; continue;
    }
    seen.add(x.id);
    items.push(Object.assign({}, x, {
      id: x.id,
      label: String(x.label || "").trim(),
      lat: +x.lat,
      lon: +x.lon,
      revision: Math.max(1, Number.isInteger(x.revision) ? x.revision : 1)
    }));
  }
  const activeId = items.some(x => x.id === raw.activeId)
    ? raw.activeId : (items[0] ? items[0].id : null);
  if (damaged) {
    return { schema: LOCATIONS_SCHEMA, activeId: null, items: [], invalid: true };
  }
  return Object.assign({}, raw, { schema: LOCATIONS_SCHEMA, activeId, items });
}

function sameValue(a, b) {
  try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return false; }
}
function writeLocations(c) {
  const current = store.get(LOCATIONS_KEY);
  return sameValue(current, c) || store.set(LOCATIONS_KEY, c);
}
function mirrorLocation(item) {
  if (item) {
    const next = cleanLocation(item);
    return sameValue(store.get("suite.location"), next) || store.set("suite.location", next);
  }
  return store.get("suite.location") === null || store.remove("suite.location");
}
function activeItem(c) { return c && c.items.find(x => x.id === c.activeId) || null; }
function slug(s) {
  return String(s || "location").toLowerCase().normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) || "location";
}
function uniqueId(c, label) {
  const base = slug(label); let id = base, n = 2;
  while (c.items.some(x => x.id === id)) id = base + "-" + n++;
  return id;
}
function requireSupported(c) {
  if (c && c.unsupported) throw new Error("Saved locations were created by a newer Local Sea version");
  if (c && c.invalid) throw new Error("Saved locations are damaged; restore a backup before editing them");
  return c;
}

const loc = {
  get() {
    const l = store.get("suite.location");
    return validLocation(l) ? cleanLocation(l) : null;
  },
  set(l) {
    if (!validLocation(l)) {
      throw new Error("Suite.location.set needs {lat, lon}");
    }
    const next = cleanLocation(l);
    const c = readLocations();
    const item = activeItem(c);
    if (c && item) {
      const moved = item.lat !== next.lat || item.lon !== next.lon;
      item.lat = next.lat; item.lon = next.lon;
      item.label = next.label;
      if (moved) item.revision++;
      if (!writeLocations(c)) return false;
      const mirrored = mirrorLocation(item);
      if (moved && mirrored) resetLocationState();
      return mirrored;
    }
    return store.set("suite.location", next);
  }
};

const AUTO_KEY = "suite.location.auto";
const AUTO_DENIED_KEY = "suite.location.autoDenied";
const GEO_TIMEOUT_MS = 10000;

Object.assign(loc, {
  autoEnabled() { return store.get(AUTO_KEY) !== "off"; },
  autoDenied() { return store.get(AUTO_DENIED_KEY) === "denied"; },
  setAuto(on) {
    if (on) { store.remove(AUTO_DENIED_KEY); return store.remove(AUTO_KEY); }
    return store.set(AUTO_KEY, "off");
  },
  watch(callback) {
    const refresh = typeof callback === "function"
      ? callback : () => window.location.reload();
    const onStorage = e => {
      if (e.key === "suite.location") refresh(loc.get(), e);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  },
  autoPossible() {
    return !loc.get() && loc.autoEnabled() && !loc.autoDenied() &&
      typeof navigator !== "undefined" && !!navigator.geolocation;
  },
  auto() {
    const have = loc.get();
    if (have) return Promise.resolve(have);
    if (!loc.autoPossible()) return Promise.resolve(null);
    return new Promise(resolve => {
      let settled = false;
      const done = v => { if (!settled) { settled = true; resolve(v); } };
      try {
        navigator.geolocation.getCurrentPosition(
          pos => {
            const lat = +pos.coords.latitude.toFixed(4);
            const lon = +pos.coords.longitude.toFixed(4);
            try {
              loc.set({ lat, lon, label: "My location (" + lat + ", " + lon + ")" });
            } catch (e) { return done(null); }
            done(loc.get());
          },
          err => {
            if (!err || err.code !== 1) return done(null);
            let q = null;
            try {
              q = navigator.permissions && navigator.permissions.query({ name: "geolocation" });
            } catch (e) { q = null; }
            if (!q || typeof q.then !== "function") {
              store.set(AUTO_DENIED_KEY, "denied");
              return done(null);
            }
            q.then(
              s => { if (!s || s.state !== "prompt") store.set(AUTO_DENIED_KEY, "denied"); },
              () => { store.set(AUTO_DENIED_KEY, "denied"); }
            ).then(() => done(null), () => done(null));
          },
          { timeout: GEO_TIMEOUT_MS, maximumAge: 600000 }
        );
      } catch (e) { done(null); }
    });
  },
  autoBoot() {
    if (!loc.autoPossible()) return Promise.resolve(null);
    let typed = false;
    const mark = () => { typed = true; };
    const watch = typeof document !== "undefined" && document.addEventListener;
    if (watch) {
      document.addEventListener("input", mark, true);
      document.addEventListener("change", mark, true);
    }
    const unwatch = () => {
      if (!watch) return;
      document.removeEventListener("input", mark, true);
      document.removeEventListener("change", mark, true);
    };
    return loc.auto().then(l => {
      unwatch();
      if (l && !typed && typeof window !== "undefined") window.location.reload();
      return l;
    }, () => { unwatch(); return null; });
  }
});

const locations = {
  init() {
    let c = readLocations();
    if (c && (c.unsupported || c.invalid)) return c;
    if (c && c.items.length) {
      const item = activeItem(c);
      if (item) mirrorLocation(item);
      return c;
    }
    if (c) store.remove(LOCATIONS_KEY);
    const legacy = loc.get();
    if (!legacy) return { schema: LOCATIONS_SCHEMA, activeId: null, items: [] };
    const item = Object.assign({ id: "saved-location", revision: 1 }, legacy);
    item.label = legacy.label;
    c = { schema: LOCATIONS_SCHEMA, activeId: item.id, items: [item] };
    writeLocations(c);
    return c;
  },
  all() { return locations.init().items.map(x => Object.assign({}, x)); },
  active() {
    const c = locations.init();
    if (c.unsupported || c.invalid) {
      const legacy = loc.get();
      return legacy ? Object.assign({ id: null, storageIssue: c.unsupported ? "newer" : "invalid" }, legacy) : null;
    }
    const item = activeItem(c);
    return item ? Object.assign({}, item) : null;
  },
  add(l) {
    if (!validLocation(l)) throw new Error("Suite.locations.add needs valid {lat, lon}");
    const c = requireSupported(locations.init());
    const label = String(l.label || "").trim() || "Saved location";
    const item = Object.assign({ id: uniqueId(c, label), label, revision: 1 }, cleanLocation(l));
    item.label = label;
    c.items.push(item);
    const becomesActive = !c.activeId;
    if (becomesActive) c.activeId = item.id;
    const collectionSaved = writeLocations(c);
    const mirrored = collectionSaved && (!becomesActive || mirrorLocation(item));
    let purged = 0;
    if (becomesActive && mirrored) purged = resetLocationState();
    return { location: Object.assign({}, item), purged, saved: !!mirrored };
  },
  update(id, changes) {
    const c = requireSupported(locations.init());
    const item = c.items.find(x => x.id === id);
    if (!item) throw new Error("Unknown saved location: " + id);
    const candidate = {
      lat: changes && changes.lat !== undefined ? changes.lat : item.lat,
      lon: changes && changes.lon !== undefined ? changes.lon : item.lon,
      label: changes && changes.label !== undefined ? changes.label : item.label
    };
    if (!validLocation(candidate)) throw new Error("Suite.locations.update needs valid coordinates");
    const moved = item.lat !== +candidate.lat || item.lon !== +candidate.lon;
    item.lat = +candidate.lat; item.lon = +candidate.lon;
    item.label = String(candidate.label || "").trim() || item.label || "Saved location";
    if (moved) item.revision++;
    const collectionSaved = writeLocations(c);
    let mirrored = collectionSaved;
    let purged = 0;
    if (collectionSaved && c.activeId === id) {
      mirrored = mirrorLocation(item);
      if (moved && mirrored) purged = resetLocationState();
    }
    return { location: Object.assign({}, item), purged, saved: !!mirrored };
  },
  activate(id) {
    const c = requireSupported(locations.init());
    const item = c.items.find(x => x.id === id);
    if (!item) throw new Error("Unknown saved location: " + id);
    const changed = c.activeId !== id;
    c.activeId = id;
    const saved = writeLocations(c);
    const mirrored = saved && mirrorLocation(item);
    return { location: Object.assign({}, item),
      purged: changed && mirrored ? resetLocationState() : 0, saved: !!mirrored };
  },
  remove(id) {
    const c = requireSupported(locations.init());
    const i = c.items.findIndex(x => x.id === id);
    if (i < 0) return { removed: false, active: locations.active(), purged: 0 };
    const wasActive = c.activeId === id;
    c.items.splice(i, 1);
    if (wasActive) c.activeId = c.items[0] ? c.items[0].id : null;
    const saved = c.items.length ? writeLocations(c) : store.remove(LOCATIONS_KEY);
    const next = activeItem(c);
    const mirrored = !wasActive || (saved && mirrorLocation(next));
    return { removed: true, active: next ? Object.assign({}, next) : null,
      purged: wasActive && mirrored ? resetLocationState() : 0, saved: !!(saved && mirrored) };
  }
};

/* ---- API keys: suite.key.<name> ---- */
const DEMO_KEYS = {
  nasa: "DEMO_KEY",
  usda: "DEMO_KEY",
  bart: "MW9S-E7SL-26DU-VV8V"
};
function key(name) {
  const v = store.get("suite.key." + name);
  if (typeof v === "string" && v.trim()) return { value: v.trim(), isDemo: false };
  if (DEMO_KEYS[name]) return { value: DEMO_KEYS[name], isDemo: true };
  return { value: null, isDemo: false };
}

/* ---- favorites, recents & Calm Mode chrome injection ---- */
const FAV_KEY = "suite.hub.favorites";
const RECENTS_KEY = "suite.hub.recents";
const RECENTS_MAX = 10;

function toolId() {
  try {
    const file = decodeURIComponent((location.pathname.split("/").pop() || ""));
    const m = file.match(/^([a-z][a-z0-9-]*)\.html$/);
    if (m) return m[1];
    return /\/$/.test(location.pathname) ? "index" : null;
  } catch (e) { return null; }
}

const favorites = {
  all() {
    const v = store.get(FAV_KEY);
    return Array.isArray(v) ? v.filter(x => typeof x === "string" && x) : [];
  },
  has(id) { return favorites.all().includes(id); },
  toggle(id) {
    if (typeof id !== "string" || !id) return false;
    const cur = favorites.all();
    const next = cur.includes(id) ? cur.filter(x => x !== id) : cur.concat(id);
    return store.set(FAV_KEY, next) ? next.includes(id) : cur.includes(id);
  }
};

const recents = {
  all() {
    const v = store.get(RECENTS_KEY);
    if (!Array.isArray(v)) return [];
    return v.filter(x => x && typeof x === "object" &&
      typeof x.id === "string" && x.id && isFinite(x.t)).slice(0, RECENTS_MAX);
  },
  record(id) {
    if (typeof id !== "string" || !id || id === "index" || id === "settings") return false;
    const next = [{ id, t: Date.now() }]
      .concat(recents.all().filter(x => x.id !== id)).slice(0, RECENTS_MAX);
    return store.set(RECENTS_KEY, next);
  },
  clear() { return store.remove(RECENTS_KEY); }
};

function paintFavButtons() {
  document.querySelectorAll(".fav-btn[data-tool]").forEach(btn => {
    const on = favorites.has(btn.dataset.tool);
    btn.setAttribute("aria-pressed", String(on));
    btn.classList.toggle("on", on);
    btn.textContent = on ? "★" : "☆";
  });
}

function initToolChrome() {
  const anchor = document.querySelector("#themeBtn, .theme-btn");
  const id = toolId();
  const appBar = anchor && anchor.closest(".app-bar, .hub-topbar");
  const actionsGroup = anchor && (
    anchor.closest(".app-bar-actions, .app-actions, .hub-actions") ||
    (appBar && appBar.querySelector(".app-bar-actions, .app-actions, .hub-actions"))
  );

  /* Inject Calm Mode toggle button beside theme button on every page */
  if (anchor && !document.querySelector("#calmBtn, .calm-btn")) {
    const cbtn = document.createElement("button");
    cbtn.type = "button";
    cbtn.id = "calmBtn";
    cbtn.className = (actionsGroup || appBar) ? "calm-btn icon-btn" : "calm-btn";
    cbtn.textContent = "⚡";
    cbtn.setAttribute("aria-label", "Toggle Calm / High-Contrast Mode");
    cbtn.setAttribute("aria-pressed", String(calm.isOn()));
    if (actionsGroup && actionsGroup.contains(anchor)) {
      anchor.insertAdjacentElement("beforebegin", cbtn);
    } else if (actionsGroup) {
      actionsGroup.append(cbtn);
    } else {
      anchor.insertAdjacentElement("afterend", cbtn);
    }
  }

  if (!id || id === "index") return;
  recents.record(id);
  if (!anchor || document.querySelector(".fav-btn")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = (actionsGroup || appBar) ? "fav-btn icon-btn" : "fav-btn";
  btn.dataset.tool = id;
  btn.title = "Favorite this tool";
  btn.setAttribute("aria-label", "Favorite this tool — favorites appear first on the Local Sea hub");
  btn.addEventListener("click", () => { favorites.toggle(id); paintFavButtons(); });
  const calmAnchor = actionsGroup && actionsGroup.querySelector("#calmBtn, .calm-btn");
  if (actionsGroup) {
    const target = (calmAnchor && actionsGroup.contains(calmAnchor)) ? calmAnchor : anchor;
    if (actionsGroup.contains(target)) {
      target.insertAdjacentElement("beforebegin", btn);
    } else {
      actionsGroup.append(btn);
    }
  } else {
    anchor.insertAdjacentElement("afterend", btn);
    if (typeof getComputedStyle === "function" && getComputedStyle(anchor).position === "absolute") {
      btn.style.position = "absolute";
      btn.style.top = getComputedStyle(anchor).top;
      btn.style.right = ((anchor.offsetWidth || 78) + 6) + "px";
      btn.style.float = "none";
      btn.style.marginRight = "0";
    }
  }
  paintFavButtons();
  window.addEventListener("storage", e => { if (e.key === FAV_KEY) paintFavButtons(); });
}

/* ---- optional power-user relay ---- */
function relay(url) {
  const base = store.get("suite.relay.url");
  if (typeof base !== "string" || !base.trim()) return null;
  const b = base.trim().replace(/\/$/, "");
  return b + (b.includes("?") ? "&" : "?") + "url=" + encodeURIComponent(url);
}

/* ---- Shared UI helpers (Local Sea LED freshness, OS state boxes, toasts) ---- */
function fmtTime(ms) {
  if (!isFinite(ms)) return "";
  const d = new Date(ms);
  const sameDay = new Date().toDateString() === d.toDateString();
  const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return sameDay ? time : d.toLocaleDateString([], { month: "short", day: "numeric" }) + ", " + time;
}

function relTime(ms) {
  if (!isFinite(ms)) return "";
  const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return m + (m === 1 ? " minute ago" : " minutes ago");
  const h = Math.round(m / 60);
  if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
  const d = Math.round(h / 24);
  return d + (d === 1 ? " day ago" : " days ago");
}

const STATE_DEFAULTS = {
  loading:          { title: "Loading…", message: "Fetching telemetry…" },
  empty:            { title: "Nothing here yet", message: "" },
  error:            { title: "Couldn't load data", message: "Check your connection and try again." },
  offline:          { title: "Offline", message: "Network is unavailable and no cached copy exists yet." },
  "needs-key":      { title: "Free API key needed", message: "Add your free personal API key in Local Sea Settings to use this data source." },
  key:              { title: "Free API key needed", message: "Add your free personal API key in Local Sea Settings to use this data source." },
  "needs-location": { title: "Location needed", message: "Set your shared location to load local conditions." },
  location:         { title: "Location needed", message: "Set your shared location to load local conditions." },
  info:             { title: "", message: "" }
};

const ui = {
  fmtTime,
  relTime,
  state(el, opts = {}) {
    if (!el) return null;
    liveRegion(el);
    const o = typeof opts === "string" ? { kind: "info", message: opts } : (opts || {});
    const kind = o.kind || "info";
    const def = STATE_DEFAULTS[kind] || STATE_DEFAULTS.info;
    const title = o.title !== undefined ? o.title : def.title;
    const message = o.message !== undefined ? o.message : def.message;

    const box = document.createElement("div");
    box.className = "state-box msg state-" + kind;

    if (kind === "loading") {
      const sk = document.createElement("div");
      sk.className = "skel";
      sk.style.cssText = "height:56px;max-width:340px;margin:0 auto .85rem";
      box.append(sk);
    }
    if (title) {
      const h = document.createElement("div");
      h.className = "state-title big";
      h.textContent = title;
      box.append(h);
    }
    if (message) {
      const p = document.createElement("p");
      p.className = "state-desc";
      p.textContent = message;
      box.append(p);
    }
    if (o.detail) {
      const det = document.createElement("span");
      det.className = "detail";
      det.textContent = String(o.detail);
      box.append(det);
    }

    let actions = Array.isArray(o.actions) ? o.actions.slice() : null;
    if (!actions) {
      if (kind === "needs-key" || kind === "key") {
        actions = [{ label: "Open Settings → API keys", href: "settings.html#keysCard", primary: true }];
        if (o.signup) actions.unshift({ label: "Get free key ↗", href: o.signup, target: "_blank", primary: false });
      } else if (kind === "needs-location" || kind === "location") {
        actions = [{ label: "Set location in Settings →", href: "settings.html#prefsCard", primary: true }];
      }
    }
    if (actions && actions.length) {
      const row = document.createElement("div");
      row.className = "state-actions";
      for (const act of actions) {
        if (!act || !act.label) continue;
        const ctrl = document.createElement(act.href ? "a" : "button");
        ctrl.className = "btn " + (act.primary ? "btn-primary primary" : "btn-ghost ghost") + " btn-sm";
        ctrl.textContent = act.label;
        if (act.href) {
          ctrl.href = act.href;
          if (act.target) { ctrl.target = act.target; ctrl.rel = "noopener noreferrer"; }
        } else {
          ctrl.type = "button";
        }
        if (typeof act.onClick === "function") ctrl.addEventListener("click", act.onClick);
        row.append(ctrl);
      }
      box.append(row);
    }

    el.replaceChildren(box);
    return box;
  },

  freshness(targetOrOpts, maybeOpts) {
    const hasEl = targetOrOpts && typeof targetOrOpts === "object" && "nodeType" in targetOrOpts;
    const el = hasEl ? targetOrOpts : null;
    const o = (hasEl ? maybeOpts : targetOrOpts) || {};
    const stamp = o.t ? fmtTime(o.t) : "";
    let text = o.label || "";
    let cls = "badge-fresh led live";
    let dotCls = "ok";

    if (o.error) {
      text = text || "ERR · UNAVAILABLE";
      cls = "badge-offline led offline";
      dotCls = "err";
    } else if (o.stale || o.offline) {
      text = text || (stamp ? "OFFLINE · CACHED " + stamp : "OFFLINE · CACHED");
      cls = "badge-stale led cached";
      dotCls = "stale";
    } else if (o.fromCache) {
      text = text || (stamp ? "CACHED · " + stamp : "CACHED");
      cls = "badge-ok led cached";
      dotCls = "ok";
    } else {
      text = text || (stamp ? "LIVE · " + stamp : "LIVE");
      cls = "badge-fresh led live";
      dotCls = "ok";
    }

    const badge = document.createElement("span");
    badge.className = "badge " + cls;
    const dot = document.createElement("span");
    dot.className = "dot " + dotCls;
    dot.setAttribute("aria-hidden", "true");
    const lbl = document.createElement("span");
    lbl.textContent = text;
    badge.append(dot, lbl);

    if (el) {
      liveRegion(el);
      el.replaceChildren(badge);
      return el;
    }
    return badge;
  },

  toast(message, opts = {}) {
    if (typeof document === "undefined" || !document.body) return null;
    let region = document.getElementById("suiteToastRegion");
    if (!region) {
      region = document.createElement("div");
      region.id = "suiteToastRegion";
      region.className = "toast-region";
      liveRegion(region);
      document.body.append(region);
    }
    const item = document.createElement("div");
    item.className = "toast" + (opts.kind ? " toast-" + opts.kind : "");
    item.textContent = String(message || "");
    region.append(item);
    const ms = Math.max(800, Number(opts.duration) || 2600);
    setTimeout(() => { item.remove(); }, ms);
    return item;
  }
};

/* ---- Shared clipboard & download helpers (file://-safe) ---- */
async function copyText(text, fallbackEl) {
  const s = String(text == null ? "" : text);
  if (!s) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(s);
      return true;
    }
  } catch (e) {}
  try {
    if (fallbackEl && typeof fallbackEl.select === "function") {
      fallbackEl.focus();
      fallbackEl.select();
      return !!document.execCommand("copy");
    }
    const ta = document.createElement("textarea");
    ta.value = s;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    document.body.append(ta);
    ta.select();
    const ok = !!document.execCommand("copy");
    ta.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

function downloadBlob(filename, blob) {
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = String(filename || "download.bin");
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return true;
}

function downloadText(filename, text, mime = "text/plain;charset=utf-8") {
  return downloadBlob(filename, new Blob([String(text == null ? "" : text)], { type: mime }));
}

/* ---- Cross-tool versioned summary contract (suite.summary.<tool>) ---- */
const SUMMARY_PREFIX = "suite.summary.";
const summary = {
  write(id, payload) {
    if (typeof id !== "string" || !/^[a-z][a-z0-9-]*$/.test(id)) return false;
    if (!payload || typeof payload !== "object") return false;
    const active = loc.get();
    const rec = Object.assign({ schema: 1, t: Date.now(), status: "ok" }, payload);
    if (!rec.loc && active) rec.loc = { lat: active.lat, lon: active.lon, label: active.label };
    return store.set(SUMMARY_PREFIX + id, rec);
  },
  read(id) {
    if (typeof id !== "string" || !id) return null;
    const v = store.get(SUMMARY_PREFIX + id, null);
    return (v && typeof v === "object" && v.schema === 1) ? v : null;
  },
  all() {
    const out = {};
    for (const k of store.keys(SUMMARY_PREFIX)) {
      const id = k.slice(SUMMARY_PREFIX.length);
      const v = store.get(k, null);
      if (v && typeof v === "object" && v.schema === 1) out[id] = v;
    }
    return out;
  },
  clear(id) {
    if (id) return store.remove(SUMMARY_PREFIX + id);
    let n = 0;
    for (const k of store.keys(SUMMARY_PREFIX)) { if (store.remove(k)) n++; }
    return n;
  }
};

/* ---- Global display preferences (opt-in per tool) ---- */
const prefs = {
  units() {
    const p = store.get("suite.prefs.units", null);
    if (p === "metric" || p === "us") return p;
    return store.get("suite.units", null) === "C" ? "metric" : "us";
  },
  setUnits(v) {
    const next = v === "metric" ? "metric" : "us";
    return store.set("suite.prefs.units", next);
  },
  timeFormat() {
    return store.get("suite.prefs.timeFormat", null) === "24" ? "24" : "12";
  },
  setTimeFormat(v) {
    return store.set("suite.prefs.timeFormat", v === "24" ? "24" : "12");
  },
  reducedData() {
    return store.get("suite.prefs.reducedData", null) === "on";
  },
  setReducedData(on) {
    return on ? store.set("suite.prefs.reducedData", "on") : store.remove("suite.prefs.reducedData");
  }
};

/* ---- Hosted-only PWA telemetry & registration (inert from file://, forever) ---- */
const isHostedOrigin = location.protocol === "http:" || location.protocol === "https:";
let pwaDeferredPrompt = null;
let pwaUpdateReady = false;
const pwaListeners = new Set();
function notifyPwa() {
  for (const fn of pwaListeners) { try { fn(pwa.state()); } catch (e) {} }
}
const pwa = {
  isHosted() { return isHostedOrigin; },
  isControlled() { return isHostedOrigin && "serviceWorker" in navigator && !!navigator.serviceWorker.controller; },
  canInstall() { return isHostedOrigin && !!pwaDeferredPrompt; },
  updateAvailable() { return isHostedOrigin && pwaUpdateReady; },
  state() {
    return {
      hosted: isHostedOrigin,
      controlled: pwa.isControlled(),
      canInstall: pwa.canInstall(),
      updateAvailable: pwa.updateAvailable()
    };
  },
  onChange(fn) {
    if (typeof fn === "function") pwaListeners.add(fn);
    return () => pwaListeners.delete(fn);
  },
  async promptInstall() {
    if (!pwaDeferredPrompt) return { outcome: "unavailable" };
    const ev = pwaDeferredPrompt;
    pwaDeferredPrompt = null;
    ev.prompt();
    const res = await ev.userChoice.catch(() => ({ outcome: "dismissed" }));
    notifyPwa();
    return res;
  }
};

if (isHostedOrigin) {
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    pwaDeferredPrompt = e;
    notifyPwa();
  });
  window.addEventListener("appinstalled", () => {
    pwaDeferredPrompt = null;
    notifyPwa();
  });
  if ("serviceWorker" in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController) pwaUpdateReady = true;
      notifyPwa();
    });
    navigator.serviceWorker.register("sw.js").then(reg => {
      notifyPwa();
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener("statechange", () => {
          if (w.state === "installed" && navigator.serviceWorker.controller) {
            pwaUpdateReady = true;
            notifyPwa();
          }
        });
      });
    }).catch(() => {});
  }
}

window.Suite = { version: "1.2.0", theme, calm, fetchJSON, store, esc, liveRegion,
  location: loc, locations, favorites, favs: favorites, recents, key, relay, ui,
  copyText, downloadText, downloadBlob, summary, prefs, pwa };
})();
