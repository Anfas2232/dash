# Netlify deploy — IMPORTANT

Your GitHub repo must include these files at the **repo root**:

```
app.jsx          ← entire dashboard (required)
index.css
index.html
vite.config.js
package.json
package-lock.json
netlify.toml
public/_redirects
```

Do **NOT** rely on a `src/` folder — it is not used anymore.

## Push commands

```bash
cd d:\cu\iwrite-dashboard
git add app.jsx index.css index.html vite.config.js package.json package-lock.json netlify.toml public
git commit -m "Fix deploy: single app.jsx at repo root"
git push
```

## Verify on GitHub

Open your repo on github.com and confirm `app.jsx` is visible at the root (not inside `src/`).

## Netlify settings

- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: *(leave empty)*
