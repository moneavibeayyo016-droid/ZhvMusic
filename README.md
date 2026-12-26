# zhvspace — free personal music website

A responsive, Apple Music-inspired **static** music player made with plain HTML, CSS and JavaScript. No framework, build step, database, or paid hosting required.

## Run it on your computer
1. Download and unzip this folder.
2. Open `index.html` in a modern browser.
3. Click **Add your music** and choose audio files from your device.

## Publish free with GitHub Pages
1. Sign in at https://github.com and create a **public** repository, for example `zhvspace`.
2. Upload `index.html`, `style.css`, `script.js`, and this README to the repository's root (not inside another folder).
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. Wait a few minutes. Your site will appear at `https://YOUR-USERNAME.github.io/zhvspace/`.

Official guide: https://docs.github.com/en/pages/quickstart

## Add permanent demo tracks to the published site
The current version plays audio files selected by the visitor in their browser. Those files are **not uploaded** to GitHub and are not shared with other visitors.

To publish tracks for everyone:
1. Add audio files you own or are licensed to distribute to a folder such as `music/`.
2. In `script.js`, replace the local-file-only approach with a small track catalogue that points to paths such as `music/song-one.mp3`. (Keep files reasonably small; GitHub Pages is static hosting, not a music CDN.)
3. Add matching track titles/artists and cover art if desired.

## Important limitations
- GitHub Pages serves static files. It does not provide user accounts, server-side APIs, a database, uploads, or private cloud libraries.
- The browser's local file picker is private to that visitor's current session. Selected files are not uploaded.
- Use only music you created, own, or have permission to distribute. Do not upload copyrighted commercial songs without permission.
- This is an original music-player design inspired by common streaming-app layouts, not an official Apple Music product or a copy of Apple's branding.
