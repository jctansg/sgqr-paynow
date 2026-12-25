const STORE = 'sgqr:lang';

  var DICT = {
    en: {
      'meta.title': 'SGQR Studio — printable SGQR poster & PayNow QR generator',
      'meta.description': 'Create a printable SGQR poster or a PayNow QR code with an optional fixed amount, extra wallets and payment logos. Everything runs in your browser.',

      'header.brand': 'Payment QR studio',
      'header.tagline': 'SGQR poster & PAYNOW code',

      'form.recipient': 'Recipient',
      'form.name': 'Recipient / merchant name',
      'form.nameHint': 'Max 25 characters',
      'form.namePlaceholder': 'e.g. Kopi Corner Pte Ltd',
      'form.amount': 'Amount',
      'form.optional': 'Optional',
      'form.amountPlaceholder': 'Leave blank to let the payer decide',
      'form.amountNote': 'Set an amount to lock the sum payable. Leave it empty for an open "scan and enter amount" code.',

      'form.paynow': 'PayNow',
      'form.business': 'Business',
      'form.personal': 'Personal',
      'form.uen': 'UEN',
      'form.personalId': 'Mobile number / NRIC / FIN',
      'form.uenPlaceholder': 'e.g. 201912345K',
      'form.idPlaceholder': 'e.g. 9123 4567 or S1234567D',
      'form.reference': 'Reference',
      'form.referencePlaceholder': 'Invoice or order number',

      'form.logos': 'Logos',
      'form.paymentLogos': 'Payment logos',
      'form.moreWallets': 'Add more wallets to the SGQR (optional)',
      'form.grabpay': 'GrabPay merchant ID',
      'form.wechat': 'WeChat Pay H5 QR URL',
      'form.alipay': 'AliPay static QR URL',

      'form.privacy': 'Nothing leaves this page. Scan the code with a banking app before you print it.',
      'form.clear': 'Clear',

      'preview.tabPoster': 'SGQR poster',
      'preview.tabPaynow': 'PAYNOW QR',
      'preview.download': 'Download PNG',
      'preview.copy': 'Copy payload',
      'preview.share': 'Share',
      'preview.copied': 'Copied',
      'preview.linkCopied': 'Link copied',
      'preview.foot': 'Open the downloaded PNG on a phone or scan it on screen to check it reads correctly.',

      'empty.title': 'Your QR appears here',
      'empty.bodyBusiness': 'Add a recipient name and a UEN to generate the code.',
      'empty.bodyPersonal': 'Add a recipient name and a mobile number or NRIC/FIN to generate the code.',
      'empty.almost': 'Almost there',
      'empty.almostBusiness': 'Add a UEN to finish the code.',
      'empty.almostPersonal': 'Add a mobile number or NRIC/FIN to finish the code.',
      'empty.badNric': 'Check the NRIC / FIN',
      'empty.badNricBody': 'Use the full 9 characters, like S1234567D.',

      'error.encode': 'That payload could not be encoded. Check the values you entered.',
      'error.tooLong': 'The payload is too long for a QR code. Remove the extra wallets or shorten the details.',

      'logo.remove': 'Remove {name}',
      'lang.label': 'Language',
      'footer.share': 'Share',
      'footer.contact': 'Contact',
      'footer.github': 'GitHub',
      'share.title': 'SGQR poster & PAYNOW QR',
      'share.text': 'Make a printable SGQR poster or a PayNow QR code',

      'contact.title': 'Contact',
      'contact.name': 'Name',
      'contact.email': 'Email',
      'contact.message': 'Message',
      'contact.send': 'Send',
      'contact.sending': 'Sending…',
      'contact.success': 'Message sent — thank you!',
      'contact.error': 'Could not send — please try again later.',
      'contact.errName': 'Please enter your name.',
      'contact.errEmail': 'Please enter a valid email address.',
      'contact.errMessage': 'Message is too short — please write at least 10 characters.'
    },

    zh: {
      'meta.title': 'SGQR Studio——可打印 SGQR 海报与 PayNow 二维码生成器',
      'meta.description': '生成可打印的 SGQR 海报或 PayNow 二维码，可设定固定金额、添加其他钱包和支付标识。所有内容均在浏览器中生成。',

      'header.brand': '支付二维码工作台',
      'header.tagline': 'SGQR 海报与 PAYNOW 二维码',

      'form.recipient': '收款人',
      'form.name': '收款人 / 商户名称',
      'form.nameHint': '最多 25 个字符',
      'form.namePlaceholder': '例如：Kopi Corner Pte Ltd',
      'form.amount': '金额',
      'form.optional': '可选',
      'form.amountPlaceholder': '留空则由付款人输入金额',
      'form.amountNote': '填写金额可锁定应付金额；留空则生成“扫码后输入金额”的二维码。',

      'form.paynow': 'PayNow',
      'form.business': '企业',
      'form.personal': '个人',
      'form.uen': 'UEN',
      'form.personalId': '手机号 / NRIC / FIN',
      'form.uenPlaceholder': '例如：201912345K',
      'form.idPlaceholder': '例如：9123 4567 或 S1234567D',
      'form.reference': '备注',
      'form.referencePlaceholder': '发票或订单号',

      'form.logos': '标识',
      'form.paymentLogos': '支付标识',
      'form.moreWallets': '添加更多钱包（可选）',
      'form.grabpay': 'GrabPay 商户 ID',
      'form.wechat': '微信支付 H5 二维码链接',
      'form.alipay': '支付宝静态二维码链接',

      'form.privacy': '资料不会离开此页面。打印前请先用银行 App 扫码验证。',
      'form.clear': '清空',

      'preview.tabPoster': 'SGQR 海报',
      'preview.tabPaynow': 'PAYNOW 二维码',
      'preview.download': '下载 PNG',
      'preview.copy': '复制报文',
      'preview.share': '分享',
      'preview.copied': '已复制',
      'preview.linkCopied': '链接已复制',
      'preview.foot': '请在手机上打开下载的 PNG，或直接在屏幕上扫码，确认可以正确识别。',

      'empty.title': '二维码将显示在这里',
      'empty.bodyBusiness': '输入收款人名称和 UEN 即可生成二维码。',
      'empty.bodyPersonal': '输入收款人名称，以及手机号或 NRIC/FIN 即可生成二维码。',
      'empty.almost': '即将完成',
      'empty.almostBusiness': '填写 UEN 即可完成。',
      'empty.almostPersonal': '填写手机号或 NRIC/FIN 即可完成。',
      'empty.badNric': '请检查 NRIC / FIN',
      'empty.badNricBody': '请输入完整的 9 个字符，例如 S1234567D。',

      'error.encode': '无法编码该报文，请检查输入内容。',
      'error.tooLong': '报文过长，无法生成二维码。请移除多余钱包或缩短内容。',

      'logo.remove': '移除 {name}',
      'lang.label': '语言',
      'footer.share': '分享',
      'footer.contact': '联系',
      'footer.github': 'GitHub',
      'share.title': 'SGQR 海报与 PAYNOW 二维码',
      'share.text': '生成可打印的 SGQR 海报或 PayNow 二维码',

      'contact.title': '联系',
      'contact.name': '姓名',
      'contact.email': '邮箱',
      'contact.message': '留言',
      'contact.send': '发送',
      'contact.sending': '发送中…',
      'contact.success': '留言已发送——谢谢！',
      'contact.error': '发送失败——请稍后重试。',
      'contact.errName': '请输入你的名字。',
      'contact.errEmail': '请输入有效的邮箱地址。',
      'contact.errMessage': '留言太短——请至少写 10 个字符。'
    },

    ms: {
      'meta.title': 'SGQR Studio — penjana poster SGQR boleh cetak & QR PayNow',
      'meta.description': 'Hasilkan poster SGQR boleh cetak atau kod QR PayNow dengan jumlah tetap pilihan, dompet tambahan dan logo pembayaran. Semuanya berjalan dalam pelayar anda.',

      'header.brand': 'Studio QR pembayaran',
      'header.tagline': 'Poster SGQR & kod PAYNOW',

      'form.recipient': 'Penerima',
      'form.name': 'Nama penerima / peniaga',
      'form.nameHint': 'Maksimum 25 aksara',
      'form.namePlaceholder': 'cth. Kopi Corner Pte Ltd',
      'form.amount': 'Jumlah',
      'form.optional': 'Pilihan',
      'form.amountPlaceholder': 'Biarkan kosong untuk pembayar menentukan',
      'form.amountNote': 'Tetapkan jumlah untuk mengunci amaun perlu dibayar. Biarkan kosong untuk kod "imbas dan masukkan jumlah".',

      'form.paynow': 'PayNow',
      'form.business': 'Perniagaan',
      'form.personal': 'Peribadi',
      'form.uen': 'UEN',
      'form.personalId': 'Nombor telefon bimbit / NRIC / FIN',
      'form.uenPlaceholder': 'cth. 201912345K',
      'form.idPlaceholder': 'cth. 9123 4567 atau S1234567D',
      'form.reference': 'Rujukan',
      'form.referencePlaceholder': 'Nombor invois atau pesanan',

      'form.logos': 'Logo',
      'form.paymentLogos': 'Logo pembayaran',
      'form.moreWallets': 'Tambah dompet lain ke SGQR (pilihan)',
      'form.grabpay': 'ID peniaga GrabPay',
      'form.wechat': 'URL QR H5 WeChat Pay',
      'form.alipay': 'URL QR statik AliPay',

      'form.privacy': 'Tiada apa yang meninggalkan halaman ini. Imbas kod dengan aplikasi perbankan sebelum anda mencetaknya.',
      'form.clear': 'Kosongkan',

      'preview.tabPoster': 'Poster SGQR',
      'preview.tabPaynow': 'QR PAYNOW',
      'preview.download': 'Muat turun PNG',
      'preview.copy': 'Salin payload',
      'preview.share': 'Kongsi',
      'preview.copied': 'Disalin',
      'preview.linkCopied': 'Pautan disalin',
      'preview.foot': 'Buka PNG yang dimuat turun pada telefon atau imbasnya pada skrin untuk memastikan ia terbaca dengan betul.',

      'empty.title': 'QR anda akan muncul di sini',
      'empty.bodyBusiness': 'Tambah nama penerima dan UEN untuk menjana kod.',
      'empty.bodyPersonal': 'Tambah nama penerima dan nombor telefon bimbit atau NRIC/FIN untuk menjana kod.',
      'empty.almost': 'Hampir siap',
      'empty.almostBusiness': 'Tambah UEN untuk melengkapkan kod.',
      'empty.almostPersonal': 'Tambah nombor telefon bimbit atau NRIC/FIN untuk melengkapkan kod.',
      'empty.badNric': 'Semak NRIC / FIN',
      'empty.badNricBody': 'Gunakan kesemua 9 aksara, seperti S1234567D.',

      'error.encode': 'Payload itu tidak dapat dikodkan. Semak nilai yang anda masukkan.',
      'error.tooLong': 'Payload terlalu panjang untuk kod QR. Buang dompet tambahan atau pendekkan butiran.',

      'logo.remove': 'Alih keluar {name}',
      'lang.label': 'Bahasa',
      'footer.share': 'Kongsi',
      'footer.contact': 'Hubungi',
      'footer.github': 'GitHub',
      'share.title': 'Poster SGQR & QR PAYNOW',
      'share.text': 'Hasilkan poster SGQR boleh cetak atau kod QR PayNow',

      'contact.title': 'Hubungi',
      'contact.name': 'Nama',
      'contact.email': 'E-mel',
      'contact.message': 'Mesej',
      'contact.send': 'Hantar',
      'contact.sending': 'Menghantar…',
      'contact.success': 'Mesej dihantar — terima kasih!',
      'contact.error': 'Tidak dapat menghantar — sila cuba lagi kemudian.',
      'contact.errName': 'Sila masukkan nama anda.',
      'contact.errEmail': 'Sila masukkan alamat e-mel yang sah.',
      'contact.errMessage': 'Mesej terlalu pendek — sila tulis sekurang-kurangnya 10 aksara.'
    },

    ta: {
      'meta.title': 'SGQR Studio — அச்சிடக்கூடிய SGQR சுவரொட்டி & PayNow QR ஜெனரேட்டர்',
      'meta.description': 'விருப்ப நிலையான தொகை, கூடுதல் வாலட்கள் மற்றும் கட்டண லோகோக்களுடன் அச்சிடக்கூடிய SGQR சுவரொட்டி அல்லது PayNow QR குறியீட்டை உருவாக்குங்கள். அனைத்தும் உங்கள் உலாவியில் இயங்கும்.',

      'header.brand': 'கட்டண QR ஸ்டுடியோ',
      'header.tagline': 'SGQR சுவரொட்டி & PAYNOW குறியீடு',

      'form.recipient': 'பெறுநர்',
      'form.name': 'பெறுநர் / வணிகர் பெயர்',
      'form.nameHint': 'அதிகபட்சம் 25 எழுத்துகள்',
      'form.namePlaceholder': 'எ.கா. Kopi Corner Pte Ltd',
      'form.amount': 'தொகை',
      'form.optional': 'விருப்பம்',
      'form.amountPlaceholder': 'செலுத்துபவரே தொகையை நிர்ணயிக்க வெற்றாக விடவும்',
      'form.amountNote': 'செலுத்த வேண்டிய தொகையைப் பூட்ட தொகையை அமைக்கவும். "ஸ்கேன் செய்து தொகையை உள்ளிடு" குறியீட்டிற்கு வெற்றாக விடவும்.',

      'form.paynow': 'PayNow',
      'form.business': 'வணிகம்',
      'form.personal': 'தனிப்பட்ட',
      'form.uen': 'UEN',
      'form.personalId': 'மொபைல் எண் / NRIC / FIN',
      'form.uenPlaceholder': 'எ.கா. 201912345K',
      'form.idPlaceholder': 'எ.கா. 9123 4567 அல்லது S1234567D',
      'form.reference': 'குறிப்பு',
      'form.referencePlaceholder': 'விலைப்பட்டியல் அல்லது ஆர்டர் எண்',

      'form.logos': 'லோகோக்கள்',
      'form.paymentLogos': 'கட்டண லோகோக்கள்',
      'form.moreWallets': 'SGQR-இல் மேலும் வாலட்களைச் சேர்க்கவும் (விருப்பம்)',
      'form.grabpay': 'GrabPay வணிகர் ஐடி',
      'form.wechat': 'WeChat Pay H5 QR URL',
      'form.alipay': 'AliPay நிலையான QR URL',

      'form.privacy': 'எதுவும் இந்தப் பக்கத்தை விட்டு வெளியே செல்லாது. அச்சிடுவதற்கு முன் வங்கி செயலியுடன் குறியீட்டை ஸ்கேன் செய்து சரிபார்க்கவும்.',
      'form.clear': 'அழி',

      'preview.tabPoster': 'SGQR சுவரொட்டி',
      'preview.tabPaynow': 'PAYNOW QR',
      'preview.download': 'PNG பதிவிறக்கு',
      'preview.copy': 'பேலோடை நகலெடு',
      'preview.share': 'பகிர்',
      'preview.copied': 'நகலெடுக்கப்பட்டது',
      'preview.linkCopied': 'இணைப்பு நகலெடுக்கப்பட்டது',
      'preview.foot': 'பதிவிறக்கிய PNG-ஐ தொலைபேசியில் திறந்து அல்லது திரையில் ஸ்கேன் செய்து சரியாகப் படிக்கிறதா என சரிபார்க்கவும்.',

      'empty.title': 'உங்கள் QR இங்கே தோன்றும்',
      'empty.bodyBusiness': 'குறியீட்டை உருவாக்க பெறுநர் பெயர் மற்றும் UEN ஐச் சேர்க்கவும்.',
      'empty.bodyPersonal': 'குறியீட்டை உருவாக்க பெறுநர் பெயர் மற்றும் மொபைல் எண் அல்லது NRIC/FIN ஐச் சேர்க்கவும்.',
      'empty.almost': 'கிட்டத்தட்ட முடிந்தது',
      'empty.almostBusiness': 'குறியீட்டை முடிக்க UEN ஐச் சேர்க்கவும்.',
      'empty.almostPersonal': 'குறியீட்டை முடிக்க மொபைல் எண் அல்லது NRIC/FIN ஐச் சேர்க்கவும்.',
      'empty.badNric': 'NRIC / FIN ஐச் சரிபார்க்கவும்',
      'empty.badNricBody': 'S1234567D போல் 9 எழுத்துகள் முழுவதையும் பயன்படுத்தவும்.',

      'error.encode': 'அந்தப் பேலோடை குறியாக்க முடியவில்லை. உள்ளிட்ட மதிப்புகளைச் சரிபார்க்கவும்.',
      'error.tooLong': 'QR குறியீட்டிற்கு அந்தப் பேலோடு மிக நீளமாக உள்ளது. கூடுதல் வாலட்களை அகற்றவும் அல்லது விவரங்களைச் சுருக்கவும்.',

      'logo.remove': '{name}-ஐ அகற்று',
      'lang.label': 'மொழி',
      'footer.share': 'பகிர்',
      'footer.contact': 'தொடர்பு',
      'footer.github': 'GitHub',
      'share.title': 'SGQR சுவரொட்டி & PAYNOW QR',
      'share.text': 'அச்சிடக்கூடிய SGQR சுவரொட்டி அல்லது PayNow QR குறியீட்டை உருவாக்குங்கள்',

      'contact.title': 'தொடர்பு',
      'contact.name': 'பெயர்',
      'contact.email': 'மின்னஞ்சல்',
      'contact.message': 'செய்தி',
      'contact.send': 'அனுப்பு',
      'contact.sending': 'அனுப்புகிறது…',
      'contact.success': 'செய்தி அனுப்பப்பட்டது — நன்றி!',
      'contact.error': 'அனுப்ப முடியவில்லை — பின்னர் முயற்சிக்கவும்.',
      'contact.errName': 'உங்கள் பெயரை உள்ளிடவும்.',
      'contact.errEmail': 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      'contact.errMessage': 'செய்தி மிகச் சிறியது — குறைந்தது 10 எழுத்துகள் எழுதவும்.'
    }
  };

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(STORE); } catch (e) {}
    if (saved && DICT[saved]) return saved;
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('ms') === 0) return 'ms';
    if (nav.indexOf('ta') === 0) return 'ta';
    return 'en';
  }

  var lang = detect();

  function t(key) {
    var table = DICT[lang] || DICT.en;
    if (table[key] != null) return table[key];
    if (DICT.en[key] != null) return DICT.en[key];
    return key;
  }

  function apply(root) {
    var scope = root || document;
    document.documentElement.lang = { en: 'en', zh: 'zh-Hans', ms: 'ms', ta: 'ta' }[lang] || 'en';

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.dataset.i18n);
    });

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-attr]'), function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (pair) {
        var bits = pair.split(':');
        if (bits.length !== 2) return;
        el.setAttribute(bits[0].trim(), t(bits[1].trim()));
      });
    });

    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
  }

  function setLang(next) {
    if (!DICT[next] || next === lang) return;
    lang = next;
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    apply(document);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

window.i18n = {
  t: t,
  apply: apply,
  setLang: setLang,
  languages: [{ code: 'en', label: 'English' }, { code: 'zh', label: '中文' }, { code: 'ms', label: 'Bahasa Melayu' }, { code: 'ta', label: 'தமிழ்' }],
  get lang() { return lang; }
};

/**
 * Translate a key for an explicit language (used at build time).
 * @param {string} code - language code ('en', 'zh', 'ms', 'ta')
 * @param {string} key
 * @returns {string}
 */
export function translate(code, key) {
  var table = DICT[code] || DICT.en;
  if (table[key] != null) return table[key];
  if (DICT.en[key] != null) return DICT.en[key];
  return key;
}
