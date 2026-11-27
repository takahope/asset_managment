// 財產轉移歷程分頁：瀏覽器回歸測試（spec 2026-11-27）
// 以無頭 Chrome + 真實 Alpine 3.15.12 執行。頁面由 repo 實際程式碼組成：
// alpine_modals_print.html 的 <style>、<script>（含 transferPrintModal 與 TransferTimelineLogic）與彈窗 markup、css_tailwind.html；
// 後端 google.script.run 以 stub 取代。另檢查歷程分頁 markup 只用凍結 Tailwind 已收錄或具名的 class。
// 執行：node scripts/test_transfer_timeline_browser.mjs（無 google-chrome 或無法下載 Alpine 時略過瀏覽器部分）
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(ROOT, 'alpine_modals_print.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'css_tailwind.html'), 'utf8');

// ---------- 1. 凍結 Tailwind class 檢查 ----------
{
  const start = html.indexOf('<!-- 財產轉移歷程分頁（spec 2026-11-27） -->');
  const end = html.indexOf('<!-- /財產轉移歷程分頁 -->');
  assert.ok(start !== -1 && end > start, '找不到歷程分頁起訖註解');
  const block = html.slice(start, end);
  const classes = new Set();
  for (const m of block.matchAll(/\sclass="([^"]+)"/g)) m[1].split(/\s+/).filter(Boolean).forEach(c => classes.add(c));
  // :class 內的字串常值（略過 tlSortIcon('欄位') 等方法呼叫的參數，其回傳值另列於下）
  for (const m of block.matchAll(/:class="([^"]+)"/g)) {
    if (/^\s*tl[A-Za-z]+\(/.test(m[1])) continue;
    for (const q of m[1].matchAll(/'([^']+)'/g)) q[1].split(/\s+/).filter(Boolean).forEach(c => classes.add(c));
  }
  // tlSortIcon 回傳的 class（tlAssetBadge／tlRecordBadge 回傳 tl-badge*，屬具名 class）
  ['fa-sort', 'text-slate-300', 'fa-sort-up', 'text-purple-700', 'fa-sort-down'].forEach(c => classes.add(c));
  const reEscape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const selectorOf = c => '.' + c.replace(/[:/[\].%]/g, ch => '\\' + ch);
  const isPresent = c => new RegExp(reEscape(selectorOf(c)) + '(?=[\\s{,:>.\\[])').test(css);
  const named = c => c.startsWith('fa') || c.startsWith('tl-') || c.startsWith('transfer-') || c.startsWith('print-modal-');
  const missing = [...classes].filter(c => !named(c) && !isPresent(c));
  assert.deepStrictEqual(missing, [], '凍結 Tailwind 未收錄：' + missing.join(' '));
  console.log(`✅ 歷程分頁 ${classes.size} 個 class 皆可用`);
}

// ---------- 2. 瀏覽器 ----------
const WORK = path.join(os.tmpdir(), 'transfer-timeline-browser-test');
fs.mkdirSync(WORK, { recursive: true });
function which(cmd) { try { return execFileSync('which', [cmd], { encoding: 'utf8' }).trim(); } catch (e) { return ''; } }
const chrome = which('google-chrome') || which('chromium') || which('chromium-browser');
if (!chrome) { console.log('⏭️  略過瀏覽器測試：找不到 google-chrome / chromium'); process.exit(0); }
const alpinePath = path.join(WORK, 'alpine-3.15.12.js');
for (const dir of ['search-select-browser-test', 'cancel-scrap-detail-browser-test']) {
  const shared = path.join(os.tmpdir(), dir, 'alpine-3.15.12.js');
  if (!fs.existsSync(alpinePath) && fs.existsSync(shared)) fs.copyFileSync(shared, alpinePath);
}
if (!fs.existsSync(alpinePath)) {
  try { execFileSync('curl', ['-sS', '-m', '30', '-o', alpinePath, 'https://cdn.jsdelivr.net/npm/alpinejs@3.15.12/dist/cdn.min.js']); }
  catch (e) { console.log('⏭️  略過瀏覽器測試：無法下載 Alpine 3.15.12'); process.exit(0); }
}

const styleBlock = html.match(/<style>[\s\S]*?<\/style>/)[0];
const scriptBlock = html.match(/<script>[\s\S]*?<\/script>/)[0];
const tplStart = html.indexOf(`<template x-if="$store.app.activeModal === 'transferPrint'">`);
assert.ok(tplStart !== -1, '找不到 transferPrint markup');
const tplEnd = html.indexOf('\n</template>\n', tplStart);
const modalMarkup = html.slice(tplStart, tplEnd + '\n</template>'.length);

// 無頭模式不產生畫格，CSS transition 不會走完；測試頁關閉 transition 以讀取最終樣式
const page = `<!doctype html><html><head><meta charset="utf-8">${css}${styleBlock}<style>*{transition:none !important}</style>
<script>
window.__issues = [];
window.addEventListener('error', e => window.__issues.push('ERROR: ' + e.message));
console.error = function () { window.__issues.push('console.error: ' + Array.from(arguments).map(String).join(' ')); };
console.warn = function () { window.__issues.push('console.warn: ' + Array.from(arguments).map(String).join(' ')); };
window.AppShared = { getAssetAliasValue: a => a.assetAlias || '', getAssetAliasDisplay: a => a.assetAlias || '-', getOperationManualSrcDoc: () => '' };
// 假資料：55 筆財產（第 1 筆含不連續、已取消、待接收），3 筆非消耗品
function rec(seq, status, o) { return Object.assign({ seq: seq, appId: 'APP' + seq, appTime: '2026/01/0' + seq + ' 10:00', appTimeMs: seq, reviewTime: '', status: status,
  transferType: '保管人', proxyLabel: '', oldKeeper: '', newKeeper: '', oldUser: '', newUser: '', oldLocation: '', newLocation: '', applicantName: '甲', approverName: '', docUrl: '' }, o); }
function asset(i, cat) {
  // 第 1 筆：偶數已列印（有 R 欄連結）、奇數待列印；i%5===4 再加一筆已退回作為最新一筆
  var records = [rec(1, '已完成', { oldKeeper: '甲', newKeeper: '乙', oldLocation: 'R1', newLocation: 'R2', docUrl: i % 2 === 0 ? 'https://doc/1' : '', approverName: '乙' })];
  if (i > 0 && i % 5 === 4) records.push(rec(2, '已退回', { oldKeeper: '乙', newKeeper: '丙', oldLocation: 'R2', newLocation: 'R2' }));
  if (i === 0) records = records.concat([
    rec(2, '已取消', { oldKeeper: '乙', newKeeper: '丙', oldLocation: 'R2', newLocation: 'R2' }),
    rec(3, '已完成', { oldKeeper: '丁', newKeeper: '戊', oldLocation: 'R2', newLocation: 'R3', transferType: '【同組代理】保管人+地點（原保管人：丁，申請人：甲）', proxyLabel: '同組代理' }),
    rec(4, '待接收', { oldKeeper: '戊', newKeeper: '己', oldLocation: 'R3', newLocation: 'R3', applicantName: '李大華' })
  ]);
  return { assetId: cat + i, assetName: (cat === 'P' ? '筆電' : '椅子') + i, assetAlias: '', modelBrand: '', currentKeeper: '乙', currentUser: '', currentLocation: 'R2',
    isUploaded: i % 2 === 1, latestAppTime: '2026/01/0' + records.length + ' 10:00', latestAppTimeMs: 1000 - i, records: records };
}
window.__calls = [];
window.__data = { '財產': Array.from({ length: 55 }, (_, i) => asset(i, 'P')), '非消耗品': Array.from({ length: 3 }, (_, i) => asset(i, 'I')) };
window.google = { script: { run: (function () {
  function runner() {
    var r = { _s: null, _f: null };
    r.withSuccessHandler = function (f) { r._s = f; return r; };
    r.withFailureHandler = function (f) { r._f = f; return r; };
    r.getTransferTimelines = function (cat, force) { window.__calls.push([cat, force]); var s = r._s; setTimeout(function () { s({ assets: JSON.parse(JSON.stringify(window.__data[cat])), generatedAt: 'x' }); }, 30); };
    r.getTransferDocHistory = function () { var s = r._s; setTimeout(function () { s([]); }, 10); };
    return r;
  }
  return { withSuccessHandler: function (f) { return runner().withSuccessHandler(f); } };
})() } };
document.addEventListener('alpine:init', function () {
  Alpine.store('app', { activeModal: 'transferPrint', transferPendingDetails: { property: [], nonConsumables: [] }, isLoadingTransferDetails: false,
    webAppUrl: '', viewMode: 'admin', closeTransferPrintModal: function () { this.activeModal = null; } });
});
</script>
${scriptBlock}
<script defer src="${alpinePath}"></script>
</head><body>
<div x-data>
${modalMarkup}
</div>
<pre id="out"></pre>
<script>
document.addEventListener('alpine:initialized', () => setTimeout(run, 50));
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const wait = ms => new Promise(r => setTimeout(r, ms));
async function waitFor(cond, ms) { for (let t = 0; t < ms; t += 10) { if (cond()) return true; await wait(10); } return cond(); }
const visible = el => !!el && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
const byText = (sel, txt) => $$(sel).find(e => e.textContent.trim().includes(txt));
const rowIds = () => $$('.tl-asset-row').map(tr => tr.children[1].textContent.trim());
async function run() {
  const r = {};
  try {
    byText('button', '財產轉移歷程').click();
    await waitFor(() => $$('.tl-asset-row').length > 0, 2000); await wait(30);
    r.load = { calls: window.__calls.slice(), rows: $$('.tl-asset-row').length, first: rowIds()[0], pager: $('.tl-pager-page').textContent.trim(),
      info: $('.tl-pager-info').textContent.trim(), closeVisible: $$('button').filter(b => b.textContent.trim() === '關閉').some(visible) };

    $('.tl-pager-next').click(); await wait(50);
    r.page2 = { rows: $$('.tl-asset-row').length, pager: $('.tl-pager-page').textContent.trim(), nextDisabled: $('.tl-pager-next').disabled };
    $('.tl-pager-prev').click(); await wait(50);

    $$('.tl-asset-row')[0].click(); await wait(30); $$('.tl-asset-row')[1].click(); await wait(50);
    const steps = $$('.tl-detail-row')[0].querySelectorAll('.tl-step');
    const warn = Array.from(steps).map(s => { const w = s.querySelector('.tl-warn'); return visible(w) ? w.textContent.trim() : ''; });
    r.expand = { details: $$('.tl-detail-row').length, steps: steps.length, warn: warn,
      cancelledStrike: getComputedStyle(steps[1].querySelector('.tl-step-fields')).textDecorationLine,
      pendingBorder: getComputedStyle(steps[3].querySelector('.tl-new')).borderTopStyle,
      pendingNote: visible(Array.from(steps[3].querySelectorAll('.tl-step-note')).find(n => n.textContent.includes('尚未接收'))),
      proxy: visible(steps[2].querySelector('.tl-proxy')) ? steps[2].querySelector('.tl-proxy').textContent.trim() : '',
      type: steps[2].querySelector('.tl-type').textContent.trim(),
      applicant: steps[3].querySelector('.tl-step-people b').textContent.trim(),
      changedWeight: getComputedStyle(steps[0].querySelector('.tl-new--changed')).fontWeight,
      userHidden: !visible(Array.from(steps[0].querySelectorAll('.tl-field')).find(f => f.textContent.includes('使用人'))),
      docLink: visible(steps[0].querySelector('.tl-doc-link')),
      stepBadges: Array.from(steps).map(s => s.querySelector('.tl-step-head .tl-badge').textContent.trim()),
      latestWeight: getComputedStyle(steps[3].querySelector('.tl-step-head .tl-badge')).fontWeight,
      otherWeight: getComputedStyle(steps[0].querySelector('.tl-step-head .tl-badge')).fontWeight };
    r.rowBadges = $$('.tl-asset-row')[0].querySelectorAll('.tl-badge-list .tl-badge').length ? Array.from($$('.tl-asset-row')[0].querySelectorAll('.tl-badge-list .tl-badge')).map(b => b.textContent.trim()) : [];
    $$('.tl-asset-row')[0].click(); await wait(50);
    r.collapse = $$('.tl-detail-row').length;

    byText('.tl-filter-btn', '待接收').click(); await wait(50);
    r.filter = { rows: rowIds(), activeBg: getComputedStyle(byText('.tl-filter-btn', '待接收')).backgroundColor, activeClass: byText('.tl-filter-btn', '待接收').className,
      labels: $$('.tl-filter-btn').map(b => b.textContent.trim()) };
    byText('.tl-filter-btn', '已退回').click(); await wait(50);
    const retRow = $$('.tl-asset-row')[0];
    r.returned = { count: $$('.tl-asset-row').length, first: rowIds()[0], badges: Array.from(retRow.querySelectorAll('.tl-badge-list .tl-badge')).map(b => b.textContent.trim()),
      bg: getComputedStyle(retRow.querySelector('.tl-badge-list .tl-badge')).backgroundColor };
    byText('.tl-filter-btn', '全部').click(); await wait(30);
    const input = $('.tl-filter-group').closest('.print-modal-tab-body').querySelector('.transfer-search-input');
    input.value = '李大華'; input.dispatchEvent(new Event('input')); await wait(50);
    r.search = rowIds();
    input.value = 'zzz'; input.dispatchEvent(new Event('input')); await wait(50);
    r.noMatch = visible($('.tl-no-match'));
    input.value = ''; input.dispatchEvent(new Event('input')); await wait(50);

    byText('.transfer-sortable-th', '財產編號').click(); await wait(50);
    r.sortAsc = rowIds().slice(0, 3);
    byText('.transfer-sortable-th', '狀態').click(); await wait(50);
    r.sortStatus = $$('.tl-asset-row').map(tr => tr.querySelector('.tl-badge--latest').textContent.trim()).filter((v, i, a) => a.indexOf(v) === i);

    const radio = v => $$('input[name="transferCategoryTimeline"]').find(i => i.value === v);
    radio('非消耗品').click(); await waitFor(() => rowIds()[0] && rowIds()[0].startsWith('I'), 2000); await wait(30);
    r.items = { rows: $$('.tl-asset-row').length, calls: window.__calls.length };
    radio('財產').click(); await wait(80);
    r.cached = { calls: window.__calls.length, rows: $$('.tl-asset-row').length };
    byText('button', '查看歷史紀錄').click(); await wait(50); byText('button', '財產轉移歷程').click(); await wait(80);
    r.tabBack = window.__calls.length;
    byText('button', '重新整理').click(); await waitFor(() => window.__calls.length === 3, 1000); await wait(80);
    r.refresh = window.__calls.slice(-1)[0];
  } catch (e) { r.exception = e.message + ' @ ' + (e.stack || '').split('\\n')[1]; }
  r.issues = window.__issues;
  $('#out').textContent = JSON.stringify(r);
}
</script>
</body></html>`;
const pagePath = path.join(WORK, 'page.html');
fs.writeFileSync(pagePath, page);

let dom = '';
try {
  dom = execFileSync('timeout', ['60', chrome, '--headless=new', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
    '--window-size=1400,900', '--virtual-time-budget=15000', '--dump-dom', 'file://' + pagePath],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
} catch (e) { dom = e.stdout || ''; }
const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
assert.ok(m && m[1], '瀏覽器未產出結果（可能卡死）');
const r = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));

