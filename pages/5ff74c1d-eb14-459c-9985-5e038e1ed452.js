globalThis.__cursorCanvasSourceAnchors={"sourceFile":"racik-kombinasi-trope.canvas.tsx"};

const HOME = "../index.html";
const PAGE = 50;

const PRESETS = [
  { id: "manis", label: "GL Manis & Santai", include: ["Romantis Manis", "Kehidupan Sehari-hari"], exclude: ["Tragedi"], mode: "and" },
  { id: "transmigrasi", label: "Transmigrasi Balas Dendam", include: ["Transmigrasi", "Balas Dendam"], exclude: [], mode: "and" },
  { id: "pura", label: "Pura-Pura Pacaran Jadi Cinta", include: ["Pura-pura Pacaran", "Pura-pura berpacaran", "Pacar pura-pura", "Pernikahan pura-pura", "Pura-pura Jadi Nyata", "Pernikahan Kontrak"], exclude: ["Tragedi"], mode: "or" },
  { id: "istana", label: "Istana & Intrik", include: ["Kuno / Kerajaan", "Intrik Kekuasaan"], exclude: [], mode: "and" },
  { id: "hiburan", label: "Hiburan & Aktris", include: ["Dunia Hiburan"], exclude: [], mode: "and" },
  { id: "abo", label: "ABO / Omega", include: ["ABO"], exclude: [], mode: "and" },
  { id: "xianxia", label: "Kultivasi & Xianxia", include: ["Kultivasi / Xianxia"], exclude: [], mode: "and" },
  { id: "benci", label: "Putus Nyambung / Benci Jadi Cinta", include: ["Musuh Jadi Cinta", "Cinta & Benci", "Balikan setelah putus", "Balikan"], exclude: ["Tragedi"], mode: "or" }
];

const INCLUDE_PILLS = ["Romantis Manis", "Modern", "Transmigrasi", "Dunia Hiburan", "Kuno / Kerajaan", "ABO", "Kultivasi / Xianxia", "Masuk ke Novel", "Musuh Jadi Cinta", "Pernikahan Kontrak", "Balas Dendam", "Sistem"];
const AVOID_PILLS = ["Tragedi", "Cepat Lewat", "ABO", "Horor & Supranatural", "Kiamat", "Sistem", "Cinta Penuh Derita", "Hubungan Rumit"];
const SORTS = [
  { id: "likes", label: "Terpopuler / Rekomendasi" },
  { id: "pages", label: "Jumlah Halaman Terbanyak" },
  { id: "short", label: "Halaman Paling Ringkas" },
  { id: "acak", label: "Acak / Shuffle" }
];
const STATUSES_UI = [
  { id: "semua", label: "Semua" },
  { id: "Tamat", label: "Tamat" },
  { id: "ongoing", label: "On-going" }
];

