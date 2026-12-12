/* PhasaKAO intro page (v2.81, RYU 2026-11-27): the approved mockup (project folder kor-app/mockup/intro/), built like the
   JeyCampus intro (kor-app-en src/intro.js) but with no video and no language picker: Lao text with Korean beside it.
   Shown when the app opens without a lesson link, once per visit; a refresh keeps whichever screen was showing.
   The playback choices are written straight into the app's saved state (window.PK.S, from src/app.js). */
(function(){
"use strict";
const PK = window.PK; if (!PK) return;
const S = PK.S, URL_APP = "phasakao.pages.dev";
/* the app's 10 menus: [code, tile text, Korean name, Lao name] (src/meta.js) */
const MENUS = [["K2","안녕","기초회화","ສົນທະນາພື້ນຖານ"],["K1","가나","문자학습","ຕົວອັກສອນ"],["K6","은는","문장규칙","ໄວຍາກອນ"],["K7","단어","어휘","ຄຳສັບ"],["LS","듣기","듣기연습","ຝຶກຟັງ"],["TP","TOPIK","TOPIK","ສອບເສັງ TOPIK"],
  ["K4","학교","대학 생활","ຊີວິດມະຫາວິທະຍາໄລ"],["K3","회사","직장 생활","ບ່ອນເຮັດວຽກ"],["KR","한국","대한민국","ປະເທດເກົາຫຼີ"],["HP","?","도움말","ຄູ່ມື"]];
const LEARN = 6;
const x = {
 hello:"ສະບາຍດີ! 안녕하세요!", losub:"ຮຽນພາສາເກົາຫຼີຕາມຫົວຂໍ້ ງ່າຍໆ ທຸກມື້",
 lead:"ຮຽນການສົນທະນາ, ຕົວອັກສອນ, ໄວຍາກອນ, ຄຳສັບ, ການຟັງ ແລະ TOPIK ດ້ວຍສຽງເກົາຫຼີ ແລະ ຄຳອະທິບາຍເປັນພາສາລາວ, ພ້ອມຊີວິດມະຫາວິທະຍາໄລ, ບ່ອນເຮັດວຽກ ແລະ ປະເທດເກົາຫຼີ.",
 st:["ບົດ","ຄຳສັບ","ປະໂຫຍກ","ຜູ້ຮຽນ"], free:"ຟຣີ",
 s1:"ຕັ້ງຄ່າການຟັງ", s1n:"ປ່ຽນໄດ້ທຸກເວລາໃນບົດຮຽນ. ແອັບຈື່ໄວ້ໃຫ້.",
 pass:"ການຕັ້ງຄ່າການຮຽນຂອງຂ້ອຍ", rep:"ຫຼິ້ນຊ້ຳແຕ່ລະປະໂຫຍກ", spd:"ຄວາມໄວ", vol:"ລະດັບສຽງ", voice:"ຟັງຄວາມໝາຍເປັນພາສາລາວ", voiceN:"ເກົາຫຼີ → ລາວ → ເກົາຫຼີ",
 theme:"ໜ້າຈໍ", th:["ອັດຕະໂນມັດ","ແຈ້ງ","ມືດ"], fz:"ຂະໜາດຕົວໜັງສື", listen:"ຟັງຕົວຢ່າງ",
 start:"ເລີ່ມຮຽນ", how:"ວິທີໃຊ້",
 s2:"ຮຽນແນວໃດ", s2n:"ທຸກບົດມີ 3 ຂັ້ນ.", h3:[["ຟັງ","듣기","main"],["ເວົ້າຕາມ","따라 말하기","happy"],["ທົດສອບ","퀴즈","think"]], h3k:["S","W","Q"],
 inside:"ມີຫຍັງແດ່", learn:"ຮຽນພາສາເກົາຫຼີ", live:"ຊີວິດໃນເກົາຫຼີ",
 it:"ເພີ່ມ PhasaKAO ໃສ່ໜ້າຈໍຫຼັກ", itn:"ໃຊ້ໄດ້ຄືແອັບ: ເປີດເຕັມຈໍ ແລະ ໃຊ້ໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ ຫຼັງຈາກບັນທຶກສຽງແລ້ວ. ບໍ່ຕ້ອງໃຊ້ App Store.", det:"ເບິ່ງຄືເຈົ້າກຳລັງໃຊ້",
 dlt:"ດາວໂຫຼດ", dla:"ຕິດຕັ້ງແອັບ", dlad:"ເປີດເຕັມຈໍຄືແອັບທົ່ວໄປ.", inst:"ຕິດຕັ້ງ", seehow:"ເບິ່ງວິທີ",
 dlv:"ບັນທຶກສຽງທັງໝົດ", dlvd:"ສຽງເກົາຫຼີ + ສຽງລາວ ສຳລັບໃຊ້ໂດຍບໍ່ມີອິນເຕີເນັດ. ໃຊ້ Wi‑Fi.", save:"ບັນທຶກ",
 dlp:"ໂປສເຕີສຳລັບແບ່ງປັນ", dlpd:"ບອກໝູ່ກ່ຽວກັບ PhasaKAO.", dl:"ດາວໂຫຼດ",
 qr:"ເປີດໃນໂທລະສັບ", qrd:"ສະແກນດ້ວຍກ້ອງໂທລະສັບ.", copy:"ສຳເນົາ", copied:"ສຳເນົາທີ່ຢູ່ແລ້ວ",
 foot:"ຟຣີ ສຳລັບຄົນລາວທຸກຄົນທີ່ຮຽນພາສາເກົາຫຼີ.",
 steps:{ios:["ເປີດໜ້ານີ້ໃນ Safari.","ແຕະປຸ່ມແບ່ງປັນ {share} ຢູ່ລຸ່ມ.","ເລື່ອນລົງ ແລ້ວເລືອກ “Add to Home Screen”.","ແຕະ “Add”. PhasaKAO ຢູ່ໜ້າຈໍຫຼັກແລ້ວ."],
  android:["ແຕະ “ຕິດຕັ້ງ” ຢູ່ລຸ່ມນີ້.","ບໍ່ເຫັນບໍ? ເປີດເມນູ {dots} ຂອງ Chrome ແລ້ວເລືອກ “Install app”.","ແຕະ “Install”, ແລ້ວເປີດ PhasaKAO ຈາກໜ້າຈໍຫຼັກ."],
  ipad:["ເປີດໜ້ານີ້ໃນ Safari.","ແຕະປຸ່ມແບ່ງປັນ {share} ຢູ່ເທິງເບື້ອງຂວາ.","ເລືອກ “Add to Home Screen”, ແລ້ວ “Add”."],
  chrome:["ໃນ Chrome ຫຼື Edge, ຄລິກໄອຄອນຕິດຕັ້ງ {inst} ຢູ່ທ້າຍແຖບທີ່ຢູ່.","ຄລິກ “Install”. PhasaKAO ຈະເປີດໃນໜ້າຕ່າງຂອງມັນເອງ ແລະ ມີທາງລັດໃນ desktop."],
  safari:["ໃນ Safari ຂອງ Mac, ເປີດເມນູ File.","ເລືອກ “Add to Dock”, ແລ້ວ “Add”."]}
};
const KO = {s1:"재생 설정",s2:"공부 방법",inside:"메뉴",rep:"반복 횟수",spd:"재생 속도",voice:"라오어 음성",theme:"화면",fz:"글자 크기",pass:"학습 설정",start:"시작하기",how:"사용법"};
const ICON = {
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
 stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>',
 inst:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M12 8v6M9 11l3 3 3-3"/></svg>',
 dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
 audio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="7" y="3" width="10" height="18" rx="2.5"/></svg>',
 pc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/></svg>'
};

/* the device: install steps for it are shown first */
const ua = navigator.userAgent || "";
const isIPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const REAL = isIPad ? "ipad" : /iPhone|iPod/.test(ua) ? "ios" : /Android/.test(ua) ? (/Mobile/.test(ua) ? "android" : "atab") : /Mac/.test(ua) ? "mac" : "pc";
const os = {phone: REAL === "android" ? "android" : "ios", pad: REAL === "atab" ? "atab" : "ipad", pc: REAL === "mac" ? "safari" : "chrome"};
const standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
let bip = null;   // Chrome/Edge/Android install prompt
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); bip = e; });

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kb = s => esc(s).replace(/\{(share|inst|dots)\}/g, (m, k) => '<span class="kbd">' + ICON[k] + '</span>');
const fmt = n => Number(n).toLocaleString("en-US");
const rep = () => String(S.rep || 2), rate = () => String(S.rate || 1), voice = () => S.sayLo !== false, theme = () => S.theme || "auto", fz = () => S.fz || 1;
function isDark(){ const th = theme(); if (th === "dark") return true; if (th === "light") return false; return !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches); }
function devOf(){ const w = window.innerWidth; return w < 700 ? "phone" : w < 1100 ? "pad" : "pc"; }