let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg + '\n' + JSON.stringify(r, null, 1)); n++; };
assert.strictEqual(r.exception, undefined, '執行中拋出例外：' + r.exception);
assert.deepStrictEqual(r.issues, [], 'Alpine／主控台出現警告或錯誤：\n' + (r.issues || []).join('\n'));
ok(JSON.stringify(r.load.calls) === JSON.stringify([['財產', false]]), '切到分頁才載入，以（財產, 非使用者視角）呼叫後端一次');
ok(r.load.rows === 50 && r.load.pager === '1 / 2' && r.load.info.includes('共 55 筆'), '第 1 頁 50 筆、共 2 頁');
ok(r.load.first === 'P0', '預設依最近申請時間新到舊');
ok(r.load.closeVisible, '頁尾顯示「關閉」');
ok(r.page2.rows === 5 && r.page2.pager === '2 / 2' && r.page2.nextDisabled, '下一頁：第 2 頁 5 筆，下一頁停用');
ok(r.expand.details === 2 && r.expand.steps === 4, '可同時展開多筆，時間軸列出全部 4 筆紀錄');
ok(r.expand.warn[0] === '' && r.expand.warn[1] === '' && r.expand.warn[2].includes('保管人') && r.expand.warn[3] === '', '不連續只標在略過已取消後與上一筆已完成不符的紀錄');
ok(r.expand.cancelledStrike === 'line-through', '已取消紀錄刪除線');
ok(r.expand.pendingBorder === 'dashed' && r.expand.pendingNote, '待接收：新值虛線框並標「尚未接收」');
ok(r.expand.proxy === '同組代理' && r.expand.type === '保管人+地點', '代理標籤與去除註記後的轉移類型');
ok(r.expand.applicant === '李大華', '顯示申請人');
ok(Number(r.expand.changedWeight) >= 700, '有變動欄位標色加粗');
ok(r.expand.userHidden, '使用人皆空白時不顯示使用人欄');
ok(r.expand.docLink, '有文件時顯示「開啟文件」');
ok(r.collapse === 1, '再點一次收合');
ok(r.filter.rows.length === 1 && r.filter.rows[0] === 'P0' && r.filter.activeBg === 'rgb(147, 51, 234)', '狀態篩選「待接收」並套用具名 CSS');
ok(r.filter.labels.join('|') === '全部（55）|待接收（1）|待列印（22）|已列印（21）|已退回（11）|已取消（0）', '六顆篩選鈕依最新狀態顯示財產數');
ok(JSON.stringify(r.rowBadges) === JSON.stringify(['＊待接收1', '待列印1', '已列印1', '已取消1']), '狀態欄：＊最新狀態排第一，其餘依序附筆數');
ok(JSON.stringify(r.expand.stepBadges) === JSON.stringify(['已列印', '已取消', '待列印', '＊待接收']), '時間軸：已完成依 R 欄拆成已列印／待列印，最新一筆加＊');
ok(Number(r.expand.latestWeight) >= 700 && Number(r.expand.otherWeight) < 700, '最新一筆標籤加粗，其餘不加粗');
ok(r.returned.count === 11 && r.returned.first === 'P4' && JSON.stringify(r.returned.badges) === JSON.stringify(['＊已退回1', '已列印1']), '篩選已退回：最新一筆為退回者，顯示「＊已退回1」');
ok(r.returned.bg === 'rgb(255, 228, 230)', '已退回標籤為淡紅色');
ok(JSON.stringify(r.sortStatus) === JSON.stringify(['＊待接收1', '＊待列印1', '＊已列印1', '＊已退回1']), '狀態表頭排序依最新狀態順序');
ok(r.search.length === 1 && r.search[0] === 'P0', '搜尋涵蓋歷程申請人');
ok(r.noMatch, '查無符合時顯示提示');
ok(r.sortAsc.join(',') === 'P0,P1,P2', '表頭排序（財產編號數字排序）');
ok(r.items.rows === 3 && r.items.calls === 2, '切換非消耗品載入該類別');
ok(r.cached.calls === 2 && r.cached.rows === 50, '切回財產使用快取，不再呼叫後端');
ok(r.tabBack === 2, '切換分頁再回來不重新載入');
ok(JSON.stringify(r.refresh) === JSON.stringify(['財產', false]), '重新整理強制重新載入');
console.log('✅ 財產轉移歷程瀏覽器回歸測試：' + n + ' 項通過');