const CSS_TEMPLATE = `
.gy-root{--bg:#ffffff;--ink:#1f2933;--card:#ffffff;--hero1:#fdeaf1;--hero2:#ffffff;--hero3:#fff1f6;--heroB:#f3c6d8;--kick:#c2255c;--title:#5a2340;--sub:#4b5a63;--statB:#f0dde6;--accent:#b0446f;--muted:#5b6b73;--sbB:#f0cddd;--sbBg:#fffafb;--clearBg:#fbeaf1;--toolB:#ecd9e2;--secB:#eee1e7;--chipBg:#ffffff;--chipInk:#5b4a53;--chipOn:#b0446f;--soft:#fdf6f9;--line:#f1e4ea;--foot:#8a979c;--teal:#0f7f78;--tealBg:#e6f6f3;--amber:#9a5b12;--amberBg:#fdf1df;--rose:#b0446f;--roseBg:#fbeaf1;--shadow:rgba(90,35,64,0.06);background:var(--bg);color:var(--ink);min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-text-size-adjust:100%}
.gy-root.gy-dark{--bg:BG;--ink:INK;--card:CARD;--hero1:color-mix(in srgb,#e0457b 24%,BG);--hero2:BG;--hero3:color-mix(in srgb,#c2557f 14%,BG);--heroB:color-mix(in srgb,#c2557f 38%,BG);--kick:#f7a8c4;--title:color-mix(in srgb,#f6c6d8 80%,INK);--sub:SUB;--statB:BORDER;--accent:#f09bbb;--muted:SUB;--sbB:color-mix(in srgb,#c2557f 42%,BG);--sbBg:SUBTLE;--clearBg:color-mix(in srgb,#c2557f 20%,BG);--toolB:BORDER;--secB:BORDER;--chipBg:SUBTLE;--chipInk:SUB;--chipOn:#c2557f;--soft:SUBTLE;--line:BORDER;--foot:SUB;--teal:#4fd1c5;--tealBg:color-mix(in srgb,#0f9d94 20%,BG);--amber:#e8a35c;--amberBg:color-mix(in srgb,#d69a2d 18%,BG);--rose:#f09bbb;--roseBg:color-mix(in srgb,#c2557f 20%,BG);--shadow:rgba(0,0,0,0.3)}
.gy-wrap{max-width:760px;margin:0 auto;padding:16px 14px 48px;overflow-x:hidden}
.gy-hero{border-radius:20px;padding:22px 20px 20px;background:linear-gradient(135deg,var(--hero1) 0%,var(--hero2) 55%,var(--hero3) 100%);border:1px solid var(--heroB);box-shadow:0 6px 20px rgba(194,85,127,0.08)}
.gy-kicker{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--kick)}
.gy-title{margin:4px 0 6px;font-size:27px;line-height:1.18;font-weight:900;color:var(--title)}
.gy-sub{margin:0;font-size:14.5px;line-height:1.55;color:var(--sub)}
.gy-stats{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.gy-stat{flex:1 1 100px;background:var(--card);border:1px solid var(--statB);border-radius:14px;padding:10px 12px}
.gy-stat b{display:block;font-size:22px;font-weight:900;color:var(--accent)}
.gy-stat span{font-size:12.5px;color:var(--muted)}
.gy-hero-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.gy-refresh{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;background:linear-gradient(135deg,#e0457b,#b0446f);color:#ffffff;font:inherit;font-size:14px;font-weight:800;border-radius:14px;padding:11px 16px;cursor:pointer;box-shadow:0 4px 12px rgba(176,68,111,0.22)}
.gy-refresh:active{transform:scale(0.98)}
.gy-refresh.alt{background:var(--card);color:var(--accent);border:1px solid var(--toolB);box-shadow:none}
.gy-back{display:inline-flex;align-items:center;gap:6px;margin:12px 2px 0;font-size:13.5px;font-weight:700;color:var(--accent);text-decoration:none}
.gy-search{position:sticky;top:0;z-index:5;background:var(--bg);padding:12px 0 8px;margin-top:6px}
.gy-searchbox{display:flex;align-items:center;gap:8px;border:2px solid var(--sbB);border-radius:16px;padding:0 6px 0 14px;background:var(--sbBg);box-shadow:0 3px 12px rgba(194,85,127,0.07)}
.gy-searchbox:focus-within{border-color:#c2557f}
.gy-ico{font-size:17px;line-height:1;color:var(--kick)}
.gy-input{flex:1;border:0;outline:0;background:transparent;font-size:15.5px;padding:13px 0;color:var(--ink);min-width:0}
.gy-input::-webkit-search-cancel-button{display:none}
.gy-clear{border:0;background:var(--clearBg);color:var(--accent);font-weight:800;font-size:13px;border-radius:12px;padding:9px 12px;cursor:pointer}
.gy-filters{display:flex;flex-direction:column;gap:8px;margin:4px 0 10px}
.gy-frow{display:flex;align-items:flex-start;gap:8px}
.gy-flabel{flex:none;width:72px;padding-top:8px;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.gy-chips{display:flex;gap:6px;flex-wrap:wrap;padding:2px 0 4px}
.gy-chip{flex:none;border:1px solid var(--toolB);background:var(--chipBg);color:var(--chipInk);font:inherit;font-size:13px;font-weight:700;border-radius:999px;padding:7px 12px;cursor:pointer;white-space:nowrap;max-width:100%}
.gy-chip.on{background:var(--chipOn);border-color:var(--chipOn);color:#ffffff}
.gy-chip.gy-toggle.on{background:#0f7f78;border-color:#0f7f78;color:#ffffff}
.gy-chip.gy-reset{color:var(--accent);border-style:dashed}
.gy-chip .cnt{font-weight:800;opacity:.88;margin-left:4px}
.gy-chip.avoid{border-color:#e3a0b4;color:#9b2c4a;background:#fff5f8}
.gy-chip.avoid.on{background:#9b2c4a;border-color:#9b2c4a;color:#ffffff}
.gy-root.gy-dark .gy-chip.avoid{border-color:#c2557f;color:#f7a8c4;background:color-mix(in srgb,#c2557f 16%,BG)}
.gy-root.gy-dark .gy-chip.avoid.on{background:#c2557f;border-color:#c2557f;color:#ffffff}
.gy-select{flex:1;min-width:0;width:100%;max-width:100%;border:1px solid var(--toolB);background:var(--chipBg);color:var(--ink);font:inherit;font-size:14px;font-weight:700;border-radius:12px;padding:9px 10px}
.gy-count{margin:2px 2px 10px;font-size:13px;color:var(--muted)}
.gy-grid{display:grid;grid-template-columns:1fr;gap:12px}
@media (min-width:680px){.gy-grid{grid-template-columns:1fr 1fr}}
.gy-card{border:1px solid var(--secB);border-left:5px solid var(--acc);border-radius:18px;background:var(--card);padding:14px 14px 12px;box-shadow:0 2px 10px var(--shadow);display:flex;flex-direction:column;gap:8px;min-width:0;max-width:100%}
.gy-card.gy-top3{border-color:#f3c6d8}
.gy-top{display:flex;align-items:flex-start;gap:8px}
.gy-rank{flex:none;min-width:34px;height:30px;padding:0 8px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:900;color:#b0245a;background:#fdeaf1;border:1px solid #f3c6d8;white-space:nowrap}
.gy-rank.top{color:#ffffff;background:linear-gradient(135deg,#e0457b,#b0245a);border-color:#b0245a}
.gy-root.gy-dark .gy-rank{color:#f7a8c4;background:color-mix(in srgb,#c2557f 22%,BG);border-color:color-mix(in srgb,#c2557f 42%,BG)}
.gy-root.gy-dark .gy-rank.top{color:#ffffff;background:linear-gradient(135deg,#d6336c,#a61e4d);border-color:#d6336c}
.gy-h{flex:1;min-width:0}
.gy-t{margin:0;font-size:16.5px;font-weight:800;line-height:1.3;color:var(--title);overflow-wrap:break-word}
.gy-o{margin-top:2px;font-size:12.5px;color:var(--muted);line-height:1.4;word-break:break-word}
.gy-pages{flex-shrink:0;white-space:nowrap;font-size:12.5px;font-weight:900;color:#ffffff;background:#0f7a70;border-radius:999px;padding:5px 10px;line-height:1.3}
.gy-pages.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700;white-space:normal;max-width:110px;text-align:center}
.gy-root.gy-dark .gy-pages{background:#0f8a7a}
.gy-a{font-size:13px;color:var(--sub)}
.gy-a b{font-weight:700;color:var(--ink)}
.gy-badges{display:flex;flex-wrap:wrap;gap:6px}
.gy-b{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px;line-height:1.4}
.gy-b-done{color:var(--teal);background:var(--tealBg)}
.gy-b-run{color:var(--amber);background:var(--amberBg)}
.gy-b-genre{color:var(--rose);background:var(--roseBg)}
.gy-b-rak{color:var(--muted);background:var(--soft);border:1px solid var(--line)}
.gy-likes{font-size:11.5px;font-weight:800;color:#ffffff;background:linear-gradient(135deg,#e0457b,#b0446f);border-radius:999px;padding:3px 9px;white-space:nowrap;line-height:1.4}
.gy-likes.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700}
.gy-syn{margin:0;font-size:14px;line-height:1.55;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
.gy-tags{display:flex;flex-wrap:wrap;gap:5px}
.gy-tag{font-size:11.5px;color:var(--muted);border:1px dashed var(--toolB);border-radius:8px;padding:2px 7px}
.gy-tag.hit{color:var(--rose);background:var(--roseBg);border-style:solid;border-color:#f3c6d8;font-weight:800}
.gy-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.gy-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--acc);background:var(--acc);color:#ffffff;font:inherit;font-size:12.5px;font-weight:800;border-radius:12px;padding:8px 11px;text-decoration:none;cursor:pointer;min-height:36px}
.gy-btn.gy-read{background:#0f7a70;border-color:#0f7a70;color:#ffffff}
.gy-btn.gy-altread{background:transparent;border-color:var(--acc);color:var(--acc)}
.gy-btn.gy-copy{background:transparent;color:var(--acc);border-color:var(--acc)}
.gy-btn.gy-copy.done{background:var(--tealBg);border-color:var(--teal);color:var(--teal)}
.gy-empty{padding:22px 14px;text-align:center;color:var(--muted);font-size:14.5px;border:1px dashed var(--toolB);border-radius:16px}
.gy-alert{padding:12px 14px;border-radius:14px;border:1px solid #f0d3a2;background:var(--amberBg);color:var(--amber);font-size:13.5px;font-weight:700;margin:8px 0 10px}
.gy-note{margin:14px 2px 0;font-size:12.5px;line-height:1.5;color:var(--muted)}
.gy-foot{margin-top:20px;text-align:center;font-size:12.5px;color:var(--foot)}
.gy-sec-title{margin:16px 2px 8px;font-size:16px;font-weight:900;color:var(--title)}
.gy-panel{border:1px solid var(--secB);border-radius:18px;background:var(--card);padding:12px 12px 10px;margin:10px 0;box-shadow:0 2px 10px var(--shadow)}
.gy-panel h2{margin:0 0 8px;font-size:15px;font-weight:900;color:var(--title)}
.gy-help{margin:0 0 8px;font-size:12.5px;line-height:1.45;color:var(--muted)}
.gy-picked{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px}
.gy-picked .gy-chip{white-space:normal}
.gy-combo{position:relative;margin-top:8px}
.gy-combo-trigger{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--toolB);background:var(--sbBg);color:var(--title);font:inherit;font-size:13.5px;font-weight:800;border-radius:14px;padding:10px 12px;cursor:pointer;min-height:42px;text-align:left}
.gy-combo.open .gy-combo-trigger,.gy-combo-trigger.on{border-color:#c2557f;box-shadow:0 0 0 2px rgba(194,85,127,0.12)}
.gy-combo-trigger .lbl{flex:1;min-width:0;overflow-wrap:anywhere}
.gy-combo-trigger .chev{flex:none;color:var(--accent);font-size:12px;transition:transform .18s}
.gy-combo.open .gy-combo-trigger .chev{transform:rotate(180deg)}
.gy-combo-menu{margin-top:8px;border:1px solid var(--toolB);border-radius:14px;background:var(--card);box-shadow:0 8px 22px var(--shadow);overflow:hidden}
.gy-combo-search{display:block;width:100%;border:0;border-bottom:1px solid var(--line);background:var(--sbBg);color:var(--ink);font:inherit;font-size:13.5px;padding:10px 12px;outline:none}
.gy-combo-list{max-height:280px;overflow:auto;-webkit-overflow-scrolling:touch}
.gy-combo-item{width:100%;display:flex;align-items:center;gap:8px;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--chipInk);font:inherit;font-size:13px;font-weight:700;padding:9px 12px;cursor:pointer;text-align:left;min-height:40px}
.gy-combo-item:last-child{border-bottom:0}
.gy-combo-item.on{background:var(--roseBg);color:var(--accent)}
.gy-combo-item .mark{flex:none;width:18px;height:18px;border-radius:6px;border:1.5px solid var(--toolB);display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:#ffffff}
.gy-combo-item.on .mark{background:#b0446f;border-color:#b0446f}
.gy-combo-item .name{flex:1;min-width:0;overflow-wrap:anywhere}
.gy-combo-item .cnt{flex:none;font-size:11.5px;font-weight:800;border-radius:999px;padding:1px 7px;background:var(--roseBg);color:var(--accent)}
.gy-combo-empty{padding:14px 12px;font-size:12.5px;color:var(--muted);line-height:1.45}
.gy-sumbar{display:flex;flex-direction:column;gap:6px;margin:8px 0 10px;padding:12px 14px;border:1px solid var(--statB);border-radius:14px;background:var(--soft)}
.gy-sumbar b{font-size:15px;color:var(--title)}
.gy-sumbar span{font-size:13px;line-height:1.45;color:var(--sub)}
.gy-pager{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:14px 0 4px}
.gy-pagebtn{border:1px solid var(--toolB);background:var(--card);color:var(--accent);font:inherit;font-size:13px;font-weight:800;border-radius:12px;padding:8px 12px;cursor:pointer;min-height:36px}
.gy-pagebtn.on{background:var(--chipOn);border-color:var(--chipOn);color:#ffffff}
.gy-pagebtn:disabled{opacity:.45;cursor:default}
.gy-recipe{display:inline-flex;align-items:center;gap:6px;margin-top:12px;max-width:100%;font-size:13px;font-weight:800;color:#8a4b08;background:#fff4df;border:1px solid #f0d3a2;border-radius:16px;padding:6px 12px;line-height:1.35;white-space:normal}
.gy-root.gy-dark .gy-recipe{color:#f0c27a;background:color-mix(in srgb,#d69a2d 22%,BG);border-color:color-mix(in srgb,#d69a2d 40%,BG)}
@media (max-width:520px){.gy-frow{flex-direction:column;gap:4px;min-width:0}.gy-flabel{width:auto;padding-top:0}.gy-title{font-size:24px}.gy-select{width:100%}}
`;

