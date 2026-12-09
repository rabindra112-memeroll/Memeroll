// MemeRoll - shared code (used by every page)

// These two values are PUBLIC. Never put a secret or service_role key here.
const SUPABASE_URL = "https://mlmimjxalpxjvrgksnzj.supabase.co";
const SUPABASE_KEY = "sb_publishable_5I3QmqVp_WTcHdh_xVitbw_5Kwi6AUo";

// Small helper to fetch data from the database
async function db(path) {
  const res = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
    headers: { apikey: SUPABASE_KEY }
  });
  if (!res.ok) throw new Error("Database error " + res.status);
  return res.json();
}

// Helper to create one HTML element (text stays text, so it is safe)
function el(tag, props, children) {
  const node = Object.assign(document.createElement(tag), props || {});
  (children || []).forEach(function (c) { node.append(c); });
  return node;
}

// Download link: ask Supabase to save the file, not open it
function downloadUrl(meme) {
  const clean = meme.file_url.split("?")[0];
  const ext = clean.split(".").pop();
  return clean + "?download=memeroll-" + meme.id + "." + ext;
}

// Footer on every page: About · Terms · Privacy · Download App · Contact
function addFooter() {
  if (document.querySelector("footer.sitefoot")) return;
  const foot = document.createElement("footer");
  foot.className = "sitefoot";
  const links = [
    ["about.html", "About"],
    ["terms.html", "Terms"],
    ["privacy.html", "Privacy"],
    ["https://github.com/rabindra112-memeroll/Memeroll/releases/latest/download/MemeRoll.apk", "Download App"],
    ["contact.html", "Contact"]
  ];
  links.forEach(function (pair, i) {
    if (i) foot.append(el("span", { className: "sep", textContent: "\u00B7" }));
    foot.append(el("a", { href: pair[0], textContent: pair[1] }));
  });
  document.body.append(foot);
}

// Add the footer once when the page loads
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", addFooter);
} else {
  addFooter();
}

// Register the service worker (makes the site installable as an app)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      // no service worker, no problem
    });
  });
}
