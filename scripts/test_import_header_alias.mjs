// 批次匯入「欄位名稱別名」測試（2026-11-13）
// 自 alpine_modals_asset.html 擷取實際的解析函式（normalizeImportText … parseBatchFile），以 vm 執行。
// 涵蓋：①標準名行為不變 ②財產三組別名 ③全形括號與空白 ④標準名優先／僅別名時最左優先
//       ⑤姊妹欄位不被誤對應 ⑥物品與其他欄位維持精確比對 ⑦缺欄錯誤訊息 ⑧解析結果與別名提示
//       ⑨parseBatchFile（Excel／CSV）彙整 ⑩markup 繫結與說明文件
// 執行：node scripts/test_import_header_alias.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(ROOT, 'alpine_modals_asset.html'), 'utf8');

const start = html.indexOf('normalizeImportText: function');
const end = html.indexOf('handleBatchFileChange: function');
assert.ok(start > 0 && end > start, '找不到 alpine_modals_asset.html 的批次匯入解析區段');
const segment = html.slice(start, end);

// 以 stub 的 window.XLSX 讓 parseBatchFile 可在 Node 執行
let fakeWorkbook = null;
const context = {
  window: {
    XLSX: {
      read: () => fakeWorkbook,
      utils: { sheet_to_json: (sheet) => sheet.rows },
      SSF: { parse_date_code: () => null }
    }
  },
  XLSX: null
};
context.XLSX = context.window.XLSX;
vm.createContext(context);
const comp = vm.runInContext('({' + segment + '})', context);
Object.assign(comp, {
  keeperNameResolver: {
    nameToEmail: { '王小明': 'wang@x.com', '陳大華': 'chen@x.com' },
    duplicateNames: {}
  },
  propertyCategoryForImport: '財產',
  assetType: 'property',
  readFileAsArrayBuffer: () => Promise.resolve(new ArrayBuffer(0))
});

let passed = 0;
// vm 內外的 Array／Object 原型不同，deepStrictEqual 會誤判，先以 JSON 正規化
const eq = (a, b, msg) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b, msg); passed++; };
const ok = (cond, msg) => { assert.ok(cond, msg); passed++; };
const idx = (headers, type) => comp.buildHeaderMap(headers, type || 'property');
const P_BASE = ['財產編號', '財產名稱'];
const I_BASE = ['物品編號', '物品名稱'];
const pos = (r) => ({ l: r.map.location, k: r.map.keeperName, u: r.map.userName });
const throwsMsg = (fn) => { try { fn(); } catch (e) { return e.message; } assert.fail('應該拋出錯誤'); };

// ── ① 標準名：行為與改版前完全相同 ──
{
  const r = idx(['財產編號', '財產名稱', '財產別名', '型號/廠牌', '單位', '取得日期', '使用年限', '保管地點', '附屬設備', '保管人', '使用人', '財產類別']);
  eq(r.missing, [], '標準名無缺欄');
  eq(pos(r), { l: 7, k: 9, u: 10 }, '標準名欄位索引');
  eq(r.aliases, [], '標準名不產生別名提示');
}
{
  const r = idx([...P_BASE, '保管人', '保管人', '保管地點']);
  eq(r.map.keeperName, 2, '標準名重複：維持最左優先');
}

// ── ② 財產三組別名 ──
{
  const r = idx([...P_BASE, '存置地點(名稱)', '保管人(名稱)', '使用人(名稱)']);
  eq(r.missing, [], '三組(名稱)別名視為已對上');
  eq(pos(r), { l: 2, k: 3, u: 4 }, '別名對應到正確索引');
  eq(r.aliases.map(a => a.alias + '→' + a.standard), ['存置地點(名稱)→保管地點', '保管人(名稱)→保管人', '使用人(名稱)→使用人'], '別名提示資料');
}
{
  const r = idx([...P_BASE, '存置地點', '保管人(姓名)', '使用人(姓名)']);
  eq(r.missing, [], '存置地點、(姓名) 別名');
  eq(pos(r), { l: 2, k: 3, u: 4 }, '存置地點／(姓名)索引');
}
{
  const r = idx([...P_BASE, '保管地點(名稱)', '保管人', '使用人']);
  eq(r.map.location, 2, '保管地點(名稱) → location');
  eq(r.aliases.map(a => a.alias), ['保管地點(名稱)'], '只有實際套用別名者出現在提示');
}