let TAGS = [];
let TAG_COUNTS = [];
let SHELVES = [];
let STATUSES = ["Tamat", "Berlanjut", "Dihentikan"];
let BOOKS = [];
let GENRES = ["Semua genre"];
let RAKS = ["Semua rak"];
let TAG_INDEX = {};
let TAG_BOOKS = [];

const norm = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function useThemeCss() {
  const theme = useGrokTheme();
  const css = CSS_TEMPLATE.replace(/BG/g, theme.bg.base).replace(/INK/g, theme.text.primary).replace(/CARD/g, theme.bg.elevated).replace(/SUBTLE/g, theme.bg.subtle).replace(/SUB\b/g, theme.text.secondary).replace(/BORDER/g, theme.border.default);
  return { dark: theme.kind === "dark", css };
}

function slugOf(u) {
  if (!u) return "";
  let s = String(u).trim().split("#")[0].split("?")[0];
  s = s.replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, "");
  s = s.replace(/^(?:www\.|m\.)/i, "");
  const low = s.toLowerCase();
  const at = low.indexOf("52shuku.net/");
  if (at >= 0) s = s.slice(at + "52shuku.net/".length);
  else if (/^gl\//i.test(s)) s = s;
  else if (/^[a-z0-9]+(?:_\d+)?\.html?$/i.test(s)) s = "bare/" + s;
  else return "";
  s = s.replace(/^\/+|\/+$/g, "");
  s = s.replace(/\.html?$/i, "");
  s = s.replace(/_\d+$/, "");
  return s.toLowerCase();
}

function looksLikeUrl(q) {
  const s = String(q || "").trim();
  return /52shuku/i.test(s) || /^https?:\/\//i.test(s) || /\.html?(\?|#|$)/i.test(s) || /^gl\//i.test(s);
}

function readLabel(u) {
  if (!u) return "Buka sumber ↗";
  if (u.indexOf("52shuku.net") >= 0) return "Baca di 52shuku ↗";
  if (u.indexOf("jjwxc.net") >= 0) return "Baca di JJWXC ↗";
  return "Baca terjemahan ↗";
}

