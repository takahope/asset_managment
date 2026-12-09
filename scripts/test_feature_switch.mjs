// 轉移／出借、報廢全域功能開關 Node 測試（spec 2026-12-09-transfer-scrap-feature-switch）
// 載入 feature_switch.js、擷取 code.js 實際送出入口與 alpine_*.html 實際 store／設定元件程式碼執行。
// 執行：node scripts/test_feature_switch.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let passed = 0;
const check = (name, actual, expected) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(actual)), expected, name); passed++; };
const ok = (name, cond) => { assert.ok(cond, name); passed++; };

const codeJs = read('code.js');
const fnSrc = name => {
  const start = codeJs.indexOf(`function ${name}(`);
  assert.ok(start >= 0, '找不到 ' + name);
  return codeJs.slice(start, codeJs.indexOf('\nfunction ', start + 10));
};
const TL_OFF = '轉移、出借功能目前已暫停，請聯絡管理員';
const SC_OFF = '報廢功能目前已暫停，請聯絡管理員';

// ── B1：helper ──
function helperCtx(props, throwOnRead) {
  const ctx = {
    Logger: { log: () => {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => { if (throwOnRead) throw new Error('boom'); return k in props ? props[k] : null; } }) }
  };
  vm.createContext(ctx);
  vm.runInContext(read('feature_switch.js'), ctx);
  return ctx;
}
{
  const states = [{}, { TRANSFER_LEND_FEATURE_ENABLED: 'false' }, { TRANSFER_LEND_FEATURE_ENABLED: 'true', SCRAP_FEATURE_ENABLED: 'false' }, { SCRAP_FEATURE_ENABLED: '' }];
  check('B1 未設定為開、只認 \'false\' 為關、兩鍵獨立',
    states.map(p => { const c = helperCtx(p); return [c.isTransferLendFeatureEnabled_(), c.isScrapFeatureEnabled_()]; }),
    [[true, true], [false, true], [true, false], [true, true]]);
  const c = helperCtx({}, true);
  check('B1 讀取失敗視為開啟', [c.isTransferLendFeatureEnabled_(), c.isScrapFeatureEnabled_()], [true, true]);
  const off = helperCtx({ TRANSFER_LEND_FEATURE_ENABLED: 'false', SCRAP_FEATURE_ENABLED: 'false' });
  const msgOf = fn => { try { fn(); return ''; } catch (e) { return e.message; } };
  check('B1 assertFeatureEnabled_ 關閉時 throw 固定訊息',
    [msgOf(() => off.assertFeatureEnabled_('transferLend')), msgOf(() => off.assertFeatureEnabled_('scrap')), msgOf(() => helperCtx({}).assertFeatureEnabled_('scrap'))],
    [TL_OFF, SC_OFF, '']);
}

