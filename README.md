# OLM International Job Placement Corporation — Website

Recruitment website (React + Vite). **GitHub holds the source code**; **Hostinger** serves the live site (including PHP resume uploads).

## Architecture

| Layer | Where | Purpose |
|--------|--------|---------|
| **Source** | GitHub | Version history, team access, automated builds |
| **Live site** | Hostinger `public_html` | Domain, static files, `api/apply.php` |
| **Contact form** | Formspree | No file uploads |
| **Apply / resume** | `/api/apply.php` on Hostinger | Email with resume attachment |

## Local development

```bash
npm install
npm run dev
```

Apply form POSTs to `/api/apply.php` — that only works on Hostinger (or a local PHP server), not on `npm run dev` alone.

## Deploy to Hostinger (recommended: build from GitHub)

### Option A — GitHub Actions (same files for every deploy)

1. Push code to GitHub (`main` or `master`).
2. Open the repo on GitHub → **Actions** → latest **Build for Hostinger** run.
3. Download artifact **hostinger-dist** → `hostinger-deploy.zip`.
4. In hPanel **File Manager** → `public_html`:
   - Remove old `index.html`, `assets/`, `api/` (backup if needed).
   - Upload `hostinger-deploy.zip` and **extract** there (not inside a `dist/` subfolder).
5. Ensure `public_html/api/config.php` exists (copy from `config.example.php`; set `from_email` on your domain).

### Option B — Build on your PC

```bash
npm run pack:hostinger
```

Upload `hostinger-deploy.zip` the same way as above.

## Connect this folder to GitHub (first time)

1. Create a **new repository** on [GitHub](https://github.com/new) (e.g. `olm-website`). Do **not** add a README if this project already has files.
2. In this project folder:

```bash
git remote add origin https://github.com/YOUR_USERNAME/olm-website.git
git branch -M main
git push -u origin main
```

If your branch is already `master`:

```bash
git push -u origin master
```

Use a **private** repo if you prefer. Never commit `.env` or `public/api/config.php` (already in `.gitignore`).

## PHP resume email (`api/apply.php`)

On the server, copy `api/config.example.php` → `api/config.php` and set:

- `from_email` — e.g. `noreply@olmintljobplacementcorp.com` (create in Hostinger Email)
- Recipients default to Malate / Pasay inboxes in the example file

## GitHub Pages (optional preview only)

The old `npm run deploy` targets GitHub Pages at `/olm/`. That path does **not** run PHP; use it only as a preview. Production should stay on Hostinger for apply/resume.

## Cloudflare Pages (GitHub deploy)

Cloudflare’s auto Vite setup requires **Vite 6+** (this project uses Vite 6).

In **Workers & Pages → your project → Settings → Builds**:

| Setting | Value |
|---------|--------|
| Framework preset | **None** (recommended) or **Vite** |
| **Build command** | `npm ci && npm run build` |
| **Build output directory** | `dist` |
| **Deploy command** | `npx wrangler deploy --assets=./dist` **or** `npm run cf:deploy` (build + deploy). **Not** plain `npx wrangler deploy`. |
| Node.js version | **20** |

**Framework preset must be None** — not “Vite”. Cloudflare’s Vite auto-setup reads the project and fails if it thinks you use Vite 5; this repo uses **Vite 6** in `package-lock.json` but you should still build with `npm run build` and deploy **assets only**.

On retry, enable **Clear build cache** so Cloudflare does not reuse old `node_modules` with Vite 5.4.21.

Confirm the project watches GitHub **`xon27/olm-v9`** branch **`master`** and the latest commit includes Vite 6 in `package-lock.json`.

`public/` files (including `api/`) are copied to `dist/`, but **Cloudflare Pages does not run PHP** — `/api/apply.php` will not work unless you add a Worker or use a form service. Contact form via Formspree still works from the browser.

After changes, **commit, push to GitHub**, then **Retry deployment** in Cloudflare.

## Troubleshooting “works on my phone, not others”

Always deploy the **latest GitHub Actions artifact** (or a fresh `npm run pack:hostinger`). Mixed old/new `index.html` and `assets/` causes white screens for users without cache.

Verify: `https://yourdomain.com/assets/` + the `index-….js` filename from your current `index.html` must return JavaScript, not 404.