// ── ③ 全形括號與空白 ──
{
  const r = idx([...P_BASE, ' 存置地點（名稱） ', '保管人 (名稱)', '使用人（ 姓名 ）']);
  eq(r.missing, [], '全形括號與空白可容忍');
  eq(pos(r), { l: 2, k: 3, u: 4 }, '正規化後索引');
  eq(r.aliases[0].alias, '存置地點（名稱）', '提示顯示檔案內原始表頭(已 trim)');
}

// ── ④ 標準名優先（不看位置）；僅別名時最左優先 ──
{
  const r = idx([...P_BASE, '保管人(名稱)', '保管人', '存置地點', '保管地點']);
  eq(r.map.keeperName, 3, '標準名在別名右邊時仍以標準名為準');
  eq(r.map.location, 5, '保管地點在存置地點右邊時仍以保管地點為準');
  eq(r.aliases, [], '標準名存在時別名不套用、不提示');
}
{
  const r = idx([...P_BASE, '保管人(姓名)', '保管人(名稱)', '存置地點(名稱)', '存置地點']);
  eq(r.map.keeperName, 2, '只有別名時取最左');
  eq(r.map.location, 4, '地點別名之間取最左');
  eq(r.aliases.length, 2, '每個欄位最多一筆提示');
}

// ── ⑤ 姊妹欄位不被誤對應 ──
{
  const r = idx([...P_BASE, '保管人(代號)', '保管人Email', '存置地點(代碼)', '使用人Email', '保管人名稱', '保管人姓名', '存置地點名稱']);
  eq(r.map, { assetId: 0, assetName: 1 }, '姊妹欄位與無括號變體都不被對應');
  eq(r.missing, ['location', 'keeperName'], '必填欄仍判定缺漏');
}

// ── ⑥ 物品與其他欄位維持精確比對 ──
{
  const r = idx([...I_BASE, '存置地點(名稱)', '保管人(名稱)'], 'item');
  eq(r.map, { assetId: 0, assetName: 1 }, '物品不套用別名');
  eq(r.missing, ['location', 'keeperName'], '物品別名仍判定缺漏');
  eq(r.aliases, [], '物品無別名提示');
  const std = idx([...I_BASE, '保管人', '保管地點'], 'item');
  eq(std.missing, [], '物品標準名照常');
}
{
  const r = idx(['財產編號(名稱)', '財產 名稱', '財產名稱(名稱)', '存置地點', '保管人']);
  eq(r.map, { location: 3, keeperName: 4 }, '其他欄位不放寬（編號、名稱仍缺）');
  eq(r.missing, ['assetId', 'assetName'], '編號、名稱仍判定缺漏');
}

