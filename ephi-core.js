/* EPhi Clock TV, web edition: ephi-core.js (Dec 13, 2026 PT, TK).
   Line-by-line JavaScript port of the Roku TV app's EphiCore.brs (EPhi Clock for Roku 1.0.8), which is itself the port of
   App A's clock math and is checked against App A's own JavaScript test vectors. Do not change the rules here.
   Los Angeles time whatever zone the TV is set to; the EPhi day starts at A = 6 AM. (c) 2026 EPhi Arc LLC. Private. */
(function (G) {
"use strict";
var LETTERS = "ABCDEFGHIJKLMOPQRTUVWXYZ";
var UKR = "\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417\u0418\u0406\u041a\u041b\u041c\u041d\u041e\u041f\u0420\u0421\u0422\u0423\u0425\u0426\u0427\u0428";
var DEGL = "ABCDEFGHIJKLMOP";
var NAMES = ["Sun", "Mercury", "Venus", "Earth", "Moon", "Mars", "Phobos", "Deimos", "Vesta", "Ceres", "Jupiter", "Io", "Europa", "Ganymede", "Callisto", "Saturn", "Titan", "Enceladus", "Uranus", "Miranda", "Ariel", "Neptune", "Triton", "Pluto"];
var FINGERS = ["Thumb", "Pointer", "Long", "Ring", "Pinky", "Open Hand"];
var DOT = " \u00b7 ", DEG = "\u00b0", LEAP = "&";
function letterAt(i) { return LETTERS.charAt(i); }
function letterIndex(c) { return c && c.length === 1 ? LETTERS.indexOf(c) : -1; }
function fdiv(a, b) { return Math.floor(a / b); }
function fmod(a, b) { return a - Math.floor(a / b) * b; }
function idiv(a, b) { return Math.trunc(a / b); }
function daysFromCivil(y0, m, d) {
  var y = m <= 2 ? y0 - 1 : y0, era = fdiv(y, 400), yoe = y - era * 400, mm = m <= 2 ? m + 9 : m - 3;
  var doy = idiv(153 * mm + 2, 5) + d - 1, doe = yoe * 365 + idiv(yoe, 4) - idiv(yoe, 100) + doy;
  return era * 146097 + doe - 719468;
}
function civilFromDays(z0) {
  var z = z0 + 719468, era = fdiv(z, 146097), doe = z - era * 146097;
  var yoe = idiv(doe - idiv(doe, 1460) + idiv(doe, 36524) - idiv(doe, 146096), 365);
  var y = yoe + era * 400, doy = doe - (365 * yoe + idiv(yoe, 4) - idiv(yoe, 100));
  var mp = idiv(5 * doy + 2, 153), d = doy - idiv(153 * mp + 2, 5) + 1, m = mp < 10 ? mp + 3 : mp - 9;
  if (m <= 2) y = y + 1;
  return { y: y, m: m, d: d };
}
function weekday(day) { return fmod(day + 4, 7); }
function sunday(y, m, n) {
  if (n === 0) { var nm = m + 1, ny = y; if (nm === 13) { nm = 1; ny = y + 1; } var last = daysFromCivil(ny, nm, 1) - 1; return last - weekday(last); }
  var first = daysFromCivil(y, m, 1);
  return first + fmod(7 - weekday(first), 7) + (n - 1) * 7;
}
function laOffsetSec(sec) {
  var y = civilFromDays(fdiv(sec, 86400)).y, s, e;
  if (y < 1967) return -28800;
  if (y === 1974) { s = daysFromCivil(1974, 1, 6); e = sunday(1974, 10, 0); }
  else if (y === 1975) { s = daysFromCivil(1975, 2, 23); e = sunday(1975, 10, 0); }
  else if (y >= 2007) { s = sunday(y, 3, 2); e = sunday(y, 11, 1); }
  else if (y >= 1987) { s = sunday(y, 4, 1); e = sunday(y, 10, 0); }
  else { s = sunday(y, 4, 0); e = sunday(y, 10, 0); }
  var a = s * 86400 + 36000, b = e * 86400 + 32400;
  return (sec >= a && sec < b) ? -25200 : -28800;
}
function laParts(sec) {
  var loc = sec + laOffsetSec(sec), day = fdiv(loc, 86400), sod = loc - day * 86400, c = civilFromDays(day);
  return { year: c.y, month: c.m, day: c.d, hour: idiv(sod, 3600), minute: idiv(sod % 3600, 60), second: sod % 60 };
}
var EQ = [19, 19, 20, 20, 19, 19, 20, 20, 19, 19, 20, 20, 19, 19, 20, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 20, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 20];
var MEEUS = [[485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112], [156, 73.14, 45036.886], [136, 171.52, 22518.443], [77, 222.54, 65928.934], [74, 296.72, 3034.906], [70, 243.58, 9037.6], [58, 119.81, 33718.148], [52, 297.17, 150.678], [50, 21.02, 2281.226], [45, 247.54, 29929.562], [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328], [17, 288.79, 4562.452], [16, 198.04, 62894.029], [14, 199.76, 31436.921], [12, 95.39, 14577.848], [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074]];
function deltaT(year) {
  var y = year + 0.2, t;
  if (y >= 1986 && y < 2005) { t = y - 2000; return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t * t * t + 0.000651814 * Math.pow(t, 4) + 0.00002373599 * Math.pow(t, 5); }
  if (y >= 2005 && y <= 2150) { t = y - 2000; return 62.92 + 0.32217 * t + 0.005589 * t * t; }
  if (y >= 1900 && y < 1986) { t = y - 1900; return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t * t * t - 0.000197 * Math.pow(t, 4); }
  var u = (y - 1820) / 100; return -20 + 32 * u * u;
}
function eqUtcMs(year) {
  var yy = (year - 2000) / 1000;
  var jde0 = 2451623.80984 + 365242.37404 * yy + 0.05169 * yy * yy - 0.00411 * Math.pow(yy, 3) - 0.00057 * Math.pow(yy, 4);
  var t = (jde0 - 2451545) / 36525, w = (35999.373 * t - 2.47) * Math.PI / 180;
  var dl = 1 + 0.0334 * Math.cos(w) + 0.0007 * Math.cos(2 * w), s = 0;
  for (var i = 0; i < MEEUS.length; i++) { var p = MEEUS[i]; s += p[0] * Math.cos((p[1] + p[2] * t) * Math.PI / 180); }
  var jdUtc = jde0 + 0.00001 * s / dl - deltaT(year) / 86400;
  return (jdUtc - 2440587.5) * 86400000;
}
var eqCache = {};
function springEquinoxDay(year) {
  if (year >= 2020 && year <= 2100) return daysFromCivil(year, 3, EQ[year - 2020]);
  if (eqCache[year] !== undefined) return eqCache[year];
  var p = laParts(Math.floor(eqUtcMs(year) / 1000)), day = daysFromCivil(p.year, p.month, p.day);
  if (p.hour < 6) day -= 1;
  return (eqCache[year] = day);
}
function normalizeDeg(d) { var x = d; while (x >= 360) x -= 360; while (x < 0) x += 360; return Math.abs(x) < 1e-12 ? 0 : x; }
function hourLetter(h) { return letterAt(fmod(fmod(h, 24) - 6 + 24, 24)); }
function dialAngleDeg(h, m, s) { return normalizeDeg(((fmod(h - 6, 24) + m / 60 + s / 3600) / 24) * 360); }
function sixty(units) { return normalizeDeg((units / 60) * 360); }
function code360(n) { if (n < 1 || n > 360) return ""; return letterAt(idiv(n - 1, 15)) + DEGL.charAt((n - 1) % 15); }
function bodyName(l) { return NAMES[letterIndex(l)]; }
function bodyNames(code) { var a = bodyName(code.charAt(0)), b = bodyName(code.charAt(1)); return a + " " + b; }   /* 1.0.28: both letters show, even a repeated one */
function dayPair(code) { return bodyName(code.charAt(0)) + DOT + bodyName(code.charAt(1)); }
function yearLayout(ey) {
  var g = ey - 13000, leftPrev = springEquinoxDay(g), start = leftPrev + 1, lft = springEquinoxDay(g + 1), len = (lft - start) + 1;
  return { leftPrev: leftPrev, start: start, lft: lft, down: start + 90, right: start + 181, up0: start + 272, up1: start + 363, leap: len === 366 ? start + 364 : null };
}
function uncodedKind(day, l) {
  if (day === l.down) return "down"; if (day === l.right) return "right"; if (day === l.up0) return "up"; if (day === l.up1) return "up2";
  if (l.leap !== null && day === l.leap) return "leap"; if (day === l.leftPrev) return "left"; return "none";
}
function ephiYearOfDay(day) { var c = civilFromDays(day), eq = springEquinoxDay(c.y); return day - eq >= 0 ? 13000 + c.y : 13000 + c.y - 1; }
function quarterLabel(mk) { if (mk === ">") return "East quarter day (Tick >)"; if (mk === "S") return "South quarter day (S)"; if (mk === "<") return "West quarter day (Tock <)"; return "North quarter day (N)"; }
function markBody(mk) { if (mk === ">") return "Phaethon"; if (mk === "S") return "Eros"; if (mk === "<") return "Amalthea"; if (mk === "NN") return "Charon"; return "Rhea"; }
var LEAPLABEL = "Leap Day (&) \u2014 L (thumb + pointer)", NN_LABEL = "Perfect Day (NN)";
function dateInfo(day) {
  var year = ephiYearOfDay(day), l = yearLayout(year), c = civilFromDays(day), k = uncodedKind(day, l);
  function sp(mark, label) { return { kind: "special", year: year, code: "", section: "", n: 0, mark: mark, label: label, feb29: false }; }
  if (k === "down") return sp("S", quarterLabel("S"));
  if (k === "right") return sp("<", quarterLabel("<"));
  if (k === "up") return sp("N", quarterLabel("N"));
  if (k === "up2") return sp("NN", NN_LABEL);
  if (k === "left") return sp(">", quarterLabel(">"));
  if (k === "leap") return { kind: "leap", year: year, code: "", section: "", n: 0, mark: LEAP, label: LEAPLABEL, feb29: false };
  var n = day - l.start, us = [l.down, l.right, l.up0, l.up1];
  for (var i = 0; i < 4; i++) if (us[i] < day) n--;
  if (l.leap !== null && l.leap < day) n--;
  var section = letterAt(idiv(n, 15)), code = section + DEGL.charAt(n % 15);
  return { kind: "day", year: year, code: code, section: section, n: n + 1, mark: "", label: code + DEG, feb29: (c.m === 2 && c.d === 29) };
}
function rootGroup(x) { if (x <= 0) return ""; if (x <= 360) return code360(x); var k = idiv(x + 359, 360) - 1; return letterAt(k - 1) + code360(x - 360 * k); }
function commaGroup(x, last) { if (!last && x >= 1 && x <= 24) return letterAt(x - 1); return rootGroup(x); }
function ephiNumber(n0) {
  if (n0 < 1000) return rootGroup(Math.trunc(n0));
  var groups = [], n = n0;
  while (true) { groups.unshift(n % 1000); n = Math.floor(n / 1000); if (n === 0) break; }
  return groups.map(function (g, i) { return commaGroup(g, i === groups.length - 1); }).join(",");
}
function p2(n) { return n < 10 ? "0" + n : "" + n; }
function stripParenTail(s) { var m = /\s*\([^)]*\)\s*$/.exec(s); return m ? s.slice(0, m.index).trim() : s; }
function reading(epochSec) {
  var t = laParts(epochSec), hl = hourLetter(t.hour), hName = bodyName(hl);
  var mCode = t.minute >= 1 ? code360(t.minute) : "", mNames = mCode ? bodyNames(mCode) : "";
  var wallDay = daysFromCivil(t.year, t.month, t.day), info = dateInfo(t.hour < 6 ? wallDay - 1 : wallDay);
  var yearCode = ephiNumber(info.year), kind, code, n, nm, mark, words, letters;
  if (info.kind === "leap") { kind = "leap"; code = ""; n = 0; nm = "Eris"; mark = info.mark; words = "Leap Day"; letters = info.mark; }
  else if (info.feb29) { kind = "leap"; code = info.code; n = info.n; nm = "Eris"; mark = LEAP; words = "February 29"; letters = LEAP; }
  else if (info.kind === "day") { kind = "day"; code = info.code; n = info.n; nm = dayPair(info.code); mark = ""; words = ""; letters = info.code + DEG; }
  else { kind = "special"; code = ""; n = 0; nm = markBody(info.mark); mark = info.mark; words = stripParenTail(info.label); letters = info.mark; if (info.label === NN_LABEL) letters = "NN"; }
  var coded = info.kind === "day", dateDay = coded ? info.section + " " + info.code + DEG : info.label;
  return {
    epochSec: epochSec, la: t.year + "-" + p2(t.month) + "-" + p2(t.day) + "T" + p2(t.hour) + ":" + p2(t.minute) + ":" + p2(t.second), laParts: t,
    hourLetter: hl, hourName: hName, hourAngle: dialAngleDeg(t.hour, t.minute, t.second),
    minuteN: mCode ? t.minute : 0, minuteCode: mCode, minuteNames: mNames,
    timeLetters: mCode ? hl + " : " + mCode : hl, timeCelestials: mCode ? hName + " : " + mNames : hName,
    minuteAngle: sixty(t.minute + t.second / 60), secondAngle: sixty(t.second),
    dayKind: kind, dayCode: code, dayN: n, dayNames: nm, dayMark: mark, dayWords: words,
    feb29: (kind === "leap" && code !== ""), dayLetters: letters, ephiYear: info.year, yearCode: yearCode,
    dateCoded: coded, dateDay: dateDay, section: info.section, dateLabel: dateDay + DOT + yearCode
  };
}
function U(s, ukr) { if (!ukr) return s; var o = ""; for (var i = 0; i < s.length; i++) { var j = LETTERS.indexOf(s.charAt(i)); o += j >= 0 ? UKR.charAt(j) : s.charAt(i); } return o; }
function tvDateLine(r, ukr) { return r.dateCoded ? U(r.dateLabel, ukr) : r.dateDay + DOT + U(r.yearCode, ukr); }
function tvTimeLetters(r, ukr) { return r.minuteCode === "" ? U(r.hourLetter, ukr) : U(r.hourLetter, ukr) + " : " + U(r.minuteCode, ukr); }   /* 1.0.28: no number in brackets */
function tvBookPhrase(letter) {
  var i = letterIndex(letter); if (i < 0) return "";
  return letter + " " + NAMES[i] + " " + FINGERS[i % 6] + " " + [">", "S", "<", "N"][idiv(i, 6)];
}
function tvBodyLine(letter, minuteCode) {
  var s = tvBookPhrase(letter); if (!s) return "";
  if (minuteCode && minuteCode.length === 2) {
    var a = minuteCode.charAt(0), b = minuteCode.charAt(1);
    s += ", then flick " + tvBookPhrase(a) + (a === b ? ", then flick again" : " then flick " + tvBookPhrase(b));
  }
  return s;
}
function describeOffset(m) {
  if (m === 0) return "Using this device's clock";
  var a = Math.abs(m), d = idiv(a, 1440), h = idiv(a % 1440, 60), r = a % 60, parts = [];
  if (d > 0) parts.push(d + " day" + (d > 1 ? "s" : "")); if (h > 0) parts.push(h + " hour" + (h > 1 ? "s" : "")); if (r > 0) parts.push(r + " min");
  return parts.join(" ") + (m > 0 ? " ahead of this device" : " behind this device");
}
var OFFMAX = 60 * 24 * 366 * 2;
function clampOffset(v) { return v > OFFMAX ? OFFMAX : (v < -OFFMAX ? -OFFMAX : v); }
G.EphiCore = { LETTERS: LETTERS, NAMES: NAMES, DOT: DOT, DEG: DEG, letterAt: letterAt, letterIndex: letterIndex, laParts: laParts, reading: reading,
  ephiNumber: ephiNumber, sixtyHandAngleDeg: sixty, U: U, tvDateLine: tvDateLine, tvTimeLetters: tvTimeLetters, tvBodyLine: tvBodyLine, tvBookPhrase: tvBookPhrase,
  describeOffset: describeOffset, clampOffset: clampOffset, floorMod: fmod, p2: p2 };
})(typeof window !== "undefined" ? window : globalThis);
