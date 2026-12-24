const CACHE = "betpawa-bets-v328";
const SHELL = [
  "my-bets.html",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "favicon-32.png",
  "bp-logo.png",
  "bp-mark.png",
  "bp-logo-light.png",
  "bp-logo-dark.png",
  "empty-bets.png",
  "trophy-copper-hq.png",
  "trophy-silver-hq.png",
  "ribbon-copper-hq.png",
  "ribbon-silver-hq.png",
  "hero-art-hd.png",
  "hero-art-30-hd.png",
  "win-notice-art-hd.png",
  "win-notice-art-30-rebuilt.png",
  "betpawa-foot.png",
  "foot-betpawa.png",
  "foot-uganda.png",
  "fuba.png",
  "mtn-momo.png",
  "airtel-money.png",
  "uganda-flag.png",
  "nav-menu.png",
  "nav-menu-on.png",
  "nav-sports.png",
  "nav-sports-on.png",
  "nav-betslip.png",
  "nav-betslip-on.png",
  "nav-mybets.png",
  "nav-mybets-on.png",
  "nav-account.png",
  "nav-account-on.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  if (req.mode === "navigate") {
    const nav = new URL(req.url);
    const base = new URL("./", self.location).pathname;
    const rel = nav.pathname.startsWith(base) ? nav.pathname.slice(base.length) : "";
    const sameOrigin = nav.origin === self.location.origin;
    const share = sameOrigin && rel.match(/^s\/([^/]+)\/?$/);
    const slip = sameOrigin && /^share-betslip\/?$/.test(rel);
    if (share || slip) {
      const target = share
        ? "my-bets.html?t=" + encodeURIComponent(share[1])
        : "my-bets.html" + nav.search;
      event.respondWith(Response.redirect(
        new URL(target, new URL(base, self.location.origin)).href,
        302
      ));
      return;
    }
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put("my-bets.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("my-bets.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      });
    })
  );
});
