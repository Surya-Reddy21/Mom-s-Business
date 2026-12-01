# Deployment to GitHub Pages

The site builds to static files in `dist/` and is deployed by the workflow in [deploy.yml](../.github/workflows/deploy.yml). It works at `https://USERNAME.github.io/REPOSITORY/` and does not assume a custom domain.

## One-time repository setup

1. Create a GitHub repository and push this project to the `main` branch.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Optional: open **Settings > Secrets and variables > Actions > Variables** and add the variables in the next section.
5. Push to `main` (or run the workflow manually from the **Actions** tab). The deployed address appears in the workflow summary.

## Repository variables

Add these as **variables**, not secrets. Everything prefixed `VITE_` is public in the built site.

| Variable | Example |
| --- | --- |
| `VITE_API_MODE` | `mock` until the backend exists, then `real` |
| `VITE_API_BASE_URL` | `https://api.example.com` |
| `VITE_WHATSAPP_NUMBER` | `919876543210` |
| `VITE_STORE_PHONE` | `+91 98765 43210` |
| `VITE_STORE_ADDRESS` | The store's full address |
| `VITE_STORE_HOURS` | `Monday to Sunday, 10:00 AM - 9:00 PM` |
| `VITE_MAPS_URL` | The store's Google Maps link |
| `VITE_INSTAGRAM_URL` | The store's Instagram profile URL |
| `VITE_YOUTUBE_URL` | The store's YouTube channel URL |

`VITE_BASE_PATH` and `VITE_SITE_URL` are set automatically by the workflow from the repository name and owner.

## What the workflow does

1. Installs dependencies with `npm ci`.
2. Runs `npm run lint`.
3. Runs `npm test`.
4. Runs `npm run build` with the correct base path.
5. Uploads `dist/` and deploys it to GitHub Pages.

A failing lint, test or build step stops the deployment.

## How refresh and deep links work

- Pages use hash URLs such as `https://USERNAME.github.io/REPOSITORY/#/shop`. The server always serves `index.html`, so refreshing never produces a 404.
- If someone opens a path without the hash, such as `/REPOSITORY/shop`, GitHub Pages serves the generated `404.html`, which redirects to `/REPOSITORY/#/shop`.

## Verifying a build locally

```sh
npm run verify:pages
```

This builds into `dist-verify/` with a project base path and checks asset URLs, the 404 redirect, `robots.txt`, `sitemap.xml`, canonical and Open Graph tags, code splitting, and that no secret-like strings or backend-only services are in the bundle. Pass `--base /my-repo/ --site-url https://me.github.io/my-repo/` to test your real repository name.

To serve a build under a subpath for manual testing, copy the contents of `dist-verify/` into a folder named like your repository and serve its parent folder with any static file server.

## Using a custom domain later

Set `VITE_BASE_PATH=/` and `VITE_SITE_URL=https://www.example.com/` in the workflow, add the domain under **Settings > Pages**, and keep or replace hash routing as needed.

## Troubleshooting

- **Blank page with 404 errors for assets:** the base path does not match the repository name. Check `VITE_BASE_PATH` in the workflow.
- **Changes do not appear:** check the **Actions** tab for a failed lint, test or build step.
- **The banner says "Demonstration mode":** the site is running in mock mode. Set `VITE_API_MODE=real` and `VITE_API_BASE_URL` once the backend is live.
