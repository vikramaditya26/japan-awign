/**
 * Awign Japan — sign-up form → Google Sheet
 *
 * Receives the website's 参加登録 form and appends one row per sign-up.
 * Set-up steps: apps-script/README.md
 *
 * Open the Google Sheet → Extensions → Apps Script → paste this whole file
 * over Code.gs → Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone) → copy the /exec URL into
 * CONFIG.GAS_URL in i18n.js.
 */

// Tab the rows go into. Created automatically on the first sign-up.
var SHEET_NAME = 'Signups';

// Optional: an address that gets an email for every new sign-up. Leave '' for none.
var NOTIFY_EMAIL = '';

// Column order in the sheet. Header row is written automatically.
var COLUMNS = [
  ['received_at',     '受信日時 (JST)'],
  ['name',            'お名前'],
  ['email',           'メールアドレス'],
  ['prefecture',      '都道府県'],
  ['age',             '年齢'],
  ['phone_model',     'スマートフォン'],
  ['head_mount',      'ヘッドマウント'],
  ['heard_from',      '知ったきっかけ'],
  ['consent',         '規約・ポリシー同意'],
  ['consent_version', '同意した規約の版'],
  ['lang',            '表示言語'],
  ['source_button',   '押したボタン'],
  ['utm_source',      'utm_source'],
  ['utm_medium',      'utm_medium'],
  ['utm_campaign',    'utm_campaign'],
  ['utm_content',     'utm_content'],
  ['fbclid',          'fbclid'],
  ['page',            'ページ'],
  ['duplicate',       '重複メール'],
  ['status',          '対応状況'],
];

var MAX_LEN = 200;

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Bots fill the hidden "website" field; real people never see it.
  if (p.website) return json_({ ok: true });

  var email = clean_(p.email).toLowerCase();
  if (!clean_(p.name) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || p.consent !== 'yes') {
    return json_({ ok: false, error: 'invalid' });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = sheet_();
    var duplicate = isDuplicate_(sheet, email);
    var values = {
      received_at: Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm:ss'),
      email: email,
      duplicate: duplicate ? 'yes' : '',
      status: '未対応',
    };
    var row = COLUMNS.map(function (c) {
      var key = c[0];
      return key in values ? values[key] : clean_(p[key]);
    });
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, '[Awign Japan] 新しい参加登録: ' + clean_(p.name),
        COLUMNS.map(function (c, i) { return c[1] + ': ' + row[i]; }).join('\n'));
    }
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Opening the /exec URL in a browser shows this, so you can check the deployment works.
function doGet() {
  return json_({ ok: true, service: 'awign-japan-signups' });
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(function (c) { return c[1]; }));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sheet;
}

function isDuplicate_(sheet, email) {
  var last = sheet.getLastRow();
  if (last < 2) return false;
  var col = COLUMNS.map(function (c) { return c[0]; }).indexOf('email') + 1;
  var emails = sheet.getRange(2, col, last - 1, 1).getValues();
  for (var i = 0; i < emails.length; i++) {
    if (String(emails[i][0]).toLowerCase() === email) return true;
  }
  return false;
}

// Trim, cap the length, and stop a value starting with = + - @ from running
// as a spreadsheet formula.
function clean_(v) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, MAX_LEN);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor (select testSetup → Run) to create the tab and
// grant permissions before deploying.
function testSetup() {
  sheet_();
}
