/* v3.115.0 (RYU 2026-12-12 "jey 의 … 검색/번역 … KAO에 이식"): 번역 page and the 찾기 · 번역 cards, = JeyCampus v1.99.0–v1.147.0 (src/app.js there).
   Core xlate (src/xlate.js, copied unchanged from JeyCampus / SpeakWorld). Lao first, Korean second; app sentences first (Korean voice, link to
   the lesson), then machine translation and voice from SpeakWorld's server (https://speakworld.pages.dev/api/tr, /api/tts; phasakao.pages.dev is in
   its CORS list). Opened by the 번역 button in the search box, the dock 🔍 and #tr. Counted in PhasaKAO's own stats sheet (event tr, ?tr=1).
   Labels: Lao from JeyCampus src/i18n/lo/ui.tsv. Spliced inside the app IIFE by build.js (sees render, query, cache, go …). */
const LOX = {"Translate": "ແປພາສາ", "Search": "ຊອກຫາ", "Others": "ອື່ນໆ", "Words": "ຄຳສັບ", "Sentences": "ປະໂຫຍກ", "Tap a row to open its lesson": "ກົດແຖວໃດໜຶ່ງເພື່ອເປີດບົດຮຽນນັ້ນ",
  "Go to lesson": "ໄປບົດຮຽນ", "{n} more in this lesson": "ອີກ {n} ໃນບົດນີ້", "{n} more": "ອີກ {n}", "Find words and sentences you learned, in Korean or your language.": "ຊອກຫາຄຳສັບ ແລະ ປະໂຫຍກທີ່ເຄີຍຮຽນ ເປັນພາສາເກົາຫຼີ ຫຼື ພາສາລາວ.",
  "Anything not in the app becomes a machine translation.": "ສິ່ງທີ່ບໍ່ມີໃນແອັບ ຈະແປດ້ວຍເຄື່ອງ.", "Translated so far": "ແປແລ້ວທັງໝົດ", "this month": "ເດືອນນີ້", "Listen": "ຟັງ",
  "Sentences from the app first; if there is none, a machine translation.": "ຊອກຫາປະໂຫຍກໃນແອັບກ່ອນ; ຖ້າບໍ່ມີ ຈະແປດ້ວຍເຄື່ອງ.", "Swap languages": "ສະລັບພາສາ", "Clear": "ລຶບ", "Speak": "ເວົ້າ",
  "Type what you want to say": "ພິມສິ່ງທີ່ຢາກເວົ້າ", "Translating…": "ກຳລັງແປ…", "The translation shows here": "ຄຳແປຈະສະແດງຢູ່ບ່ອນນີ້", "machine translation": "ແປດ້ວຍເຄື່ອງ", "Back to {a}:": "ແປກັບຄືນ ({a}):",
  "Copy": "ສຳເນົາ", "Copied": "ສຳເນົາແລ້ວ", "Show it big": "ສະແດງໃຫ້ໃຫຍ່", "Big": "ໃຫຍ່", "Similar sentences in the app": "ປະໂຫຍກທີ່ຄ້າຍກັນໃນແອັບ", "with a native Korean voice": "ຟັງສຽງຄົນເກົາຫຼີແທ້",
  "No similar sentence in the app.": "ບໍ່ມີປະໂຫຍກທີ່ຄ້າຍກັນໃນແອັບ.", "Machine translation is not ready yet. Only the app's sentences show.": "ການແປດ້ວຍເຄື່ອງຍັງບໍ່ພ້ອມ. ສະແດງແຕ່ປະໂຫຍກໃນແອັບເທົ່ານັ້ນ.",
  "You are offline, so only the app's sentences show.": "ທ່ານບໍ່ໄດ້ເຊື່ອມຕໍ່ອິນເຕີເນັດ, ຈຶ່ງສະແດງແຕ່ປະໂຫຍກໃນແອັບ.", "The translation server does not answer. Please try again in a moment.": "ເຊີບເວີແປພາສາບໍ່ຕອບ. ກະລຸນາລອງໃໝ່ອີກຈັກໜ່ອຍ.",
  "{b} · show this to a Korean": "{b} · ສະແດງໃຫ້ຄົນເກົາຫຼີເບິ່ງ", "Get a reply": "ຮັບຄຳຕອບ", "Close": "ປິດ",
  "Machine translation can be wrong. For important things (hospital, safety) use the app's sentences above or check with a Korean. The text goes to the translation server and is not saved.": "ການແປດ້ວຍເຄື່ອງອາດຜິດໄດ້. ເລື່ອງສຳຄັນ (ໂຮງໝໍ, ຄວາມປອດໄພ) ໃຫ້ໃຊ້ປະໂຫຍກໃນແອັບຂ້າງເທິງ ຫຼື ຖາມຄົນເກົາຫຼີອີກຄັ້ງ. ຂໍ້ຄວາມຈະຖືກສົ່ງໄປເຊີບເວີແປພາສາ ແລະ ບໍ່ຖືກບັນທຶກໄວ້."};