/* v3.104.0 (RYU 2026-12-07 "KAO 에도 한국 이미지 + 태극기", = SpeakWorld v1.105.x / Jey v1.123.0): Korea photo (경복궁) in a rounded
   square + round Taegukgi at its bottom-right beside the title. Phone: right end; iPad/PC: left of the title. */
function hIcon(){ return `<span class="hico" aria-hidden="true"><img src="img/country/ko.jpg" alt=""><i class="hflg"><img src="img/flag/ko.svg" alt=""></i></span>`; }
function heroCopy(){ return `
  <div class="hid"><div class="hidt"><h1 class="ko">한국어 배우기</h1>
  <p class="losub">${esc(x.losub)}</p></div>${hIcon()}</div>
  <p class="lead">${esc(x.lead)}</p>
  <div class="stats"><div><b>${fmt(PK.nLessons)}</b><span>${x.st[0]}</span></div><div><b>${fmt(PK.nWords)}</b><span>${x.st[1]}</span></div><div><b>${fmt(PK.nSents)}</b><span>${x.st[2]}</span></div><div${learners() ? "" : " hidden"}><b data-learners>${learners()}</b><span>${x.st[3]}</span></div></div>`; }

/* RYU 2026-11-28: "메뉴" out, "학습자" last = devices counted by the anonymous stats (same number as 도움말 > 통계), from the saved copy at once, then refreshed once per visit */
let LRN = null, LRNF = false;
const lfmt = n => Number(n).toLocaleString("en-US");
function learners(){ if (LRN == null){ try { const d = JSON.parse(localStorage.getItem("kolearn-lo-statspage") || "null"); if (d && d.totals && d.totals.devices) LRN = +d.totals.devices; } catch (e) {} getLearners(); } return LRN ? lfmt(LRN) : ""; }   // v3.50.1 (RYU 2026-12-02, = JeyCampus v1.55.0): unknown → the box is hidden, not "–"
function getLearners(){ if (LRNF) return; LRNF = true; try { if (typeof STATS_URL === "undefined" || !STATS_URL || !navigator.onLine) return;
  fetch(STATS_URL + "?stats=1", {cache: "no-store"}).then(r => r.json()).then(d => { if (!d || !d.totals) return; try { localStorage.setItem("kolearn-lo-statspage", JSON.stringify(d)); } catch (e) {}
    if (d.totals.devices){ LRN = +d.totals.devices; document.querySelectorAll("#intro [data-learners]").forEach(b => { b.textContent = lfmt(LRN); if (b.parentElement) b.parentElement.hidden = false; }); } }).catch(() => {}); } catch (e) {} }
