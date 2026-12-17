/* Cloudflare Pages build for phasakao.pages.dev, RYU 2026-12-17 (v3.127.0): PhasaKAO is retired; the site is only the move page to JeyCampus
   (move/index.html) and the clean-up service worker (move/sw.js), plus manifest and icons for installed home-screen apps.
   Cloudflare settings stay as they were:  Build command  node tools/cf-build.js   ·  Build output directory  cf
   (Before v3.127.0 this copied the whole app without single mp3 clips; see git history.) */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "cf");
fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out);
const files = [["move/index.html", "index.html"], ["move/sw.js", "sw.js"], ["manifest.webmanifest"], ["icon.svg"], ["icon-180.png"], ["icon-192.png"], ["icon-512.png"]];
for (const [f, to] of files) fs.copyFileSync(path.join(root, f), path.join(out, to || f));
fs.writeFileSync(path.join(out, "_headers"), "/sw.js\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n");
/* no 404.html: Cloudflare Pages serves index.html (the move page) for any other old address */
console.log("cf/:", files.length + 1, "files");
