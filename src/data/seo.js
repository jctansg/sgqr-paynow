/*
  Head copy and JSON-LD metadata for the single SGQR Studio page.
  The page switches between English, 中文, Bahasa Melayu and தமிழ் at runtime.
*/
export const META = {
  "title": "SGQR Studio — printable SGQR poster & PayNow QR generator",
  "description": "Create a printable SGQR poster or a PayNow QR code with an optional fixed amount, extra wallets and payment logos. Everything runs in your browser.",
  "keywords": "SGQR, PayNow QR code, QR code generator, Singapore QR payment, PayNow poster, EMV QR, printable QR code, payment QR",
  "author": "SGQR Studio",
  "imageAlt": "SGQR Studio — printable SGQR posters and PayNow QR codes, generated privately in your browser",
  "ogTitle": "SGQR Studio — printable SGQR poster & PayNow QR generator",
  "ogDescription": "Create a printable SGQR poster or a PayNow QR code with an optional fixed amount, extra wallets and payment logos. Everything runs in your browser.",
  "ogSiteName": "SGQR Studio",
  "twitterCard": "summary_large_image",
  "twitterTitle": "SGQR Studio — printable SGQR poster & PayNow QR generator",
  "twitterDescription": "Create a printable SGQR poster or a PayNow QR code with an optional fixed amount, extra wallets and payment logos. Everything runs in your browser.",
  "colorScheme": "<meta name=\"color-scheme\" content=\"light\">",
  "themeColor": "<meta name=\"theme-color\" content=\"#f4f5f9\">"
};

export const JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "url": "https://jctansg.github.io/sgqr-paynow/",
  "inLanguage": [
    "en",
    "zh",
    "ms",
    "ta"
  ],
  "name": "SGQR Studio",
  "description": "Create a printable SGQR poster or a PayNow QR code with an optional fixed amount, extra wallets and payment logos. Everything runs in your browser.",
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript",
  "isAccessibleForFree": true,
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "featureList": [
    "Printable SGQR poster PNG (1080x1460 at 2x download)",
    "Square PayNow QR with the PayNow mark",
    "Business UEN or personal mobile / NRIC / FIN proxy",
    "Optional fixed amount and payment reference",
    "Extra wallets: GrabPay, WeChat Pay, AliPay",
    "Upload up to 24 payment logos onto the poster",
    "Private by default — nothing leaves the browser"
  ]
};
