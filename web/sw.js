/* 정우회 앱 설치용 서비스 워커: 홈 화면 앱으로 설치되게만 하고, 캐시는 하지 않는다
   (항상 최신 화면을 받도록 네트워크로 그대로 보냄) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
