// 轉移單未列印時鎖定轉移／出借／報廢：瀏覽器回歸測試（spec 2026-11-27-transfer-print-lock）
// 以無頭 Chrome + 真實 Alpine 3.15.12 執行。頁面由 repo 實際程式碼組成：
// alpine_views.html 的 assetTable 元件與 markup／具名 CSS、alpine_store.html 的 <print-lock-logic> 區段與
// isPrintLocked／printLockReason／applyTransferPrintLockEnabled／handleOpen*Modal／handleSelectAll 等 store 成員、css_tailwind.html。
// 執行：node scripts/test_transfer_print_lock_browser.mjs（無 google-chrome 或無法下載 Alpine 時略過）
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORK = path.join(os.tmpdir(), 'transfer-print-lock-browser-test');
fs.mkdirSync(WORK, { recursive: true });

function which(cmd) {
  try { return execFileSync('which', [cmd], { encoding: 'utf8' }).trim(); } catch (e) { return ''; }
}
const chrome = which('google-chrome') || which('chromium') || which('chromium-browser');
if (!chrome) { console.log('⏭️  略過：找不到 google-chrome / chromium'); process.exit(0); }
const alpinePath = path.join(WORK, 'alpine-3.15.12.js');
for (const dir of ['search-select-browser-test', 'cancel-scrap-detail-browser-test']) {
  const shared = path.join(os.tmpdir(), dir, 'alpine-3.15.12.js');
  if (!fs.existsSync(alpinePath) && fs.existsSync(shared)) fs.copyFileSync(shared, alpinePath);
}
if (!fs.existsSync(alpinePath)) {
  try {
    execFileSync('curl', ['-sS', '-m', '30', '-o', alpinePath, 'https://cdn.jsdelivr.net/npm/alpinejs@3.15.12/dist/cdn.min.js']);
  } catch (e) { console.log('⏭️  略過：無法下載 Alpine 3.15.12'); process.exit(0); }
}

