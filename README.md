# Vaydang Madeu — Portfolio

A single-page portfolio site built with plain HTML, CSS and JavaScript (no build step, no dependencies).

## Files

```
index.html    Page content and structure
styles.css    All styling (dark "control room" theme)
script.js     Nav toggle, scroll reveal, hero terminal typing effect
```

## Run it locally

Just open `index.html` in a browser — no server needed.

## Publish it on GitHub Pages

1. Create a new **public** GitHub repository (e.g. `portfolio`, or `Vaydang2002.github.io` if you want it at the root of your GitHub domain).
2. Upload these three files (`index.html`, `styles.css`, `script.js`) to the repository — either drag-and-drop them on the GitHub website, or via git:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to the repo's **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, select `main` and folder `/ (root)`, then **Save**.
6. Wait a minute, then refresh the Pages settings — your live URL will appear at the top:
   - `https://<your-username>.github.io/<repo-name>/` (normal repo), or
   - `https://<your-username>.github.io/` (if the repo is named `<your-username>.github.io`)

## Customising

- **Text & links**: edit `index.html` directly — every section (About, Skills, Work, Experience, Education, Contact) is plain HTML.
- **Colours & fonts**: all design tokens are CSS variables at the top of `styles.css` (`:root { ... }`).
- **GitHub / LinkedIn links**: update the `href` values in the header, hero and contact sections of `index.html` once your profile URLs are finalised.
- **Project links**: replace the placeholder GitHub repository links with your actual repo URLs.
