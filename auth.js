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

// True when this user is in the moderators table
export async function isMod(userId) {
  if (!userId) return false;
  const { data, error } = await sb.rpc("is_mod", { p_user: userId });
  return !error && data === true;
}

// Fills the top-right menu:
// guests see Contact + Log in,
// members see the bell + Admin or Mod + Upload + People + Profile + Contact + Log out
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
    if (!confirm("Log out of MemeRoll?")) return;
    await sb.auth.signOut();
    location.reload();
  };

  // The bell shows how many notifications you have not opened yet
  const bell = el("a", {
    href: "notifications.html",
    className: "bell",
    title: "Notifications",
    "aria-label": "Notifications"
  }, [el("span", { textContent: "\uD83D\uDD14" })]);

  const links = [bell];
  if (await isAdmin()) {
    links.push(el("a", { href: "admin.html", textContent: "Admin" }));
  } else if (await isMod(user.id)) {
    // A moderator sees only the Mod panel, not the full Admin panel
    links.push(el("a", { href: "mod.html", textContent: "Mod" }));
  }
  links.push(el("a", { href: "upload.html", textContent: "Upload" }));
  // Find people: search accounts and follow them
  links.push(el("a", { href: "people.html", textContent: "People" }));
  // profile.html without ?u opens your own profile
  links.push(el("a", { href: "profile.html", textContent: "Profile" }));
  links.push(contact);
  links.push(out);
  nav.replaceChildren.apply(nav, links);

  // Small number on the bell. If this fails, the bell still works.
  try {
    const res = await sb
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false);
    const count = res.count || 0;
    if (count > 0) {
      bell.append(el("span", {
        className: "count",
        textContent: count > 99 ? "99+" : String(count)
      }));
    }
  } catch (e) {
    // no number, no problem
  }
}