async function fetchGzJson(url) {
  const res = await fetch(url, { cache: "force-cache" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const buf = new Uint8Array(await res.arrayBuffer());
  let text;
  if (buf.length > 2 && buf[0] === 31 && buf[1] === 139) {
    if (typeof DecompressionStream === "undefined") throw new Error("DecompressionStream tidak didukung");
    const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
    text = await new Response(stream).text();
  } else {
    text = new TextDecoder("utf-8").decode(buf);
  }
  return JSON.parse(text);
}

function shelfName(idx) {
  const row = SHELVES[idx];
  return row ? row[1] : "";
}

function primaryShelf(sh) {
  if (!sh || !sh.length) return "";
  for (let i = 0; i < sh.length; i++) {
    const row = SHELVES[sh[i][0]];
    if (row && row[2] === "rak") return row[1];
  }
  return shelfName(sh[0][0]);
}

function prepare(d, synMap, synFallback) {
  TAGS = d.tags || [];
  TAG_COUNTS = d.tagCounts || [];
  SHELVES = d.shelves || [];
  STATUSES = d.statuses || ["Tamat", "Berlanjut", "Dihentikan"];
  const authors = d.authors || [];
  const genres = d.genres || [];
  const syn = synMap || {};
  const fb = synFallback || {};
  TAG_INDEX = {};
  TAGS.forEach((t, i) => {
    TAG_INDEX[t] = i;
  });
  TAG_BOOKS = TAGS.map(() => []);
  BOOKS = (d.books || []).map((r, bi) => {
    const tagIds = r[8] || [];
    const tags = tagIds.map((t) => TAGS[t] || "").filter(Boolean);
    tagIds.forEach((tid) => {
      if (TAG_BOOKS[tid]) TAG_BOOKS[tid].push(bi);
    });
    const shelves = (r[9] || []).map((pair) => shelfName(pair[0])).filter(Boolean);
    const extra = r[13] || {};
    const alts = extra.alt || [];
    const id = r[11] || "";
    const b = {
      i: bi,
      t: r[0] || "",
      o: r[1] || "",
      a: authors[r[2]] || "",
      g: genres[r[3]] || "",
      p: r[4] || 0,
      k: r[5] || 0,
      st: STATUSES[r[7]] || "Tamat",
      fav: !!(r[6]),
      qw: false,
      tr: tags,
      tagIds,
      tagSet: new Set(tagIds),
      shelves,
      s: primaryShelf(r[9] || []),
      u: r[10] || "",
      id,
      slug: slugOf(r[10] || ""),
      y: syn[id] || fb[id] || "",
      alt: alts
    };
    b.qw = b.tr.indexOf("Cepat Lewat") >= 0 || /lintas dunia cepat|transmigrasi cepat|quick wear/i.test(b.g || "");
    b.hay = norm([b.t, b.o, b.a, b.g, b.s, b.u, b.tr.join(" "), b.shelves.join(" "), alts.join(" ")].join(" "));
    return b;
  });
  const gset = [];
  const gseen = new Set();
  BOOKS.forEach((b) => {
    if (b.g && !gseen.has(b.g)) {
      gseen.add(b.g);
      gset.push(b.g);
    }
  });
  gset.sort((a, b) => a.localeCompare(b, "id"));
  GENRES = ["Semua genre"].concat(gset);
  RAKS = ["Semua rak"].concat(SHELVES.map((s) => s[1]));
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "0";
    ta.style.width = "2em";
    ta.style.height = "2em";
    ta.style.padding = "0";
    ta.style.border = "none";
    ta.style.outline = "none";
    ta.style.boxShadow = "none";
    ta.style.background = "transparent";
    ta.style.opacity = "0";
    ta.style.fontSize = "16px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  } catch (_e) {
    return false;
  }
}

function CopyLinkButton({ url }) {
  const [copied, setCopied] = useState(false);
  const showCopied = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2e3);
  };
  const onCopy = () => {
    const fallbackOk = fallbackCopy(url);
    const clip = typeof navigator !== "undefined" ? navigator.clipboard : void 0;
    if (clip && typeof clip.writeText === "function") {
      clip.writeText(url).then(() => showCopied()).catch(() => {
        if (fallbackOk || fallbackCopy(url)) showCopied();
      });
      if (fallbackOk) showCopied();
    } else if (fallbackOk) {
      showCopied();
    }
  };
  return /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-btn gy-copy" + (copied ? " done" : ""), onClick: onCopy, "aria-label": copied ? "Tautan tersalin" : "Salin tautan", title: url, children: copied ? "✓ Tersalin" : "Salin tautan" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 1, columnNumber: 1 }, this);
}

function BookCard({ b, n, include }) {
  const top = n <= 3;
  const hit = new Set(include || []);
  return /* @__PURE__ */ jsxDEV("article", { className: "gy-card" + (top ? " gy-top3" : ""), style: { ["--acc"]: top ? "#b0245a" : "#d6336c" }, children: [
    /* @__PURE__ */ jsxDEV("div", { className: "gy-top", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "gy-rank" + (top ? " top" : ""), "aria-label": "Nomor " + n, children: "#" + n }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 1 }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "gy-h", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "gy-t", children: b.t }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 2 }, this),
        b.o ? /* @__PURE__ */ jsxDEV("div", { className: "gy-o", children: b.o }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 3 }, this) : null
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 4 }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "gy-pages" + (b.p ? "" : " none"), children: b.p ? fmt(b.p) + " halaman" : "Halaman tidak tercatat" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 5 }, this)
    ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 6 }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "gy-a", children: ["Penulis: ", /* @__PURE__ */ jsxDEV("b", { children: b.a || "Tidak tercatat" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 7 }, this)] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 8 }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "gy-badges", children: [
      b.st === "Tamat" ? /* @__PURE__ */ jsxDEV("span", { className: "gy-b gy-b-done", children: "Tamat" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 9 }, this) : /* @__PURE__ */ jsxDEV("span", { className: "gy-b gy-b-run", children: b.st || "On-going" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 10 }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "gy-likes" + (b.k ? "" : " none"), children: b.k ? "👍 " + fmt(b.k) + " suka" : "Suka tidak tercatat" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 11 }, this),
      b.g ? /* @__PURE__ */ jsxDEV("span", { className: "gy-b gy-b-genre", children: b.g }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 12 }, this) : null,
      b.s ? /* @__PURE__ */ jsxDEV("span", { className: "gy-b gy-b-rak", children: b.s }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 13 }, this) : null
    ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 14 }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "gy-syn", children: b.y || "Sinopsis belum tersedia." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 15 }, this),
    b.tr.length ? /* @__PURE__ */ jsxDEV("div", { className: "gy-tags", children: b.tr.map((t) => /* @__PURE__ */ jsxDEV("span", { className: hit.has(t) ? "gy-tag hit" : "gy-tag", children: hit.has(t) ? "✓ " + t : t }, t, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 16 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 17 }, this) : null,
    /* @__PURE__ */ jsxDEV("div", { className: "gy-actions", children: [
      b.u ? /* @__PURE__ */ jsxDEV("a", { className: b.u.indexOf("52shuku.net") >= 0 ? "gy-btn gy-read" : "gy-btn gy-altread", href: b.u, target: "_blank", rel: "noopener noreferrer", children: readLabel(b.u) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 18 }, this) : null,
      b.u ? /* @__PURE__ */ jsxDEV(CopyLinkButton, { url: b.u }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 19 }, this) : null
    ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 20 }, this)
  ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 2, columnNumber: 21 }, this);
}