// ── B2：三個送出入口（實際 code.js 函式；管理員也擋；未寫任何資料） ──
function runEntry(fnName, props, formData) {
  const touched = [];
  const spy = name => (...a) => { touched.push(name); throw new Error('不應執行到 ' + name); };
  const ctx = {
    console, Logger: { log: () => {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => (k in props ? props[k] : null) }) },
    checkAdminPermissions: () => true, // 管理員
    Session: { getActiveUser: () => ({ getEmail: () => { touched.push('Session'); return 'admin@x.com'; } }) },
    SpreadsheetApp: { openById: spy('SpreadsheetApp') },
    getAllAssets: spy('getAllAssets'),
    isGroupProxyTransferEnabled: () => { touched.push('isGroupProxyTransferEnabled'); throw new Error('過閘'); }
  };
  vm.createContext(ctx);
  vm.runInContext(read('feature_switch.js'), ctx);
  vm.runInContext(fnSrc(fnName), ctx);
  ctx.__fd = formData;
  return { result: vm.runInContext(`${fnName}(__fd)`, ctx), touched };
}
const TRANSFER_FD = { assetIds: ['P1'], newLocation: 'R2' };
const LEND_FD = { assetIds: ['P1'], borrowerName: '王', returnDate: '2026-12-31', lendingLocation: 'R2' };
const SCRAP_FD = { assetIds: ['P1'], reason: 'A' };
{
  const offTL = { TRANSFER_LEND_FEATURE_ENABLED: 'false' };
  const offSC = { SCRAP_FEATURE_ENABLED: 'false' };
  const t = runEntry('processBatchTransferApplication', offTL, TRANSFER_FD);
  check('B2 轉移關閉：管理員也回「申請失敗：…」字串、未讀任何資料', [t.result, t.touched], ['申請失敗：' + TL_OFF, []]);
  const td = runEntry('processBatchTransferApplication', offTL, Object.assign({ returnDetail: true }, TRANSFER_FD));
  check('B2 轉移關閉 returnDetail：ok:false、無 createdIds', td.result,
    { ok: false, message: '申請失敗：' + TL_OFF, createdIds: [], skippedNoChangeIds: [], skippedPrintLockedIds: [] });
  const l = runEntry('processBatchLending', offTL, LEND_FD);
  check('B2 出借跟著「轉移、出借功能」關閉', [l.result, l.touched], ['申請出借失敗：' + TL_OFF, []]);
  const ld = runEntry('processBatchLending', offTL, Object.assign({ returnDetail: true }, LEND_FD));
  check('B2 出借關閉 returnDetail', [ld.result.ok, ld.result.createdIds, ld.result.message], [false, [], '申請出借失敗：' + TL_OFF]);
  const s = runEntry('processBatchScrapping', offSC, SCRAP_FD);
  check('B2 報廢關閉', [s.result, s.touched], ['申請報廢失敗：' + SC_OFF, []]);
  const sd = runEntry('processBatchScrapping', offSC, Object.assign({ returnDetail: true }, SCRAP_FD));
  check('B2 報廢關閉 returnDetail', [sd.result.ok, sd.result.createdIds], [false, []]);
  // 另一個開關關閉不影響：通過閘門後才碰到 stub（訊息不是暫停訊息）
  const t2 = runEntry('processBatchTransferApplication', offSC, TRANSFER_FD);
  const l2 = runEntry('processBatchLending', offSC, LEND_FD);
  const s2 = runEntry('processBatchScrapping', offTL, SCRAP_FD);
  ok('B2 報廢關閉不擋轉移／出借、轉移關閉不擋報廢（皆通過閘門）',
    [t2, l2, s2].every(r => !String(r.result).includes('已暫停') && r.touched.length > 0));
  const def = runEntry('processBatchScrapping', {}, SCRAP_FD);
  ok('B2 未設定（預設開）通過閘門', !String(def.result).includes('已暫停') && def.touched.length > 0);
}

