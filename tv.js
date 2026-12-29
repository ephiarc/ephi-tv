/* EPhi Clock TV, web edition (Android TV / Fire TV / Google TV, LG webOS, Hisense VIDAA). Dec 13, 2026 PT (TK).
   The same TV model as EPhi Clock for Roku 1.0.9: a line-by-line port of the Roku ClockScene (1920x1080 stage, same places,
   sizes, words and remote keys), so every TV shows the same clock. Phone model 1.0.23: in Celestials and Hands the time and
   year pictures are the same size as the date pictures. Fully offline. (c) 2026 EPhi Arc LLC. All rights reserved. Private. */
(function () {
"use strict";
var C = window.EphiCore, D = document;
var Q = {}; try { location.search.replace(/^\?/, "").split("&").forEach(function (kv) { var p = kv.split("="); if (p[0]) Q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ""); }); } catch (e) {}
var PLATFORM = Q.p || window.EPHI_TV_PLATFORM || "googletv";
var VERSION = "1.0.30";
var PLATNAME = { web: "Web", firetv: "Fire TV", googletv: "Google TV", webos: "LG webOS", vidaa: "Hisense VIDAA" }[PLATFORM] || "TV";
/* each app shows only its own platform's tip (EPhi, Dec 12, 2026, 7:46 AM PT) */
var TIP = {
  firetv: "Keep the clock on screen: on your Fire TV, go to Settings > Display & Sounds > Screensaver > Start Time and choose Never.",
  googletv: "Keep the clock on screen: on your Google TV, open Settings > System > Ambient mode to see the screensaver settings. If your TV turns itself off, check Settings > System > Power & Energy.",
  webos: "Keep the clock on screen: on LG TVs from webOS 6.0 (2021) on, the screen saver cannot be turned off. If your TV turns itself off, check Settings > All Settings > General > Energy Saving > Auto Power Off.",
  vidaa: "Keep the clock on screen: on your Hisense TV, go to Settings > System > Advanced Settings > Screen saver and choose None. If your TV turns itself off, check Settings > System > Timer Settings > Auto Sleep and choose Off."
}[PLATFORM] || "";
var GOLD = "#E4C36A", INK = "#F1EAD8", SOFT = "#C9C0B0", TEAL = "#6EC8C8";
var DIAL_X = 580, DIAL_Y = 196, DIAL_SCALE = 0.76, K = 2.5;
var IMG = "images/";
var PICS = [
  { file: "potm2610a", title: "Stars brewing in a nebulous cauldron", object: "LHA 120-N 159 (N159), Large Magellanic Cloud", credit: "ESA/Webb, NASA & CSA, E. Sabbi, M. Zamani (ESA/Webb). Acknowledgement: M. H. \u00d6zsara\u00e7", source: "esawebb.org/images/potm2610a/" },
  { file: "potm2609a", title: "Galaxies in a cosmic house of mirrors", object: "MACS J0454.1-0300", credit: "ESA/Webb, NASA & CSA, L. Furtak, S. Fujimoto", source: "esawebb.org/images/potm2609a/" },
  { file: "potm2608a", title: "Striking star clusters and irregular clumps", object: "Arp 263", credit: "ESA/Webb, NASA & CSA, A. Leroy", source: "esawebb.org/images/potm2608a/" },
  { file: "potm2607a", title: "Webb opens a Treasure Chest filled with stars", object: "Treasure Chest star cluster", credit: "ESA/Webb, NASA & CSA, M. Reiter. Acknowledgement: M. H. \u00d6zsara\u00e7", source: "esawebb.org/images/potm2607a/" },
  { file: "potm2606a", title: "A cosmic construction project", object: "A cosmic construction project", credit: "ESA/Webb, NASA & CSA, S. Fujimoto", source: "esawebb.org/images/potm2606a/" },
  { file: "potm2605a", title: "Webb unveils young stars across every stage of formation", object: "Young stars in a star-forming region", credit: "ESA/Webb, NASA & CSA, T. Megeath, M. Zamani (ESA/Webb). Acknowledgement: M. H. \u00d6zsara\u00e7", source: "esawebb.org/images/potm2605a/" },
  { file: "potm2604a", title: "A beacon of light in swirls of dust", object: "Nearby spiral galaxy", credit: "ESA/Webb, NASA & CSA, A. Leroy", source: "esawebb.org/images/potm2604a/" },
  { file: "potm2602a", title: "The stellar lifecycle in a nearby spiral", object: "Nearby spiral galaxy", credit: "ESA/Webb, NASA & CSA, A. Leroy", source: "esawebb.org/images/potm2602a/" },
  { file: "potm2601a", title: "A celebrity cluster in the spotlight", object: "Galaxy cluster", credit: "ESA/Webb, NASA & CSA, C. Willott (National Research Council Canada), R. Tripodi (INAF - Astronomical Observatory of Rome)", source: "esawebb.org/images/potm2601a/" },
  { file: "potm2512a", title: "Dwarf stars in a glittering sky", object: "Westerlund 2 in Gum 29", credit: "ESA/Webb, NASA & CSA, V. Almendros-Abad, M. Guarcello, K. Monsch, and the EWOCS team", source: "esawebb.org/images/potm2512a/" },
  { file: "potm2511a", title: "A dance of dwarf galaxies", object: "NGC 4490 and NGC 4485", credit: "ESA/Webb, NASA & CSA, A. Adamo (Stockholm University), G. Bortolini, and the FEAST JWST team", source: "esawebb.org/images/potm2511a/" },
  { file: "weic2205b", title: "The Cosmic Cliffs in Carina", object: "NGC 3324 in the Carina Nebula", credit: "NASA, ESA, CSA, and STScI", source: "esawebb.org/images/weic2205b/" }
];
var SLIDES = [1, 2, 3, 4, 5, 6].map(function (i) { return IMG + "media/slide" + i + ".jpg"; });

/* ---------- saved settings (this TV only) ---------- */
function regInt(k, d) { try { var v = localStorage.getItem("ephi-tv-" + k); if (v !== null && v !== "") return parseInt(v, 10); } catch (e) {} return d; }
function regPut(k, v) { try { localStorage.setItem("ephi-tv-" + k, String(v)); } catch (e) {} }
function regDel(k) { try { localStorage.removeItem("ephi-tv-" + k); } catch (e) {} }

var S = {
  offsetMin: C.clampOffset(regInt("offsetMin", 0)), ukr: regInt("ukr", 0) === 1, interval: 1,
  center: regInt("center", 0), showNames: regInt("showNames", 1) === 1, plain: regInt("plain", 0) === 1,
  timeOnly: false, mediaOn: false, panel: "", awake: true, faceKey: "", centerKey: "", picIndex: -1, picBase: -1, picShift: 0,
  fixed: Q.t ? Number(Q.t) : 0, mode: Q.saver === "1" ? "saver" : "app", focusIdx: 0, pFocus: 0, r: null, opened: Date.now()
};
if (!(S.center >= 0 && S.center <= 2)) S.center = 0;

/* ---------- small builders (Roku mkLabel / mkPoster / mkOutline) ---------- */
function el(parent, cls) { var e = D.createElement("div"); if (cls) e.className = cls; parent.appendChild(e); return e; }
function pos(e, x, y, w, h) { e.style.left = x + "px"; e.style.top = y + "px"; if (w !== undefined && w !== null) e.style.width = w + "px"; if (h !== undefined && h !== null) e.style.height = h + "px"; }
function font(e, kind, size) { e.style.fontFamily = "'EPhiTV" + kind + "'"; e.style.fontSize = size + "px"; }
function lab(parent, text, x, y, w, h, kind, size, color, align) {
  var e = el(parent, "lb"); pos(e, x, y, w, h > 0 ? h : null); font(e, kind, size); e.style.color = color;
  e.style.textAlign = align; e.style.justifyContent = align === "right" ? "flex-end" : (align === "center" ? "center" : "flex-start");
  e.textContent = text; return e;
}
function poster(parent, uri, x, y, w, h) { var e = D.createElement("img"); e.className = "ps"; e.alt = ""; e.draggable = false; if (uri) e.src = uri; parent.appendChild(e); pos(e, x, y, w, h); return e; }
function vis(e, on) { if (e) e.style.display = on ? "" : "none"; }

/* ---------- the scene ---------- */
D.documentElement.classList.add("tv-on");   /* Android TV: the app's Back key handling looks for this */
var root = el(D.body, "scene"); root.id = "scene";
var bgA = poster(root, "", 0, 0, 1920, 1080), bgB = poster(root, "", 0, 0, 1920, 1080);
bgA.className = bgB.className = "ps bg"; bgB.style.opacity = 0;
var bgShade = el(root, "shade"); pos(bgShade, 0, 0, 1920, 1080);
var welcome = el(root, "layer"), stage = el(root, "layer stage"), chrome = el(root, "layer"), panelLayer = el(root, "layer"), qrLayer = el(root, "layer");
var mediaLayer = el(root, "layer media"); vis(mediaLayer, false);

/* QR: the only code, ephiarc.com, top left on every screen; its caption is the one place ephiarc.com is written */
poster(qrLayer, IMG + "qr-ephiarc.png", 96, 54, 222, 222).className = "ps qr";
var qrCap = lab(qrLayer, "ephiarc.com", 76, 278, 262, 40, "Serif-Regular", 28, GOLD, "center");

/* welcome line (www.ephiarc.com home page wording) */
var welcomeGone = false;
welcome.style.transition = "opacity 1.5s ease-in-out";
welcome.style.webkitTransition = "opacity 1.5s ease-in-out";
welcome.style.pointerEvents = "none";
lab(welcome, "WELCOME TO THE", 340, 52, 1240, 34, "Orbitron-SemiBold", 25, "rgba(255,255,255,.88)", "center");
var wBig = lab(welcome, "HONORABLE TRIFECTA MOVEMENT", 340, 88, 1240, 66, "Orbitron-ExtraBold", 52, "#EEF2FF", "center");

/* the face: same dial as the current phone app */
var dial = el(stage, "dial"); dial.style.transform = "translate(" + DIAL_X + "px," + DIAL_Y + "px) scale(" + DIAL_SCALE + ")";
var phoneDialKey = "", i;
function drawPhoneDial(r, e) {
 var t = r.laParts, frac = S.fixed > 0 ? 0 : Date.now() % 1000;
 var key = [Math.floor(e / 60), S.ukr, S.showNames].join("|");
 if (key !== phoneDialKey || !dial.firstChild) {
   var d = new Date(t.year, t.month - 1, t.day, t.hour, t.minute, t.second, frac);
   dial.innerHTML = window.EPhiTVDial.render(d, S.ukr, false).replace("<svg ", '<svg class="phone-dial" ');
   phoneDialKey = key;
   if (!S.showNames) dial.querySelectorAll("text").forEach(function (n) { n.style.visibility = "hidden"; });
 } else {
   var angles = {
     hour: [C.letterIndex(r.hourLetter) * 15 + (t.minute + t.second / 60 + frac / 60000) / 4, 152],
     minute: [(t.minute + t.second / 60 + frac / 60000) * 6, 64],
     second: [(t.second + frac / 1000) * 6, 140]
   };
   Object.keys(angles).forEach(function (name) {
     var hand = dial.querySelector('[data-hand="' + name + '"]'), a = angles[name][0] * Math.PI / 180, len = angles[name][1];
     if (hand) { hand.setAttribute("x2", (200 + Math.cos(a) * len).toFixed(1)); hand.setAttribute("y2", (200 + Math.sin(a) * len).toFixed(1)); }
   });
 }
}

/* right-hand readout: big letter, "It's _ O'clock", the celestial line, the code line (no "EPHI CLOCK" label, no site line) */
var side = el(stage, "layer"); side.style.transform = "translateY(-32px)";
var sideLetter = lab(side, "", 1400, 392, 400, 190, "Serif-Bold", 170, GOLD, "right");
var sideLine = lab(side, "", 1340, 590, 460, 56, "Serif-Regular", 46, GOLD, "right");
var sideBody = lab(side, "", 1240, 652, 560, 46, "Serif-Regular", 34, GOLD, "right");
/* phone 1.0.22: the year letters are gold like the other code letters, so the code line (day code and year code) is gold */
var sideDate = lab(side, "", 1240, 702, 560, 46, "Serif-Regular", 34, GOLD, "right");

/* bottom: copyright, Webb credit, hint, buttons */
var copy = lab(chrome, "\u00a9 2026 EPhi Arc LLC. All rights reserved.", 1224, 972, 600, 32, "Sans-Regular", 23, SOFT, "right");
var credit = lab(chrome, "", 96, 936, 1110, 90, "Sans-Regular", 23, SOFT, "left"); credit.className = "lb wrap";
var ctl = el(chrome, "layer");
lab(ctl, "Arrows to move \u00b7 OK to choose \u00b7 Back to close", 1224, 934, 600, 34, "Sans-Regular", 24, INK, "right");
var meas = D.createElement("canvas").getContext("2d");
function textWidth(t, kind, size) { meas.font = size + "px 'EPhiTV" + kind + "'"; var w = meas.measureText(t).width; return Math.round(w > 0 ? w : t.length * size * 0.55); }
function mkButton(parent, id, text, x, y, w) {
  var g = el(parent, "btn"); pos(g, x, y, w, 56);
  var l = lab(g, text, 0, 0, w, 56, "Sans-Regular", 28, INK, "center");
  return { id: id, node: g, label: l };
}
function styleButton(b, f) { b.node.classList.toggle("focus", !!f); b.label.style.color = f ? "#FFF4D0" : INK; }
var buttons = [], rowSplit = 0;
function rowOf(defs, y) {
  var ws = [], total = 0, out = [];
  defs.forEach(function (b) { var w = textWidth(b.text, "Sans-Regular", 28) + 48; ws.push(w); total += w + 16; });
  var x = Math.round((1920 - (total - 16)) / 2);
  defs.forEach(function (b, k) { out.push(mkButton(ctl, b.id, b.text, x, y, ws[k])); x += ws[k] + 16; });
  return out;
}
function buildButtons() {
  var top = rowOf([{ id: "cel", text: "Celestials" }, { id: "hands", text: "Hands" }, { id: "clock", text: "Clock" }, { id: "info", text: "Info" }, { id: "abc", text: "ABC" }, { id: "plain", text: "123" }, { id: "timeonly", text: "\u25b6 Time only" }, { id: "media", text: "\u25b6 Media" }], 800);
  var bot = rowOf([{ id: "next", text: "Next picture" }, { id: "about", text: "About" }, { id: "time", text: "Set time" }, { id: "music", text: "Music" }, { id: "share", text: "Share" }, { id: "hide", text: "Hide buttons" }, { id: "exit", text: "Exit" }], 870);
  buttons = top.concat(bot); rowSplit = top.length;
  S.focusIdx = S.center === 1 ? 0 : (S.center === 2 ? 1 : 2);
}
function refreshButtons() {
  buttons.forEach(function (b, k) { styleButton(b, S.panel === "" && k === S.focusIdx); });
  var names = ["clock", "cel", "hands"];
  buttons.forEach(function (b) {
    if (b.id === names[S.center]) b.label.style.color = GOLD;
    if (b.id === "abc" && S.showNames) b.label.style.color = GOLD;
    if (b.id === "plain" && S.plain) b.label.style.color = GOLD;
  });
}

/* ---------- center: Celestials / Hands (pictures in three rows: time, date, year) ---------- */
var centerGroup = el(stage, "layer"), cPics = [], cSeps = [], cNames = [], cPlain = [];
for (i = 0; i < 16; i++) { var p = poster(centerGroup, "", 0, 0, 10, 10); p.className = "ps fit"; vis(p, false); cPics.push(p); }
for (i = 0; i < 4; i++) { var s = lab(centerGroup, "", 0, 0, 80, 120, "Serif-Bold", 90, GOLD, "center"); vis(s, false); cSeps.push(s); }
for (i = 0; i < 16; i++) { var n = lab(centerGroup, "", 0, 0, 100, 40, "Serif-Bold", 26, GOLD, "center"); vis(n, false); cNames.push(n); }
for (i = 0; i < 3; i++) { var q = lab(centerGroup, "", 0, 0, 100, 40, "Sans-Regular", 26, SOFT, "center"); vis(q, false); cPlain.push(q); }
var clockPlain = lab(stage, "", 560, 930, 800, 56, "Sans-Regular", 38, SOFT, "center"); vis(clockPlain, false);
vis(centerGroup, false);

function symName(sym) {
  if (sym === ">") return "Phaethon"; if (sym === "<") return "Amalthea"; if (sym === "S") return "Eros";
  if (sym === "N") return "Rhea"; if (sym === "NN") return "Charon"; if (sym === "&") return "Eris";
  var k = C.letterIndex(sym); return k >= 0 ? C.NAMES[k] : "";
}
function plainLines(r) {
  var t = r.laParts, h = t.hour % 12; if (h === 0) h = 12;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return [h + ":" + C.p2(t.minute) + ":" + C.p2(t.second) + " " + (t.hour >= 12 ? "PM" : "AM"), M[t.month - 1] + " " + t.day, String(t.year)];
}
function symFile(sym) { return { ">": "mark_gt", "<": "mark_lt", "S": "mark_S", "N": "mark_N", "&": "mark_leap", "NN": "mark_NN" }[sym] || sym; }
function symUri(sym, hands) { var f = symFile(sym); if (hands) return IMG + "orbhnd/" + f + ".png"; return IMG + "orbcel/" + f + ".png"; }
function centerRows(r) {
  var rows = [], t = [{ sym: r.hourLetter }];
  if (r.minuteCode) { var a = r.minuteCode.charAt(0), b = r.minuteCode.charAt(1); t.push({ sep: ":" }); t.push({ sym: a }); t.push({ sym: b }); }
  rows.push(t);
  var d = [];
  if (r.dateCoded && r.dayCode) { var c1 = r.dayCode.charAt(0), c2 = r.dayCode.charAt(1); d.push({ sym: c1 }); d.push({ sym: c2 }); }
  else d.push({ sym: r.dayLetters });
  rows.push(d);
  var y = [];
  r.yearCode.split("").forEach(function (ch) { if (ch === ",") y.push({ sep: "," }); else if (ch !== " ") y.push({ sym: ch }); });
  if (y.length) rows.push(y);
  return rows;
}
/* sizes: phone model 1.0.23. All three rows use the date row's size; if the stack is too tall the gaps close first,
   then all three shrink together (never one row smaller than the others). */
function centerSizes(nRows, big, nameH, plainH) {
  var sz = big ? 330 : 215, area = big ? 960 : 625, gap = big ? 34 : 22, minGap = 12, total;
  while (true) {
    total = nRows * (sz + nameH + plainH) + gap * (nRows - 1);
    if (total <= area || sz <= 60) break;
    if (gap > minGap) gap -= 2; else sz -= 10;
  }
  return { size: sz, gap: gap, total: total, area: area };
}
function drawCenter(r) {
  var hands = S.center === 2, big = S.timeOnly, names = S.showNames, plain = S.plain;
  var pl = plainLines(r);
  var key = [r.hourLetter, r.minuteCode, r.dayCode, r.dayLetters, r.yearCode, S.center, big, names, plain, S.ukr].join("|") + (plain ? "|" + pl[0] + pl[1] : "");
  if (key === S.centerKey) return;
  S.centerKey = key;
  var rows = centerRows(r), nameSize = big ? 44 : 28, plainSize = big ? 38 : 26, avail = big ? 1700 : 1000, top = big ? 60 : 170;
  var nameH = names ? Math.floor(nameSize * 1.35) + 14 : 0, plainH = plain ? Math.floor(plainSize * 1.45) + 4 : 0;
  var L = centerSizes(rows.length, big, nameH, plainH);
  cPics.forEach(function (e) { vis(e, false); }); cSeps.forEach(function (e) { vis(e, false); }); cNames.forEach(function (e) { vis(e, false); }); cPlain.forEach(function (e) { vis(e, false); });
  var pi = 0, si = 0, ni = 0, y = top + Math.floor((L.area - L.total) / 2), cx = big ? 960 : 880;
  rows.forEach(function (row, ri) {
    var sz = L.size, widths = [], rw = 0;
    row.forEach(function (it) { var w = it.sep ? Math.floor(sz * 0.34) : sz; widths.push(w); rw += w; });
    var g2 = Math.floor(sz * 0.10); rw += g2 * (row.length - 1);
    var scale = rw > avail ? avail / rw : 1, x = cx - (rw * scale) / 2, rowNames = [];
    row.forEach(function (it, k) {
      var w = widths[k] * scale, s2 = sz * scale;
      if (it.sep) {
        if (si <= 3) { var lb = cSeps[si++]; lb.textContent = it.sep; pos(lb, Math.floor(x - 10), Math.floor(y), w + 20, s2); font(lb, "Serif-Bold", 90); vis(lb, true); }
        if (it.sep === ":") rowNames.push(":");
      } else {
        if (pi <= 15) { var pp = cPics[pi++]; pp.src = symUri(it.sym, hands); pos(pp, Math.floor(x + (w - s2) / 2), Math.floor(y), s2, s2); vis(pp, true); }
        var nm = symName(it.sym); rowNames.push(nm);
        if (names && ri > 0 && ni <= 15) {
          var nl = cNames[ni++], fs = nameSize - 2;
          if (ri === 2) fs = nameSize - 4; if (big) fs = nameSize - 18; if (big && ri === 2) fs = nameSize - 20;   /* Dec 29, 2026 QC: year-row names at least 24 px at 1080p */
          font(nl, "Serif-Bold", fs); nl.textContent = nm.toUpperCase();
          var cw = Math.floor(s2 * 1.6); pos(nl, Math.floor(x + w / 2 - cw / 2), Math.floor(y + s2), cw, nameH); vis(nl, true);
        }
      }
      x += w + g2 * scale;
    });
    if (names && ri === 0 && ni <= 15) {
      var line = "";
      rowNames.forEach(function (q) { if (!line) line = q; else if (q === ":" || line.slice(-1) === ":" || line.indexOf(":") >= 0) line += " " + q; else line += C.DOT + q; });   /* 1.0.28: Sun : Sun Sun */
      var tl = cNames[ni++]; font(tl, "Serif-Bold", nameSize + 4); tl.textContent = line; pos(tl, cx - 850, Math.floor(y + sz), 1700, nameH); vis(tl, true);
    }
    y += sz + nameH;
    if (plain && ri <= 2) { var qb = cPlain[ri]; font(qb, "Sans-Regular", plainSize); qb.textContent = pl[ri]; pos(qb, cx - 600, Math.floor(y), 1200, plainH); vis(qb, true); }
    y += plainH + L.gap;
  });
}
function applyCenter() {
  var clock = S.center === 0;
  vis(dial, clock); vis(centerGroup, !clock); S.centerKey = "";
  var dx = DIAL_X, dy = DIAL_Y; if (S.timeOnly && clock) { dx = 580; dy = 160; }
  dial.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + DIAL_SCALE + ")";
  refreshButtons();
}
function setCenter(c) { S.center = c; regPut("center", c); applyCenter(); draw(); }

/* ---------- ABC on / off ---------- */
function applySideAbc() {
  var on = S.showNames;
  [sideLetter, sideLine, sideBody, sideDate].forEach(function (e) { vis(e, on); });
  if (on) sideBody.style.display = "block";
  if (!on) cNames.forEach(function (e) { vis(e, false); });
  vis(qrCap, on); vis(copy, on);
  vis(welcome, !welcomeGone && on && S.panel === "" && !S.timeOnly);
  if (S.timeOnly) { vis(chrome, !on); vis(ctl, false); }
}

/* ---------- time ---------- */
function nowEpoch() { return S.fixed > 0 ? S.fixed : Math.floor(Date.now() / 1000); }
function secondAngleSmooth(r) { var frac = S.fixed > 0 ? 0 : (Date.now() % 1000) / 1000; return C.sixtyHandAngleDeg(r.laParts.second + frac); }
var DRIFT = [[19, 0], [16, 6], [9, 10], [0, 11], [-9, 10], [-16, 6], [-19, 0], [-16, -6], [-9, -10], [0, -11], [9, -10], [16, -6]];
function draw() {
  var deviceNow = nowEpoch(), e = deviceNow + S.offsetMin * 60, r = C.reading(e); S.r = r;
  var Lt = r.hourLetter, li = C.letterIndex(Lt), dateLine = C.tvDateLine(r, S.ukr), key = Lt + "|" + r.minuteCode + "|" + dateLine + "|" + S.ukr + "|" + S.showNames;
  if (key !== S.faceKey) {
    S.faceKey = key; drawFace(r, li);
    sideLetter.textContent = C.U(Lt, S.ukr); sideLine.textContent = "It\u2019s " + C.U(Lt, S.ukr) + " O\u2019clock";
    sideBody.textContent = C.tvBodyLine(Lt, r.minuteCode); sideDate.textContent = dateLine;
  /* Keep the hand instructions inside the right-hand column, clear of the clock. */
  (function () {
    var text = sideBody.textContent || "", parts = text.split(", then flick ");
    var size = 30;
    if (parts.length > 1) {
      var first = parts[0];
      var restParts = parts[1].split(" then flick ");
      sideBody.textContent = "";
      [first, "then flick " + restParts[0]].concat(restParts.length > 1 ? ["then flick " + restParts.slice(1).join(" then flick ")] : []).forEach(function (line) {
        var d = D.createElement("div"); d.style.display = "block"; d.textContent = line; sideBody.appendChild(d);
      });
    }
    var lines = sideBody.children.length ? Array.prototype.map.call(sideBody.children, function (d) { return d.textContent; }) : [text];
    lines.forEach(function (line) {
      var w = textWidth(line, "Serif-Regular", 30);
      if (w > 392) size = Math.min(size, Math.floor(30 * 392 / w));
    });
    pos(sideBody, 1400, 646, 400, 126);
    sideBody.style.fontSize = size + "px"; sideBody.style.lineHeight = (size + 8) + "px";
    sideBody.style.display = "block"; sideBody.style.textAlign = "right";
    pos(sideDate, 1400, 778, 400, 46);
    var ds = 34, dw = textWidth(sideDate.textContent || "", "Serif-Regular", 34);
    if (dw > 400) ds = Math.floor(34 * 400 / dw);
    sideDate.style.fontSize = ds + "px";
  })();
  }
  drawPhoneDial(r, e);
  var picStep = Math.floor(Math.floor(deviceNow / 60) / S.interval), runStep = Math.floor(Math.floor((Date.now() - S.opened) / 60000) / S.interval);
  if (S.picBase < 0) S.picBase = picStep;
  if (runStep > picStep - S.picBase) picStep = S.picBase + runStep;
  var picI = C.floorMod(picStep + S.picShift, PICS.length);
  if (picI !== S.picIndex) {
    S.picIndex = picI; var pc = PICS[picI]; showBackground(pc.file);
    credit.textContent = pc.title + " \u00b7 " + pc.object + " \u00b7 James Webb Space Telescope \u00b7 Credit: " + pc.credit + ". " + pc.source + " (CC BY)";
  }
  var di = C.floorMod(Math.floor(deviceNow / 60), 12);
  stage.style.transform = "translate(" + DRIFT[di][0] + "px," + DRIFT[di][1] + "px)";
  if (S.panel === "time") updateTimePanelNow();
  if (S.center !== 0) { drawCenter(r); vis(clockPlain, false); }
  else {
    var cp = S.plain; vis(clockPlain, cp);   /* Dec 29, 2026 QC: 123 shows the plain time in Clock mode too, not only in Time only */
    /* In Clock mode the bottom of the dial is behind the buttons, so the plain time goes under the right-hand code line. */
    if (S.timeOnly) { pos(clockPlain, 560, 930, 800, 56); clockPlain.style.fontSize = "38px"; clockPlain.style.justifyContent = "center"; }
    else { pos(clockPlain, 1400, 800, 400, 46); clockPlain.style.fontSize = "30px"; clockPlain.style.justifyContent = "flex-end"; }
    if (cp) { var p2 = plainLines(r); clockPlain.textContent = p2[0] + "   \u00b7   " + p2[1] + ", " + p2[2]; }
  }
  applySideAbc();
}
function drawFace(r, li) { phoneDialKey = ""; }

/* ---------- background: 12 Webb pictures, one a minute, slow drift and crossfade ---------- */
var bgFront = 0, bgShown = false, bgs = [bgA, bgB];
function showBackground(file) {
  var uri = IMG + "space/" + file + ".jpg";
  if (!bgShown) { bgShown = true; bgs[0].src = uri; return; }
  var nxt = 1 - bgFront;
  bgs[nxt].style.transition = "none"; bgs[nxt].style.opacity = 0; bgs[nxt].src = uri;
  void bgs[nxt].offsetWidth;
  bgs[nxt].style.transition = "opacity 2.5s ease-in-out"; bgs[bgFront].style.transition = "opacity 2.5s ease-in-out";
  bgs[nxt].style.opacity = 1; bgs[bgFront].style.opacity = 0; bgFront = nxt;
}

/* ---------- buttons show / hide ---------- */
var hideTimer = 0;
function wake() {
  if (S.mode === "saver") return;
  S.awake = true; vis(ctl, true); clearTimeout(hideTimer);
  hideTimer = setTimeout(onHide, S.panel !== "" ? 32000 : 8000);
}
function hideButtons() { S.awake = false; vis(ctl, false); clearTimeout(hideTimer); }
function onHide() { if (S.panel !== "") return; S.awake = false; vis(ctl, false); }

/* ---------- panels: Set time, More (language), About ---------- */
var pButtons = [], pNow = null, pOff = null, pbox = null;
function para(parent, text, x, y, w) {
  var e = lab(parent, text, x, y, w, 0, "Sans-Regular", 28, INK, "left"); e.className = "lb wrap para"; e.style.lineHeight = "38px";
  return y + e.offsetHeight + 16;
}
function buttonRow(parent, defs, x, y) {
  var many = defs.length > 6, pad = many ? 28 : 48, gap = many ? 10 : 14;   /* Dec 29, 2026 QC: 8 step buttons must fit inside the panel */
  defs.forEach(function (d) { var w = textWidth(d.text, "Sans-Regular", 28) + pad; pButtons.push(mkButton(parent, d.id, d.text, x, y, w)); x += w + gap; });
  return y + 74;
}
function openPanel(which) {
  S.panel = which; panelLayer.innerHTML = ""; vis(panelLayer, true);   /* show before laying out, so para() can measure text heights */ pButtons = []; S.pFocus = 0; pNow = pOff = null;
  var x0 = 360, y0 = (which === "about" ? 54 : 190), w = 1200, y = y0 + 34, lx = x0 + 48, lw = w - 96;   /* About starts higher so the notice fits on screen */
  vis(chrome, false); vis(welcome, false); stage.style.opacity = 0.1;
  pbox = el(panelLayer, "layer"); pbox.style.isolation = "isolate";   /* keeps the panel background behind its text */
  if (which === "time") {
    lab(pbox, "Set time", lx, y, lw, 56, "Serif-Bold", 44, GOLD, "left"); y += 70;
    y = para(pbox, "Your TV's clock can drift with no internet. Press the buttons until the line below matches the EPhi Clock on your phone. It is saved on this TV.", lx, y, lw);
    pNow = lab(pbox, "", lx, y, lw, 64, "Serif-Bold", 48, INK, "left"); y += 70;
    pOff = lab(pbox, "", lx, y, lw, 40, "Sans-Regular", 28, GOLD, "left"); y += 60;
    var steps = [["Day \u2212", -1440], ["Hour \u2212", -60], ["10 min \u2212", -10], ["1 min \u2212", -1], ["1 min +", 1], ["10 min +", 10], ["Hour +", 60], ["Day +", 1440]];
    y = buttonRow(pbox, steps.map(function (s) { return { id: "step:" + s[1], text: s[0] }; }), lx, y);
    y = buttonRow(pbox, [{ id: "reset", text: "Use device clock" }, { id: "close", text: "Done" }, { id: "more", text: "More" }], lx, y);
    S.pFocus = 4; updateTimePanelNow();
  } else if (which === "more") {
    lab(pbox, "More", lx, y, lw, 56, "Serif-Bold", 44, GOLD, "left"); y += 70;
    lab(pbox, "Start screen", lx, y, lw, 44, "Serif-Bold", 34, INK, "left"); y += 52;
    y = para(pbox, "EPhi Clock always opens on the celestial clock, the standard clock on every EPhi Clock app. Choose Hide buttons to hide the buttons; any key shows them again. Press Play/Pause to pause or resume the music.", lx, y, lw);
    lab(pbox, "Language", lx, y, lw, 44, "Serif-Bold", 34, INK, "left"); y += 52;
    y = para(pbox, (S.ukr ? "Ukrainian letters are on." : "Latin letters are on.") + " The code letters on the clock, the date and the year.", lx, y, lw);
    y = buttonRow(pbox, [{ id: "ukr", text: S.ukr ? "Latin letters" : "\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0456 \u043b\u0456\u0442\u0435\u0440\u0438" }, { id: "back", text: "Back" }], lx, y);
  } else if (which === "about") {
    lab(pbox, "About EPhi Clock", lx, y, lw, 56, "Serif-Bold", 44, GOLD, "left"); y += 72;
    lab(pbox, "Mission: SAVE 100 trillion dollars and SAVE 100 trillion hours.", lx, y, lw, 50, "Serif-Bold", 36, INK, "left"); y += 66;
    y = para(pbox, "The EPhi Clock tells time in letters, using the sections of degrees described in the book Tell Time by the Sun on Your Hand. The day has one letter for each hour, A to Z without N and S, and A is sunrise. Minutes and dates are two-letter codes, the degrees of the circle.", lx, y, lw);
    y = para(pbox, "No internet needed, no ads. Scan the code at the top left to visit our website. Remote: arrows move, OK chooses, Back closes.", lx, y, lw);
    if (TIP) y = para(pbox, TIP, lx, y, lw);
    y = para(pbox, "Fonts: PT Serif, PT Sans and Orbitron (SIL Open Font License). \u00a9 2026 EPhi Arc LLC. EPhi Clock for " + PLATNAME + ".", lx, y, lw);
    /* Artistic & Entertainment Notice: shown only in the TV Info/About panel, never on the main clock face. */
    y = para(pbox, "Artistic & Entertainment Notice: All music, chimes, celestial tones, and planet or celestial illustrations and icons in EPhi Clock are original artistic creations and stylized interpretations inspired by the solar system, provided for entertainment and educational enjoyment only. They are not literal photographs, scientific scale models, or literal recordings of sounds from space, and EPhi Arc is not affiliated with or endorsed by any space agency.", lx, y, lw);
    (function(){ var ps = pbox.querySelectorAll(".para"); var n = ps[ps.length - 1]; var before = n.offsetHeight; n.style.fontSize = "24px"; n.style.lineHeight = "32px"; y -= (before - n.offsetHeight); })();
    /* Dec 29, 2026 (owner request): all image credits go at the very end of About. Credit text unchanged. */
    lab(pbox, "Image credits", lx, y, lw, 40, "Serif-Bold", 30, GOLD, "left"); y += 46;
    y = para(pbox, "Space pictures: James Webb Space Telescope pictures from esawebb.org (CC BY). Credits: ESA/Webb, NASA & CSA, and NASA, ESA, CSA, and STScI, with each picture's team named on screen.", lx, y, lw);
    if (S.picIndex >= 0) { var pc = PICS[S.picIndex]; y = para(pbox, "This picture: " + pc.title + ". Credit: " + pc.credit + ". " + pc.source, lx, y, lw); }
    y = buttonRow(pbox, [{ id: "close", text: "Done" }], lx, y);
  }
  var h = y - y0 + 24, box = el(pbox, "outline"); pos(box, x0, y0, w, h);
  if (which === "about" && y0 + h > 1026) {
    /* Keep the whole About panel, including its title and the notice, on screen: scale it down just enough instead of pushing the top off. */
    var fit = (1026 - 54) / h;
    pbox.style.transformOrigin = x0 + "px " + y0 + "px";
    pbox.style.transform = "translateY(" + (54 - y0) + "px) scale(" + fit.toFixed(4) + ")";
  } else if (y0 + h > 1026) pbox.style.transform = "translateY(" + (1026 - (y0 + h)) + "px)";
  vis(panelLayer, true); refreshButtons(); refreshPanelButtons(); wake();
}
function refreshPanelButtons() { pButtons.forEach(function (b, k) { styleButton(b, k === S.pFocus); }); }
function updateTimePanelNow() { if (!S.r || !pNow) return; pNow.textContent = C.tvTimeLetters(S.r, S.ukr) + " \u00b7 " + C.tvDateLine(S.r, S.ukr); pOff.textContent = C.describeOffset(S.offsetMin); }
function closePanel(focusId) {
  S.panel = ""; pNow = null; stage.style.opacity = 1; vis(chrome, true);
  if (!S.timeOnly) vis(welcome, !welcomeGone && S.showNames);
  applySideAbc(); vis(panelLayer, false); panelLayer.innerHTML = "";
  buttons.forEach(function (b, k) { if (b.id === focusId) S.focusIdx = k; });
  refreshButtons(); wake();
}
function saveOffset() { if (S.offsetMin === 0) regDel("offsetMin"); else regPut("offsetMin", S.offsetMin); }
function panelAct(id) {
  if (id.indexOf("step:") === 0) { S.offsetMin = C.clampOffset(S.offsetMin + parseInt(id.slice(5), 10)); saveOffset(); draw(); updateTimePanelNow(); }
  else if (id === "reset") { S.offsetMin = 0; saveOffset(); draw(); updateTimePanelNow(); }
  else if (id === "close") closePanel(S.panel === "more" ? "time" : S.panel);
  else if (id === "more") openPanel("more");
  else if (id === "back") openPanel("time");
  else if (id === "ukr") { S.ukr = !S.ukr; regPut("ukr", S.ukr ? 1 : 0); S.faceKey = ""; draw(); openPanel("more"); }
}

/* ---------- Play 1 "Time only" and Play 2 "Media" ---------- */
function enterTimeOnly() { S.timeOnly = true; vis(welcome, false); vis(qrLayer, false); vis(side, false); vis(chrome, false); applyCenter(); draw(); }
function leaveTimeOnly() { S.timeOnly = false; vis(welcome, !welcomeGone && S.showNames); vis(qrLayer, true); applySideAbc(); vis(side, true); vis(chrome, true); applyCenter(); wake(); draw(); }
var mediaIdx = 0, slideTimer = 0, slots = [];
for (i = 0; i < 2; i++) { var sg = el(mediaLayer, "slot"); var sp = poster(sg, "", 110, 40, 1700, 1000); sp.className = "ps fit"; sg.style.opacity = 0; slots.push(sg); slots[i].img = sp; }
function showSlide(k, idx) { slots[k].img.src = SLIDES[((idx % SLIDES.length) + SLIDES.length) % SLIDES.length]; }
var curSlot = 0;
function nextSlide(step) {
  mediaIdx = ((mediaIdx + step) % SLIDES.length + SLIDES.length) % SLIDES.length;
  var nxt = 1 - curSlot; showSlide(nxt, mediaIdx);
  slots[nxt].classList.remove("pan"); void slots[nxt].offsetWidth; slots[nxt].classList.add("pan");
  slots[nxt].style.opacity = 1; slots[curSlot].style.opacity = 0; curSlot = nxt;
}
function enterMedia() { S.mediaOn = true; mediaIdx = 0; curSlot = 0; vis(mediaLayer, true); showSlide(0, 0); slots[0].style.opacity = 1; slots[1].style.opacity = 0; slots[0].classList.add("pan"); clearInterval(slideTimer); slideTimer = setInterval(function () { nextSlide(1); }, 12000); }
function leaveMedia() { S.mediaOn = false; clearInterval(slideTimer); vis(mediaLayer, false); wake(); }

/* ---------- actions and remote ---------- */
function exitApp() {
  if (PLATFORM === "web") {
    try { if (document.fullscreenElement) document.exitFullscreen(); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } catch (e) {}
    hideButtons(); return;
  }
  try { if (window.EPhiTV && window.EPhiTV.exit) { window.EPhiTV.exit(); return; } } catch (e) {}
  try { location.href = "ephiclock-exit://now"; } catch (e) {}
  try { if (window.webOS && typeof window.webOS.platformBack === "function") { window.webOS.platformBack(); return; } } catch (e) {}
  try { window.close(); } catch (e) {}
}
function buttonAct(id) {
  if (id === "music" || id === "share") { window.EPhiTVUI.open(id); return; }
  if (id === "cel") setCenter(1);
  else if (id === "hands") setCenter(2);
  else if (id === "clock") setCenter(0);
  else if (id === "info" || id === "about" || id === "time") { openPanel(id === "info" ? "about" : id); return; }
  else if (id === "abc") { S.showNames = !S.showNames; regPut("showNames", S.showNames ? 1 : 0); S.faceKey = ""; S.centerKey = ""; applySideAbc(); draw(); }
  else if (id === "plain") { S.plain = !S.plain; regPut("plain", S.plain ? 1 : 0); S.centerKey = ""; draw(); }
  else if (id === "timeonly") { enterTimeOnly(); return; }
  else if (id === "media") { enterMedia(); return; }
  else if (id === "next") { S.picShift++; draw(); }
  else if (id === "hide") { hideButtons(); return; }
  else if (id === "exit") { exitApp(); return; }
  refreshButtons();
}
var BACK_KEYS = ["Escape", "Backspace", "BrowserBack", "GoBack", "XF86Back"], BACK_CODES = [461, 10009, 8, 27];
function keyName(e) {
  var k = e.key, c = e.keyCode;
  if (BACK_KEYS.indexOf(k) >= 0 || BACK_CODES.indexOf(c) >= 0) return "back";
  if (k === "ArrowLeft" || c === 37) return "left"; if (k === "ArrowRight" || c === 39) return "right";
  if (k === "ArrowUp" || c === 38) return "up"; if (k === "ArrowDown" || c === 40) return "down";
  if (k === "Enter" || c === 13 || c === 23) return "OK";
  if (k === "MediaPlayPause" || k === "MediaPlay" || k === "MediaPause" || c === 179 || c === 415 || c === 19 || c === 85 || c === 126 || c === 127) return "play";
  if (k === "ContextMenu" || c === 93 || c === 82) return "options";
  return "";
}
function onKey(key) {
  if (S.mode === "saver") return false;
  if (S.mediaOn) {
    if (key === "back") leaveMedia();
    else if (key === "right" || key === "left") { nextSlide(key === "right" ? 1 : -1); clearInterval(slideTimer); slideTimer = setInterval(function () { nextSlide(1); }, 12000); }
    return true;
  }
  if (S.timeOnly) { leaveTimeOnly(); return true; }
  if (!S.awake && S.panel === "") { wake(); refreshButtons(); return true; }
  if (key === "play" && S.panel === "") { hideButtons(); return true; }
  wake();
  if (S.panel !== "") {
    var n = pButtons.length;
    if (key === "back") { if (S.panel === "more") openPanel("time"); else closePanel(S.panel); }
    else if (key === "right" || key === "down") { S.pFocus = (S.pFocus + 1) % n; refreshPanelButtons(); }
    else if (key === "left" || key === "up") { S.pFocus = (S.pFocus - 1 + n) % n; refreshPanelButtons(); }
    else if (key === "OK") panelAct(pButtons[S.pFocus].id);
    return true;
  }
  var nb = buttons.length, sp = rowSplit;
  if (key === "back") exitApp();
  else if (key === "right") { S.focusIdx = S.focusIdx < sp ? (S.focusIdx + 1) % sp : sp + ((S.focusIdx - sp + 1) % (nb - sp)); refreshButtons(); }
  else if (key === "left") { S.focusIdx = S.focusIdx < sp ? (S.focusIdx - 1 + sp) % sp : sp + ((S.focusIdx - sp - 1 + (nb - sp)) % (nb - sp)); refreshButtons(); }
  else if (key === "down") { if (S.focusIdx < sp) S.focusIdx = sp + Math.floor(S.focusIdx * (nb - sp) / sp); refreshButtons(); }
  else if (key === "up") { if (S.focusIdx >= sp) S.focusIdx = Math.floor((S.focusIdx - sp) * sp / (nb - sp)); refreshButtons(); }
  else if (key === "OK") buttonAct(buttons[S.focusIdx].id);
  else if (key === "options") openPanel("about");
  return true;
}
D.addEventListener("keydown", function (e) { var k = keyName(e); if (!k) return; e.preventDefault(); e.stopPropagation(); onKey(k); }, true);

D.addEventListener("click", function (e) {
  var t = e.target;
  while (t && t !== D.body && !(t.classList && t.classList.contains("btn"))) t = t.parentNode;
  if (!t || t === D.body) {
    if (PLATFORM === "web" && e.target && !e.target.closest(".em-layer")) wake();
    return;
  }
  var all = S.panel ? pButtons : buttons;
  for (var j = 0; j < all.length; j++) {
    if (all[j].node === t) {
      if (S.panel) { S.pFocus = j; panelAct(all[j].id); }
      else { S.focusIdx = j; buttonAct(all[j].id); }
      return;
    }
  }
});

/* Android TV: the system Back key arrives here from the app (ClockActivity) */
window.__EPHI_TV_BACK = function () { onKey("back"); return true; };
window.__EPHI_TV = { key: onKey, state: S, act: buttonAct, panel: openPanel, setFixed: function (t) { S.fixed = t; S.faceKey = ""; S.centerKey = ""; S.picIndex = -1; S.picBase = -1; draw(); } };

/* ---------- fit the 1920x1080 stage to the screen ---------- */
function fit() { var w = window.innerWidth || 1920, h = window.innerHeight || 1080, s = Math.min(w / 1920, h / 1080); root.style.transform = "translate(" + ((w - 1920 * s) / 2) + "px," + ((h - 1080 * s) / 2) + "px) scale(" + s + ")"; }
window.addEventListener("resize", fit); fit();

/* ---------- start ---------- */
function start() {
  var size = 52; while (size > 30 && textWidth("HONORABLE TRIFECTA MOVEMENT", "Orbitron-ExtraBold", size) > 1240) size -= 2; font(wBig, "Orbitron-ExtraBold", size);
  buildButtons(); applyCenter(); draw();
  setTimeout(function () {
    welcome.style.opacity = "0";
    setTimeout(function () {
      welcomeGone = true;
      vis(welcome, false);
      welcome.setAttribute("aria-hidden", "true");
    }, 1500);
  }, 6000);
  if (S.mode === "saver") { vis(ctl, false); S.awake = false; } else wake();
  setInterval(draw, 100);
}
if (D.fonts && D.fonts.load) {
  Promise.all(["Sans-Regular", "Serif-Bold", "Serif-Regular", "Orbitron-ExtraBold", "Orbitron-SemiBold"].map(function (k) { return D.fonts.load("28px 'EPhiTV" + k + "'"); })).then(start, start);
} else start();
})();
