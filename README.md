# MemeRoll

Anime, donghua, manhwa and manhua memes + fanart — browse, download, like, comment and share.

**Live site:** https://memeroll.pages.dev

**Mirror:** https://rabindra112-memeroll.github.io/Memeroll/

## Features

- Memes and fanart in four categories: anime, donghua, manhwa, manhua
- Search by series or post
- Like, download and share posts
- Comments with replies (YouTube-style sheet)
- Notifications for likes, comments, replies and new followers
- Profiles with posts, followers and "My comments"
- Reports and takedown requests
- NSFW auto-check with safe mode for staff
- Admin and moderator roles with action logs
- Ban, temporary suspension and unban
- Mobile-first design

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home, search and latest posts |
| `anime.html` | Posts of one series |
| `upload.html` | Upload a meme or fanart |
| `profile.html` | Profile, posts and comments |
| `notifications.html` | Likes, comments, replies and follows |
| `admin.html` | Admin panel |
| `mod.html` | Moderator panel |

## Roles

- **Admin** — full control: posts, comments, reports, moderators, bans and suspensions.
- **Moderator** — approve/reject pending uploads, delete comments and suspend accounts.
- **User** — upload, comment, reply, like, follow and report.

## Tech

- HTML, CSS and JavaScript (no build step)
- Supabase for login, database and image storage
- GitHub Pages for hosting

## Project files

| File | Purpose |
|---|---|
| `index.html` | Home page |
| `anime.html` | Series page with memes and fanart |
| `upload.html` | Upload form |
| `profile.html` | User profile |
| `notifications.html` | Notifications |
| `admin.html` | Admin panel |
| `mod.html` | Moderator panel |
| `app.js` | Shared helpers and Supabase config |
| `auth.js` | Login helpers and navigation |
| `style.css` | Shared styles |

## Content rules

- Memes and fanart are credited to their uploaders.
- Fanart is only uploaded with the artist's permission and credit in the tags.
- Adult or unsafe uploads are checked before they appear in public lists.
- Reports and takedown requests are reviewed by the admin.

## Note

`app.js` contains the public Supabase URL and publishable key. These are safe for
the browser. Never commit the service_role key, database password or any private
secret to this repository.