// ── ⑦ 缺欄錯誤訊息 ──
{
  const msg = throwsMsg(() => comp.parsePropertyRows([[...P_BASE, '保管人'], ['A1', '電腦', '王小明']], '財產總表'));
  ok(msg.startsWith('財產總表缺少必填欄位: 保管地點'), '訊息仍以來源與缺漏欄位開頭：' + msg);
  ok(msg.includes('存置地點') && msg.includes('存置地點(名稱)') && msg.includes('保管地點(名稱)'), '訊息列出可接受名稱：' + msg);
  ok(msg.includes('檔案內的欄位:財產編號、財產名稱、保管人'), '訊息列出檔案實際欄位：' + msg);
}
{
  const wide = Array.from({ length: 20 }, (_, i) => '欄' + (i + 1));
  const msg = throwsMsg(() => comp.parsePropertyRows([wide, []], 'CSV'));
  ok(msg.includes('欄15') && !msg.includes('欄16'), '實際欄位最多列前 15 個');
  ok(msg.includes('共 20 欄'), '超過時標示總欄數：' + msg);
}
{
  const msg = throwsMsg(() => comp.parseItemRows([[...I_BASE, '保管人'], ['I1', '滑鼠', '王小明']], '物品總表'));
  ok(msg.startsWith('物品總表缺少必填欄位: 保管地點'), '物品訊息：' + msg);
  ok(!msg.includes('存置地點'), '物品訊息不提別名（物品不套用）：' + msg);
  ok(msg.includes('檔案內的欄位:物品編號、物品名稱、保管人'), '物品訊息也列實際欄位');
}
{
  const msg = throwsMsg(() => comp.parsePropertyRows([['', '', ''], ['x']], 'CSV'));
  ok(msg.includes('沒有任何欄位名稱'), '第一列全空的訊息：' + msg);
}
{
  const msg = throwsMsg(() => comp.parsePropertyRows([P_BASE, ['A1', '電腦']], 'CSV'));
  ok(msg.includes('保管地點') && msg.includes('保管人'), '同時缺多欄');
  ok(msg.indexOf('保管地點') < msg.indexOf('保管人'), '缺漏欄依必填順序列出');
}

// ── ⑧ 解析結果與別名提示 ──
{
  const rows = [
    ['財產編號', '財產名稱', '存置地點(名稱)', '保管人(名稱)', '使用人(名稱)', '保管人(代號)'],
    ['A1', '電腦', 'B219', '王小明', '陳大華', 'K001'],
    ['A2', '螢幕', 'B220', '王小明', '', 'K001']
  ];
  const r = comp.parsePropertyRows(rows, '財產總表');
  eq(r.failures, [], '別名檔案無失敗列');
  eq(r.rows.map(x => [x.assetId, x.location, x.keeperName, x.userName]), [['A1', 'B219', '王小明', '陳大華'], ['A2', 'B220', '王小明', '王小明']], '別名欄位的值正確讀入；使用人空白仍回退保管人');
  eq(r.aliasNotes, [
    { source: '財產總表', alias: '存置地點(名稱)', standard: '保管地點' },
    { source: '財產總表', alias: '保管人(名稱)', standard: '保管人' },
    { source: '財產總表', alias: '使用人(名稱)', standard: '使用人' }
  ], '別名提示帶來源工作表');
}
{
  const r = comp.parsePropertyRows([[...P_BASE, '保管地點', '保管人', '使用人'], ['A1', '電腦', 'B219', '王小明', '陳大華']], 'CSV');
  eq(r.aliasNotes, [], '標準名檔案沒有別名提示');
  eq(r.rows[0].userName, '陳大華', '標準名檔案行為不變');
}
{
  const r = comp.parseItemRows([[...I_BASE, '保管人', '保管地點'], ['I1', '滑鼠', '王小明', 'B219']], '物品總表');
  eq(r.rows.length, 1, '物品標準名照常解析');
  eq(r.aliasNotes, [], '物品永遠沒有別名提示');
}

