// 轉移申請「無實際變更」略過 Node 測試（spec 2026-11-27）
// 擷取實際程式碼：transfer_no_change.js、code.js 的 processBatchTransferApplication（GAS 服務以 stub 取代）、
// alpine_store.html 的 <cart-submit-result> 區段（進階批次清單送出結果分類）。
// 執行：node scripts/test_transfer_no_change.mjs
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

// ---------- 1. 純函式 ----------
const pure = {};
vm.createContext(pure);
vm.runInContext(read('transfer_no_change.js'), pure);
const det = (asset, target) => pure.detectTransferChanges_(asset, Object.assign({ hasUserColumn: true }, target));
const base = { leaderEmail: 'Chung@X.com', userEmail: 'chung@x.com', userName: '鍾依靜', location: '園區A312' };
check('P1 收案組：Email 大小寫／空白不同、地點相同 → 無變更',
  det(base, { keeperEmail: ' chung@x.com', userEmail: 'CHUNG@x.com', location: '園區A312 ' }), { keeper: false, user: false, location: false, any: false });
check('P2 保管人不同', det(base, { keeperEmail: 'lee@x.com' }).keeper, true);
check('P3 地點不同', det(base, { location: '園區B219' }), { keeper: false, user: false, location: true, any: true });
check('P4 使用人姓名不同（一般轉移只填姓名）', det(base, { userName: '李大華' }).user, true);
check('P5 未指定的欄位不算變更', det(base, {}), { keeper: false, user: false, location: false, any: false });
check('P6 物品總表無使用人欄：使用人不算變更',
  pure.detectTransferChanges_({ leaderEmail: 'a@x.com', userEmail: null, location: 'R1' }, { keeperEmail: 'a@x.com', userEmail: 'a@x.com', location: 'R1', hasUserColumn: false }).any, false);
check('P7 略過附註', [pure.formatNoChangeSkipNote_([]), pure.formatNoChangeSkipNote_(['P1', 'P2'])], ['', '（無實際變更，已略過 2 筆：P1、P2）']);
ok('P8 略過附註超過 20 筆加「等」', pure.formatNoChangeSkipNote_(Array.from({ length: 25 }, (_, i) => 'A' + i)).endsWith('A19 等）'));

// ---------- 2. processBatchTransferApplication 整合 ----------
const codeJs = read('code.js');
const grab = re => { const m = codeJs.match(re); assert.ok(m, '找不到 ' + re); return m[0]; };
const fnStart = codeJs.indexOf('function processBatchTransferApplication(');
const fnSrc = codeJs.slice(fnStart, codeJs.indexOf('\nfunction ', fnStart + 10));
const constSrc = [
  grab(/const PROPERTY_MASTER_SHEET_NAME = [^\n]*/), grab(/const ITEM_MASTER_SHEET_NAME = [^\n]*/),
  grab(/const PROPERTY_COLUMN_INDICES = \{[\s\S]*?\n\};/), grab(/const ITEM_COLUMN_INDICES = \{[\s\S]*?\n\};/),
  ...[...codeJs.matchAll(/^const AL_[A-Z_]+_COLUMN_INDEX = \d+;/gm)].map(m => m[0])
].join('\n');

