/**
 * SEP Evidence Upload Tracker 2026 - Google Site version.
 * Staff upload evidence files from the page. The script saves each file in the team's Drive folder
 * and records it in this Google Sheet, which updates the record of what has been provided.
 *
 * Container-bound: paste into Extensions > Apps Script from the Google Sheet that holds the record.
 * Files: Code.gs (this), Items.gs (starter items), Index.html (the page).
 */
// Only needed if this script was NOT opened from the Sheet (Extensions > Apps Script).
// Paste the Sheet's ID here: the long text between /d/ and /edit in the Sheet's address.
var SHEET_ID = '';

var SH = { ITEMS: 'Items', TICKS: 'Ticks', FILES: 'Files', FOLDERS: 'Folders', LOG: 'Log', SUMMARY: 'Summary' };
var ITEM_HEADERS = ['ID', 'Set', 'Team', 'Year', 'Item', 'Task', 'Artefact to upload', 'Evidence type', 'Due', 'Why it matters', 'Demand', 'Owner', 'Item no.'];
var TICK_HEADERS = ['ID', 'Set', 'Team', 'Year', 'Item', 'Uploaded?', 'Files', 'Last uploaded by', 'Last uploaded at', 'Latest file'];
var FILE_HEADERS = ['Upload ID', 'Item ID', 'Team', 'File name', 'Link', 'Drive ID', 'Uploaded by', 'Uploaded at', 'Size (KB)', 'Removed?'];
var FOLDER_HEADERS = ['Key', 'Team', 'Folder link (Drive folder where uploads are saved)'];
var LOG_HEADERS = ['When', 'Who', 'Item ID', 'Action', 'Detail'];
var MAX_BYTES = 15 * 1024 * 1024;
// Launch deck file naming: Faculty_Item number_What it is_Course_Year, e.g. HSIE_03_Assessment-schedule_Y12-Modern-History_2026.pdf
// Item numbers 01-06 are the six common pieces (classroom faculties only). Everything else is 07.
var CLASSROOM = ['English', 'Mathematics', 'Science', 'HSIE', 'PDHPE', 'TAS', 'CAPA', 'Languages'];
var BLOCKED = /\.(exe|bat|cmd|com|scr|msi|js|jse|vbs|ps1|jar|apk|dmg|sh|app)$/i;

// Team folder IDs from the Evidence Collection shared drive (as recorded in the Site build notes). Change them on the Folders tab at any time.
var KNOWN_FOLDERS = {
  'English': '1Yg2V9r18b_4E5rIkbj3iLaHT_cVDJKFt',
  'Mathematics': '1ExIfi4rIHBkmLP_BoLt-82f_oIDgQ-_k',
  'Science': '1YZuZ6nErXGzcG5F0Z1KOCIq4T_6HSkKW',
  'HSIE': '1MfQGUxucWCjjU9C3WSzrgc2EAaCIL7oo',
  'Languages': '1sMrUeDjzruZN1twzkZEitTvDzSGAwrFB',
  'CAPA': '1hy45aPnVWojlRLbemmm3e_ulCXiyT1VM',
  'PDHPE': '1TjpCGbVyKgGGeJC_IIxgOV15nz6FPL6K',
  'TAS': '1VJSEdM2yWiy5yoDSctdCYlh_34jE-AJF',
  'Support Unit': '1F-9WsAmu30xU-qgUci1i_CDcdAzbU4ks',
  'Wellbeing': '1lYPOGenjO0YXtlFiIz_3kAJPEcg-NABR',
  'LaST Team': '1v6Pw3Yz_EXux7l8g-USQBKeoxA5y31aX',
  'Aboriginal Education Officer': '1riNSUISChVixqRgI_MdHHGTVq7l3lx_e',
  'International Students Team': '1odse8FtfZM4xTH2alZRpqcyUVT9IZ0vz',
  'Careers Advisor': '1j8E9XuZ0Wr1Cdx1SdJsKPaGLK44DPaSO',
  'Senior Executive': '1niPUZYZJfwH2A74I4PEkOTBas9hqR4KJ',
  'Teaching & Learning': '17Lh7I1ik3y7d3j8jK5da9JLW4PFdMRJ4'
};

