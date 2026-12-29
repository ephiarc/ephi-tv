var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
(function() {
  "use strict";
  var __A = function(e) {
    return "images/phone-dial/" + e;
  };
  function ephiHandPng(e) {
    var m = { ".": "DOT", "<": "LT", ">": "GT", "&": "AMP" };
    return __A("assets/hands/" + (m[e] || encodeURIComponent(e)) + ".png").replace("images/phone-dial/assets/", "images/phone-dial/");
  }
  var ca = "ABCDEFGHIJKLMOPQRTUVWXYZ";
  var la = "\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417\u0418\u0406\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0425\u0426\u0427\u0428";
  var Lt = { ">": "\u0421\u0445\u0456\u0434", S: "\u041F\u0456\u0432\u0434\u0435\u043D\u044C", "<": "\u0417\u0430\u0445\u0456\u0434", N: "\u041F\u0456\u0432\u043D\u0456\u0447" };
  var yn = {};
  [...ca].forEach((e, t) => {
    yn[e] = [...la][t];
  });
  var re = false;
  function $(e) {
    return !re || e == null ? e : [...String(e)].map((t) => yn[t] || t).join("");
  }
  function Ct(e) {
    return [...String(e)].map((t) => yn[t] || t).join("");
  }
  function Pt(e) {
    return !re || typeof e != "string" ? e : e.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (t, o, n) => {
      var a;
      let r = (a = /data-mark="(\w+)"/.exec(o)) == null ? void 0 : a[1];
      return r === "east" ? "<text".concat(o, ">").concat(Lt[">"].toUpperCase(), "</text>") : r === "west" ? "<text".concat(o, ">").concat(Lt["<"].toUpperCase(), "</text>") : r === "n" ? "<text".concat(o.replace(/font-size="\d+"/, 'font-size="9"'), ">").concat(Lt.N, "</text>") : r === "s" ? "<text".concat(o.replace(/font-size="\d+"/, 'font-size="9"'), ">").concat(Lt.S, "</text>") : r ? t : /^[A-Z]{1,2}$/.test(n.trim()) ? "<text".concat(o, ">").concat(Ct(n), "</text>") : t;
    }).replace(/aria-label="EPhi clock: ([A-Z]) O'clock/, (t, o) => 'aria-label="EPhi clock: '.concat(Ct(o), " O'clock"));
  }
  var gn = {};
  [...la].forEach((e, t) => {
    gn[e] = ca[t];
  });
  var me = "ABCDEFGHIJKLMOPQRTUVWXYZ";
  var Tn = "ABCDEFGHIJKLMOP";
  var Nt = Number.MAX_SAFE_INTEGER;
  function xn(e) {
    if (typeof e == "bigint" && (e = Number(e)), typeof e == "string") {
      let t = e.trim().replace(/[,\s_]/g, "");
      if (!/^[+-]?\d+$/.test(t)) throw new Error("EPhi code is for whole numbers above zero");
      e = Number(t);
    }
    if (typeof e != "number" || !Number.isInteger(e)) throw new Error("EPhi code is for whole numbers above zero");
    if (e > Nt) throw new Error("That number is too big for this converter (largest is 9,007,199,254,740,991)");
    return e;
  }
  function ba(e) {
    return e >= 1 && e <= 360 ? me[Math.floor((e - 1) / 15)] + Tn[(e - 1) % 15] : null;
  }
  function Ln(e) {
    if (!Number.isInteger(e) || e < 0 || e > 999) throw new Error("group must be 0..999");
    if (e === 0) return "";
    if (e <= 360) return ba(e);
    let t = Math.ceil(e / 360) - 1;
    return me[t - 1] + ba(e - 360 * t);
  }
  function gc(e, t = true) {
    return !t && e >= 1 && e <= 24 ? me[e - 1] : Ln(e);
  }
  function yc(e, t) {
    if (e = xn(e), e <= 0) throw new Error("EPhi code is for whole numbers above zero");
    let o = [];
    for (; o.push(e % 1e3), e = Math.floor(e / 1e3), e !== 0; ) ;
    return o.reverse().map((n, r, a) => t(n, r === a.length - 1)).join(",");
  }
  function ge(e) {
    if (e = xn(e), e <= 0) throw new Error("EPhi code is for whole numbers above zero");
    let t = e < 1e3 ? Ln(e) : yc(e, gc);
    if (e <= 360 && t.length > 2) throw new Error("1 to 360: at most two letters");
    return t;
  }
  var B = "ABCDEFGHIJKLMOPQRTUVWXYZ";
  var de = "ABCDEFGHIJKLMOP";
  var Ao = { Left: { quarter: "Left", mark: ">", label: "East quarter day (>)", bookNote: "Spring Equinox" }, Down: { quarter: "Down", mark: "S", label: "South quarter day (S)", bookNote: "" }, Right: { quarter: "Right", mark: "<", label: "West quarter day (<)", bookNote: "" }, Up: { quarter: "Up", mark: "N", written: "N", label: "North quarter day (N)", bookNote: "" }, UpTwo: { quarter: "Up", mark: "NN", written: "NN", second: true, label: "Perfect Day (NN)", bookNote: "Sits at the very end of the year right beside Tick Day (>).", sign: "circle (thumb + pointer)" } };
  var xe = { mark: "&", word: "Leap Day", sign: "L (thumb + pointer)", label: "Leap Day (&) \u2014 L (thumb + pointer)" };
  var ft = { ">": { word: "East", clock: "left", key: "east", compass: "East", quarter: "Left" }, S: { word: "South", clock: "down", key: "south", compass: "South", quarter: "Down" }, "<": { word: "West", clock: "right", key: "west", compass: "West", quarter: "Right" }, N: { word: "North", clock: "up", key: "north", compass: "North", quarter: "Up" } };
  var Cn = ["Sun", "Mercury", "Venus", "Earth", "Moon", "Mars", "Phobos", "Deimos", "Vesta", "Ceres", "Jupiter", "Io", "Europa", "Ganymede", "Callisto", "Saturn", "Titan", "Enceladus", "Uranus", "Miranda", "Ariel", "Neptune", "Triton", "Pluto"];
  var ka = { Phobos: "Mars", Deimos: "Mars", Io: "Jupiter", Europa: "Jupiter", Ganymede: "Jupiter", Callisto: "Jupiter", Amalthea: "Jupiter", Titan: "Saturn", Enceladus: "Saturn", Rhea: "Saturn", Miranda: "Uranus", Ariel: "Uranus", Triton: "Neptune", Charon: "Pluto" };
  var Ea = { Vesta: "VESTA", Ceres: "CERES", Jupiter: "I", Io: "J", Europa: "K", Ganymede: "L", Callisto: "M", Saturn: "O", Titan: "P", Enceladus: "Q", Uranus: "R", Miranda: "T", Ariel: "U", Neptune: "V", Triton: "W", Pluto: "X" };
  var $c = ["Thumb", "Pointer", "Long", "Ring", "Pinky", "Open Hand"];
  var kc = [">", "S", "<", "N"];
  function Ec(e) {
    return e === 0 ? "midnight" : e === 12 ? "noon" : e < 12 ? "".concat(e, " AM") : "".concat(e - 12, " PM");
  }
  var V = B.split("").map((e, t) => {
    let o = t + 1, n = kc[Math.floor(t / 6)], r = (6 + t) % 24;
    return { letter: e, n: o, name: Cn[t], parent: ka[Cn[t]] || null, art: Ea[Cn[t]] || e, finger: $c[t % 6], dir: n, quarter: ft[n].quarter, quarterNumber: (Math.floor(t / 6) + 1) * 25, hour24: r, clockLabel: Ec(r), bookHeading: "".concat(e, " O'CLOCK"), circleStart: o * 15 - 14, circleEnd: o * 15, bodyStart: o * 3 - 2, bodyEnd: o * 3 };
  });
  var q = Object.fromEntries(V.map((e) => [e.letter, e]));
  var Tc = [">", "S", "<", "N"];
  var Pn = { ">": { name: "Phaethon", parent: null, art: "GT" }, S: { name: "Eros", parent: null, art: "S" }, "<": { name: "Amalthea", parent: "Jupiter", art: "LT" }, N: { name: "Rhea", parent: "Saturn", art: "RHEA" } };
  var xo = Tc.map((e, t) => ({ letter: e, n: (t + 1) * 25, name: Pn[e].name, parent: Pn[e].parent, finger: "Closed Fist", dir: e, quarter: ft[e].quarter, quarterNumber: (t + 1) * 25, art: Pn[e].art, isMark: true }));
  var We = { letter: "&", written: "&", n: null, name: "Eris", parent: null, designation: null, finger: "L", dir: ">", quarter: null, art: "Z", isLeap: true };
  var NNb = __spreadProps(__spreadValues({}, xo.find((e) => e.letter === "N")), { letter: "NN", written: "NN", name: "Charon", parent: "Pluto", finger: "Circle", art: "Y", isMark: false, isSecond: true });
  var ae = Object.fromEntries([...V, ...xo, We, NNb].map((e) => [e.letter, e]));
  var $a = 2020;
  var xc = 2100;
  var Lc = [19, 19, 20, 20, 19, 19, 20, 20, 19, 19, 20, 20, 19, 19, 20, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 20];
  var Cc = [[485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112], [156, 73.14, 45036.886], [136, 171.52, 22518.443], [77, 222.54, 65928.934], [74, 296.72, 3034.906], [70, 243.58, 9037.6], [58, 119.81, 33718.148], [52, 297.17, 150.678], [50, 21.02, 2281.226], [45, 247.54, 29929.562], [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328], [17, 288.79, 4562.452], [16, 198.04, 62894.029], [14, 199.76, 31436.921], [12, 95.39, 14577.848], [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074]];
  function Pc(e) {
    let t = e + 0.2;
    if (t >= 1986 && t < 2005) {
      let n = t - 2e3;
      return 63.86 + 0.3345 * n - 0.060374 * n ** 2 + 17275e-7 * n ** 3 + 651814e-9 * n ** 4 + 2373599e-11 * n ** 5;
    }
    if (t >= 2005 && t <= 2150) {
      let n = t - 2e3;
      return 62.92 + 0.32217 * n + 5589e-6 * n * n;
    }
    if (t >= 1900 && t < 1986) {
      let n = t - 1900;
      return -2.79 + 1.494119 * n - 0.0598939 * n ** 2 + 61966e-7 * n ** 3 - 197e-6 * n ** 4;
    }
    let o = (t - 1820) / 100;
    return -20 + 32 * o * o;
  }
  function Mc(e) {
    return (e - 24405875e-1) * 864e5;
  }
  function _c(e) {
    let t = (e - 2e3) / 1e3, o = 245162380984e-5 + 365242.37404 * t + 0.05169 * t * t - 411e-5 * t ** 3 - 57e-5 * t ** 4, n = (o - 2451545) / 36525, r = (35999.373 * n - 2.47) * Math.PI / 180, a = 1 + 0.0334 * Math.cos(r) + 7e-4 * Math.cos(2 * r), i = 0;
    for (let [l, f, p] of Cc) i += l * Math.cos((f + p * n) * Math.PI / 180);
    let c = o + 1e-5 * i / a - Pc(e) / 86400;
    return new Date(Mc(c));
  }
  function Ic(e) {
    return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate(), hour: e.getHours(), minute: e.getMinutes(), second: e.getSeconds() };
  }
  function _n(e) {
    let t = Number(e);
    if (t >= $a && t <= xc) return ot(t, 3, Lc[t - $a]);
    let o = _c(t), n = Ic(o), r = ot(n.year, n.month, n.day);
    return n.hour < 6 && (r = ke(r, -1)), r;
  }
  function Bc(e) {
    let t = e instanceof Date ? e : new Date(e);
    return t.getMonth() === 1 && t.getDate() === 29;
  }
  function N(e) {
    let t = (Math.floor(Number(e)) % 24 + 24) % 24;
    return B[(t - 6 + 24) % 24];
  }
  function Ot(e, t = 0, o = 0, n = 0) {
    let r = ((Number(e) - 6) % 24 + 24) % 24 + Number(t) / 60 + Number(o) / 3600;
    return Rt(r / 24 * 360 + Number(n || 0));
  }
  function qe(e, t = 0) {
    let o = B.indexOf(e);
    return o < 0 ? null : Rt(o / 24 * 360 + Number(t || 0));
  }
  function Rt(e) {
    let t = (e % 360 + 360) % 360;
    return Math.abs(t) < 1e-12 ? 0 : t;
  }
  function Sa(e) {
    let t = Number(e);
    return !Number.isInteger(t) || t < 1 || t > 60 ? null : Pa(t);
  }
  function pt(e, t = 60) {
    return Rt(Number(e) / Number(t) * 360);
  }
  function Aa() {
    return Array.from({ length: 360 }, (e, t) => {
      let o = t === 0 ? 360 : t;
      return { n: o, code: Pa(o), angleDeg: t, major: o % 15 === 0, mid: o % 5 === 0 && o % 15 !== 0 };
    });
  }
  var La = 6;
  function Nn(e) {
    let t = new Date(e.getFullYear(), e.getMonth(), e.getDate()), o = _n(t.getFullYear());
    return 13e3 + t.getFullYear() - (Dn(o, t) >= 0 ? 0 : 1);
  }
  function Ft(e) {
    if (!Number.isInteger(e) || e <= 0) throw new Error("EPhi code is for whole numbers above zero");
    return ge(e);
  }
  function Ca(e) {
    try {
      return Ft(e);
    } catch (e2) {
      return null;
    }
  }
  function ke(e, t) {
    let o = new Date(e.getFullYear(), e.getMonth(), e.getDate());
    return o.setDate(o.getDate() + t), o;
  }
  function Dn(e, t) {
    let o = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) - Date.UTC(e.getFullYear(), e.getMonth(), e.getDate());
    return Math.round(o / 864e5);
  }
  function tt(e, t) {
    return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
  }
  function Lo(e) {
    let t = e - 13e3, o = _n(t), n = ke(o, 1), r = _n(t + 1), a = Dn(n, r) + 1, i = a === 366;
    return { ephiYear: e, leftPrev: o, start: n, down: ke(n, 90), right: ke(n, 181), up: [ke(n, 272), ke(n, 363)], zp: ke(n, 362), leap: i ? ke(n, 364) : null, left: r, length: a, hasLeap: i };
  }
  function In(e, t) {
    return tt(e, t.down) ? { kind: "special", q: Ao.Down } : tt(e, t.right) ? { kind: "special", q: Ao.Right } : tt(e, t.up[0]) ? { kind: "special", q: Ao.Up } : tt(e, t.up[1]) ? { kind: "special", q: Ao.UpTwo } : t.leap && tt(e, t.leap) ? { kind: "leap", q: null } : tt(e, t.leftPrev) ? { kind: "special", q: Ao.Left } : null;
  }
  function Ht(e) {
    let t = new Date(e.getFullYear(), e.getMonth(), e.getDate()), o = Nn(t), n = Lo(o), r = In(t, n);
    if (r && r.kind === "special") {
      let u = r.q;
      return { kind: "special", label: u.label, quarter: u.quarter, mark: u.mark, written: u.written || u.mark, second: !!u.second, bookNote: u.bookNote, date: t, year: o, code: null };
    }
    if (r && r.kind === "leap") return { kind: "leap", label: xe.label, word: xe.word, mark: xe.mark, written: xe.mark, sign: xe.sign, date: t, year: o, code: null };
    let a = 0, i = new Date(n.start), s = Dn(n.start, t);
    for (let u = 0; u < s; u++) In(i, n) || (a += 1), i = ke(i, 1);
    let c = B[Math.floor(a / 15)], l = de[a % 15], f = c + l, p = { kind: "day", label: f + "\xB0", code: f, section: c, degree: l, date: t, year: o, index: a, circleDegree: a + 1 };
    return Bc(t) && (p.feb29 = true), p;
  }
  function _(e) {
    let t = new Date(e.getTime());
    return t.setHours(t.getHours() - La), Ht(t);
  }
  function Pa(e) {
    return !Number.isInteger(e) || e < 1 || e > 360 ? null : B[Math.floor((e - 1) / 15)] + de[(e - 1) % 15];
  }
  function Ee(e) {
    let t = q[e];
    if (!t) return null;
    let o = ft[t.dir];
    return { letter: t.letter, name: t.name, finger: t.finger, dir: t.dir, dirWord: o.word, clock: o.clock, compass: o.compass, phrase: "".concat(t.name, ", ").concat(t.finger, " ").concat(o.word), bookPhrase: "".concat(t.letter, " ").concat(t.name, " ").concat(t.finger, " ").concat(t.dir), shortPhrase: "".concat(t.finger, " ").concat(o.word.toLowerCase()), hour24: t.hour24, clockLabel: t.clockLabel, quarter: t.quarter, n: t.n };
  }
  function ot(e, t, o) {
    return new Date(e, t - 1, o);
  }
  function Ge(e) {
    let t = Ht(e), o = Ft(t.year), n = t.code ? "".concat(t.section, " ").concat(t.code, "\xB0") : t.label;
    return { info: t, day: n, yearCode: o, label: "".concat(n, " \xB7 ").concat(o) };
  }
  var Nc = ["East", "South-East", "South", "South-West", "West", "North-West", "North", "North-East"];
  function Ia(e) {
    let t = (e % 360 + 360) % 360, o = Math.round((3 + t / 30) % 12 * 2) / 2;
    (o === 0 || o === 12) && (o = 12);
    let n = Math.floor(o), r = o % 1 ? "".concat(n === 0 ? 12 : n, ":30") : "".concat(o, " o'clock"), a = Nc[Math.round(t / 45) % 8];
    return { deg: t, clock: r, compass: a, text: a };
  }
  function ht(e, t = 0, o = 0, n = 0) {
    return Ia(Ot(e, t, o, n));
  }
  function Ut(e, t = 0) {
    return Ia(qe(e, t));
  }
  function Pe(e) {
    if (e.getHours() >= La) return "";
    let t = _(e);
    return "It is before A (sunrise), so the EPhi day is still ".concat(t.code ? "".concat(t.code, "\xB0") : t.label, ". It began at the last A; the next EPhi day starts when the hand reaches A.");
  }
  var qt = "planets";
  function Se() {
    return qt;
  }
  function zc(e) {
    return ae[e] ? ephiHandPng(e) : "";
  }
  function Kc(e) {
    return __A(e);
  }
  function Hn(e) {
    let t = ae[e];
    return Kc("planets/" + (t && t.art ? t.art : e) + ".png");
  }
  function Me(e) {
    return qt === "hands" && ae[e] ? zc(e) : Hn(e);
  }
  var ol = { letterR: 128, letterROn: 116, glyphR: 156, degreeR: 176, sixtyR: 176, tickR: 188, hourTickInner: 182, hourTickOuter: 196, hourTickWidth: 2.4, hourLen: 152, minuteLen: 64, secondLen: 140 };
  function Gt(e, { size: t = 400, gold: o = "#e4c36a", ink: n = "#f1ead8", soft: r = "rgba(241,234,216,.55)", ring: a = "rgba(255,255,255,.10)", fill: i = "none", fontFamily: s = "Georgia, serif", showMarks: c = true, showFigure: l = true, showHand: f = true, highlight: p = true, startOffset: u = 0, letterShift: ls = 7.5, letterInset: li = 6, letterGold: lg = "" } = {}) {
    var ra, aa;
    let { letterR: E, letterROn: m, glyphR: g, degreeR: k, tickR: S, hourTickInner: T, hourTickOuter: O, hourTickWidth: G, hourLen: $e, minuteLen: F, secondLen: Xe } = ol, Q = (ce) => ce * Math.PI / 180, vo = N(e.getHours()), $o = B.split("").map((ce) => {
      let Ae = Q(qe(ce, u) + ls), Fe = p && ce === vo, Te = (Fe ? m : E) - li;
      return '<text x="'.concat((200 + Math.cos(Ae) * Te).toFixed(1), '" y="').concat((200 + Math.sin(Ae) * Te).toFixed(1), '" text-anchor="middle" dominant-baseline="central" font-family="').concat(s, '" font-size="').concat(Fe ? 26 : 16, '" font-weight="').concat(Fe ? 700 : 500, '" fill="').concat(lg || o, '">').concat(ce, "</text>");
    }).join(""), Tt = Q(Ot(e.getHours(), e.getMinutes(), e.getSeconds(), u)), Ws = 200 + Math.cos(Tt) * $e, qs = 200 + Math.sin(Tt) * $e, ta = (aa = (ra = e.getMilliseconds) == null ? void 0 : ra.call(e)) != null ? aa : 0, oa = Q(pt(e.getMinutes() + e.getSeconds() / 60 + ta / 6e4)), na = Q(pt(e.getSeconds() + ta / 1e3)), Vs = 200 + Math.cos(oa) * F, Ys = 200 + Math.sin(oa) * F, Gs = 200 + Math.cos(na) * Xe, js = 200 + Math.sin(na) * Xe, Zs = Aa().map(({ n: ce, code: Ae, angleDeg: Fe, major: Te, mid: xt }) => {
      let He = Q(Fe), fn = [];
      if (ce % 15 !== 0) {
        let pn = xt ? 6 : 3.5, hn = xt ? 1 : 0.55, ia = S - pn, tc = 200 + Math.cos(He) * ia, oc = 200 + Math.sin(He) * ia, nc = 200 + Math.cos(He) * S, rc = 200 + Math.sin(He) * S;
        fn.push('<line data-degree-tick="'.concat(ce, '" x1="').concat(tc.toFixed(1), '" y1="').concat(oc.toFixed(1), '" x2="').concat(nc.toFixed(1), '" y2="').concat(rc.toFixed(1), '" stroke="').concat(r, '" stroke-width="').concat(hn, '" stroke-linecap="round"/>'));
      }
      if (Te || xt) {
        let pn = 200 + Math.cos(He) * k, hn = 200 + Math.sin(He) * k;
        fn.push('<text data-degree="'.concat(ce, '" x="').concat(pn.toFixed(1), '" y="').concat(hn.toFixed(1), '" text-anchor="middle" dominant-baseline="middle" font-family="').concat(s, '" font-size="').concat(Te ? 8 : 6.5, '" font-weight="').concat(Te ? 700 : 500, '" fill="').concat(Te ? o : r, '">').concat(Ae, "</text>"));
      }
      return fn.join("");
    }).join(""), zs = B.split("").map((ce) => {
      let Ae = Q(qe(ce, u)), Fe = 200 + Math.cos(Ae) * T, Te = 200 + Math.sin(Ae) * T, xt = 200 + Math.cos(Ae) * O, He = 200 + Math.sin(Ae) * O;
      return '<line data-hour-tick="'.concat(ce, '" x1="').concat(Fe.toFixed(1), '" y1="').concat(Te.toFixed(1), '" x2="').concat(xt.toFixed(1), '" y2="').concat(He.toFixed(1), '" stroke="').concat(o, '" stroke-width="').concat(G, '" stroke-linecap="round"/>');
    }).join(""), Ks = (200 - g).toFixed(0), Js = (200 + g).toFixed(0), Qs = c ? '\n    <text data-mark="gt" x="365" y="200" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="700" fill="'.concat(o, '">&gt;</text>\n    <text data-mark="east" x="350" y="200" text-anchor="middle" dominant-baseline="central" font-size="8" font-weight="700" fill="').concat(o, '" textLength="20" lengthAdjust="spacing">EAST</text>\n    <text data-mark="lt" x="35" y="200" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="700" fill="').concat(o, '">&lt;</text>\n    <text data-mark="west" x="50" y="200" text-anchor="middle" dominant-baseline="central" font-size="8" font-weight="700" fill="').concat(o, '" textLength="20" lengthAdjust="spacing">WEST</text>\n    <text data-mark="n" x="200" y="').concat(Ks, '" text-anchor="middle" font-size="12" font-weight="700" fill="').concat(o, '">N</text>\n    <text data-mark="s" x="200" y="').concat(Js, '" text-anchor="middle" font-size="12" font-weight="700" fill="').concat(o, '">S</text>') : "", Xs = (() => {
      let R = 76, px = (a2, rr) => (200 + Math.cos(a2) * rr).toFixed(1), py = (a2, rr) => (200 + Math.sin(a2) * rr).toFixed(1), h = '<circle data-minute-circle="1" cx="200" cy="200" r="'.concat(R, '" fill="none" stroke="').concat(o, '" stroke-opacity=".75" stroke-width="1.3"/>');
      for (let m2 = 0; m2 < 60; m2++) {
        let a2 = Q(m2 * 6), M = m2 % 5 === 0;
        h += '<line data-minute-tick="'.concat(m2 || 60, '" x1="').concat(px(a2, M ? R - 8 : R - 4), '" y1="').concat(py(a2, M ? R - 8 : R - 4), '" x2="').concat(px(a2, R), '" y2="').concat(py(a2, R), '" stroke="').concat(M ? o : r, '" stroke-width="').concat(M ? 1.4 : 0.6, '" stroke-linecap="round"/>');
      }
      for (let m2 = 5; m2 <= 60; m2 += 5) {
        let a2 = Q(m2 * 6), mc = m2 === 60 ? "AA" : Sa(m2);
        h += '<text data-minute-code="'.concat(mc, '" x="').concat(px(a2, 54), '" y="').concat(py(a2, 54), '" text-anchor="middle" dominant-baseline="central" font-family="').concat(s, '" font-size="9" font-weight="700" letter-spacing=".2" fill="').concat(o, '">').concat($(mc), "</text>");
      }
      return h;
    })(), ec = f ? '\n    <line data-hand="hour" x1="200" y1="200" x2="'.concat(Ws.toFixed(1), '" y2="').concat(qs.toFixed(1), '" stroke="').concat(o, '" stroke-width="4" stroke-linecap="round"/>\n    <line data-hand="minute" x1="200" y1="200" x2="').concat(Vs.toFixed(1), '" y2="').concat(Ys.toFixed(1), '" stroke="').concat(o, '" stroke-width="3" stroke-linecap="round"/>\n    <line data-hand="second" x1="200" y1="200" x2="').concat(Gs.toFixed(1), '" y2="').concat(js.toFixed(1), '" stroke="').concat(o, '" stroke-width="1.1" stroke-linecap="round" opacity="0.9"/>\n    <circle cx="200" cy="200" r="7" fill="').concat(o, '"/>') : "";
    return '<svg viewBox="0 0 400 400" width="'.concat(t, '" height="').concat(t, '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EPhi clock: ').concat(vo, ' O\'clock, Book A degrees of the circle on the ring, AA starting at East, 60/60 hands">\n    <circle cx="200" cy="200" r="188" fill="').concat(i, '" stroke="').concat(a, '" stroke-width="2"/>\n    ').concat(Zs).concat(zs).concat(Qs).concat(Xs).concat($o, "\n    ").concat(ec, "\n  </svg>");
  }
  function qa(e, { startOffset: t = 0 } = {}) {
    let o = N(e.getHours()), n = Ee(o), r = _(e), a = Ca(r.year);
    return { hourLetter: o, oclock: "".concat(o, " O'clock"), world: n.name, sign: "".concat(n.finger, " ").concat(n.dir), quarter: "".concat(n.dirWord, " quarter"), hand: ht(e.getHours(), e.getMinutes(), e.getSeconds(), t).text, dayNote: Pe(e), dayCode: r.code ? "".concat(r.section, " ").concat(r.code, "\xB0") : r.label, dayKind: r.kind, year: r.year, yearText: a ? "".concat(a, " (").concat(r.year.toLocaleString("en-US"), ")") : r.year.toLocaleString("en-US") };
  }
  var nl = 72;
  var rl = 0.2;
  var jt = 3;
  function al(e) {
    let t = N(e.getHours()), o = B.indexOf(t);
    if (o < 0) return null;
    let n = (e.getMinutes() + e.getSeconds() / 60 + (e.getMilliseconds() || 0) / 6e4) / 60;
    return Math.round((o + n) * jt * 10) / 10;
  }
  function il(e) {
    return !e || e.kind !== "day" || !e.circleDegree ? null : Math.round(e.circleDegree * rl * 10) / 10;
  }
  function jn(e, t = 0) {
    let o = _(e), n = N(e.getHours()), r = Ee(n), a = ht(e.getHours(), e.getMinutes(), e.getSeconds(), t), i = Ut(n, t), s = il(o), c = al(e), l = o.code ? "".concat(o.code, "\xB0") : o.label;
    return { hourLetter: n, sign: r, hand: a, letterPlace: i, day: o, dateCode: o.code || null, dateLabel: l, dateInches: s, timeInches: c, circleDegree: o.circleDegree || null, section: o.section || null, heading: a.compass, headingText: a.text, hourCompass: r ? r.compass : null, bodyCompass: { head: "East", feet: "West", sides: ["North", "South"] }, dayNote: Pe(e) || "", dateLine: Ge(o.date ? new Date(o.date.getFullYear(), o.date.getMonth(), o.date.getDate()) : e).label };
  }
  function Va() {
    return { W: 360, H: 620, cx: 180, top: 52, len: 510, y: (s) => 52 + s / nl * 510, torso: [[0, 8], [1.5, 22], [4.5, 28], [8, 26], [9.5, 16], [11, 14], [13, 36], [16, 40], [22, 38], [28, 32], [34, 30], [38, 36], [42, 20], [44, 18], [58, 18], [71, 16], [72, 14]] };
  }
  function cl(e, t) {
    if (t <= e[0][0]) return e[0][1];
    for (let o = 1; o < e.length; o++) if (t <= e[o][0]) {
      let [n, r] = e[o - 1], [a, i] = e[o], s = (t - n) / (a - n);
      return r + (i - r) * s;
    }
    return e[e.length - 1][1];
  }
  function Ya(e) {
    let { cx: t, torso: o } = e, n = [], r = [];
    for (let [l] of o) {
      let f = cl(o, l), p = e.y(l);
      n.push([t - f, p]), r.push([t + f, p]);
    }
    let a = e.y(42), i = e.y(72), s = 8, c = "M ".concat(n[0][0].toFixed(1), " ").concat(n[0][1].toFixed(1));
    for (let l = 1; l < n.length; l++) c += " L ".concat(n[l][0].toFixed(1), " ").concat(n[l][1].toFixed(1));
    c += " L ".concat((t - s).toFixed(1), " ").concat(i.toFixed(1)), c += " L ".concat((t - s).toFixed(1), " ").concat(a.toFixed(1)), c += " L ".concat((t + s).toFixed(1), " ").concat(a.toFixed(1)), c += " L ".concat((t + s).toFixed(1), " ").concat(i.toFixed(1));
    for (let l = r.length - 1; l >= 0; l--) c += " L ".concat(r[l][0].toFixed(1), " ").concat(r[l][1].toFixed(1));
    return c += " Z", c;
  }
  function Ga(e) {
    let { cx: t } = e, o = e.y(14.5), n = e.y(33), r = 48, a = 58, i = 9, s = (c) => {
      let l = c, f = t + l * 38, p = t + l * r, u = t + l * a;
      return "M ".concat(f.toFixed(1), " ").concat(o.toFixed(1), "\n      L ").concat(p.toFixed(1), " ").concat((o + 8).toFixed(1), "\n      L ").concat(u.toFixed(1), " ").concat(n.toFixed(1), "\n      L ").concat((u + l * i).toFixed(1), " ").concat(n.toFixed(1), "\n      L ").concat((p + l * i).toFixed(1), " ").concat((o + 8).toFixed(1), "\n      L ").concat((f + l * 6).toFixed(1), " ").concat((o - 4).toFixed(1), " Z");
    };
    return s(-1) + " " + s(1);
  }
  function Bo(e, t = 0) {
    let o = jn(e, t), n = Va(), { W: r, H: a, cx: i, top: s, len: c, y: l } = n, f = "";
    return V.forEach((p, u) => {
      let h = l(u * jt), v = l((u + 1) * jt), E = p.letter === o.hourLetter, m = p.letter === o.section;
      if (!E && !m) return;
      let g = E ? "color-mix(in srgb, var(--gold) 55%, transparent)" : "color-mix(in srgb, var(--gold) 28%, transparent)";
      f += '<rect data-body-band="'.concat(p.letter, '" x="0" y="').concat(h.toFixed(2), '" width="').concat(r, '" height="').concat((v - h).toFixed(2), '" fill="').concat(g, '"/>');
    }), { facts: o, width: r, height: a, cx: i, top: s, len: c, torso: Ya(n), arms: Ga(n), bands: f };
  }
  var zn = { map: 0.46, body: 0.4, scrim: 0.62 };
  var fl = 94;
  var pl = 24;
  var hl = 24;
  var ml = 148;
  var gl = 26;
  function No(e) {
    return e * Math.PI / 180;
  }
  function Jn(e, t, o, n, r, a) {
    let i = (m, g) => [e + Math.cos(No(g)) * m, t + Math.sin(No(g)) * m], [s, c] = i(n, r), [l, f] = i(n, a), [p, u] = i(o, a), [h, v] = i(o, r), E = (a - r + 360) % 360 > 180 ? 1 : 0;
    return "M ".concat(s.toFixed(2), " ").concat(c.toFixed(2), " A ").concat(n, " ").concat(n, " 0 ").concat(E, " 1 ").concat(l.toFixed(2), " ").concat(f.toFixed(2), " L ").concat(p.toFixed(2), " ").concat(u.toFixed(2), " A ").concat(o, " ").concat(o, " 0 ").concat(E, " 0 ").concat(h.toFixed(2), " ").concat(v.toFixed(2), " Z");
  }
  function yl(e, t) {
    let o = N(e.getHours()), n = _(e).section, r = 200, a = 200, i = 18, s = 186, c = { fills: "", icons: "" };
    for (let l of V) {
      let f = qe(l.letter, t), p = f + 15, u = f + 7.5, h = l.letter === o, v = l.letter === n, E = h ? 0.55 : v ? 0.32 : 0.2, m = Jn(r, a, i, s, f, p), g = Se() === "hands", k = g ? ml : fl, S = g ? gl : h ? hl : pl, T = r + Math.cos(No(u)) * k, O = a + Math.sin(No(u)) * k;
      c.fills += '<path data-map-sector="'.concat(l.letter, '" d="').concat(m, '" fill="var(--q').concat(l.quarter, ')" fill-opacity="').concat(E, '" stroke="var(--line)" stroke-width="0.6"/>'), c.icons += '<image data-map-planet="'.concat(l.letter, '" href="').concat(Me(l.letter), '" data-icon-set="').concat(Se(), '" data-icon-radius="').concat(k, '" data-icon-angle="').concat(u, '" x="').concat((T - S / 2).toFixed(1), '" y="').concat((O - S / 2).toFixed(1), '" width="').concat(S, '" height="').concat(S, '" opacity="').concat(g ? 0.95 : h ? 0.92 : 0.7, '" preserveAspectRatio="xMidYMid meet"/>');
    }
    return c;
  }
  function bl(e, t) {
    let o = Bo(e, t), { facts: n, cx: r, top: a, len: i, torso: s, arms: c, bands: l } = o, f = 250 / i, p = a + i / 2, u = (m) => 200 + f * (i / 2 - i * m / 72), h = (m, g, k, S) => {
      if (m == null) return "";
      let T = u(m), O = 200, G = S === "above" ? O - 18 : S === "below-near" ? O + 13 : O + 26;
      return '<circle data-body-pin="'.concat(k, '" cx="').concat(T.toFixed(1), '" cy="').concat(O, '" r="4.5" fill="').concat(g, '" stroke="var(--bg)" stroke-width="1.3"/>\n      <text x="').concat(T.toFixed(1), '" y="').concat(G, '" text-anchor="middle" font-size="10" font-weight="700" font-family="EPhi Serif, Georgia, serif" fill="').concat(g, '">').concat(Ka(k), "</text>");
    }, v = n.dateInches != null ? h(n.dateInches, "var(--gold)", n.dateLabel, "above") : "", E = n.timeInches != null ? h(n.timeInches, "var(--q75)", "".concat(n.hourLetter, " O'clock"), "below-near") : "";
    return '\n    <g data-layer="body" class="clock-body-overlay" opacity="'.concat(zn.body, '">\n      <g transform="translate(200 200) rotate(90) scale(').concat(f.toFixed(4), ") translate(").concat(-r, " ").concat(-p, ')">\n        <defs>\n          <clipPath id="ephiClockBodyClip">\n            <path d="').concat(s, '"/>\n            <path d="').concat(c, '"/>\n          </clipPath>\n        </defs>\n        <path d="').concat(s, '" fill="var(--bg-raised)" stroke="var(--ink-soft)" stroke-width="2"/>\n        <path d="').concat(c, '" fill="var(--bg-raised)" stroke="var(--ink-soft)" stroke-width="2"/>\n        <g clip-path="url(#ephiClockBodyClip)">').concat(l, '</g>\n        <path d="').concat(s, '" fill="none" stroke="var(--ink-soft)" stroke-width="2"/>\n        <path d="').concat(c, '" fill="none" stroke="var(--ink-soft)" stroke-width="2"/>\n      </g>\n    </g>\n    <g data-layer="body-pins" class="clock-body-pins">').concat(v).concat(E, "</g>");
  }
  function Ka(e) {
    return String(e != null ? e : "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
  }
  function wl(e, t) {
    let o = Jn(200, 200, 148, 190, 0, 180) + " " + Jn(200, 200, 148, 190, 180, 360), n = yl(e, t);
    return '\n    <defs>\n      <clipPath id="ephiClockFaceClip">\n        <circle cx="200" cy="200" r="186"/>\n      </clipPath>\n    </defs>\n    <g data-layer="map" class="clock-map-bg" opacity="'.concat(zn.map, '" clip-path="url(#ephiClockFaceClip)">\n      ').concat(n.fills, "\n    </g>\n    ").concat(bl(e, t), '\n    <path data-layer="scrim" class="clock-mark-scrim" d="').concat(o, '" fill="var(--bg)" opacity="').concat(zn.scrim, '"/>\n    <g data-layer="map-icons" class="clock-map-icons" clip-path="url(#ephiClockFaceClip)">').concat(n.icons, "</g>");
  }
  function Do(e, t = {}) {
    let o = Number(t.startOffset || 0), n = Gt(e, __spreadProps(__spreadValues({}, t), { fill: "var(--bg-raised)", letterShift: 7.5, letterInset: 6, letterGold: "" })), r = N(e.getHours()), a = _(e), i = a.code ? "".concat(a.code, "\xB0") : a.label, s = "Map + Body clock: ".concat(r, " O'clock, ").concat(i, ". 24-world map behind the dial, body overlay with head East and feet West, clock hands on top.");
    return n.replace(/role="img" aria-label="[^"]*"/, 'data-clock-face="map-body" role="img" aria-label="'.concat(Ka(s), '"')).replace(/(<circle cx="200" cy="200" r="188"[^/]*\/>)/, "$1".concat(wl(e, o)));
  }
  function ephiHandPng(e) {
    var m = { ".": "DOT", "<": "LT", ">": "GT", "&": "AMP" };
    return "./assets/hands/" + (m[e] || encodeURIComponent(e)) + ".png";
  }
  window.EPhiTVDial = {
    render: function(date, ukr, hands) {
      re = !!ukr;
      qt = hands ? "hands" : "planets";
      return Pt(Do(date, { size: 1e3, gold: "var(--gold)", ink: "currentColor", soft: "rgba(241,234,216,.55)", ring: "var(--line)", fill: "var(--bg-raised)", fontFamily: "EPhiTVSerif-Regular, Georgia, serif", startOffset: 0 }));
    }
  };
})();