function runScenario({ assets, formData, admin = true, props = {} }) {
  const writes = [];
  const logRows = [];
  const sheetOf = name => ({
    name,
    getRange: (row, col, nr, nc) => ({
      setValue: v => writes.push({ sheet: name, row, col, v }),
      setValues: vals => logRows.push(...vals),
      getValues: () => [new Array(nc || 1).fill('')]
    }),
    getLastColumn: () => 40,
    getLastRow: () => 1
  });
  const sheets = {};
  const byId = new Map(assets.map((a, i) => [a.assetId, Object.assign({ row: i + 2 }, a)]));
  const ctx = {
    console, Logger: { log: () => {} },
    SPREADSHEET_ID: 'S', APPLICATION_LOG_SHEET_NAME: '轉移申請紀錄',
    SpreadsheetApp: { openById: () => ({ getSheetByName: n => (sheets[n] = sheets[n] || sheetOf(n)) }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => (k in props ? props[k] : null) }) },
    Session: { getActiveUser: () => ({ getEmail: () => 'admin@x.com' }) },
    isGroupProxyTransferEnabled: () => false,
    checkAdminPermissions: () => admin,
    getGroupMemberEmails: () => [],
    getKeeperDirectory_: () => ({ emailToName: { 'chung@x.com': '鍾依靜', 'lee@x.com': '李大華', 'lab@x.com': '實驗組公用' }, emailToGroup: {} }),
    getAllAssets: () => assets,
    makeLazyLabMemberChecker_: () => () => false,
    findAssetLocation: id => {
      const a = byId.get(id);
      if (!a) return null;
      const name = a.sourceSheet;
      return { sheet: (sheets[name] = sheets[name] || sheetOf(name)), rowIndex: a.row, sheetName: name };
    },
    mapRowToAssetObject: (row, indices, sheetName) => null, // 下方以 rowIndex 對回假資產
    isAssetInUserGroupScope_: () => false,
    isStationLocation_: () => false,
    encodeOldAeForLog_: v => v || '（空白）',
    resolvePostTransferAe_: () => '',
    ensureAppLogOldAeColumn_: () => {},
    getAppUrl: () => 'https://app',
    createMailCollector_: () => ({ add: () => {}, flush: () => ({}) }),
    formatRoutedNote_: () => '',
    getDataUpdateEmails: () => [],
    isDataUpdateEmailEnabled: () => false
  };
  ['UserOnlyNewUser', 'UserOnlyOldKeeper', 'KeeperOnlyNewKeeper', 'KeeperOnlyOldUser', 'ComboNewKeeper', 'ComboNewUser', 'ComboOldKeeper', 'ComboOldUser']
    .forEach(n => { ctx['renderTransfer' + n + 'Mail_'] = () => ({ subject: '', body: '' }); });
  vm.createContext(ctx);
  vm.runInContext(constSrc, ctx);
  vm.runInContext(read('transfer_no_change.js'), ctx);
  vm.runInContext(read('transfer_applicant_label.js'), ctx);
  vm.runInContext(read('transfer_print_lock.js'), ctx);
  vm.runInContext(read('feature_switch.js'), ctx); // 送出入口的功能開關（spec 2026-12-09）
  vm.runInContext(fnSrc, ctx);
  // findAssetLocation → getValues → mapRowToAssetObject：以最近一次查詢的資產回傳
  const origFind = ctx.findAssetLocation;
  let last = null;
  ctx.findAssetLocation = id => { last = byId.get(id) || null; return origFind(id); };
  ctx.mapRowToAssetObject = () => last;
  const result = ctx.processBatchTransferApplication(formData);
  return { result, writes, logRows };
}

const P = '財產總表', I = '物品總表';
const asset = (id, o) => Object.assign({ assetId: id, assetName: '名' + id, sourceSheet: P, assetStatus: '在庫', leaderName: '王小明', leaderEmail: 'wang@x.com',
  userName: '王小明', userEmail: 'wang@x.com', location: '駐站甲', defaultGroup: '' }, o);
const atIntake = id => asset(id, { leaderName: '鍾依靜', leaderEmail: 'Chung@x.com', userName: '鍾依靜', userEmail: 'chung@x.com ', location: '園區A312' });
const intakeForm = ids => ({ assetIds: ids, isIntakeTransfer: true, intakeCustodianEmail: 'chung@x.com', intakeLocation: '園區A312' });

