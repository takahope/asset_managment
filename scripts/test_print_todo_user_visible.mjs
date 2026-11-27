// 待列印卡片可見開關（後端）與列印後狀態更新權限 Node 測試（spec 2026-11-27-print-todo-user-visible）
// 擷取 code.js 實際程式碼以 vm 執行，GAS 服務以 stub 取代。
// 執行：node scripts/test_print_todo_user_visible.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const codeJs = fs.readFileSync(path.join(ROOT, 'code.js'), 'utf8');
let passed = 0;
const check = (name, actual, expected) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(actual)), expected, name); passed++; };
const ok = (name, cond) => { assert.ok(cond, name); passed++; };
const fnSrc = name => {
  const start = codeJs.indexOf('function ' + name + '(');
  assert.ok(start !== -1, '找不到 code.js 的 ' + name);
  return codeJs.slice(start, codeJs.indexOf('\n}\n', start) + 3);
};

// ---------- Task 1：開關 helper 與接線 ----------
{
  const run = v => {
    const ctx = { PropertiesService: { getScriptProperties: () => ({ getProperty: k => (k === 'PRINT_TODO_USER_VISIBLE' ? v : null) }) }, Logger: { log() {} } };
    vm.createContext(ctx);
    vm.runInContext(fnSrc('isPrintTodoUserVisible_'), ctx);
    return ctx.isPrintTodoUserVisible_();
  };
  check('K1 開關值', [run('true'), run(null), run('false'), run('TRUE ')], [true, false, false, false]);
}
const core = codeJs.slice(codeJs.indexOf('function getUserStateCore('), codeJs.indexOf('\nfunction ', codeJs.indexOf('function getUserStateCore(') + 10));
ok('K2 首頁核心資料帶旗標', core.includes('printTodoUserVisible: isPrintTodoUserVisible_()'));
ok('K3 首頁 bundle 也帶旗標', (codeJs.match(/printTodoUserVisible:\s+isPrintTodoUserVisible_\(\)/g) || []).length >= 2);
ok('K4 getSystemSettings 讀取', fnSrc('getSystemSettings').includes("printTodoUserVisible: isPrintTodoUserVisible_()"));
ok('K5 saveSystemSettings 寫入', fnSrc('saveSystemSettings').includes("props.setProperty('PRINT_TODO_USER_VISIBLE', String(!!s.printTodoUserVisible))"));
ok('K6 純地點轉移訊息依「管理員或開關」', fnSrc('processBatchTransferApplication').includes('resultMessage = canPrintSelf'));
ok('K7 報廢申請訊息依「管理員或開關」', fnSrc('processBatchScrapping').includes("const printNote = canPrintSelf ?"));
ok('K8 兩處皆以 isAdmin || isPrintTodoUserVisible_() 判斷',
  ['processBatchTransferApplication', 'processBatchScrapping'].every(n => fnSrc(n).includes('const canPrintSelf = isAdmin || isPrintTodoUserVisible_();')));

// ---------- Task 2：列印後狀態更新權限 ----------
function runConfirm(name, { me, admin, groupProxy = false, groupEmails = [], assets, ids, logRows = [] }) {
  const writes = [];
  const sheet = { getRange: (r, c) => ({ setValue: v => writes.push({ r, c, v }) }), getLastRow: () => 1, getLastColumn: () => 20 };
  const byId = new Map(assets.map((a, i) => [a.assetId, Object.assign({ row: i + 2 }, a)]));
  const ctx = {
    Logger: { log() {} }, console,
    PROPERTY_MASTER_SHEET_NAME: '財產總表',
    PROPERTY_COLUMN_INDICES: { IS_UPLOADED: 1, UPLOAD_TIME: 2, ASSET_STATUS: 3, REMARKS: 4, LAST_MODIFIED: 5 },
    ITEM_COLUMN_INDICES: { IS_UPLOADED: 1, UPLOAD_TIME: 2, ASSET_STATUS: 3, REMARKS: 4, LAST_MODIFIED: 5 },
    SL_STATUS_COLUMN_INDEX: 8, SL_UPDATE_TIME_COLUMN_INDEX: 9, SL_APPROVER_EMAIL_COLUMN_INDEX: 10, SPREADSHEET_ID: 'S',
    APPLICATION_LOG_SHEET_NAME: '轉移申請紀錄',
    AL_ASSET_ID_COLUMN_INDEX: 3, AL_STATUS_COLUMN_INDEX: 8, AL_NEW_LEADER_EMAIL_COLUMN_INDEX: 9, AL_NEW_USER_EMAIL_COLUMN_INDEX: 14,
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => ({
      getLastRow: () => logRows.length + 1, getLastColumn: () => 19,
      getRange: (r, c, nr, nc) => ({ getValues: () => logRows.map(x => { const row = new Array(19).fill(''); row[2] = x.id; row[7] = x.status; row[8] = x.keeper || ''; row[13] = x.user || ''; return row; }) })
    }) }) },
    getScrapLogSheet: () => sheet,
    buildLatestScrapLogIndex: () => ({}),
    Session: { getActiveUser: () => ({ getEmail: () => me }) },
    checkAdminPermissions: () => admin,
    isGroupProxyTransferEnabled: () => groupProxy,
    isGroupProxyScrapEnabled: () => groupProxy,
    getGroupMemberEmails: () => groupEmails,
    getAllAssets: () => assets,
    findAssetLocation: id => (byId.has(id) ? { sheet, rowIndex: byId.get(id).row, sheetName: '財產總表' } : null)
  };
  vm.createContext(ctx);
  vm.runInContext(fnSrc('isUserAllowedToAccessDocument'), ctx);
  vm.runInContext(fnSrc('buildPrintConfirmScope_'), ctx);
  vm.runInContext(fnSrc('formatDeniedNote_'), ctx);
  if (codeJs.includes('function buildLatestCompletedTransferEmails_(')) vm.runInContext(fnSrc('buildLatestCompletedTransferEmails_'), ctx);
  vm.runInContext(fnSrc(name), ctx);
  const msg = ctx[name](ids);
  const touchedRows = [...new Set(writes.map(w => w.r))].sort();
  const rowOf = id => byId.get(id).row;
  return { msg, touched: [...byId.keys()].filter(id => touchedRows.includes(rowOf(id))) };
}
const A = (id, leader, user, extra) => Object.assign({ assetId: id, leaderEmail: leader, userEmail: user || '', assetStatus: '報廢中', remarks: '[報廢申請] A' }, extra);
const assets = [A('MINE', 'me@x.com'), A('USEDBYME', 'boss@x.com', 'Me@X.com'), A('PEER', 'peer@x.com'), A('OTHER', 'other@x.com')];
const ids = ['MINE', 'USEDBYME', 'PEER', 'OTHER'];

