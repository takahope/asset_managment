// 轉移單未列印鎖定：出借、報廢略過被鎖財產 Node 測試（spec 2026-11-27-transfer-print-lock，Task 3）
// 擷取 code.js 的 processBatchLending／processBatchScrapping 實際程式碼，GAS 服務以 stub 取代。
// 執行：node scripts/test_transfer_print_lock_lend_scrap.mjs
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

const codeJs = read('code.js');
const grab = re => { const m = codeJs.match(re); assert.ok(m, '找不到 ' + re); return m[0]; };
const fnSrc = name => {
  const start = codeJs.indexOf(`function ${name}(`);
  assert.ok(start >= 0, '找不到 ' + name);
  return codeJs.slice(start, codeJs.indexOf('\nfunction ', start + 10));
};
const constSrc = [
  grab(/const PROPERTY_MASTER_SHEET_NAME = [^\n]*/), grab(/const ITEM_MASTER_SHEET_NAME = [^\n]*/),
  grab(/const PROPERTY_COLUMN_INDICES = \{[\s\S]*?\n\};/), grab(/const ITEM_COLUMN_INDICES = \{[\s\S]*?\n\};/),
  grab(/^const SL_APPLY_METHOD_COLUMN_INDEX = \d+;/m)
].join('\n');

// P1：Q 欄有值、R 欄空白 → 被鎖；P2：未鎖
const makeAssets = () => [
  { assetId: 'P1', assetName: '被鎖', assetStatus: '在庫', sourceSheet: '財產總表', leaderEmail: 'me@x.com', transferTime: new Date('2026-11-20'), isUploaded: '' },
  { assetId: 'P2', assetName: '可用', assetStatus: '在庫', sourceSheet: '財產總表', leaderEmail: 'me@x.com', transferTime: '', isUploaded: 'V' }
];

function run(fnName, { formData, admin = false, props = {}, assets = makeAssets() }) {
  const writes = [];
  const appended = [];
  const sheetOf = name => ({
    name,
    getRange: (row, col) => ({ setValue: v => writes.push({ sheet: name, row, col, v }), setValues: () => {}, getValue: () => 'x' }),
    appendRow: r => appended.push(r),
    getLastColumn: () => 40,
    getLastRow: () => 1
  });
  const sheets = {};
  const byId = new Map(assets.map((a, i) => [a.assetId, i + 2]));
  const ctx = {
    console, Logger: { log: () => {} },
    SPREADSHEET_ID: 'S', LENDING_LOG_SHEET_NAME: '出借紀錄',
    SpreadsheetApp: { openById: () => ({ getSheetByName: n => (sheets[n] = sheets[n] || sheetOf(n)) }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => (k in props ? props[k] : null) }) },
    Session: { getActiveUser: () => ({ getEmail: () => 'me@x.com' }) },
    MailApp: { sendEmail: () => {} },
    checkAdminPermissions: () => admin,
    getKeeperDirectory_: () => ({ emailToName: {}, emailToGroup: {} }),
    getGroupCollaborationSettings_: () => ({ view: false, transferLend: false, scrap: false }),
    getGroupMemberEmails: () => [],
    isAssetInUserGroupScope_: () => false,
    getAllAssets: () => assets,
    getScrapLogSheet: ss => ss.getSheetByName('報廢紀錄'),
    findAssetLocation: id => byId.has(id) ? { sheet: sheetOf('財產總表'), rowIndex: byId.get(id), sheetName: '財產總表' } : null,
    silentResolveLocationError_: () => {},
    createMailCollector_: () => ({ add: () => {}, flush: () => null }),
    formatRoutedNote_: () => '',
    getAppUrl: () => 'https://app',
    getDataUpdateEmails: () => [],
    isDataUpdateEmailEnabled: () => false,
    renderScrapProxyKeeperMail_: () => ({})
  };
  vm.createContext(ctx);
  vm.runInContext(constSrc, ctx);
  vm.runInContext(read('transfer_print_lock.js'), ctx);
  vm.runInContext(read('feature_switch.js'), ctx); // 送出入口的功能開關（spec 2026-12-09）
  vm.runInContext(fnSrc('isPrintTodoUserVisible_'), ctx);
  vm.runInContext(fnSrc(fnName), ctx);
  ctx.__fd = formData;
  const result = vm.runInContext(`${fnName}(__fd)`, ctx);
  return { result, writes, appended };
}

const ON = { TRANSFER_PRINT_LOCK_ENABLED: 'true' };
const lendForm = extra => Object.assign({ assetIds: ['P1', 'P2'], borrowerName: '王', returnDate: '2026-12-31', lendingLocation: 'B219', borrowerType: 'internal' }, extra);
const scrapForm = extra => Object.assign({ assetIds: ['P1', 'P2'], reason: 'A' }, extra);
const detail = r => ({ ok: r.ok, createdIds: r.createdIds, skippedNoChangeIds: r.skippedNoChangeIds, skippedPrintLockedIds: r.skippedPrintLockedIds });