function pageButtons(page, pages) {
  const out = [];
  const add = (n) => {
    if (n >= 1 && n <= pages && out.indexOf(n) < 0) out.push(n);
  };
  add(1);
  for (let i = page - 1; i <= page + 1; i++) add(i);
  add(pages);
  out.sort((a, b) => a - b);
  return out;
}

function mulberry32(a) {
  let t0 = a >>> 0;
  return () => {
    t0 = t0 + 1831565813 | 0;
    let t = Math.imul(t0 ^ t0 >>> 15, 1 | t0);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function shuffleList(list, seed) {
  const arr = list.slice();
  const rnd = mulberry32(seed >>> 0);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function bookPassesBase(b, q, genre, rak, status, hideFav, hideQw) {
  if (genre !== "Semua genre" && b.g !== genre) return false;
  if (rak !== "Semua rak" && b.shelves.indexOf(rak) < 0 && b.s !== rak) return false;
  if (status === "Tamat" && b.st !== "Tamat") return false;
  if (status === "ongoing" && b.st === "Tamat") return false;
  if (hideFav && b.fav) return false;
  if (hideQw && b.qw) return false;
  const query = String(q || "").trim();
  if (!query) return true;
  if (looksLikeUrl(query)) {
    const slug = slugOf(query);
    if (slug && b.slug && (b.slug === slug || b.slug.endsWith("/" + slug) || slug.endsWith("/" + b.slug))) return true;
    const low = query.toLowerCase();
    return !!(b.u && (b.u.toLowerCase().indexOf(low) >= 0 || low.indexOf(b.u.toLowerCase()) >= 0));
  }
  return b.hay.indexOf(norm(query)) >= 0;
}

function bookPassesTropes(b, include, exclude, mode) {
  for (let i = 0; i < exclude.length; i++) {
    const id = TAG_INDEX[exclude[i]];
    if (id != null && b.tagSet.has(id)) return false;
  }
  if (!include.length) return true;
  if (mode === "or") {
    for (let i = 0; i < include.length; i++) {
      const id = TAG_INDEX[include[i]];
      if (id != null && b.tagSet.has(id)) return true;
    }
    return false;
  }
  for (let i = 0; i < include.length; i++) {
    const id = TAG_INDEX[include[i]];
    if (id == null || !b.tagSet.has(id)) return false;
  }
  return true;
}

function filterBooks(opts) {
  const out = [];
  for (let i = 0; i < BOOKS.length; i++) {
    const b = BOOKS[i];
    if (!bookPassesBase(b, opts.q, opts.genre, opts.rak, opts.status, opts.hideFav, opts.hideQw)) continue;
    if (!bookPassesTropes(b, opts.include, opts.exclude, opts.mode)) continue;
    out.push(b);
  }
  return out;
}

function basePoolOf(opts) {
  const out = [];
  for (let i = 0; i < BOOKS.length; i++) {
    const b = BOOKS[i];
    if (bookPassesBase(b, opts.q, opts.genre, opts.rak, opts.status, opts.hideFav, opts.hideQw)) out.push(b);
  }
  return out;
}

function countInBase(base, include, exclude, mode) {
  let n = 0;
  for (let i = 0; i < base.length; i++) {
    if (bookPassesTropes(base[i], include, exclude, mode)) n++;
  }
  return n;
}

function countWith(opts, extraInclude, extraExclude, base) {
  const include = extraInclude ? opts.include.concat(extraInclude.filter((t) => opts.include.indexOf(t) < 0)) : opts.include;
  const exclude = extraExclude ? opts.exclude.concat(extraExclude.filter((t) => opts.exclude.indexOf(t) < 0)) : opts.exclude;
  const pool = base || basePoolOf(opts);
  const probe = extraInclude && extraInclude.length === 1 ? extraInclude[0] : extraExclude && extraExclude.length === 1 ? extraExclude[0] : "";
  const probeId = probe ? TAG_INDEX[probe] : null;
  if (probeId != null && TAG_BOOKS[probeId] && TAG_BOOKS[probeId].length < pool.length) {
    const allow = new Set(pool.map((b) => b.i));
    let n = 0;
    const rows = TAG_BOOKS[probeId];
    for (let i = 0; i < rows.length; i++) {
      const bi = rows[i];
      if (!allow.has(bi)) continue;
      if (bookPassesTropes(BOOKS[bi], include, exclude, opts.mode)) n++;
    }
    if (extraInclude && opts.mode === "or") {
      // ATAU: hasil = yang sudah cocok, plus novel yang baru masuk karena trope tambahan.
      const seen = new Set();
      let m = 0;
      for (let i = 0; i < pool.length; i++) {
        const b = pool[i];
        if (!bookPassesTropes(b, include, exclude, opts.mode)) continue;
        if (seen.has(b.i)) continue;
        seen.add(b.i);
        m++;
      }
      return m;
    }
    if (extraExclude) {
      return countInBase(pool, opts.include, exclude, opts.mode);
    }
    return n;
  }
  return countInBase(pool, include, exclude, opts.mode);
}

function recipeText(include, exclude, mode) {
  const parts = [];
  if (include.length) parts.push((mode === "or" ? "ATAU: " : "DAN: ") + include.join(" + "));
  else parts.push("Semua trope");
  if (exclude.length) parts.push("hindari " + exclude.join(", "));
  return parts.join(" · ");
}

function existingTags(list) {
  return (list || []).filter((t) => TAG_INDEX[t] != null);
}

function TropeCombo({ kind, open, setOpen, query, setQuery, selected, onToggle, countOf, total }) {
  const nq = norm(query);
  const visible = [];
  for (let i = 0; i < TAGS.length; i++) {
    const t = TAGS[i];
    if (nq && norm(t).indexOf(nq) < 0) continue;
    visible.push(t);
  }
  const avoid = kind === "avoid";
  return /* @__PURE__ */ jsxDEV("div", { className: open ? "gy-combo open" : "gy-combo", children: [
    /* @__PURE__ */ jsxDEV("button", { type: "button", className: selected.length ? "gy-combo-trigger on" : "gy-combo-trigger", "aria-expanded": open, "aria-haspopup": "listbox", onClick: () => setOpen(!open), children: [
      /* @__PURE__ */ jsxDEV("span", { className: "lbl", children: selected.length ? "Cari di " + fmt(total) + " trope · " + fmt(selected.length) + " dipilih" : "Cari di semua " + fmt(total) + " trope…" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 1 }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "chev", "aria-hidden": "true", children: "▾" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 2 }, this)
    ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 3 }, this),
    open ? /* @__PURE__ */ jsxDEV("div", { className: "gy-combo-menu", role: "listbox", "aria-multiselectable": "true", "aria-label": avoid ? "Cari trope yang dihindari" : "Cari trope wajib ada", children: [
      /* @__PURE__ */ jsxDEV("input", { className: "gy-combo-search", type: "search", value: query, placeholder: "Ketik nama trope, misalnya Amnesia atau Istana…", "aria-label": "Cari trope", onChange: (e) => setQuery(e.target.value) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 4 }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "gy-combo-list", children: visible.length ? visible.map((t) => {
        const on = selected.indexOf(t) >= 0;
        return /* @__PURE__ */ jsxDEV("button", { type: "button", role: "option", "aria-selected": on, className: on ? "gy-combo-item on" : "gy-combo-item", onClick: () => onToggle(t), children: [
          /* @__PURE__ */ jsxDEV("span", { className: "mark", "aria-hidden": "true", children: on ? "✓" : "" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 5 }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "name", children: t }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 6 }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "cnt", children: fmt(countOf(t)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 7 }, this)
        ] }, t, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 8 }, this);
      }) : /* @__PURE__ */ jsxDEV("div", { className: "gy-combo-empty", children: "Tidak ada trope yang cocok dengan pencarian ini." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 9 }, this) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 10 }, this)
    ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 11 }, this) : null
  ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 3, columnNumber: 12 }, this);
}

function LoadedApp() {
  const { dark, css } = useThemeCss();
  const [include, setInclude] = useState([]);
  const [exclude, setExclude] = useState([]);
  const [mode, setMode] = useState("and");
  const [presetId, setPresetId] = useState("");
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("Semua genre");
  const [rak, setRak] = useState("Semua rak");
  const [status, setStatus] = useState("semua");
  const [hideFav, setHideFav] = useState(false);
  const [hideQw, setHideQw] = useState(false);
  const [sort, setSort] = useState("likes");
  const [page, setPage] = useState(1);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [incOpen, setIncOpen] = useState(false);
  const [excOpen, setExcOpen] = useState(false);
  const [incQ, setIncQ] = useState("");
  const [excQ, setExcQ] = useState("");

  const opts = { q, genre, rak, status, include, exclude, mode, hideFav, hideQw };
  const basePool = useMemo(() => basePoolOf(opts), [q, genre, rak, status, hideFav, hideQw]);

  const resetPage = () => setPage(1);
  const goPage = (n) => {
    setPage(n);
    const el = document.querySelector(".gy-sumbar");
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleInclude = (tag) => {
    setPresetId("");
    setInclude((cur) => cur.indexOf(tag) >= 0 ? cur.filter((t) => t !== tag) : cur.concat([tag]));
    setExclude((cur) => cur.filter((t) => t !== tag));
    resetPage();
  };
  const toggleExclude = (tag) => {
    setPresetId("");
    setExclude((cur) => cur.indexOf(tag) >= 0 ? cur.filter((t) => t !== tag) : cur.concat([tag]));
    setInclude((cur) => cur.filter((t) => t !== tag));
    resetPage();
  };

  const applyPreset = (p) => {
    setPresetId(p.id);
    setInclude(existingTags(p.include));
    setExclude(existingTags(p.exclude));
    setMode(p.mode || "and");
    resetPage();
  };

  const resetAll = () => {
    setInclude([]);
    setExclude([]);
    setMode("and");
    setPresetId("");
    setQ("");
    setGenre("Semua genre");
    setRak("Semua rak");
    setStatus("semua");
    setHideFav(false);
    setHideQw(false);
    setSort("likes");
    setIncQ("");
    setExcQ("");
    setIncOpen(false);
    setExcOpen(false);
    resetPage();
  };

  const randomRecipe = () => {
    const pool = BOOKS.filter((b) => b.tr.length >= 2);
    if (!pool.length) return;
    for (let attempt = 0; attempt < 40; attempt++) {
      const book = pool[Math.floor(Math.random() * pool.length)];
      const fun = book.tr.filter((t) => {
        const c = TAG_COUNTS[TAG_INDEX[t]] || 0;
        return c >= 8 && c <= 1800 && t !== "Modern";
      });
      const source = fun.length >= 2 ? fun : book.tr.slice();
      const shuffled = source.slice();
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = tmp;
      }
      const n = Math.min(shuffled.length, Math.random() < 0.45 ? 3 : 2);
      const picked = shuffled.slice(0, n);
      if (picked.length < 2) continue;
      let avoid = [];
      if (Math.random() < 0.55) {
        const cand = AVOID_PILLS.filter((t) => TAG_INDEX[t] != null && picked.indexOf(t) < 0 && book.tr.indexOf(t) < 0);
        if (cand.length) avoid = [cand[Math.floor(Math.random() * cand.length)]];
      }
      const next = { q: "", genre: "Semua genre", rak: "Semua rak", status: "semua", include: picked, exclude: avoid, mode: "and" };
      if (filterBooks(next).length) {
        setInclude(picked);
        setExclude(avoid);
        setMode("and");
        setPresetId("");
        setQ("");
        setGenre("Semua genre");
        setRak("Semua rak");
        setStatus("semua");
        setHideFav(false);
        setHideQw(false);
        resetPage();
        return;
      }
    }
  };

  const reshuffle = () => {
    let s = (Math.floor(Math.random() * 4294967296) ^ Date.now() & 4294967295) >>> 0;
    if (!s) s = 1;
    setShuffleSeed(s);
    setSort("acak");
    resetPage();
  };

  const pool = useMemo(() => basePool.filter((b) => bookPassesTropes(b, include, exclude, mode)), [basePool, include, exclude, mode]);
  const ranked = useMemo(() => {
    if (sort === "acak") return shuffleList(pool, shuffleSeed);
    const arr = pool.slice();
    if (sort === "pages") arr.sort((a, b) => (b.p || 0) - (a.p || 0) || (b.k || 0) - (a.k || 0) || a.t.localeCompare(b.t, "id"));
    else if (sort === "short") arr.sort((a, b) => ((a.p || 1e9) - (b.p || 1e9)) || (b.k || 0) - (a.k || 0) || a.t.localeCompare(b.t, "id"));
    else arr.sort((a, b) => (b.k || 0) - (a.k || 0) || (b.p || 0) - (a.p || 0) || a.t.localeCompare(b.t, "id"));
    return arr;
  }, [pool, sort, shuffleSeed]);

  const pages = Math.max(1, Math.ceil(ranked.length / PAGE));
  const safePage = Math.min(page, pages);
  const displayed = ranked.slice((safePage - 1) * PAGE, safePage * PAGE);
  const recipe = recipeText(include, exclude, mode);

  const includeCount = (tag) => {
    if (include.indexOf(tag) >= 0) return pool.length;
    return countWith(opts, [tag], null, basePool);
  };
  const excludeCount = (tag) => {
    if (exclude.indexOf(tag) >= 0) return pool.length;
    return countWith(opts, null, [tag], basePool);
  };

  const includePills = INCLUDE_PILLS.filter((t) => TAG_INDEX[t] != null);
  const avoidPills = AVOID_PILLS.filter((t) => TAG_INDEX[t] != null);

  return /* @__PURE__ */ jsxDEV("div", { className: dark ? "gy-root gy-dark" : "gy-root", children: [
    /* @__PURE__ */ jsxDEV("style", { children: css }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 1 }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "gy-wrap", children: [
      /* @__PURE__ */ jsxDEV("header", { className: "gy-hero", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "gy-kicker", children: "Daftar Pustaka · Koleksi Baihe" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 2 }, this),
        /* @__PURE__ */ jsxDEV("h1", { className: "gy-title", children: "Racik Kombinasi Trope" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 3 }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "gy-sub", children: "Racik resep bacaan dari seluruh " + fmt(BOOKS.length) + " judul dan " + fmt(TAGS.length) + " trope. Pilih trope wajib ada, hindari yang tidak diinginkan, lalu lihat novel yang cocok lengkap dengan sinopsis utuh bahasa Indonesia." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 4 }, this),
        /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("span", { className: "gy-recipe", children: recipe }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 5 }, this) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 6 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-stats", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "gy-stat", children: [/* @__PURE__ */ jsxDEV("b", { children: fmt(BOOKS.length) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 7 }, this), /* @__PURE__ */ jsxDEV("span", { children: "judul di katalog" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 8 }, this)] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 9 }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "gy-stat", children: [/* @__PURE__ */ jsxDEV("b", { children: fmt(TAGS.length) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 10 }, this), /* @__PURE__ */ jsxDEV("span", { children: "trope tersedia" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 11 }, this)] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 12 }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "gy-stat", children: [/* @__PURE__ */ jsxDEV("b", { children: fmt(pool.length) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 13 }, this), /* @__PURE__ */ jsxDEV("span", { children: "judul cocok" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 14 }, this)] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 15 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 16 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-hero-actions", children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-refresh", onClick: randomRecipe, children: "↻ Acak Racikan" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 17 }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-refresh alt", onClick: resetAll, children: "Reset Racikan" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 18 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 19 }, this)
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 20 }, this),
      /* @__PURE__ */ jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 21 }, this),

      /* @__PURE__ */ jsxDEV("section", { className: "gy-panel", children: [
        /* @__PURE__ */ jsxDEV("h2", { children: "Resep Populer" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 22 }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "gy-help", children: "Ketuk satu resep untuk langsung mengisi trope wajib ada dan yang dihindari." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 23 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-chips", children: PRESETS.map((p) => /* @__PURE__ */ jsxDEV("button", { type: "button", className: presetId === p.id ? "gy-chip on" : "gy-chip", "aria-pressed": presetId === p.id, onClick: () => applyPreset(p), children: p.label }, p.id, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 24 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 25 }, this)
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 26 }, this),

      /* @__PURE__ */ jsxDEV("section", { className: "gy-panel", children: [
        /* @__PURE__ */ jsxDEV("h2", { children: "Trope Wajib Ada" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 27 }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "gy-help", children: "DAN menampilkan novel yang memuat semua trope terpilih. ATAU menampilkan novel yang memuat salah satunya. Angka di pil adalah jumlah judul jika trope itu ditambahkan ke racikan saat ini." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 28 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-chips", children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: mode === "and" ? "gy-chip gy-toggle on" : "gy-chip gy-toggle", "aria-pressed": mode === "and", onClick: () => { setMode("and"); setPresetId(""); resetPage(); }, children: "DAN (Cocok Semua)" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 29 }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: mode === "or" ? "gy-chip gy-toggle on" : "gy-chip gy-toggle", "aria-pressed": mode === "or", onClick: () => { setMode("or"); setPresetId(""); resetPage(); }, children: "ATAU (Salah Satu)" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 30 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 31 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-chips", children: includePills.map((t) => {
          const on = include.indexOf(t) >= 0;
          return /* @__PURE__ */ jsxDEV("button", { type: "button", className: on ? "gy-chip on" : "gy-chip", "aria-pressed": on, onClick: () => toggleInclude(t), children: [t, /* @__PURE__ */ jsxDEV("span", { className: "cnt", children: "(" + fmt(includeCount(t)) + ")" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 32 }, this)] }, t, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 33 }, this);
        }) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 34 }, this),
        include.length ? /* @__PURE__ */ jsxDEV("div", { className: "gy-picked", children: include.map((t) => /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-chip on", "aria-label": "Hapus " + t, onClick: () => toggleInclude(t), children: t + " ×" }, t, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 35 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 36 }, this) : null,
        /* @__PURE__ */ jsxDEV(TropeCombo, { kind: "include", open: incOpen, setOpen: setIncOpen, query: incQ, setQuery: setIncQ, selected: include, onToggle: toggleInclude, countOf: includeCount, total: TAGS.length }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 37 }, this)
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 38 }, this),

      /* @__PURE__ */ jsxDEV("section", { className: "gy-panel", children: [
        /* @__PURE__ */ jsxDEV("h2", { children: "Trope Hindari" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 39 }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "gy-help", children: "Novel yang memuat salah satu trope ini akan disembunyikan. Angka di pil adalah sisa judul jika trope itu dihindari." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 40 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-chips", children: avoidPills.map((t) => {
          const on = exclude.indexOf(t) >= 0;
          return /* @__PURE__ */ jsxDEV("button", { type: "button", className: on ? "gy-chip avoid on" : "gy-chip avoid", "aria-pressed": on, onClick: () => toggleExclude(t), children: [t, /* @__PURE__ */ jsxDEV("span", { className: "cnt", children: "(" + fmt(excludeCount(t)) + ")" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 41 }, this)] }, t, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 42 }, this);
        }) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 43 }, this),
        exclude.length ? /* @__PURE__ */ jsxDEV("div", { className: "gy-picked", children: exclude.map((t) => /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-chip avoid on", "aria-label": "Hapus hindari " + t, onClick: () => toggleExclude(t), children: "Hindari " + t + " ×" }, t, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 44 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 45 }, this) : null,
        /* @__PURE__ */ jsxDEV(TropeCombo, { kind: "avoid", open: excOpen, setOpen: setExcOpen, query: excQ, setQuery: setExcQ, selected: exclude, onToggle: toggleExclude, countOf: excludeCount, total: TAGS.length }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 46 }, this)
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 47 }, this),

      /* @__PURE__ */ jsxDEV("div", { className: "gy-search", children: /* @__PURE__ */ jsxDEV("div", { className: "gy-searchbox", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "gy-ico", "aria-hidden": "true", children: "⌕" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 48 }, this),
        /* @__PURE__ */ jsxDEV("input", { className: "gy-input", type: "search", value: q, placeholder: "Cari judul, judul asli, penulis, atau tempel tautan 52shuku…", "aria-label": "Cari novel", onChange: (e) => { setQ(e.target.value); resetPage(); } }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 49 }, this),
        q ? /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-clear", onClick: () => { setQ(""); resetPage(); }, children: "Hapus" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 50 }, this) : null
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 51 }, this) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 52 }, this),

      /* @__PURE__ */ jsxDEV("div", { className: "gy-filters", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "gy-frow", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "gy-flabel", children: "Genre" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 53 }, this),
          /* @__PURE__ */ jsxDEV("select", { className: "gy-select", "aria-label": "Saring berdasarkan genre", value: genre, onChange: (e) => { setGenre(e.target.value); resetPage(); }, children: GENRES.map((g) => /* @__PURE__ */ jsxDEV("option", { value: g, children: g }, g, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 54 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 55 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 56 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-frow", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "gy-flabel", children: "Rak" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 57 }, this),
          /* @__PURE__ */ jsxDEV("select", { className: "gy-select", "aria-label": "Saring berdasarkan rak", value: rak, onChange: (e) => { setRak(e.target.value); resetPage(); }, children: RAKS.map((s) => /* @__PURE__ */ jsxDEV("option", { value: s, children: s }, s, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 58 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 59 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 60 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-frow", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "gy-flabel", children: "Status" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 61 }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "gy-chips", children: STATUSES_UI.map((s) => /* @__PURE__ */ jsxDEV("button", { type: "button", className: status === s.id ? "gy-chip on" : "gy-chip", "aria-pressed": status === s.id, onClick: () => { setStatus(s.id); resetPage(); }, children: s.label }, s.id, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 62 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 63 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 64 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-frow", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "gy-flabel", children: "Saring" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 90 }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "gy-chips", children: [
            /* @__PURE__ */ jsxDEV("button", { type: "button", className: hideFav ? "gy-chip gy-toggle on" : "gy-chip gy-toggle", "aria-pressed": hideFav, onClick: () => { setHideFav(!hideFav); resetPage(); }, children: hideFav ? "✓ Kecualikan Rak Favorit Baihe" : "Kecualikan Rak Favorit Baihe" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 91 }, this),
            /* @__PURE__ */ jsxDEV("button", { type: "button", className: hideQw ? "gy-chip gy-toggle on" : "gy-chip gy-toggle", "aria-pressed": hideQw, onClick: () => { setHideQw(!hideQw); resetPage(); }, children: hideQw ? "✓ Kecualikan Quick Wear / Transmigrasi Cepat" : "Kecualikan Quick Wear / Transmigrasi Cepat" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 92 }, this)
          ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 93 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 94 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-frow", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "gy-flabel", children: "Urut" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 65 }, this),
          /* @__PURE__ */ jsxDEV("select", { className: "gy-select", "aria-label": "Urutkan hasil", value: sort, onChange: (e) => { setSort(e.target.value); resetPage(); }, children: SORTS.map((s) => /* @__PURE__ */ jsxDEV("option", { value: s.id, children: s.label }, s.id, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 66 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 67 }, this)
        ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 68 }, this),
        sort === "acak" ? /* @__PURE__ */ jsxDEV("div", { className: "gy-hero-actions", children: /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-refresh alt", onClick: reshuffle, children: "↻ Acak ulang urutan" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 69 }, this) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 70 }, this) : null
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 71 }, this),

      /* @__PURE__ */ jsxDEV("div", { className: "gy-sumbar", children: [
        /* @__PURE__ */ jsxDEV("b", { children: fmt(ranked.length) + " novel cocok" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 72 }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Racikan aktif: " + recipe + " · menampilkan " + displayed.length + " judul · halaman " + safePage + " dari " + pages }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 73 }, this)
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 74 }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "gy-count", children: "Menampilkan " + displayed.length + " dari " + fmt(ranked.length) + " judul yang cocok" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 75 }, this),
      displayed.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "gy-empty", children: "Belum ada judul yang cocok. Coba longgarkan racikan, ganti DAN/ATAU, atau tekan Reset Racikan." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 76 }, this) : /* @__PURE__ */ jsxDEV("div", { className: "gy-grid", children: displayed.map((b, i) => /* @__PURE__ */ jsxDEV(BookCard, { b, n: (safePage - 1) * PAGE + i + 1, include }, b.id, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 77 }, this)) }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 78 }, this),
      pages > 1 ? /* @__PURE__ */ jsxDEV("div", { className: "gy-pager", children: [
        /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-pagebtn", disabled: safePage <= 1, onClick: () => goPage(safePage - 1), children: "Sebelumnya" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 79 }, this)
      ].concat(pageButtons(safePage, pages).map((n, i, arr) => {
        const gap = i > 0 && n - arr[i - 1] > 1;
        const btn = /* @__PURE__ */ jsxDEV("button", { type: "button", className: n === safePage ? "gy-pagebtn on" : "gy-pagebtn", onClick: () => goPage(n), children: String(n) }, "p" + n, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 80 }, this);
        return gap ? [/* @__PURE__ */ jsxDEV("span", { children: "…" }, "e" + n, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 81 }, this), btn] : btn;
      })).concat([
        /* @__PURE__ */ jsxDEV("button", { type: "button", className: "gy-pagebtn", disabled: safePage >= pages, onClick: () => goPage(safePage + 1), children: "Berikutnya" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 82 }, this)
      ]) }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 83 }, this) : null,
      /* @__PURE__ */ jsxDEV("p", { className: "gy-note", children: "Katalog dan 933 trope dimuat dari indeks bersama. Sinopsis ditampilkan lengkap dalam bahasa Indonesia. Tag bertanda ✓ adalah trope wajib ada yang cocok pada novel itu. Jumlah halaman dan suka mengikuti catatan 52shuku." }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 84 }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "gy-foot", children: "Daftar Pustaka · Koleksi Baihe · Racik Kombinasi Trope" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 85 }, this)
    ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 86 }, this)
  ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 4, columnNumber: 87 }, this);
}

