// 轉移、報廢全域功能開關：瀏覽器測試（出借不受影響，2026-12-10）（spec 2026-12-09-transfer-scrap-feature-switch）
// 無頭 Chrome + 真實 Alpine 3.15.12。頁面由 repo 實際程式碼組成：
// alpine_views.html 的頁首橫幅、assetTable 元件與 markup／具名 CSS；alpine_store.html 的 <print-lock-logic>、
// <feature-switch-logic> 區段與相關 store 成員；alpine_model_setting.html 整份（google.script.run 以假資料回應）；css_tailwind.html。
// 執行：node scripts/test_feature_switch_browser.mjs（無 google-chrome 或無法下載 Alpine 時略過）
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORK = path.join(os.tmpdir(), 'feature-switch-browser-test');
fs.mkdirSync(WORK, { recursive: true });

function which(cmd) {
  try { return execFileSync('which', [cmd], { encoding: 'utf8' }).trim(); } catch (e) { return ''; }
}
const chrome = which('google-chrome') || which('chromium') || which('chromium-browser');
if (!chrome) { console.log('⏭️  略過：找不到 google-chrome / chromium'); process.exit(0); }
const alpinePath = path.join(WORK, 'alpine-3.15.12.js');
for (const dir of ['transfer-print-lock-browser-test', 'search-select-browser-test', 'cancel-scrap-detail-browser-test']) {
  const shared = path.join(os.tmpdir(), dir, 'alpine-3.15.12.js');
  if (!fs.existsSync(alpinePath) && fs.existsSync(shared)) fs.copyFileSync(shared, alpinePath);
}
if (!fs.existsSync(alpinePath)) {
  try {
    execFileSync('curl', ['-sS', '-m', '30', '-o', alpinePath, 'https://cdn.jsdelivr.net/npm/alpinejs@3.15.12/dist/cdn.min.js']);
  } catch (e) { console.log('⏭️  略過：無法下載 Alpine 3.15.12'); process.exit(0); }
}

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const storeHtml = read('alpine_store.html');
const viewsHtml = read('alpine_views.html');
const settingHtml = read('alpine_model_setting.html');
const css = read('css_tailwind.html');

function extractMember(src, head) {
  const start = src.indexOf(head);
  assert.ok(start !== -1, '找不到 ' + head);
  const end = src.indexOf('\n            },', start);
  return src.slice(start, end + '\n            },'.length);
}
const block = tag => {
  const m = storeHtml.match(new RegExp(`// <${tag}>[\\s\\S]*?// </${tag}>`));
  assert.ok(m, '找不到 <' + tag + '> 區段');
  return m[0];
};
const storeMembers = ['get canSeePrintTodo()', 'isPrintLocked: function', 'printLockReason: function',
  'get featureFlags()', 'featureOffReason: function', 'get featureBannerText()', 'blockIfFeatureOff: function',
  'applyFeatureSwitches: function', 'applyTransferPrintLockEnabled: function', 'applyPrintTodoUserVisible: function',
  'handleOpenTransferModal: function', 'handleOpenLendingModal: function', 'handleOpenScrapModal: function',
  'handleSelectAll: function', 'handleAssetSelect: function']
  .map(h => extractMember(storeHtml, h)).join('\n');

const comp = viewsHtml.match(/    Alpine\.data\('assetTable'[\s\S]*?\n    \}\);\n/);
assert.ok(comp, '找不到 assetTable 元件');
const tplStart = viewsHtml.indexOf('<div x-data="assetTable">');
const tplEnd = viewsHtml.indexOf('\n        </div>\n\n        <!-- 狀態詳情', tplStart);
assert.ok(tplStart !== -1 && tplEnd !== -1, '找不到 assetTable markup');
const tableMarkup = viewsHtml.slice(tplStart, tplEnd + '\n        </div>'.length);
const bannerMatch = viewsHtml.match(/        <div class="feature-off-banner"[\s\S]*?\n        <\/div>/);
assert.ok(bannerMatch, '找不到橫幅 markup');
const styleBlock = viewsHtml.match(/<style>[\s\S]*?<\/style>/)[0];

