# SGQR Studio

Generate printable SGQR posters and PayNow QR codes — optional fixed amount, extra wallets (GrabPay, WeChat Pay, AliPay), uploaded payment logos, all in your browser.

**Live:** https://jctansg.github.io/sgqr-paynow/

## Features
- Two output layouts: a printable **SGQR poster** (1080×1460 PNG) and a square **PayNow QR** with the PayNow mark
- PayNow proxy by **UEN** (business) or **mobile / NRIC / FIN** (personal), optional reference and fixed amount
- Extra SGQR wallets: GrabPay merchant ID, WeChat Pay H5 URL, AliPay static QR URL
- Upload up to 24 payment logos that are composited into the poster
- Copy the raw EMV® QR payload; download PNG at 2× resolution
- English, 中文, Bahasa Melayu and தமிழ் UI

## How it works
- Runs entirely in the browser — no backend, no uploads
- SGQR/EMV QR payload built by `js/generate-sgqr.js`; QR matrices by the vendored `qrcode-generator` library
- The SGQR and PayNow marks are embedded as data URIs so canvas exports stay clean
- Interface strings live in `js/i18n.js` (`en`, `zh`, `ms` and `ta` dictionaries); language choice persists in `localStorage` (`sgqr:lang`)

## Run locally
Any static server from the repo root or this folder:
```bash
python3 -m http.server 8000
# → http://localhost:8000/sgqr-paynow/index.html
```

## Structure
```
sgqr-paynow/
├── index.html          # single-page app (en/zh/ms/ta via runtime switch)
├── style.css           # all styles
├── icon.svg            # brand icon
├── js/
│   ├── app.js          # form handling, SGQR payload, canvas rendering
│   ├── generate-sgqr.js# SGQR/EMV payload builder
│   ├── i18n.js         # dictionaries + t()/apply()
│   └── vendor/
│       └── qrcode-generator.js
└── assets/             # source images for the embedded marks
```

## License
MIT