function sheet_() {
  var ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { ss = null; }
  if (ss) return ss;
  var id = SHEET_ID || PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!id) throw new Error('This script is not attached to a Sheet. Paste the Sheet ID into SHEET_ID at the top of Code.gs.');
  return SpreadsheetApp.openById(id);
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('SEP tracker')
    .addItem('Set up / sync sheets', 'setup')
    .addToUi();
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('SEP Evidence Upload Tracker 2026')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL); // lets the Google Site embed it
}

/* ---------- Setup ---------- */

/** Creates the tabs and syncs one Ticks row per item. Safe to re-run. Add or edit items on the Items tab, then run again. */
function setup() {
  var ss = sheet_();

  var it = ensureSheet_(ss, SH.ITEMS, ITEM_HEADERS, false);
  if (it.getLastRow() < 2) {
    var seed = ITEMS.map(function (i) {
      return [i.id, i.set, i.team, i.year, i.title, i.task, i.artefact, i.etype, i.due, i.why, i.demand, i.ht, ''];
    });
    it.getRange(2, 1, seed.length, ITEM_HEADERS.length).setValues(seed);
    it.setColumnWidth(5, 280);
  }
  // Item no. column (launch deck numbering). Fills blanks only, so numbers you type are kept.
  it.getRange(1, ITEM_HEADERS.length).setValue('Item no.').setFontWeight('bold');
  if (it.getLastRow() > 1) {
    var nRows = it.getLastRow() - 1;
    var noCol = it.getRange(2, ITEM_HEADERS.length, nRows, 1);
    noCol.setNumberFormat('@');
    var cur = noCol.getValues(), all = it.getRange(2, 1, nRows, ITEM_HEADERS.length).getValues();
    for (var q = 0; q < nRows; q++) { if (!pad2_(cur[q][0]) && all[q][0] !== '') cur[q][0] = rowToItem_(all[q]).no; }
    noCol.setValues(cur);
  }
  var items = readItems_(ss);

  var tk = ensureSheet_(ss, SH.TICKS, TICK_HEADERS, true);
  var have = {};
  if (tk.getLastRow() > 1) tk.getRange(2, 1, tk.getLastRow() - 1, 1).getValues().forEach(function (r) { have[r[0]] = true; });
  var rows = [];
  items.forEach(function (i) { if (!have[i.id]) rows.push([i.id, i.set, i.team, i.year, i.title, false, 0, '', '', '']); });
  if (rows.length) {
    var start = tk.getLastRow() + 1;
    tk.getRange(start, 1, rows.length, TICK_HEADERS.length).setValues(rows);
    tk.getRange(start, 6, rows.length, 1).insertCheckboxes();
  }
  tk.setColumnWidth(5, 280);

  ensureSheet_(ss, SH.FILES, FILE_HEADERS, true);
  ensureSheet_(ss, SH.LOG, LOG_HEADERS, false);

  var fo = ensureSheet_(ss, SH.FOLDERS, FOLDER_HEADERS, true);
  var haveF = {};
  if (fo.getLastRow() > 1) fo.getRange(2, 1, fo.getLastRow() - 1, 1).getValues().forEach(function (r) { haveF[r[0]] = true; });
  var teams = teams_(items), add = [];
  teams.forEach(function (t) {
    if (!haveF[teamKey_(t)]) add.push([teamKey_(t), t, KNOWN_FOLDERS[t] ? 'https://drive.google.com/drive/folders/' + KNOWN_FOLDERS[t] : '']);
  });
  if (add.length) fo.getRange(fo.getLastRow() + 1, 1, add.length, 3).setValues(add);
  fo.setColumnWidth(3, 420);

  var s = ss.getSheetByName(SH.SUMMARY) || ss.insertSheet(SH.SUMMARY);
  s.clear();
  s.getRange(1, 1, 1, 4).setValues([['Team', 'Items with evidence', 'Total items', '% with evidence']]).setFontWeight('bold');
  teams.forEach(function (n, k) {
    var r = k + 2;
    s.getRange(r, 1).setValue(n);
    s.getRange(r, 2).setFormula('=COUNTIFS(Ticks!$C:$C,$A' + r + ',Ticks!$F:$F,TRUE)');
    s.getRange(r, 3).setFormula('=COUNTIF(Ticks!$C:$C,$A' + r + ')');
    s.getRange(r, 4).setFormula('=IF(C' + r + '=0,0,B' + r + '/C' + r + ')').setNumberFormat('0%');
  });
  var tr = teams.length + 2;
  s.getRange(tr, 1).setValue('All teams').setFontWeight('bold');
  s.getRange(tr, 2).setFormula('=SUM(B2:B' + (tr - 1) + ')');
  s.getRange(tr, 3).setFormula('=SUM(C2:C' + (tr - 1) + ')');
  s.getRange(tr, 4).setFormula('=IF(C' + tr + '=0,0,B' + tr + '/C' + tr + ')').setNumberFormat('0%');
  s.autoResizeColumns(1, 4);
}

