// 轉移類型加註申請人 Node 測試（spec 2026-11-26）
// 擷取實際程式碼：transfer_applicant_label.js、code.js 的 normalizeTransferType_、alpine_modals_print.html 的標籤判斷。
// 執行：node scripts/test_transfer_applicant_label.mjs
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

// --- 載入 ---
const codeJs = read('code.js');
const normalizeSrc = codeJs.match(/function normalizeTransferType_\([\s\S]*?\n}\n/)[0];
const ctx = {
  AL_APP_ID_COLUMN_INDEX: 1,
  AL_ASSET_ID_COLUMN_INDEX: 3,
  AL_TRANSFER_TYPE_COLUMN_INDEX: 15,
  AL_APPLICANT_EMAIL_COLUMN_INDEX: 17
};
vm.createContext(ctx);
vm.runInContext(read('transfer_applicant_label.js'), ctx);
vm.runInContext(normalizeSrc, ctx);

const printHtml = read('alpine_modals_print.html');
// 標籤判斷位於「轉移中資產」彈窗（transferringModal），核心字串處理在共用的 TransferTimelineLogic.typeCore
const pick = name => printHtml.match(new RegExp(`${name}: (function \\(a\\) \\{[\\s\\S]*?\\n            \\}),`))[1];
const coreSrc = printHtml.match(/transferTypeCore: (function \(a\) \{[^\n]*\}),/)[1];
const tlBlock = printHtml.match(/\/\/ <transfer-timeline-logic>[\s\S]*?\/\/ <\/transfer-timeline-logic>/)[0];
const printCtx = { window: {} };
vm.createContext(printCtx);
vm.runInContext(tlBlock, printCtx);
vm.runInContext(`var m = { transferTypeCore: ${coreSrc}, transferTypeLabel: ${pick('transferTypeLabel')}, transferTypeClass: ${pick('transferTypeClass')} };`, printCtx);
const label = t => printCtx.m.transferTypeLabel({ transferType: t });
const cls = t => printCtx.m.transferTypeClass({ transferType: t });

const dir = { emailToName: { 'lee@x.com': '李大華' } };

// 1. 姓名來源
check('1-1 HR 姓名', ctx.resolveTransferApplicantName_('Lee@X.com ', dir), '李大華');
check('1-2 查不到用 Email 前綴', ctx.resolveTransferApplicantName_('gone@x.com', dir), 'gone');
check('1-3 空 Email', ctx.resolveTransferApplicantName_('', dir), '');
check('1-4 無名錄', ctx.resolveTransferApplicantName_('a@x.com', null), 'a');

// 2. 格式組成
const ap = ctx.appendApplicantToTransferType_;
check('2-1 同組代理', ap('【同組代理】保管人+地點（原保管人：王小明）', '李大華'), '【同組代理】保管人+地點（原保管人：王小明，申請人：李大華）');
check('2-2 管理員代理', ap('【管理員代理】地點（原保管人：王小明）', '管理員甲'), '【管理員代理】地點（原保管人：王小明，申請人：管理員甲）');
check('2-3 一般轉移不加', ap('保管人+地點', '李大華'), '保管人+地點');
check('2-4 已含申請人不重複加', ap('【同組代理】地點（原保管人：王小明，申請人：李大華）', '別人'), '【同組代理】地點（原保管人：王小明，申請人：李大華）');
check('2-5 無括號另加一組', ap('【同組代理】地點', '李大華'), '【同組代理】地點（申請人：李大華）');
check('2-6 姓名空白原樣', ap('【同組代理】地點（原保管人：王小明）', ''), '【同組代理】地點（原保管人：王小明）');
check('2-7 實驗組類型', ap('【同組代理】轉移實驗組(個人)（原保管人：張三）', '李大華'), '【同組代理】轉移實驗組(個人)（原保管人：張三，申請人：李大華）');