const storeHtml = fs.readFileSync(path.join(ROOT, 'alpine_store.html'), 'utf8');
const viewsHtml = fs.readFileSync(path.join(ROOT, 'alpine_views.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'css_tailwind.html'), 'utf8');

function extractMember(src, head) {
  const start = src.indexOf(head);
  assert.ok(start !== -1, '找不到 ' + head);
  const end = src.indexOf('\n            },', start);
  return src.slice(start, end + '\n            },'.length);
}
const lockBlock = storeHtml.match(/\/\/ <print-lock-logic>[\s\S]*?\/\/ <\/print-lock-logic>/);
assert.ok(lockBlock, '找不到 <print-lock-logic> 區段');
const featureBlock = storeHtml.match(/\/\/ <feature-switch-logic>[\s\S]*?\/\/ <\/feature-switch-logic>/);
assert.ok(featureBlock, '找不到 <feature-switch-logic> 區段');
const storeMembers = ['get canSeePrintTodo()', 'isPrintLocked: function', 'printLockReason: function',
  'get featureFlags()', 'featureOffReason: function', 'blockIfFeatureOff: function',
  'applyTransferPrintLockEnabled: function', 'handleOpenTransferModal: function', 'handleOpenLendingModal: function',
  'handleOpenScrapModal: function', 'handleSelectAll: function', 'handleAssetSelect: function']
  .map(h => extractMember(storeHtml, h)).join('\n');

const comp = viewsHtml.match(/    Alpine\.data\('assetTable'[\s\S]*?\n    \}\);\n/);
assert.ok(comp, '找不到 assetTable 元件');
const tplStart = viewsHtml.indexOf('<div x-data="assetTable">');
assert.ok(tplStart !== -1, '找不到 assetTable markup');
const tplEnd = viewsHtml.indexOf('\n        </div>\n\n        <!-- 狀態詳情', tplStart);
assert.ok(tplEnd !== -1, '找不到 assetTable markup 結尾');
const tableMarkup = viewsHtml.slice(tplStart, tplEnd + '\n        </div>'.length);
const styleBlock = viewsHtml.match(/<style>[\s\S]*?<\/style>/)[0];

const page = `<!doctype html><html><head><meta charset="utf-8">${css}${styleBlock}
<script>
window.__issues = [];
window.addEventListener('error', e => window.__issues.push('ERROR: ' + e.message));
console.error = function () { window.__issues.push('console.error: ' + Array.from(arguments).map(String).join(' ')); };
console.warn = function () { window.__issues.push('console.warn: ' + Array.from(arguments).map(String).join(' ')); };
window.requestAnimationFrame = function (cb) { return setTimeout(function () { cb(performance.now()); }, 16); };
window.__toasts = [];
${lockBlock[0]}
${featureBlock[0]}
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
    allAssets: [mk('L1', true), mk('N1', false)],
    get filteredAssets() { return this.allAssets; },
    filters: {}, assetsVersion: 0, currentUserEmail: 'a@x.com', transferOptions: {}, lendingOptions: {},
    isAdmin: true, viewMode: 'admin', get isAdminView() { return this.isAdmin && this.viewMode === 'admin'; },
    isAdvancedMode: false, printTodoUserVisible: false, transferPrintLockEnabled: true,
    transferLendFeatureEnabled: true, scrapFeatureEnabled: true,
    selectedAssetIds: [], statusDetailState: null, inventoryStatusByAsset: {},
    visibleColumns: ['assetName', 'aliasDisplay', 'modelBrand', 'leader', 'userName', 'location', 'group', 'systemCategory', 'category', 'status'],
    quickActionModalType: null, selectedAsset: null,
${storeMembers}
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
<div x-data>
${tableMarkup}
</div>
<pre id="out"></pre>
<script>
document.addEventListener('alpine:initialized', () => setTimeout(run, 50));
const wait = ms => new Promise(r => setTimeout(r, ms));
const S0 = () => Alpine.store('app');
const shown = el => !!el && getComputedStyle(el).display !== 'none';
// 桌面表格列（tbody tr）與行動版卡片，依財產編號找出
function desktopRow(id) { return Array.from(document.querySelectorAll('tbody tr')).find(tr => tr.textContent.includes(id)); }
function card(id) { return Array.from(document.querySelectorAll('.md\\\\:hidden > div.rounded-xl')).find(d => d.textContent.includes(id)); }
function btns(root) {
  const pick = t => Array.from(root.querySelectorAll('button')).find(b => (b.innerHTML.includes('fa-right-left') && t === '轉移') ||
    (b.innerHTML.includes('fa-hand-holding-hand') && t === '出借') || (b.innerHTML.includes('fa-trash-can') && t === '報廢'));
  return ['轉移', '出借', '報廢'].map(t => { const b = pick(t); return b ? { disabled: b.disabled, title: b.title, cls: b.classList.contains('print-lock-disabled') } : null; });
}
function badge(root) { const b = root && root.querySelector('.print-lock-badge'); return b ? { shown: shown(b), text: b.textContent.trim(), bg: getComputedStyle(b).backgroundColor } : null; }
function snap(id) {
  const tr = desktopRow(id), c = card(id);
  return { found: !!tr && !!c, desk: tr ? btns(tr) : null, card: c ? btns(c) : null,
    deskCheckbox: !!(tr && tr.querySelector('input.asset-checkbox')), cardCheckbox: !!(c && c.querySelector('input.asset-checkbox')),
    deskBadge: badge(tr), cardBadge: badge(c) };
}
async function run() {
  const r = {};
  try {
    await wait(50);
    // 行動版卡片的操作鈕在展開明細內：先展開兩張卡
    ['L1', 'N1'].forEach(id => card(id).querySelector('[role=button]').click());
    await wait(50);
    r.onLocked = snap('L1'); r.onFree = snap('N1');
    // 停用鈕點下不觸發；直接呼叫 handler（如鍵盤／程式觸發）仍被擋
    const lockedTransfer = Array.from(desktopRow('L1').querySelectorAll('button')).find(b => b.innerHTML.includes('fa-right-left'));
    lockedTransfer.click(); await wait(20);
    r.clickLocked = { modal: S0().quickActionModalType, toasts: window.__toasts.length };
    S0().handleOpenScrapModal(S0().allAssets[0]); await wait(20);
    r.handlerLocked = { modal: S0().quickActionModalType, toast: window.__toasts[window.__toasts.length - 1] };
    // 全選：不含被鎖者
    const selAll = document.querySelector('thead input[type=checkbox]') || document.querySelector('label input[type=checkbox]');
    selAll.click(); await wait(30);
    r.selectAll = S0().selectedAssetIds.slice();
    selAll.click(); await wait(30);
    r.deselectAll = S0().selectedAssetIds.slice();
    // 一般使用者且待列印卡片不可見 → 聯絡承辦窗口措辭
    // 管理員切使用者視角 → 仍為請先列印（與後端 isAdmin 一致）
    S0().viewMode = 'user'; await wait(30);
    r.adminUserViewTitle = snap('L1').desk[0].title;
    S0().isAdmin = false; await wait(30);
    r.userTitle = snap('L1').desk[0].title;
    S0().isAdmin = true; S0().viewMode = 'admin'; await wait(30);
    // 開關關閉：標籤隱藏、按鈕可按、可勾選
    S0().applyTransferPrintLockEnabled(false); await wait(30);
    r.off = snap('L1');
    const offTransfer = Array.from(desktopRow('L1').querySelectorAll('button')).find(b => b.innerHTML.includes('fa-right-left'));
    offTransfer.click(); await wait(20);
    r.offClick = S0().quickActionModalType;
    // 再開啟：立即恢復鎖定（不需重載）
    S0().quickActionModalType = null;
    S0().applyTransferPrintLockEnabled(true); await wait(30);
    r.reOn = snap('L1');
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
    '--window-size=1400,900', '--virtual-time-budget=12000', '--dump-dom', 'file://' + pagePath],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
} catch (e) { dom = e.stdout || ''; }
const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
assert.ok(m && m[1], '瀏覽器未產出結果（可能卡死）');
const r = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));

const SELF = '此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態';
const CONTACT = '此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作';
let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg + '\n' + JSON.stringify(r, null, 1)); n++; };
assert.strictEqual(r.exception, undefined, '執行中拋出例外：' + r.exception);
ok(r.onLocked.found && r.onFree.found, '桌面列與行動版卡片皆渲染');
const allLocked = list => list.every(b => b && b.disabled && b.cls && b.title === SELF);
ok(allLocked(r.onLocked.desk) && allLocked(r.onLocked.card), 'W1 開關開：被鎖列桌面／卡片的轉移、出借、報廢鈕停用、套 .print-lock-disabled、title 為說明');
ok(r.clickLocked.modal === null && r.handlerLocked.modal === null && r.handlerLocked.toast && r.handlerLocked.toast[0] === SELF && r.handlerLocked.toast[1] === 'warning',
  'W1b 管理員也不例外：點停用鈕無動作、直接呼叫 handler 以 toast 擋下');
ok(r.userTitle === CONTACT, 'W1c 一般使用者措辭為聯絡承辦窗口');
ok(r.adminUserViewTitle === SELF, 'W1d 管理員在使用者視角仍為請先列印');
ok(!r.onLocked.deskCheckbox && !r.onLocked.cardCheckbox, 'W2 被鎖列無勾選框');
ok(JSON.stringify(r.selectAll) === '["N1"]' && JSON.stringify(r.deselectAll) === '[]', 'W2b 全選不含被鎖列、取消全選清空');
ok(r.onLocked.deskBadge && r.onLocked.deskBadge.shown && r.onLocked.deskBadge.text === '待列印' && r.onLocked.cardBadge && r.onLocked.cardBadge.shown,
  'W3 狀態旁顯示「待列印」標籤');
ok(r.onLocked.deskBadge.bg === 'rgb(255, 251, 235)', 'W3b 標籤套用具名 CSS（琥珀淡底）');
ok(!r.off.deskBadge.shown && !r.off.cardBadge.shown && r.off.desk.every(b => !b.disabled && !b.cls) && r.off.desk.map(b => b.title).join() === '轉移,出借,報廢' &&
  r.off.deskCheckbox && r.offClick === 'transfer', 'W3c 開關關：標籤隱藏、按鈕可按（原 title）、可勾選');
ok(r.reOn.deskBadge.shown && allLocked(r.reOn.desk) && !r.reOn.deskCheckbox, 'W3d 再開啟立即鎖定（不需重載）');
ok(r.onFree.desk.every(b => b && !b.disabled && !b.cls) && r.onFree.deskCheckbox && r.onFree.cardCheckbox &&
  !r.onFree.deskBadge.shown && !r.onFree.cardBadge.shown, 'W4 printPending=false 的列不受影響');
assert.deepStrictEqual(r.issues, [], 'Alpine／主控台出現警告或錯誤：\n' + (r.issues || []).join('\n'));
n++; // W5
console.log('✅ 轉移單未列印鎖定瀏覽器回歸測試：' + n + ' 項通過（W5 無 Alpine 警告）');