// ── ⑨ parseBatchFile 彙整 ──
{
  fakeWorkbook = {
    SheetNames: ['財產總表', '物品總表'],
    Sheets: {
      '財產總表': { rows: [[...P_BASE, '存置地點(名稱)', '保管人(名稱)'], ['A1', '電腦', 'B219', '王小明']] },
      '物品總表': { rows: [[...I_BASE, '保管人', '保管地點'], ['I1', '滑鼠', '陳大華', 'B220']] }
    }
  };
  const r = await comp.parseBatchFile({ name: 'a.xlsx', type: '' });
  eq(r.propertyRows.length, 1, 'Excel 財產列');
  eq(r.itemRows.length, 1, 'Excel 物品列');
  eq(r.aliasNotes.map(n => n.source + ':' + n.alias), ['財產總表:存置地點(名稱)', '財產總表:保管人(名稱)'], 'Excel 別名提示只來自財產');
}
{
  fakeWorkbook = {
    SheetNames: ['財產'],
    Sheets: { '財產': { rows: [[...P_BASE, '存置地點', '保管人'], ['A1', '電腦', 'B219', '王小明']] } }
  };
  const r = await comp.parseBatchFile({ name: 'a.xlsx', type: '' });
  eq(r.itemRows, [], '只有財產工作表時物品為空');
  eq(r.aliasNotes.map(n => n.alias), ['存置地點'], '只有財產工作表（自家匯出檔名稱）也能套用別名；標準名「保管人」不產生提示');
}
{
  fakeWorkbook = {
    SheetNames: ['物品總表'],
    Sheets: { '物品總表': { rows: [[...I_BASE, '保管人(名稱)', '存置地點(名稱)'], ['I1', '滑鼠', '王小明', 'B219']] } }
  };
  let msg = '';
  try { await comp.parseBatchFile({ name: 'a.xlsx', type: '' }); } catch (e) { msg = e.message; }
  ok(msg.startsWith('物品總表缺少必填欄位'), 'Excel 物品用別名仍會被擋：' + msg);
}
{
  fakeWorkbook = {
    SheetNames: ['Sheet1'],
    Sheets: { 'Sheet1': { rows: [[...P_BASE, '存置地點(名稱)', '保管人(名稱)'], ['A1', '電腦', 'B219', '王小明']] } }
  };
  const r = await comp.parseBatchFile({ name: 'a.csv', type: 'text/csv' });
  eq(r.propertyRows.length, 1, 'CSV 財產列');
  eq(r.aliasNotes.map(n => n.source), ['CSV', 'CSV'], 'CSV 別名提示來源為 CSV');
  comp.assetType = 'item';
  let itemMsg = '';
  try { await comp.parseBatchFile({ name: 'a.csv', type: 'text/csv' }); } catch (e) { itemMsg = e.message; }
  ok(itemMsg.startsWith('CSV缺少必填欄位'), 'CSV 物品用別名仍會被擋：' + itemMsg);
  comp.assetType = 'property';
}

// ── ⑩ markup 繫結與說明文件 ──
{
  ok(/headerAliasNotes:\s*\[\]/.test(html), '元件宣告 headerAliasNotes 初始值');
  eq((html.match(/this\.headerAliasNotes\s*=\s*\[\]/g) || []).length, 2, '兩個流程解析前都先清空提示');
  const assigns = html.match(/self\.headerAliasNotes\s*=\s*parsedResult\.aliasNotes/g) || [];
  eq(assigns.length, 2, '匯入預覽與批次報廢比對兩個流程都帶入提示');
  ok(/x-show="previewData && headerAliasNotes\.length > 0"/.test(html), '提示僅在有預覽且有別名時顯示');
  ok(/x-text="headerAliasText"/.test(html), '提示文字繫結');
  ok(!/previewData\.headerAliasNotes|previewData\.aliasNotes/.test(html), '別名提示不混進 previewData（會原封送到 commitAssetsBatch）');
  ok(html.includes('支援的欄位名稱（順序不限，第一列為表頭）'), '說明表標題');
  ok(html.includes('也接受'), '說明表有「也接受」欄');
  ok(!html.includes('欄位順序需與匯出格式一致'), '說明視窗已移除過時的「欄位順序」描述');
  const md = fs.readFileSync(path.join(ROOT, 'batchimport.md'), 'utf8');
  ok(!md.includes('欄位順序需與匯出格式一致'), 'batchimport.md 已移除過時的「欄位順序」描述');
  ok(md.includes('存置地點(名稱)'), 'batchimport.md 記載財產別名');
}

console.log('✅ 批次匯入欄位別名：' + passed + ' 項通過');
