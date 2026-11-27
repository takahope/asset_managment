// 轉移財產彈窗「轉移模式」選項：瀏覽器回歸測試（spec 2026-11-27）
// 無頭 Chrome + 真實 Alpine 3.15.12。頁面由 repo 實際程式碼組成：alpine_modals_single.html／alpine_modals_batch.html
// 的 <script> 與轉移彈窗 markup、alpine_store.html 的 filterSelectOptions/searchSelect、css_tailwind.html；store 以 stub 取代。
// 執行：node scripts/test_transfer_mode_options_browser.mjs（無 google-chrome 或無法下載 Alpine 時略過）
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const WORK = path.join(os.tmpdir(), 'transfer-mode-options-browser-test');
fs.mkdirSync(WORK, { recursive: true });
function which(cmd) { try { return execFileSync('which', [cmd], { encoding: 'utf8' }).trim(); } catch (e) { return ''; } }
const chrome = which('google-chrome') || which('chromium') || which('chromium-browser');
if (!chrome) { console.log('⏭️  略過：找不到 google-chrome / chromium'); process.exit(0); }
const alpinePath = path.join(WORK, 'alpine-3.15.12.js');
for (const dir of ['search-select-browser-test', 'cancel-scrap-detail-browser-test', 'transfer-timeline-browser-test']) {
  const shared = path.join(os.tmpdir(), dir, 'alpine-3.15.12.js');
  if (!fs.existsSync(alpinePath) && fs.existsSync(shared)) fs.copyFileSync(shared, alpinePath);
}
if (!fs.existsSync(alpinePath)) {
  try { execFileSync('curl', ['-sS', '-m', '30', '-o', alpinePath, 'https://cdn.jsdelivr.net/npm/alpinejs@3.15.12/dist/cdn.min.js']); }
  catch (e) { console.log('⏭️  略過：無法下載 Alpine 3.15.12'); process.exit(0); }
}

