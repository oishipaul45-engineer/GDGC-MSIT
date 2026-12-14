<div align="center">
  <img src="docs/readme/cover.svg" width="100%" alt="GDGC MSIT — The Next Collective, featuring Byte, the yellow robot mascot" />

  <h1>GDGC MSIT · The Next Collective</h1>
  <p><strong>Learn together. Build boldly. Stay curious.</strong></p>
  <p>An illustrated, interactive campus community experience — with a real membership system behind the magic.</p>

  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js-161616?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />

  <br/>
  <img src="https://img.shields.io/badge/Responsive-Mobile%20%7C%20Tablet%20%7C%20Desktop-4285F4?style=flat-square" alt="Responsive layout" />
  <img src="https://img.shields.io/badge/Themes-Day%20%26%20Night-FBBC05?style=flat-square" alt="Day and night themes" />
  <img src="https://img.shields.io/badge/Access-Member%20%26%20Admin-34A853?style=flat-square" alt="Member and admin access" />
  <img src="https://img.shields.io/badge/Mascot-Meet%20Byte-EA4335?style=flat-square" alt="Meet Byte" />

  <p><a href="#the-experience">Explore</a> · <a href="#the-byte-universe">Artwork</a> · <a href="#under-the-hood">Architecture</a> · <a href="#run-locally">Run locally</a> · <a href="#verification">Testing</a></p>
</div>

---

## The experience

GDGC MSIT — The Next Collective is an independent student-built website inspired by Google Developer Groups on Campus at Meghnad Saha Institute of Technology, Kolkata. Rather than presenting a conventional club directory, it takes visitors on a playful journey through the community, its technical domains, events, creative experiments and membership opportunities.

A retro-doodle visual language connects each chapter: warm paper, bold cobalt outlines, Google-inspired accents, comic panels and original robot artwork. Behind the expressive interface is a React application connected to a FastAPI backend and a persistent SQLite database.

> **Design philosophy:** make curiosity feel welcoming, make exploration feel rewarding, and make joining the community simple.

<table>
<tr>
<td width="50%" valign="top"><img src="frontend/public/byte-universe/story-1.svg" width="100%" alt="Original illustrated Byte story panel"/><h3>01 · Discover</h3>Meet Byte and explore the community's purpose through original visual storytelling.</td>
<td width="50%" valign="top"><img src="frontend/public/byte-universe/story-2.svg" width="100%" alt="Original technology and creativity story panel"/><h3>02 · Explore</h3>Find technical domains, try the personality quiz and experiment in the creative playground.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="frontend/public/byte-universe/event-0.svg" width="100%" alt="Illustrated comic-style event artwork"/><h3>03 · Connect</h3>Browse event cards, milestones, bookmarks and source-credited community updates.</td>
<td width="50%" valign="top"><img src="frontend/public/byte-universe/finale.svg" width="100%" alt="Byte's invitation to join the community"/><h3>04 · Belong</h3>Create an account, discover your domain and download a digital website membership pass.</td>
</tr>
</table>

## Meet Byte

<img align="right" src="frontend/public/byte-universe/collage.svg" width="42%" alt="Original illustration of Byte with coding and creative tools" />

**A small robot with very big ideas.** Byte is more than a decorative mascot: he is the playful thread connecting the visual identity and the interactive experience.

- Real-time 3D rendering with React Three Fiber and Three.js.
- Floating, waving, blinking and pointer-responsive movement.
- Click-to-talk voice clips, changing dialogue and a comic speech bubble.
- Interactive guide to help visitors navigate the site.
- Reduced-motion support for animated interactions.

Voice playback is opt-in through a click. Locally stored audio clips are used instead of depending on a browser's default speaking voice. Audio availability still depends on the browser and device.

<br clear="all" />

## The Byte universe

Five domains, five illustrated worlds. Each visual is part of the original website artwork, not a stock photograph.

