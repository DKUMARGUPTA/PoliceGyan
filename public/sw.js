/* PoliceGyan Service Worker — ऑफ़लाइन सहायता */
const VERSION = "policegyan-v10";
const CORE = [
  "/",
  "/prashn",
  "/dhara",
  "/granth",
  "/shabdkosh",
  "/praroop",
  "/quiz",
  "/pariksha",
  "/praman",
  "/helpline",
  "/adhikar",
  "/sahayak",
  "/samvidhan",
  "/parichay",
  "/sampark",
  "/gopniyata",
  "/asiim",
  "/manifest.json",
  "/icon-192.png",
  "/icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) => Promise.allSettled(CORE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // नेविगेशन: पहले नेटवर्क, फिर कैश, फिर होम
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches
            .match(req)
            .then((r) => r || caches.match("/"))
        )
    );
    return;
  }

  // फ़ॉन्ट्स व बाहरी संसाधन: कैश-फर्स्ट
  if (url.origin !== self.location.origin) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok || res.type === "opaque") {
              const copy = res.clone();
              caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
            }
            return res;
          })
      )
    );
    return;
  }

  // अपने ही डोमेन के संसाधन: stale-while-revalidate
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
