// App shell and the bundled fonts are cached on install, so the app works
// offline from the first launch. Google Fonts (only used if the build could not
// bundle them) are cached as they load.
const BUILD = "mx2k6ir9";
const SHELL = "suvarnakani-" + BUILD;
const FONTS = "suvarnakani-fonts";
const VOICES = "suvarnakani-voices";
const OWN = [SHELL, FONTS, VOICES];
const FILES = ["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","icon-monochrome-512.png","fonts/f0.woff2","fonts/f1.woff2","fonts/f2.woff2","fonts/f3.woff2","fonts/f4.woff2","fonts/f5.woff2","fonts/f6.woff2","fonts/f7.woff2","fonts/f8.woff2","fonts/f9.woff2","fonts/f10.woff2","fonts/f11.woff2","fonts/f12.woff2","fonts/f13.woff2","fonts/f14.woff2","fonts/f15.woff2","fonts/f16.woff2","fonts/f17.woff2","fonts/f18.woff2","fonts/f19.woff2","fonts/f20.woff2","fonts/f21.woff2","fonts/f22.woff2","fonts/f23.woff2","fonts/f24.woff2","fonts/f25.woff2","fonts/f26.woff2","fonts/f27.woff2","fonts/f28.woff2","fonts/f29.woff2","fonts/f30.woff2","fonts/f31.woff2","fonts/f32.woff2","fonts/f33.woff2"];
// Install fetches every file past the browser's HTTP cache (GitHub Pages caches for 10 minutes),
// and refuses a page from an older build, so "Reload" really opens the new version (K3).
self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    await Promise.all(FILES.map(async (f) => {
      const r = await fetch(new Request(f, { cache: "reload" }));
      if (!r.ok) throw new Error(f + " " + r.status);
      if ((f === "./" || f === "index.html") && !(await r.clone().text()).includes('content="' + BUILD + '"')) throw new Error("stale " + f);
      await c.put(f, r);
    }));
  })());
  self.skipWaiting();
});
// Only this app's own old caches are removed; other apps on the same site keep theirs.
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("suvarnakani-") && !OWN.includes(k)).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com")) {
    e.respondWith(caches.open(FONTS).then(async (c) => {
      const hit = await c.match(e.request);
      const net = fetch(e.request).then((r) => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  } else if (url.origin === location.origin && url.pathname.includes("/voices/") && !url.pathname.endsWith(".json")) {
    // Native clips: kept across app updates once heard.
    e.respondWith(caches.open(VOICES).then(async (c) => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    }));
  } else if (url.origin === location.origin) {
    // Own cache first. A miss is fetched and put back, so a shell that another app's
    // service worker deleted repairs itself; offline, any page falls back to the app.
    e.respondWith(caches.open(SHELL).then(async (c) => {
      const hit = await c.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      try {
        const r = await fetch(e.request);
        if (r.ok && (e.request.mode === "navigate" || FILES.some((f) => url.pathname.endsWith("/" + f.replace("./", ""))))) c.put(e.request.mode === "navigate" ? "./" : e.request, r.clone());
        return r;
      } catch (err) {
        if (e.request.mode === "navigate") { const app = await c.match("./"); if (app) return app; }
        throw err;
      }
    }));
  }
});
