# Aditi Shastri Portfolio

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript.

## Local preview

From the project directory, run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project assets to add

The project currently contains no screenshots, certificate scans, award images, or local resume PDF. The site uses clearly labelled placeholders for the project visuals rather than fabricated screenshots.

Add verified project images under `assets/projects/` using these suggested names:

- `urbaneye-satellite-source.jpg`
- `urbaneye-qgis-overlay.png`
- `urbaneye-change-output.png`
- `urbaneye-workflow.png`
- `marketplace-dashboard.png`
- `marketplace-eda.png`

Add certificate or award images under `assets/certificates/` when available. Only add public, verified repository, demo, and certificate URLs to the relevant cards.

The current portfolio already contained a Google Drive resume link, which is retained in the hero and contact section. Confirm that the link points to your current resume and is accessible. No resume PDF was found in the repository. To use a local PDF instead, add the latest file as `assets/resume/Aditi-Shastri-Resume.pdf`, then replace both existing Google Drive links in `index.html` with that local path.

## GitHub Pages deployment

1. Push `index.html`, `styles.css`, `script.js`, and `favicon.svg` to the repository's deployment branch.
2. In repository **Settings → Pages**, choose **Deploy from a branch**.
3. Select the deployment branch and the `/ (root)` folder, then save.
4. Wait for the Pages deployment to finish.

The published site is [aditishastri13.github.io/Portfolio](https://aditishastri13.github.io/Portfolio/).

## Content verification notes

- The Power BI sales dashboard is described within the Marketplace case study because the supplied information describes an interactive dashboard as part of that analysis; separate project status was not verifiable.
- GenoScope is not listed because a working implementation or demo was not available to verify.
- Project repository and live demo links, certificate verification links, and certificate/award images were not present in the project files.
