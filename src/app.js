/* Korean for Lao learners. Data: META (areas, sub-groups, bundle index) is inlined; bundle bodies load per area from data/K?.json. */
(function(){
"use strict";
const META = window.KO_META, AREAS = META.areas, SUBS = META.subs, IDX = META.idx;
const byCode = new Map(IDX.map((r, i) => [r[0], i]));
const $ = id => document.getElementById(id);
const AL = META.alias || {}, SAL = META.subAlias || {}, SAR = META.subArea || {}, subOf = c => SAL[c.slice(0, 4)] || c.slice(0, 4),
  areaOf = c => SAR[subOf(c)] || AL[c.slice(0, 2)] || c.slice(0, 2);   // like KoJey: K8 · K9 live in menu K7 어휘, merged subs, 조사·말끝·높임말 in 문장규칙 (v2.69)
const T = {
  sec: {m: "ວິທີສ້າງປະໂຫຍກ", l: "ຕົວອັກສອນ", x: "ຕາຕະລາງ", w: "ຄຳສັບ", f: "ສຳນວນທີ່ໃຊ້ເລື້ອຍໆ", c: "ການປ່ຽນຮູບຄຳ", e: "ປະໂຫຍກຕົວຢ່າງ", tp: "ຂໍ້ແນະນຳ", pr: "ຄຳຄູ່", dl: "ບົດສົນທະນາ", sm: "ສະຫຼຸບ", rel: "ບົດທີ່ກ່ຽວຂ້ອງ", qz: "ຄຳຖາມທວນຄືນ"},
  level: "ລະດັບ", repBundle: "ຟັງບົດນີ້", repDlg: "ຊ້ຳບົດສົນທະນາ", repWord: "ຊ້ຳຄຳນີ້", repGroup: "ຊ້ຳກຸ່ມນີ້", example: "ຕົວຢ່າງ", repLetters: "ຟັງທຸກຕົວ", repAll: "ຟັງຕໍ່ເນື່ອງ", pause: "ຢຸດຊົ່ວຄາວ", resume: "ສືບຕໍ່", stop: "ຍົກເລີກ", hideLo: "ເຊື່ອງຄຳແປ", done: "ຮຽນຈົບແລ້ວ", markDone: "ໝາຍວ່າຮຽນຈົບແລ້ວ", next: "ບົດຕໍ່ໄປ →", prev: "← ກ່ອນໜ້າ", nextCard: "ຕໍ່ໄປ →",
  hidePr: "ເຊື່ອງຄຳອ່ານ", showKo: "ສະແດງຄຳອະທິບາຍພາສາເກົາຫຼີ", known: "ຈື່ແລ້ວ", flip: "ແຕະເພື່ອເບິ່ງຄວາມໝາຍ", onlyNew: "ສະເພາະຄຳທີ່ຍັງບໍ່ຈື່",
  showAns: "ເບິ່ງຄຳຕອບ", hideAns: "ເຊື່ອງຄຳຕອບ", again: "ເຮັດອີກຄັ້ງ", score: "ຄະແນນ", noCards: "ບົດນີ້ບໍ່ມີບັດຄຳ.", allKnown: "ຈື່ໝົດທຸກຄຳແລ້ວ!", noQuiz: "ບົດນີ້ມີຄຳສັບບໍ່ພໍສຳລັບແບບທົດສອບ.",
  pick: "ເລືອກຄວາມໝາຍທີ່ຖືກຕ້ອງ", pickKo: "ເລືອກຄຳພາສາເກົາຫຼີທີ່ຖືກຕ້ອງ", pickHeard: "ຟັງແລ້ວເລືອກຄຳທີ່ໄດ້ຍິນ", pickBlank: "ເລືອກຄຳທີ່ເຂົ້າໃນຊ່ອງຫວ່າງ", listenBtn: "ຟັງສຽງ", loading: "ກຳລັງໂຫຼດ…", loadFail: "ໂຫຼດບົດຮຽນບໍ່ໄດ້. ກະລຸນາເປີດໜ້ານີ້ຄືນໃໝ່.",
  noHit: "ບໍ່ພົບຜົນການຄົ້ນຫາ.", searching: "ກຳລັງຄົ້ນຫາ…", lessons: "ບົດ", words: "ຄຳສັບ", sents: "ປະໂຫຍກ", wordsShort: "ຄຳ",
  noVoice: "ອຸປະກອນນີ້ບໍ່ມີສຽງພາສາເກົາຫຼີ. ກະລຸນາຕິດຕັ້ງສຽງພາສາເກົາຫຼີໃນການຕັ້ງຄ່າ ຫຼື ໃຊ້ Chrome / Edge."
};
/* line icons (speaker, repeat) instead of emoji, so they take the theme colour */
const ICO = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5.5" y="4.5" width="4.5" height="15" rx="1"/><rect x="14" y="4.5" width="4.5" height="15" rx="1"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5.5" y="5.5" width="13" height="13" rx="1.5"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  rep: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>'
};
function ico(name){ const s = document.createElement("span"); s.className = "ico"; s.setAttribute("aria-hidden", "true"); s.innerHTML = ICO[name]; return s; }
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if (attrs) for (const k in attrs){
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat(3)){ if (kid == null || kid === false) continue; el.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
  return el;
}

/* ---------- saved state (this device only) ---------- */
const LS = "kolearn-v1";
let S = {code: IDX[0][0], mode: "learn", rate: "1", rep: "2", hidePr: false, hideLo: false, showKo: true, onlyNew: false, known: {}, done: {}};
try { const v = JSON.parse(localStorage.getItem(LS) || "null"); if (v && typeof v === "object") S = Object.assign(S, v); } catch (e) {}
S.showKo = true;   // Korean notes always shown; the checkbox was removed (RYU 2026-11-14)   // RYU 2026-11-14: Korean notes shown by default
if (!S.playDef){ S.rate = "1"; S.rep = "2"; S.playDef = 1; }   // RYU 2026-11-14: start at speed 1.0, 2 times
if (!byCode.has(S.code)) S.code = IDX[0][0];
S.hidePr = false; S.hideLo = false; S.onlyNew = false;   // both boxes removed (v1.64, v1.66); the hide-reading box was removed (v1.64), so a saved "hide" must not stick
if (!S.seen && S.done){ S.seen = {}; for (const k in S.done) if (S.done[k] && byCode.has(k)) S.seen[k] = "old"; }   // 내 진도 starts from lessons already marked done (v2.67)
function save(){ try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }

/* ---------- data ---------- */
const cache = new Map(), loading = new Map();
function loadArea(a){
  if (cache.has(a)) return Promise.resolve(cache.get(a));
  if (!loading.has(a)) loading.set(a, fetch("data/" + a + ".json").then(r => { if (!r.ok) throw new Error(a); return r.json(); })
    .then(d => { cache.set(a, d); return d; }).catch(e => { loading.delete(a); throw e; }));
  return loading.get(a);
}
const bundle = code => (cache.get(areaOf(code)) || []).find(b => b.code === code);

/* ---------- speech (RYU's playback rules, same as the Lao app) ----------
   one 🔊: that line repeats until stopped · word: Korean, Lao meaning, Korean, then Korean only for the remaining N-1
   sentence: exactly N times · bundle repeat: this bundle round and round · all repeat: every bundle in app order, then back to the first */
let loLbl = document.getElementById("loLbl");   // taken at start: on a phone the restored last screen (v2.99) has it inside #ctlrep, which the first render empties (v3.01 "null" fix)
const CLIPS = window.AUDIO_INDEX || {}, AP = makeAudioPack({db: "ko-audio"});   // clips come in one pack per lesson (v2.65)
/* playback = core play (src/core/play.js, 2026-11-28); this app keeps the audio pack (AP) and flipCard */
const PL = makePlay({$, h, ico, T, S, IDX, byCode, AP, lg: "lo", ordParts, loadArea, areaOf, drawAll, save, snapLater, flipCard, log: (...a) => ST.log(...a)});
window.PK_PL = PL;   // v3.115.0: for the voice commands (src/vc.js, from JeyCampus)
const {P, markMode, hasClip, speakOne, quiet, gap, mark, showPlayer, skipBy, say, sayItem, playSingle, playBundle, playWord, playDialogue, playSents, playCard, stopPlay, togglePause} = PL;
/* pair box: data-say only for the moment playSingle reads it, so the pairs never join 묶음 재생 */
const pairPlay = ev => { const el = ev.currentTarget; el.dataset.say = el.dataset.ps; playSingle(el); delete el.dataset.say; };
const spk = () => h("button", {class: "spk", type: "button", "aria-label": "ຟັງ", onclick: ev => { const el = ev.currentTarget.closest("[data-say]"); if (el) playSingle(el); }}, ico("spk"));

/* ---------- chrome ---------- */
/* 내 학습 card under the search box (like KoJey v1.4, RYU 2026-11-26, v2.67): days in a row, lessons visited, today, mistakes, the next new lesson.
   Kept on this device only (S.seen = first day each lesson was opened, S.days = days with study, S.td = today's counts). */
const dayStr = MINE.day;   // the card's sums are the shared core mine (2026-11-28)
function track(code){
  const t = dayStr(new Date()), r = IDX[byCode.get(code)]; if (!r || r[3] === "info") return;
  S.seen = S.seen || {}; if (!S.seen[code]) S.seen[code] = t;
  S.days = MINE.addDay(S.days, t);
  S.td = MINE.fresh(S.td, d => ({d: d, l: 0, q: 0}), t); S.td.s = S.td.s || {};
  if (!S.td.s[code]){ S.td.s[code] = 1; S.td.l++; }   // 오늘 공부 = different lessons today (like PhasaLAO, RYU 2026-11-28); s = today's lessons
}
const streak = () => MINE.streak(S.days);
function drawMine(){
  const box = $("mine"); if (!box) return;
  SV.offer($("svbox"), Object.keys(S.seen || {}).length, (S.days || []).length);   // satisfaction survey card after 5 lessons on 2 days (v2.68)
  const L = IDX.filter(r => r[3] !== "info"), seen = S.seen || {}, isSeen = r => seen[r[0]], {n, pct, bar} = MINE.prog(L, isSeen);
  const nx = MINE.next(L, L.findIndex(r => r[0] === S.code), isSeen);
  const td = MINE.fresh(S.td, () => ({l: 0, q: 0})), st = streak();
  box.replaceChildren(...[
    /* SpeakWorld v1.8.0 look (RYU 2026-11-30): Korean label on top, the number below with its words small and grey */
    h("div", {class: "mn mn-st" + (st ? " on" : "")}, h("span", {class: "ml ko"}, "연속 학습"), h("b", null, h("span", {class: "fire", "aria-hidden": "true"}, "🔥"), String(st), h("em", null, "ມື້ຕິດຕໍ່ກັນ"))),
    h("div", {class: "mn mn-pr"}, h("span", {class: "ml ko"}, "내 진도"), h("b", null, pct + "%", h("em", null, n + " / " + L.length + " " + T.lessons)), h("div", {class: "mbar"}, h("i", {style: "width:" + bar + "%"}))),
    h("div", {class: "mn mn-td"}, h("span", {class: "ml ko"}, "오늘 공부"), h("b", null, String(td.l), h("em", null, "ບົດມື້ນີ້" + (td.q ? " · ທົດສອບ " + td.q : "")))),
    nx ? h("button", {class: "mn mn-nx", type: "button", onclick: () => { go(nx[0]); scrollTo({top: 0, behavior: "smooth"}); }}, h("small", {class: "nxt"}, "NEXT"), h("span", {class: "ko"}, nx[1]), h("i", {"aria-hidden": "true"}, "→"), elePic("think", "nxele")) : null,
    null].filter(Boolean));   // v3.27 RYU 2026-11-29: no 오답·별표 복습 (a quiz ends as a quiz; ☆ is only a mark)
}
/* a thin bar under each sub tab: how many of its lessons were opened (v2.67) */
function subProg(rows){ const L = rows.filter(r => r[3] !== "info"); if (!L.length) return null; const n = L.filter(r => (S.seen || {})[r[0]]).length; if (!n) return null;
  return h("i", {class: "sprog" + (n === L.length ? " full" : ""), style: "--p:" + (100 * n / L.length).toFixed(0) + "%", title: n + " / " + L.length}); }
function drawStats(){
  const n = x => Number(x).toLocaleString("en-US");
  $("stats").replaceChildren(h("span", null, h("b", null, n(IDX.filter(r => r[3] !== "info").length)), T.lessons), h("span", null, h("b", null, n(META.nWords)), T.words), h("span", null, h("b", null, n(META.nSents)), T.sents));
}
/* areas: lesson count after the Korean name; subs: "N ບົດ · N ຄຳ" on its own line (RYU 2026-11-15) */
const cnt = rows => { const w = rows.reduce((t, r) => t + (r[5] || 0), 0); return rows.length + " " + T.lessons + (w ? " · " + w + " " + T.wordsShort : ""); };
/* bring the chosen menu button into view INSIDE its own scrolling list only (RYU 2026-11-29): scrollIntoView also moved the
   page, so the redraw 10 s after a lesson opens (stats count) pulled the page from the bottom up and hid the lesson list under the menu */
function showIn(el){
  if (!el) return;
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement){
    const cs = getComputedStyle(p), sx = /auto|scroll/.test(cs.overflowX) && p.scrollWidth > p.clientWidth, sy = /auto|scroll/.test(cs.overflowY) && p.scrollHeight > p.clientHeight;
    if (!sx && !sy) continue;
    const r = el.getBoundingClientRect(), q = p.getBoundingClientRect();
    if (sx){ if (r.left < q.left) p.scrollLeft += r.left - q.left; else if (r.right > q.right) p.scrollLeft += r.right - q.right; }
    if (sy){ if (r.top < q.top) p.scrollTop += r.top - q.top; else if (r.bottom > q.bottom) p.scrollTop += r.bottom - q.bottom; }
    return;
  }
}
function drawGroups(){
  const cur = areaOf(S.code);
  $("app").setAttribute("data-g", cur);
  $("groups").replaceChildren(...AREAS.map(a => {
    const rows = IDX.filter(r => areaOf(r[0]) === a[0]);
    return h("button", {class: "group" + ((META.seps || []).includes(a[0]) ? " msep" : ""), type: "button", "data-g": a[0], "aria-pressed": a[0] === cur ? "true" : "false", onclick: () => go(lastIn(S.lastA, a[0], rows))},
      h("span", {class: "gn ko"}, a[1].replace(/\s+/g, "")));   // menus in Korean, no spaces, like lao-app (RYU 2026-11-19, v2.13)
  }));
  showIn($("groups").querySelector('[aria-pressed="true"]'));
}
function drawSubs(){
  const a = areaOf(S.code), cur = subOf(S.code);
  const ids = [...new Set(IDX.filter(r => areaOf(r[0]) === a).map(r => subOf(r[0])))], PT = META.parts || {};
  $("subs").replaceChildren(...ids.flatMap((s, k) => {
    const pt = a === "K7" && PT[s.slice(0, 2)] && (k === 0 || ids[k - 1].slice(0, 2) !== s.slice(0, 2)) ? h("span", {class: "subpart ko", title: PT[s.slice(0, 2)][1]}, PT[s.slice(0, 2)][0]) : null;   // 어휘: 짝말 · 비슷한 말 · 단어 가족 labels (v2.69)
    const rows = IDX.filter(r => subOf(r[0]) === s), n = SUBS[s] || [s, s];
    return [pt, h("button", {class: "sub", type: "button", role: "tab", "aria-selected": s === cur ? "true" : "false", onclick: () => go(lastIn(S.lastS, s, rows))},
      h("span", {class: "code"}, String(ids.indexOf(s) + 1).padStart(2, "0")), h("span", {class: "name ko"}, n[0].replace(/\s+/g, "")), subProg(rows))].filter(Boolean);
  }));
  /* line under the sub tabs, like lao-app: [1-01] name · N묶음 N단어 N문장 */
  const sr = IDX.filter(r => subOf(r[0]) === cur), ai = AREAS.findIndex(x => x[0] === a) + 1, sn = SUBS[cur] || [cur];
  /* SpeakWorld v1.8.0 (RYU 2026-11-30): title + count chips */
  const sic = (n, w) => h("span", {class: "si-c ko"}, h("b", null, n.toLocaleString("en-US")), w);
  $("sinfo").replaceChildren(h("span", {class: "si-t ko"}, sn[0]), sic(sr.length, "묶음"), ...(sr[0] && sr[0][3] === "info" ? [] : [sic(sr.reduce((t, r) => t + (r[5] || 0), 0), "단어"), sic(sr.reduce((t, r) => t + (r[6] || 0), 0), "문장")]));
  showIn($("subs").querySelector('[aria-selected="true"]'));
}
/* lesson order number in app order: ["7-01-", "02"] for [7-01-02] */
const ordTag = code => { const [o, l] = ordParts(code); return ["[", h("span", {class: "ord-ab"}, o), l + "]"]; };
/* v3.115.0 (= JeyCampus v1.136.0): 이전/다음 number = pill with a gradient border, 관련 묶음 number = outline pill; no [ ] */
const ordPill = code => { const [o, l] = ordParts(code); return h("span", {class: "nbc"}, h("span", {class: "ord-ab"}, o), l); };   // phones show only [01] (RYU 2026-11-19, v2.04)
function ordParts(code){
  const a = areaOf(code), sb = subOf(code), subsA = [...new Set(IDX.filter(r => areaOf(r[0]) === a).map(r => subOf(r[0])))];
  const rows = IDX.filter(r => subOf(r[0]) === sb), pad = n => String(n).padStart(2, "0");
  return [(AREAS.findIndex(x => x[0] === a) + 1) + "-" + pad(subsA.indexOf(sb) + 1) + "-", pad(rows.findIndex(r => r[0] === code) + 1)];
}
function drawControls(){
  const s = subOf(S.code), rows = IDX.filter(r => subOf(r[0]) === s);
  /* lesson picker: own list instead of the phone's native one, so each lesson stays on one line inside the box (RYU 2026-11-14) */
  const lab = (r, btn) => [h("span", {class: "ddk"}, r[1])   /* no check mark in the list either (RYU 2026-11-19, v2.06) */, r[4] ? h("span", {class: "ddo"}, r[4]) : ""];
  const curRow = rows.find(r => r[0] === S.code) || rows[0];
  /* order number [area-sub-lesson] in app order in front of the chosen lesson (RYU 2026-11-16, v1.70) */
  const [ord, last] = ordParts(curRow[0]);
  /* PC and tablet: [7-01-01]; phone: only the lesson number [01], so the name is not cut (RYU 2026-11-16, v1.72) */
  /* lesson head (SpeakWorld v1.7.0, RYU 2026-11-30): number as a small pill, title in ink, Lao title in the accent colour, "ບົດອື່ນ ▼" pill */
  /* three-line icon in front of "ບົດອື່ນ" on every page (lessons, country, help, TOPIK), same as SpeakWorld v1.46.0 / JeyCampus v1.75.2 (RYU 2026-12-03) */
  const bpIco = () => { const e = h("span", {class: "bp-ic", "aria-hidden": "true"}); e.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>'; return e; };
  $("bselBtn").replaceChildren(h("span", {class: "ddn ko"}, h("span", {class: "ddn-ab"}, ord), last), h("span", {class: "bh-tt"}, ...lab(curRow, true)), h("span", {class: "bh-pick"}, bpIco(), h("span", {class: "bp-l"}, "ບົດອື່ນ"), h("i", {"aria-hidden": "true"}, "▾")));   // check mark dropped (RYU 2026-11-16, v1.71)   // check in front of the chosen lesson on the main screen, not in the list (RYU 2026-11-15)
  /* list rows (SpeakWorld v1.11.5, RYU 2026-11-30): number pill, title, translated title in grey; on wider screens it opens under 「Other lessons」 on the right (CSS core/design.css) */
  $("bselList").replaceChildren(...rows.map(r => h("button", {type: "button", class: "ddi", role: "option", "aria-selected": r[0] === S.code ? "true" : "false", onclick: () => { ddClose(); go(r[0]); }}, h("span", {class: "ddn ko"}, ordParts(r[0])[1]), h("span", {class: "dtt"}, ...lab(r)))));   // [01] in front of each lesson in the list (RYU 2026-11-19, v2.06)
  document.querySelectorAll(".seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === S.mode ? "true" : "false"));
  $("repSel").value = S.rep; $("rateSel").value = S.rate;
}
/* Lao text with Korean runs (Hangul and jamo) wrapped in the Korean font */
const koMix = t => String(t).split(/([\u3131-\u318E\uAC00-\uD7A3]+(?:[\s~\-]+[\u3131-\u318E\uAC00-\uD7A3]+)*)/).map((x, j) => j % 2 ? h("span", {class: "ko"}, x) : x);
/* lesson head tips (SpeakWorld v1.7.0, RYU 2026-11-30): a tip that ends in Korean words with their meaning — "…: 한국 사람 (ຄົນເກົາຫຼີ), 한국어 (ພາສາເກົາຫຼີ)." —
   shows the label, then each word as a chip (Korean bold, meaning grey). Labels with → (before → after pairs) and other tips stay as text. */
const TIPW = /([가-힣][가-힣 ~?!.\-]*?)\s?\(([^()]{1,30})\)/g;
function tipP(t){
  const m = /^(.+?)\s*(→|:)?\s*((?:[가-힣][가-힣 ~?!.\-]*?\s?\([^()]{1,30}\)[\s,.;]*){1,6})$/.exec(t);
  if (!m || /→/.test(m[1]) || (!m[2] && /[가-힣]\s?\(/.test(m[1]))) return h("p", {class: "bl"}, koMix(t));
  return h("p", {class: "bl ex"}, h("span", {class: "bk"}, koMix(m[1].replace(/[:\s]+$/, ""))), h("span", {class: "bch"}, [...m[3].matchAll(TIPW)].map(x => h("span", {class: "ni"}, h("span", {class: "ko"}, x[1].trim()), x[2]))));
}
/* tips in 2 balanced columns (RYU 2026-12-01, SpeakWorld v1.20.0): the two with the most similar length on the top row, then the next most
   similar pair; with an odd count the one left over goes last and takes both columns (core design.css §21, PC only) */
function balTips(bx){
  const L = [...bx.children].map(el => ({el, n: el.textContent.replace(/\s+/g, " ").trim().length + 6 * el.querySelectorAll(".ni").length})), rows = [];
  while (L.length > 1){ let a = 0, b = 1, d = 1e9;
    for (let x = 0; x < L.length; x++) for (let y = x + 1; y < L.length; y++){ const k = Math.abs(L[x].n - L[y].n); if (k < d){ d = k; a = x; b = y; } }
    rows.push([L[a], L[b]]); L.splice(b, 1); L.splice(a, 1); }
  rows.forEach(r => r.forEach(o => bx.appendChild(o.el)));
  if (L.length){ L[0].el.classList.add("sp2"); bx.appendChild(L[0].el); }
  bx.classList.add("bal"); return bx;
}
let TIPOPEN = false;   // phone tips folded until opened (v2.72)
function drawBand(b){
  const r = IDX[byCode.get(S.code)];
  const txt = [
      b && b.i ? h("p", {class: "intro"}, b.i[1] || "", b.i[1] ? " " : "", h("span", {class: "sub-ko ko"}, b.i[0])) : null,   // Lao then Korean in one run, always shown; level/type tags not shown (RYU 2026-11-14)
      /* tips under the intro, Lao text with Korean words mixed in, one bullet each, like lao-app (RYU 2026-11-16) */
      /* phone: tips fold behind a button under the picture so the first sentence shows sooner (like KoJey v1.19.19/21, RYU 2026-11-26, v2.72) */
      b && b.tp && b.tp.length ? h("button", {class: "tiptog", type: "button", "aria-expanded": String(TIPOPEN), onclick: ev => { TIPOPEN = !TIPOPEN; $("band").classList.toggle("tipopen", TIPOPEN); ev.currentTarget.setAttribute("aria-expanded", String(TIPOPEN)); }},
        "ເຄັດລັບ ", h("span", {class: "ko"}, "팁 " + b.tp.length), h("i", {"aria-hidden": "true"}, "▾")) : null,
      b && b.tp && b.tp.length ? balTips(h("div", {class: "tipbox"}, b.tp.map(t => tipP(t[1] || t[0])))) : null].filter(Boolean);
  $("band").classList.toggle("tipopen", TIPOPEN);
  /* one picture per sub-group left of the intro (RYU 2026-11-24, v2.55) */
  const sp = (window.KO_SUBPIC || {})[S.code.split("-").slice(0, 2).join("-")];
  let pic = null; if (sp && txt.length){ pic = h("div", {class: "bandpic", "aria-hidden": "true"}); pic.innerHTML = sp; }
  $("band").replaceChildren(
    /* lesson title removed; the lesson picker sits in its place (RYU 2026-11-15, v1.19) */
    h("div", {class: "bandin"}, $("bsel"), ...(pic ? [h("div", {class: "bandrow"}, pic, h("div", {class: "bandtxt"}, ...txt))] : txt)));
  lhPost(b);   // core lhead v1.0 (RYU 2026-12-03): head + settings = one card
}

/* ---------- lesson view ---------- */
/* v3.115.0 (= JeyCampus v1.58.0/v1.143.0): section titles = Lao first, the Korean name small beside it (.kosm, also the card-head watermark) */
const KOSEC0 = {m: "만드는 법", l: "글자", x: "표", w: "단어", f: "유용한 표현", c: "활용", e: "예문", tp: "팁", pr: "짝말", dl: "대화", sm: "정리", rel: "관련 묶음", qz: "확인 문제"};
const KOSEC = Object.fromEntries(Object.keys(KOSEC0).map(k => [T.sec[k], KOSEC0[k]]));
const kosm = t => KOSEC[t] ? h("span", {class: "ko kosm"}, KOSEC[t]) : null;
const sec = (key, ...kids) => kids.flat().filter(Boolean).length ? h("section", {class: "sec"}, h("h3", null, T.sec[key], kosm(T.sec[key]),
  key === "l" ? h("button", {class: "wrep hrep", type: "button", onclick: ev => playWord(ev.currentTarget.closest(".sec").querySelector(".letters"))}, ico("rep"), T.repLetters)
  : key === "c" || key === "e" ? h("button", {class: "wrep hrep", type: "button", onclick: ev => playWord(ev.currentTarget.closest(".sec").querySelector(".rows,.exs"))}, ico("rep"), T.repGroup)
  : key === "dl" ? h("button", {class: "wrep hrep", type: "button", onclick: ev => playDialogue(ev.currentTarget.closest(".sec").querySelector(".dlg"))}, ico("rep"), T.repDlg)
  /* words and expressions: repeat the whole section, word by word, same place and look as the dialogue repeat (RYU 2026-11-14) */
  : null), kids) : null;   // 단어 / 자주 쓰는 표현 group repeat button removed, title and line stay (RYU 2026-11-22, v2.33)
/* 문장규칙 card (core design §26): head = lesson pattern (title) + the rule, lines below as in the word cards */
const ruleHead = b => (b.m || []).length ? h("div", {class: "line head wh rulehd"}, h("div", {class: "whb"}, h("div", {class: "k ko"}, b.t),
  b.m.map(m => [h("div", {class: "ehs"}, h("span", {class: "m"}, m[1] || m[0])), S.showKo && m[1] ? h("div", {class: "rko ko"}, m[0]) : null]))) : null;
const ruleCard = (b, head, lines) => h("div", {class: "word wc rcard" + (head ? "" : " nohd")}, head, h("div", {class: "exs"}, lines));
const secT = (key, title, ...kids) => { const s = sec(key, ...kids); if (s){ const h3 = s.querySelector("h3"); h3.firstChild.textContent = title; const k = h3.querySelector(".kosm"), n = kosm(title); if (k) k.replaceWith(n || ""); } return s; };
const note = pair => [h("p", {class: "note-lo"}, pair[1] || pair[0]), S.showKo && pair[1] ? h("p", {class: "note-ko ko"}, pair[0]) : null];
/* ※ key words of a sentence: [[word, Lao-script reading, Lao meaning], …] */
const gloss = g => g && g.length ? h("div", {class: "gl"}, "※ ", g.flatMap((x, j) => [j ? " · " : null, h("span", {class: "ko"}, x[0]), " ", h("span", {class: "p"}, x[1]), " (", h("span", {class: "gm"}, x[2]), ")"])) : null;
/* base form of a conjugation row ("저 ຂ້ອຍ"), shown at the bottom like the ※ notes */
const fromNote = f => { if (!f) return null; const m = f.match(/^([가-힣\s?!.~\-\/]*[가-힣?!.~])\s*(.*)$/);
  return h("div", {class: "gl"}, "※ ", h("span", {class: "ko"}, m ? m[1] : f), m && m[2] ? [" (", h("span", {class: "gm"}, m[2]), ")"] : null); };
const line = (ko, pr, lo, cls, from, g) => h("div", {class: "line " + (cls || ""), "data-say": ko, "data-lo": lo, "data-head": cls === "head" ? "1" : null}, spk(),
  h("div", null, h("div", {class: "k ko"}, ko), pr ? h("div", {class: "p"}, pr) : null, h("div", {class: "m"}, lo), gloss(g), fromNote(from)));
/* card lines (SpeakWorld v1.6.0–v1.10.0 look, RYU 2026-11-30, same as JeyCampus v1.40.0): speaker first, the sentence in its own box (.lm, always boxed: RYU),
   a small label pill (role / ຕົວຢ່າງ n), key words (※) as chips beside the box on wide screens, under it on phones */
const glChips = g => g && g.length ? h("div", {class: "gl chips"}, g.map(x => h("span", {class: "ni"}, h("span", {class: "ko"}, x[0]), x[1] ? h("b", null, x[1]) : null, h("span", {class: "gm"}, x[2])))) : null;
const cline = (ko, pr, lo, cls, role, g, from, attrs) => h("div", Object.assign({class: "line cl " + (cls || "") + (g && g.length ? " hn" : ""), "data-say": ko, "data-lo": lo}, attrs || {}), spk(),
  h("div", {class: "lm"}, role ? h("span", {class: "role"}, role) : null, h("div", {class: "k ko"}, ko), pr ? h("div", {class: "p"}, pr) : null, h("div", {class: "m"}, lo), fromNote(from)), glChips(g));
/* v1.6.1: the head's note chip drops the parts the meaning already says */
const hNorm = x => String(x || "").toLowerCase().replace(/[\s·,;/()~.…!?]+/g, ""), hintLeft = (t, m) => { const n = hNorm(m); return String(t || "").split(" · ").filter(p => { const a = hNorm(p); return a && !n.includes(a); }).join(" · "); };
/* previous / next lesson buttons at the bottom (RYU 2026-11-19, v2.02); pale tiles with a round arrow on the outer side (SpeakWorld v1.14.0, RYU 2026-11-30) */
function pnRow(code){
  const i = byCode.get(code), next = IDX[i + 1], prev = i > 0 ? IDX[i - 1] : null;
  return h("div", {class: "pnrow"},
    prev ? h("button", {class: "pn pv", type: "button", onclick: () => goKeep(prev[0])}, h("span", {class: "nba", "aria-hidden": "true"}, "←"), h("b", null, "ບົດກ່ອນ ", h("span", {class: "ko"}, "이전 묶음")), h("small", {class: "ko"}, ordPill(prev[0]), h("span", {class: "nbt"}, prev[1]))) : h("span"),
    next ? h("button", {class: "pn nx", type: "button", onclick: () => goKeep(next[0])}, h("span", {class: "nba", "aria-hidden": "true"}, "→"), h("b", null, "ບົດຕໍ່ໄປ ", h("span", {class: "ko"}, "다음 묶음")), h("small", {class: "ko"}, ordPill(next[0]), h("span", {class: "nbt"}, next[1]))) : h("span"));
}
/* 듣기연습: the text is blurred until the learner has listened and taps 본문 보기 (RYU 2026-11-24) */
const veilLbl = on => on ? ["ເບິ່ງບົດ ", h("span", {class: "ko"}, "본문 보기")] : ["ປິດບົດ ", h("span", {class: "ko"}, "본문 가리기")];
const veilBar = () => h("div", {class: "veilbar"}, h("button", {class: "btn veilbtn", type: "button", onclick: ev => { const r = ev.currentTarget.closest(".sec").querySelector(".dlg"); ev.currentTarget.replaceChildren(...veilLbl(r.classList.toggle("veil"))); }}, ...veilLbl(true)), h("span", {class: "veilhint"}, "ຟັງກ່ອນ ແລ້ວຈຶ່ງເບິ່ງບົດ.", " ", h("span", {class: "ko"}, "먼저 듣고 나서 본문을 보세요.")));
/* 확인 문제 통일 (RYU 2026-11-30, same as SpeakWorld v1.2.5): a quoted word ("…" '…' ‘…’) shows bold in the app colour with ‘ ’ marks; the stored text is not changed */
const qfmt = t => { const out = []; let i = 0; String(t).replace(/(^|[\s(])(?:‘([^’]+)’|“([^”]+)”|"([^"]+)"|'([^']+)')(?=[가-힣\s?.,)]|$)/g, (m, p, a, b, c, d, off) => { out.push(t.slice(i, off) + p + "‘", h("b", {class: "qk"}, a || b || c || d), "’"); i = off + m.length; return m; }); out.push(t.slice(i)); return out.filter(x => x !== ""); };
function renderLearn(b){
  const i = byCode.get(b.code), next = IDX[i + 1], prev = i > 0 ? IDX[i - 1] : null, isDone = !!S.done[b.code];
  const dl = b.dl || [], lis = b.type === "듣기";
  const dlSec = sec("dl", dl.length ? [
      lis ? veilBar() : null,
      lis ? h("div", {class: "rows dlg lis veil"}, dl.map((d, n) => h("div", {class: "line", "data-say": d[1], "data-lo": d[2], "data-m": (b.mv || []).includes(d[0]) ? "1" : null}, h("div", {class: "exn", "aria-label": String(n + 1)}, String(n + 1)), spk(), h("div", null, h("div", {class: "k ko"}, d[0] ? h("span", {class: "who"}, d[0] + ": ") : null, d[1]), d[4] ? h("div", {class: "p"}, d[4]) : null, h("div", {class: "m"}, d[2]), gloss(d[3])))))
      /* dialogue = card lines with the speaker as a pill, the second speaker filled (SpeakWorld v1.9.0, RYU 2026-11-30) */
      : h("div", {class: "rows dlg dc"}, dl.map(d => cline(d[1], d[4], d[2], d[0] && d[0] !== (dl.find(x => x[0]) || [])[0] ? "s" : "g", d[0] || null, d[3], null, {"data-m": (b.mv || []).includes(d[0]) ? "1" : null})))] : null);   // d[4]: Lao-script reading, as in the example sentences (RYU 2026-11-14)
  return [
    lis ? dlSec : null,   // 듣기연습: the text comes first (v2.45)
    b.yt ? h("p", {class: "ytrow"}, h("a", {class: "btn ytbtn", href: b.yt, target: "_blank", rel: "noopener"}, "▶ ເບິ່ງ MV ໃນ YouTube ", h("span", {class: "ko"}, "뮤직비디오 보기"))) : null,   // K-POP: find the official MV (no lyrics in the app) (v2.46)
    /* 문장규칙 (RYU 2026-12-01, core design §26): the rule is the head of a word-card-shaped card holding the word forms;
       the example sentences sit in the same card shape. A lesson with neither keeps the old tip box. */
    (b.c || []).length || (b.e || []).length ? null : sec("m", (b.m || []).map(m => h("div", {class: "tip"}, note(m)))),
    /* letters (ຕົວອັກສອນ) section dropped from the sentence tab: the letters are studied in the word tab (RYU 2026-11-16, v1.75) */
    b.x && b.x.length > 1 ? sec("x", h("div", {class: "tablewrap"}, h("table", null,
      h("thead", null, h("tr", null, b.x[0].map(c => h("th", {class: "ko"}, c)))),
      h("tbody", null, b.x.slice(1).map(r => h("tr", null, r.map(c => h("td", null, c)))))))) : null,
    /* expression lessons show their expressions first, so 1-01-01 opens with 안녕하세요? (RYU 2026-11-18, v1.85) */
    ...(b.type === "표현" ? [sec("f", (b.f || []).map(wordBox)), sec("w", (b.w || []).map(wordBox))] : [sec("w", (b.w || []).map(wordBox)), sec("f", (b.f || []).map(wordBox))]),
    (b.c || []).length ? secT("c", (b.m || []).length ? T.sec.m : T.sec.c, ruleCard(b, ruleHead(b), b.c.map(c => cline(c[1], c[2], c[3], "ex", null, c[4], c[4] ? null : c[0])))) : null,
    (b.e || []).length ? secT("e", (b.m || []).length && !(b.c || []).length ? T.sec.m : T.sec.e, ruleCard(b, (b.c || []).length ? null : ruleHead(b), b.e.map(e => cline(e[0], e[1], e[2], "ex", null, e[3])))) : null,
    /* pairs (SpeakWorld 짝 문장 비교 look, RYU 2026-11-30): each side a box, Korean bold, its meaning grey under it; a tap plays that side on its own (RYU 2026-11-30); kept out of 묶음 재생 (no data-say), so lesson playback is unchanged */
    sec("pr", (b.pr || []).length ? h("div", {class: "pairs pc"}, b.pr.map(p => h("div", {class: "pair"}, p.flatMap((x, j) => { const m = /^(.*[가-힣)]\S*)\s+([^가-힣]+)$/.exec(x), ko = m ? m[1] : x, c = h("div", {class: "pv", "data-ps": ko, onclick: pairPlay}, h("button", {class: "spk", type: "button", "aria-label": "Listen"}, ico("spk")), h("div", {class: "pt"}, h("div", {class: "k ko"}, ko), m ? h("div", {class: "m"}, m[2].trim()) : null)); return j ? [h("i", {class: "vs", "aria-hidden": "true"}, "↔"), c] : [c]; })))) : null),
    lis ? null : dlSec,
    sec("sm", b.sm && b.sm.length ? h("div", {class: "tip"}, note(b.sm)) : null),
    sec("qz", (b.qz || []).map((q, n) => { const a = h("div", {class: "a", hidden: true}, q[1]);
      return h("div", {class: "qa", onclick: ev => { if (!ev.target.closest("button")) { const bt = ev.currentTarget.querySelector(".qr .btn"); if (bt) bt.click(); } }}, h("div", {class: "qq"}, h("div", {class: "exn", "aria-label": String(n + 1)}, String(n + 1)), h("div", {class: "ko"}, ...qfmt(q[0]))), h("div", {class: "qr"}, a, h("button", {class: "btn", type: "button", onclick: ev => { a.hidden = !a.hidden; ev.currentTarget.textContent = a.hidden ? T.showAns : T.hideAns; }}, T.showAns))); })),   // tap again hides the answer (v1.80)
    /* related lessons, like lao-app (RYU 2026-11-18, v1.80): lessons that use this lesson's words; tap to go there */
    /* related lessons box and prev / next buttons, in the shape RYU showed (2026-11-19, v2.02) */
    (() => { const rel = (META.rel && META.rel[b.code] || []).filter(k => byCode.has(k)); if (!rel.length) return null;
      return h("div", {class: "relbox"}, h("div", {class: "relhd"}, T.sec.rel, h("span", {class: "ko kosm"}, "관련 묶음")),
        h("div", {class: "rellist"}, rel.map(k => { const r = IDX[byCode.get(k)];
          return h("button", {class: "relrow", type: "button", onclick: () => go(k)}, h("span", {class: "rc ko"}, ...ordPill(k).childNodes), h("span", {class: "ko"}, r[1]), r[4] ? h("span", {class: "ddo"}, r[4]) : null); }))); })(),   // rows in one card (rellist, RYU 2026-12-07)
    pnRow(b.code)
  ];
}

/* a headword (word or expression) with its example sentences */
/* the headword inside an example sentence, underlined: the word itself, or the stem of a -다 word (가다 → 가),
   or for longer stems one syllable less (출근하다 → 출근 in 출근해요). Returns null when it is not found. */
function hlWord(sent, head){
  const base = head.replace(/\(.*?\)/g, "").replace(/[~\-]/g, "").trim(); if (!base) return null;
  const stem = base.replace(/다$/, ""), tries = [base, stem];
  if (stem.length >= 2) tries.push(stem.slice(0, -1));
  for (const t of tries){ if (!t) continue; const at = sent.indexOf(t);
    if (at >= 0) return [sent.slice(0, at), h("span", {class: "hw"}, t), sent.slice(at + t.length)]; }
  return null;
}
/* word card (SpeakWorld v1.6.0, RYU 2026-11-30): big headword, reading + meaning + note chip below, accent bar down the whole card;
   example lines = card lines (speaker, boxed sentence, ຕົວຢ່າງ n pill on phones, key-word chips) */
/* RYU 2026-12-03 (= SpeakWorld v1.42.0, "형태소 분리가 가능한 것들은 | 표시 다음에 형태소(뜻) + ..."): a hint part "사진(…) + 을 + 찍다(…)"
   shows each piece as bold Korean + grey meaning, joined by "+" (data w[4] after " · ") */
const hintNodes = t => String(t).split(" · ").flatMap((p, i) => { const seg = / \+ /.test(p) && /\(/.test(p)
    ? p.split(" + ").flatMap((x, j) => { const m = x.match(/^\s*(.+?)\s*\(([^)]*)\)\s*$/);
        return [j ? h("span", {class: "pl"}, "+") : null, m ? h("span", {class: "hp"}, h("b", {}, m[1]), " " + m[2]) : h("span", {class: "hp"}, h("b", {}, x.trim()))]; }).filter(Boolean)
    : [p]; return i ? [h("span", {class: "hd"}, " · "), ...seg] : seg; });
function wordBox(w){ const ex = w[3] || [], hn = hintLeft(w[4], w[2]);
  const head = h("div", {class: "line head wh", "data-say": w[0], "data-lo": w[2], "data-head": "1", "data-w": String(w[0]).replace(/\(.*?\)|[①-⑩]/g, "").trim()}, spk(),
    h("div", {class: "whb"}, h("div", {class: "k ko"}, w[0]), h("div", {class: "ehs"}, w[1] ? h("span", {class: "p"}, w[1]) : null, h("span", {class: "m"}, w[2]), hn ? h("span", {class: "hint ko"}, ...hintNodes(hn)) : null)));
  head.append(h("button", {class: "wrep", type: "button", title: T.repWord, "aria-label": T.repWord, onclick: ev => { ev.stopPropagation(); playWord(ev.currentTarget.closest(".word")); }}, ico("rep"), h("span", {class: "wl"}, T.repWord)));   // label in .wl: phones show the icon only (core design §55 e, = SpeakWorld v1.69.0 12-A)
  const cards = ex.map((e, n) => { const c = cline(e[0], e[1], e[2], "ex", T.example + " " + (n + 1), e[3]), k = c.querySelector(".lm .k");
    const parts = hlWord(e[0], w[0]); if (parts) k.replaceChildren(...parts);
    return c; });
  return h("div", {class: "word wc" + (ex.length ? "" : " solo")}, head, ex.length ? h("div", {class: "exs"}, cards) : null); }

/* ---------- cards ---------- */
function items(b){
  const out = [];
  (b.l || []).forEach((l, j) => out.push({id: b.code + "~l" + j, ko: l[0], pr: "", lo: l[1], say: l[2] || l[0]}));
  (b.w || []).forEach((w, j) => out.push({id: b.code + "~w" + j, ko: w[0], pr: w[1], lo: w[2]}));
  (b.f || []).forEach((w, j) => out.push({id: b.code + "~f" + j, ko: w[0], pr: w[1], lo: w[2]}));
  (b.c || []).forEach((c, j) => out.push({id: b.code + "~c" + j, ko: c[1], pr: c[2], lo: c[3]}));
  (b.e || []).forEach((e, j) => out.push({id: b.code + "~e" + j, ko: e[0], pr: e[1], lo: e[2]}));
  return out.filter(x => x.ko && x.lo);
}
/* word study like lao-app (RYU 2026-11-16, v1.69): every card of the lesson at once; Korean side = word and reading,
   Lao side = meaning and one example. Tap a card to repeat it (tap again to stop); the bar buttons go card by card. */
function flipCard(c, back){ if (c) c.classList.toggle("back", !!back); }
function cardItems(b){
  const ws = (b.l || []).map(l => ({ko: l[0], pr: "", hn: l[2] && l[2] !== l[0] ? l[2] : "", lo: l[1], say: l[2] || l[0]}))   // letters: sample syllables on the front, Lao letter on the back
    .concat((b.type === "표현" ? (b.f || []).concat(b.w || []) : (b.w || []).concat(b.f || [])).map(w => ({ko: w[0], pr: w[1], lo: w[2], ex: (w[3] || [])[0], hn: w[4] || ""})));
  return (ws.length ? ws : items(b)).filter(x => x.ko && x.lo);
}
/* card note = SpeakWorld v1.70.0 (RYU 2026-12-04): "meaning · 할(do) + 수(way)" → the meaning line, then the word parts as a dotted list under a hairline (.hcs) */
function hnParts(t){ const ps = String(t || "").split(" · ").filter(Boolean), m = ps.shift() || "", nt = [], ch = [];
  ps.forEach(p => / \+ /.test(p) ? p.split(" + ").forEach(x => { const r = /^(.+?)\(([^()]*)\)$/.exec(x.trim());
    ch.push(h("div", {class: "hc"}, h("span", {class: "ko"}, r ? r[1] : x.trim()), r ? h("span", {class: "hcm"}, r[2]) : null)); }) : nt.push(p));
  return [h("div", {class: "hn ko"}, m), nt.length ? h("div", {class: "hn2 ko"}, nt.join(" · ")) : null, ch.length ? h("div", {class: "hcs"}, ch) : null]; }
function renderCards(b){
  const list = cardItems(b);
  if (!list.length) return [h("p", {class: "empty"}, T.noCards), pnRow(b.code)];
  return [h("div", {class: "wcardsw"}, h("div", {class: "wcards"}, list.map(it => h("div", {class: "wcard", role: "button", tabindex: "0", "data-say": it.say || it.ko, "data-lo": it.lo, onclick: ev => playCard(ev.currentTarget)},
    h("span", {class: "spk", "aria-hidden": "true"}, ico("spk")),
    (on => h("button", {class: "star" + (on ? " on" : ""), type: "button", "aria-pressed": on ? "true" : "false", "aria-label": "ເກັບຄຳນີ້ 단어 담기", title: "ເກັບຄຳນີ້ 단어 담기",
      onclick: ev => { ev.stopPropagation(); starToggle(b.code, it, ev.currentTarget); }}, on ? "★" : "☆"))(!!(S.star || {})[nbKey(b.code, it.ko)]),   // ☆ 단어 담기 (v2.99)
    /* front: Korean word, short note; back: Lao-script reading, Lao meaning, Korean example, its Lao meaning (RYU 2026-11-16, v1.70) */
    h("div", {class: "fr"}, h("div", {class: "k ko" + (it.ko.length > 9 ? " xl" : it.ko.length > 6 ? " long" : "")}, it.ko), it.pr ? h("div", {class: "fp"}, it.pr) : null, hnParts(it.hn)),   // Lao-script reading on the front too (RYU 2026-11-18, v1.89)
    h("div", {class: "bk"}, h("div", {class: "p"}, it.pr || ""), h("div", {class: "m"}, it.lo),
      it.ex ? [h("div", {class: "exk ko"}, it.ex[0]), h("div", {class: "exm"}, it.ex[2])] : null))))),   // .wcardsw: width box for the SpeakWorld card columns (core design §25)
    pnRow(b.code)];   // prev / next lesson at the bottom, as on the sentence tab (RYU 2026-11-21, v2.26; Space on the key line v2.27)
}

/* ---------- quiz: four choices built from the bundle's own words ---------- */
/* moving to the next question (or starting again) stops whatever the previous question was playing (RYU 2026-11-14) */
let quiz = null;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function makeQuiz(b){
  const own = items(b).filter(x => x.pr !== "" || x.ko.length > 1);
  const pool = (cache.get(areaOf(b.code)) || []).filter(o => subOf(o.code) === subOf(b.code) && o.code !== b.code).flatMap(items);
  if (own.length + pool.length < 4 || !own.length) return {code: b.code, qs: [], at: 0, right: 0};
  /* four kinds in turn, like lao-app (RYU 2026-11-18, v1.80): meaning, Korean word, listen and pick, fill the blank in an example */
  const exOf = new Map(); [].concat(b.w || [], b.f || []).forEach(w => { if ((w[3] || []).length) exOf.set(w[0], w[3]); });
  const canHear = it => !!(window.speechSynthesis || hasClip("ko", it.ko));
  const qs = shuffle(own).slice(0, 10).map((it, n) => {
    let kind = ["mean", "ko", "listen", "blank"][n % 4], blank = null;
    if (kind === "listen" && !canHear(it)) kind = "ko";
    if (kind === "blank"){ const e = shuffle(exOf.get(it.ko) || []).find(e => e[0].includes(it.ko));
      if (e){ const at = e[0].indexOf(it.ko); blank = {pre: e[0].slice(0, at), post: e[0].slice(at + it.ko.length), lo: e[2], full: e[0]}; } else kind = "mean"; }
    const toLo = kind === "mean", key = toLo ? "lo" : "ko", seen = new Set([it[key]]), wrong = [];
    for (const o of shuffle(own.concat(pool))){ if (wrong.length === 3) break; if (!seen.has(o[key])){ seen.add(o[key]); wrong.push(o[key]); } }
    return {kind, q: kind === "mean" ? it.ko : kind === "ko" ? it.lo : "", blank, say: kind === "mean" || kind === "listen" ? it.ko : blank ? blank.full : "", toLo, a: it[key], opts: shuffle([it[key]].concat(wrong)), picked: null, w: [it.ko, it.pr || "", it.lo], ex: (exOf.get(it.ko) || [])[0] || null};   // ex: first example, shown after the answer (v3.33)   // w: the word itself, for the 오답 노트 list (v2.99)
  });
  return {code: b.code, qs, at: 0, right: 0};
}
/* mistake notebook (like KoJey v1.12): wrong quiz answers are kept on this device (up to 80);
   "ທວນຂໍ້ທີ່ຜິດ 오답 복습" asks them again in one quiz; a right answer there takes the question out of the list. */
/* the saved data rules: the shared part src/core/wbook.js (2026-11-28) */
const wbKey = WB.key;
function wbAdd(qz){}   // v3.27 RYU 2026-11-29: wrong answers are no longer collected (saved ones stay, unused)
function wbDrop(q){ WB.drop(S, q); }
/* ☆ 단어 담기 and the 오답 노트 list, as PhasaLAO (RYU 2026-11-28, v2.99): a ☆ on each word card keeps the word (S.star: key -> [ko, reading, lo, lesson]);
   the review shows one list of the wrong words and the ☆ words, each with a ✕ to take it out. Review quiz = the wrong questions + a meaning question per ☆ word;
   a right answer takes a wrong question out, a ☆ word stays until its ✕ (or ★) is pressed. */
const nbKey = WB.nbKey;
const wbWord = WB.word;
function nbRows(){
  const rows = WB.rows(S);
  return rows;
}
function starToggle(code, it, btn){
  const on = WB.star(S, code, it); save(); drawMine();
  btn.classList.toggle("on", on); btn.textContent = on ? "★" : "☆"; btn.setAttribute("aria-pressed", on ? "true" : "false");
}
async function wbReview(stay){
  const rows = nbRows(); if (!rows.length) return;
  stopPlay(); S.mode = "quiz";
  const bank = (S.wb || []).filter(x => x && x.q), inWb = new Set(bank.map(x => nbKey(x.code, wbWord(x)[0])));
  const stars = rows.filter(r => r.star && !inWb.has(r.k) && r.lo);
  if (stars.length) await Promise.all([...new Set(stars.map(r => areaOf(r.code)))].map(a => loadArea(a).catch(() => null)));   // other meanings for the choices
  const qs = shuffle(bank).slice(0, 20).map(x => Object.assign({}, x.q, {picked: null, opts: shuffle(x.q.opts.slice())}));
  const los = rows.map(r => r.lo).filter(Boolean);
  for (const r of shuffle(stars).slice(0, Math.max(0, 30 - qs.length))){
    const b = bundle(r.code), near = b ? (cache.get(areaOf(r.code)) || []).filter(o => subOf(o.code) === subOf(r.code)).flatMap(items).map(x => x.lo) : [];
    const seen = new Set([r.lo]), wrong = [];
    for (const o of shuffle(los).concat(shuffle(near))){ if (wrong.length === 3) break; if (o && !seen.has(o)){ seen.add(o); wrong.push(o); } }
    if (wrong.length === 3) qs.push({kind: "mean", q: r.ko, say: r.ko, toLo: true, a: r.lo, opts: shuffle([r.lo].concat(wrong)), picked: null, w: [r.ko, r.pr, r.lo]});
  }
  if (!qs.length) return;
  quiz = {code: S.code, review: true, qs: shuffle(qs), at: 0, right: 0};
  save(); drawControls(); render(); const v = $("view"); if (v && stay !== true) v.scrollIntoView({behavior: "smooth", block: "start"});
}
function wbDel(k){
  WB.del(S, k);
  save(); drawMine(); if (nbRows().length) wbReview(true); else { quiz = null; render(); }
}
let WBOPEN = false;
function wbBook(){
  const rows = nbRows(); if (!rows.length) return null;
  const d = h("details", {class: "wbook"}, h("summary", null, "ບັນທຶກຄຳທີ່ຜິດ ", h("span", {class: "ko"}, "오답 노트"), " · " + rows.length + " " + T.wordsShort),
    h("ul", null, rows.map(r => h("li", null, h("span", {class: "wk ko"}, r.ko), r.pr ? h("span", {class: "r"}, r.pr) : null, h("span", {class: "m"}, r.lo || ""),
      h("span", {class: "src"}, r.wrong ? "ຜິດ" : "", r.wrong && r.star ? " · " : "", r.star ? "★" : ""),
      byCode.has(r.code) ? h("button", {class: "wbgo ko", type: "button", title: IDX[byCode.get(r.code)][1], onclick: () => go(r.code)}, ...ordTag(r.code)) : null,
      h("button", {class: "wbdel", type: "button", "aria-label": "ເອົາອອກຈາກລາຍການ 목록에서 빼기", title: "ເອົາອອກ 빼기", onclick: () => wbDel(r.k)}, "✕")))),
    h("p", {class: "wbhint"}, "ຄຳທີ່ຕອບຜິດໃນແບບທົດສອບ ແລະ ຄຳທີ່ກົດ ☆ ໃນໜ້າ ຄຳສັບ. ຕອບຖືກໃນການທວນຄືນ ຄຳນັ້ນຈະອອກຈາກລາຍການຜິດ. ກົດ ✕ ເພື່ອເອົາອອກ.",
      h("br"), h("span", {class: "ko"}, "퀴즈에서 틀린 단어와 단어카드에서 ☆를 누른 단어예요. 복습에서 맞히면 틀린 목록에서 빠지고, ✕로 하나씩 뺄 수 있어요.")));
  d.open = WBOPEN; d.addEventListener("toggle", () => { WBOPEN = d.open; });
  return d;
}
const revHead = () => h("p", {class: "qrev"}, "ທວນຄຳທີ່ຜິດ ແລະ ☆ ", h("span", {class: "ko"}, "오답·별표 복습"), " · " + nbRows().length + " " + T.wordsShort);
/* quiz result (like KoJey v1.4): a score ring, a word for the result, the questions that were wrong, and "only the wrong ones" */
/* baby elephant character (RYU 2026-11-26, v2.74): img/ele/{main,happy,think,try}.webp, placed like KoJey's JeyJey */
function elePic(n, cls){ return h("img", {class: cls, src: "img/ele/" + n + ".webp", alt: "", loading: "lazy"}); }
function quizEnd(){
  const N = quiz.qs.length, R = quiz.right, pct = N ? Math.round(100 * R / N) : 0, wrong = quiz.qs.filter(q => q.picked !== q.a);
  const C = 2 * Math.PI * 52, NS = "http://www.w3.org/2000/svg", mk = (t, at) => { const e = document.createElementNS(NS, t); for (const k in at) e.setAttribute(k, at[k]); return e; };
  const ring = mk("svg", {viewBox: "0 0 120 120", class: "qring"});
  ring.append(mk("circle", {cx: 60, cy: 60, r: 52, class: "qr0"}), mk("circle", {cx: 60, cy: 60, r: 52, class: "qr1" + (pct >= 80 ? " hi" : pct < 50 ? " lo" : ""), "stroke-dasharray": (C * pct / 100) + " " + C, transform: "rotate(-90 60 60)"}));
  const msg = pct === 100 ? ["ດີເລີດ!", "완벽해요!"] : pct >= 80 ? ["ເກັ່ງຫຼາຍ!", "잘했어요!"] : pct >= 50 ? ["ດີແລ້ວ, ສູ້ຕໍ່ອີກໜ້ອຍ!", "좋아요, 조금 더!"] : ["ລອງໃໝ່ອີກເທື່ອ.", "다시 해 봐요."];
  const qText = q => q.kind === "blank" ? q.blank.full : q.kind === "listen" ? q.say : q.q;
  return [quiz.review ? revHead() : null, h("div", {class: "qend"}, h("div", {class: "qringw"}, ring, h("div", {class: "qrt"}, h("b", null, pct + "%"), h("span", null, R + " / " + N))),
      h("p", {class: "qmsg"}, msg[0], " ", h("span", {class: "ko"}, msg[1])), elePic(pct >= 80 ? "happy" : pct >= 50 ? "think" : "try", "qele")),
    wrong.length ? h("div", {class: "qwrong"}, h("h3", {class: "qz-sh"}, "ຂໍ້ທີ່ຄວນເບິ່ງອີກ ", h("span", {class: "ko"}, "다시 볼 문제")),
      wrong.map(q => h("div", {class: "qw", "data-say": (q.w || [])[0] || (q.toLo ? q.q : q.a)}, spk(), h("span", {class: q.toLo ? "ko" : ""}, qText(q)), h("b", {class: q.toLo ? "" : "ko"}, q.a)))) : null,
    h("div", {class: "rowbtns", style: "justify-content:center"},
      h("button", {class: "btn primary", type: "button", onclick: () => { stopPlay(); quiz = null; render(); }}, T.again))];
}
function renderQuiz(b){ const r = quizBody(b); return (quiz && quiz.review ? [wbBook(), quiz.at < quiz.qs.length ? revHead() : null].concat(r) : [].concat(r)).concat([pnRow(b.code)]); }   // prev / next lesson under the quiz too (RYU 2026-11-29)   // 오답 노트 list above the review (v2.99)
/* 확인퀴즈 (SpeakWorld v1.11.0, RYU 2026-11-30, same as JeyCampus v1.40.0): head row = type pill + progress bar (green right, red wrong) + n/N + ✓ score;
   question card (tint + accent bar + ask pill); choices numbered 1–4 with ✓ / ✕; after the answer a panel with the word, an example
   and ຕໍ່ໄປ (Enter). PC: card left, choices right. The speaker shows from the start for "meaning", for the others after the answer. */
const QOK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const QNO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const qIco = (svg, cls) => { const s = h("span", {class: cls}); s.innerHTML = svg; return s; };
const QTYPE = {mean: "뜻 고르기", ko: "단어 고르기", listen: "듣고 고르기", blank: "빈칸 채우기"};
function qzHead(){
  const N = quiz.qs.length, i = quiz.at, cont = N > 16;
  const segs = quiz.qs.map((x, j) => h("i", {class: j < i ? (x.picked === x.a ? "ok" : "no") : j === i ? (x.picked != null ? (x.picked === x.a ? "ok" : "no") : "cur") : null}));
  return h("div", {class: "qz-head"}, h("span", {class: "qz-type ko"}, QTYPE[quiz.qs[i].kind] || ""),
    h("div", {class: "qz-bar" + (cont ? " cont" : ""), role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(N), "aria-valuenow": String(i)}, cont ? h("i", {class: "ok", style: "width:" + (100 * i / N) + "%"}) : segs),
    h("span", {class: "qz-n"}, h("b", null, String(Math.min(i + 1, N))), "/" + N), h("span", {class: "qz-sc", "aria-label": "ຖືກ"}, qIco(QOK, "qi"), String(quiz.right)));
}
function qzNext(){ stopPlay(); quiz.at++; if (quiz.at === quiz.qs.length){ if (!quiz.review){ if (!quiz.again) ST.log("quiz", quiz.code, quiz.right, quiz.qs.length); wbAdd(quiz); } S.td = MINE.quiz(S.td, d => ({d: d, l: 0, q: 0})); save(); drawMine(); } render(); const nq = quiz.qs[quiz.at], el = document.querySelector(".qz-play"); if (nq && nq.kind === "listen" && el) playSingle(el); }
function quizBody(b){
  if (!quiz || quiz.code !== b.code) quiz = makeQuiz(b);
  if (!quiz.qs.length) return [h("p", {class: "empty"}, T.noQuiz)];
  if (quiz.at >= quiz.qs.length) return quizEnd();
  const q = quiz.qs[quiz.at], done = q.picked != null, ok = done && q.picked === q.a, w = q.w || [];
  const ask = {mean: T.pick, ko: T.pickKo, listen: T.pickHeard, blank: T.pickBlank}[q.kind];
  const main = q.kind === "listen" ? h("button", {class: "qz-play", type: "button", "data-say": q.say, "aria-label": T.listenBtn, onclick: ev => playSingle(ev.currentTarget)}, ico("spk"), h("span", null, T.listenBtn))
    : q.kind === "blank" ? [h("span", {class: "qz-s ko"}, q.blank.pre, h("span", {class: "blank" + (done ? " fill" : "")}, done ? q.a : "?"), q.blank.post), h("span", {class: "qz-r"}, q.blank.lo)]
    : q.kind === "mean" ? [h("span", {class: "qz-w ko"}, q.q), w[1] ? h("span", {class: "qz-r"}, w[1]) : null]
    : h("span", {class: "qz-w qz-m"}, q.q);
  const spkOn = q.say && (q.kind === "mean" || (done && q.kind !== "listen"));
  const card = h("div", {class: "qz-card k-" + q.kind}, h("span", {class: "qz-ask"}, ask), h("div", {class: "qz-main"}, main), spkOn ? h("div", {class: "qz-spk", "data-say": q.say}, spk()) : null);
  const opts = h("div", {class: "qz-opts"}, q.opts.map((o, j) => { const c = done ? (o === q.a ? " right" : o === q.picked ? " wrong" : " dim") : "";
    return h("button", {class: "opt choice" + (q.toLo ? "" : " ko") + c, type: "button", "data-opt": String(j), disabled: done,
      onclick: () => { q.picked = o; if (o === q.a){ quiz.right++; if (quiz.review) wbDrop(q); } render(); if (!q.toLo){ stopPlay(); const tok = ++P.tok; say(tok, q.kind === "blank" ? q.blank.full : q.a); } }},
      h("span", {class: "on"}, String(j + 1)), h("span", {class: "ot"}, o), c === " right" ? qIco(QOK, "oi") : c === " wrong" ? qIco(QNO, "oi") : null); }));
  let fb = null;
  if (done){
    const ex = q.kind === "blank" ? null : q.ex;
    fb = h("div", {class: "qz-fb " + (ok ? "ok" : "no"), role: "status"},
      h("div", {class: "qz-st"}, qIco(ok ? QOK : QNO, "qz-ic"), h("b", null, ok ? "ຖືກແລ້ວ!" : "ຄຳຕອບແມ່ນ")),
      w[0] ? h("div", {class: "qz-wd", "data-say": w[0]}, spk(), h("span", {class: "qk ko"}, w[0]), w[1] ? h("span", {class: "r"}, w[1]) : null, h("span", {class: "m"}, w[2] || "")) : null,
      ex ? h("div", {class: "qz-ex", "data-say": ex[0]}, h("span", {class: "qz-pill"}, T.example), h("span", {class: "ko qe"}, ...(hlWord(ex[0], w[0]) || [ex[0]])), h("span", {class: "qm"}, ex[2])) : null,
      h("button", {class: "btn primary qz-next", id: "qznext", type: "button", onclick: qzNext}, T.nextCard));   // no [Enter] badge on the button (= SpeakWorld v1.70.0); Enter still works
  }
  return [h("div", {class: "qz2" + (done ? " done" : "")}, qzHead(), h("div", {class: "qz-grid"}, card, opts), fb)];
}
/* keys on the quiz tab: 1–4 = choice, Enter = next (before the core keys, where 1–5 set 횟수) */
document.addEventListener("keydown", e => { if (S.mode !== "quiz" || e.ctrlKey || e.metaKey || e.altKey || $("kbhelp")) return; const t = e.target, tn = t && t.tagName;
  if (tn === "INPUT" || tn === "TEXTAREA" || tn === "SELECT" || (t && t.isContentEditable)) return;
  if (/^[1-4]$/.test(e.key) || /^Digit[1-4]$/.test(e.code)){ const b = document.querySelector('.qz2 [data-opt="' + ((+e.key || +e.code.slice(-1)) - 1) + '"]'); if (b){ e.preventDefault(); e.stopImmediatePropagation(); if (!b.disabled) b.click(); } return; }
  if (e.key === "Enter" && ((tn !== "BUTTON" && tn !== "A") || !t.closest("#view"))){ /* a focused tab button does not keep Enter */ const b = $("qznext"); if (b){ e.preventDefault(); e.stopImmediatePropagation(); b.click(); } } }, true);

/* ---------- search ---------- */
let query = "";
function renderSearch(){
  const q = query.toLowerCase(), hits = [];
  for (const r of IDX) if (r[1].toLowerCase().includes(q) || (r[4] && r[4].includes(q))) hits.push({code: r[0], ko: r[1], lo: r[4] || "", pr: ""});
  for (const a of AREAS) for (const b of cache.get(a[0]) || []){
    for (const it of items(b)) if (it.ko.toLowerCase().includes(q) || it.lo.toLowerCase().includes(q) || (it.pr || "").includes(q)) hits.push({code: b.code, ko: it.ko, lo: it.lo, pr: it.pr});
    if (hits.length > 80) break;
  }
  const pending = AREAS.some(a => !cache.has(a[0]));
  if (!hits.length) return [h("p", {class: "empty"}, pending ? T.searching : T.noHit)];
  return [h("div", null, hits.slice(0, 80).map(x => h("button", {class: "hit", type: "button", onclick: () => { $("q").value = ""; query = ""; go(x.code); }},
    h("span", {class: "k ko"}, x.ko), h("span", {class: "where"}, (IDX[byCode.get(x.code)] || [])[1] || ""), h("span", null, x.lo || (SUBS[subOf(x.code)] || ["", ""])[1]))))];
}

/* theme and text size (like KoJey v1.4, RYU 2026-11-26, v2.67): a row under the audio-save line; saved on this device */
/* now the shared part src/core/prefs.js (2026-11-28); labels in src/app-config.js */
function applyPrefs(){ PREFS.apply(); }
PREFS.init({get: () => ({theme: S.theme, fz: S.fz}), set: (k, v) => { S[k] = v; save(); }, box: () => $("prefs"), after: () => { if (S.mode === "cards") fitWords(); }});

/* ---------- render and routing ---------- */
function render(){
  const view = $("view");
  view.classList.toggle("hidepr", !!S.hidePr); view.classList.toggle("hidelo", !!S.hideLo && S.mode === "learn");
  if (query){ $("band").hidden = true; $("controls").hidden = true; view.replaceChildren(...renderSearch()); return; }
  $("band").hidden = false; $("controls").hidden = false;
  const b = bundle(S.code);
  if (!b && document.documentElement.classList.contains("snap")) return;   // the last screen (restored by index.html) stays until the lesson data arrives (v2.99)
  drawBand(b);
  if (!b){ view.replaceChildren(h("p", {class: "empty"}, T.loading)); return; }
  bootDone(); snapLater();
  /* 대한민국 pages: the page itself and the prev / next buttons; no play controls (RYU 2026-11-20, v2.19) */
  if (b.info){ $("controls").hidden = true; $("ctlrep").hidden = true;
    const art = h("article", {class: "info"}); art.innerHTML = b.info;
    { const sp = art.querySelector("#statsPage"); if (sp) STP.page(sp); const sv = art.querySelector("#surveyPage"); if (sv) SV.form(sv, true); }   // 학습 통계 · 의견 보내기 pages (src/stats.js, v2.68)
    { const tr = art.querySelector("#tpRandom"); if (tr) tprMount(tr); }   // TOPIK random practice (as KoJey, v2.70)
    if ((b.code.startsWith("TP-") || b.code.startsWith("HP-")) && !art.querySelector(".ib")) ibGroup(art);   // v2.77 (RYU): help pages in section boxes too
    if (b.code.startsWith("TP-") && !art.querySelector("#tpRandom")) tpBox(art);   // v3.43 (RYU 2026-12-01): TOPIK guide = one pale box like the lesson head
    if (b.code.startsWith("HP-")){ art.classList.add("hpinfo");
      { const lead = []; let n = art.querySelector(".sub2"); n = n ? n.nextSibling : null;   // text before the first section box: a box of its own
        while (n && !(n.nodeType === 1 && (n.classList.contains("ib") || /^H[23]$/.test(n.tagName)))) { if (!(n.nodeType === 1 && n.classList.contains("poster"))) lead.push(n); n = n.nextSibling; }
        if (lead.some(x => x.nodeType === 1)) { const ib = h("div", {class: "ib ib-lead"}), bb = h("div", {class: "ibb"}); lead[0].before(ib); ib.append(bb); bb.append(...lead); } } art.querySelectorAll(".ib").forEach((e, i) => e.classList.add("hc" + (i % 4))); }   // TOPIK guide pages, each group in a box (as KoJey)
    const bq = !b.tq ? b : MOCK[b.code] ? mockBundle(b) : isPage(b.code) ? pageBundle(b) : b;   // mock tests and 5-question pages (as KoJey)
    view.replaceChildren(art, bq.tq ? tqView(bq) : "", pnRow(b.code)); return; }
  /* the two repeat buttons sit in the control bar above its bottom line, learn tab only (RYU 2026-11-16, v1.67) */
  $("ctlrep").replaceChildren(...(S.mode !== "quiz" ? [
    h("button", {class: "wrep tbtn", type: "button", onclick: () => playBundle(true)}, ico("rep"), T.repAll, h("kbd", {class: "kc"}, "C")),
    h("button", {class: "wrep wrepB tbtn", type: "button", onclick: () => playBundle(false)}, ico("rep"), T.repBundle, h("kbd", {class: "kc"}, "G"))] : []));   // key badges, PC and pad only (v2.25)
  { const ph = matchMedia("(max-width:560px)").matches;   // phone: Lao-voice checkbox on the left of the two play buttons, one line (RYU 2026-11-22, v2.40)
    const lbl = loLbl || (loLbl = $("loLbl"));   // keep a reference: replaceChildren above detaches it, then $() finds nothing (v2.44 "null" fix)
    if (ph && S.mode !== "quiz") $("ctlrep").prepend(lbl); else $("kbinfo").append(lbl); }
  $("kbinfo").hidden = S.mode === "quiz";
  $("ctlrep").hidden = S.mode === "quiz";   // learn and word-card tabs (v1.67)
  const parts = S.mode === "cards" ? renderCards(b) : S.mode === "quiz" ? renderQuiz(b) : renderLearn(b);
  view.replaceChildren(...parts.flat().filter(Boolean));
  if (S.mode === "cards") fitWords();
}
/* TOPIK practice questions (RYU 2026-11-21, v2.24): direction (Korean, then Lao), listen button or text to read,
   four choices; a pick shows right / wrong, the script of a listening question and the Lao explanation */
const TQ = {}, NUM = "①②③④", WHO = {m: "남자: ", f: "여자: ", n: ""};
/* v2.34: a set (one script or text, two or more questions) shows the script or text once; a score line counts the answers on this page */
const tqList = b => b.tq.flatMap((q, i) => q.qs ? q.qs.map((s, j) => [b.code + "#" + i + "." + j, s]) : [[b.code + "#" + i, q]]);
function tqScore(b){ const L = tqList(b), done = L.filter(([k]) => TQ[k] != null), ok = done.filter(([k, q]) => TQ[k] === q.a).length;
  return done.length ? "ຖືກ " + ok + " / " + done.length + " (ທັງໝົດ " + L.length + " ຂໍ້)" : ""; }   // v1.18.2: nothing until the first answer (RYU)
const TQB = {};
function tqDone(k){ const code = k.split("#")[0], b = TQB[code]; if (!b) return; const L = tqList(b); if (L.every(([x]) => TQ[x] != null)) ST.log("topik", code, L.filter(([x, q]) => TQ[x] === q.a).length, L.length); }   // usage statistics: TOPIK set finished
function tqView(b, bare){ TQB[b.code] = b;
  const sc = h("div", {class: "tqsc"}, tqScore(b)), again = h("div", {class: "rowbtns", style: "justify-content:center"}, h("button", {class: "btn", type: "button", onclick: () => { tqList(b).forEach(([k]) => delete TQ[k]); render(); }}, "ເລີ່ມໃໝ່ທັງໝົດ ", h("span", {class: "ko"}, "다시 풀기")));
  const upd = () => { sc.textContent = tqScore(b); again.hidden = !sc.textContent; }; upd();
  return h("section", {class: "tq"}, bare ? null : h("h3", null, MOCK[b.code] ? "ຂໍ້ສອບຈຳລອງ " : "ລອງເຮັດຂໍ້ສອບ ", h("span", {class: "ko"}, MOCK[b.code] ? "시험지" : "연습 문제"),
      MOCK[b.code] ? h("button", {class: "btn tqnew", type: "button", onclick: () => newMock(b.code)}, "ຂໍ້ສອບຊຸດໃໝ່ ", h("span", {class: "ko"}, "새 시험지"))
        : isPage(b.code) ? h("button", {class: "btn tqnew", type: "button", onclick: () => newPage(b.code)}, "ຄຳຖາມໃໝ່ ", h("span", {class: "ko"}, "새 문제")) : null), b.tq.map((q, i) => tqItem(b, q, i, upd)), sc, again);
}
const tqScript = au => h("div", {class: "tqs ko"}, au.map(l => h("div", null, WHO[l[0]] ? h("b", null, WHO[l[0]]) : null, l[1])));
/* picture questions (v1.18.11, RYU): the four pictures themselves are the answer buttons */
/* v1.19.18: wrap each h3 and what follows it (up to the next h3 or h2) in the .ib box used on the 대한민국 pages */
/* TOPIK guide pages (RYU 2026-12-01, v3.43): the title is already in the lesson head, so the page's own h2 goes; a quick-facts table
   becomes a box of its own; all boxes sit in one pale rounded box like the lesson head (core design §24), table boxes across the
   top, the others two by two in page order */
function tpBox(art){ art.classList.add("tpinfo");
  art.querySelectorAll(":scope > .two").forEach(t => t.replaceWith(...[...t.children].map(d => d.classList.contains("ib") ? d : d.children.length === 1 && d.firstElementChild.classList.contains("ib") ? d.firstElementChild : (d.classList.add("ib"), d))));
  art.querySelectorAll(":scope > table.facts").forEach(t => { const ib = h("div", {class: "ib ib-f"}), bb = h("div", {class: "ibb"}); t.replaceWith(ib); ib.append(bb); bb.append(t); });
  const L = [...art.querySelectorAll(":scope > .ib")]; if (!L.length) return;
  const box = h("div", {class: "tpbox"}); L[0].before(box);
  const wide = L.filter(e => e.querySelector("table")), rest = L.filter(e => !wide.includes(e));
  wide.forEach(e => { e.classList.add("sp2"); box.append(e); });
  box.append(...rest); if (rest.length % 2) rest[rest.length - 1].classList.add("sp2");   // page order kept (TOPIK I before II); an odd last box goes across
  box.classList.add("bal");
}
function ibGroup(art){
  const box = (h3, items) => { const ib = h("div", {class: "ib"}), bb = h("div", {class: "ibb"}); h3.replaceWith(ib); ib.append(h3, bb); bb.append(...items); return ib; };
  art.querySelectorAll(".two > div").forEach(d => { const f = d.firstElementChild; if (f && f.tagName === "H3") { const rest = [...d.childNodes].filter(n => n !== f); box(f, rest); } });
  [...art.children].filter(e => e.tagName === "H3").forEach(h3 => { const items = []; let n = h3.nextSibling;
    while (n && !(n.nodeType === 1 && /^H[23]$/.test(n.tagName)) && !(n.id === "tpRandom")) { items.push(n); n = n.nextSibling; }
    box(h3, items); });
}
function tqPics(q){ if (!q.p || !q.o || q.o.join("") !== "①②③④" || !q.p.includes('class="pics"')) return null;
  const t = document.createElement("template"); t.innerHTML = q.p; const ds = [...t.content.querySelectorAll(".pics > div")];
  return ds.length === 4 ? ds.map(d => { d.querySelector("b")?.remove();
    const sp = d.querySelector("span:not(.tx)");   /* v1.18.13: Korean words in a picture (graph labels) at text size, the icon stays big */
    if (sp && /[가-힣0-9]/.test(sp.textContent)) { const m = sp.textContent.match(/^([^가-힣A-Za-z0-9]*)(.*)$/s);   /* v1.19.18: numbers too (300 → 600) */
      sp.className = "tx kt"; sp.textContent = m[2].trim(); if (m[1].trim()) { const em = document.createElement("i"); em.className = "em"; em.textContent = m[1].trim(); d.insertBefore(em, sp); } }
    return d.innerHTML; }) : null; }
function tqChoices(q, k, redo, pics){ const st = TQ[k];
  return [h("div", {class: "choices tqo" + (pics ? " picgrid" : q.o.length < 3 ? " two" : "")}, q.o.map((o, j) => h("button", {class: "choice" + (pics ? " picch" : "") + (q.lo ? "" : " ko") + (st != null ? (j === q.a ? " right" : j === st ? " wrong" : "") : ""), type: "button", disabled: st != null,
      onclick: () => { TQ[k] = j; tpMark(k, j === q.a); redo(); tqDone(k); }}, h("span", {class: "n"}, NUM[j]), ...(pics ? [(() => { const d = h("div", {class: "pic"}); d.innerHTML = pics[j]; return d; })()] : [" " + o])))),
    st != null ? h("div", {class: "tqx"}, h("div", {class: "res " + (st === q.a ? "ok" : "no")}, st === q.a ? "✓ ຖືກ" : "✗ ຍັງບໍ່ຖືກ · ຄຳຕອບ " + NUM[q.a]), h("p", null, koMix(q.x)),
      h("button", {class: "btn", type: "button", onclick: () => { delete TQ[k]; redo(); }}, "ລອງໃໝ່ ", h("span", {class: "ko"}, "다시"))) : null]; }
function tqItem(b, q, i, upd){
  const k = b.code + "#" + i, redo = () => { el.replaceWith(tqItem(b, q, i, upd)); upd(); };
  const pics = tqPics(q);
  const answered = q.qs ? q.qs.some((s, j) => TQ[k + "." + j] != null) : TQ[k] != null;
  const el = h("div", {class: "tqi" + (q.qs ? " set" : "")},
    h("div", {class: "tqd"}, h("b", {class: "tqn"}, String(i + 1)),   // RYU v1.18.2: listen button on the right; the English line starts under the Korean
      h("div", {class: "tqdt"}, h("span", {class: "ko"}, q.d), q.dl ? h("div", {class: "tqdl"}, q.dl) : null),
      q.au ? h("button", {class: "wrep tbtn tqplay", type: "button", onclick: ev => tqPlay(q, ev.currentTarget)}, ico("spk"), "ຟັງ ", h("span", {class: "ko"}, "듣기")) : null),
    q.p && !pics ? (() => { const d = h("div", {class: "tqp ko"}); d.innerHTML = q.p; return d; })() : null,
    q.au && answered ? h("details", {class: "tqsd"}, h("summary", null, "ເບິ່ງບົດ ", h("span", {class: "ko"}, "대본")), tqScript(q.au)) : null,
    q.qs ? q.qs.map((s, j) => h("div", {class: "tqsub"}, h("div", {class: "tqq ko"}, h("b", {class: "tqn"}, "(" + (j + 1) + ")"), h("span", null, s.q)), ...tqChoices(s, k + "." + j, redo))) : tqChoices(q, k, redo, pics));
  return el;
}
/* the script once, line by line (남자 in a man's voice); the same button stops it */
async function tqPlay(q, btn){
  if (P.mode === "tq" && P.box === btn) return stopPlay();
  stopPlay();
  const tok = ++P.tok; P.mode = "tq"; P.box = btn; P.paused = false; btn.classList.add("playing");
  for (const [who, line] of q.au){
    showPlayer("🔊 " + WHO[who] + line);
    if (!(await say(tok, line, false, who === "m"))) return;
    await gap(500);
  }
  if (tok === P.tok) stopPlay();
}
/* TOPIK question bank (v1.17, RYU 2026-11-25): random practice (TP-H-00) and random mock tests (TP-H-01, TP-H-02).
   A "unit" is one question of a page, or a whole set (one script, two questions). Random practice draws units of one area
   without repeats until the area is used up; the mock tests take one question of each type in the order of the real test.
   Wrong answers anywhere in TOPIK are kept in S.tpWrong (by their page key), and "ຂໍ້ທີ່ຂ້ອຍຜິດ" asks them again. */
const TPA = {all: ["TP-B", "TP-C", "TP-D", "TP-F", "TP-G"], "TP-B": ["TP-B"], "TP-C": ["TP-C"], "TP-D": ["TP-D"], "TP-F": ["TP-F"], "TP-G": ["TP-G"]};
const TPN = [["all", "ທຸກພາກ", "전체"], ["TP-B", "TOPIK I ຟັງ", "Ⅰ 듣기"], ["TP-C", "TOPIK I ອ່ານ", "Ⅰ 읽기"], ["TP-D", "TOPIK II ຟັງ", "Ⅱ 듣기"], ["TP-F", "TOPIK II ອ່ານ", "Ⅱ 읽기"], ["TP-G", "ຄຳສັບ ແລະ ໄວຍາກອນ", "어휘·문법"]];
const MOCK = {
  "TP-H-01": ["TP-B-01", "TP-B-02", "TP-B-03", "TP-B-04", "TP-B-05", "TP-B-06", "TP-B-07", "TP-B-08", "TP-B-09", ["TP-B-10", "TP-B-11"],
              "TP-C-01", "TP-C-02", "TP-C-02", "TP-C-03", "TP-C-04", "TP-C-05", "TP-C-06", "TP-C-07", ["TP-C-08", "TP-C-09"], "TP-C-10"],
  "TP-H-02": ["TP-D-01", "TP-D-02", "TP-D-03", "TP-D-04", "TP-D-05", "TP-D-06", "TP-D-07", "TP-D-08", "TP-D-09", "TP-D-10",
              "TP-F-01", "TP-F-02", "TP-F-03", "TP-F-04", "TP-F-05", "TP-F-06", "TP-F-07", "TP-F-08", "TP-F-09", ["TP-F-10", "TP-F-11"]]};
const tpTitle = code => { const b = bundle(code), m = b && /<h2>(.*?)<\/h2>/.exec(b.info || ""); return m ? m[1] : code; };
const tpBundles = subs => (cache.get("TP") || []).filter(b => subs.includes(b.code.slice(0, 4)) && b.tq);
/* one question from a page: [code, i] = the whole unit, [code, i, j] = only question j of a set (as a single question) */
function tpQ(ref, here){ const [code, i, j] = ref, b = bundle(code), q = b && b.tq[i]; if (!q) return null;
  const c = JSON.parse(JSON.stringify(j == null ? q : {...q.qs[j], d: q.d + " " + q.qs[j].q, dl: q.dl, au: q.au, p: q.p}));
  if (ref[3] && !c.qs){ const o = c.o; c.o = ref[3].map(x => o[x]); c.a = ref[3].indexOf(c.a); }   // choices in a new order (kept with the sheet)
  const back = " → ທົບທວນ: " + tpTitle(code);
  if (here) return c;
  if (c.qs) c.qs.forEach(s => s.x += back); else c.x += back;
  return c; }
/* the page key a question of a random sheet stands for, so that a wrong answer is remembered under the page's own key */
const TPREF = {};
function tpSrc(k){ const [code, rest] = k.split("#"), refs = TPREF[code]; if (!refs) return k;
  const [i, j] = rest.split(".").map(Number), r = refs[i]; if (!r) return k;
  return r[0] + "#" + r[1] + (r[2] != null ? "." + r[2] : j != null && !isNaN(j) ? "." + j : ""); }
function tpMark(k, ok){ if (!k.startsWith("TP-")) return; const src = tpSrc(k); S.tpWrong = S.tpWrong || {};
  if (ok) delete S.tpWrong[src]; else S.tpWrong[src] = 1; save(); }
const tpClear = code => Object.keys(TQ).forEach(k => { if (k.startsWith(code + "#")) delete TQ[k]; });
/* a new order of the choices for a single question (not for picture choices ①②③④ or places in a text ㉠㉡㉢㉣) */
function tpPerm(ref){ const b = bundle(ref[0]), q = b.tq[ref[1]], s = ref[2] != null ? q.qs[ref[2]] : q;
  return s.qs || /^(①②③④|㉠㉡㉢㉣)$/.test(s.o.join("")) ? ref : [ref[0], ref[1], ref[2] ?? null, shuffle(s.o.map((_, i) => i))]; }
function tpSheet(code, refs){ TPREF[code] = refs;
  return {code, t: "", info: "", tq: refs.map(tpQ).filter(Boolean)}; }
/* mock test: the same sheet until "New test" (S.mock), so a reload does not change it */
function mockRefs(code){ S.mock = S.mock || {};
  if (!S.mock[code]){ S.mock[code] = MOCK[code].map(slot => { const c = Array.isArray(slot) ? slot[Math.floor(Math.random() * slot.length)] : slot, b = bundle(c);
    const all = b.tq.flatMap((q, i) => q.qs ? q.qs.map((s, j) => [c, i, j]) : [[c, i]]); return tpPerm(all[Math.floor(Math.random() * all.length)]); }); save(); }
  return S.mock[code]; }
function mockBundle(b){ const refs = mockRefs(b.code); TPREF[b.code] = refs; return {...b, tq: refs.map(tpQ).filter(Boolean)}; }
function newMock(code){ delete S.mock[code]; tpClear(code); save(); render(); }
/* lesson pages (RYU 2026-11-25, v1.18): 5 questions at a time from the page's own bank, no repeats until all were shown */
const PAGE_N = 5, isPage = code => /^TP-[BCDFG]-/.test(code);
function pageRefs(code){ S.tpPage = S.tpPage || {}; S.tpSeen = S.tpSeen || {};
  if (!S.tpPage[code]){ const b = bundle(code), units = b.tq.map((q, i) => [code, i]), size = r => b.tq[r[1]].qs ? b.tq[r[1]].qs.length : 1;
    let seen = new Set(S.tpSeen[code] || []), fresh = units.filter(r => !seen.has(r[1]));
    if (!fresh.length){ seen = new Set(); fresh = units; }
    const picked = []; let n = 0;
    for (const r of shuffle(fresh)){ if (n >= PAGE_N) break; picked.push(r); n += size(r); }
    if (n < PAGE_N) for (const r of shuffle(units.filter(x => !picked.includes(x)))){ if (n >= PAGE_N) break; picked.push(r); n += size(r); }
    picked.forEach(r => seen.add(r[1])); S.tpSeen[code] = [...seen];
    S.tpPage[code] = picked.map(tpPerm); save(); }
  return S.tpPage[code]; }
function pageBundle(b){ const refs = pageRefs(b.code); TPREF[b.code] = refs;
  return {...b, tq: refs.map(r => tpQ(r, true))}; }
function newPage(code){ delete S.tpPage[code]; tpClear(code); save(); render(); }
/* random practice page */
function tprMount(box){
  const st = S.tpr = S.tpr || {area: "all", n: 10}; if (!TPA[st.area]) st.area = "all";   /* RYU 2026-12-01: no more 틀린 문제 retry */
  const units = a => a === "wrong" ? Object.keys(S.tpWrong || {}).map(k => { const [c, r] = k.split("#"), [i, j] = r.split(".").map(Number); return [c, i, isNaN(j) ? undefined : j]; }).filter(r => bundle(r[0]))
    : tpBundles(TPA[a]).flatMap(b => b.tq.map((q, i) => [b.code, i]));
  const size = r => { const q = bundle(r[0]).tq[r[1]]; return r[2] == null && q.qs ? q.qs.length : 1; };
  const draw = () => { const pool = units(st.area); if (!pool.length) return;
    S.tpSeen = S.tpSeen || {}; let seen = new Set(S.tpSeen[st.area] || []);
    let fresh = pool.filter(r => !seen.has(r.join(":")));
    if (fresh.length < 1){ seen = new Set(); fresh = pool; }
    const picked = []; let n = 0;
    for (const r of shuffle(fresh)){ if (n >= st.n) break; picked.push(r); n += size(r); }
    if (n < st.n) for (const r of shuffle(pool.filter(x => !picked.includes(x)))){ if (n >= st.n) break; picked.push(r); n += size(r); }
    picked.forEach(r => seen.add(r.join(":"))); S.tpSeen[st.area] = [...seen];
    st.refs = shuffle(picked).map(tpPerm); tpClear("TP-R"); save(); paint(); };
  const sheet = h("div", {class: "tprsheet"});
  const paint = () => {
    const pool = units(st.area), left = st.area === "wrong" ? pool.length : pool.filter(r => !new Set((S.tpSeen || {})[st.area] || []).has(r.join(":"))).reduce((t, r) => t + size(r), 0);
    box.replaceChildren(
      h("div", {class: "tprrow"}, ...TPN.map(([k, en, ko]) => { const c = k === "wrong" ? Object.keys(S.tpWrong || {}).length : null;
        return h("button", {class: "seg" + (st.area === k ? " on" : ""), type: "button", disabled: k === "wrong" && !c, onclick: () => { st.area = k; st.refs = null; tpClear("TP-R"); save(); paint(); }}, en + " ", h("span", {class: "ko"}, ko), c != null ? " · " + c : ""); })),
      h("div", {class: "tprrow"}, ...[10, 20].map(n => h("button", {class: "seg" + (st.n === n ? " on" : ""), type: "button", onclick: () => { st.n = n; save(); paint(); }}, n + " ຂໍ້")),
        h("button", {class: "btn primary", type: "button", onclick: draw}, st.refs ? "ຄຳຖາມໃໝ່ " : "ເລີ່ມ ", h("span", {class: "ko"}, st.refs ? "새 문제" : "시작"))),
      h("p", {class: "tprinfo"}, st.area === "wrong" ? "ຂໍ້ທີ່ຕອບຜິດ " + pool.length + " ຂໍ້. ຕອບຖືກແລ້ວ ຂໍ້ນັ້ນຈະອອກຈາກລາຍການ." :
        "ພາກນີ້ມີ " + pool.reduce((s, r) => s + size(r), 0) + " ຂໍ້ · ຍັງບໍ່ທັນເຫັນໃນຮອບນີ້ " + left + " ຂໍ້"),
      sheet);
    sheet.replaceChildren(st.refs && st.refs.length ? tqView(tpSheet("TP-R", st.refs), true) : ""); };
  paint();
}
/* word cards: a word that does not fit its line is shrunk until it does, so every word stays on one line at the same height */
/* core design §25 (RYU 2026-12-01, = SpeakWorld fitBig v1.13.0): a headword that would shrink a lot beside ☆/speaker goes on its own line
   under them (.bfull), and then every card of the set does the same, so the words of a row stay on one line height */
function fitWords(){ const fit = (k, m) => { k.style.fontSize = ""; let f = parseFloat(getComputedStyle(k).fontSize); const f0 = f; m = Math.max(11, f * m);
    while (k.scrollWidth > k.clientWidth + 1 && f > m){ f -= 1; k.style.fontSize = f + "px"; } return f / f0; };
  document.querySelectorAll(".wcards").forEach(g => { const ks = [...g.querySelectorAll(".wcard .fr .k")]; ks.forEach(k => k.classList.remove("bfull"));
    const need = ks.some(k => fit(k, 0.8) < 0.82 || k.scrollWidth > k.clientWidth + 1);
    ks.forEach(k => { if (need) k.classList.add("bfull"); fit(k, 0); }); }); cardLine(); backPad(); }
/* = SpeakWorld v1.70.0: the parts list (.hcs) starts at the same height in every card of a row (one column on phones: no alignment) */
function cardLine(){ document.querySelectorAll(".wcards").forEach(g => { const hs = [...g.querySelectorAll(".wcard .fr>.hcs")]; if (!hs.length) return; hs.forEach(x => x.style.marginTop = "");
    const cs = g.querySelectorAll(".wcard"); if (cs.length < 2 || cs[0].getBoundingClientRect().top !== cs[1].getBoundingClientRect().top) return;
    const base = hs.map(x => parseFloat(getComputedStyle(x).marginTop) || 0), top = hs.map(x => { const f = x.closest(".wcard"), r = f.getBoundingClientRect(), k = f.offsetHeight ? r.height / f.offsetHeight : 1; return (x.getBoundingClientRect().top - r.top) / (k || 1); }), mx = Math.max(...top);
    hs.forEach((x, i) => x.style.marginTop = (base[i] + mx - top[i]).toFixed(1) + "px"); }); }
/* card back starts below the ☆/speaker buttons (= SpeakWorld v1.70.2): .bk padding-top = button bottom − .bk top + 4px, after the fit above */
function backPad(){ document.querySelectorAll(".wcard").forEach(c => { const f = c.querySelector(".star") || c.querySelector(".spk"), b = c.querySelector(".bk"); if (!f || !b) return; b.style.paddingTop = "";
    const r = b.getBoundingClientRect(), k = b.offsetHeight ? r.height / b.offsetHeight : 1, bot = Math.max(...[...c.querySelectorAll(":scope>.star,:scope>.spk")].map(x => x.getBoundingClientRect().bottom)), d = (bot - r.top) / (k || 1);
    if (d > 0) b.style.paddingTop = (d + 4).toFixed(1) + "px"; }); }
addEventListener("resize", () => { if (S.mode === "cards"){ document.querySelectorAll(".wcard .k").forEach(k => k.style.fontSize = ""); fitWords(); } });
/* last screen first, as PhasaLAO (RYU 2026-11-28, v2.99): the clean screen is kept in localStorage ("kolearn-snap");
   index.html shows it at once on the next start, before app.js and the lesson data arrive, with a "ກຳລັງໂຫຼດ 불러오는 중 (n ວິ)" pill.
   Not kept while playing, searching or in a quiz. The first full render takes the copy away (html.snap) and the pill (#boot). */
/* now the shared part src/core/snap.js (2026-11-28); its storage key is in src/app-config.js */
SNAP.init({skip: () => !!(P.mode || query || S.mode === "quiz" || !bundle(S.code)), sig: () => [META.ver, S.code, S.mode, innerWidth].join("|")});
function bootDone(){ SNAP.done(); }
function snapLater(){ SNAP.later(); }
function drawAll(){ drawStats(); drawGroups(); drawSubs(); drawControls(); render(); }
/* RYU 2026-11-14: coming back to an area or sub-group reopens the lesson last opened there */
function lastIn(m, k, rows){ const c = m && m[k]; return c && byCode.has(c) && rows.some(r => r[0] === c) ? c : rows[0][0]; }
function go(code){ if (!byCode.has(code)) return; if (location.hash === "#" + code) route(); else location.hash = code; }
/* v3.125.0 RYU 2026-12-15 (= SpeakWorld v1.180.0 / JeyCampus v1.165.0, "재생중에 이전/다음 묶음을 선택하면 같은 재생 조건으로 이전/다음 묶음의 첫 단어/문장이 재생되도록"):
   ← / → bundle buttons, , . keys and the phone swipe keep the way of listening, like the voice commands 건너/돌아:
   one line → the new bundle's first line alone (repeat count); 묶음 → 묶음 from its first line; 연속 → 연속. Only while sound plays (not paused). */
let keepMd = null;
function goKeep(code){ keepMd = P.mode && !P.paused ? (P.mode === "single" ? "one" : P.mode === "chain" ? "chain" : "bundle") : null; go(code); }
function keepPlay(){ const m = keepMd; keepMd = null; if (m) setTimeout(() => { if (!P.mode && window.PK_VC && PK_VC.first) PK_VC.first(m); }, 300); }
async function route(){
  const name = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (byCode.has(name)) S.code = name;
  (S.lastA = S.lastA || {})[areaOf(S.code)] = S.code; (S.lastS = S.lastS || {})[subOf(S.code)] = S.code;
  if (P.nav) P.nav = false; else stopPlay();
  quiz = null; save(); drawAll(); drawMine(); keepPlay();
  ST.lesson(S.code, c => { track(c); save(); drawMine(); drawSubs(); });   // 1 minute on screen (v3.126.0; 10 s before): statistics + 내 학습 record (core stats v1.1, RYU 2026-11-28)
  { const c = S.code, i = IDX.findIndex(x => x[0] === c); AP.warm(c).then(() => { const n = IDX[i + 1]; if (n && S.code === c) AP.warm(n[0]); }); }   // this lesson's sound, then the next one's (for 연속 재생)
  const a = areaOf(S.code);
  if (!cache.has(a)){
    try { await loadArea(a); } catch (e) { if (areaOf(S.code) === a){ bootDone(); $("view").replaceChildren(h("p", {class: "empty"}, T.loadFail)); } return; }
    if (areaOf(S.code) === a) render();
  }
}
document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => { S.mode = b.dataset.mode; stopPlay(); save(); drawControls(); render(); }));
function ddClose(){ $("bselList").hidden = true; $("bselBtn").setAttribute("aria-expanded", "false"); }
$("bselBtn").addEventListener("click", e => {
  if (!e.isTrusted || Date.now() - (window.SWIPED_AT || 0) < 600) return;   // only a real tap opens the list, never the end of a swipe (rwanda-app fix, v2.52)
  const l = $("bselList"), open = l.hidden;
  if (!open) return ddClose();
  l.hidden = false; $("bselBtn").setAttribute("aria-expanded", "true");
  const on = l.querySelector('[aria-selected="true"]'); if (on) l.scrollTop = on.offsetTop - l.clientHeight / 2 + on.offsetHeight / 2;
});
document.addEventListener("click", ev => { if (!ev.target.closest("#bsel")) ddClose(); });
document.addEventListener("keydown", ev => { if (ev.key === "Escape") ddClose(); });
/* ---------- keyboard (same keys as lao-app v2.74, RYU 2026-11-20, v2.23) ----------
   Space pause / resume (idle: 묶음 재생) · C 연속 재생 · G 묶음 재생 (again = stop) · Esc stop · ← → previous / next line
   , . previous / next lesson · 1-5 (0 = ∞) 횟수 · - = 속도 · S W Q tabs (was Q W E; S since v2.79, same keys in all apps, RYU 2026-11-26) · ? list of keys.
   Keys go by e.code too, so they work with the Korean or Lao keyboard on; ↑ ↓ still scroll. */
function setSayLo(v){ S.sayLo = !!v; save(); const c = $("loChk"); if (c) c.checked = S.sayLo; }
{ const c = $("loChk"); if (c){ c.checked = S.sayLo !== false; c.addEventListener("change", () => { setSayLo(c.checked); try { c.blur(); } catch (e) {} }); } }
/* the keys themselves: the shared part src/core/keys.js (2026-11-28); help-card words in src/app-config.js */
KBD.init({busy: () => !!query, playing: () => !!P.mode, stop: stopPlay, voice: () => setSayLo(S.sayLo === false),
  lesson: d => { const i = byCode.get(S.code); goKeep(IDX[(i + d + IDX.length) % IDX.length][0]); window.scrollTo(0, 0); },
  play: chain => playBundle(chain), pause: togglePause, hold: () => { if (P.mode === "single") return; P.hold = !P.hold; if (P.paused) togglePause(); }, skip: d => skipBy(d)});
/* phones show short Korean option text (2회, x 1.0) so tabs, count and speed fit on one line (RYU 2026-11-22, v2.31) */
  { const mq = matchMedia("(max-width:560px)"), lab = () => { for (const o of $("repSel").options) o.textContent = o.value === "0" ? "∞" : mq.matches ? o.value + "회" : o.value + " ເທື່ອ";
      for (const o of $("rateSel").options) o.textContent = (mq.matches ? "x " : "×") + (+o.value).toFixed(1); };
    lab(); try { mq.addEventListener("change", lab); } catch (e) {} }
$("repSel").addEventListener("change", ev => { S.rep = ev.target.value; save(); });
$("rateSel").addEventListener("change", ev => { S.rate = ev.target.value; save(); const a = PL.aud(); if (a) try { a.playbackRate = +S.rate || 1; } catch (e) {} });
/* v3.52.0 lesson dock, as JeyCampus v1.63.0 (RYU 2026-12-02, 시안 A안 https://claude.ai/artifact/VVosjmZiV8Mg9QENxwjqZ9): phones and iPads (not PC: keys there)
   keep one bar at the bottom of the lesson screens, never on the intro: home · back | 횟수 · 속도 | 묶음 재생 (playing: pause/resume · stop) · ⌄.
   It takes the player bar's place (the player stays in the page, invisible, with the dock's height, so the playing line is still placed above it).
   iPhone: the bar sits lower, into the home-bar strip (inset − 14px, RYU 2026-12-02).
   ⌄ = a small pill at the bottom right (pause/resume, tap the text to open the bar again), kept on this device ("pk-dock" = "min"). */
{ const PCF = matchMedia("(hover:hover) and (pointer:fine)"), H = document.documentElement, KEY = "pk-dock";
  const SV = {home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>', back: '<path d="m14.5 5.5-7 6.5 7 6.5"/>', min: '<path d="m6 9.5 6 6 6-6"/>'};
  const sv = k => { const s = document.createElement("span"); s.className = "ico"; s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + SV[k] + '</svg>'; return s; };
  const st = document.createElement("style");
  st.textContent = '#dock{display:none}html.dkon:not(.introon):not(.introwait) #dock{display:block}' +
    'html.dkon:not(.introon) body{padding-bottom:var(--dkh,0px)}' +
    'html.dkon #player{visibility:hidden!important;pointer-events:none!important;height:var(--dkp,56px)!important;box-sizing:border-box!important}' +
    '#dock .dkbar{position:fixed;left:0;right:0;bottom:0;z-index:30;box-sizing:border-box;display:flex;align-items:center;gap:6px;background:var(--sheet);color:var(--ink);border-top:1px solid var(--line);box-shadow:0 -6px 22px rgba(10,30,60,.10);' +
      'padding:7px max(10px,env(safe-area-inset-right,0px)) max(7px,calc(env(safe-area-inset-bottom,0px) - 14px)) max(10px,env(safe-area-inset-left,0px));font-size:14px;font-weight:600;line-height:1}' +
    '#dock button{flex:none;height:40px;min-width:40px;border-radius:12px;border:1px solid var(--line);background:var(--raise);color:var(--ink);display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 9px;font:inherit;font-weight:600;white-space:nowrap;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
    '#dock button:disabled{opacity:.35}#dock .ico,#dock .ico svg{width:18px;height:18px;display:inline-flex}#dock .dkrep .ico,#dock .dkrep .ico svg{width:15px;height:15px}' +
    '#dock .dkrep,#dock .dkrate{position:relative}#dock .dksel{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;border:0}' +
    '#dock .dksep{width:1px;height:24px;background:var(--line);flex:none}' +
    '#dock .dkt{flex:1;min-width:0;font-weight:500;font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:none}' +
    '#dock .dkgo,#dock .dkpa{flex:1;min-width:0;background:var(--accent);border-color:var(--accent);color:var(--sheet)}#dock .dkgo span:last-child,#dock .dkpa span:last-child{overflow:hidden;text-overflow:ellipsis}' +
    '#dock .dkmin{border-color:transparent;background:transparent;color:var(--muted);min-width:30px;padding:0 3px}' +
    '#dock .dkst,#dock .dkpa{display:none}#dock.play .dkst,#dock.play .dkpa{display:inline-flex}#dock.play .dkgo,#dock.noplay .dkgo{display:none}#dock.noplay:not(.play) .dksp{display:block;flex:1}' +
    '#dock .dksp{display:none}' +
    '@media (max-width:560px){#dock .dkgo span:last-child,#dock .dkpa span:last-child{display:none}#dock .dkgo .ico,#dock .dkgo .ico svg,#dock .dkpa .ico,#dock .dkpa .ico svg{width:20px;height:20px}}' +   // phone: the filled button is wide enough for the mark only
    '@media (min-width:561px){#dock .dkbar{left:50%;right:auto;transform:translateX(-50%);width:calc(min(100%,1176px) - 72px);border:1px solid var(--line);border-bottom:0;border-radius:18px 18px 0 0;padding:8px 14px max(8px,calc(env(safe-area-inset-bottom,0px) - 10px));gap:8px}' +
      '#dock button{height:44px;min-width:44px;padding:0 12px;font-size:15px}#dock.play .dkt{display:block}#dock.play .dkpa{flex:none}#dock .dkgo{flex:none;padding:0 18px}#dock:not(.play) .dksp{display:block;flex:1}}' +
    '#dock .dkmi{display:none;position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:max(14px,calc(env(safe-area-inset-bottom,0px) - 6px));z-index:30;align-items:center;gap:4px;height:46px;padding:0 5px 0 4px;border-radius:23px;background:var(--accent);color:var(--sheet);box-shadow:0 6px 18px rgba(10,30,60,.28)}' +
    '#dock .dkmi button{background:transparent;border:0;color:inherit;height:36px;font-size:13px;padding:0 10px;max-width:58vw}#dock .dkmi .dkmt{overflow:hidden;text-overflow:ellipsis;display:block}' +
    '#dock .dkmi .dkmp{width:36px;min-width:36px;padding:0;border-radius:50%;background:rgba(255,255,255,.2)}#dock .dkmi .ico,#dock .dkmi .ico svg{width:16px;height:16px}' +
    '#dock.min .dkbar{display:none}#dock.min .dkmi{display:flex}' +
    /* PC: thinner bar and top menu, about 2/3 (RYU 2026-12-02) */
    '@media (hover:hover) and (pointer:fine){#dock .dkbar{padding-top:4px;padding-bottom:4px}#dock button{height:32px;min-width:32px;font-size:14px;border-radius:10px}#dock .dkgo{padding:0 14px}#dock .dksep{height:20px}' +
      'html body #stick.stick .stin{padding-top:3px!important;padding-bottom:3px!important}html body #stick.stick #stickG.groups{padding-top:3px!important}html body #stick.stick #stickG.groups .group{padding-top:4px!important;padding-bottom:5px!important}}';
  document.head.appendChild(st);
  const lbl = sel => { const o = sel.options[sel.selectedIndex]; return o ? o.textContent.replace(/^x /, "×") : ""; };
  const nsel = id => { const o = $(id), s = o.cloneNode(true); s.removeAttribute("id"); s.className = "dksel"; s.setAttribute("aria-label", o.closest("label") ? o.closest("label").textContent.trim() : id);
    s.addEventListener("change", () => { o.value = s.value; o.dispatchEvent(new Event("change", {bubbles: true})); }); return s; };   // PhasaKAO: the phone's own picker, on a see-through select over the button
  const stack = [];   // lessons seen since the page loaded, for the back button
  const B = (cls, aria, kids, on) => h("button", {class: cls, type: "button", "aria-label": aria, onclick: on}, ...kids);
  const rep = B("dkrep", "Times 횟수", [ico("rep"), h("span"), nsel("repSel")], null);
  const rate = B("dkrate", "Speed 속도", [h("span"), nsel("rateSel")], null);
  const back = B("dkback", "Back 뒤로", [sv("back")], () => { if (stack.length > 1) history.back(); });
  const go = B("dkgo", T.repBundle, [ico("play"), h("span", null, T.repBundle)], () => playBundle(false));
  const pa = B("dkpa", T.pause, [ico("pause"), h("span", null, T.pause)], () => togglePause());
  const sp = B("dkst", "Stop 정지", [ico("stop")], () => stopPlay());
  const tx = h("span", {class: "dkt ko"});
  const mt = h("span", {class: "dkmt ko"}), mp = B("dkmp", T.pause, [ico("play")], () => P.mode ? togglePause() : playBundle(false));
  const dock = h("div", {id: "dock", class: "dock", role: "toolbar", "aria-label": "Lesson controls"},
    h("div", {class: "dkbar"}, B("dkhome", "Home 홈", [sv("home")], () => { stopPlay(); window.PK && window.PK.intro && window.PK.intro(); }), back, h("span", {class: "dksep"}),
      rep, rate, tx, h("span", {class: "dksp"}), go, pa, sp, B("dkmin", "Make smaller 작게", [sv("min")], () => setMin(true))),
    h("div", {class: "dkmi"}, B("dkmx", "Show controls 단추 보기", [mt], () => setMin(false)), mp));
  document.body.appendChild(dock);
  let isMin = false; try { isMin = localStorage.getItem(KEY) === "min"; } catch (e) {}
  function setMin(v){ isMin = v; try { if (v) localStorage.setItem(KEY, "min"); else localStorage.removeItem(KEY); } catch (e) {} upd(); }
  function upd(){
    H.classList.toggle("dkon", true);   // v3.53.0: PC too (RYU 2026-12-02)
    const play = !!P.mode, cr = $("ctlrep");
    dock.classList.toggle("play", play); dock.classList.toggle("min", isMin);
    dock.classList.toggle("noplay", !cr || cr.hidden || !cr.querySelector(".wrepB"));
    rep.children[1].textContent = lbl($("repSel")); rate.children[0].textContent = lbl($("rateSel")); rep.lastChild.value = $("repSel").value; rate.lastChild.value = $("rateSel").value;
    pa.replaceChildren(ico(P.paused ? "play" : "pause"), h("span", null, P.paused ? T.resume : T.pause)); pa.setAttribute("aria-label", P.paused ? T.resume : T.pause);
    mp.replaceChildren(ico(play && !P.paused ? "pause" : "play"));
    back.disabled = stack.length < 2;
    tx.textContent = play ? $("pt").textContent : "";
    mt.textContent = play ? $("pt").textContent : lbl($("repSel")) + " · " + lbl($("rateSel"));
    requestAnimationFrame(() => { const bh = isMin ? 0 : dock.firstChild.getBoundingClientRect().height;
      H.style.setProperty("--dkh", (isMin ? 70 : bh + 8) + "px"); H.style.setProperty("--dkp", (isMin ? 70 : bh) + "px"); });
  }
  const mo = new MutationObserver(upd);
  mo.observe($("player"), {attributes: true, attributeFilter: ["hidden"]});
  mo.observe($("ppause"), {childList: true}); mo.observe($("pt"), {childList: true, subtree: true, characterData: true});
  mo.observe($("ctlrep"), {childList: true, attributes: true, attributeFilter: ["hidden"]});
  ["repSel", "rateSel"].forEach(id => $(id).addEventListener("change", upd));
  try { PCF.addEventListener("change", upd); } catch (e) {}
  addEventListener("resize", upd);
  addEventListener("hashchange", () => { const c = decodeURIComponent(location.hash.replace(/^#/, "")); if (!byCode.has(c)) return;
    if (stack[stack.length - 2] === c) stack.pop(); else if (stack[stack.length - 1] !== c) stack.push(c); upd(); });   // back (ours or the browser's) = one step down
  stack.push(S.code); upd();
  setTimeout(() => { if (stack[0] !== S.code) stack[0] = S.code; upd(); }, 0);
}
/* iPad (RYU 2026-12-02, photos): after turning the iPad, iOS kept the old zoom, so the page stayed wide or off centre and fixed parts
   (the intro, the bottom bar) were drawn halfway up the screen. At start and whenever the width changes a lot, the zoom is locked
   for a moment (that resets it to 1) and any sideways scroll goes back to 0. Pinch zoom works again right after */
(function(){var m=document.querySelector('meta[name="viewport"]');if(!m)return;var c=m.content,w=innerWidth,tm=0;
  function reset(){m.content=c.replace(/,?\s*maximum-scale=[^,]*/,"")+",maximum-scale=1";clearTimeout(tm);tm=setTimeout(function(){m.content=c;if(window.scrollX)window.scrollTo(0,window.scrollY)},400)}
  function fix(){if(Math.abs(innerWidth-w)<60)return;w=innerWidth;reset()}
  addEventListener("orientationchange",function(){setTimeout(function(){w=-999;fix()},250)});addEventListener("resize",fix);
  addEventListener("pageshow",function(e){if(e.persisted)reset()});reset()})();
$("pstop").addEventListener("click", stopPlay);
$("ppause").addEventListener("click", togglePause);
$("view").addEventListener("click", ev => {
  const m = ev.target.closest(".hidelo .m, .hidepr .p");
  if (m && !m.classList.contains("show")){ m.classList.add("show"); return; }
  /* a tap anywhere on a sentence or word box plays it on repeat; a second tap stops it */
  if (ev.target.closest("button, a, input, select, label")) return;
  const sel = window.getSelection && String(window.getSelection()); if (sel) return;
  const el = ev.target.closest(".line[data-say]"); if (!el) return;
  /* the word's own head line plays like a sentence: the chosen count, then stop (∞ = until tapped again); its 단어 반복 button
     still repeats the word and its sentences (RYU 2026-12-08, core play v1.11; was: a head tap = 단어 반복, 2026-11-16) */
  playSingle(el);
});
let qTimer = 0;
$("q").addEventListener("input", ev => {
  clearTimeout(qTimer);
  qTimer = setTimeout(() => {
    query = ev.target.value.trim(); render();
    if (query) Promise.all(AREAS.map(a => loadArea(a[0]).catch(() => null))).then(() => { if (query) render(); });
  }, 200);
});
/* ---------- audio download ----------
   one zip of every clip, built in the browser: area / bundle folders, files numbered in playing order.
   Each fetch also passes through the service worker, so the clips stay saved in the app for offline use. */
const allKeys = () => Object.keys(window.AUDIO_INDEX || {});
let dlBusy = false;
/* RYU 2026-11-16 (v1.77): no zip file any more (phones then ask which app should open it). The button saves every clip
   inside the app, in the same IndexedDB store the service worker answers from ("ko-audio" / "c"), so the app plays offline. */
async function saveAll(ev){
  ev.preventDefault(); if (dlBusy) return; dlBusy = true; const msg = $("dlMsg");
  try {
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
    const bad = await AP.saveAll((d, n) => { msg.textContent = Math.floor(d / n * 100) + "% (" + d + " / " + n + ")"; });   // one pack per lesson (v2.65)
    if (bad) throw new Error("missing " + bad);
    S.offline = {n: allKeys().length, sig: AP.sig(), at: new Date().toISOString().slice(0, 10)}; save();
    dlState(); $("dlNote").hidden = false;
  } catch (e) { msg.textContent = "✗ ລອງໃໝ່ · 다시 눌러 주세요"; }
  dlBusy = false;
}
$("dlAll").addEventListener("click", saveAll);
if (!allKeys().length) $("dlbox").hidden = true;
/* after the link: whether this device already has the zip (RYU 2026-11-14). The mark is kept per device; when
   the app gains clips after that download, it asks for a new download instead */
function dlState(){
  const msg = $("dlMsg"), d = S.offline;   // the zip-era mark (dlDone) is not used: the clips must be in the app itself
  if (!d){ msg.textContent = ""; msg.className = "count"; return; }
  const fresh = d.sig ? d.sig === AP.sig() : d.n === allKeys().length;
  msg.textContent = fresh ? "✓ " + d.at : "↻ ມີສຽງໃໝ່";
  msg.className = "count " + (fresh ? "dlok" : "dlnew");
}
dlState();
window.addEventListener("hashchange", route);
$("ver").replaceChildren("PhasaKAO " + META.ver + " · ", h("span", {class: "cl", "aria-hidden": "true"}, "©"), " Copyleft · ແບ່ງປັນ ແລະ ດັດແປງໄດ້ເສລີ");   // copyleft line like KoJey (RYU 2026-11-26, v2.69): a mirrored ©, since 🄯 is missing on older phones
route();
if ("serviceWorker" in navigator && window.KO_SW) navigator.serviceWorker.register("sw.js").catch(() => {});
/* tapping the title at the top left (or PhasaKAO in the sticky bar; app renamed from 한국어 배우기 / KOR Lang by RYU 2026-11-26, v2.75) goes back to the first menu's first lesson, at the top (like KoJey v1.21.12, RYU 2026-11-26, v2.69) */
/* v2.81 (RYU 2026-11-27): the intro page (src/intro.js, like JeyCampus) reads and sets these; the title now opens it, the old jump stays as the fallback */
window.PK = {S, save, applyPrefs, setSayLo, speak: speakOne, quiet, ver: META.ver, nLessons: IDX.filter(r => r[3] !== "info").length, nWords: META.nWords, nSents: META.nSents, nAreas: AREAS.length};
(() => { const home = () => { if (window.PK && window.PK.intro){ window.PK.intro(); return; }
    const g = document.querySelector("#groups .group"), r = g && IDX.find(r => areaOf(r[0]) === g.dataset.g);
    if (r) go(r[0]); setTimeout(() => scrollTo(0, 0), 80); };
  for (const e of [document.querySelector(".top .brand"), document.querySelector("#stick .strow > b")]) if (e){
    e.style.cursor = "pointer"; e.setAttribute("role", "link"); e.setAttribute("tabindex", "0"); e.title = "PhasaKAO";
    e.addEventListener("click", home); e.addEventListener("keydown", ev => { if (ev.key === "Enter") home(); }); } })();
})();
/* phone swipe left / right = next / previous bundle, like the 다음 묶음 / 이전 묶음 buttons (lao-app v3.23, RYU 2026-11-23, v2.49).
   Ignored: screen edges (browser back gesture), menus, pickers, tables that scroll sideways (v2.50: plain tables on 대한민국 pages swipe), the player bar, anything that scrolls sideways,
   short or slow swipes, mostly vertical moves, and text selection. */
(function(){ let sx = 0, sy = 0, st = 0, ok = false;
  const hscroll = el => { for (; el && el !== document.body; el = el.parentElement){ if (el.scrollWidth > el.clientWidth + 4){ const o = getComputedStyle(el).overflowX; if (o === "auto" || o === "scroll") return true; } } return false; };
  document.addEventListener("touchstart", e => { ok = false; if (e.touches.length !== 1) return; const t = e.touches[0], w = innerWidth;
    if (t.clientX < 24 || t.clientX > w - 24) return;
    const el = e.target; if (el.closest && el.closest("input,select,textarea,#player,#dock,.dd,#groups,#subs,#kbhelp")) return; if (hscroll(el)) return;
    sx = t.clientX; sy = t.clientY; st = Date.now(); ok = true; }, {passive: true});
  /* v2.51 (RYU 2026-11-23 "곧바로 안 넘어간다"): decide during the move, not at lift-off; looser limits (60px, 1s, 1.5× more sideways
     than down); change the bundle at once and only slide the new one in (no 150ms wait before it) */
  const fire = (dx) => { ok = false; window.SWIPED_AT = Date.now();
    try { const s = getSelection(); if (s && String(s).length) return; } catch (_) {}
    const b = document.querySelector(dx < 0 ? "#view .pn.nx" : "#view .pn.pv"); if (!b) return;
    b.click();
    const sh = document.getElementById("sheet"); if (!sh) return;
    sh.style.transition = "none"; sh.style.transform = "translateX(" + (dx < 0 ? 36 : -36) + "px)"; sh.style.opacity = ".4";
    requestAnimationFrame(() => requestAnimationFrame(() => { sh.style.transition = "transform .16s ease-out,opacity .16s"; sh.style.transform = ""; sh.style.opacity = ""; })); };
  const judge = (t, end) => { const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Date.now() - st > 1000) { ok = false; return; }
    if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) { ok = false; return; }   // a vertical scroll: leave it
    if (Math.abs(dx) >= 60 && Math.abs(dx) >= Math.abs(dy) * 1.5) fire(dx); else if (end) ok = false; };
  document.addEventListener("touchmove", e => { if (ok && e.touches.length === 1) judge(e.touches[0], false); }, {passive: true});
  document.addEventListener("touchend", e => { if (ok) judge(e.changedTouches[0], true); }, {passive: true});
  document.addEventListener("touchcancel", () => { ok = false; }, {passive: true});

})();

{ const $ = id => document.getElementById(id);
  const h = (tag, attrs) => { const el = document.createElement(tag); for (const k in attrs || {}) el.setAttribute(k, attrs[k]); return el; };
// v2.54 RYU: design A — sticky menu bar, PC hover glide, arrow buttons (same code as the hotel English app v1.51–v1.57)
// menu bar that stays at the top while reading down: now the shared part src/core/stick.js (2026-11-28)

// PC menu rows (glide after the mouse, arrow buttons, wheel): now the shared part src/core/menu.js (2026-11-28)
}

// 당겨서 새로고침 (RYU 2026-11-27): the shared part core/ptr.js
/* v3.29 RYU 2026-11-29 (A안, as JeyCampus): on PC and pad the key list is one ⌨ button in the play row; it opens the key help (same as ?) */
(function(){ const kb = document.getElementById("kbinfo"); if (!kb) return; kb.querySelectorAll(".kbbtn").forEach(x => x.remove());   // the saved last screen may already hold one
  const b = document.createElement("button"); b.type = "button"; b.className = "kbbtn"; b.title = "ປຸ່ມລັດ 키보드 단축키 (H)"; b.setAttribute("aria-label", "ປຸ່ມລັດ 키보드 단축키"); b.innerHTML = '<span class="kbi">⌨</span><span class="kc">H</span>';
  b.addEventListener("click", () => document.dispatchEvent(new KeyboardEvent("keydown", {key: "h", bubbles: true}))); kb.appendChild(b); })();

/* play row fit (RYU 2026-11-30, same as SpeakWorld v1.2.5): on PC/iPad, if the one row wraps, class "two" puts the play buttons on their own centred row (CSS) */
(() => { const c = document.getElementById("controls"), r = document.getElementById("ctlrep"); if (!c || !r || !window.ResizeObserver) return;
  const fit = () => { c.classList.remove("two"); if (innerWidth < 761 || c.hidden) return;
    const t = [...c.children].filter(e => e.offsetParent && e.offsetWidth).map(e => e.offsetTop);
    if (t.length && Math.max(...t) - Math.min(...t) > 8) c.classList.add("two"); };
  new ResizeObserver(() => requestAnimationFrame(fit)).observe(c.parentNode || c);
  new MutationObserver(() => requestAnimationFrame(fit)).observe(r, {childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"]});
  addEventListener("resize", fit); fit(); })();

/* v3.41.0 RYU 2026-12-01 (= SpeakWorld v1.21, JeyCampus v1.48): the elephant at the top right, on the next-lesson card and on the intro blinks now and then,
   curious and waiting: a quick close-open every 2.5–6.5 s, sometimes twice, and every 4th blink a small head tilt (.eletilt, app.css).
   Closed-eye pictures main-b / think-b are swapped in for ~0.13 s. Off with reduced motion and while the tab is hidden. */
/* RYU 2026-12-01 (= SpeakWorld v1.21.2): the eyes did not close on screen with a src swap; now a closed-eye twin picture lies over the mascot. Blink also with reduced motion, only the tilt stops */
(function(){const RM=matchMedia("(prefers-reduced-motion: reduce)");
 const Q="img.elehd,img.nxele,img.elep",RE=/img\/ele\/(main|think)\.webp$/,L=new WeakMap();
 /* each mascot gets a twin <img> with the closed eyes, laid exactly over it and kept painted at opacity .001, so showing it is instant (swapping src waited for the decode and the eyes often never closed on screen) */
 const twin=e=>{let t=L.get(e);if(t&&t.parentNode!==e.parentNode){t.remove();t=null}
  if(!t){t=document.createElement("img");t.className="eleb";t.alt="";t.setAttribute("aria-hidden","true");t.src=e.getAttribute("src").replace(/\.webp$/,"-b.webp");e.after(t);L.set(e,t)}
  const cs=getComputedStyle(e);Object.assign(t.style,{left:e.offsetLeft+"px",top:e.offsetTop+"px",width:cs.width,height:cs.height,filter:"none",/* v3.112.0: no second shadow at a blink */zIndex:cs.zIndex==="auto"?"":cs.zIndex});t.style.translate=e.style.translate||"";const a=e.getBoundingClientRect(),b=t.getBoundingClientRect();if(b.width){t.style.left=e.offsetLeft+a.x-b.x+"px";t.style.top=e.offsetTop+a.y-b.y+"px"}return t};
 const vis=()=>[...document.querySelectorAll(Q)].filter(e=>RE.test(e.getAttribute("src")||"")&&e.complete&&e.offsetParent);
 const shut=(els,ms)=>{const ts=els.map(twin).filter(t=>t.complete&&t.naturalWidth);ts.forEach(t=>t.classList.add("on"));setTimeout(()=>ts.forEach(t=>t.classList.remove("on")),ms)};
 const tilt=e=>{e.classList.remove("eletilt");void e.offsetWidth;e.classList.add("eletilt")};
 let n=0;const tick=()=>{setTimeout(tick,2500+Math.random()*4000);if(document.hidden)return;const els=vis();if(!els.length)return;n++;
  els.forEach(twin);/* first round only makes the twins (they load and decode), later rounds blink */
  if(n<2)return;
  if(n%4===0&&!RM.matches)els.forEach(e=>{tilt(e);tilt(L.get(e))});
  shut(els,140+Math.random()*40);if(Math.random()<.25)setTimeout(()=>shut(vis(),120),300)};
 setTimeout(tick,600);
 /* v3.112.0 RYU 2026-12-08 (= SpeakWorld v1.114.0–v1.116.0): on the intro, the mascot
    - blinks and hops (깡총) twice under the mouse; a click or a finger tap → hop + "안녕하세요!" in a cute child's voice (img/ele/hi-ko.mp3:
      Edge TTS ko-KR-SunHiNeural pitched up ×1.26 with ffmpeg) with a speech bubble; the hop plays even with "reduce motion" on (user-triggered, RYU's PC has it on)
    - can be dragged sideways along the settings card under it (mouse on PC, finger on the pad), with the CSS translate property (the hop animates transform);
      the place is remembered on this device (share of the range, per layout), window.elePlace() puts it back after each intro render */
 const IQ=/img\/ele\/[a-z]+\.webp$/;
 const hop=ev=>{if(ev.type==="pointerover"&&ev.pointerType!=="mouse")return;const e=ev.target;if(!(e instanceof HTMLImageElement)||!e.closest("#intro")||!IQ.test(e.getAttribute("src")||"")||e.classList.contains("elejump"))return;
  const t=RE.test(e.getAttribute("src"))?twin(e):null;
  if(t&&t.complete&&t.naturalWidth){t.classList.add("on");setTimeout(()=>t.classList.remove("on"),150);setTimeout(()=>{t.classList.add("on");setTimeout(()=>t.classList.remove("on"),120)},330)}
  [e,t].forEach(x=>{if(!x)return;x.classList.remove("eletilt","elejump");void x.offsetWidth;x.classList.add("elejump")});
  setTimeout(()=>[e,t].forEach(x=>x&&x.classList.remove("elejump")),1020)};
 document.addEventListener("pointerover",hop);
 let dragged=0;const PK="kao-elepos",pget=()=>{try{return JSON.parse(localStorage.getItem(PK))||{}}catch(_){return {}}};
 const area=e=>{const par=e.parentElement,R=x=>x&&x.getBoundingClientRect();e.style.translate="";const a=R(e),z=a.width/e.offsetWidth||1;
  const card=par.matches(".duo")?par.lastElementChild:par.querySelector(".pass");if(!card)return null;const c=R(card);
  return {a,z,lo:c.left,hi:c.right,k:e.closest("#intro.T")?"T":"D"}};
 const setX=(e,px)=>{e.style.translate=px?px+"px 0":"";const t=L.get(e);if(t)t.style.translate=e.style.translate};
 window.elePlace=()=>{const e=document.querySelector("#intro img.elep");if(!e||!e.offsetParent)return;const A=area(e);if(!A)return;const f=pget()[A.k];if(f==null)return;
  const span=A.hi-A.lo-A.a.width;if(span>0)setX(e,(A.lo+f*span-A.a.left)/A.z)};
 document.addEventListener("pointerdown",ev=>{if(ev.pointerType==="mouse"&&ev.button!==0)return;const e=ev.target;if(!(e instanceof HTMLImageElement)||!e.classList.contains("elep")||!e.closest("#intro"))return;
  const cur=e.style.translate,A=area(e);e.style.translate=cur;if(!A)return;const tx0=parseFloat((cur||"0").split(" ")[0])||0,base=A.a.left,span=A.hi-A.lo-A.a.width;
  ev.preventDefault();const x0=ev.clientX;let moved=false,last=tx0;
  try{e.setPointerCapture(ev.pointerId)}catch(_){}
  const mv=m=>{const dx=m.clientX-x0;if(!moved&&Math.abs(dx)<6)return;moved=true;const left=Math.min(A.hi-A.a.width,Math.max(A.lo,base+tx0*A.z+dx));last=(left-base)/A.z;setX(e,last)};
  const up=()=>{e.removeEventListener("pointermove",mv);e.removeEventListener("pointerup",up);e.removeEventListener("pointercancel",up);
   if(moved){dragged=Date.now();if(span>0){const r=pget();r[A.k]=Math.round(1000*(base+last*A.z-A.lo)/span)/1000;try{localStorage.setItem(PK,JSON.stringify(r))}catch(_){}}}};
  e.addEventListener("pointermove",mv);e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up)});
 let hiA=null;
 document.addEventListener("click",ev=>{const e=ev.target;if(!(e instanceof HTMLImageElement)||!e.closest("#intro")||!IQ.test(e.getAttribute("src")||""))return;
  if(Date.now()-dragged<400)return;
  e.classList.remove("elejump");hop({type:"click",target:e});
  try{if(hiA)hiA.pause();hiA=new Audio("img/ele/hi-ko.mp3");hiA.setAttribute("playsinline","");const p=hiA.play();if(p&&p.catch)p.catch(()=>{})}catch(_){}
  let par=e.parentElement;while(par&&par.id!=="intro"){const ps=getComputedStyle(par);if(ps.display!=="contents"&&ps.position!=="static")break;par=par.parentElement}
  if(!par)return;document.querySelectorAll("#intro .elehi").forEach(b=>b.remove());
  const b=document.createElement("div");b.className="elehi";b.setAttribute("aria-hidden","true");b.innerHTML='<b lang="ko">안녕하세요!</b><small lang="lo">ອັນນີຍອງຮາເສໂຢ</small>';par.appendChild(b);
  const a=e.getBoundingClientRect(),q=par.getBoundingClientRect(),z=q.width/par.offsetWidth||1;b.style.left=((a.left-q.left+a.width/2)/z-par.clientLeft+par.scrollLeft)+"px";b.style.top=((a.top-q.top)/z-par.clientTop+par.scrollTop)+"px";
  setTimeout(()=>{b.classList.add("out");setTimeout(()=>b.remove(),300)},1900)})})();
/* header subtitle bottom = app name bottom (= SpeakWorld v1.70.3): the last line box of each text is measured with a Range, and the
   difference (in unzoomed px) goes to --hd-dy on .hdsub (core design §57); again after the fonts load and on resize */
(() => { const fix = () => { const b = document.querySelector("header .eyebrow .lt b"), s = document.querySelector("header .eyebrow .hdsub"); if (!b || !s) return;
    s.style.removeProperty("--hd-dy"); if (getComputedStyle(s).display === "none") return;
    const bot = e => { const r = document.createRange(); r.selectNodeContents(e); const x = r.getClientRects(); return x.length ? x[x.length - 1].bottom : 0; };
    const k = s.getBoundingClientRect().height / (s.offsetHeight || 1) || 1, d = (bot(b) - bot(s)) / k;
    if (Math.abs(d) >= .5) s.style.setProperty("--hd-dy", d.toFixed(1) + "px"); };
  let t; fix(); if (document.fonts) document.fonts.ready.then(fix); addEventListener("resize", () => { clearTimeout(t); t = setTimeout(fix, 150); }); })();
