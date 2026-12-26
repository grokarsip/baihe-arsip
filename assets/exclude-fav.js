(function () {
  "use strict";
  if (window.__baiheExcludeFav) return;
  window.__baiheExcludeFav = true;

  var SKIP = {
    "1345b7ad-55fb-47af-8b72-28fe1fe61d56": 1,
    "26394dbe-f874-4f6d-a454-5fe48cea8ac6": 1,
    "e6add9d7-9a91-4859-bd17-c4d7f5d2f798": 1,
    "5cda8125-c301-4b4a-a182-087f080b750f": 1,
    "6c82593f-e511-4e58-80a1-8df0de8ab36c": 1,
    "0bcba68c-5686-4f63-ae2f-156334691ee9": 1,
    "8903aaff-3b76-4eef-b993-561d7e8441de": 1,
    "2ecf1ae2-0f7a-44b9-b063-8eca7c4c1179": 1,
    "9b2f918e-1695-4569-837d-24fdf5759817": 1,
    "7862c223-aac1-411d-8af1-023ba2c9033c": 1,
    "e5329944-d1d2-452b-9dcd-458cc838e0db": 1,
    "f8938233-caee-4e71-9ae4-53e151af82b3": 1,
    "ed20c9b2-2c9e-4c64-9e97-e89e6bad1bfe": 1
  };

  var path = location.pathname;
  var file = path.split("/").pop() || "";
  var inPages = /\/pages\//.test(path);
  if (!inPages || file === "" || file === "index.html") return;
  var pageId = file.replace(/\.html?$/i, "");
  if (SKIP[pageId]) return;

  var RANK = {
    "2afeee0b-4aea-45c4-be4e-ab57257c19db": 1,
    "cf001466-d322-4b90-8d16-580557cfc640": 1
  };

  var favSlugs = null;
  var indexPromise = null;
  var active = false;
  var bar = null;
  var btn = null;
  var applying = false;
  var desired = 0;
  var programmatic = false;
  var timer = null;

  function fmt(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function slugOf(u) {
    if (!u) return "";
    var s = String(u).trim().split("#")[0].split("?")[0];
    var at = s.indexOf("52shuku.net/");
    if (at < 0) return "";
    s = s.slice(at + "52shuku.net/".length);
    s = s.replace(/^\/+|\/+$/g, "");
    s = s.replace(/\.html?$/i, "");
    s = s.replace(/_\d+$/, "");
    return s;
  }

  function loadGz(url) {
    return fetch(url, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("gagal memuat " + url);
      return r.arrayBuffer();
    }).then(function (buf) {
      var bytes = new Uint8Array(buf);
      if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
        var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        return new Response(stream).text();
      }
      return new TextDecoder("utf-8").decode(bytes);
    }).then(function (t) { return JSON.parse(t); });
  }

  function ensureIndex() {
    if (!indexPromise) {
      indexPromise = loadGz("../data/search-index.json.gz").then(function (d) {
        var set = new Set();
        (d.books || []).forEach(function (b) {
          if (!b.fav) return;
          if (b.s) set.add(b.s);
          if (b.u) { var k = slugOf(b.u); if (k) set.add(k); }
          (b.s2 || []).forEach(function (k) { if (k) set.add(k); });
        });
        favSlugs = set;
        return set;
      }).catch(function () {
        favSlugs = new Set();
        return favSlugs;
      });
    }
    return indexPromise;
  }

  var rankPromise = null;
  var RANKDATA = null;
  function literalAfter(src, name) {
    var at = src.indexOf("const " + name + " = ");
    if (at < 0) return null;
    var i = at + ("const " + name + " = ").length;
    var open = src[i];
    var close = open === "[" ? "]" : "}";
    var depth = 0, inStr = null;
    for (var j = i; j < src.length; j++) {
      var c = src[j];
      if (inStr) {
        if (c === "\\") { j++; continue; }
        if (c === inStr) inStr = null;
        continue;
      }
      if (c === '"' || c === "'" || c === "`") { inStr = c; continue; }
      if (c === open) depth++;
      else if (c === close) { depth--; if (depth === 0) return src.slice(i, j + 1); }
    }
    return null;
  }
  function inflateRaw(b64) {
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Response(stream).text().then(function (t) { return JSON.parse(t); });
  }
  function ensureRank() {
    if (!RANK[pageId]) return Promise.resolve(null);
    if (!rankPromise) {
      rankPromise = fetch("./" + pageId + ".js", { cache: "force-cache" }).then(function (r) { return r.text(); }).then(function (src) {
        var pm = src.match(/const PACKED_DATA = "([^"]+)"/);
        if (!pm) return null;
        var shelves = JSON.parse(literalAfter(src, "SHELVES") || "[]");
        var tropesLit = literalAfter(src, "TROPES");
        var tropes = tropesLit ? JSON.parse(tropesLit) : [];
        var dictLit = literalAfter(src, "SYN_DICT");
        var dict = {};
        if (dictLit) { try { dict = (new Function("return " + dictLit))(); } catch (e) { dict = {}; } }
        function unsyn(v) {
          if (typeof v !== "string") return v;
          v = v.replace(/\$[A-Za-z0-9]/g, function (t) { return dict[t] != null ? dict[t] : t; });
          return v.replace(/[\uE000-\uEFFF]/g, function (t) { return dict[t] != null ? dict[t] : t; });
        }
        return inflateRaw(pm[1]).then(function (d) {
          var keys = d.k || [];
          RANKDATA = (d.r || []).map(function (row) {
            var b = {};
            keys.forEach(function (k, i) { b[k] = (k === "y" || k === "o" || k === "a" || k === "t") ? unsyn(row[i]) : row[i]; });
            var u = b.u || "";
            b._url = /^https?:/.test(u) ? u : (u ? "https://www.52shuku.net/gl/" + u + ".html" : "");
            b._shelf = shelves[b.s];
            b._tr = (b.tr || []).map(function (i) { return tropes[i]; });
            var k = slugOf(b._url);
            b._fav = !!(k && favSlugs && favSlugs.has(k));
            return b;
          });
          return RANKDATA;
        });
      }).catch(function () { return null; });
    }
    return rankPromise;
  }
  function normRank(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  }
  function rankCounts() {
    if (!RANKDATA) return null;
    var input = document.querySelector("#root .gy-input");
    var query = normRank(input ? input.value.trim() : "");
    var sels = document.querySelectorAll("#root select.gy-select");
    var shelf = "Semua rak", genre = "Semua genre";
    if (sels.length >= 1) shelf = sels[0].value;
    if (sels.length >= 2) genre = sels[1].value;
    var minV = 0;
    var on = document.querySelector("#root .gy-filters .gy-chip.on");
    if (on) {
      var m = (on.textContent || "").match(/([\d.]+)\+/);
      if (m) minV = parseInt(m[1].replace(/\./g, ""), 10) || 0;
    }
    var likes = pageId.indexOf("2afeee0b") === 0;
    var total = 0, fav = 0;
    RANKDATA.forEach(function (b) {
      if (minV > 0) {
        var val = likes ? b.k : b.p;
        if (val === null || val === undefined || val < minV) return;
      }
      if (shelf !== "Semua rak" && b._shelf !== shelf) return;
      if (genre !== "Semua genre" && b.g !== genre) return;
      if (query) {
        var hay = normRank([b.t, b.o, b.a, b.g, b._shelf, b.y, (b._tr || []).join(" ")].join(" "));
        if (hay.indexOf(query) < 0) return;
      }
      total++;
      if (b._fav) fav++;
    });
    return { total: total, fav: fav };
  }

  function cards() {
    return Array.prototype.slice.call(document.querySelectorAll("#root article.gy-card"));
  }
  function searchCards() {
    return Array.prototype.slice.call(document.querySelectorAll("#xs-panel article.xs-card"));
  }

  function isFav(card) {
    if (/Favorit\s*#/.test(card.textContent || "")) return true;
    if (!favSlugs) return false;
    var links = card.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var k = slugOf(links[i].getAttribute("href") || links[i].href);
      if (k && favSlugs.has(k)) return true;
    }
    return false;
  }

  function nextButton() {
    var bs = document.querySelectorAll("#root button");
    for (var i = 0; i < bs.length; i++) {
      if (/Tampilkan\s+\d+\s+Berikutnya/i.test(bs[i].textContent || "")) return bs[i];
    }
    return null;
  }

  function countInfo() {
    var el = document.querySelector("#root .gy-count");
    var t = el ? el.textContent || "" : "";
    var m = t.match(/Menampilkan\s+([\d.]+)\s+dari\s+([\d.]+)/i);
    if (!m) return null;
    return { shown: parseInt(m[1].replace(/\./g, ""), 10), total: parseInt(m[2].replace(/\./g, ""), 10) };
  }

  function css() {
    if (document.getElementById("xf-style")) return;
    var st = document.createElement("style");
    st.id = "xf-style";
    st.textContent = [
      ".xf-bar{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 2px;max-width:100%}",
      ".xf-pill{display:inline-flex;align-items:center;gap:6px;max-width:100%;border:1px solid #d9cbe8;background:#f7f3fb;color:#5b4a8a;font:inherit;font-size:13px;font-weight:800;border-radius:999px;padding:8px 13px;min-height:38px;cursor:pointer;line-height:1.3;text-align:left;white-space:normal}",
      ".xf-pill.on{background:#5b4a8a;border-color:#5b4a8a;color:#fff}",
      ".xf-pill .xf-n{font-weight:800;opacity:.9}",
      "article.xf-fav-hidden{display:none !important}",
      ".xf-empty{margin:8px 0 0;font-size:13.5px;color:#5b6b73}",
      "@media (prefers-color-scheme: dark){.xf-pill{background:#241f2e;border-color:#5a4a78;color:#d4c6f0}.xf-pill.on{background:#7b68b8;border-color:#7b68b8;color:#fff}.xf-empty{color:#c5b8be}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function placeBar() {
    var count = document.querySelector("#root .gy-count");
    var grid = document.querySelector("#root .gy-grid");
    var anchor = count || grid;
    if (!anchor || !anchor.parentNode) return;
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "xf-bar";
      bar.id = "xf-bar";
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "xf-pill";
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        active = !active;
        if (active) {
          var list = cards();
          desired = list.length || 50;
        }
        apply();
      });
      bar.appendChild(btn);
    }
    if (bar.nextElementSibling !== anchor) anchor.parentNode.insertBefore(bar, anchor);
  }

  function visibleUnread(list) {
    var n = 0;
    for (var i = 0; i < list.length; i++) if (!isFav(list[i])) n++;
    return n;
  }

  function maybeLoadMore() {
    if (!active || programmatic) return;
    var nb = nextButton();
    if (!nb) return;
    var info = countInfo();
    var list = cards();
    var unread = visibleUnread(list);
    var small = info && info.total <= 250;
    if (small || unread < desired) {
      programmatic = true;
      nb.click();
      setTimeout(function () { programmatic = false; schedule(); }, 30);
    }
  }

  function updateLabel(list) {
    if (!btn) return;
    var fav = 0;
    for (var i = 0; i < list.length; i++) if (isFav(list[i])) fav++;
    var info = countInfo();
    var complete = !nextButton();
    var unread = list.length - fav;
    var partial = "";
    if (!complete) {
      var rc = rankCounts();
      if (rc && (!info || rc.total === info.total)) {
        fav = rc.fav;
        unread = rc.total - rc.fav;
        complete = true;
      } else {
        partial = " di yang tampil";
      }
    }
    if (active) {
      btn.className = "xf-pill on";
      btn.setAttribute("aria-pressed", "true");
      if (complete) btn.textContent = "\u2713 Kecualikan Rak Favorit Baihe \u00B7 " + fmt(unread) + " novel tersisa";
      else btn.textContent = "\u2713 Kecualikan Rak Favorit Baihe \u00B7 " + fmt(unread) + " novel tersisa dari yang dimuat";
    } else {
      btn.className = "xf-pill";
      btn.setAttribute("aria-pressed", "false");
      var n = fav;
      if (partial) {
        btn.textContent = "\u2298 Kecualikan Rak Favorit Baihe (" + fmt(fav) + partial + ")";
      } else {
        btn.textContent = "\u2298 Kecualikan Rak Favorit Baihe (" + fmt(n) + ")";
      }
    }
  }

  function apply() {
    if (applying) return;
    applying = true;
    try {
      css();
      if (!document.querySelector("#root .gy-grid") && !document.querySelector("#root article.gy-card")) return;
      placeBar();
      var list = cards();
      list.forEach(function (c) {
        var fav = isFav(c);
        c.classList.toggle("xf-fav-hidden", active && fav);
        if (fav) c.setAttribute("data-xf-fav", "1");
        else c.removeAttribute("data-xf-fav");
      });
      searchCards().forEach(function (c) {
        var fav = isFav(c);
        c.classList.toggle("xf-fav-hidden", active && fav);
      });
      updateLabel(list);
      maybeLoadMore();
      var empty = document.getElementById("xf-empty");
      var unread = visibleUnread(list);
      if (active && list.length && unread === 0 && !nextButton()) {
        if (!empty) {
          empty = document.createElement("p");
          empty.id = "xf-empty";
          empty.className = "xf-empty";
          empty.textContent = "Semua novel yang cocok di rak ini sudah ada di Rak Favorit Baihe.";
          var grid = document.querySelector("#root .gy-grid");
          if (grid && grid.parentNode) grid.parentNode.insertBefore(empty, grid);
        }
      } else if (empty) empty.remove();
    } finally {
      applying = false;
    }
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      ensureIndex().then(apply);
    }, 80);
  }

  document.addEventListener("click", function (ev) {
    if (!active || programmatic) return;
    var t = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (t && /Tampilkan\s+\d+\s+Berikutnya/i.test(t.textContent || "")) {
      desired += 50;
    }
  }, true);

  function start() {
    css();
    ensureIndex().then(function () {
      return ensureRank();
    }).then(function () {
      apply();
      var obs = new MutationObserver(function () { schedule(); });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
