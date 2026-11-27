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

console.log(`✅ 轉移單未列印鎖定：${passed} 項通過`);
