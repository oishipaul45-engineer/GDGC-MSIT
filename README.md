# GDGC MSIT — Byte's Illustrated Universe

**Let's build cool stuff!** An independent student web-development submission inspired by Google Developer Groups on Campus at Meghnad Saha Institute of Technology, Kolkata.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?logo=react) ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

<img src="frontend/public/byte-universe/collage.svg" alt="Byte's illustrated creative community" width="680" />

## Experience

Retro lettering and Google-inspired colours connect individually styled chapters, an animated 3D mascot, domain explorer, event comic archive, community memories, a personality quiz, creative playground and Byte guide. Members receive a digital website pass, and admins can search member records, view domain analytics and export CSV. Event bookmarks are browser-local; registrations for events link to official pages. A website account is not an official GDG membership credential.

## Local setup (Windows PowerShell)

Requires Python 3.12, Node and npm.

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\.venv\Scripts\python.exe -m backend.main --create-admin
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8010
```

In another terminal:

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open http://127.0.0.1:5173. Admin access: `/admin/login`. No public admin registration. If Windows blocks a compiled dependency, use the approved pure-Python distribution or contact your administrator; do not disable system security.

## Verification

From the root: ` .\.venv\Scripts\python.exe backend/smoke_test.py ` runs HTTP tests using a disposable SQLite database, including registration, login, duplicate rejection, password hashing, privilege separation, logout and persistence across restart.

From `frontend`: `npm.cmd run build`. For optional browser QA, run `npm.cmd install --no-save --package-lock=false playwright`, then `npx.cmd playwright install chromium` and `node qa/browser.mjs` with both local servers running. This checks mobile/tablet/desktop overflow, image loading, theme persistence, key navigation and screenshots. Review the screenshots manually for composition and readable contrast.

## Deployment

The Dockerfile builds Vite and serves it with FastAPI on a single origin. Configure a persistent volume mounted at `/data` and environment variables `GDGC_DB_PATH=/data/gdgc.db`, `COOKIE_SECURE=1`, `ALLOWED_ORIGINS=https://YOUR-DEPLOYED-DOMAIN` on your HTTPS host (e.g. Railway). Use one replica for SQLite. Generate a public domain and set its exact URL before accepting registrations. Provision an admin via `python -m backend.main --create-admin` **inside the deployed container with its mounted volume**, not the local machine. Do not commit credentials, database or CSV exports. Back up the persistent volume. For public production use add edge rate limiting, operational monitoring and a privacy notice; confirm image usage rights before publishing.

## Sources

See [ASSET-SOURCES.md](ASSET-SOURCES.md) for archive photograph credits and official community references. Original illustrations are independent project artwork. No Google endorsement is implied.
