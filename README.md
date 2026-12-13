![QR studio by MALZ OFFICIAL](assets/banner.svg)

# QR studio

Turn text or links into downloadable QR codes.

[Open live demo](https://malzofficially-png.github.io/malz-qr-generator/) · [Mobile screenshot](https://malzofficially-png.github.io/malz-qr-generator/screenshots/mobile.png) · [Build status](https://github.com/malzofficially-png/malz-qr-generator/actions)

![Desktop screenshot from Chrome](https://malzofficially-png.github.io/malz-qr-generator/screenshots/desktop.png)

## Features

- Paste a link or UTF-8 text to render a code.
- Choose a correction level and download a PNG with a four-module quiet zone.
- Switch between light and dark themes. The browser remembers your choice.
- Use the same tool on a phone, tablet or desktop.

## Tech stack

HTML, CSS and JavaScript with Canvas and a bundled QRCode encoder. No build step is required.

## Installation

```sh
git clone https://github.com/malzofficially-png/malz-qr-generator.git
cd malz-qr-generator
python3 -m http.server 8000
```

Open [localhost](http://localhost:8000/) in a modern browser.

## Usage

Paste a link or UTF-8 text to render a code. Choose a correction level and download a PNG with a four-module quiet zone. Payloads are capped at 1200 bytes. The JavaScript QR encoder by Kazuhiko Arase is bundled locally.

## Folder structure

| Path | Purpose |
| --- | --- |
| `index.html` | Accessible markup, search and social metadata |
| `css/` | Color themes, motion and responsive layout |
| `js/` | Interactions and application logic |
| `assets/` | Original SVG artwork, icon and banner |
| `tests/` | Playwright browser checks |
| `.github/workflows/` | Tests and GitHub Pages deployment |
| `screenshots/` | Generated during deployment by headless Chrome |

## Tests and deployment

Install Node.js 22 and Google Chrome. From the project root, run

```sh
npm install --no-save --ignore-scripts playwright-core@1.55.0
CHROME=$(command -v google-chrome) node tests/browser.cjs
```

Set `CHROME` to the local browser executable if it is installed elsewhere. The workflow checks four viewport widths and both themes. On a successful push to `main`, it deploys the app and screenshots to GitHub Pages with the source set to GitHub Actions.

## License and author

[MIT](LICENSE) · [MALZ OFFICIAL](https://github.com/malzofficially-png). Third-party notices are in [licenses](licenses/).