// 3. 權限正規化不受影響
const norm = ctx.normalizeTransferType_;
check('3-1 同組代理新格式', norm('【同組代理】保管人+地點（原保管人：王小明，申請人：李大華）'), '保管人+地點');
check('3-2 管理員代理新格式', norm('【管理員代理】地點（原保管人：王小明，申請人：甲）'), '地點');
check('3-3 實驗組個人新格式', norm('【同組代理】轉移實驗組(個人)（原保管人：張三，申請人：李大華）'), '保管人+使用人');
check('3-4 實驗組共同新格式', norm('【管理員代理】轉移實驗組(共同)（原保管人：李四，申請人：甲）'), '轉移實驗組(共同)');

// 4. 列印彈窗標籤
check('4-1 純地點代理（原 bug）', label('【同組代理】地點（原保管人：王小明，申請人：李大華）'), '地點');
check('4-2 純地點代理舊格式', label('【同組代理】地點（原保管人：王小明）'), '地點');
check('4-3 純地點代理樣式', cls('【同組代理】地點（原保管人：王小明）'), 'bg-slate-100 text-slate-800');
check('4-4 保管人代理', label('【同組代理】保管人+地點（原保管人：王小明）'), '保管人');
check('4-5 保管人+使用人代理', label('【管理員代理】保管人+使用人（原保管人：王小明，申請人：甲）'), '保管人+使用人');
check('4-6 使用人代理', label('【同組代理】使用人（原保管人：王小明）'), '使用人');
check('4-7 一般保管人', label('保管人'), '保管人');
check('4-8 空白', label(''), '地點');
check('4-9 一般保管人樣式', cls('保管人+地點'), 'bg-yellow-100 text-yellow-800');

// 5. 回填規劃
const row = (appId, assetId, type, email) => {
  const r = new Array(19).fill('');
  r[0] = appId; r[2] = assetId; r[14] = type; r[16] = email;
  return r;
};
const plan = ctx.planTransferApplicantBackfill_([
  row('A1', 'P1', '【同組代理】地點（原保管人：王小明）', 'lee@x.com'),        // 符合
  row('A2', 'P2', '保管人', 'lee@x.com'),                                    // 非代理
  row('A3', 'P3', '【同組代理】地點（原保管人：王小明，申請人：李大華）', 'lee@x.com'), // 已回填
  row('A4', 'P4', '【管理員代理】保管人（原保管人：甲）', ''),               // Q 欄空白
  row('A5', 'P5', '【管理員代理】保管人（原保管人：甲）', 'gone@x.com')      // 查無姓名
], dir);
check('5-1 可回填筆數', plan.changes.length, 2);
check('5-2 回填內容', plan.changes[0], { sheetRow: 2, appId: 'A1', assetId: 'P1', before: '【同組代理】地點（原保管人：王小明）', after: '【同組代理】地點（原保管人：王小明，申請人：李大華）' });
check('5-3 Email 前綴', plan.changes[1].after, '【管理員代理】保管人（原保管人：甲，申請人：gone）');
check('5-4 Q 欄空白列入無法回填', plan.skipped.map(s => [s.sheetRow, s.appId]), [[5, 'A4']]);
check('5-5 已含申請人', plan.alreadyDone, 1);
const replan = ctx.planTransferApplicantBackfill_([row('A1', 'P1', plan.changes[0].after, 'lee@x.com')], dir);
check('5-6 重複執行不再變更', [replan.changes.length, replan.alreadyDone], [0, 1]);
check('5-7 Q 欄不存在（短列）', ctx.planTransferApplicantBackfill_([['A9', '', 'P9', ...new Array(11).fill(''), '【同組代理】地點（原保管人：甲）']], dir).skipped.length, 1);

// 6. 申請寫入點已接上
check('6-1 code.js 呼叫 helper', /appendApplicantToTransferType_\(transferType, resolveTransferApplicantName_\(applicantEmailLower, directory\)\)/.test(codeJs), true);

console.log(`✅ 轉移類型加註申請人：${passed} 項通過`);