function ensureSheet_(ss, name, headers, replaceIfDifferent) {
  var sh = ss.getSheetByName(name);
  if (sh && replaceIfDifferent) {
    var cur = sh.getLastRow() ? sh.getRange(1, 1, 1, headers.length).getValues()[0] : [];
    if (cur.join('|') !== headers.join('|')) { ss.deleteSheet(sh); sh = null; }
  }
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/* ---------- Reading ---------- */

function readItems_(ss) {
  var sh = ss.getSheetByName(SH.ITEMS);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, ITEM_HEADERS.length).getValues()
    .filter(function (r) { return r[0] !== ''; })
    .map(rowToItem_);
}

function rowToItem_(r) {
  var it = { id: String(r[0]), set: String(r[1]), team: String(r[2]), year: String(r[3]), title: String(r[4]), task: String(r[5]),
             artefact: String(r[6]), etype: String(r[7]), due: String(r[8]), why: String(r[9]), demand: String(r[10]), ht: String(r[11]) };
  it.no = pad2_(r[12]) || deriveNo_(it);
  return it;
}

function pad2_(v) {
  var s = String(v == null ? '' : v).trim();
  if (/^\d$/.test(s)) return '0' + s;
  return /^0[1-7]$/.test(s) ? s : '';
}

/** Which of the launch deck's item numbers an item belongs to. Override by typing a number in the Item no. column. */
function deriveNo_(i) {
  if (CLASSROOM.indexOf(i.team) < 0) return '07';
  if (/ERICA/i.test(i.artefact)) return '06';
  if (i.title === 'Curriculum planning documentation') return '01';
  if (i.title === 'Annotated program and lesson planning') return '02';
  if (i.title.indexOf('Assessment task and work sample') >= 0) return '03';
  if (/2026 HSC results/i.test(i.artefact)) return '05';
  if (/2025 HSC/i.test(i.artefact)) return '04';
  return '07';
}

function teams_(items) {
  var o = [];
  items.forEach(function (i) { if (o.indexOf(i.team) < 0) o.push(i.team); });
  return o;
}

function readFiles_(ss) {
  var sh = ss.getSheetByName(SH.FILES);
  var out = [];
  if (!sh || sh.getLastRow() < 2) return out;
  sh.getRange(2, 1, sh.getLastRow() - 1, FILE_HEADERS.length).getValues().forEach(function (r) {
    if (r[0] === '' || r[9] === true || r[9] === 'TRUE') return;
    out.push({ uid: String(r[0]), item: String(r[1]), name: String(r[3]), url: String(r[4]), driveId: String(r[5]),
               by: String(r[6]), at: r[7] instanceof Date ? r[7].toISOString() : String(r[7]), kb: Number(r[8]) || 0 });
  });
  return out;
}

function getItems() { return readItems_(sheet_()); }