const UL = t => LOX[t] || t;
/* search results (= JeyCampus v1.147.0 / SpeakWorld v1.155.x, RYU chose B + 기타): one lit card per lesson with 3+ hits, lessons with 1–2 hits in one 기타 card */
renderSearch = function(){
  const q = query.toLowerCase(), hits = [];
  for (const r of IDX) if (r[1].toLowerCase().includes(q) || (r[4] && r[4].includes(q))) hits.push({code: r[0], ko: r[1], lo: r[4] || "", pr: ""});
  for (const a of AREAS) for (const b of cache.get(a[0]) || []){
    if (!byCode.has(b.code)) continue;
    for (const it of items(b)) if (it.ko.toLowerCase().includes(q) || it.lo.toLowerCase().includes(q) || (it.pr || "").includes(q)) hits.push({code: b.code, ko: it.ko, lo: it.lo, pr: it.pr, id: it.id});
    if (hits.length > 80) break;
  }
  const pending = AREAS.some(a => !cache.has(a[0]));
  if (!hits.length) return [h("p", {class: "empty"}, pending ? T.searching : T.noHit)];
  const F = (t, o) => UL(t).replace(/\{(\w+)\}/g, (m, k) => o[k]), E = t => String(t).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const by = new Map(); hits.slice(0, 80).forEach(x => { if (!by.has(x.code)) by.set(x.code, {code: x.code, w: [], s: []}); by.get(x.code)[/~[wf]\d/.test(x.id || "") || !x.id ? "w" : "s"].push(x); });
  const n = g => g.w.length + g.s.length, gs = [...by.values()], big = gs.filter(g => n(g) > 2).sort((a, b) => n(b) - n(a)), etc = gs.filter(g => n(g) <= 2);
  const ttl = c => { const r = IDX[byCode.get(c)] || []; return [r[1] || "", r[4] || ""]; }, no = c => ordParts(c).join("");
  const pill = c => '<span class="srp"><span class="srn">' + no(c) + '</span><span class="srt ko">' + E(ttl(c)[0]) + '</span></span>';
  const row = (x, sent, p) => '<button type="button" class="srr' + (sent ? " sent" : "") + '" data-jgo="' + E(x.code) + '"><span class="srw"><span class="l ko">' + E(x.ko) + '</span><span class="sm">' + (x.pr ? '<span class="rd">' + E(x.pr) + '</span> · ' : "") + '<span class="sxm">' + E(x.lo) + '</span></span></span>' + (p ? pill(x.code) : "") + '</button>';
  const words = hits.filter(x => /~[wf]\d/.test(x.id || "")).length, SM = 5;
  let o = '<p class="srsum"><b class="ko">“' + E(query) + '”</b> · ' + UL("Words") + " " + words + " · " + UL("Sentences") + " " + (hits.length - words) + (hits.length >= 80 ? "+" : "") + '<span> · ' + E(UL("Tap a row to open its lesson")) + '</span></p>';
  for (const g of big){ const [, t] = ttl(g.code);
    o += '<div class="sxc srcard srg"><button type="button" class="sxh srgh" data-jgo="' + E(g.code) + '">' + pill(g.code) + (t ? '<span class="srsub">' + E(t) + '</span>' : "") + '<span class="srcnt">' + n(g) + '</span><span class="srgo">' + E(UL("Go to lesson")) + ' ›</span></button><div class="srl">' +
      g.w.map(x => row(x)).join("") + g.s.slice(0, SM).map(x => row(x, 1)).join("") + (g.s.length > SM ? '<button type="button" class="srmore" data-jgo="' + E(g.code) + '">' + E(F("{n} more in this lesson", {n: g.s.length - SM})) + ' ›</button>' : "") + '</div></div>'; }
  if (etc.length){ const rs = etc.sort((a, b) => no(a.code).localeCompare(no(b.code), undefined, {numeric: true})).flatMap(g => [...g.w.map(x => row(x, 0, 1)), ...g.s.map(x => row(x, 1, 1))]);
    o += '<div class="sxc srcard sretc"><div class="sxh"><span class="mgl ko">기타</span><span class="mgk">' + E(UL("Others")) + '</span><span class="srcnt">' + rs.length + '</span><span class="mgw ko" aria-hidden="true">기타</span></div><div class="srl">' + rs.slice(0, 10).join("") +
      (rs.length > 10 ? '<div class="srx" hidden>' + rs.slice(10).join("") + '</div><button type="button" class="srmore srall">' + E(F("{n} more", {n: rs.length - 10})) + ' ▾</button>' : "") + '</div></div>'; }
  const d = h("section", {class: "srw0"}); d.innerHTML = o; return [d];
};
document.addEventListener("click", e => { const t = e.target.closest && e.target.closest("#view .srw0 .srall,#view .srw0 [data-jgo]"); if (!t) return;
  if (t.classList.contains("srall")){ const x = t.previousElementSibling; if (x) x.hidden = false; t.remove(); return; }
  $("q").value = ""; query = ""; go(t.getAttribute("data-jgo")); });