<table>
<tr><td width="50%" align="center"><img src="frontend/public/byte-universe/domain-web.svg" width="100%" alt="Byte in the web development world"/><strong>Web &amp; App Development</strong><br/>Interfaces, applications and digital experiences.</td><td width="50%" align="center"><img src="frontend/public/byte-universe/domain-ai.svg" width="100%" alt="Byte in the AI and machine learning world"/><strong>AI / ML</strong><br/>Machine learning, data and intelligent systems.</td></tr>
<tr><td align="center"><img src="frontend/public/byte-universe/domain-cloud.svg" width="100%" alt="Byte in the cloud technology world"/><strong>Cloud</strong><br/>Infrastructure, architecture and deployment.</td><td align="center"><img src="frontend/public/byte-universe/domain-design.svg" width="100%" alt="Byte in the UI and UX design world"/><strong>UI / UX</strong><br/>Research, interaction and visual design.</td></tr>
<tr><td colspan="2" align="center"><img src="frontend/public/byte-universe/domain-management.svg" width="50%" alt="Byte in the community management world"/><br/><strong>Management</strong><br/>Organize, communicate and build community.</td></tr>
</table>

## Two moods. One universe.

<img src="docs/readme/theme.svg" width="100%" alt="Illustrated day and night navigation toggle showing awake and sleepy Byte" />

The custom navigation switch features a miniature Byte who slides between a sunny sky and a starry night. Theme preference is retained in local storage. The illustration above explains the design concept; it is not a browser screenshot.

| Experience | Implementation |
| :--- | :--- |
| Visual identity | Retro typography, original illustrations, individual chapter palettes |
| Interactive design | Hover states, smooth transitions, scroll reveals and motion |
| Community discovery | Domain explorer, event filters, timeline and social highlights |
| Creative experiments | Domain personality quiz and configurable visual playground |
| Event bookmarks | Local browser storage with official event links |
| Responsive layout | Mobile, tablet and desktop media queries |
| Accessibility | Keyboard interaction, focus states and reduced-motion handling |

## More than a landing page

<table>
<tr><th width="50%">Member experience</th><th width="50%">Admin experience</th></tr>
<tr><td valign="top"><ul><li>Two-step registration</li><li>Account login and logout</li><li>Persistent membership information</li><li>Domain recommendation from quiz</li><li>Personal digital website pass</li><li>Downloadable PNG pass</li></ul></td><td valign="top"><ul><li>Separate restricted sign-in</li><li>Server-side role verification</li><li>Searchable member directory</li><li>Submitted registration information</li><li>Domain distribution analytics</li><li>CSV export</li></ul></td></tr>
</table>

Member details include name, email, college, department, year and interested domain. Passwords are hashed and never exposed in the directory. A website account or pass is not an official GDG membership credential.

## Under the hood

<img src="docs/readme/architecture.svg" width="100%" alt="Architecture showing React frontend communicating with FastAPI and SQLite" />

### Technology stack

| Layer | Technologies |
| :--- | :--- |
| Frontend | ![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white) |
| Routing & 3D | ![React Router](https://img.shields.io/badge/React_Router-CA4245?logo=reactrouter&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-111111?logo=threedotjs&logoColor=white) React Three Fiber, Drei |
| Backend | ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white) Uvicorn |
| Data | ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white) SQLAlchemy ORM |
| Authentication | pwdlib / Argon2, hashed session tokens, HTTP-only cookies |
| Tooling | ![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white) ![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white) Playwright, TypeScript compiler |

### API reference

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API and database health |
| `POST` | `/api/auth/register` | Register a member |
| `POST` | `/api/auth/login` | Member sign-in |
| `POST` | `/api/admin/login` | Admin sign-in |
| `GET` | `/api/auth/me` | Current authenticated account |
| `POST` | `/api/auth/logout` | Invalidate session |
| `GET` | `/api/admin/members` | Admin-only member records |

### Security approach

The backend hashes passwords with Argon2, stores session token digests instead of raw tokens, uses HTTP-only session cookies and checks admin privileges server-side. Public registration creates member accounts only. Admin accounts are provisioned through a private backend command. Local database files, credentials and exports must not be committed.

## Project structure

```text
GDGC-MSIT/
├── frontend/
│   ├── public/
│   │   ├── byte-universe/       # Original illustrated worlds
│   │   ├── byte-cute/           # Local voice clips
│   │   ├── community/          # Community archive assets
│   │   └── social/             # Source-credited social assets
│   ├── src/
│   │   ├── App.tsx              # Routes, landing, auth and 3D Byte
│   │   ├── Experience.tsx       # Interactive features
│   │   ├── SocialHighlights.tsx # Community chronicles
│   │   ├── byte-toggle.css      # Animated theme switch
│   │   └── byte-voice.css       # Dialogue styling
│   ├── qa/browser.mjs           # Browser smoke checks
│   └── vite.config.ts
├── backend/
│   ├── main.py                 # FastAPI, database and auth
│   ├── requirements.txt
│   └── smoke_test.py           # Isolated HTTP auth tests
├── docs/readme/                # README-only illustrations
├── ASSET-SOURCES.md
├── Dockerfile
└── README.md
```