function App() {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const d = await fetchGzJson(new URL("../data/filter-index.json.gz", location.href).href);
        let syn = {};
        try {
          const s = await fetchGzJson(new URL("../data/synopses.json.gz", location.href).href);
          syn = (s && s.byId) || s || {};
        } catch (_e) {
          syn = {};
        }
        let fb = {};
        try {
          const idx = await fetchGzJson(new URL("../data/search-index.json.gz", location.href).href);
          fb = (idx && idx.synFallback) || {};
        } catch (_e) {
          fb = {};
        }
        prepare(d, syn, fb);
        if (alive) setReady(true);
      } catch (_e) {
        if (alive) setFailed(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);
  const { dark, css } = useThemeCss();
  if (!ready) {
    return /* @__PURE__ */ jsxDEV("div", { className: dark ? "gy-root gy-dark" : "gy-root", children: [
      /* @__PURE__ */ jsxDEV("style", { children: css }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 5, columnNumber: 1 }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "gy-wrap", children: [
        /* @__PURE__ */ jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 5, columnNumber: 2 }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gy-empty", children: failed ? "Data koleksi gagal dimuat. Coba muat ulang halaman." : "Memuat koleksi Baihe…" }, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 5, columnNumber: 3 }, this)
      ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 5, columnNumber: 4 }, this)
    ] }, void 0, true, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 5, columnNumber: 5 }, this);
  }
  return /* @__PURE__ */ jsxDEV(LoadedApp, {}, void 0, false, { fileName: "racik-kombinasi-trope.canvas.tsx", lineNumber: 5, columnNumber: 6 }, this);
}

export {
  App as default
};
