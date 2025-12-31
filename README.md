# Lab 6 — Next.js (MSc. Tran Vinh Khiem)

**Status:** Exercises 1–4 implemented and verified (build succeeded). Ready for submission after the checklist below.

---

## 🔧 What’s included

- Exercise 1: Dynamic blog using **Pages Router** (SSG + fallback: true)
  - `data/posts.json`, `pages/index.js`, `pages/blog/[id].js`
- Exercise 2: Dashboard using **App Router** (Server + Client components)
  - `app/dashboard/layout.js`, `app/dashboard/page.js`, `app/dashboard/SettingsToggle.js`
- Exercise 3: API route and middleware
  - `pages/api/secret.js` and `middleware.ts` (checks `x-api-key` against `.env.local`)
- Exercise 4: Image & Font optimization
  - `public/large-photo.svg`, `pages/image-demo.js`, `app/layout.js` (Inter font via `next/font/google`)

---

## ✅ Pre-submission checklist (do these before pushing)

1. Run the production build locally and ensure it succeeds:

   ```bash
   npm install
   npm run build
   ```

2. Ensure `.env.local` contains your secret and is NOT committed (it is listed in `.gitignore`):

   ```env
   API_KEY=lab6secret
   ```

3. Run the dev server to verify interactive pages:

   ```bash
   npm run dev
   # open http://localhost:3000
   ```

4. Quick manual checks:

   - Home `/` lists posts
   - `/blog/1` → individual post
   - `/dashboard` → server-rendered profile + client settings toggle
   - `/image-demo` → compare `<img>` vs `next/image`
   - `/api/secret` → needs header `x-api-key: lab6secret` (returns 401 without it)

5. (Optional) Add screenshots or GIFs demonstrating:

   - fallback loading behavior (add post to `data/posts.json` without restarting dev server)
   - image CLS improvement

6. Add any required student metadata (name, student ID) to the repo or submission form.

---

## How to submit to GitHub

```bash
# init repo (if not already a git repo)
git init
git add .
git commit -m "chore: Lab 6 Next.js — Exercises 1-4"
# create repo on GitHub and push (replace <user> and <repo>)
git branch -M main
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

Or use HTTPS if you prefer:

```bash
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

---

## Deployment (optional)

- Deploy to Vercel: import the GitHub repo in Vercel and add `API_KEY` in the project environment.

---

## Notes & Next steps

- CI: You can add a GitHub Actions workflow to run `npm run build` on push.
- Capstone project: scaffolded separately if you want to continue.

---

If you want, I can:

- run `npm run lint` and fix lint issues (if any),
- add a simple GitHub Action to run `npm run build`,
- create a `LICENSE` file and commit screenshots.
