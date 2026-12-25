import '../lib/i18n.js';

(function () {
  'use strict';

  /* ---------- small helpers ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var t = function (key) { return window.i18n.t(key); };
  var SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif';

  var els = {
    form: $('form'),
    name: $('name'),
    amount: $('amount'),
    proxy: $('proxy'),
    proxyLabel: $('proxyLabel'),
    ref: $('ref'),
    grabpay: $('grabpay'),
    wechat: $('wechat'),
    alipay: $('alipay'),
    accountType: $('accountType'),
    logos: $('logos'),
    logoList: $('logoList'),
    poster: $('poster'),
    paynow: $('paynow'),
    empty: $('empty'),
    emptyTitle: $('emptyTitle'),
    emptyBody: $('emptyBody'),
    error: $('error'),
    download: $('download'),
    copy: $('copy'),
    share: $('share'),
    footShare: $('footShare'),
    shareBtn: $('shareBtn'),
    langSelect: $('langSelect')
  };

  var state = { account: 'business', logos: [], view: 'poster', data: null };

  /* the supplied SGQR mark, trimmed of its white margins and embedded */
  var sgqrLogo = new Image();
  /**
   * Whether the embedded SGQR mark has finished decoding.
   * @returns {boolean} true once the image reports natural dimensions
   */
  function sgqrLogoReady() { return sgqrLogo.complete && sgqrLogo.naturalWidth > 0; }
  sgqrLogo.onload = function () { if (state.data) render(); };
  var SGQR_MARK_SRC = 'data:image/png;base64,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';
  sgqrLogo.src = SGQR_MARK_SRC;
  document.getElementById('brandMark').src = SGQR_MARK_SRC;

  /* the supplied PayNow mark, embedded so the canvas stays clean for exports */
  var paynowLogo = new Image();
  /**
   * Whether the embedded PayNow mark has finished decoding.
   * @returns {boolean} true once the image reports natural dimensions
   */
  function paynowLogoReady() { return paynowLogo.complete && paynowLogo.naturalWidth > 0; }
  paynowLogo.onload = function () { if (state.data) render(); };
  paynowLogo.src = 'data:image/webp;base64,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';

  /* Byte mode must be UTF-8 so accented names survive the encoder. */
  qrcode.stringToBytes = function (s) {
    return Array.prototype.slice.call(new TextEncoder().encode(s));
  };

  /**
   * Zero-pad a number to two digits.
   * @param {number} n - integer 0-99
   * @returns {string} two-character string
   */
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  /**
   * Current date as DDMMYYYY, used for the SGQR template block and the
   * poster header.
   * @returns {string} e.g. "01122025"
   */
  function posterDate() {
    var d = new Date();
    return pad2(d.getDate()) + pad2(d.getMonth() + 1) + d.getFullYear();
  }

  /**
   * Parse the amount field into a 2-decimal string.
   * Strips currency symbols and letters, keeps digits and dots, and
   * collapses extra dots ("1.2.3" -> "1.23"). Returns "" for empty,
   * non-numeric, or non-positive input so callers can treat it as
   * "amount not set".
   * @param {string} raw - raw input value (may include "S$" etc.)
   * @returns {string} e.g. "12.50", or "" when unusable
   */
  function parseAmount(raw) {
    var cleaned = String(raw || '').replace(/[^0-9.]/g, '');
    if (!cleaned) return '';
    var parts = cleaned.split('.');
    if (parts.length > 2) cleaned = parts[0] + '.' + parts.slice(1).join('');
    var value = parseFloat(cleaned);
    if (!isFinite(value) || value <= 0) return '';
    return (Math.round(value * 100) / 100).toFixed(2);
  }

  /**
   * Normalize a PayNow proxy value for the given identifier type.
   * Mobile numbers get SG handling: a leading "+" is kept, a bare "65…"
   * number gets "+" prepended, and anything else gets "+65" with leading
   * zeros stripped. NRIC/FIN is uppercased and must match the
   * S/T/F/G/M + 7 digits + check letter format or it returns "".
   * Anything else (UEN) is just uppercased.
   * @param {string} type - 'mobile' | 'nric' | 'uen' (or other)
   * @param {string} raw - raw input value
   * @returns {string} normalized proxy, or "" when it can't be normalized
   */
  function normalizeProxy(type, raw) {
    var v = String(raw || '').replace(/[\s-]+/g, '');
    if (type === 'mobile') {
      v = v.replace(/[^0-9+]/g, '');
      if (v.charAt(0) === '+') return v;
      if (v.length >= 10 && v.indexOf('65') === 0) return '+' + v;
      return v ? '+65' + v.replace(/^0+/, '') : '';
    }
    if (type === 'nric') {
      /* NRIC/FIN: S/T/F/G/M + 7 digits + check letter */
      v = v.toUpperCase();
      return /^[STFGM]\d{7}[A-Z]$/.test(v) ? v : '';
    }
    return v.toUpperCase();
  }

  var ACCOUNT_FIELDS = {
    business: { label: 'form.uen', placeholder: 'form.uenPlaceholder', capitalize: 'none' },
    personal: { label: 'form.personalId', placeholder: 'form.idPlaceholder', capitalize: 'characters' }
  };

  /**
   * Re-label the proxy field and segmented control for the current account
   * type (business UEN vs personal mobile/NRIC), including the mobile
   * keyboard hint and autocapitalize behaviour.
   * Side effects: writes #proxyLabel text, #proxy placeholder/inputMode/
   * autocapitalize, and aria-pressed on the account-type buttons.
   */
  function applyAccount() {
    var spec = ACCOUNT_FIELDS[state.account] || ACCOUNT_FIELDS.business;
    els.proxyLabel.textContent = t(spec.label);
    els.proxy.placeholder = t(spec.placeholder);
    els.proxy.inputMode = 'text';
    els.proxy.setAttribute('autocapitalize', spec.capitalize);

    Array.prototype.forEach.call(els.accountType.querySelectorAll('button'), function (el) {
      el.setAttribute('aria-pressed', String(el.dataset.account === state.account));
    });
  }

  /**
   * Classify the single personal-ID field as either an NRIC/FIN or a mobile
   * number. A value matching the NRIC pattern wins; anything else containing
   * letters is flagged bad (likely a typo'd NRIC); the rest goes through
   * mobile normalization.
   * @param {string} raw - raw input value
   * @returns {{type:string, value:string, bad?:boolean}} type is 'nric' or
   *   'mobile'; bad marks unparseable input for the empty-state message
   */
  function readPersonalId(raw) {
    var cleaned = String(raw || '').replace(/[\s-]+/g, '').toUpperCase();
    if (!cleaned) return { type: 'mobile', value: '' };
    if (/^[STFGM]\d{7}[A-Z]$/.test(cleaned)) return { type: 'nric', value: cleaned };
    if (/[A-Z]/.test(cleaned)) return { type: 'nric', value: '', bad: true };

    var mobile = normalizeProxy('mobile', cleaned);
    return { type: 'mobile', value: /[0-9]/.test(mobile) ? mobile : '', bad: !/[0-9]/.test(mobile) };
  }

  /**
   * Lowercase filename-safe slug for downloaded PNGs.
   * @param {string} text - usually the merchant name
   * @returns {string} max 40 chars of [a-z0-9-], 'sgqr' when empty
   */
  function slug(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 40) || 'sgqr';
  }

  /**
   * Begin a rounded-rectangle path (does not fill or stroke).
   * The radius is clamped to half the smaller side so it can't distort
   * on thin shapes.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} x - left
   * @param {number} y - top
   * @param {number} w - width
   * @param {number} h - height
   * @param {number} r - corner radius
   */
  function roundRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  /**
   * Draw text with extra tracking between characters. Each character is
   * filled separately because canvas letter-spacing support is inconsistent;
   * align='center' centres the whole advance width on cx.
   * @param {CanvasRenderingContext2D} ctx - font/fillStyle must be preset
   * @param {string} text
   * @param {number} cx - anchor x (centre or left edge depending on align)
   * @param {number} baseline - text baseline y
   * @param {number} tracking - extra px between characters
   * @param {string} [align] - 'center' or anything else for left-aligned
   * @returns {number} total advance width in px
   */
  function spacedText(ctx, text, cx, baseline, tracking, align) {
    ctx.textAlign = 'left';
    var chars = Array.from(text);
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) +
      tracking * Math.max(0, chars.length - 1);
    var x = align === 'center' ? cx - total / 2 : cx;
    for (var i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], x, baseline);
      x += widths[i] + tracking;
    }
    return total;
  }

  /**
   * Shrink a font size from startSize until the text fits maxWidth.
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} text
   * @param {number} maxWidth - available width in px
   * @param {number} startSize - largest size to try
   * @param {string|number} weight - font weight for ctx.font
   * @param {number} [tracking] - letter-spacing used in the measurement
   * @returns {number} the font size that fits (never below 12)
   */
  function fitSize(ctx, text, maxWidth, startSize, weight, tracking) {
    var size = startSize;
    tracking = tracking || 0;
    while (size > 12) {
      ctx.font = weight + ' ' + size + 'px ' + SANS;
      var w = ctx.measureText(text).width + tracking * Math.max(0, text.length - 1);
      if (w <= maxWidth) break;
      size -= 1;
    }
    return size;
  }

  /* ---------- payload ---------- */
  /**
   * Read the form and build the SGQR payload plus both QR matrices.
   * Returns {ready:false, ...} with a reason when required fields are
   * missing (badNric / needsPayNow) or encoding fails (error); on success
   * returns the payload string, poster/paynow QR objects, merchant name,
   * amount, logos and the DDMMYYYY date.
   * @returns {object} result consumed by render() and the download action
   */
  function buildData() {
    var name = els.name.value.trim().replace(/\s+/g, ' ');
    var amount = parseAmount(els.amount.value);
    var personal = state.account === 'personal';
    var ident = personal ? readPersonalId(els.proxy.value) : { type: 'uen', value: normalizeProxy('uen', els.proxy.value) };
    var proxy = ident.value;
    var ref = els.ref.value.trim().slice(0, 25);
    var grab = els.grabpay.value.trim();
    var wechat = els.wechat.value.trim();
    var alipay = els.alipay.value.trim();

    var badNric = !!ident.bad && !proxy;
    var hasWallet = !!(proxy || grab || wechat || alipay);
    if (!name || !hasWallet) return { ready: false, name: name, proxy: proxy, badNric: badNric };
    if (!proxy) return { ready: false, name: name, proxy: proxy, needsPayNow: true, badNric: badNric };

    var payinfo = [];
    var index = 26;

    /**
     * Append a payinfo wallet block at the next free proxy id (slots start
     * at 26 per the SGQR spec; PayNow occupies the first block).
     * @param {Array<{id:string, value:string}>} value - EMV tag-length-value list
     * @param {string} [fixedId] - override the numeric id (used for the
     *   SGQR template block '51', which is not a wallet slot)
     */
    function addWallet(value, fixedId) {
      payinfo[index] = { id: fixedId || String(index), value: value };
      index += 1;
    }

    addWallet([
      { id: '00', value: 'SG.PAYNOW' },
      /* 0 = mobile number, 1 = NRIC/FIN, 2 = UEN */
      { id: '01', value: ident.type === 'mobile' ? '0' : ident.type === 'nric' ? '1' : '2' },
      { id: '02', value: proxy },
      /* '1' = payer may edit the amount, '0' = amount is fixed */
      { id: '03', value: amount ? '0' : '1' }
    ].concat(ref ? [{ id: '05', value: ref }] : []));

    if (grab) {
      addWallet([
        { id: '00', value: 'COM.GRAB' },
        { id: '01', value: grab }
      ]);
    }

    if (wechat) {
      var encoded;
      try {
        encoded = btoa(String.fromCharCode.apply(null, new TextEncoder().encode(wechat)));
      } catch (e) {
        encoded = '';
      }
      if (encoded) addWallet([
        { id: '00', value: 'com.qq.weixin.pay' },
        { id: '05', value: encoded }
      ]);
    }

    if (alipay) {
      addWallet([
        { id: '00', value: 'com.alipay' },
        { id: '01', value: alipay }
      ]);
    }

    var today = posterDate();
    /* ID 51 is the SGQR template block (not a wallet slot) */
    addWallet([
      { id: '00', value: 'SG.SGQR' },
      { id: '01', value: today + parseInt(today, 10).toString(16).toUpperCase() },
      { id: '02', value: '01.0003' },
      { id: '03', value: '059108' },
      { id: '04', value: '00' },
      { id: '05', value: '00' },
      { id: '06', value: '0000' },
      { id: '07', value: '20180918' }
    ], '51');

    var payload;
    try {
      payload = new generateSGQR({
        merchant: name,
        payinfo: payinfo,
        amount: amount,
        dynamic: !!amount
      }).output();
    } catch (e) {
      return { ready: false, error: t('error.encode') };
    }

    var posterQR, paynowQR;
    try {
      posterQR = qrcode(0, 'M');
      posterQR.addData(payload);
      posterQR.make();

      paynowQR = qrcode(0, 'H');
      paynowQR.addData(payload);
      paynowQR.make();
    } catch (e) {
      return { ready: false, error: t('error.tooLong') };
    }

    return {
      ready: true,
      name: name,
      logos: state.logos,
      amount: amount,
      payload: payload,
      posterQR: posterQR,
      paynowQR: paynowQR,
      date: today
    };
  }

  /* ---------- drawing ---------- */
  var POSTER_W = 1080;
  var POSTER_H = 1460;
  var PURPLE = '#7a1b6e';

  /**
   * Fill the dark modules of a qrcode-generator matrix as a single path.
   * @param {CanvasRenderingContext2D} ctx
   * @param {object} qr - qrcode-generator instance (isDark/getModuleCount)
   * @param {number} x - left of the QR area including quiet zone
   * @param {number} y - top of the QR area including quiet zone
   * @param {number} size - total box size in px including quiet zone
   * @param {string} color - fill colour
   * @param {number} quiet - quiet-zone width in modules
   */
  function drawMatrix(ctx, qr, x, y, size, color, quiet) {
    var n = qr.getModuleCount();
    var m = size / (n + quiet * 2);
    var ox = x + quiet * m;
    var oy = y + quiet * m;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.rect(ox + c * m, oy + r * m, m, m);
      }
    }
    ctx.fill();
  }

  /**
   * Draw the SGQR logo with its top-left at (x,y) and the given height;
   * width follows the image aspect ratio. No-op until the embedded image
   * has decoded (render() is retried via the image onload).
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} x - left edge
   * @param {number} y - top edge
   * @param {number} h - height in px
   */
  function drawSGQRMark(ctx, x, y, h) {
    if (!sgqrLogoReady()) return;

    var w = h * sgqrLogo.naturalWidth / sgqrLogo.naturalHeight;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sgqrLogo, x, y, w, h);
  }

  /* uploaded logos fill the strip below the SCAN TO PAY bar, left blank if none */
  var LOGO_COLS = 6;
  var LOGO_W = 148;
  var LOGO_H = 60;
  var LOGO_GAP_X = 18;
  var LOGO_GAP_Y = 16;

  /**
   * Draw uploaded payment logos in a centred grid below the SCAN TO PAY
   * pill — 6 columns, up to 4 rows (24 logos max). Each logo is scaled to
   * fit its cell with aspect preserved.
   * @param {CanvasRenderingContext2D} ctx
   * @param {Array<{img:HTMLImageElement}>} logos - decoded logo entries
   */
  function drawLogos(ctx, logos) {
    if (!logos || !logos.length) return;

    var startY = 1080;
    /* rows are left justified against the same grid margin */
    var startX = (POSTER_W - (LOGO_COLS * LOGO_W + (LOGO_COLS - 1) * LOGO_GAP_X)) / 2;
    var shown = logos.slice(0, LOGO_COLS * 4);

    shown.forEach(function (entry, i) {
      var img = entry.img;
      if (!img || !img.width) return;

      var col = i % LOGO_COLS;
      var row = Math.floor(i / LOGO_COLS);
      var x = startX + col * (LOGO_W + LOGO_GAP_X);
      var y = startY + row * (LOGO_H + LOGO_GAP_Y);
      var k = Math.min(LOGO_W / img.width, LOGO_H / img.height);
      var w = img.width * k;
      var h = img.height * k;

      ctx.drawImage(img, x + (LOGO_W - w) / 2, y + (LOGO_H - h) / 2, w, h);
    });
  }

  /**
   * Render the printable SGQR poster (1080x1460 design units): header with
   * mark/date/version, uppercase recipient name, QR matrix, gradient
   * SCAN TO PAY pill, and the optional payment-logo strip.
   * @param {HTMLCanvasElement} canvas - target canvas (resized here)
   * @param {object} data - result from buildData()
   * @param {number} [scale] - supersample factor (2 for downloads)
   */
  function drawPoster(canvas, data, scale) {
    scale = scale || 1;
    canvas.width = Math.round(POSTER_W * scale);
    canvas.height = Math.round(POSTER_H * scale);

    var ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, POSTER_W, POSTER_H);

    /* header */
    drawSGQRMark(ctx, 56, 36, 86);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#12131a';
    ctx.font = '600 21px ' + SANS;
    ctx.fillText(data.date, POSTER_W - 56, 70);

    ctx.fillStyle = '#5b5f6b';
    ctx.font = '500 18px ' + SANS;
    ctx.fillText('Ver 01.0001', POSTER_W - 56, 97);

    /* recipient name */
    var title = data.name.toUpperCase();
    var titleSize = fitSize(ctx, title, 920, 46, '800', 2.4);
    ctx.font = '800 ' + titleSize + 'px ' + SANS;
    ctx.fillStyle = '#111219';
    spacedText(ctx, title, POSTER_W / 2, 240, titleSize * 0.055, 'center');

    /* QR */
    drawMatrix(ctx, data.posterQR, 216, 272, 648, '#111219', 3);

    /* call to action */
    var pill = { x: 132, y: 946, w: 816, h: 88 };
    var gradient = ctx.createLinearGradient(0, pill.y, 0, pill.y + pill.h);
    gradient.addColorStop(0, '#f0507b');
    gradient.addColorStop(1, '#df2a5e');
    ctx.fillStyle = gradient;
    roundRect(ctx, pill.x, pill.y, pill.w, pill.h, 12);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    var label = 'SCAN TO PAY';
    var labelSize = 32;
    ctx.font = '800 ' + labelSize + 'px ' + SANS;
    ctx.shadowColor = 'rgba(90, 6, 32, 0.28)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1.5;
    spacedText(ctx, label, POSTER_W / 2, pill.y + pill.h / 2 + labelSize * 0.36, 7.5, 'center');
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    /* user supplied payment logos (or nothing) */
    drawLogos(ctx, data.logos);
  }

  /**
   * Draw the PayNow logo centred at (cx,cy) with the given width; height
   * follows the image aspect ratio. No-op until the embedded image has
   * decoded.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} cx - centre x
   * @param {number} cy - centre y
   * @param {number} width - width in px
   */
  function drawPayNowLogo(ctx, cx, cy, width) {
    if (!paynowLogoReady()) return;

    var h = width * paynowLogo.naturalHeight / paynowLogo.naturalWidth;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(paynowLogo, cx - width / 2, cy - h / 2, width, h);
  }

  /**
   * Render the square PayNow QR (1000x1000 design units): purple rounded
   * modules, the three finder patterns redrawn as rings (they're skipped in
   * the module pass), and a white rounded plate carrying the PayNow mark
   * at the centre.
   * @param {HTMLCanvasElement} canvas - target canvas (resized here)
   * @param {object} data - result from buildData()
   * @param {number} [scale] - supersample factor (2 for downloads)
   */
  function drawPayNow(canvas, data, scale) {
    scale = scale || 1;
    var S = 1000;
    canvas.width = Math.round(S * scale);
    canvas.height = Math.round(S * scale);

    var ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, S, S);

    var qr = data.paynowQR;
    var n = qr.getModuleCount();
    var pad = 56;
    var size = S - pad * 2;
    var m = size / n;

    /**
     * Whether module (r,c) sits inside one of the three 7x7 finder
     * patterns — those are drawn separately as rings, so they're skipped
     * in the module pass.
     * @param {number} r - module row
     * @param {number} c - module column
     * @returns {boolean}
     */
    function inFinder(r, c) {
      return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    }

    ctx.fillStyle = PURPLE;
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (inFinder(r, c) || !qr.isDark(r, c)) continue;
        roundRect(ctx, pad + c * m, pad + r * m, m, m, m * 0.2);
        ctx.fill();
      }
    }

    /**
     * Draw one finder pattern at module offset (fx,fy): a rounded purple
     * ring (stroke) with a filled centre square, sized in whole modules so
     * it aligns with the module grid.
     * @param {number} fx - left module of the 7x7 pattern
     * @param {number} fy - top module of the 7x7 pattern
     */
    function finder(fx, fy) {
      ctx.strokeStyle = PURPLE;
      ctx.lineWidth = m;
      roundRect(ctx, fx + m * 0.5, fy + m * 0.5, 6 * m, 6 * m, m * 1.55);
      ctx.stroke();
      ctx.fillStyle = PURPLE;
      roundRect(ctx, fx + 2 * m, fy + 2 * m, 3 * m, 3 * m, m * 0.8);
      ctx.fill();
    }

    finder(pad, pad);
    finder(pad + size - 7 * m, pad);
    finder(pad, pad + size - 7 * m);

    /* white rectangle plate + the PayNow mark in the middle. The plate is a
       whole number of modules wide/tall (odd, so it centres exactly) so no
       half-covered modules show at its edges. */
    var plateCols = Math.round(size * 0.27 / m);
    if (plateCols % 2 === 0) plateCols += 1;
    var plateRows = Math.round(plateCols / 1.58);
    if (plateRows % 2 === 0) plateRows += 1;
    var plateW = plateCols * m;
    var plateH = plateRows * m;

    ctx.fillStyle = '#ffffff';
    roundRect(ctx, pad + ((n - plateCols) / 2) * m, pad + ((n - plateRows) / 2) * m, plateW, plateH, m * 0.5);
    ctx.fill();

    drawPayNowLogo(ctx, pad + size / 2, pad + size / 2, plateW - 1.6 * m);
  }

  /* ---------- render + interactions ---------- */
  /**
   * Switch the active preview tab and show the matching canvas.
   * @param {string} view - 'poster' or 'paynow'
   * Side effects: aria-selected on the tabs, hidden on the canvases,
   * state.view
   */
  function setView(view) {
    state.view = view;
    var posterTab = $('tab-poster');
    var paynowTab = $('tab-paynow');

    posterTab.setAttribute('aria-selected', String(view === 'poster'));
    paynowTab.setAttribute('aria-selected', String(view === 'paynow'));

    if (!state.data) return;
    els.poster.hidden = view !== 'poster';
    els.paynow.hidden = view !== 'paynow';
  }

  /**
   * Rebuild the preview from current form state: validate via buildData(),
   * draw both canvases when ready, otherwise show the appropriate
   * empty-state message (missing fields, bad NRIC, or almost-complete).
   * Download/copy stay disabled until a valid payload exists.
   * Side effects: DOM writes throughout the preview card, state.data
   */
  function render() {
    var data = buildData();
    els.error.hidden = !data.error;
    els.error.textContent = data.error || '';
    state.data = data.ready ? data : null;

    if (!data.ready) {
      els.empty.hidden = false;
      els.poster.hidden = true;
      els.paynow.hidden = true;
      els.download.disabled = true;
      els.copy.disabled = true;
      var personal = state.account === 'personal';
      if (data.badNric) {
        els.emptyTitle.textContent = t('empty.badNric');
        els.emptyBody.textContent = t('empty.badNricBody');
      } else if (data.needsPayNow) {
        els.emptyTitle.textContent = t('empty.almost');
        els.emptyBody.textContent = t(personal ? 'empty.almostPersonal' : 'empty.almostBusiness');
      } else {
        els.emptyTitle.textContent = t('empty.title');
        els.emptyBody.textContent = t(personal ? 'empty.bodyPersonal' : 'empty.bodyBusiness');
      }
      return;
    }

    drawPoster(els.poster, data, 1);
    drawPayNow(els.paynow, data, 1);

    els.empty.hidden = true;
    setView(state.view);

    els.download.disabled = false;
    els.copy.disabled = false;
  }

  var timer = null;
  /**
   * Debounce render() so typing doesn't redraw on every keystroke —
   * each input event resets a ~90ms timer.
   */
  function scheduleRender() {
    clearTimeout(timer);
    timer = setTimeout(render, 90);
  }

  ['name', 'amount', 'proxy', 'ref', 'grabpay', 'wechat', 'alipay'].forEach(function (key) {
    els[key].addEventListener('input', scheduleRender);
  });

  els.amount.addEventListener('blur', function () {
    var formatted = parseAmount(els.amount.value);
    if (formatted) els.amount.value = formatted;
  });

  els.accountType.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-account]');
    if (!button || button.dataset.account === state.account) return;

    state.account = button.dataset.account;
    els.proxy.value = '';
    applyAccount();
    render();
  });

  /* ---------- uploaded logos ---------- */
  /**
   * Rebuild the thumbnail list under the file input from state.logos,
   * each with a remove button. Hides the whole list when empty.
   * Side effects: rewrites #logoList contents
   */
  function renderLogoList() {
    els.logoList.hidden = !state.logos.length;
    els.logoList.textContent = '';

    state.logos.forEach(function (entry) {
      var li = document.createElement('li');
      var img = document.createElement('img');
      img.src = entry.url;
      img.alt = entry.name;

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'logo-remove';
      remove.setAttribute('aria-label', t('logo.remove').replace('{name}', entry.name));
      remove.textContent = '×';
      remove.addEventListener('click', function () {
        state.logos = state.logos.filter(function (item) { return item !== entry; });
        URL.revokeObjectURL(entry.url);
        renderLogoList();
        render();
      });

      li.appendChild(img);
      li.appendChild(remove);
      els.logoList.appendChild(li);
    });
  }

  /**
   * Accept image files from the picker: skip non-images, create an object
   * URL per file, and register it in state.logos once the Image decodes
   * (the decoded HTMLImageElement is what drawLogos() paints).
   * The input is cleared afterwards so the same file can be re-picked.
   * @param {FileList|File[]} files
   */
  function addLogoFiles(files) {
    Array.prototype.forEach.call(files, function (file) {
      if (!file.type || file.type.indexOf('image/') !== 0) return;

      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        state.logos.push({ name: file.name, url: url, img: img });
        renderLogoList();
        render();
      };
      img.onerror = function () { URL.revokeObjectURL(url); };
      img.src = url;
    });

    /* let the same file be picked again after a removal */
    els.logos.value = '';
  }

  /**
   * Revoke every logo object URL and empty state.logos.
   * Side effect: callers must re-render the list and preview afterwards.
   */
  function clearLogos() {
    state.logos.forEach(function (entry) { URL.revokeObjectURL(entry.url); });
    state.logos = [];
    renderLogoList();
  }

  els.logos.addEventListener('change', function () {
    addLogoFiles(els.logos.files);
  });

  document.querySelectorAll('[role="tab"]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      setView(tab.dataset.view);
    });
  });

  els.download.addEventListener('click', function () {
    if (!state.data) return;

    var isPoster = state.view === 'poster';
    var out = document.createElement('canvas');
    if (isPoster) drawPoster(out, state.data, 2);
    else drawPayNow(out, state.data, 2);

    var filename = (isPoster ? 'sgqr-' : 'paynow-') + slug(state.data.name) + '.png';

    out.toBlob(function (blob) {
      if (!blob) return;
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    }, 'image/png');
  });

  /**
   * Temporarily swap a button's (or label span's) text to a translated
   * string, then restore the original data-i18n label after ~1.4s.
   * Only works on elements whose label is a direct text node — icon-only
   * buttons would lose their SVG, so callers must pass a labelled element.
   * @param {HTMLElement} button - element carrying data-i18n
   * @param {string} key - i18n key for the temporary label
   */
  function flash(button, key) {
    if (!button.dataset.restoreKey) button.dataset.restoreKey = button.dataset.i18n || '';
    clearTimeout(button.flashTimer);
    button.textContent = t(key);
    button.flashTimer = setTimeout(function () {
      button.textContent = t(button.dataset.restoreKey);
    }, 1400);
  }

  /**
   * Copy text to the clipboard. Prefers the async Clipboard API and falls
   * back to a hidden textarea + execCommand when it rejects (insecure
   * context, denied permission) or is unavailable — a rejection must not
   * leave the caller without feedback.
   * @param {string} text - text to copy
   * @param {Function} done - invoked once the copy has been attempted
   */
  function copyText(text, done) {
    /**
     * execCommand fallback path for copyText.
     * Side effect: appends and removes a temporary textarea.
     */
    function legacy() {
      var area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      area.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      /* writeText can reject on insecure contexts or denied permission —
         fall back to execCommand instead of failing silently */
      navigator.clipboard.writeText(text).then(done, legacy);
      return;
    }
    legacy();
  }

  /**
   * Share the page: opens the Web Share sheet where the browser supports
   * it, otherwise copies the URL and flashes "Link copied" on the clicked
   * control's label (or the preview Share button for icon-only controls).
   * @param {HTMLElement} [btn] - the share control that was clicked
   */
  function sharePage(btn) {
    var url = location.href;

    if (navigator.share) {
      navigator.share({ title: t('share.title'), text: t('share.text'), url: url }).catch(function () {});
      return;
    }

    /* no Web Share API — copy the link and flash "Link copied" on the
       clicked button's label when it has one (e.g. .shareTxt), otherwise
       on the labeled preview Share button; setting textContent on an
       icon-only button would destroy its SVG */
    copyText(url, function () {
      var label = btn && btn.querySelector('[data-i18n]');
      flash(label || els.share, 'preview.linkCopied');
    });
  }

  els.share.addEventListener('click', function () { sharePage(els.share); });
  els.shareBtn.addEventListener('click', function () { sharePage(els.shareBtn); });
  els.footShare.addEventListener('click', function () { sharePage(els.footShare); });

  /* ---------- contact dialog ---------- */
  var contactSheet = $('contactSheet');
  var contactForm = $('contactForm');
  var contactStatus = $('contactStatus');
  var cfSend = $('cfSend');

  /**
   * Hide the contact dialog.
   * Side effect: sets #contactSheet.hidden.
   */
  function closeContact() { if (contactSheet) contactSheet.hidden = true; }

  document.querySelectorAll('[data-contact-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!contactSheet) return;
      contactStatus.hidden = true;
      contactStatus.textContent = '';
      contactStatus.className = 'cStatus';
      contactSheet.hidden = false;
      var n = $('cfName');
      if (n) n.focus();
    });
  });
  document.querySelectorAll('[data-close-contact]').forEach(function (el) {
    el.addEventListener('click', closeContact);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && contactSheet && !contactSheet.hidden) closeContact();
  });

  if (contactForm) contactForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (cfSend.disabled) return;

    /**
     * Show a validation/success/error line in the contact dialog.
     * @param {string} msg - status text
     * @param {boolean} ok - true for success styling
     * Side effect: writes #contactStatus.
     */
    function status(msg, ok) {
      contactStatus.hidden = false;
      contactStatus.textContent = msg;
      contactStatus.className = 'cStatus ' + (ok ? 'ok' : 'err');
    }

    var name = $('cfName').value.trim();
    var email = $('cfEmail').value.trim();
    var message = $('cfMessage').value.trim();
    if (!name) { status(t('contact.errName'), false); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status(t('contact.errEmail'), false); return; }
    if (message.length < 10) { status(t('contact.errMessage'), false); return; }

    cfSend.disabled = true;
    var sendLabel = cfSend.querySelector('span');
    var oldLabel = sendLabel ? sendLabel.textContent : '';
    if (sendLabel) sendLabel.textContent = t('contact.sending');

    var body = new URLSearchParams({
      name: name,
      email: email,
      message: message,
      /* honeypot: bots fill hidden fields, humans never see this input */
      website: contactForm.querySelector('[name="website"]').value || ''
    });

    fetch('https://jctansg.alwaysdata.net/contact/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok && data.ok };
      });
    }).then(function (result) {
      if (result.ok) {
        contactForm.reset();
        status(t('contact.success'), true);
        setTimeout(closeContact, 2200);
      } else {
        status(t('contact.error'), false);
      }
    }).catch(function () {
      status(t('contact.error'), false);
    }).finally(function () {
      cfSend.disabled = false;
      if (sendLabel) sendLabel.textContent = oldLabel;
    });
  });

  els.langSelect.value = window.i18n.lang;
  els.langSelect.addEventListener('change', function () {
    window.i18n.setLang(els.langSelect.value);
  });

  document.addEventListener('langchange', function () {
    applyAccount();
    renderLogoList();
    render();
  });

  els.copy.addEventListener('click', function () {
    if (!state.data) return;
    var text = state.data.payload;
    copyText(text, function () { flash(els.copy, 'preview.copied'); });
  });

  els.form.addEventListener('reset', function () {
    setTimeout(function () {
      state.account = 'business';
      clearLogos();
      applyAccount();
      render();
    }, 0);
  });

  window.i18n.apply(document);
  applyAccount();
  render();
})();
