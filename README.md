# K + W Heizung und Sanitär Website

Static website prepared for GitHub Pages.

## Upload to GitHub

1. Create a GitHub repository named `kwsanitaer`.
2. Upload all files from this folder into the repository root.
3. In GitHub, open `Settings` -> `Pages`.
4. Set `Source` to `Deploy from a branch`.
5. Select branch `main` and folder `/ (root)`.
6. Save.

The site will be available at:

```text
https://<github-username>.github.io/kwsanitaer/
```

## Cloudflare Pages

For Cloudflare Pages, upload the contents of this folder as the deployment root.
Do not upload the parent folder itself as an extra nested directory.

The HTML files first try root-relative asset paths such as `/styles.css` and
fall back to local relative paths such as `styles.css`. This makes the site
work both at a domain root and in a nested preview/subpath.

## Notes

- This is a plain static site: HTML, CSS, JavaScript, and local image assets.
- No build step or package install is required.
- `.nojekyll` is included so GitHub Pages serves the files exactly as uploaded.
- `_headers` is included for Cloudflare Pages so CSS and JavaScript are served with explicit content types.
- The contact form opens the visitor's email client via `mailto:`.
