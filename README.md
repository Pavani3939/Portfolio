# Yellaturu Pavani: Portfolio

React + Vite portfolio. Only dependencies: `react`, `react-dom`, `vite`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/
npm run preview
```

## Customize before publishing
All content lives in `src/data/profile.js`.
- [ ] **GitHub profile URL** (`GITHUB_PROFILE`): inferred from your repo URLs. Confirm it is correct.
- [ ] **Repo URLs** (`projects[].repo`): taken from the links in your resume. Confirm they open.
- [ ] **Live demo** (`projects[].demo`): `null` hides the button. Set a real deployed URL only if one exists.
- [ ] `public/Pavani_Resume.pdf`: your original resume. Replace it with your latest version, keeping the filename.
- [ ] Update the title/description in `index.html` if your target roles change.

## Upload to GitHub
```bash
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

## Deploy
**Vercel:** vercel.com → Add New Project → import the repo → Framework "Vite" (auto-detected) → Deploy.
**Netlify:** Add new site → Import from Git → build command `npm run build`, publish directory `dist` → Deploy.
Share the URL the host gives you.

## Notes
No contact form on purpose: a form needs a backend or service (e.g. Formspree). Email, phone and LinkedIn links are used instead.
