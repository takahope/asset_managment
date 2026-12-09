// 轉移單未列印鎖定：轉移申請略過被鎖財產＋需接收轉移改於審核時清空 R（spec 2026-11-27-transfer-print-lock，Task 2）
// 擷取 code.js 的 processBatchTransferApplication（GAS 服務以 stub 取代，寫法同 test_transfer_no_change.mjs），
// processBatchApproval／processBatchRejection 以原始碼字串斷言。
// 執行：node scripts/test_transfer_print_lock_transfer.mjs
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
const fnOf = name => {
  const start = codeJs.indexOf('function ' + name + '(');
  assert.ok(start >= 0, '找不到 ' + name);
  return codeJs.slice(start, codeJs.indexOf('\nfunction ', start + 10));
};
const fnSrc = fnOf('processBatchTransferApplication');
const constSrc = [
  grab(/const PROPERTY_MASTER_SHEET_NAME = [^\n]*/), grab(/const ITEM_MASTER_SHEET_NAME = [^\n]*/),
  grab(/const PROPERTY_COLUMN_INDICES = \{[\s\S]*?\n\};/), grab(/const ITEM_COLUMN_INDICES = \{[\s\S]*?\n\};/),
  ...[...codeJs.matchAll(/^const AL_[A-Z_]+_COLUMN_INDEX = \d+;/gm)].map(m => m[0]),
  fnOf('isPrintTodoUserVisible_')
].join('\n');

function runScenario({ assets, formData, admin = true, props = {}, me = 'admin@x.com' }) {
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
    Session: { getActiveUser: () => ({ getEmail: () => me }) },
    MailApp: { sendEmail: () => {} },
    isGroupProxyTransferEnabled: () => false,
    checkAdminPermissions: () => admin,
    getGroupMemberEmails: () => [],
    getKeeperDirectory_: () => ({ emailToName: { 'lee@x.com': '李大華' }, emailToGroup: {} }),
    getAllAssets: () => assets,
    makeLazyLabMemberChecker_: () => () => false,
    findAssetLocation: id => {
      const a = byId.get(id);
      if (!a) return null;
      const name = a.sourceSheet;
      return { sheet: (sheets[name] = sheets[name] || sheetOf(name)), rowIndex: a.row, sheetName: name };
    },
    mapRowToAssetObject: () => null,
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
  const origFind = ctx.findAssetLocation;
  let last = null;
  ctx.findAssetLocation = id => { last = byId.get(id) || null; return origFind(id); };
  ctx.mapRowToAssetObject = () => last;
  const result = ctx.processBatchTransferApplication(formData);
  const idx = vm.runInContext('PROPERTY_COLUMN_INDICES', ctx);
  return { result, writes, logRows, idx };
}

const P = '財產總表';
const asset = (id, o) => Object.assign({ assetId: id, assetName: '名' + id, sourceSheet: P, assetStatus: '在庫', leaderName: '王小明', leaderEmail: 'wang@x.com',
  userName: '王小明', userEmail: 'wang@x.com', location: '園區A1', defaultGroup: '', transferTime: '', isUploaded: 'V' }, o);
const locked = (id, o) => asset(id, Object.assign({ transferTime: new Date('2026-11-01T00:00:00Z'), isUploaded: '' }, o));
const LOCK_ON = { TRANSFER_PRINT_LOCK_ENABLED: 'true' };
const locForm = ids => ({ assetIds: ids, newLocation: '園區B2', returnDetail: true });

