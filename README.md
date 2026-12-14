# From Parking Lot to Living System: C4 Section B e-Portfolio

An interactive 3D e-Portfolio built as a Green P lot (265 Willard Ave). Click the glowing numbered markers to read each part of the portfolio. There is also a **Text view** that shows everything as one printable document.

## Editing content
- **All text is in [`src/content.js`](src/content.js).** Search the file for `TODO` to find the names, partner contacts and other details that still need filling in.
- **Images:** put files in `public/media/` and reference them in `content.js` as `media/your-file.png`. Replace the placeholders `b13-rendering.svg` and `b14-bins.svg`.

## Run locally
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
```

## Deploy (GitHub Pages)
1. Create a **public** GitHub repo and push this folder to `main`.
2. In the repo, go to **Settings → Pages → Source** and choose **GitHub Actions**.
3. Each push to `main` deploys automatically through `.github/workflows/deploy.yml`. The URL is `https://<user>.github.io/<repo>/`.

Deep links work. For example, `…/#b14` opens straight to that panel.

## Map of the lot
There are 4 sections and 7 clickable stops. Each stop opens one panel that contains its rubric items.

| Section | Stop(s) in the lot | Items |
|---|---|---|
| 1. Introduction | Entrance (welcome sign, directory, ticket booth, billboard) | 1–4 |
| 2. Section-Level Analysis | Central plaza (kiosk, traffic light, journey walk, future sign) | 5–8 |
| 3. Individual Project Analysis | B8 pad · B10 pad · B13 EV area (P1) · B14 waste plaza (P2) | 9–11 per team |
| 4. Conclusion | Exit gate | 12 |

B8 and B10 are placeholders. Fill in their items (`b8-rep`, `b8-journey`, …) in `content.js`, and replace their pads in `src/scene/placeholderZones.js` with real objects when you're ready.