function brand(){ return `<div class="brand"><img src="icon-192.png" alt=""><div><b>PhasaKAO</b><span>ພາສາເກົາຫຼີ</span></div></div>`; }
function free(){ return `<span class="freepill lpill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>ລາວ → 한국어</span>`; }   /* RYU 2026-12-08 chose A: language pill (was ຟຣີ) */
/* RYU 2026-12-05 "제목 아이콘 & 기호": on iPad the 공부 방법 card beside the settings card gets the same pale band + icon box, the menu title the "|" bar */
const BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5h-6A1.5 1.5 0 0 1 2 16z"/><path d="M22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5z"/></svg>';
function step(n, k, note){ return `<div class="sh">${n ? `<span class="n">${n}</span>` : ""}<div><h2>${esc(x[k])} <span class="kosub">${KO[k]}</span></h2>${note ? `<p>${esc(x[note])}</p>` : ""}</div></div>`; }
function seg(name, opts, cur, cls){ return `<div class="seg${cls ? " " + cls : ""}" role="group">${opts.map(([v, l]) => `<button type="button" data-${name}="${v}" class="${String(v) === String(cur) ? "on" : ""}" aria-pressed="${String(v) === String(cur)}">${esc(l)}</button>`).join("")}</div>`; }
function pass(withCta){
  return `<div class="pass">
  <div class="passhead"><span class="ph pgear" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></span><div><div class="pn">${esc(x.pass)}<small>${KO.pass}</small></div></div></div>
  <div class="scarf"></div>
  <div class="passbody">
   <div class="row"><div class="lab">${esc(x.rep)}<small>${KO.rep}</small></div>${seg("rep", [1,2,3,4,5,0].map(n => [n, n ? n + "×" : "∞"]), rep())}</div>
   <div class="row full"><div class="rate"><div class="lab">${esc(x.spd)}<small>${KO.spd}</small></div><div class="rtrack"><input type="range" min="0.7" max="2" step="0.1" value="${rate()}" data-rate aria-label="${esc(x.spd)}"><div class="ticks" aria-hidden="true">${[0.7, 1, 1.5, 2].map(v => `<span style="left:${((v - 0.7) / 1.3 * 100).toFixed(2)}%">${v.toFixed(1)}</span>`).join("")}</div></div><output>×${(+rate()).toFixed(1)}</output></div></div>
   <div class="row full">${window.AVOL && AVOL.row ? AVOL.row(x.vol) : ""}</div>
   <div class="row"><div class="lab">${esc(x.voice)}<small>${KO.voice} · ${esc(x.voiceN)}</small></div><button type="button" class="sw${voice() ? " on" : ""}" data-voice role="switch" aria-checked="${voice()}" aria-label="${esc(x.voice)}"></button></div>
   <div class="sample"><button type="button" class="play" data-act="sample" aria-label="${esc(x.listen)}">${playing ? ICON.stop : ICON.play}</button><div><div class="s1">${SAMPLE_KO}</div><div class="s2">${esc(SAMPLE_LO)}</div></div></div>
   <div class="row"><div class="lab">${esc(x.theme)}<small>${KO.theme}</small></div>${seg("theme", [["auto", x.th[0]], ["light", x.th[1]], ["dark", x.th[2]]], theme(), "txt")}</div>
   <div class="row"><div class="lab">${esc(x.fz)}<small>${KO.fz}</small></div>${seg("fz", [[0.9, "A−"], [1, "A"], [1.15, "A+"], [1.3, "A++"]], fz())}</div>
  </div>
  ${withCta ? `<div class="passcta">${cta()}</div>` : ""}
 </div>`; }
function how3(){ return `<div class="how3">${x.h3.map((h, i) => `<div class="hstep"><span class="k">${x.h3k[i]}</span><img src="img/ele/${h[2]}.webp" alt=""><b>${esc(h[0])}</b><small>${h[1]}</small></div>`).join("")}</div>`; }
function menus(){ const tile = (m, i) => `<button type="button" class="mt${i >= LEARN ? " live" : ""}" data-area="${m[0]}"><span class="g"${m[1].length > 3 ? ' style="font-size:.6em"' : ""}>${m[1]}</span><span class="t"><b>${esc(m[3])}</b><small>${m[2]}</small></span></button>`;
  return `<div class="menus" data-r="${MENUS.length % 3}"><div class="mgl">${esc(x.learn)} <span class="ko">공부</span></div>${MENUS.slice(0, LEARN).map(tile).join("")}<div class="mgl">${esc(x.live)} <span class="ko">생활</span></div>${MENUS.slice(LEARN).map((m, i) => tile(m, i + LEARN)).join("")}</div>`; }
