# Vaydang Madeu — Portfolio

A single-page portfolio site built with plain HTML, CSS and JavaScript — no build step, no
dependencies. Sidebar "dashboard" layout with a scrollspy nav, a light/dark theme toggle, an
interactive code-preview panel in the hero, animated skill meters, and full project/experience/
education detail.

## Files

```
index.html    Page content and structure
styles.css    All styling (dual theme via CSS variables)
script.js     Theme toggle, scrollspy, code tabs, scroll reveal, meter animation
```

## Run it locally

Just open `index.html` in a browser — no server needed.

## Publish it on GitHub Pages

1. Create a new **public** GitHub repository (e.g. `portfolio`, or `Vaydang2002.github.io` if
   you want it at the root of your GitHub domain).
2. Upload `index.html`, `styles.css` and `script.js` to the repository — either drag-and-drop
   them on the GitHub website, or via git:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, open the repository, then go to **Settings** (top tab row of the repo — you must
   be the owner to see it). If you don't see **Settings**, check the repo is **Public**
   (Settings → General → Danger Zone → Change visibility), since Pages needs a public repo on
   free personal accounts.
4. In the left sidebar of Settings, find **Pages** (under "Code and automation").
5. Under **Build and deployment → Source**, choose **Deploy from a branch**.
6. Under **Branch**, select `main` and folder `/ (root)`, then **Save**.
7. Wait a minute, then refresh the Pages settings — your live URL appears at the top:
   - `https://<your-username>.github.io/<repo-name>/` (normal repo), or
   - `https://<your-username>.github.io/` (if the repo is named `<your-username>.github.io`)

## Customising

- **Text & links**: edit `index.html` directly — every section is plain HTML.
- **Colours & fonts**: design tokens are CSS variables at the top of `styles.css`
  (`:root { ... }` and the `[data-theme="dark"]` / `[data-theme="light"]` blocks).
- **Skill meter percentages**: edit the `style="--pct:XX%"` values in the Skills section of
  `index.html`.
- **Code editor tabs**: the hero's `Profile.kt` / `FitnessApp.kt` / `skills.json` panel is
  editable directly in the `.editor-pane` blocks in `index.html`.