/* while searching, the whole lesson head hides (= JeyCampus v1.112.0) */
{ const _r0 = render; render = function(){ document.documentElement.classList.toggle("qon", !!query); return _r0.apply(this, arguments); }; }
(function(){
  if (!window.XLATE) return; let XO = false; const R = document.documentElement, SRV = "https://speakworld.pages.dev";
  const NS = /[\s.,!?¿¡。、，！？…"'“”‘’·:;()\[\]\-—–~]+/g;
  const grams = t => { t = String(t || "").toLowerCase().replace(NS, ""); const a = new Set(); if (t.length === 1) a.add(t); for (let i = 0; i < t.length - 1; i++) a.add(t.slice(i, i + 2)); return a; };
  let IX = null, DF = null, NC = -1;
  function index(){ const n = [...cache.values()].reduce((t, l) => t + l.length, 0); if (IX && n === NC) return IX; NC = n; IX = []; DF = {k: new Map(), t: new Map()}; const seen = new Set();
    for (const list of cache.values()) for (const b of list){ if (b.info) continue;
      for (const it of items(b).concat((b.dl || []).map(d => ({ko: d[1], pr: "", lo: d[2]})))){ if (!it.ko || !it.lo || seen.has(it.ko)) continue; seen.add(it.ko);
        const x = {id: b.code, t: it.ko, rd: it.pr || "", m: String(it.lo), k: grams(it.ko), f: grams(it.lo)}; IX.push(x);
        for (const g of x.k) DF.k.set(g, (DF.k.get(g) || 0) + 1); for (const g of x.f) DF.t.set(g, (DF.t.get(g) || 0) + 1); } }
    return IX; }
  function find(q, c){ const ko = c === "ko", ix = index(), df = ko ? DF.k : DF.t, N = ix.length, qg = grams(q); if (!qg.size || !N) return [];
    const w = g => Math.log(1 + N / (1 + (df.get(g) || 0))); let tot = 0; for (const g of qg) tot += w(g); const r = [];
    for (const x of ix){ const s = ko ? x.k : x.f; let m = 0; for (const g of qg) if (s.has(g)) m += w(g); if (!m) continue; const cov = m / tot; if (cov < .25) continue; r.push([cov - Math.max(0, s.size - qg.size) * .004, x]); }
    r.sort((a, b) => b[0] - a[0]);
    return r.slice(0, 5).map(([, x]) => ({t: x.t, rd: x.rd, ko: x.m, id: x.id, where: x.id + " · " + ((IDX[byCode.get(x.id)] || [])[1] || "")})); }
  const SPK = ico("spk").outerHTML, escA = t => String(t).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  XLATE.init({a: {code: "lo", name: "ພາສາລາວ", tag: "LO", tts: "lo-LA"}, b: {code: "ko", name: "한국어", tag: "KO", tts: "ko-KR"},
    find, spk: t => '<button type="button" class="spk xl-jspk" data-say="' + escA(t) + '" aria-label="' + escA(UL("Listen")) + '">' + SPK + '</button>', go: id => 'data-xgo="' + escA(id) + '"',
    api: SRV + "/api/tr", voice: SRV + "/api/tts", log: o => { try { ST.log("tr", o.from + ">" + o.to, o.n, o.via); } catch (e) {} }, open: () => open(true),
    L: Object.fromEntries(Object.entries({title: "Translate", lead: "Sentences from the app first; if there is none, a machine translation.", swap: "Swap languages", clear: "Clear", mic: "Speak",
      ph: "Type what you want to say", wait: "Translating…", empty: "The translation shows here", mt: "machine translation", back: "Back to {a}:", listen: "Listen", copy: "Copy", copied: "Copied",
      big: "Show it big", bigS: "Big", same: "Similar sentences in the app", sameS: "with a native Korean voice", n: "{n}", none: "No similar sentence in the app.",
      nokey: "Machine translation is not ready yet. Only the app's sentences show.", off: "You are offline, so only the app's sentences show.", fail: "The translation server does not answer. Please try again in a moment.",
      show: "{b} · show this to a Korean", reply: "Get a reply", close: "Close", btn: "번역",
      note: "Machine translation can be wrong. For important things (hospital, safety) use the app's sentences above or check with a Korean. The text goes to the translation server and is not saved."}).map(([k, v]) => [k, UL(v)]))});
  function open(push){ try { stopPlay(); } catch (e) {} const kq = document.activeElement === $("q"); XO = true; query = ""; const q = $("q"); if (q) q.value = ""; R.classList.add("xlon"); render();
    if (push) try { history.pushState(null, "", "#tr"); } catch (e) {}
    { const m = document.querySelector("#app .menubox") || $("sheet"); if (m && !kq){ const y = m.getBoundingClientRect().top + scrollY - 8; if (Math.abs(scrollY - y) > 40 && scrollY > y) scrollTo({top: Math.max(0, y)}); } }
    if (kq){ const q = $("q"); if (q && document.activeElement !== q) q.focus(); } else if (matchMedia("(hover:hover) and (pointer:fine)").matches) setTimeout(() => XLATE.focus(), 60); }
  function close(){ if (!XO) return; XO = false; R.classList.remove("xlon"); }
  window.APP_LEAVE = () => { close(); try { history.replaceState(null, "", "#" + S.code); } catch (e) {} query = ""; const q = $("q"); if (q) q.value = ""; render(); };
  function trCount(v){ if (!STATS_URL) return; const CK = "pk-trc", fmt = n => Number(n || 0).toLocaleString("en-US");
    const put = d => { const p = v.querySelector(".xl-head p"); if (!p || !d || d.total == null) return; let e = v.querySelector(".xl-cnt"); if (!e){ e = document.createElement("p"); e.className = "xl-cnt"; p.after(e); }
      e.innerHTML = UL("Translated so far") + " <b>" + fmt(d.total) + "</b> · " + UL("this month") + " <b>" + fmt(d.month) + "</b>"; };
    let old = null; try { old = JSON.parse(localStorage.getItem(CK) || "null"); } catch (e) {} if (old) put(old);
    fetch(STATS_URL + "?tr=1", {cache: "no-store"}).then(r => r.json()).then(d => { if (d && d.total != null){ try { localStorage.setItem(CK, JSON.stringify(d)); } catch (e) {} put(d); } }).catch(() => {}); }
  const _r = render; render = function(){ if (!XO) return _r(); try { bootDone(); } catch (e) {} $("band").hidden = true; $("controls").hidden = true; const v = $("view"); if (!v.querySelector(".xl")){ XLATE.mount(v); trCount(v); } };
  document.addEventListener("click", e => { const t = e.target.closest && e.target.closest(".xl-jspk,[data-xgo]"); if (!t) return;
    if (t.classList.contains("xl-jspk")){ e.preventDefault(); playSingle(t); return; }
    const c = t.getAttribute("data-xgo"); const big = document.querySelector(".xl-big"); if (big) big.remove(); close(); go(c); });
  document.addEventListener("input", e => { if (XO && e.target && e.target.id === "q"){ close(); history.replaceState(null, "", "#" + S.code); } }, true);
  /* Search card (#sqhost box) + Translate card (#view .xl) with lit section heads: Korean title big + Lao small + faint Korean watermark (= JeyCampus v1.147.0) */
  (function(){ const hd = (ko, sm) => '<div class="sxh"><span class="mgl ko">' + ko + '</span><span class="mgk">' + escA(sm) + '</span><span class="mgw ko" aria-hidden="true">' + ko + '</span></div>';
    const wS = () => { const hst = document.getElementById("sqhost"); if (!hst || hst.querySelector(".sxc")) return; const box = hst.querySelector(".sqbox"); if (!box) return;
      const c = document.createElement("div"); c.className = "sxc sxs"; c.innerHTML = hd("찾기", UL("Search")) + '<div class="sxb"><p class="sxp">' + escA(UL("Find words and sentences you learned, in Korean or your language.")) + '</p></div>';
      box.parentNode.insertBefore(c, box); c.querySelector(".sxb").appendChild(box); };
    const wT = () => { const x = document.querySelector("#view .xl"); if (!x) return; let c = x.querySelector(".sxt");
      if (!c){ const pr = x.querySelector(".xl-head .xl-pair"); if (!pr) return; c = document.createElement("div"); c.className = "sxc sxt";
        c.innerHTML = hd("번역", UL("Translate")) + '<div class="sxb"><p class="sxp">' + escA(UL("Anything not in the app becomes a machine translation.")) + '<span class="sxn"></span></p></div>';
        c.querySelector(".sxh").appendChild(pr); const bd = c.querySelector(".sxb"); [...x.children].forEach(e => { if (!e.classList.contains("xl-head")) bd.appendChild(e); }); x.appendChild(c); }
      const nn = x.querySelector(".xl-head .xl-cnt"); if (nn){ c.querySelector(".sxn").innerHTML = " " + nn.innerHTML; nn.remove(); } };
    const go2 = () => { wS(); wT(); };
    try { new MutationObserver(go2).observe($("view"), {childList: true, subtree: true}); } catch (e) {}
    try { new MutationObserver(go2).observe($("sheet") || document.body, {childList: true}); } catch (e) {} go2(); setTimeout(go2, 800); })();
  document.addEventListener("keydown", e => { if (XO && e.key === "Escape"){ const b = document.querySelector(".xl-big"); if (b) b.remove(); } }, true);
  addEventListener("hashchange", () => { const tr = location.hash === "#tr"; if (tr && !XO) open(false); else if (!tr && XO){ close(); render(); } });
  (function dkSearch(n){ const hm = document.querySelector("#dock .dkhome"); if (!hm){ if (n < 40) setTimeout(() => dkSearch(n + 1), 250); return; } if (hm.parentNode.querySelector(".dksrch")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "dksrch"; b.setAttribute("aria-label", UL("Translate")); b.title = UL("Translate");
    b.innerHTML = '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>';
    b.onclick = () => { if (XO){ try { XLATE.focus(); } catch (e) {} return; } XLATE.open(); }; hm.after(b); })(0);
  document.addEventListener("click", e => { if (!XO) return; const t = e.target.closest && e.target.closest("#dock .dkgo,#dock .dkgo1,#dock .dkch,#dock .dkmp"); if (t){ close(); try { history.replaceState(null, "", "#" + S.code); } catch (er) {} render(); } }, true);
  XLATE.button(document.querySelector("label.search"));
  if (location.hash === "#tr") open(false);
})();