function osTabs(dev){ const o = dev === "phone" ? [["ios","iPhone"],["android","Android"]] : dev === "pad" ? [["ipad","iPad"],["atab","Android"]] : [["chrome","Chrome · Edge"],["safari","Mac Safari"]];
  return `<div class="otabs" role="group">${o.map(([k, l]) => `<button type="button" data-os="${dev}:${k}" class="${os[dev] === k ? "on" : ""}">${l}</button>`).join("")}</div>`; }
function steps(dev){ const k = os[dev] === "atab" ? "android" : os[dev]; return `<ol class="steps">${x.steps[k].map(s => `<li><span>${kb(s)}</span></li>`).join("")}</ol>` + (k === "ipad" || isIPad ? IPTIP : ""); }
/* v3.84.1 (RYU 2026-12-04, as SpeakWorld v1.71.5): on iPad the top edge of the page looks blurred (iPadOS 26 draws it; a web app cannot
   turn it off). The iPad setting Reduce Transparency removes it completely (RYU checked), so the iPad steps end with this tip (also on a real iPad in the PC layout). */
const IPTIP = `<p class="iptip"><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg></i><span>ຖ້າດ້ານເທິງຂອງໜ້າຈໍ iPad ເບິ່ງມົວ: Settings → Accessibility → Display & Text Size → Reduce Transparency (ເປີດ).</span></p>`;
function detectChip(dev){ const name = {phone:{ios:"iPhone · Safari",android:"Android · Chrome"},pad:{ipad:"iPad · Safari",atab:"Android tablet"},pc:{chrome:"PC · Chrome/Edge",safari:"Mac · Safari"}}[dev][os[dev]];
  return `<span class="detect"><i>${dev === "pc" ? ICON.pc : ICON.phone}</i>${esc(x.det)}: <b>${name}</b></span>`; }
function downloads(dev){ const ios = (dev === "phone" && os.phone === "ios") || (dev === "pad" && os.pad === "ipad") || (dev === "pc" && os.pc === "safari");
  const db = document.getElementById("dlbox"), hasAudio = !!document.getElementById("dlAll") && !(db && db.hidden);
  return `<div class="dls">
   <div class="dl"><span class="ic"><img src="icon-192.png" alt=""></span><span class="tx"><b>${esc(x.dla)}</b><small>${esc(x.dlad)}</small></span>${standalone ? '<span class="go ok" aria-label="설치됨">✓</span>' : `<button type="button" class="go y" data-act="${ios ? "how" : "install"}">${esc(x.inst)}</button>`}</div>
   ${hasAudio ? `<div class="dl"><span class="ic">${ICON.audio}</span><span class="tx"><b>${esc(x.dlv)}</b><small>${esc(x.dlvd)}</small><small class="dlmsg" data-dlmsg></small></span><button type="button" class="go" data-act="audio">${esc(x.save)}</button></div>` : ""}
   <div class="dl"><span class="ic"><img class="pst" src="img/help/poster-lo.webp?v=3109" alt=""></span><span class="tx"><b>${esc(x.dlp)}</b><small>${esc(x.dlpd)}</small></span><a class="go" href="img/help/poster-lo.webp?v=3109" download="PhasaKAO-poster.webp">${esc(x.dl)}</a></div>
  </div>`; }
/* v3.92.0 RYU 2026-12-05 "설치 방법 글씨들이 산만하게 흩어진 느낌, 그룹핑" (= SpeakWorld v1.87.0): the install area = cards with the same pale
   top band + icon box as the language/settings cards: home screen (device, OS tabs, steps) · open on your phone (PC: QR + address) ·
   downloads (one card, rows split by hairlines; address last on phone/iPad). CSS end of intro.css. */
function igrp(cls, ico, t, sub, body){ return `<section class="ig ${cls}"><div class="igh"><span class="igi">${ico}</span><div><h3>${t}</h3>${sub ? `<p>${sub}</p>` : ""}</div></div><div class="igb">${body}</div></section>`; }
/* v3.98.2 (RYU 2026-12-07 "PC인데 세로 화면에서는 iPad 잡힌다", = SpeakWorld v1.99.2): the install steps follow the real device (REAL, from the
   browser's own name + touch points), not the window width; the width only picks the page layout. */
const RDEV = REAL === "ios" || REAL === "android" ? "phone" : REAL === "ipad" || REAL === "atab" ? "pad" : "pc";
function instBox(dev){ const pc = dev === "pc", d = RDEV;
  return `<div class="inst igrid">${igrp("igs", ICON.inst, esc(x.it), "홈 화면에 설치", detectChip(d) + osTabs(d) + steps(d))}${pc ? igrp("igq", ICON.phone, esc(x.qr), "휴대폰으로 열기", `<div class="qrbox"><img src="img/qr.svg" alt="QR ${URL_APP}"></div>${addr()}`) : ""}${igrp("igd", ICON.audio, esc(x.dlt), "내려받기", downloads(d) + (pc ? "" : addr()))}</div>`; }
