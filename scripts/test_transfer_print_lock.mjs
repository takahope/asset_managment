// 轉移單未列印時鎖定轉移／出借／報廢 Node 測試（spec 2026-11-27-transfer-print-lock）
// 擷取實際程式碼：transfer_print_lock.js（GAS 服務以 stub 取代）。
// 執行：node scripts/test_transfer_print_lock.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let passed = 0;
const check = (name, actual, expected) => {
  assert.deepStrictEqual(JSON.parse(JSON.stringify(actual)), expected, name); // vm 跨 realm 物件先轉成本 realm
  passed++;
};
const ok = (name, cond) => { assert.ok(cond, name); passed++; };

// ---------- 1. 純函式（Task 1）----------
const pure = { Logger: { log: () => {} } };
vm.createContext(pure);
vm.runInContext(read('transfer_print_lock.js'), pure);

check('L1 Q 有值 R 空 → 鎖', pure.isAssetPrintPending_({ transferTime: new Date(), isUploaded: '' }), true);
check('L2 Q 空 → 不鎖（退回後 R=V 或從未轉移）',
  [pure.isAssetPrintPending_({ transferTime: '', isUploaded: 'V' }), pure.isAssetPrintPending_({ transferTime: '', isUploaded: '' })], [false, false]);
check('L3 Q 只有空白 → 不鎖', pure.isAssetPrintPending_({ transferTime: '  ', isUploaded: '' }), false);
check('L4 R 前後空白的 V 算已上傳；小寫 v 不算',
  [pure.isAssetPrintPending_({ transferTime: 'x', isUploaded: ' V ' }), pure.isAssetPrintPending_({ transferTime: 'x', isUploaded: 'v' })], [false, true]);
check('L5 附註', [pure.formatPrintLockSkipNote_([]), pure.formatPrintLockSkipNote_(['P1', 'P2'])],
  ['', '（尚未列印轉移申請單，已略過 2 筆：P1、P2）']);
ok('L6 附註超過 20 筆', pure.formatPrintLockSkipNote_(Array.from({ length: 25 }, (_, i) => 'A' + i)).endsWith('A19 等）'));
check('L7 訊息', [pure.printLockMessage_(false), pure.printLockMessage_(true)], [
  '此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作',
  '此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態'
]);

// 開關：stub PropertiesService 回 'true' / null / 拋錯
const withProps = getProperty => {
  pure.PropertiesService = { getScriptProperties: () => ({ getProperty }) };
  return pure.isTransferPrintLockEnabled_();
};
const on = withProps(k => (k === 'TRANSFER_PRINT_LOCK_ENABLED' ? 'true' : null));
const off = withProps(() => null);
const err = withProps(() => { throw new Error('boom'); });
check('L8 開關', [on, off, err], [true, false, false]);

// 不一致比對
const cols = { assetId: 1, status: 2, reviewTime: 3 };
const t = new Date('2026-11-01T10:00:00+08:00');
const asset = (assetId, transferTime, isUploaded) =>
  ({ assetId, assetName: '名稱' + assetId, assetCategory: '財產', transferTime, isUploaded, assetStatus: '在庫' });
const assets = [
  asset('A1', t, ''),       // 鎖且有紀錄（一致）
  asset('A2', t, ''),       // 鎖但無已完成紀錄
  asset('A3', '', ''),      // Q 空但有已完成紀錄且 R 空
  asset('A4', '', 'V'),     // 已完成但 R=V（一致）
  asset('A5', '', ''),      // 紀錄狀態已取消（不算 listed）
  asset(' A6 ', t, '')      // 編號帶空白仍對上
];
const logRows = [
  ['A1', '已完成', t],
  ['A2', '待接收', ''],
  ['A3', '已完成', '2026/11/02 09:00:00'],
  ['A4', '已完成', t],
  ['A5', '已取消', t],
  ['A6', '已完成', t]
];
const mismatch = pure.buildPrintLockMismatch_(assets, logRows, cols);
check('L9 被鎖但不在清單', mismatch.lockedNotListed.map(a => a.assetId), ['A2']);
check('L10 在清單但不會鎖', mismatch.listedNotLocked.map(a => a.assetId), ['A3']);
ok('L11 輸出可序列化（transferTime 為字串）',
  mismatch.lockedNotListed.every(a => typeof a.transferTime === 'string') &&
  mismatch.listedNotLocked.every(a => typeof a.transferTime === 'string') &&
  mismatch.lockedNotListed[0].transferTime === t.toISOString());
