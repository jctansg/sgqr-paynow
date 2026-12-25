# SGQR / Paynow Generator

Generate printable SGQR posters and PayNow QR codes — optional fixed amount, extra wallets (GrabPay, WeChat Pay, AliPay), uploaded payment logos, all in your browser.

**Live:** https://jctansg.github.io/sgqr-paynow/

## Requirements
- Node.js `>=22.23.4`
- npm

## Commands
Run these from the project root:

```sh
npm install
npm run dev       # local dev server at localhost:4321/sgqr-paynow/
npm run build     # production build into dist/
npm run preview   # preview dist/ locally
npm run astro ... # run Astro CLI commands
```

The deployable site is the `dist/` directory. It is deployed at `https://jctansg.github.io/sgqr-paynow/`, so `astro.config.mjs` sets `site` and `base`.

## Features
- Two output layouts: a printable **SGQR poster** (1080×1460 PNG) and a square **PayNow QR** with the PayNow mark
- PayNow proxy by **UEN** (business) or **mobile / NRIC / FIN** (personal), optional reference and fixed amount
- Extra SGQR wallets: GrabPay merchant ID, WeChat Pay H5 URL, AliPay static QR URL
- Upload up to 24 payment logos that are composited into the poster
- Copy the raw EMV® QR payload; download PNG at 2× resolution
- English, 中文, Bahasa Melayu and தமிழ் UI

## Languages
The app is one page. English, 中文, Bahasa Melayu and தமிழ் are switched at runtime with the language menu, and the choice is saved in `localStorage` under `sgqr:lang`. The visible copy and placeholder text start in English in `src/pageComponents/SgqrPaynow.astro`.

## How it works
- Runs entirely in the browser — no backend, no uploads
- SGQR/EMV QR payload built by `public/js/generate-sgqr.js`; QR matrices by the vendored `qrcode-generator` library
- The SGQR and PayNow marks are embedded as data URIs so canvas exports stay clean
- Interface strings live in `src/lib/i18n.js` (`en`, `zh`, `ms` and `ta` dictionaries); language choice persists in `localStorage` (`sgqr:lang`)

## Project structure
```text
src/
├── pageComponents/   Page body (SgqrPaynow.astro) and the classic script tags
├── layouts/          Base HTML document and head metadata
├── lib/              i18n dictionaries (runtime switch) and sitemap
├── pages/            Route (/) and 404 and sitemap.xml endpoint
├── scripts/          Application logic (app.js)
├── styles/           Global CSS
├── data/             Head copy and JSON-LD metadata (seo.js)
└── content.js        Site identity and canonical URL
public/
├── icon.svg
├── og-image.png
├── js/
│   ├── generate-sgqr.js       SGQR/EMV payload builder
│   └── vendor/
│       └── qrcode-generator.js
└── assets/           Source images for the embedded marks
```

## Updating content
- Site identity and canonical URL: `SITE` in `src/content.js`
- Head copy and JSON-LD metadata: `META` and `JSONLD` in `src/data/seo.js`
- Page copy and markup: `src/pageComponents/SgqrPaynow.astro`
- Translations (`en`, `zh`, `ms`, `ta`): `DICT` in `src/lib/i18n.js`
- Application logic: `src/scripts/app.js`
- SGQR payload builder: `public/js/generate-sgqr.js`
- Styles: `src/styles/global.css`

## Deployment
1. Run `npm run build`.
2. Upload the contents of `dist/` to the static host.
3. Confirm `SITE.url` in `src/content.js` and `base` in `astro.config.mjs` match the final public URL.

## License
MIT
