/* PhasaKAO 정리 (RYU 2026-12-17): 앱은 JeyCampus로 옮겼어요. 예전에 설치한 PhasaKAO가 이 파일을 받으면
   PhasaKAO 저장 파일(캐시 ko-shell-*, ko-font*)과 음성(IndexedDB "ko-audio")을 지우고, 스스로 해제한 뒤,
   열려 있는 창을 다시 열어 안내 화면(index.html) → JeyCampus로 넘어가게 해요.
   GitHub Pages(insoo-commits.github.io)는 JeyCampus(koen-*)와 같은 주소 공간이라 "ko-"로 시작하는 것만 지워요.
   학습 기록(localStorage)은 지우지 않아요: index.html이 JeyCampus로 넘겨줘요. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  try { for (const k of await caches.keys()) if (/^ko-/.test(k)) await caches.delete(k); } catch (x) {}
  try { indexedDB.deleteDatabase("ko-audio"); } catch (x) {}
  try { await self.registration.unregister(); } catch (x) {}
  try { for (const c of await self.clients.matchAll({type: "window"})) c.navigate(c.url).catch(() => {}); } catch (x) {}
})()));
