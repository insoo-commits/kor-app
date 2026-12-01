/* v3.49.0 (RYU 2026-12-02, = JeyCampus v1.60.0 tools/splash.js): iPhone / iPad home-screen start pictures (apple-touch-startup-image).
   The wait screen (.jw in src/intro.css) without its moving bar and phrase, the elephant, PhasaKAO blue, light and dark
   (the device's setting picks one). iOS only uses a picture that matches the screen exactly, so one per size and
   orientation. Run: node tools/splash.js  →  img/splash/*.jpg (JPEG: about 65 KB each, PNG was 1-2.5 MB) and img/splash/links.html (build.js puts the links in <head>). */
const {chromium} = require("playwright"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "img", "splash");
// [CSS width, CSS height, pixel ratio, devices]
const PHONES = [[440,956,3,"16 Pro Max"],[402,874,3,"16 Pro"],[430,932,3,"14-15 Pro Max, 15-16 Plus"],[393,852,3,"14-16 Pro, 15-16"],[428,926,3,"12-13 Pro Max, 14 Plus"],
  [390,844,3,"12-14, 16e"],[375,812,3,"X, XS, 11 Pro, 12-13 mini"],[414,896,3,"XS Max, 11 Pro Max"],[414,896,2,"XR, 11"],[414,736,3,"8 Plus"],[375,667,2,"8, SE 2-3"],[320,568,2,"SE 1"]];
const PADS = [[1032,1376,2,"Pro 13 M4"],[1024,1366,2,"Pro 12.9"],[834,1210,2,"Pro 11 M4"],[834,1194,2,"Pro 11"],[820,1180,2,"Air, 10th"],[834,1112,2,"Air 3, Pro 10.5"],
  [810,1080,2,"9th"],[768,1024,2,"mini 5, 9.7"],[744,1133,2,"mini 6"]];
const IC = fs.readFileSync(path.join(root, "src", "intro.css"), "utf8"), css = IC.slice(IC.indexOf(".jw{"), IC.indexOf(".jw.out")), ele = "data:image/webp;base64," + fs.readFileSync(path.join(root, "img", "ele", "main.webp")).toString("base64");
const LAUNCH = require(path.join(root, "src", "launch.js")).inner;   // the same markup as the page puts over the start (src/launch.js)
const page = dk => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@500;700&family=Noto+Sans+Lao+Looped:wght@400;600&display=block">
<style>html,body{margin:0}${css}.jw *{animation:none!important}</style></head><body>
<div class="jw${dk ? " dk" : ""}" style="--wc:#1F5F8F">${LAUNCH(ele)}</div></body></html>`;
(async () => {
  fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out, {recursive: true});
  const b = await chromium.launch(), links = [];
  const list = [...PHONES.map(x => [...x, "portrait"]), ...PADS.map(x => [...x, "portrait"]), ...PADS.map(([w, h, r, n]) => [h, w, r, n, "landscape"])];
  for (const [w, h, r, n, o] of list) for (const dk of [0, 1]){
    const c = await b.newContext({viewport: {width: w, height: h}, deviceScaleFactor: r}), p = await c.newPage();
    await p.setContent(page(dk), {waitUntil: "networkidle"}); await p.evaluate(() => document.fonts.ready);
    const f = `${w * r}x${h * r}${dk ? "-d" : ""}.jpg`; await p.screenshot({path: path.join(out, f), type: "jpeg", quality: 82}); await c.close();
    const dw = o === "portrait" ? w : h, dh = o === "portrait" ? h : w;   // device-width / height are always the portrait ones
    links.push(`<link rel="apple-touch-startup-image" media="(device-width:${dw}px) and (device-height:${dh}px) and (-webkit-device-pixel-ratio:${r}) and (orientation:${o}) and (prefers-color-scheme:${dk ? "dark" : "light"})" href="img/splash/${f}">`);
  }
  await b.close();
  fs.writeFileSync(path.join(out, "links.html"), links.join("") + "\n");
  console.log(links.length + " pictures");
})();
