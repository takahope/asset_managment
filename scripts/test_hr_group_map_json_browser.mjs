// 設定頁 HR 分頁「組別名稱轉換表 → 進階：編輯原始 JSON」瀏覽器測試（2026-12-09 修復）
// 原本 textarea 的 @input 內含 try 陳述式，Alpine 無法求值，JSON 編輯完全不生效且靜默遺失。
// 無頭 Chrome + 真實 Alpine 3.15.12，載入整份 alpine_model_setting.html，google.script.run 以假資料回應。
// 執行：node scripts/test_hr_group_map_json_browser.mjs（無 google-chrome 或無法下載 Alpine 時略過）
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORK = path.join(os.tmpdir(), 'hr-group-map-json-browser-test');
fs.mkdirSync(WORK, { recursive: true });

function which(cmd) {
  try { return execFileSync('which', [cmd], { encoding: 'utf8' }).trim(); } catch (e) { return ''; }
}
const chrome = which('google-chrome') || which('chromium') || which('chromium-browser');
if (!chrome) { console.log('⏭️  略過：找不到 google-chrome / chromium'); process.exit(0); }
const alpinePath = path.join(WORK, 'alpine-3.15.12.js');
for (const dir of ['feature-switch-browser-test', 'transfer-print-lock-browser-test', 'search-select-browser-test']) {
  const shared = path.join(os.tmpdir(), dir, 'alpine-3.15.12.js');
  if (!fs.existsSync(alpinePath) && fs.existsSync(shared)) fs.copyFileSync(shared, alpinePath);
}
if (!fs.existsSync(alpinePath)) {
  try {
    execFileSync('curl', ['-sS', '-m', '30', '-o', alpinePath, 'https://cdn.jsdelivr.net/npm/alpinejs@3.15.12/dist/cdn.min.js']);
  } catch (e) { console.log('⏭️  略過：無法下載 Alpine 3.15.12'); process.exit(0); }
}
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const settingHtml = read('alpine_model_setting.html');
const css = read('css_tailwind.html');

const page = `<!doctype html><html><head><meta charset="utf-8">${css}
<script>
window.__issues = [];
window.addEventListener('error', e => window.__issues.push('ERROR: ' + e.message));
console.error = function () { window.__issues.push('console.error: ' + Array.from(arguments).map(String).join(' ')); };
console.warn = function () { window.__issues.push('console.warn: ' + Array.from(arguments).map(String).join(' ')); };
window.requestAnimationFrame = function (cb) { return setTimeout(function () { cb(performance.now()); }, 16); };
window.__alerts = [];
window.alert = function (m) { window.__alerts.push(String(m)); };
window.__saved = [];
window.__responses = {
  getCopilotSettings: { enabled: true, provider: 'GEMINI' },
  getSystemSettings: { hrGroupNameMap: JSON.stringify({ '資訊組': '資訊', '舊組別': '舊' }), hrOfficialGroups: ['資訊組', '收案組'] },
  getResolvedLocationErrorCount: 0
};
function makeRunner() {
  var ok = null;
  return new Proxy({}, { get: function (_, name) {
    if (name === 'withSuccessHandler') return function (f) { ok = f; return this; };
    if (name === 'withFailureHandler') return function () { return this; };
    return function (arg) {
      if (name === 'saveSystemSettings') { // 仿後端：寫入後下次讀取即為新值
        window.__saved.push(JSON.parse(JSON.stringify(arg)));
        window.__responses.getSystemSettings.hrGroupNameMap = arg.hrGroupNameMap;
      }
      var data = window.__responses[name];
      setTimeout(function () { ok && ok(JSON.parse(JSON.stringify(data === undefined ? null : data))); }, 5);
    };
  } });
}
window.google = { script: { get run() { return makeRunner(); } } };
document.addEventListener('alpine:init', function () {
  Alpine.store('app', {
    showModelSettingModal: false, isAdmin: true, viewMode: 'admin',
    get isAdminView() { return this.isAdmin && this.viewMode === 'admin'; },
    applyInventoryFeatureState: function () {}, applyPrintTodoUserVisible: function () {},
    applyTransferPrintLockEnabled: function () {}, applyFeatureSwitches: function () {}
  });
});
</script>
<script defer src="${alpinePath}"></script>
</head><body>
<div x-data>
${settingHtml}
</div>
<pre id="out"></pre>
<script>
document.addEventListener('alpine:initialized', () => setTimeout(run, 50));
const wait = ms => new Promise(r => setTimeout(r, ms));
const S0 = () => Alpine.store('app');
const shown = el => !!el && getComputedStyle(el).display !== 'none';
const comp = () => Alpine.$data(document.querySelector('[x-data="modelSettingModal"]'));
const details = () => Array.from(document.querySelectorAll('details')).find(d => d.textContent.includes('編輯原始 JSON'));
const ta = () => details().querySelector('textarea');
const errEl = () => details().querySelector('.hr-map-json-error');
const rowInput = name => Array.from(document.querySelectorAll('input[type=text]')).find(i => i.placeholder === name);
async function openModal() {
  S0().showModelSettingModal = true; await wait(120);
  Array.from(document.querySelectorAll('button')).find(b => (b.getAttribute('@click') || '').includes("activeTab = 'hr'")).click();
  await wait(30);
}
async function closeModal() { S0().showModelSettingModal = false; await wait(60); }
async function setDetails(open) { const d = details(); d.open = open; await wait(40); }
async function typeJson(text) {
  const t = ta(); t.focus(); t.value = text;
  t.dispatchEvent(new Event('input', { bubbles: true })); await wait(20);
  t.dispatchEvent(new Event('change', { bubbles: true })); t.blur(); await wait(30);
}
async function save() {
  Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('儲存設定')).click();
  await wait(120);
}
async function run() {
  const r = {};
  try {
    await openModal();
    await setDetails(true);
    r.draft0 = JSON.parse(ta().value);
    // 合法 JSON：刪除舊鍵、新增非官方組別鍵、修改既有鍵
    await typeJson('{"資訊組":"資訊中心","駐站A":"收案組"}');
    r.afterValid = { map: JSON.parse(JSON.stringify(comp().parsedHrGroupNameMap)), row: rowInput('資訊組').value,
      err: shown(errEl()), draftPretty: ta().value.includes('\\n') };
    await save();
    r.saved1 = window.__saved.length ? JSON.parse(window.__saved[0].hrGroupNameMap) : null;
    r.closed1 = !S0().showModelSettingModal;

    // 不合法 JSON 與陣列：錯誤、對照表不變、儲存被擋
    await openModal(); await setDetails(true);
    const before = JSON.stringify(comp().parsedHrGroupNameMap);
    await typeJson('{"資訊組": ');
    r.badJson = { err: shown(errEl()) ? errEl().textContent : '', same: JSON.stringify(comp().parsedHrGroupNameMap) === before, keepDraft: ta().value === '{"資訊組": ' };
    await typeJson('["a"]');
    r.badArray = shown(errEl()) ? errEl().textContent : '';
    await typeJson('{"資訊組": 1}');
    r.badValue = shown(errEl()) ? errEl().textContent : '';
    const savedBefore = window.__saved.length;
    await save();
    r.blocked = { saves: window.__saved.length - savedBefore, alert: window.__alerts[window.__alerts.length - 1] || '', open: S0().showModelSettingModal };
    // 收合捨棄草稿 → 可儲存
    await setDetails(false);
    r.collapseClears = !comp().hrGroupMapJsonError;
    // 改上方列後重新展開：草稿同步
    const ri = rowInput('收案組'); ri.value = '收案'; ri.dispatchEvent(new Event('input', { bubbles: true })); await wait(30);
    await setDetails(true);
    r.resync = JSON.parse(ta().value);
    await closeModal();

    // 讀不到 HR 組織架構：JSON 是唯一編輯方式
    window.__responses.getSystemSettings = { hrGroupNameMap: '', hrOfficialGroups: [] };
    await openModal(); await setDetails(true);
    r.noHrWarning = document.body.textContent.includes('無法取得 HR 組織架構');
    await typeJson('{"X組":"甲組"}');
    await save();
    r.savedNoHr = JSON.parse(window.__saved[window.__saved.length - 1].hrGroupNameMap);
  } catch (e) { r.exception = e.message + ' @ ' + (e.stack || '').split('\\n')[1]; }
  r.issues = window.__issues;
  document.getElementById('out').textContent = JSON.stringify(r);
}
</script>
</body></html>`;
const pagePath = path.join(WORK, 'page.html');
fs.writeFileSync(pagePath, page);

