// PhasaKAO A4 poster: img/help/poster-lo.webp (1240 x 1754), Lao first, Korean beside it.
// v3.109.0 (2026-12-08, RYU "도움말과 포스터 마무리"): new source (the old poster had none). Matches the current screens:
// bottom bar ⌂ 🔍 ⚙ ▶ ບົດ ▶▶ ທັງໝົດ ⌄, ⚙ settings sheet, audio save on the first screen.
// Run from the repo root after the help screenshots: node tools/poster.js  (counts: LESSONS WORDS SENTS env, else the defaults)
const {chromium} = require("playwright"), fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), img = f => "data:image/" + ({png: "png", jpg: "jpeg", svg: "svg+xml"}[f.split(".").pop()] || "webp") + ";base64," + fs.readFileSync(path.join(ROOT, f)).toString("base64");
const META = require(path.join(ROOT, "src/meta.js")), N = {l: process.env.LESSONS || "563", w: process.env.WORDS || "2,137", s: process.env.SENTS || "11,345"};
const K = t => `<span class="ko">${t}</span>`, crop = (f, h) => `<div class="shot" style="background-image:url(${img("img/help/" + f + ".jpg")});height:${h}px"></div>`;
function html(sh){ return `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Sans+Lao:wght@400;700&display=block"><style>
*{box-sizing:border-box}body{margin:0;width:1240px;height:1754px;background:#EEF2F8;font-family:"Noto Sans Lao","Noto Sans","Noto Sans KR",sans-serif;color:#14233A;padding:28px 46px 22px;display:flex;flex-direction:column;gap:12px}
body>*{flex-shrink:0}.ko{font-family:"Noto Sans KR",sans-serif;color:#5A6B7C;font-size:.86em;font-weight:500}
.hd{position:relative;border-radius:30px;background:linear-gradient(120deg,#0E2A5C,#1B4C9C 70%,#2F66B8);color:#fff;padding:24px 36px 26px;min-height:262px;overflow:hidden}
.hd .ko{color:#fff;opacity:.85}
.pill{display:inline-flex;align-items:center;gap:14px}.pill b{background:#fff;color:#14336E;border-radius:12px;padding:3px 16px;font-size:30px;font-family:"Noto Sans"}.pill span{font-size:21px;opacity:.95}
h1{font:700 64px "Noto Sans KR";margin:8px 0 4px;letter-spacing:-.01em}
.sub{font-size:23px;margin:0 0 2px}.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.chip{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:99px;padding:4px 14px;font-size:18px}
.ele{position:absolute;right:250px;top:36px;width:200px}
.qr{position:absolute;right:30px;top:40px;background:#fff;border-radius:22px;padding:14px 14px 10px;text-align:center;color:#14336E;font-weight:700;font-size:17px;line-height:1.3}.qr img{width:166px;height:166px;display:block}.qr .ko{color:#5A6B7C;display:block;opacity:1}
.addr{background:#fff;border:2px solid #1B4C9C;border-radius:20px;padding:12px 22px;display:flex;align-items:center;gap:16px}
.addr b{background:#1B4C9C;color:#fff;border-radius:10px;padding:4px 12px;font-size:19px}.addr b .ko{color:#fff}.addr .u{font:700 34px "Noto Sans";color:#1B4C9C}.addr small{margin-left:auto;text-align:right;color:#4A5B6C;font-size:15px;line-height:1.45}
.card{background:#fff;border-radius:24px;padding:12px 22px 14px;border-top:6px solid var(--c,#1B4C9C)}
.h{display:flex;align-items:center;gap:12px;margin-bottom:8px}.h .n{width:38px;height:38px;border-radius:50%;background:var(--c,#1B4C9C);color:#fff;display:grid;place-items:center;font:700 21px "Noto Sans";flex:none}.h h2{margin:0;font-size:27px}.h .ko{font-size:17px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.box{background:#E9EFF8;border-radius:16px;padding:10px 16px;font-size:17px;line-height:1.5}.box b.t{display:block;color:#1B4C9C;font-size:19px}
.k{display:inline-block;border:2px solid #1B4C9C;color:#1B4C9C;border-radius:10px;padding:0 9px;font-weight:700;background:#fff;white-space:nowrap}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
p{margin:0 0 6px;font-size:17px;line-height:1.5}ul{margin:0;padding-left:20px;font-size:17px;line-height:1.5}li{margin-bottom:4px}
.tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}.tabs span{background:#E9EFF8;border-radius:12px;padding:5px 4px;text-align:center;font:700 18px "Noto Sans KR";line-height:1.25}.tabs span small{display:block;font:400 14px "Noto Sans Lao";color:#4A5B6C}
.tip{font-size:16.5px;margin:8px 0 10px}
.t3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.t3>div{background:#E9EFF8;border-radius:16px;overflow:hidden}.shot{background-size:100% auto;background-position:center -62px;border-bottom:1px solid #C9D6E4}.t3 b{display:block;color:#1B4C9C;font-size:19px;padding:6px 14px 0}.t3 p{padding:0 14px 8px;font-size:15.5px;margin:0}
.dock img{width:100%;border-radius:14px;border:1px solid #D5DEE8;margin-bottom:6px}
.ft{display:flex;align-items:center;gap:12px;color:#4A5B6C;font-size:16px;margin-top:auto}.ft img{height:34px;border-radius:8px}.ft span:last-child{margin-left:auto}
</style>
<div class="hd"><div class="pill"><b>PhasaKAO</b><span>ຮຽນພາສາເກົາຫຼີຕາມຫົວຂໍ້ · ແອັບຟຣີ</span></div><h1>한국어 배우기</h1>
<p class="sub">ແອັບຮຽນພາສາເກົາຫຼີ ສຳລັບຄົນລາວ</p>${K("라오스 사람을 위한 한국어 앱 · 사용 안내")}
<div class="chips"><span class="chip">${N.l} ບົດ</span><span class="chip">${N.w} ຄຳສັບ</span><span class="chip">${N.s} ປະໂຫຍກ</span><span class="chip">TOPIK</span><span class="chip">🔊 ສຽງເກົາຫຼີ + ສຽງລາວ</span></div>
<img class="ele" src="${img("img/ele/main.webp")}"><div class="qr"><img src="${img("img/qr.svg")}">ສະແກນ QR${K("스캔해서 열기")}</div></div>
<div class="addr"><b>ທີ່ຢູ່ ${K("주소")}</b><span class="u">phasakao.pages.dev</span><small>ຟຣີ · ບໍ່ຕ້ອງສະໝັກສະມາຊິກ · ໃຊ້ໄດ້ໂດຍບໍ່ມີເນັດ<br>${K("무료 · 회원가입 없음 · 오프라인 사용")}</small></div>
<div class="two"><div class="card"><div class="h"><span class="n">1</span><h2>ເພີ່ມໃສ່ໜ້າຈໍຫຼັກ</h2>${K("홈 화면에 설치")}</div><div class="g2">
 <div class="box"><b class="t">iPhone · iPad</b>Safari → ແບ່ງປັນ ⬆ → <span class="k">ເພີ່ມໃສ່ໜ້າຈໍຫຼັກ</span></div><div class="box"><b class="t">Android</b>Chrome → ເມນູ ⋮ → <span class="k">ຕິດຕັ້ງແອັບ</span></div></div>
 <p style="margin-top:8px">ຄອມພິວເຕີ: Chrome · Edge → ໄອຄອນຕິດຕັ້ງ ທາງຂວາຂອງແຖບທີ່ຢູ່.</p></div>
 <div class="card" style="--c:#1F8A5B"><div class="h"><span class="n">2</span><h2>ບັນທຶກສຽງ</h2>${K("음성 저장")}</div><ul>
 <li>ໜ້າທຳອິດ (ກົດໂລໂກ້ ຫຼື ⌂) → <span class="k">ບັນທຶກສຽງທັງໝົດ</span> → <span class="k">ບັນທຶກ</span></li><li>ຫຼັງຈາກນັ້ນ ຟັງໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ. ໃຊ້ Wi‑Fi. ${K("와이파이에서 받으세요")}</li><li><b>ບໍ່ມີສຽງ?</b> ປິດໂໝດງຽບ ແລະ ເພີ່ມສຽງ.</li></ul></div></div>
<div class="card" style="--c:#7A4BC2"><div class="h"><span class="n">3</span><h2>ເລືອກ ໝວດ → ໝວດຍ່ອຍ → ບົດ</h2>${K("메뉴 → 소분류 → 묶음")}</div>
 <div class="tabs">${META.areas.map(([c, k, l]) => `<span>${k.replace(" ", "")}<small>${l}</small></span>`).join("")}</div>
 <p class="tip">① ໝວດໃຫຍ່: ແຖວເທິງສຸດ. ② ໝວດຍ່ອຍ: ປຸ່ມມົນ (01, 02 …). ③ ບົດ: ກົດ ≡ ▾ ຂ້າງຊື່ບົດ. <b>ເລີ່ມໃໝ່:</b> ${K("문자학습")} ກ່ອນ, ແລ້ວ ${K("기초회화 → 인사·소개")}. ໂທລະສັບ: ປັດຂ້າງ = ບົດຕໍ່ໄປ.</p>
 <div class="t3"><div>${crop("sentences", sh)}<b>ປະໂຫຍກ ${K("문장연습")}</b><p>ຄຳສັບ, ປະໂຫຍກ, ບົດສົນທະນາ. ກົດ 🔊 ເພື່ອຟັງ.</p></div><div>${crop("cards", sh)}<b>ຄຳສັບ ${K("단어카드")}</b><p>ບັດຄຳ: ກົດເພື່ອຟັງ, ພິກເບິ່ງຄວາມໝາຍ.</p></div><div>${crop("quiz", sh)}<b>ແບບທົດສອບ ${K("확인퀴즈")}</b><p>ເລືອກ 1 ໃນ 4. ຂໍ້ຜິດ ເກັບໄວ້ທົບທວນ.</p></div></div></div>
<div class="card" style="--c:#C0392B"><div class="h"><span class="n">4</span><h2>ແຖວປຸ່ມລຸ່ມຈໍ</h2>${K("아래 단추 줄 · 듣기")}</div><div class="two" style="align-items:center"><div class="dock"><img src="${img("img/help/dock.jpg")}"></div><ul>
 <li><b>▶ ບົດ</b> ${K("묶음")} ຟັງບົດນີ້ · <b>▶▶ ທັງໝົດ</b> ${K("연속")} ຟັງຕໍ່ບົດຕໍ່ໄປ</li><li><b>⚙</b> ຈຳນວນເທື່ອ 1–5 · ∞, ຄວາມໄວ ×0.7–2.0, ສຽງ, ສຽງລາວ, ສີໜ້າຈໍ, ຂະໜາດຕົວໜັງສື</li><li><b>🔍</b> ຊອກຫາຄຳ ແລະ ປະໂຫຍກ ${K("찾기")}</li><li><b>⌂</b> ໜ້າທຳອິດ · <b>⌄</b> ຫຍໍ້ແຖວປຸ່ມ · 🔊 ຟັງແຖວດຽວ</li></ul></div></div>
<div class="two"><div class="card" style="--c:#2C7A7B"><div class="h"><span class="n">5</span><h2>ການຮຽນຂອງຂ້ອຍ</h2>${K("내 학습 · 오답 복습")}</div><ul>
 <li>🔥 ຮຽນຕິດຕໍ່ກັນ · % ຄວາມຄືບໜ້າ · ມື້ນີ້</li><li><b>NEXT</b> ບົດໃໝ່ຕໍ່ໄປ · <b>ທວນຂໍ້ທີ່ຜິດ</b> ${K("오답 복습")}</li><li>ເຄັດລັບຂອງບົດ: ກົດ 💡 ▾</li></ul></div>
 <div class="card" style="--c:#B7791F"><div class="h"><span class="n">6</span><h2>ຝຶກ TOPIK</h2>${K("토픽 문제 풀기")}</div><ul>
 <li>ບົດລະ 5 ຂໍ້ ${K("새 문제")} · ຄຳອະທິບາຍເປັນລາວ</li><li>ສອບທົດລອງ I · II ${K("모의고사")}</li><li>ສຸ່ມ 10 · 20 ຂໍ້ ແລະ ຂໍ້ທີ່ຂ້ອຍຜິດ</li></ul></div></div>
<div class="ft"><img src="${img("icon-192.png")}"><span>PhasaKAO · 한국어 배우기 · phasakao.pages.dev</span><span>ຟັງ → ເວົ້າຕາມ → ທົດສອບ · ${K("듣고 따라 말하고 퀴즈로!")}</span></div>`; }
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1240, height: 1754}});
  let sh = 190, over = 0;
  for (let i = 0; i < 3; i++){
    await p.setContent(html(sh), {waitUntil: "networkidle"}); await p.waitForTimeout(500); await p.evaluate(() => document.fonts.ready);
    over = await p.evaluate(() => [...document.body.children].reduce((m, e) => Math.max(m, e.getBoundingClientRect().bottom), 0) + 22 - 1754);
    if (over <= 0) break; sh = Math.max(110, sh - Math.ceil(over)); }
  if (over > 0) console.log("TOO TALL by", over);
  fs.writeFileSync("/tmp/poster-kao.png", await p.screenshot({type: "png"})); console.log("shots", sh);
  await b.close();
})();
