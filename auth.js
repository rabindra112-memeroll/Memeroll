// MemeRoll - login helpers (uses Supabase's official library)
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// SUPABASE_URL and SUPABASE_KEY come from app.js (both are public values)
export const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

// Returns the logged-in user, or null if nobody is logged in
export async function getUser() {
  const { data } = await sb.auth.getSession();
  return data.session ? data.session.user : null;
}

// True only when the logged-in user is in the admins table
export async function isAdmin() {
  const { data, error } = await sb.rpc("is_admin");
  return !error && data === true;
}

// Fills the top-right menu:
// guests see Contact + Log in,
// members see Admin + Upload + People + Profile + Contact + Log out
export async function initNav() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const contact = el("a", { href: "contact.html", textContent: "Contact" });
  const user = await getUser();
  if (!user) {
    nav.replaceChildren(contact, el("a", { href: "login.html", textContent: "Log in" }));
    return;
  }
  const out = el("a", { href: "#", textContent: "Log out" });
  out.onclick = async function (e) {
    e.preventDefault();
    await sb.auth.signOut();
    location.reload();
  };
  const links = [];
  if (await isAdmin()) {
    links.push(el("a", { href: "admin.html", textContent: "Admin" }));
  }
  links.push(el("a", { href: "upload.html", textContent: "Upload" }));
  // Find people: search accounts and follow them
  links.push(el("a", { href: "people.html", textContent: "People" }));
  // profile.html without ?u opens your own profile
  links.push(el("a", { href: "profile.html", textContent: "Profile" }));
  links.push(contact);
  links.push(out);
  nav.replaceChildren.apply(nav, links);
      }