function addr(){ return `<div class="addr"><span class="au">${URL_APP}</span><button type="button" data-act="copy">${esc(x.copy)}</button></div>`; }
function foot(pic){ return `<div class="foot">${pic ? `<img src="img/ele/try.webp" alt="">` : ""}<div><b>PhasaKAO</b> · 한국어 배우기<div>${esc(x.foot)}</div><div>${URL_APP} · ${esc(PK.ver)} · Copyleft</div></div></div>`; }
/* v3.67.0 RYU 2026-12-03 (= SpeakWorld v1.49.1): start buttons = the phone's pill, play dot + label */
function cta(){ return `<button type="button" class="btn pri pill" data-act="start"><span class="bp">${ICON.play}</span><span>${esc(x.start)} <span class="ko">${KO.start}</span></span></button>`; }
/* v3.88.0 RYU 2026-12-05 (= SpeakWorld v1.83.0, mockup B): 사용법 + start in one floating capsule pinned to the screen bottom (core design §72);
   the copies inside the page are gone, the top band keeps its start button. Installed app: start only. */
function dock(){ const how = standalone ? "" : `<button type="button" class="btn dhow" data-act="how">${DOCK_IC}<span>${esc(x.how)} <span class="ko">${KO.how}</span></span></button>`;
  return `<div class="dock"><div class="dk-in">${how}<button type="button" class="btn pri dgo" data-act="start"><span class="bp">${ICON.play}</span><span>${esc(x.start)} <span class="ko">${KO.start}</span></span></button></div></div>`; }
const DOCK_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';

/* v3.67.0 RYU 2026-12-03 (= SpeakWorld v1.50.x): the top = one band (.tband, frosted glass in the deep colour, core design §44);
   no badge above the title (the band already shows the name) */
/* ---- the three layouts ---- */
function phone(){ return `
 <div class="hero"><img class="bg" src="img/kr/gyeongbokgung.jpg" alt="">
  <div class="tband"><div class="top">${brand()}${free(false)}</div></div>
  <div class="copy">${heroCopy()}</div></div>
 <div class="sec">${pass(false)}</div>
 <div class="sec">${step(0, "s2", "s2n")}${how3()}</div>
 <div class="sec"><div class="sh"><div><h2>${esc(x.inside)} <span class="kosub">${KO.inside}</span></h2></div></div>${menus()}</div>
 <div class="sec ihd"><div class="sh"><div><h2>ຕິດຕັ້ງ <span class="kosub">설치 방법</span></h2></div></div></div>
 ${instBox("phone")}
 ${foot(true)}
 ${dock()}`; }
function pad(){ return `
 <div class="hero"><img class="bg" src="img/intro/jeonju.jpg" alt="">
  <div class="tband"><div class="top">${brand()}<span class="nr">${free(false)}${cta()}</span></div></div>
  <div class="copy">${heroCopy()}</div></div>
 <div class="wrap">
  <div class="duo"><img class="elep" src="img/ele/main.webp" alt="">
   <section class="ig hcard2"><div class="igh"><span class="igi">${BOOK}</span><div><h3>${esc(x.s2)} <span class="kosub">${KO.s2}</span></h3><p>${esc(x.s2n)}</p></div></div><div class="igb">${how3()}</div></section>
   ${pass(false)}
  </div>
  <div class="sec tmenu"><div class="sh"><div><h2>${esc(x.inside)} <span class="kosub">${KO.inside}</span></h2></div></div>${menus()}</div>
 </div>
 <div class="sec ihd"><div class="sh"><div><h2>ຕິດຕັ້ງ <span class="kosub">설치 방법</span></h2></div></div></div>
 ${instBox("pad")}
 <div class="frow">${foot(false)}<img src="img/ele/happy.webp" alt="" class="frpic"></div>
 ${dock()}`; }
function pc(){ return `
 <div class="hero"><img class="bg" src="img/intro/gyeongbokgung.jpg" alt=""><span class="glow2"></span>
  <div class="tband"><div class="nav">${brand()}<span class="nm">${[0, 5, 7, 9].map(i => `<a href="#" data-area="${MENUS[i][0]}">${esc(MENUS[i][3])}</a>`).join("")}</span><span class="nr">${free(false)}${cta()}</span></div></div>
  <div class="hgrid">
   <div class="copy">${heroCopy()}
    <div class="strip"><img src="img/kr/seoul.jpg" alt="서울"><img src="img/kr/jeonju.jpg" alt="전주 한옥마을"><img src="img/kr/busan.jpg" alt="부산"></div></div>
   <div class="passwrap"><img class="elep" src="img/ele/main.webp" alt="">${pass(false)}</div>
  </div></div>
 <div class="band">
  <div class="hblk" style="display:grid;gap:12px;align-content:start"><h2>${esc(x.s2)} <span class="kosub">${KO.s2}</span></h2>${how3()}</div>
  <div><h2 style="margin-bottom:12px">${esc(x.inside)} <span class="kosub">${KO.inside}</span></h2>${menus()}</div>
  <div class="gal"><img src="img/kr/gyeongbokgung.jpg" alt="경복궁"><img src="img/kr/bulguksa.jpg" alt="불국사"><img src="img/kr/hanbok.jpg" alt="한복" style="object-position:center 25%"></div>
 </div>
 <div class="sec ihd"><div class="sh"><div><h2>ຕິດຕັ້ງ <span class="kosub">설치 방법</span></h2></div></div></div>
 ${instBox("pc")}
 <div class="frow">${foot(false)}<img src="img/ele/happy.webp" alt="" class="frpic"></div>
 ${dock()}`; }