// ---------- 出借 ----------
{
  const { result } = run('processBatchLending', { formData: lendForm(), props: ON });
  ok('B1 出借部分被鎖：成功訊息', typeof result === 'string' && result.includes('成功為 1 筆財產辦理出借！'));
  ok('B1 出借部分被鎖：附註', result.includes('（尚未列印轉移申請單，已略過 1 筆：P1）'));
}
{
  const { result, appended } = run('processBatchLending', { formData: lendForm({ assetIds: ['P1'] }), props: ON });
  check('B2 出借全被鎖（一般使用者）', result,
    '申請出借失敗：此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作（尚未列印轉移申請單，已略過 1 筆：P1）');
  check('B2 未寫出借紀錄', appended.length, 0);
  const admin = run('processBatchLending', { formData: lendForm({ assetIds: ['P1'] }), props: ON, admin: true }).result;
  ok('B2 管理員不例外且措辭改為請先列印', admin.startsWith('申請出借失敗：此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態'));
  const vis = run('processBatchLending', { formData: lendForm({ assetIds: ['P1'] }), props: Object.assign({ PRINT_TODO_USER_VISIBLE: 'true' }, ON) }).result;
  ok('B2 待列印卡片可見開啟時措辭為請先列印', vis.includes('請先至『待列印轉移申請單』列印並更新狀態'));
}
{
  const { result } = run('processBatchLending', { formData: lendForm({ returnDetail: true }), props: ON });
  check('B3 出借 returnDetail', detail(result), { ok: true, createdIds: ['P2'], skippedNoChangeIds: [], skippedPrintLockedIds: ['P1'] });
  ok('B3 出借 returnDetail message', result.message.includes('成功為 1 筆財產辦理出借！') && result.message.includes('已略過 1 筆：P1'));
  const fail = run('processBatchLending', { formData: lendForm({ assetIds: ['P1'], returnDetail: true }), props: ON }).result;
  check('B3 出借 returnDetail 全被鎖', detail(fail), { ok: false, createdIds: [], skippedNoChangeIds: [], skippedPrintLockedIds: ['P1'] });
  ok('B3 出借 returnDetail 失敗 message', fail.message.startsWith('申請出借失敗：此財產的轉移申請單尚未列印'));
}
{
  const { result, appended } = run('processBatchLending', { formData: lendForm() });
  check('B4 出借開關關：照常出借', [result, appended.length], ['成功為 2 筆財產辦理出借！', 2]);
}

// ---------- 報廢 ----------
{
  const { result } = run('processBatchScrapping', { formData: scrapForm(), props: ON });
  ok('S1 報廢部分被鎖：成功訊息', typeof result === 'string' && result.includes('成功為 1 筆財產提交報廢申請'));
  ok('S1 報廢部分被鎖：附註', result.includes('（尚未列印轉移申請單，已略過 1 筆：P1）'));
}
{
  const { result, writes } = run('processBatchScrapping', { formData: scrapForm({ assetIds: ['P1'] }), props: ON });
  check('S2 報廢全被鎖（一般使用者）', result,
    '申請報廢失敗：此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作（尚未列印轉移申請單，已略過 1 筆：P1）');
  check('S2 未寫總表', writes.length, 0);
  const admin = run('processBatchScrapping', { formData: scrapForm({ assetIds: ['P1'] }), props: ON, admin: true }).result;
  ok('S2 管理員不例外且措辭改為請先列印', admin.startsWith('申請報廢失敗：此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態'));
}
{
  const { result } = run('processBatchScrapping', { formData: scrapForm({ returnDetail: true }), props: ON });
  check('S3 報廢 returnDetail', detail(result), { ok: true, createdIds: ['P2'], skippedNoChangeIds: [], skippedPrintLockedIds: ['P1'] });
  ok('S3 報廢 returnDetail message', result.message.includes('成功為 1 筆財產提交報廢申請') && result.message.includes('已略過 1 筆：P1'));
  const fail = run('processBatchScrapping', { formData: scrapForm({ assetIds: ['P1'], returnDetail: true }), props: ON }).result;
  check('S3 報廢 returnDetail 全被鎖', detail(fail), { ok: false, createdIds: [], skippedNoChangeIds: [], skippedPrintLockedIds: ['P1'] });
  ok('S3 報廢 returnDetail 失敗 message', fail.message.startsWith('申請報廢失敗：此財產的轉移申請單尚未列印'));
}
{
  const { result } = run('processBatchScrapping', { formData: scrapForm() });
  check('S4 報廢開關關：照常報廢', result, '成功為 2 筆財產提交報廢申請，報廢申請單將由資料更新承辦窗口統一列印。');
}

// ---------- 權限檢查在鎖定之前 ----------
{
  const assets = makeAssets();
  assets[0].leaderEmail = 'other@x.com';
  const scrap = run('processBatchScrapping', { formData: scrapForm({ assetIds: ['P1'] }), props: ON, assets }).result;
  ok('S5 報廢無權限且被鎖 → 權限不足', scrap.startsWith('申請報廢失敗：權限不足'));
  const lend = run('processBatchLending', { formData: lendForm({ assetIds: ['P1'] }), props: ON, assets }).result;
  ok('B5 出借無權限且被鎖 → 權限不足', lend.startsWith('申請出借失敗：權限不足'));
}

// ---------- 混合原因：P1 被鎖、P2 無權限 → 鎖定訊息附權限不足筆數 ----------
{
  const assets = makeAssets();
  assets[1].leaderEmail = 'other@x.com';
  const tail = '（尚未列印轉移申請單，已略過 1 筆：P1）（注意：1 筆財產因權限不足已跳過）';
  const lend = run('processBatchLending', { formData: lendForm(), props: ON, assets }).result;
  check('B6 出借被鎖＋無權限', lend, '申請出借失敗：此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作' + tail);
  const scrap = run('processBatchScrapping', { formData: scrapForm(), props: ON, assets }).result;
  check('S6 報廢被鎖＋無權限', scrap, '申請報廢失敗：此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作' + tail);
}

console.log(`test_transfer_print_lock_lend_scrap: ${passed} 項通過`);