let dom = '';
try {
  dom = execFileSync('timeout', ['60', chrome, '--headless=new', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
    '--window-size=1400,900', '--virtual-time-budget=15000', '--dump-dom', 'file://' + pagePath],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
} catch (e) { dom = e.stdout || ''; }
const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
assert.ok(m && m[1], '瀏覽器未產出結果（可能卡死）');
const r = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));

let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg + '\n' + JSON.stringify(r, null, 1)); n++; };
assert.strictEqual(r.exception, undefined, '執行中拋出例外：' + r.exception);
ok(JSON.stringify(r.draft0) === JSON.stringify({ '資訊組': '資訊', '舊組別': '舊' }), 'H1 展開進階：草稿等於目前對照表');
ok(JSON.stringify(r.afterValid.map) === JSON.stringify({ '資訊組': '資訊中心', '駐站A': '收案組' }) && r.afterValid.row === '資訊中心' &&
  !r.afterValid.err && r.afterValid.draftPretty, 'H2 合法 JSON 失焦套用：刪鍵、新增非官方組別、上方列同步、草稿重排');
ok(JSON.stringify(r.saved1) === JSON.stringify({ '資訊組': '資訊中心', '駐站A': '收案組' }) && r.closed1, 'H3 儲存送出 JSON 編輯後的對照表');
ok(r.badJson.err.startsWith('JSON 格式錯誤：') && r.badJson.err.endsWith('尚未套用') && r.badJson.same && r.badJson.keepDraft,
  'H4 不合法 JSON：顯示錯誤、對照表不變、保留草稿');
ok(r.badArray.includes('須為') && r.badValue.includes('「資訊組」的值須為文字'), 'H5 陣列與非文字值被拒');
ok(r.blocked.saves === 0 && r.blocked.alert.includes('JSON 格式錯誤') && r.blocked.open, 'H6 有錯誤時儲存被擋並提示');
ok(r.collapseClears, 'H7 收合進階區捨棄錯誤草稿');
ok(r.resync['收案組'] === '收案' && r.resync['資訊組'] === '資訊中心', 'H8 改上方列後重新展開，草稿同步');
ok(r.noHrWarning && JSON.stringify(r.savedNoHr) === JSON.stringify({ 'X組': '甲組' }), 'H9 讀不到 HR 組織架構時 JSON 可編輯並儲存');
assert.deepStrictEqual(r.issues, [], 'Alpine／主控台出現警告或錯誤：\n' + (r.issues || []).join('\n'));
n++;
console.log('✅ 組別名稱轉換表 JSON 編輯瀏覽器測試：' + n + ' 項通過（含無 Alpine 警告）');