// 待列印清單只有「財產」「非消耗品」分頁：類別空白或其他值、有已完成紀錄且被鎖 → 列為被鎖但不在清單
const odd = pure.buildPrintLockMismatch_(
  [Object.assign(asset('B1', t, ''), { assetCategory: '' }), Object.assign(asset('B2', t, ''), { assetCategory: ' 非消耗品 ' })],
  [['B1', '已完成', t], ['B2', '已完成', t]], cols);
check('L12 類別不是財產／非消耗品 → 被鎖但不在清單；類別前後空白仍算', [odd.lockedNotListed.map(a => a.assetId), odd.listedNotLocked.length], [['B1'], 0]);

// ---------- 前端（Task 5）----------
const store = read('alpine_store.html');
const lockBlock = store.match(/\/\/ <print-lock-logic>[\s\S]*?\/\/ <\/print-lock-logic>/);
assert.ok(lockBlock, '找不到 <print-lock-logic> 區段');
const cartBlock = store.match(/\/\/ <cart-submit-result>[\s\S]*?\/\/ <\/cart-submit-result>/);
assert.ok(cartBlock, '找不到 <cart-submit-result> 區段');
const fe = {};
vm.createContext(fe);
const featureBlock = store.match(/\/\/ <feature-switch-logic>[\s\S]*?\/\/ <\/feature-switch-logic>/);
assert.ok(featureBlock, '找不到 <feature-switch-logic> 區段');
vm.runInContext(lockBlock[0] + '\n' + cartBlock[0] + '\n' + featureBlock[0], fe);
const MSG_CONTACT = '此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作';
const MSG_SELF = '此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態';

check('F1 isPrintLockedAsset：開關 ∧ printPending === true',
  [fe.isPrintLockedAsset(false, { printPending: true }), fe.isPrintLockedAsset(true, { printPending: true }),
    fe.isPrintLockedAsset(true, {}), fe.isPrintLockedAsset(true, { printPending: 'true' }), fe.isPrintLockedAsset(true, null)],
  [false, true, false, false, false]);
check('F2 printLockReason 措辭逐字；未鎖回空字串',
  [fe.printLockReason(true, { printPending: true }, false), fe.printLockReason(true, { printPending: true }, true),
    fe.printLockReason(false, { printPending: true }, true), fe.printLockReason(true, { printPending: false }, false)],
  [MSG_CONTACT, MSG_SELF, '', '']);
{
  const r = fe.classifyTransferSubmitResult({ ok: true, createdIds: ['P2'], skippedNoChangeIds: [], skippedPrintLockedIds: ['P1'] }, ['P1', 'P2']);
  check('F3 分類器：被鎖者算失敗並列入 printLockedIds',
    [r.successIds, r.failedIds, r.printLockedIds, r.skippedIds], [['P2'], ['P1'], ['P1'], []]);
  const r2 = fe.classifyTransferSubmitResult({ ok: false, message: '申請出借失敗：x', createdIds: [], skippedNoChangeIds: [], skippedPrintLockedIds: ['P1', 'P2'] }, ['P1', 'P2']);
  check('F3b 整批被鎖：全部失敗且皆為 printLockedIds', [r2.failedIds, r2.printLockedIds, !!r2.failureMessage], [['P1', 'P2'], ['P1', 'P2'], true]);
  check('F3c 字串回傳仍帶空 printLockedIds', fe.classifyTransferSubmitResult('成功', ['A']).printLockedIds, []);
}

// 擷取 store 成員（以「\n            },」為結尾）
function extractMember(src, head) {
  const start = src.indexOf(head);
  assert.ok(start !== -1, '找不到 ' + head);
  const end = src.indexOf('\n            },', start);
  return src.slice(start, end + '\n            },'.length);
}
const runGroupsSrc = (() => {
  const start = store.indexOf('var runGroups = function');
  assert.ok(start !== -1, '找不到 runGroups');
  return store.slice(start, store.indexOf('var inventoryItems =', start));
})();
ok('F4 runGroups：三類皆帶 returnDetail 並經分類器',
  runGroupsSrc.includes('formData.returnDetail = true;') && !runGroupsSrc.includes('if (isTransfer)') &&
  runGroupsSrc.includes('AppShared.classifyTransferSubmitResult(result, group.assetIds)') &&
  !runGroupsSrc.includes("{ successIds: group.assetIds, skippedIds: [], failedIds: [], failureMessage: '' }") &&
  runGroupsSrc.includes('printLockedIds') &&
  store.includes("runGroups(items.filter(function (i) { return i.actionType === 'LEND'; }), 'processBatchLending')") &&
  store.includes("runGroups(items.filter(function (i) { return i.actionType === 'SCRAP'; }), 'processBatchScrapping')"));