/* ---- show, redraw, close ---- */
let box = null, curDev = null, sbox = null, scss = false;   // sbox: v3.106.0 lesson settings sheet (see setsOpen)
function render(){
  setsDraw();   // v3.106.0: the lesson's settings sheet (phone) shows the same card
  if (!box) return;
  const d = devOf(), y = box.scrollTop;
  box.className = "m " + (d === "phone" ? "P" : d === "pad" ? "T" : "D") + (isDark() ? " dk" : "");
  box.style.setProperty("--fz", fz());
  box.innerHTML = '<div class="wrapin">' + (d === "phone" ? phone() : d === "pad" ? pad() : pc()) + "</div>";
  box.scrollTop = d === curDev ? y : 0; curDev = d;
  mirrorDl(); eqBtns(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(eqBtns);
  if (window.elePlace) requestAnimationFrame(() => window.elePlace());   /* v3.112.0: the mascot back where it was dragged to (app.js) */
}
function open(){
  if (sbox) setsClose();
  if (box) return;
  box = document.createElement("div"); box.id = "intro"; box.lang = "lo"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "PhasaKAO");
  document.body.appendChild(box); document.documentElement.classList.add("introon");
  render();
  try { sessionStorage.setItem("pk-intro", "open"); } catch (e) {}   // a refresh keeps the intro
}
/* v3.39.0 (RYU 2026-12-01, same as SpeakWorld / JeyCampus): on the way into the lessons, about 3 s of a wait screen: the elephant
   saying 안녕하세요!, the message in the middle and one Korean phrase with its Lao meaning (next one each time) */
const WPH = [["감사합니다", "ຂອບໃຈ"], ["괜찮아요", "ບໍ່ເປັນຫຍັງ"], ["맛있어요", "ແຊບ"], ["천천히 말해 주세요", "ກະລຸນາເວົ້າຊ້າໆ"], ["다시 한번 말해 주세요", "ກະລຸນາເວົ້າອີກເທື່ອໜຶ່ງ"],
  ["화장실이 어디예요?", "ຫ້ອງນ້ຳຢູ່ໃສ?"], ["얼마예요?", "ເທົ່າໃດ?"], ["만나서 반가워요", "ຍິນດີທີ່ໄດ້ຮູ້ຈັກ"]];
function waitShow(){ try {
  let n = 0; try { n = (+localStorage.getItem("pk-tip") || 0) % WPH.length; localStorage.setItem("pk-tip", n + 1); } catch (e) {}
  const t = theme(), dk = t === "dark" || (t !== "light" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches), p = WPH[n];
  const d = document.createElement("div"); d.className = "jw" + (dk ? " dk" : ""); d.style.setProperty("--wc", "#1F5F8F");
  d.innerHTML = '<div class="jw-mark" aria-hidden="true">한</div><div class="jw-c"><div class="jw-hi"><span class="jw-bub">안녕하세요!</span><img src="img/ele/main.webp" alt="" width="96" height="96"></div>' +
    '<div class="jw-nm"><b>한국어</b> · ພາສາເກົາຫຼີ</div><div class="jw-bar"><i></i></div><div class="jw-msg">ກຳລັງໂຫຼດ… · 불러오는 중</div></div>' +
    '<div class="jw-tip"><b>ຄຳເວົ້າມື້ນີ້ · 오늘의 한마디</b><span class="jw-ko">' + p[0] + '</span><span class="jw-en">' + p[1] + '</span></div>';
  document.body.appendChild(d); setTimeout(() => { d.classList.add("out"); setTimeout(() => d.remove(), 400); }, 2600);
} catch (e) {} }
function close(){
  stopSample();
  try { sessionStorage.setItem("pk-intro", "closed"); } catch (e) {}   // a refresh keeps the main screen
  if (box) waitShow();
  if (box){ box.remove(); box = null; } document.documentElement.classList.remove("introon");
}
let rT = 0;
window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { if (box && devOf() !== curDev) render(); else if (window.elePlace) window.elePlace(); }, 150); });
if (window.matchMedia) { const mq = matchMedia("(prefers-color-scheme: dark)"); if (mq.addEventListener) mq.addEventListener("change", () => { if (box && theme() === "auto") render(); }); }

function setRep(v){ S.rep = String(v); PK.save(); const e = document.getElementById("repSel"); if (e){ e.value = S.rep; if (sbox) e.dispatchEvent(new Event("change", {bubbles: true})); } }
function setRate(v){ S.rate = String(v); PK.save(); const e = document.getElementById("rateSel"); if (e){ e.value = S.rate; if (sbox) e.dispatchEvent(new Event("change", {bubbles: true})); } }