const css = read('css_tailwind.html');
const store = read('alpine_store.html');
const fso = store.match(/    var filterSelectOptions = function[\s\S]*?\n    };\n/)[0];
const searchSelect = store.match(/    document\.addEventListener\('alpine:init', function \(\) \{\n        Alpine\.data\('searchSelect'[\s\S]*?\n    \}\);\n/)[0];
function part(file, head) {
  const src = read(file);
  const script = src.match(/<script>[\s\S]*?<\/script>/)[0];
  const start = src.indexOf(head);
  assert.ok(start !== -1, '找不到 ' + head);
  const end = src.indexOf('\n</template>\n', start);
  return { script, markup: src.slice(start, end + '\n</template>'.length) };
}
const single = part('alpine_modals_single.html', `<template x-if="$store.app.quickActionModalType === 'transfer'`);
const batch = part('alpine_modals_batch.html', `<template x-if="$store.app.batchModalType === 'transfer'`);

const page = `<!doctype html><html><head><meta charset="utf-8">${css}
<script>
window.__issues = []; window.__alerts = [];
window.addEventListener('error', e => window.__issues.push('ERROR: ' + e.message));
console.error = function () { window.__issues.push('console.error: ' + Array.from(arguments).map(String).join(' ')); };
console.warn = function () { window.__issues.push('console.warn: ' + Array.from(arguments).map(String).join(' ')); };
window.alert = m => window.__alerts.push(m);
window.requestAnimationFrame = function (cb) { return setTimeout(function () { cb(performance.now()); }, 16); };
window.AppShared = { getAssetAliasLabel: () => '別名', getAssetAliasDisplay: () => '-' };
(function () {
${fso}
${searchSelect}
})();
document.addEventListener('alpine:init', function () {
  Alpine.store('app', {
    quickActionModalType: 'transfer', batchModalType: null, hasActiveInventory: false, isAdvancedMode: true,
    selectedAsset: { assetId: 'P1', assetName: '筆電', leaderEmail: 'o@x.com', userEmail: '' },
    batchActionAssetIds: ['P1'], allAssets: [{ assetId: 'P1', assetName: '筆電', leaderEmail: 'o@x.com' }],
    transferOptions: { custodians: { 'cus@x.com': '駐管甲' }, infoCustodian: 'ic@x.com', intakeCustodian: 'in@x.com',
      keepers: { 'k@x.com': '保管乙' }, users: { 'u@x.com': '使用丙' }, labMembers: {}, locations: ['R1', 'R2'], stationLocations: ['S1'] },
    isAssetProcessing: () => false, handleCloseQuickActionModal() { this.quickActionModalType = null; },
    handleCloseBatchModal() { this.batchModalType = null; }, handleQueueAction() { window.__queued = true; }
  });
});
</script>
${single.script}
${batch.script}
<script defer src="${alpinePath}"></script>
</head><body>
<div x-data>
${single.markup}
${batch.markup}
</div>
<pre id="out"></pre>
<script>
document.addEventListener('alpine:initialized', () => setTimeout(run, 50));
const $$ = s => Array.from(document.querySelectorAll(s));
const wait = ms => new Promise(r => setTimeout(r, ms));
const visible = el => !!el && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
function inspect(radioName) {
  const radios = $$('input[name="' + radioName + '"]');
  const labelOf = v => { const r = radios.find(x => x.value === v); return r ? r.closest('label').textContent.replace(/\\s+/g, '') : ''; };
  const checkboxLabels = () => $$('input[type="checkbox"]').filter(visible).map(c => c.closest('label').textContent.trim());
  const hint = () => $$('.transfer-mode-hint').find(visible);
  return { radios, labelOf, checkboxLabels, hint };
}
async function checkModal(radioName) {
  const r = {};
  const m = inspect(radioName);
  r.order = m.radios.map(x => x.value);
  r.checked = m.radios.filter(x => x.checked).map(x => x.value);
  r.station = m.labelOf('station');
  r.normal = m.labelOf('normal');
  r.hintVisible = !!m.hint();
  r.hintColor = m.hint() ? getComputedStyle(m.hint()).color : '';
  r.boxesInitial = m.checkboxLabels();
  window.__alerts = []; window.__queued = false;
  const submit = $$('button').filter(visible).find(b => b.getAttribute('@click') === 'handleSubmit()');
  r.submitFound = !!submit;
  if (submit) submit.click();
  await wait(30);
  r.alerts = window.__alerts.slice(); r.queued = !!window.__queued;
  m.radios.find(x => x.value === 'normal').click(); await wait(60);
  r.boxesNormal = m.checkboxLabels(); r.hintAfter = !!m.hint();
  $$('input[type="checkbox"]').filter(visible)[0].click(); await wait(40);
  m.radios.find(x => x.value === 'lab').click(); await wait(60);
  r.boxesLab = m.checkboxLabels();
  m.radios.find(x => x.value === 'normal').click(); await wait(60);
  r.boxesReset = $$('input[type="checkbox"]').filter(visible).map(c => c.checked);
  return r;
}
async function run() {
  const out = {};
  try {
    await wait(50);
    out.single = await checkModal('transferMode');
    Alpine.store('app').quickActionModalType = null; await wait(50);
    Alpine.store('app').batchModalType = 'transfer'; await wait(100);
    out.batch = await checkModal('batchTransferMode');
  } catch (e) { out.exception = e.message + ' @ ' + (e.stack || '').split('\\n')[1]; }
  out.issues = window.__issues;
  document.getElementById('out').textContent = JSON.stringify(out);
}
</script>
</body></html>`;
const pagePath = path.join(WORK, 'page.html');
fs.writeFileSync(pagePath, page);

let dom = '';
try {
  dom = execFileSync('timeout', ['60', chrome, '--headless=new', '--disable-gpu', '--no-sandbox', '--allow-file-access-from-files',
    '--window-size=1200,1000', '--virtual-time-budget=12000', '--dump-dom', 'file://' + pagePath],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
} catch (e) { dom = e.stdout || ''; }
const mm = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
assert.ok(mm && mm[1], '瀏覽器未產出結果（可能卡死）');
const r = JSON.parse(mm[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));

let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg + '\n' + JSON.stringify(r, null, 1)); n++; };
assert.strictEqual(r.exception, undefined, '執行中拋出例外：' + r.exception);
assert.deepStrictEqual(r.issues, [], 'Alpine／主控台出現警告或錯誤：\n' + (r.issues || []).join('\n'));
for (const key of ['single', 'batch']) {
  const x = r[key];
  const tag = key === 'single' ? '單筆' : '批次';
  ok(x.order.join(',') === 'info_out,lab,station,info,intake,normal', tag + '：選項順序，一般轉移在最下方');
  ok(x.checked.length === 0, tag + '：預設不選任何模式');
  ok(x.station === '中心轉給駐站、駐站轉給駐站', tag + '：駐站選項新文字');
  ok(x.normal === '一般轉移（自選變更地點／保管人／使用人，較少使用）', tag + '：一般轉移附灰色說明');
  ok(x.hintVisible && x.hintColor === 'rgb(148, 163, 184)', tag + '：未選時顯示灰色「請先選擇轉移模式」');
  ok(x.boxesInitial.length === 0, tag + '：未選時不顯示三個變更勾選');
  ok(x.submitFound && x.alerts.join() === '請選擇轉移模式' && !x.queued, tag + '：未選就送出提示且不送出');
  ok(x.boxesNormal.join(',') === '變更地點,變更保管人,變更使用人' && !x.hintAfter, tag + '：選一般轉移才出現三個勾選，提示消失');
  ok(x.boxesLab.length === 0, tag + '：改選其他模式時三個勾選隱藏');
  ok(x.boxesReset.length === 3 && x.boxesReset.every(c => c === false), tag + '：切回一般轉移時勾選已清空');
}
console.log('✅ 轉移模式選項瀏覽器回歸測試：' + n + ' 項通過');