for (const fn of ['processScrapConfirmation', 'processUploadConfirmation']) {
  const tag = fn === 'processScrapConfirmation' ? 'S' : 'U';
  const r1 = runConfirm(fn, { me: 'admin@x.com', admin: true, assets, ids });
  check(`${tag}1 ${fn}：管理員可處理全部`, r1.touched, ids);
  const r2 = runConfirm(fn, { me: 'me@x.com', admin: false, assets, ids });
  check(`${tag}2 ${fn}：一般使用者只處理本人保管或使用`, r2.touched, ['MINE', 'USEDBYME']);
  ok(`${tag}2a ${fn}：訊息附略過筆數`, r2.msg.includes('（2 筆因權限不足已略過）'));
  const r3 = runConfirm(fn, { me: 'me@x.com', admin: false, groupProxy: true, groupEmails: ['me@x.com', 'peer@x.com'], assets, ids });
  check(`${tag}3 ${fn}：同組代理開啟可處理同組成員`, r3.touched, ['MINE', 'USEDBYME', 'PEER']);
  const r4 = runConfirm(fn, { me: 'me@x.com', admin: false, groupProxy: false, groupEmails: ['me@x.com', 'peer@x.com'], assets, ids });
  check(`${tag}4 ${fn}：同組代理關閉不可處理同組成員`, r4.touched, ['MINE', 'USEDBYME']);
}

// 審查修正：轉移上傳確認的範圍需與待列印清單／列印一致（最新一筆已完成紀錄的新保管人／使用人）
{
  const moved = [A('MOVED', 'c@x.com'), A('NOLOG', 'other@x.com')];
  const logRows = [{ id: 'MOVED', status: '已完成', keeper: 'me@x.com' }, { id: 'NOLOG', status: '已取消', keeper: 'me@x.com' }];
  const r5 = runConfirm('processUploadConfirmation', { me: 'me@x.com', admin: false, assets: moved, ids: ['MOVED', 'NOLOG'], logRows });
  check('U5 總表保管人已被改、但最新已完成紀錄新保管人為本人 → 可確認；已取消紀錄不算', r5.touched, ['MOVED']);
  const r6 = runConfirm('processUploadConfirmation', { me: 'me@x.com', admin: false, assets: [A('X', 'other@x.com')], ids: ['X'] });
  ok('U6 全部無權限時訊息仍附略過筆數', r6.msg.includes('（1 筆因權限不足已略過）'));
}
{
  const fn = fnSrc('getScrapDriveFiles');
  ok('D1 getScrapDriveFiles 限管理員', fn.includes("if (!checkAdminPermissions()) throw new Error('權限不足"));
  const printHtml = fs.readFileSync(path.join(ROOT, 'alpine_modals_print.html'), 'utf8');
  ok('D2 報廢「已生成文件」分頁僅管理員', printHtml.includes(`<button x-show="$store.app.isAdmin" @click="activeTab = 'history'" class="px-4 py-3 font-medium text-sm border-b-2 transition-colors" :class="activeTab === 'history' ? 'border-orange-600`));
}

console.log(`✅ 待列印卡片可見開關（後端）與狀態更新權限：${passed} 項通過`);
