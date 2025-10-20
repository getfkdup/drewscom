# Drewscom — GitHub Pages

This folder is ready to publish on **GitHub Pages**.

## Quick publish (no command line)
1. Go to https://github.com/new and create a public repo (e.g., `drewscom-site`).
2. Click **Upload files** and upload **all files** from this folder (including the hidden `.nojekyll` file).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source = Deploy from a branch**.
5. Set **Branch = `main`** (or `master`) and **Folder = `/ (root)`**, then **Save**.
6. Wait a minute. Your site will be live at:  
   `https://<your-username>.github.io/drewscom-site/`

### Optional: custom domain later
- In **Settings → Pages**, add your domain (e.g., `drewscom.com`).
- Add a file named **CNAME** in the repo root containing only your domain.
- At your registrar, point DNS to GitHub Pages (A records to 185.199.108.153, .109.153, .110.153, .111.153; CNAME `www` → `<username>.github.io`).

### Notes
- `.nojekyll` prevents Jekyll from interfering with assets.
- `404.html` handles broken links gracefully.
- If iOS blocks local previews, upload to GitHub first, then view the live URL.

## If “Deploy from a branch” is missing
GitHub is moving people to **GitHub Actions** for Pages. Use this method:

1. Create a **public** repo (e.g., `drewscom-site`) and upload **all files**, including the `.github` folder.
2. Go to the **Actions** tab and **enable workflows** if prompted.
3. Push/commit to the `main` branch — the workflow **Deploy Drewscom site to GitHub Pages** will run.
4. After it finishes, the site URL appears in the workflow summary and under **Settings → Pages**.

The workflow file lives at `.github/workflows/pages.yml` and deploys the root of the repo as a static site.
