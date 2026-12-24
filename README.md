# Charish Yadav — Portfolio

Personal portfolio website for Nagalla Venkata Charish Yadav, built with plain HTML, CSS, and JavaScript (no framework or build step).

## Structure

- `index.html` — Page markup, metadata, Open Graph tags, and project/experience content
- `style.css` — Layout, typography, light/dark theme (`prefers-color-scheme`), and responsive styles
- `script.js` — Interactive PhoenixRPA self-healing simulation demo and clipboard copy button
- `favicon.svg` — Site icon

## Adding Project Screenshots

1. Create an `images/` folder in the repository root.
2. Add your screenshots using these filenames (or update the `<img src="...">` paths in `index.html`):
   - `images/phoenixrpa.png`
   - `images/adaptiverag.png`
   - `images/prajaai.png`
   - `images/udhaarbook.png`
   - `images/flowpilot.png`
   - `images/cloud-ai-data-platform.png`
3. Uncomment the corresponding `<figure class="shot">` block under the matching project in `index.html`.

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy to GitHub Pages

1. Push the files (`index.html`, `style.css`, `script.js`, `favicon.svg`, and optional `images/`) to a GitHub repository (for example, `charish68.github.io` for a user site, or `portfolio` for a project site).
   - Note: if deploying to a project repository (`https://charish68.github.io/<repo-name>/`), update the `og:url` meta tag in `index.html` to match.
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then click **Save**.
5. Wait a minute for GitHub Actions to publish the site, then open your GitHub Pages URL.
