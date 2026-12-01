/* v3.49.0 (RYU 2026-12-02, = JeyCampus v1.60.0/v1.61.0): opening the home-screen app on iPhone / iPad. iOS first shows a picture of this
   screen (img/splash, made by tools/splash.js from the markup below, light or dark by the device); the page then puts the same screen
   over everything at once and keeps it until the app (the intro or the lesson screen) is really there, at least 1.2 s, then it fades.
   Still waiting after 2.5 s: a small loading line. Only the first page of a home-screen start (not a reload, not a browser tab).
   build.js puts this right after <body>; tools/splash.js uses inner(). Change both together (node tools/splash.js). */
function inner(img){ return '<div class="jw-mark" aria-hidden="true">한</div><div class="jw-c"><div class="jw-hi"><span class="jw-bub">안녕하세요!</span><img src="' + img + '" alt="" width="96" height="96"></div>' +
  '<div class="jw-nm"><b>PhasaKAO</b></div><div class="jw-msg">ຮຽນພາສາເກົາຫຼີ · 한국어 배우기</div></div>'; }
function run(){ (function(){
  var sa = false; try { sa = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches; } catch (e) {}
  try { if (!sa || sessionStorage.getItem("pk-launch")) return; sessionStorage.setItem("pk-launch", "1"); } catch (e) { return; }
  var dk = false; try { dk = matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) {}
  var d = document.createElement("div"); d.className = "jw jl" + (dk ? " dk" : ""); d.id = "pklaunch"; d.style.setProperty("--wc", "#1F5F8F"); d.style.zIndex = "2147483646";
  try { var z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1; if (z !== 1) d.style.zoom = String(1 / z); } catch (e) {}   /* iPad Pro (html zoom) = same size as the picture */
  d.innerHTML = INNER("img/ele/main.webp"); document.body.appendChild(d);
  var t0 = Date.now(), gone = 0, lm = 0;
  function end(){ if (gone) return; gone = 1; clearInterval(iv); d.classList.add("out"); setTimeout(function(){ d.remove(); }, 400); }
  var iv = setInterval(function(){ var n = Date.now() - t0;
    if (n >= 1200 && window.PK && !document.getElementById("boot")) end();
    else if (n > 2500 && !lm) { lm = 1; var m = document.createElement("div"); m.className = "jw-lm"; m.textContent = "ກຳລັງໂຫຼດ… · 불러오는 중"; d.querySelector(".jw-c").appendChild(m); } }, 80);
  setTimeout(end, 15000);
})(); }
if (typeof module !== "undefined") module.exports = {inner: inner, run: run};