## Run locally

**Requirements:** Python 3.12, Node.js, npm and Git. The following commands are for Windows PowerShell.

### 1. Clone and configure

```powershell
git clone https://github.com/oishipaul45-engineer/GDGC-MSIT.git
cd GDGC-MSIT
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
```

### 2. Provision an administrator and start the API

```powershell
.\.venv\Scripts\python.exe -m backend.main --create-admin
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8010
```

Choose an admin email and a password of at least 10 characters when prompted. Keep the API terminal running.

### 3. Start the frontend in a second terminal

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

| Page | Local URL |
| :--- | :--- |
| Landing page | [127.0.0.1:5173](http://127.0.0.1:5173/) |
| Member registration | [127.0.0.1:5173/join](http://127.0.0.1:5173/join) |
| Member login | [127.0.0.1:5173/login](http://127.0.0.1:5173/login) |
| Member pass | [127.0.0.1:5173/passport](http://127.0.0.1:5173/passport) |
| Admin login | [127.0.0.1:5173/admin/login](http://127.0.0.1:5173/admin/login) |
| Admin dashboard | [127.0.0.1:5173/admin](http://127.0.0.1:5173/admin) |
| API documentation | [127.0.0.1:8010/docs](http://127.0.0.1:8010/docs) |

Vite proxies `/api` to the local backend on port 8010. The development servers must both be running for authentication. If an approved compiled Python dependency is blocked by Windows security, use an approved pure-Python alternative or consult the system administrator.

## Verification

From the repository root:

```powershell
.\.venv\Scripts\python.exe backend/smoke_test.py
```

The script uses a temporary database to check registration, duplicate email rejection, member/admin separation, password hashing, logout and persistence after restart. It does not modify real member records.

From `frontend`:

```powershell
npm.cmd run build
npm.cmd install --no-save --package-lock=false playwright
npx.cmd playwright install chromium
node qa/browser.mjs
```

Run the browser checks with both servers active. The script checks key navigation, theme persistence, image loading and horizontal overflow at mobile, tablet and desktop sizes. Review screenshots manually; repeat checks after interface changes. If the locally installed browser launcher is restricted, use an approved browser configuration. Test scripts are included; their presence is not a claim that every test passed on the latest commit.

<details>
<summary><strong>Deployment and production configuration</strong></summary>

The included Dockerfile builds the frontend and serves it through FastAPI. For public use, configure HTTPS and a persistent volume (for example, `/data`), set `GDGC_DB_PATH=/data/gdgc.db`, `COOKIE_SECURE=1` and `ALLOWED_ORIGINS=https://YOUR-DOMAIN`. Provision the administrator inside the deployed environment with its mounted database. Use one replica for SQLite, back up data, add rate limiting and monitoring, and provide a privacy notice before accepting real registrations. Confirm rights to republish community photographs and generated voice audio.

</details>

## Community & credits

This website is an independent student submission, not an official Google product. The website includes relevant community archive and social updates; source information is documented in [ASSET-SOURCES.md](ASSET-SOURCES.md). The README intentionally uses only original illustrations, diagram graphics and technology badges — no community photographs or social-media images.

**Official community resources:** [GDG chapter](https://gdg.community.dev/gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india/) · [LinkedIn](https://www.linkedin.com/company/google-developer-group-on-campus-msit/)

---

<div align="center">
  <h3>Good ideas begin with curiosity.</h3>
  <p>Designed and developed by <a href="https://github.com/oishipaul45-engineer">Oishi Paul</a>.</p>
  <p><a href="https://github.com/oishipaul45-engineer/GDGC-MSIT"><img src="https://img.shields.io/badge/Explore_the_repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="Explore the repository" /></a></p>
  <p><sub>Built for the curious · GDGC MSIT · 2026</sub></p>
</div>
