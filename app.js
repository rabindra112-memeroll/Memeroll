// MemeRoll - shared code (har page isse use karta hai)

// Ye dono cheezein PUBLIC hoti hain, inhe chhupane ki zaroorat nahi.
// Kabhi bhi yahan "secret" ya "service_role" key mat daalna.
const SUPABASE_URL = "https://mlmimjxalpxjvrgksnzj.supabase.co";
const SUPABASE_KEY = "sb_publishable_5I3QmqVp_WTcHdh_xVitbw_5Kwi6AUo";

// Database se data mangwane wala chhota helper
async function db(path) {
  const res = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
    headers: { apikey: SUPABASE_KEY }
  });
  if (!res.ok) throw new Error("Database error " + res.status);
  return res.json();
}

// Naya HTML element banane ka helper (text ko text hi rakhta hai, isliye safe)
function el(tag, props, children) {
  const node = Object.assign(document.createElement(tag), props || {});
  (children || []).forEach(function (c) { node.append(c); });
  return node;
}

// Download link: Supabase ko bolta hai ki file ko "save" karo, kholo mat
function downloadUrl(meme) {
  const clean = meme.file_url.split("?")[0];
  const ext = clean.split(".").pop();
  return clean + "?download=memeroll-" + meme.id + "." + ext;
}

// Har page ke neeche footer: About · Terms · Privacy · Contact
function addFooter() {
  if (document.querySelector("footer.sitefoot")) return;
  const foot = document.createElement("footer");
  foot.className = "sitefoot";
  const links = [
    ["about.html", "About"],
    ["terms.html", "Terms"],
    ["privacy.html", "Privacy"],
    ["contact.html", "Contact"]
  ];
  links.forEach(function (pair, i) {
    if (i) foot.append(el("span", { className: "sep", textContent: "\u00B7" }));
    foot.append(el("a", { href: pair[0], textContent: pair[1] }));
  });
  document.body.append(foot);
}

// Page load hone par ek hi baar footer lagao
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
