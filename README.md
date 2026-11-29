# ice-gh-page

Next.js static site deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
```

Produces a static export in `./out`.

## Deploy

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the static export and deploys it to GitHub Pages.

**One-time setup:** in the GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

Site URL after the first successful deploy: [https://ice-ink.github.io/ice-gh-page/](https://ice-ink.github.io/ice-gh-page/)