/* sample: the first sentence of K2-A-01 with the app's own recorded voices: Korean (repeat × at the chosen speed), the Lao meaning once after the first when the Lao voice is on */
const SAMPLE_KO = "안녕하세요? 캄이에요.", SAMPLE_LO = "ສະບາຍດີ. ຂ້ອຍຊື່ຄຳ.";
let RUN = 0;   // each play has its own number: a stopped play never wakes up and talks over a new one (RYU 2026-11-27, as JeyCampus v1.30.6)
let playing = false;
function stopSample(){ RUN++; if (playing){ playing = false; try { PK.quiet(); } catch (e) {} } }
async function sample(){
  if (playing){ stopSample(); render(); return; }
  const me = ++RUN, on = () => playing && RUN === me;
  playing = true; render(); const n = +rep() || Infinity;   /* RYU 2026-11-30: 0 = ∞, until stopped */
  for (let i = 0; i < n && on(); i++){
    await PK.speak(SAMPLE_KO, false);
    if (i === 0 && voice() && on()) await PK.speak(SAMPLE_LO, true);
    if (on()) await new Promise(r => setTimeout(r, 175));   // pause halved (RYU 2026-11-30)
  }
  if (RUN === me){ playing = false; render(); }
}
/* RYU 2026-12-01 (= SpeakWorld v1.22.1): the "see how" button seemed to do nothing on phones (the steps sit right above it, so
   "scroll to centre" did not move); the guide now comes to the top and its steps light up once */
function showHow(){ const s = box && box.querySelector(".steps"); if (!s) return; const t = s.parentElement.querySelector(".otabs") || s;
  t.scrollIntoView({behavior: "smooth", block: "start"}); s.classList.remove("flash"); void s.offsetWidth; s.classList.add("flash"); }
/* RYU 2026-12-01: install / save / download / copy buttons all as wide as the widest one (labels differ by language) */
function eqBtns(){ if (!box) return; const bs = [...box.querySelectorAll(".dl .go,.addr button")]; bs.forEach(b => b.style.width = "");
  const w = Math.max(0, ...bs.map(b => b.offsetWidth)); if (w) bs.forEach(b => b.style.width = w + "px"); }
function toast(msg){ if (!box) return; const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; box.appendChild(el); setTimeout(() => el.remove(), 2200); }
/* the app's own "save audio" link does the work; its progress text is copied here */
function mirrorDl(){ const src = document.getElementById("dlMsg"), dst = box && box.querySelector("[data-dlmsg]"); if (src && dst) dst.textContent = src.textContent; }
{ const src = document.getElementById("dlMsg"); if (src && window.MutationObserver) new MutationObserver(mirrorDl).observe(src, {childList: true, characterData: true, subtree: true}); }
function goArea(a){ const b = document.querySelector('#groups [data-g="' + a + '"]'); close(); if (b) b.click(); setTimeout(() => scrollTo(0, 0), 80); }

document.addEventListener("click", ev => {
  const inS = !!sbox && sbox.contains(ev.target);
  if (inS && ev.target.closest("[data-sets-close]")){ setsClose(); return; }
  if (!inS && (!box || !box.contains(ev.target))) return;
  const b = ev.target.closest("button,a"); if (!b || b.disabled) return;
  if (b.dataset.rep){ setRep(b.dataset.rep); render(); return; }
  if (b.dataset.theme){ S.theme = b.dataset.theme; PK.save(); PK.applyPrefs(); render(); return; }
  if (b.dataset.fz){ S.fz = +b.dataset.fz; PK.save(); PK.applyPrefs(); render(); return; }
  if (b.hasAttribute("data-voice")){ PK.setSayLo(!voice()); render(); return; }
  if (b.dataset.os){ const [d, k] = b.dataset.os.split(":"); os[d] = k; render(); return; }
  if (b.dataset.area){ ev.preventDefault(); goArea(b.dataset.area); return; }
  const a = b.dataset.act; if (!a) return;
  ev.preventDefault();
  if (a === "start") close();
  else if (a === "sample") sample();
  else if (a === "copy"){ const done = () => toast(x.copied); try { navigator.clipboard.writeText("https://" + URL_APP + "/").then(done, done); } catch (e) { done(); } }
  else if (a === "install"){ if (bip){ bip.prompt(); bip.userChoice.then(() => { bip = null; }, () => {}); } else showHow(); }
  else if (a === "audio"){ const d = document.getElementById("dlAll"); if (d) d.click(); }
  else if (a === "how") showHow();
});
/* volume (RYU 2026-11-27): the slider row and its handler are the shared part core/vol.js (window.AVOL.row) */
document.addEventListener("input", ev => { if ((box || sbox) && ev.target.matches("#intro [data-rate],#lsets [data-rate]")){ const v = (+ev.target.value).toFixed(1).replace(/\.0$/, ""); setRate(v); const o = ev.target.closest(".rate").querySelector("output"); if (o) o.textContent = "×" + (+v).toFixed(1); } });
document.addEventListener("change", ev => { if ((box || sbox) && ev.target.matches("#intro [data-rate],#lsets [data-rate]")) render(); });
/* v3.106.0 (RYU 2026-12-08, = SpeakWorld v1.107.0, JeyCampus v1.125.0): on phones the lesson's times · speed · Lao voice row is gone; the bottom
   dock's ⚙ (core phone.js) opens this same learning-setup card (pass()) in a narrower sheet over the lesson, ປິດ goes back. The card's look is
   intro.css, copied once for #lsets (the #intro rules that style the card's parts; root #intro rules give only their colour variables). */