{
  const r = runScenario({ assets: [locked('P1')], formData: locForm(['P1']) });
  check('T1 開關關：被鎖財產照常建立紀錄', [r.result.ok, r.result.createdIds], [true, ['P1']]);
}
{
  const r = runScenario({ assets: [locked('P1'), asset('P2')], formData: locForm(['P1', 'P2']), props: LOCK_ON });
  check('T2 開關開：P1 略過、P2 照常', [r.result.ok, r.result.createdIds, r.result.skippedPrintLockedIds], [true, ['P2'], ['P1']]);
  ok('T2 訊息附略過附註', r.result.message.includes('（尚未列印轉移申請單，已略過 1 筆：P1）'));
  check('T2 略過者不動總表、不寫紀錄', [r.writes.filter(w => w.row === 2).length, r.logRows.map(row => row[2])], [0, ['P2']]);
}
{
  const own = { leaderEmail: 'me@x.com', userEmail: 'me@x.com' };
  const r = runScenario({ assets: [locked('P1', own), locked('P2', own)], formData: locForm(['P1', 'P2']), props: LOCK_ON, admin: false, me: 'me@x.com' });
  check('T3 全部被鎖：ok=false、帶略過編號', [r.result.ok, r.result.createdIds, r.result.skippedPrintLockedIds], [false, [], ['P1', 'P2']]);
  ok('T3 一般使用者措辭', r.result.message.indexOf('申請失敗：此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口') === 0 && r.result.message.includes('已略過 2 筆：P1、P2'));
  check('T3 不寫紀錄、不動總表', [r.logRows.length, r.writes.length], [0, 0]);
  const r2 = runScenario({ assets: [locked('P1', own)], formData: locForm(['P1']), props: Object.assign({ PRINT_TODO_USER_VISIBLE: 'true' }, LOCK_ON), admin: false, me: 'me@x.com' });
  ok('T3b 一般使用者但「待列印卡片可見」開啟：自行列印措辭', r2.result.message.includes('請先至『待列印轉移申請單』列印並更新狀態'));
}
{
  const r = runScenario({ assets: [locked('P1')], formData: { assetIds: ['P1'], newLocation: '園區B2' }, props: LOCK_ON });
  ok('T4 管理員全部被鎖：字串回傳、自行列印措辭', typeof r.result === 'string' && r.result.indexOf('申請失敗：此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態') === 0);
}
{
  const r = runScenario({ assets: [locked('P1'), asset('P2', { location: '園區B2' })], formData: locForm(['P1', 'P2']), props: LOCK_ON });
  check('T5 被鎖＋無變更：ok=false、兩邊編號', [r.result.ok, r.result.skippedPrintLockedIds, r.result.skippedNoChangeIds], [false, ['P1'], ['P2']]);
  ok('T5 訊息兩個附註皆在', r.result.message.includes('（尚未列印轉移申請單，已略過 1 筆：P1）') && r.result.message.includes('（無實際變更，已略過 1 筆：P2）'));
  // 被鎖者即使與目標相同也算被鎖（鎖定檢查在無變更之前）
  const r2 = runScenario({ assets: [locked('P1', { location: '園區B2' }), asset('P2')], formData: locForm(['P1', 'P2']), props: LOCK_ON });
  check('T5b 鎖定檢查先於無變更', [r2.result.skippedPrintLockedIds, r2.result.skippedNoChangeIds], [['P1'], []]);
}
{
  const r = runScenario({ assets: [locked('P1'), asset('P2')], formData: locForm(['P1', 'P2']), props: LOCK_ON, admin: true });
  check('T6 管理員不例外', r.result.skippedPrintLockedIds, ['P1']);
  const r2 = runScenario({ assets: [asset('P2')], formData: locForm(['P2']), props: LOCK_ON });
  check('T6b 無被鎖者：skippedPrintLockedIds 為空陣列', r2.result.skippedPrintLockedIds, []);
}
{
  const r = runScenario({ assets: [asset('P1')], formData: { assetIds: ['P1'], newKeeperEmail: 'lee@x.com', returnDetail: true } });
  const { TRANSFER_TIME, IS_UPLOADED, UPLOAD_TIME, ASSET_STATUS } = r.idx;
  ok('T7 需接收轉移：建立且狀態轉移中', r.result.ok && r.writes.some(w => w.col === ASSET_STATUS && w.v === '轉移中'));
  check('T7 需接收轉移：申請時不寫 Q／R／S', r.writes.filter(w => [TRANSFER_TIME, IS_UPLOADED, UPLOAD_TIME].includes(w.col)).length, 0);
}
{
  const r = runScenario({ assets: [asset('P1')], formData: locForm(['P1']) });
  const { TRANSFER_TIME, IS_UPLOADED, UPLOAD_TIME } = r.idx;
  const w = col => r.writes.filter(x => x.col === col).map(x => (Object.prototype.toString.call(x.v) === '[object Date]' ? 'date' : x.v));
  check('T8 純地點轉移：仍寫 Q=now、R=\'\'、S=\'\'', [w(TRANSFER_TIME), w(IS_UPLOADED), w(UPLOAD_TIME)], [['date'], [''], ['']]);
}
{
  const src = fnOf('processBatchApproval');
  const q = src.indexOf('indices.TRANSFER_TIME).setValue(now)');
  ok('T9 審核通過：寫 Q 後清空 R、S', q >= 0 &&
    src.indexOf('indices.IS_UPLOADED).setValue(\'\')', q) > q && src.indexOf('indices.UPLOAD_TIME).setValue(\'\')', q) > q);
}
{
  const src = fnOf('processBatchRejection');
  ok('T10 拒絕：不再清空 Q 欄', !src.includes('TRANSFER_TIME).setValue(\'\')'));
}

{
  // 混合原因：P1 被鎖（本人）、P2 無權限 → 不再落到籠統的「處理失敗」，改為鎖定訊息並附權限不足筆數
  const own = { leaderEmail: 'me@x.com', userEmail: 'me@x.com' };
  const r = runScenario({ assets: [locked('P1', own), asset('P2')], formData: locForm(['P1', 'P2']), props: LOCK_ON, admin: false, me: 'me@x.com' });
  ok('T11 被鎖＋無權限：鎖定訊息開頭', r.result.ok === false && r.result.message.indexOf('申請失敗：此財產的轉移申請單尚未列印') === 0);
  ok('T11 附被鎖與權限不足筆數', r.result.message.includes('（尚未列印轉移申請單，已略過 1 筆：P1）') && r.result.message.includes('（注意：1 筆財產因權限不足已跳過）'));
}

console.log(`✅ 轉移單未列印鎖定（轉移）：${passed} 項通過`);