/** Everything the page needs besides the item list. */
function getState() {
  var ss = sheet_();
  if (!ss.getSheetByName(SH.FILES)) throw new Error('The sheet has not been set up yet. Open the spreadsheet and run SEP tracker > Set up / sync sheets.');
  var byItem = {};
  readFiles_(ss).forEach(function (f) { (byItem[f.item] = byItem[f.item] || []).push(publicFile_(f)); });
  var folders = {};
  var fo = ss.getSheetByName(SH.FOLDERS);
  if (fo && fo.getLastRow() > 1) {
    fo.getRange(2, 1, fo.getLastRow() - 1, 3).getValues().forEach(function (r) {
      if (/^https:\/\//.test(String(r[2]))) folders[r[0]] = String(r[2]);
    });
  }
  return { items: byItem, folders: folders, me: currentUser_() };
}

function publicFile_(f) {
  return { uid: f.uid, name: f.name, url: /^https:\/\//.test(f.url) ? f.url : '', by: f.by, at: f.at, kb: f.kb, link: !f.driveId };
}

/* ---------- Writing ---------- */

/**
 * Saves a file into the item's team folder and records it. fileB64 is the file's content, base64 encoded.
 * The saved name follows the launch deck: Faculty_Item number_What it is_Course_Year.ext
 */
function uploadFile(itemId, name, mime, fileB64, deidentified, what, course, year) {
  var who = requireUser_();
  var ss = sheet_();
  var item = getItem_(ss, itemId);
  if (deidentified !== true) throw new Error('Please confirm that parents\' and carers\' details have been removed.');
  name = clean_(String(name || '').replace(/[\\\/:*?"<>|]+/g, '_'), 150);
  if (!name) throw new Error('The file needs a name.');
  if (BLOCKED.test(name)) throw new Error('That type of file cannot be uploaded.');
  if (!slug_(what, 60)) throw new Error('Please say what the file is, for example "Assessment schedule".');
  var bytes = Utilities.base64Decode(String(fileB64 || ''));
  if (!bytes.length) throw new Error('The file is empty.');
  if (bytes.length > MAX_BYTES) throw new Error('Files over 15 MB cannot be uploaded here. Add a link to the file instead.');

  var root = folderFor_(ss, item.team);
  var folder = subfolderFor_(root, item.no);
  var finalName = uniqueName_(folder, buildFileName_(item, what, course, year, name));
  var file = folder.createFile(Utilities.newBlob(bytes, clean_(mime, 100) || 'application/octet-stream', finalName));
  var uid = Utilities.getUuid();
  var now = new Date();

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    ss.getSheetByName(SH.FILES).appendRow([uid, item.id, item.team, finalName, file.getUrl(), file.getId(), who, now, Math.round(bytes.length / 1024), '']);
    refreshTick_(ss, item.id);
    log_(ss, now, who, item.id, 'uploaded', finalName);
  } finally { lock.releaseLock(); }
  return itemState_(ss, item.id);
}

/** Faculty_NN_What-it-is_Course_Year.ext (empty parts are left out). */
function buildFileName_(item, what, course, year, origName) {
  var m = /\.([A-Za-z0-9]{1,6})$/.exec(String(origName || ''));
  var ext = m ? '.' + m[1].toLowerCase() : '';
  var parts = [slug_(item.team, 40), item.no, slug_(what, 60), slug_(course, 60), slug_(year, 10)].filter(function (p) { return p; });
  return parts.join('_') + ext;
}

function slug_(s, max) {
  s = String(s == null ? '' : s).replace(/&/g, ' and ').replace(/[^A-Za-z0-9 \-]+/g, ' ').replace(/[\s\-]+/g, '-').replace(/^-+|-+$/g, '');
  return s.slice(0, max).replace(/-+$/, '');
}

/** Adds -2, -3 ... before the extension if the folder already has a file with that name. */
function uniqueName_(folder, name) {
  var dot = name.lastIndexOf('.');
  var base = dot > 0 ? name.slice(0, dot) : name, ext = dot > 0 ? name.slice(dot) : '';
  var out = name, n = 1;
  while (folder.getFilesByName(out).hasNext()) { n++; out = base + '-' + n + ext; }
  return out;
}

/** The team folder's numbered subfolder (for example "03 Assessment") if it exists, otherwise the team folder itself. */
function subfolderFor_(root, no) {
  var it = root.getFolders();
  while (it.hasNext()) {
    var f = it.next();
    if (f.getName().indexOf(no) === 0) return f;
  }
  return root;
}

/** Records a link to evidence that is stored elsewhere (for example a file over 15 MB). */
function addLink(itemId, url, label, deidentified) {
  var who = requireUser_();
  var ss = sheet_();
  var item = getItem_(ss, itemId);
  if (deidentified !== true) throw new Error('Please confirm that parents\' and carers\' details have been removed.');
  url = String(url || '').trim();
  if (!/^https:\/\//.test(url) || url.length > 500) throw new Error('Enter a link that starts with https://');
  label = clean_(label, 100) || 'Link';
  var now = new Date();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    ss.getSheetByName(SH.FILES).appendRow([Utilities.getUuid(), item.id, item.team, label, url, '', who, now, '', '']);
    refreshTick_(ss, item.id);
    log_(ss, now, who, item.id, 'linked', url);
  } finally { lock.releaseLock(); }
  return itemState_(ss, item.id);
}

/** Removes an upload. Only the person who added it can remove it. The Drive file goes to the bin. */
function removeFile(uploadId) {
  var who = requireUser_();
  var ss = sheet_();
  var sh = ss.getSheetByName(SH.FILES);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var n = Math.max(sh.getLastRow() - 1, 1);
    var rows = sh.getRange(2, 1, n, FILE_HEADERS.length).getValues();
    for (var k = 0; k < rows.length; k++) {
      var r = rows[k];
      if (r[0] === uploadId && r[9] !== true) {
        if (String(r[6]).toLowerCase() !== who.toLowerCase()) throw new Error('Only ' + r[6] + ' can remove this.');
        if (r[5]) { try { DriveApp.getFileById(String(r[5])).setTrashed(true); } catch (e) { /* already gone */ } }
        sh.getRange(k + 2, 10).setValue(true);
        refreshTick_(ss, String(r[1]));
        log_(ss, new Date(), who, String(r[1]), 'removed', String(r[3]));
        return itemState_(ss, String(r[1]));
      }
    }
    throw new Error('That upload was not found.');
  } finally { lock.releaseLock(); }
}

/* ---------- Helpers ---------- */

function refreshTick_(ss, itemId) {
  var t = ss.getSheetByName(SH.TICKS);
  var n = Math.max(t.getLastRow() - 1, 1);
  var ids = t.getRange(2, 1, n, 1).getValues();
  var row = -1;
  for (var k = 0; k < ids.length; k++) { if (ids[k][0] === itemId) { row = k + 2; break; } }
  if (row < 0) return;
  var files = readFiles_(ss).filter(function (f) { return f.item === itemId; });
  var last = files.length ? files[files.length - 1] : null;
  t.getRange(row, 6, 1, 5).setValues([[files.length > 0, files.length, last ? last.by : '', last ? new Date(last.at) : '', last ? last.url : '']]);
}

function itemState_(ss, itemId) {
  return readFiles_(ss).filter(function (f) { return f.item === itemId; }).map(publicFile_);
}

function getItem_(ss, id) {
  var list = readItems_(ss);
  for (var k = 0; k < list.length; k++) { if (list[k].id === id) return list[k]; }
  throw new Error('Unknown item.');
}

function folderFor_(ss, team) {
  var fo = ss.getSheetByName(SH.FOLDERS);
  var rows = fo.getLastRow() > 1 ? fo.getRange(2, 1, fo.getLastRow() - 1, 3).getValues() : [];
  for (var k = 0; k < rows.length; k++) {
    if (rows[k][0] === teamKey_(team)) {
      var m = /\/folders\/([A-Za-z0-9_-]+)/.exec(String(rows[k][2]));
      if (!m) throw new Error('No Drive folder is set for ' + team + '. Add its link on the Folders tab of the Sheet.');
      return DriveApp.getFolderById(m[1]);
    }
  }
  throw new Error('No Drive folder is set for ' + team + '. Run SEP tracker > Set up / sync sheets.');
}

function requireUser_() {
  var u = currentUser_();
  if (!u) throw new Error('Your Google account could not be identified. Open the page while signed in with your school Google account.');
  return u;
}
function currentUser_() {
  try { return Session.getActiveUser().getEmail() || ''; } catch (e) { return ''; }
}
function teamKey_(n) { return String(n).replace(/[^A-Za-z0-9]/g, '_'); }
/** Trim, cap length, and stop spreadsheet formulas being injected. */
function clean_(s, max) {
  s = String(s == null ? '' : s).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function log_(ss, when, who, id, action, detail) {
  ss.getSheetByName(SH.LOG).appendRow([when, who, id, action, clean_(detail, 500)]);
}