ok('F4b 結束 toast 附被鎖筆數', store.includes("' 筆尚未列印轉移申請單，已留在清單'"));

const memberHeads = ['handleOpenTransferModal: function', 'handleOpenLendingModal: function', 'handleOpenScrapModal: function',
  'commitActionSelection: function', 'openQueueActionModal: function', 'getSelectedAssetsForAction: function'];
ok('F5 各入口原始碼皆呼叫 isPrintLocked', memberHeads.every(h => extractMember(store, h).includes('isPrintLocked(')));

// 以實際 store 成員組成物件執行（管理員也不例外）
const storeSrc = [
  'transferPrintLockEnabled: false,', 'printTodoUserVisible: false,',
  'transferFeatureEnabled: true,', 'scrapFeatureEnabled: true,',
  extractMember(store, 'get featureFlags()'), extractMember(store, 'featureOffReason: function'),
  extractMember(store, 'blockIfFeatureOff: function'),
  extractMember(store, 'get canSeePrintTodo()'),
  extractMember(store, 'isPrintLocked: function'), extractMember(store, 'printLockReason: function'),
  extractMember(store, 'applyTransferPrintLockEnabled: function'),
  ...memberHeads.map(h => extractMember(store, h))
].join('\n');
function makeStore(over) {
  const ctx = {
    AppShared: { isPrintLockedAsset: fe.isPrintLockedAsset, printLockReason: fe.printLockReason, featureOffReason: fe.featureOffReason },
    ACTION_MODAL_BY_TYPE: { TRANSFER: 'transfer', LEND: 'lending', SCRAP: 'scrap' },
    window: { AssetCartStore: { added: [], addOrUpdateItem(i) { this.added.push(i.assetId); return true; } } },
    alert: () => {}
  };
  vm.createContext(ctx);
  const st = vm.runInContext('({' + storeSrc + '})', ctx);
  Object.assign(st, {
    isAdmin: true, isAdminView: true, isAdvancedMode: false, transferOptions: {}, lendingOptions: {},
    toasts: [], toastOrAlert(m, l) { this.toasts.push([m, l]); },
    resolveAssetIsTask: () => false, hasInventoryTaskForActionPanel: () => true,
    closeActionPanel() { this.panelClosed = true; }, actionPanelState: { assetId: '', asset: null },
    assetMap: {}, resolveAssetDetail(id) { return this.assetMap[id] || null; }
  }, over || {});
  return { st, ctx };
}
{
  const { st } = makeStore();
  const locked = { assetId: 'P1', assetName: 'PC', printPending: true, canTransfer: true, canLend: true, canScrap: true, canOperate: true };
  check('F6 開關關閉時不鎖', st.isPrintLocked(locked), false);
  st.applyTransferPrintLockEnabled(true);
  check('F6 applyTransferPrintLockEnabled(true) 後立即鎖（不需重載）', [st.transferPrintLockEnabled, st.isPrintLocked(locked), st.isPrintLocked({ printPending: false })], [true, true, false]);
  check('F6b 管理員視角措辭', st.printLockReason(locked), MSG_SELF);
  st.isAdminView = false;
  check('F6e 管理員切使用者視角仍為請先列印（與後端 isAdmin 一致）', st.printLockReason(locked), MSG_SELF);
  st.isAdmin = false;
  check('F6c 一般使用者且待列印卡片不可見措辭', st.printLockReason(locked), MSG_CONTACT);
  st.printTodoUserVisible = true;
  check('F6d 待列印卡片開放給一般使用者措辭', st.printLockReason(locked), MSG_SELF);
  st.printTodoUserVisible = false; st.isAdmin = true; st.isAdminView = true;

  st.handleOpenTransferModal(locked); st.handleOpenLendingModal(locked); st.handleOpenScrapModal(locked);
  check('F5b 三個 handleOpen*Modal 被鎖時 toast 擋下、不開彈窗', [st.quickActionModalType || null, st.toasts.map(t => t[1])], [null, ['warning', 'warning', 'warning']]);
  ok('F5c toast 為說明措辭', st.toasts.every(t => t[0] === MSG_SELF));
  st.handleOpenTransferModal({ assetId: 'P2', printPending: false });
  check('F5d 未鎖照常開啟', st.quickActionModalType, 'transfer');

  const { st: s2, ctx: c2 } = makeStore();
  s2.applyTransferPrintLockEnabled(true);
  s2.actionPanelState = { assetId: 'P1', asset: locked };
  ['TRANSFER', 'LEND', 'SCRAP'].forEach(a => s2.commitActionSelection(a));
  s2.commitActionSelection('INVENTORY', '正常');
  check('F5e commitActionSelection：管理員也擋轉移／出借／報廢，盤點照常', [s2.toasts.length, c2.window.AssetCartStore.added], [3, ['P1']]);
  s2.toasts = []; s2.quickActionModalType = undefined;
  ['TRANSFER', 'LEND', 'SCRAP'].forEach(a => s2.openQueueActionModal(a));
  check('F5f openQueueActionModal：管理員也擋', [s2.toasts.length, s2.quickActionModalType || null], [3, null]);

  const { st: s3 } = makeStore();
  s3.applyTransferPrintLockEnabled(true);
  s3.assetMap = { P1: locked, P2: { assetId: 'P2', printPending: false, canOperate: true }, P3: { assetId: 'P3', printPending: true, canOperate: false } };
  check('F5g 批次排除被鎖者', s3.getSelectedAssetsForAction('TRANSFER', ['P1', 'P2', 'P3']), ['P2']);
  ok('F5h 批次提示被鎖筆數', s3.toasts.length === 1 && s3.toasts[0][0].includes('已自動排除 2 筆') && s3.toasts[0][0].includes('（其中 1 筆尚未列印轉移申請單）'));
  check('F5i 盤點不排除', s3.getSelectedAssetsForAction('INVENTORY', ['P1', 'P2']), ['P1', 'P2']);
}
{
  const refresh = extractMember(store, 'refreshCardData: function');
  ok('F7 refreshCardData 以 getUserStateData 結果整批替換資產（printPending 隨之更新）',
    refresh.includes("run('getUserStateData', forceUserScope)") &&
    refresh.includes('self.allAssets = self.decorateAssetListForUserState(assetsResponse.value.assets);') &&
    extractMember(store, 'decorateAssetForUserState: function').includes('return Object.assign({}, asset, {'));
  ok('F7b 核心／bundle 載入讀入開關', store.includes('self.transferPrintLockEnabled = !!core.transferPrintLockEnabled;') &&
    store.includes('if (secondary.transferPrintLockEnabled !== undefined) self.transferPrintLockEnabled = !!secondary.transferPrintLockEnabled;'));
}
{
  const views = read('alpine_views.html');
  ok('F8 列表：不可勾選、按鈕停用、標籤', views.includes('!store.isPrintLocked(a)') &&
    views.includes("isSelectable = asset.status === '在庫' && !(printLocked && !store.isAdvancedMode)") &&
    (views.match(/:disabled="row\.printLocked( \|\| !!row\.(transfer|scrap)OffReason)?"/g) || []).length === 6 &&
    (views.match(/class="print-lock-badge"/g) || []).length === 2 &&
    /\.print-lock-badge\s*\{/.test(views) && /\.print-lock-disabled\s*\{/.test(views));
  const inv = read('alpine_inventory_script.html');
  ok('F9 動作面板 getter 含鎖定（管理員不例外）', (inv.match(/isPrintLocked\(this\.asset\)/g) || []).length >= 3 && inv.includes('get printLockReason()'));
  const invModals = read('alpine_inventory_modals.html');
  // 2026-12-09 起 title 改用 *BlockReason（功能開關關閉說明 || 鎖定說明）
  ok('F10 動作面板 title 優先顯示鎖定說明', [views, invModals].every(src => (src.match(/:title="(transfer|lend|scrap)BlockReason \|\| /g) || []).length === 3) &&
    ['transfer', 'scrap'].every(k => new RegExp('get ' + k + 'BlockReason\\(\\) \\{ return this\\.\\$store\\.app\\.featureOffReason\\([^)]*\\) \\|\\| this\\.printLockReason; \\}').test(inv)) &&
    inv.includes('get lendBlockReason() { return this.printLockReason; }')); // 出借不受功能開關影響（2026-12-10）
}

console.log(`✅ 轉移單未列印鎖定：${passed} 項通過`);
