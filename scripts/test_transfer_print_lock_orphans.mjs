// 轉移單未列印鎖定：不一致預覽工具 previewPrintLockOrphans Node 測試
// 擷取實際程式碼：transfer_print_lock.js（GAS 服務、getAllAssets、checkAdminPermissions 以 stub 取代）。
// 執行：node scripts/test_transfer_print_lock_orphans.mjs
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

// 與 test_transfer_print_lock.mjs L9/L10 相同資料；紀錄表欄位依 code.js 實際索引（C=3 編號、H=8 狀態、J=10 審核時間）
const t = new Date('2026-11-01T10:00:00+08:00');
const asset = (assetId, transferTime, isUploaded) =>
  ({ assetId, assetName: '名稱' + assetId, assetCategory: '財產', transferTime, isUploaded, assetStatus: '在庫' });
const assets = [
  asset('A1', t, ''),
  asset('A2', t, ''),
  asset('A3', '', ''),
  asset('A4', '', 'V'),
  asset('A5', '', ''),
  asset(' A6 ', t, '')
];
const logRow = (assetId, status, reviewTime) => {
  const row = new Array(19).fill('');
  row[2] = assetId;
  row[7] = status;
  row[9] = reviewTime;
  return row;
};
const header = new Array(19).fill('表頭');
const logValues = [
  header,
  logRow('A1', '已完成', t),
  logRow('A2', '待接收', ''),
  logRow('A3', '已完成', '2026/11/02 09:00:00'),
  logRow('A4', '已完成', t),
  logRow('A5', '已取消', t),
  logRow('A6', '已完成', t)
];

function makeCtx(isAdmin) {
  const writes = [];
  const logs = [];
  const range = {
    getValues: () => logValues.map(r => r.slice()),
    setValue: v => { writes.push(['setValue', v]); return range; },
    setValues: v => { writes.push(['setValues', v]); return range; }
  };
  const sheet = {
    getDataRange: () => range,
    getRange: () => range,
    getLastRow: () => logValues.length,
    getLastColumn: () => 19
  };
  const ctx = {
    Logger: { log: m => logs.push(String(m)) },
    SPREADSHEET_ID: 'ss',
    APPLICATION_LOG_SHEET_NAME: '轉移申請紀錄',
    AL_ASSET_ID_COLUMN_INDEX: 3,
    AL_STATUS_COLUMN_INDEX: 8,
    AL_REVIEW_TIME_COLUMN_INDEX: 10,
    checkAdminPermissions: () => isAdmin,
    getAllAssets: () => assets.map(a => Object.assign({}, a)),
    SpreadsheetApp: {
      openById: () => ({ getSheetByName: name => (name === '轉移申請紀錄' ? sheet : null) })
    }
  };
  vm.createContext(ctx);
  vm.runInContext(read('transfer_print_lock.js'), ctx);
  return { ctx, writes, logs };
}

// O1 非管理員
{
  const { ctx } = makeCtx(false);
  let msg = '';
  try { ctx.previewPrintLockOrphans(); } catch (e) { msg = e.message; }
  ok('O1 非管理員呼叫 → 拋錯含「權限不足」', msg.includes('權限不足'));
}

// O2 管理員：回傳兩類不一致，且只讀不寫
{
  const { ctx, writes, logs } = makeCtx(true);
  const result = ctx.previewPrintLockOrphans();
  check('O2 被鎖但不在清單', result.lockedNotListed.map(a => a.assetId), ['A2']);
  check('O2 在清單但不會鎖', result.listedNotLocked.map(a => a.assetId), ['A3']);
  check('O2 沒有任何 setValue／setValues', writes, []);
  const all = logs.join('\n');
  ok('O2 Logger 列出兩類筆數與欄位標題',
    all.includes('編號｜名稱｜類別｜狀態｜接收時間｜R 欄') && /1 筆/.test(all) && all.includes('A2') && all.includes('A3'));
}

console.log(`✅ 轉移單未列印鎖定（不一致預覽）：${passed} 項通過`);
