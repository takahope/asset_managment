// 轉移單未列印鎖定：首頁資料 printPending 與設定開關讀寫 Node 測試（spec 2026-11-27-transfer-print-lock，Task 4）
// 原始碼斷言，比照 scripts/test_print_todo_user_visible.mjs。
// 執行：node scripts/test_transfer_print_lock_state.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const codeJs = fs.readFileSync(path.join(ROOT, 'code.js'), 'utf8');
const settingHtml = fs.readFileSync(path.join(ROOT, 'alpine_model_setting.html'), 'utf8');
let passed = 0;
const ok = (name, cond) => { assert.ok(cond, name); passed++; };
const fnSrc = name => {
  const start = codeJs.indexOf('function ' + name + '(');
  assert.ok(start !== -1, '找不到 code.js 的 ' + name);
  return codeJs.slice(start, codeJs.indexOf('\n}\n', start) + 3);
};

// D1 DTO 欄位
{
  const start = codeJs.indexOf('const USERSTATE_ASSET_DTO_FIELDS = [');
  const block = codeJs.slice(start, codeJs.indexOf('];', start));
  ok('D1 USERSTATE_ASSET_DTO_FIELDS 含 printPending', block.includes("'printPending'"));
}

// D2 getUserStateData 每筆帶 printPending（不論開關）
ok('D2 getUserStateData 帶 printPending', fnSrc('getUserStateData').includes('printPending: isAssetPrintPending_(asset)'));

// D3 首頁核心、bundle、系統設定皆帶開關
['getUserStateCore', 'getUserStateBundle', 'getSystemSettings'].forEach(n => {
  ok('D3 ' + n + ' 帶 transferPrintLockEnabled', fnSrc(n).includes('transferPrintLockEnabled: isTransferPrintLockEnabled_()'));
});

// D4 saveSystemSettings 寫入且以 !== undefined 守衛
{
  const src = fnSrc('saveSystemSettings');
  ok('D4 saveSystemSettings 寫入', src.includes("props.setProperty('TRANSFER_PRINT_LOCK_ENABLED', String(!!s.transferPrintLockEnabled))"));
  ok('D4 saveSystemSettings 守衛', /if \(s\.transferPrintLockEnabled !== undefined\) \{\s*props\.setProperty\('TRANSFER_PRINT_LOCK_ENABLED'/.test(src));
}

// D5 設定頁 state／載入／payload／apply／markup
ok('D5 state', settingHtml.includes('transferPrintLockEnabled: false,'));
ok('D5 載入', settingHtml.includes('self.transferPrintLockEnabled = !!settings.transferPrintLockEnabled;'));
ok('D5 payload', settingHtml.includes('transferPrintLockEnabled: self.transferPrintLockEnabled,'));
ok('D5 apply 呼叫', settingHtml.includes('self.$store.app.applyTransferPrintLockEnabled(self.transferPrintLockEnabled);'));
ok('D5 標題', settingHtml.includes('轉移單未列印時鎖定轉移／出借／報廢'));
ok('D5 說明', settingHtml.includes('開啟後，待列印轉移申請單上的財產須列印並更新狀態後，才能再轉移、出借或報廢。'));
ok('D5 開關繫結', settingHtml.includes('@click="transferPrintLockEnabled = !transferPrintLockEnabled"')
  && settingHtml.includes('aria-label="切換轉移單未列印鎖定"'));
ok('D5 放在「待列印卡片可見」下方', settingHtml.indexOf('aria-label="切換待列印卡片可見"') < settingHtml.indexOf('aria-label="切換轉移單未列印鎖定"')
  && settingHtml.indexOf('aria-label="切換轉移單未列印鎖定"') < settingHtml.indexOf('同組資產可見（純檢視）</span>'));

console.log(`transfer print lock state: ${passed} passed`);