{
  const r = runScenario({ assets: [atIntake('A1'), asset('B1')], formData: intakeForm(['A1', 'B1']) });
  ok('I1 收案組批次：回傳字串（單筆／批次彈窗格式不變）', typeof r.result === 'string' && r.result.indexOf('申請失敗') !== 0);
  ok('I2 結果訊息附略過編號', r.result.includes('（無實際變更，已略過 1 筆：A1）'));
  check('I3 只寫入有變更的紀錄', r.logRows.map(row => [row[2], row[14].includes('駐站回送收案組')]), [['B1', true]]);
  check('I4 略過者不動總表', r.writes.filter(w => w.row === 2).length, 0);
}
{
  const r = runScenario({ assets: [atIntake('A1'), atIntake('A2')], formData: intakeForm(['A1', 'A2']) });
  ok('I5 整批無變更：申請失敗並列出編號', r.result.indexOf('申請失敗：所有勾選的財產都沒有實際變更') === 0 && r.result.includes('A1、A2'));
  check('I6 整批無變更：不寫紀錄、不動總表', [r.logRows.length, r.writes.length], [0, 0]);
}
{
  const r = runScenario({ assets: [atIntake('A1'), asset('B1'), asset('C1', { assetStatus: '轉移中' })], formData: Object.assign(intakeForm(['A1', 'B1', 'C1']), { returnDetail: true }) });
  check('I7 returnDetail：已處理／已略過編號（非在庫者兩邊皆無）', [r.result.ok, r.result.createdIds, r.result.skippedNoChangeIds], [true, ['B1'], ['A1']]);
  ok('I8 returnDetail：訊息同字串版', r.result.message.includes('已略過 1 筆：A1'));
}
{
  const r = runScenario({ assets: [atIntake('A1')], formData: Object.assign(intakeForm(['A1']), { returnDetail: true }) });
  check('I9 returnDetail 整批無變更：ok=false 但帶略過編號', [r.result.ok, r.result.createdIds, r.result.skippedNoChangeIds], [false, [], ['A1']]);
}
{
  const r = runScenario({ assets: [atIntake('A1'), asset('B1')], formData: { assetIds: ['A1', 'B1'], newKeeperEmail: 'CHUNG@x.com', newLocation: '園區A312' } });
  ok('I10 一般轉移：Email 大小寫不同視為同一人，A1 略過', r.result.includes('已略過 1 筆：A1'));
  check('I11 一般轉移：B1 照常', r.logRows.map(row => row[2]), ['B1']);
}
{
  const item = asset('IT1', { sourceSheet: I, leaderName: '鍾依靜', leaderEmail: 'chung@x.com', userName: '', userEmail: null, location: '園區A312' });
  const r = runScenario({ assets: [item, asset('B1')], formData: intakeForm(['IT1', 'B1']) });
  ok('I12 物品（無使用人欄）收案組相同值：略過，不因使用人誤判為變更', r.result.includes('已略過 1 筆：IT1'));
}
{
  const lab = id => asset(id, { leaderName: '實驗組公用', leaderEmail: 'lab@x.com', userName: '實驗組公用', userEmail: 'lab@x.com', location: 'L1' });
  const form = ids => ({ assetIds: ids, isLabTransfer: true, labType: 'common', returnDetail: true });
  const props = { LAB_COMMON_CUSTODIAN_EMAIL: 'lab@x.com', LAB_COMMON_AUTO_APPROVE: 'true' };
  const r = runScenario({ assets: [lab('L1'), Object.assign(lab('L2'), { defaultGroup: '實驗組' })], formData: form(['L1', 'L2']), props });
  check('I13 實驗組共同自動接收：AE 不是實驗組仍處理（補 AE），已是實驗組則略過', [r.result.createdIds, r.result.skippedNoChangeIds], [['L1'], ['L2']]);
}
{
  const r = runScenario({ assets: [atIntake('A1')], formData: { assetIds: ['A1'], isStationTransfer: true, custodianEmail: 'chung@x.com', stationLocation: '園區A312' } });
  ok('I14 駐站轉移相同值也略過', r.result.indexOf('申請失敗：所有勾選的財產都沒有實際變更') === 0);
}

// ---------- 3. 進階批次清單結果分類 ----------
const store = read('alpine_store.html');
const block = store.match(/\/\/ <cart-submit-result>[\s\S]*?\/\/ <\/cart-submit-result>/);
assert.ok(block, '找不到 <cart-submit-result> 區段');
const fctx = {};
vm.createContext(fctx);
vm.runInContext(block[0], fctx);
const cls = (res, ids) => fctx.classifyTransferSubmitResult(res, ids);
check('C1 詳細回傳：成功／略過／失敗（權限不足等其餘）',
  cls({ ok: true, createdIds: ['B1'], skippedNoChangeIds: ['A1'] }, ['A1', 'B1', 'C1']), { successIds: ['B1'], skippedIds: ['A1'], failedIds: ['C1'], printLockedIds: [], failureMessage: '' });
check('C2 整批無變更：全部略過（移出清單）、帶失敗訊息',
  cls({ ok: false, message: '申請失敗：x', createdIds: [], skippedNoChangeIds: ['A1'] }, ['A1']), { successIds: [], skippedIds: ['A1'], failedIds: [], printLockedIds: [], failureMessage: '申請失敗：x' });
check('C3 舊格式「申請失敗」字串：整組失敗（修正原本被算成功）', cls('申請失敗：權限不足', ['A1', 'B1']).failedIds, ['A1', 'B1']);
check('C4 其他回傳：整組成功', cls('成功處理 2 筆財產！', ['A1', 'B1']).successIds, ['A1', 'B1']);
check('C5 提示文字', fctx.formatSkippedNoChange(['A1', 'A2']), '無實際變更已略過 2 筆（A1、A2）');

// ---------- 4. 繫結 ----------
// 2026-11-27 起轉移、出借、報廢皆帶 returnDetail 並經分類器（transfer-print-lock）
ok('M1 清單送出時帶 returnDetail', store.includes('formData.returnDetail = true;'));
ok('M2 略過者移出清單', store.includes('var removeIds = successIds.concat(skippedIds);'));
ok('M3 送出結果一律經分類器', store.includes('var outcome = AppShared.classifyTransferSubmitResult(result, group.assetIds);'));

console.log(`✅ 轉移無實際變更略過：${passed} 項通過`);