// ── B3：只擋三個送出入口；同組協作設定未併入功能開關（在途流程照常） ──
{
  const callers = [...codeJs.matchAll(/assertFeatureEnabled_\('(\w+)'\)/g)].map(m => {
    const before = codeJs.slice(0, m.index);
    return [before.slice(before.lastIndexOf('\nfunction ') + 10).match(/^\w+/)[0], m[1]];
  });
  check('B3 code.js 只在三個送出入口呼叫 assertFeatureEnabled_', callers,
    [['processBatchTransferApplication', 'transferLend'], ['processBatchLending', 'transferLend'], ['processBatchScrapping', 'scrap']]);
  ok('B3 閘門在 try 第一行（參數檢查前）', ['processBatchTransferApplication', 'processBatchLending', 'processBatchScrapping']
    .every(n => /try \{\n    assertFeatureEnabled_\(/.test(fnSrc(n))));
  ok('B3 getGroupCollaborationSettings_ 未引用功能開關（接收、歸還、退回、取消的同組代理不受影響）',
    !/FEATURE|FeatureEnabled/.test(fnSrc('getGroupCollaborationSettings_')));
  ok('B3 不擋的函式皆未引用功能開關', ['processBatchApproval', 'processBatchRejection', 'processBatchTransferRollback', 'processBatchCancelScrap',
    'processUploadConfirmation', 'processBatchReturn', 'processScrapConfirmation', 'restoreFromScrap', 'cancelTransferOrScrap', 'commitScrapBatch']
    .every(n => !/FeatureEnabled|assertFeatureEnabled_/.test(fnSrc(n))));
}

// ── B4：設定讀寫與前端旗標 ──
{
  const userCore = fnSrc('getUserStateCore');
  ok('B4 getUserStateCore 帶兩旗標', userCore.includes('transferLendFeatureEnabled: isTransferLendFeatureEnabled_()') && userCore.includes('scrapFeatureEnabled: isScrapFeatureEnabled_()'));
  ok('B4 bundle 帶兩旗標', (codeJs.match(/transferLendFeatureEnabled: isTransferLendFeatureEnabled_\(\)/g) || []).length === 3 &&
    (codeJs.match(/scrapFeatureEnabled: isScrapFeatureEnabled_\(\)/g) || []).length === 3);
  ok('B4 getSystemSettings 回傳兩旗標', /transferLendFeatureEnabled: isTransferLendFeatureEnabled_\(\),\n    scrapFeatureEnabled: isScrapFeatureEnabled_\(\)/.test(fnSrc('getSystemSettings')));
  // 實際執行 saveSystemSettings：只寫有傳的鍵
  const written = {};
  const ctx = {
    Logger: { log: () => {} },
    checkAdminPermissions: () => true,
    PropertiesService: { getScriptProperties: () => ({ setProperty: (k, v) => { written[k] = v; }, getProperty: () => null, deleteProperty: () => {} }) },
    normalizeGroupNotifyContacts_: x => x, CacheService: { getScriptCache: () => ({ remove: () => {}, removeAll: () => {} }) }
  };
  vm.createContext(ctx);
  vm.runInContext(fnSrc('saveSystemSettings'), ctx);
  try { ctx.saveSystemSettings({ transferLendFeatureEnabled: false, scrapFeatureEnabled: true }); } catch (e) { /* 其他欄位的相依可忽略，只看功能開關 */ }
  check('B4 saveSystemSettings 寫入兩鍵', [written.TRANSFER_LEND_FEATURE_ENABLED, written.SCRAP_FEATURE_ENABLED], ['false', 'true']);
  const w2 = Object.keys(written).length;
  ok('B4 saveSystemSettings 非管理員拒絕', (() => {
    ctx.checkAdminPermissions = () => false;
    try { ctx.saveSystemSettings({ scrapFeatureEnabled: false }); return false; } catch (e) { return /權限不足/.test(e.message) && Object.keys(written).length === w2; }
  })());
}

// ── F1：前端純函式 ──
const store = read('alpine_store.html');
const featureBlock = store.match(/\/\/ <feature-switch-logic>[\s\S]*?\/\/ <\/feature-switch-logic>/);
assert.ok(featureBlock, '找不到 <feature-switch-logic> 區段');
const fe = {};
vm.createContext(fe);
vm.runInContext(featureBlock[0], fe);
{
  const ON = { transferLend: true, scrap: true }, TL = { transferLend: false, scrap: true }, SC = { transferLend: true, scrap: false };
  check('F1 featureOffReason 依動作類型', ['TRANSFER', 'LEND', 'LENDING', 'SCRAP', 'INVENTORY', 'transfer'].map(t => fe.featureOffReason(TL, t)),
    ['轉移、出借功能目前已由管理員暫停', '轉移、出借功能目前已由管理員暫停', '轉移、出借功能目前已由管理員暫停', '', '', '轉移、出借功能目前已由管理員暫停']);
  check('F1 報廢關閉只影響報廢', ['TRANSFER', 'LEND', 'SCRAP'].map(t => fe.featureOffReason(SC, t)), ['', '', '報廢功能目前已由管理員暫停']);
  check('F1 開啟與缺值不擋', [fe.featureOffReason(ON, 'SCRAP'), fe.featureOffReason(null, 'SCRAP'), fe.featureOffReason({}, 'TRANSFER')], ['', '', '']);
  check('F1 橫幅文字', [fe.featureBannerText(ON), fe.featureBannerText(TL), fe.featureBannerText(SC), fe.featureBannerText({ transferLend: false, scrap: false }), fe.featureBannerText(null)],
    ['', '目前暫停受理轉移、出借申請', '目前暫停受理報廢申請', '目前暫停受理轉移、出借及報廢申請', '']);
  ok('F1 掛到 AppShared', /featureOffReason: featureOffReason,\n\s*featureBannerText: featureBannerText/.test(store));
}

// ── F2：以實際 store 成員執行各入口（管理員也擋、盤點不擋、即時套用） ──
function extractMember(src, head) {
  const start = src.indexOf('            ' + head);
  assert.ok(start !== -1, '找不到 store 成員 ' + head);
  const end = src.indexOf('\n            },', start);
  return src.slice(start, end + '\n            },'.length);
}
const entryHeads = ['handleOpenTransferModal: function', 'handleOpenLendingModal: function', 'handleOpenScrapModal: function',
  'commitActionSelection: function', 'openQueueActionModal: function',
  'handleBatchTransfer: function', 'handleBatchLending: function', 'handleBatchScrap: function'];
const storeSrc = [
  'transferPrintLockEnabled: false,', 'printTodoUserVisible: false,', 'transferLendFeatureEnabled: true,', 'scrapFeatureEnabled: true,',
  ...['isPrintLocked: function', 'printLockReason: function', 'get featureFlags()', 'featureOffReason: function',
    'get featureBannerText()', 'blockIfFeatureOff: function', 'applyFeatureSwitches: function'].map(h => extractMember(store, h)),
  ...entryHeads.map(h => extractMember(store, h))
].join('\n');
const printLockBlock = store.match(/\/\/ <print-lock-logic>[\s\S]*?\/\/ <\/print-lock-logic>/)[0];
function makeStore() {
  const ctx = {
    ACTION_MODAL_BY_TYPE: { TRANSFER: 'transfer', LEND: 'lending', SCRAP: 'scrap', INVENTORY: 'inventory' },
    window: { AssetCartStore: { added: [], addOrUpdateItem(i) { this.added.push(i.actionType); return true; }, getItems: () => [] } },
    BatchList_getItems: () => ['P1'],
    alert: m => { ctx.alerts.push(m); }, alerts: []
  };
  vm.createContext(ctx);
  vm.runInContext(printLockBlock + '\n' + featureBlock[0] +
    '\nvar AppShared = { isPrintLockedAsset: isPrintLockedAsset, printLockReason: printLockReason, featureOffReason: featureOffReason, featureBannerText: featureBannerText };', ctx);
  const st = vm.runInContext('({' + storeSrc + '})', ctx);
  const asset = { assetId: 'P1', assetName: 'PC', status: '在庫', canTransfer: true, canLend: true, canScrap: true, canOperate: true };
  Object.assign(st, {
    isAdmin: true, isAdvancedMode: false, transferOptions: {}, lendingOptions: {},
    toasts: [], toastOrAlert(m, l) { this.toasts.push([m, l]); },
    resolveAssetIsTask: () => false, hasInventoryTaskForActionPanel: () => true, closeActionPanel() {},
    actionPanelState: { isOpen: true, assetId: 'P1', asset }, resolveAssetDetail: () => asset,
    getSelectedAssetsForAction: () => ['P1'], quickActionModalType: null, batchModalType: null
  });
  return { st, ctx, asset };
}
{
  const { st, ctx, asset } = makeStore();
  st.applyFeatureSwitches(false, true);
  check('F2 applyFeatureSwitches 即時套用旗標與橫幅', [st.featureFlags, st.featureBannerText], [{ transferLend: false, scrap: true }, '目前暫停受理轉移、出借申請']);
  st.handleOpenTransferModal(asset); st.handleOpenLendingModal(asset);
  st.commitActionSelection('TRANSFER'); st.commitActionSelection('LEND');
  st.openQueueActionModal('TRANSFER'); st.openQueueActionModal('LEND');
  st.handleBatchTransfer(); st.handleBatchLending(); st.handleBatchTransfer(['P1']);
  check('F2 轉移、出借關閉：管理員 8 個入口皆 toast 擋下、未開彈窗、未加入清單',
    [st.toasts.length, st.toasts.every(t => t[0] === '轉移、出借功能目前已由管理員暫停' && t[1] === 'warning'),
      st.quickActionModalType, st.batchModalType, ctx.window.AssetCartStore.added],
    [9, true, null, null, []]);
  st.handleOpenScrapModal(asset);
  check('F2 報廢仍可開啟', st.quickActionModalType, 'scrap');
  st.quickActionModalType = null;
  st.handleBatchScrap();
  check('F2 批次報廢仍可開啟', st.batchModalType, 'scrap');
  st.batchModalType = null; st.toasts = [];
  st.applyFeatureSwitches(true, false);
  st.handleOpenScrapModal(asset); st.handleBatchScrap(); st.commitActionSelection('SCRAP'); st.openQueueActionModal('SCRAP');
  check('F2 報廢關閉：4 個入口擋下', [st.toasts.length, st.quickActionModalType, st.batchModalType], [4, null, null]);
  st.toasts = [];
  st.handleOpenTransferModal(asset);
  check('F2 報廢關閉不影響轉移', [st.toasts.length, st.quickActionModalType], [0, 'transfer']);
  ok('F2 各入口原始碼皆呼叫 blockIfFeatureOff', entryHeads.every(h => extractMember(store, h).includes('this.blockIfFeatureOff(')));
}

// ── F3：開機與背景載入取得旗標 ──
ok('F3 core／secondary 載入旗標（缺值為開）',
  store.includes('self.transferLendFeatureEnabled = core.transferLendFeatureEnabled !== false;') &&
  store.includes('self.scrapFeatureEnabled = core.scrapFeatureEnabled !== false;') &&
  store.includes('if (secondary.transferLendFeatureEnabled !== undefined) self.transferLendFeatureEnabled = secondary.transferLendFeatureEnabled !== false;') &&
  store.includes('if (secondary.scrapFeatureEnabled !== undefined) self.scrapFeatureEnabled = secondary.scrapFeatureEnabled !== false;') &&
  /transferLendFeatureEnabled: true, \/\/[^\n]*\n\s*scrapFeatureEnabled: true,/.test(store));

// ── S1：設定元件（實際 alpine_model_setting.html 方法） ──
const setting = read('alpine_model_setting.html');
{
  const methods = ['handleGroupViewToggle: function', 'groupProxyMissingParents: function', 'groupProxyBlockedHint: function',
    'handleGroupTransferLendToggle: function', 'handleGroupScrapToggle: function'].map(h => extractMember(setting, h)).join('\n');
  const mk = over => Object.assign(vm.runInNewContext('({' + methods + '})'), {
    groupViewEnabled: true, transferLendFeatureEnabled: true, scrapFeatureEnabled: true,
    groupProxyEnabled: true, groupProxyTransferLendEnabled: true, groupProxyScrapEnabled: true
  }, over);
  const a = mk({ transferLendFeatureEnabled: false });
  check('S1 轉移功能關閉：同組轉移子開關缺上層、提示、點擊無效且保留存值',
    [a.groupProxyMissingParents('transferLend'), a.groupProxyBlockedHint('transferLend'), a.groupProxyMissingParents('scrap'),
      (a.handleGroupTransferLendToggle(), a.groupProxyTransferLendEnabled)],
    [['轉移、出借功能'], '需先開啟：轉移、出借功能', [], true]);
  a.transferLendFeatureEnabled = true;
  a.handleGroupTransferLendToggle();
  check('S1 重新開啟上層後恢復可切換', [a.groupProxyMissingParents('transferLend'), a.groupProxyTransferLendEnabled], [[], false]);
  const b = mk({ groupViewEnabled: false, scrapFeatureEnabled: false });
  check('S1 兩個上層都缺時都列出', b.groupProxyBlockedHint('scrap'), '需先開啟：同組資產可見、報廢功能');
  const c = mk({ scrapFeatureEnabled: false });
  c.handleGroupScrapToggle();
  check('S1 報廢功能關閉：同組報廢點擊無效、保留存值', c.groupProxyScrapEnabled, true);
  const d = mk({});
  d.handleGroupViewToggle();
  check('S1 關閉同組資產可見仍清除子開關（既有行為不變）', [d.groupProxyTransferLendEnabled, d.groupProxyScrapEnabled], [false, false]);
  ok('S1 預設、載入（缺值為開）、儲存、即時套用',
    /transferLendFeatureEnabled: true, \/\/[^\n]*\n\s*scrapFeatureEnabled: true,/.test(setting) &&
    setting.includes('self.transferLendFeatureEnabled = settings.transferLendFeatureEnabled !== false;') &&
    setting.includes('self.scrapFeatureEnabled = settings.scrapFeatureEnabled !== false;') &&
    setting.includes('transferLendFeatureEnabled: self.transferLendFeatureEnabled,') &&
    setting.includes('scrapFeatureEnabled: self.scrapFeatureEnabled,') &&
    setting.includes('self.$store.app.applyFeatureSwitches(self.transferLendFeatureEnabled, self.scrapFeatureEnabled);'));
  const gen = setting.indexOf('一般設定</h4>');
  const order = ['轉移、出借功能</span>', '報廢功能</span>', '顯示懸浮按鈕 (FAB)', '轉移單未列印時鎖定', '同組資產可見（純檢視）</span>', '同組代理轉移、出借</span>', '同組代理報廢</span>']
    .map(t => setting.indexOf(t, gen));
  ok('S1 一般設定排序：兩個功能開關在最上方，同組階層維持', order.every((p, i) => p > gen && (i === 0 || p > order[i - 1])));
  ok('S1 子開關 :disabled 依兩個上層', setting.includes(`:disabled="groupProxyMissingParents('transferLend').length > 0"`) &&
    setting.includes(`:disabled="groupProxyMissingParents('scrap').length > 0"`));
}

// ── M1：markup 繫結 ──
{
  const views = read('alpine_views.html');
  ok('M1 頁首橫幅', /class="feature-off-banner" role="status" x-show="\$store\.app\.featureBannerText"/.test(views) &&
    views.includes('x-text="$store.app.featureBannerText"') && /\.feature-off-banner\s*\{/.test(views));
  ok('M1 列表桌面／卡片三種按鈕 ×2 依功能開關停用', ['transfer', 'lend', 'scrap'].every(k =>
    (views.match(new RegExp(`:disabled="row\\.printLocked \\|\\| !!row\\.${k}OffReason" :class="row\\.${k}OffReason \\? 'feature-off-disabled'`, 'g')) || []).length === 2) &&
    /\.feature-off-disabled\s*\{/.test(views));
  ok('M1 列表 row 帶整頁共用的關閉說明', views.includes("var transferOffReason = store.featureOffReason('TRANSFER');") &&
    views.includes('transferOffReason: transferOffReason,') && views.includes('scrapOffReason: scrapOffReason,'));
  const inv = read('alpine_inventory_script.html');
  ok('M1 動作面板 getter 先看功能開關（管理員不例外）', ['TRANSFER', 'LEND', 'SCRAP'].every(t => {
    const i = inv.indexOf(`if (this.$store.app.featureOffReason('${t}')) return false;`);
    return i !== -1 && i < inv.indexOf('if (this.$store.app.isAdmin) return true;', i);
  }));
  const batch = read('alpine_modals_batch.html');
  const locErr = read('alpine_modals_location_error.html');
  ok('M1 批次工具列與位置有誤清單按鈕停用＋title', ['TRANSFER', 'LEND', 'SCRAP'].every(t =>
    batch.includes(`!!$store.app.featureOffReason('${t}')" :title="$store.app.featureOffReason('${t}')"`) &&
    locErr.includes(`!!$store.app.featureOffReason('${t}')"`)));
}

console.log(`✅ 轉移／出借、報廢功能開關：${passed} 項通過`);