const page = `<!doctype html><html><head><meta charset="utf-8">${css}${styleBlock}
<script>
window.__issues = [];
window.addEventListener('error', e => window.__issues.push('ERROR: ' + e.message));
console.error = function () { window.__issues.push('console.error: ' + Array.from(arguments).map(String).join(' ')); };
console.warn = function () { window.__issues.push('console.warn: ' + Array.from(arguments).map(String).join(' ')); };
window.requestAnimationFrame = function (cb) { return setTimeout(function () { cb(performance.now()); }, 16); };
window.__toasts = [];
window.__saved = null;
// google.script.run 假物件：依函式名稱回應假資料（非同步）
window.__responses = {
  getCopilotSettings: { enabled: true, provider: 'GEMINI' },
  getSystemSettings: { groupViewEnabled: true, groupProxyTransferLendEnabled: true, groupProxyScrapEnabled: true,
    transferFeatureEnabled: false, scrapFeatureEnabled: true, inventoryFeatureEnabled: true, fabMenuEnabled: true },
  getResolvedLocationErrorCount: 0
};
function makeRunner() {
  var ok = null, fail = null;
  return new Proxy({}, { get: function (_, name) {
    if (name === 'withSuccessHandler') return function (f) { ok = f; return this; };
    if (name === 'withFailureHandler') return function (f) { fail = f; return this; };
    return function (arg) {
      if (name === 'saveSystemSettings') window.__saved = JSON.parse(JSON.stringify(arg));
      var data = window.__responses[name];
      setTimeout(function () { ok && ok(data); }, 5);
    };
  } });
}
window.google = { script: { get run() { return makeRunner(); } } };
${block('print-lock-logic')}
${block('feature-switch-logic')}
window.AppShared = {
  STATUS_COLORS: { '在庫': 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  STATUS_DETAIL_TYPES: { '轉移中': 'transfer' },
  stableStringify: function (v) { return JSON.stringify(v); },
  getAssetAliasLabel: function () { return '別名'; }, getAssetAliasDisplay: function () { return '-'; },
  isPrintLockedAsset: isPrintLockedAsset, printLockReason: printLockReason,
  featureOffReason: featureOffReason, featureBannerText: featureBannerText
};
var AppShared = window.AppShared, S = window.AppShared;
function mk(id, printPending) {
  return { assetId: id, assetName: '電腦' + id, status: '在庫', printPending: printPending, leaderEmail: 'a@x.com', leader: '王',
    userName: '王', location: 'R1', category: '電腦', group: 'G', systemCategory: '新系統', modelBrand: '', aliasDisplay: '-',
    canTransfer: true, canLend: true, canScrap: true, canOperate: true };
}
document.addEventListener('alpine:init', function () {
  Alpine.store('app', {
    allAssets: [mk('N1', false), mk('L1', true)],
    get filteredAssets() { return this.allAssets; },
    filters: {}, assetsVersion: 0, currentUserEmail: 'a@x.com', transferOptions: {}, lendingOptions: {},
    isAdmin: true, viewMode: 'admin', get isAdminView() { return this.isAdmin && this.viewMode === 'admin'; },
    isAdvancedMode: false, printTodoUserVisible: false, transferPrintLockEnabled: true,
    transferFeatureEnabled: true, scrapFeatureEnabled: true,
    showModelSettingModal: false, inventoryFeatureEnabled: true,
    selectedAssetIds: [], statusDetailState: null, inventoryStatusByAsset: {},
    visibleColumns: ['assetName', 'aliasDisplay', 'modelBrand', 'leader', 'userName', 'location', 'group', 'systemCategory', 'category', 'status'],
    quickActionModalType: null, selectedAsset: null,
${storeMembers}
    applyInventoryFeatureState: function () {},
    isAssetSelected: function (id) { return this.selectedAssetIds.indexOf(id) !== -1; },
    isAssetProcessing: function () { return false; },
    isInventoryTaskOnly: function () { return false; },
    getCancelContext: function () { return {}; },
    canCancelAsset: function () { return false; },
    toastOrAlert: function (m, l) { window.__toasts.push([m, l]); },
    handleOpenEditModal: function () {}, handleOpenInventoryModal: function () {}, handleOpenStatusDetail: function () {},
    handleCloseStatusDetail: function () {}, handleCancel: function () {}, handleRestore: function () {}
  });
${comp[0]}
});
</script>
<script defer src="${alpinePath}"></script>
</head><body>
<main id="app-root" x-data>
${bannerMatch[0]}
${tableMarkup}
</main>
<div x-data>
${settingHtml}
</div>
<pre id="out"></pre>
<script>
document.addEventListener('alpine:initialized', () => setTimeout(run, 50));
const wait = ms => new Promise(r => setTimeout(r, ms));
const S0 = () => Alpine.store('app');
const shown = el => !!el && getComputedStyle(el).display !== 'none';
function desktopRow(id) { return Array.from(document.querySelectorAll('tbody tr')).find(tr => tr.textContent.includes(id)); }
function card(id) { return Array.from(document.querySelectorAll('.md\\\\:hidden > div.rounded-xl')).find(d => d.textContent.includes(id)); }
function btns(root) {
  const pick = t => Array.from(root.querySelectorAll('button')).find(b => (b.innerHTML.includes('fa-right-left') && t === '轉移') ||
    (b.innerHTML.includes('fa-hand-holding-hand') && t === '出借') || (b.innerHTML.includes('fa-trash-can') && t === '報廢'));
  return ['轉移', '出借', '報廢'].map(t => { const b = pick(t); return b ? { disabled: b.disabled, title: b.title,
    off: b.classList.contains('feature-off-disabled'), lock: b.classList.contains('print-lock-disabled') } : null; });
}
function banner() { const b = document.querySelector('.feature-off-banner'); return { shown: shown(b), text: b.textContent.trim(), bg: getComputedStyle(b).backgroundColor }; }
function snap() {
  return { banner: banner(), n1: { desk: btns(desktopRow('N1')), card: btns(card('N1')), checkbox: !!desktopRow('N1').querySelector('input.asset-checkbox') },
    l1: { desk: btns(desktopRow('L1')) } };
}
function switchRow(label) {
  const span = Array.from(document.querySelectorAll('span.text-sm')).find(s => s.textContent.trim() === label);
  const row = span && span.closest('div.flex.items-center.justify-between');
  const btn = row && row.querySelector('button[role=switch]');
  const hint = row && Array.from(row.querySelectorAll('span.text-amber-600')).find(shown); // 取第一個顯示中的提示
  return btn ? { checked: btn.getAttribute('aria-checked'), disabled: btn.disabled, title: btn.title,
    hint: hint ? hint.textContent.trim() : '', el: btn } : null;
}
const sw = label => { const r = switchRow(label); if (r) delete r.el; return r; };
async function run() {
  const r = {};
  try {
    await wait(50);
    ['N1', 'L1'].forEach(id => card(id).querySelector('[role=button]').click());
    await wait(50);
    r.on = snap();
    // 轉移關閉（管理員）：即時套用；出借不受影響
    S0().applyFeatureSwitches(false, true); await wait(40);
    r.tlOff = snap();
    const t = Array.from(desktopRow('N1').querySelectorAll('button')).find(b => b.innerHTML.includes('fa-right-left'));
    t.click(); await wait(20);
    r.tlClick = S0().quickActionModalType;
    const ln = Array.from(desktopRow('N1').querySelectorAll('button')).find(b => b.innerHTML.includes('fa-hand-holding-hand'));
    ln.click(); await wait(20);
    r.lendClick = S0().quickActionModalType;
    S0().quickActionModalType = null;
    const sc = Array.from(desktopRow('N1').querySelectorAll('button')).find(b => b.innerHTML.includes('fa-trash-can'));
    sc.click(); await wait(20);
    r.scClick = S0().quickActionModalType;
    S0().quickActionModalType = null;
    // 兩者都關
    S0().applyFeatureSwitches(false, false); await wait(40);
    r.bothOff = snap();
    // 一般使用者也看得到橫幅
    S0().isAdmin = false; S0().viewMode = 'user'; await wait(30);
    r.userBanner = banner();
    S0().isAdmin = true; S0().viewMode = 'admin';
    // 全部恢復
    S0().applyFeatureSwitches(true, true); await wait(40);
    r.back = snap();

    // ── 設定 modal（載入假設定：轉移出借功能關閉、同組三開關皆開） ──
    S0().showModelSettingModal = true; await wait(150);
    const general = Array.from(document.querySelectorAll('h4')).find(h => h.textContent.includes('一般設定'));
    const labels = Array.from(general.parentElement.querySelectorAll('span.text-sm')).map(s => s.textContent.trim());
    r.order = labels;
    r.s0 = { tl: sw('轉移功能'), sc: sw('報廢功能'), gtl: sw('同組代理轉移、出借'), gsc: sw('同組代理報廢') };
    // 轉移功能關閉時同組代理轉移、出借仍可切換（出借照常）
    switchRow('同組代理轉移、出借').el.click(); await wait(30);
    r.s0b = sw('同組代理轉移、出借');
    switchRow('同組代理轉移、出借').el.click(); await wait(30);
    // 開啟轉移出借功能 → 子開關恢復可切換、原值保留
    switchRow('轉移功能').el.click(); await wait(30);
    r.s1 = sw('同組代理轉移、出借');
    // 關閉報廢功能 → 同組報廢灰掉
    switchRow('報廢功能').el.click(); await wait(30);
    r.s2 = sw('同組代理報廢');
    // 儲存 → 送出兩鍵、即時套用 store
    const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim().startsWith('儲存'));
    r.hasSave = !!saveBtn;
    saveBtn.click(); await wait(150);
    r.saved = window.__saved && { tl: window.__saved.transferFeatureEnabled, sc: window.__saved.scrapFeatureEnabled,
      gtl: window.__saved.groupProxyTransferLendEnabled, gsc: window.__saved.groupProxyScrapEnabled };
    r.afterSave = { flags: S0().featureFlags, banner: banner(), modalOpen: S0().showModelSettingModal };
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

const TL = '轉移功能目前已由管理員暫停';
const SC = '報廢功能目前已由管理員暫停';
const LOCK = '此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態';
let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg + '\n' + JSON.stringify(r, null, 1)); n++; };
assert.strictEqual(r.exception, undefined, '執行中拋出例外：' + r.exception);
const free = b => b && !b.disabled && !b.off && !b.lock;
ok(!r.on.banner.shown && r.on.n1.desk.every(free) && r.on.n1.card.every(free), 'W1 預設開啟：無橫幅、按鈕可用');
ok(r.tlOff.banner.shown && r.tlOff.banner.text === '目前暫停受理轉移申請' && r.tlOff.banner.bg === 'rgb(255, 251, 235)',
  'W2 轉移關閉：即時顯示橫幅（具名 CSS 琥珀淡底）');
ok([r.tlOff.n1.desk, r.tlOff.n1.card].every(l => l[0].disabled && l[0].off && l[0].title === TL && free(l[1]) && l[1].title === '出借' && free(l[2])),
  'W3 桌面／卡片：轉移停用＋.feature-off-disabled＋說明，出借、報廢不受影響');
ok(r.tlOff.n1.checkbox, 'W3b 勾選框不變');
ok(r.tlClick === null && r.lendClick === 'lending' && r.scClick === 'scrap', 'W4 管理員點停用的轉移鈕無動作、出借與報廢鈕照常開啟');
ok(r.tlOff.l1.desk[0].title === TL && r.tlOff.l1.desk[2].title === LOCK && r.tlOff.l1.desk[2].lock,
  'W5 同列被鎖時：功能關閉說明優先，報廢仍顯示列印鎖定說明');
ok(r.bothOff.banner.text === '目前暫停受理轉移及報廢申請' && r.bothOff.n1.desk[2].disabled && r.bothOff.n1.desk[2].title === SC &&
  free(r.bothOff.n1.desk[1]) && free(r.bothOff.n1.card[1]), 'W6 兩者都關：橫幅合併、報廢也停用、出借仍可用');
ok(r.userBanner.shown && r.userBanner.text === '目前暫停受理轉移及報廢申請', 'W7 一般使用者也看得到橫幅');
ok(!r.back.banner.shown && r.back.n1.desk.every(free), 'W8 重新開啟：橫幅消失、按鈕恢復');
const idx = l => r.order.indexOf(l);
ok(idx('轉移功能') === 0 && idx('報廢功能') === 1 && idx('同組資產可見（純檢視）') < idx('同組代理轉移、出借') &&
  idx('同組代理轉移、出借') < idx('同組代理報廢'), 'S1 設定頁：兩個功能開關在一般設定最上方，同組階層維持');
ok(r.s0.tl.checked === 'false' && r.s0.sc.checked === 'true', 'S2 載入設定值（轉移功能關）');
ok(!r.s0.gtl.disabled && r.s0.gtl.checked === 'true' && r.s0.gtl.title === '' && r.s0.gtl.hint === '轉移功能暫停中，目前僅同組代理出借可用' &&
  !r.s0.gsc.disabled && r.s0.gsc.hint === '', 'S3 轉移功能關閉：同組代理轉移、出借不灰掉，提示僅出借可用；同組報廢不受影響');
ok(r.s0b.checked === 'false' && r.s0b.hint === '', 'S3b 轉移功能關閉時子開關仍可切換（關閉後提示隱藏）');
ok(!r.s1.disabled && r.s1.checked === 'true' && r.s1.hint === '', 'S4 開啟轉移功能：提示消失、子開關值不變');
ok(r.s2.disabled && r.s2.checked === 'true' && r.s2.hint === '需先開啟：報廢功能', 'S5 關閉報廢功能：同組報廢灰掉並保留原值');
ok(r.hasSave && r.saved && r.saved.tl === true && r.saved.sc === false && r.saved.gtl === true && r.saved.gsc === true,
  'S6 儲存送出兩個功能開關、子開關存值保留');
ok(r.afterSave.flags.transfer === true && r.afterSave.flags.scrap === false && r.afterSave.banner.text === '目前暫停受理報廢申請' && !r.afterSave.modalOpen,
  'S7 儲存後即時套用到 store 與橫幅、彈窗關閉');
assert.deepStrictEqual(r.issues, [], 'Alpine／主控台出現警告或錯誤：\n' + (r.issues || []).join('\n'));
n++;
console.log('✅ 轉移、報廢功能開關瀏覽器測試：' + n + ' 項通過（含無 Alpine 警告）');
