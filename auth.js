// MemeRoll - login helpers (uses Supabase's official library)
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// SUPABASE_URL and SUPABASE_KEY come from app.js (both are public values)
export const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

// Returns the logged-in user, or null if nobody is logged in
export async function getUser() {
  const { data } = await sb.auth.getSession();
  return data.session ? data.session.user : null;
}

// Fills the top-right menu: "Log in", or "Upload" + "Log out"
export async function initNav() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const user = await getUser();
  if (!user) {
    nav.replaceChildren(el("a", { href: "login.html", textContent: "Log in" }));
    return;
  }
  const out = el("a", { href: "#", textContent: "Log out" });
  out.onclick = async function (e) {
    e.preventDefault();
    await sb.auth.signOut();
    location.reload();
  };
  nav.replaceChildren(el("a", { href: "upload.html", textContent: "Upload" }), out);
}