function setsCss(){ if (scss) return; scss = true;
  const TOK = /\.(pass[\w-]*|row|seg|sw|rate|lab|rtrack|ticks|vol|scarf|ph|pgear|vc|full|txt|on)\b|\boutput\b|input\[type="?range/;
  const ROOT = /^(html[^\s]*\s+)?#intro(\.[\w-]+|:not\([^)]*\))*$/;
  const split = t => { const o = []; let d = 0, c = ""; for (const ch of t){ if (ch === "(") d++; else if (ch === ")") d--; if (ch === "," && !d){ o.push(c.trim()); c = ""; } else c += ch; } if (c.trim()) o.push(c.trim()); return o; };
  const walk = rules => { let out = ""; for (const r of rules){
    if (r.media && r.cssRules){ const inner = walk(r.cssRules); if (inner) out += "@media " + r.conditionText + "{" + inner + "}"; continue; }
    if (!r.selectorText || r.selectorText.indexOf("#intro") < 0) continue;
    const parts = split(r.selectorText).filter(p => p.indexOf("#intro") >= 0);
    const root = parts.filter(p => ROOT.test(p)), kids = parts.filter(p => !ROOT.test(p) && TOK.test(p));
    if (kids.length) out += kids.map(p => p.replace(/#intro/g, "#lsets")).join(",") + "{" + r.style.cssText + "}";
    if (root.length){ let v = ""; for (let i = 0; i < r.style.length; i++){ const n = r.style[i]; if (n.startsWith("--")) v += n + ":" + r.style.getPropertyValue(n) + ";"; } if (v) out += root.map(p => p.replace(/#intro/g, "#lsets")).join(",") + "{" + v + "}"; } }
    return out; };
  let css = ""; for (const sh of document.styleSheets){ try { css += walk(sh.cssRules); } catch (e) {} }
  const st = document.createElement("style"); st.id = "lsets-css"; st.textContent = css; document.head.appendChild(st); }
function setsDraw(){ if (!sbox) return; const p = sbox.querySelector(".lsp"), y = p.scrollTop;
  sbox.className = "m P" + (isDark() ? " dk" : ""); sbox.lang = "lo"; sbox.style.setProperty("--fz", fz());
  p.innerHTML = pass(false) + '<div class="lsfoot"><button type="button" class="lsok" data-sets-close>ປິດ <span class="ko">닫기</span></button></div>'; p.scrollTop = y; }
function setsOpen(){ setsCss(); if (!sbox){ sbox = document.createElement("div"); sbox.id = "lsets";
    sbox.innerHTML = '<div class="lsbg" data-sets-close></div><div class="lsp" role="dialog" aria-modal="true" aria-label="' + esc(x.pass) + '"></div>'; document.body.appendChild(sbox); }
  setsDraw(); document.documentElement.classList.add("lsetson"); }
function setsClose(){ stopSample(); if (sbox){ sbox.remove(); sbox = null; } document.documentElement.classList.remove("lsetson"); }
document.addEventListener("keydown", ev => { if (sbox && ev.key === "Escape"){ ev.stopImmediatePropagation(); setsClose(); } }, true);
window.LSETS = {open: setsOpen, close: setsClose};
/* while the intro is open, the app's keys stay off; Esc closes it */
document.addEventListener("keydown", ev => { if (!box) return; if (ev.key === "Escape") close(); else if (!/^(Tab|Enter| )$/.test(ev.key) && !ev.target.closest("#intro input")) ev.stopImmediatePropagation(); }, true);

/* a way back: a button under the theme row */
{ const pf = document.getElementById("prefs"); if (pf){ const p = document.createElement("p"); p.className = "introline";
  const b = document.createElement("button"); b.type = "button"; b.className = "pb"; b.innerHTML = '<img src="icon-192.png" alt="" style="width:18px;height:18px;border-radius:5px;vertical-align:-4px"> PhasaKAO <span class="ko">첫 화면</span>';
  b.addEventListener("click", () => window.PK.intro()); p.appendChild(b);   /* v3.48.0: a fresh load, as the title */ pf.after(p); } }

/* open: no lesson link in the address and not yet closed in this visit; a refresh keeps whichever screen was showing */
let st = null; try { st = sessionStorage.getItem("pk-intro"); } catch (e) {}
if (st === "open" || (location.hash.length <= 1 && st !== "closed")) open();
document.documentElement.classList.remove("introwait");   // v3.49.0: the intro is drawn (or not wanted), the page can show (see build.js)
/* v3.48.0 (RYU 2026-12-02, as JeyCampus v1.57.0): from the lessons back to the intro = a fresh page load (as the first visit), so nothing of
   the lesson screen (the blurred top on iPad, scroll, sticky bar) carries over into the intro. The page opens on the intro (pk-intro "open", see above). */
PK.intro = () => { if (box) return; try { sessionStorage.setItem("pk-intro", "open"); } catch (e) { open(); return; }
  try { window.scrollTo(0, 0); } catch (e) {} location.reload(); };   // at the top first: the browser would bring the reloaded page back to the lesson's scroll
/* v3.115.0: for the voice commands (src/vc.js, as JeyCampus intro.js): 글자 크게/작게 and 문장 · 단어 · 퀴즈 · 찾기 from the intro */
window.PK.fzStep = d => { const L = [0.9, 1, 1.15, 1.3]; let i = L.indexOf(fz()); if (i < 0) i = 1; const j = Math.max(0, Math.min(L.length - 1, i + d)); if (j !== i){ S.fz = L[j]; PK.save(); PK.applyPrefs(); if (box || sbox) render(); } return ["A−", "A", "A+", "A++"][j]; };
window.PK.introClose = () => { if (box) close(); };
})();
