// 轉移財產彈窗「轉移模式」選項調整 Node 測試（spec 2026-11-27）
// 執行 alpine_modals_single.html／alpine_modals_batch.html 的實際 <script>，以 stub 取得 quickTransferModal／batchTransferModal 元件。
// 執行：node scripts/test_transfer_mode_options.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let passed = 0;
const check = (name, actual, expected) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(actual)), expected, name); passed++; };

function loadComponents(file) {
  const src = read(file).match(/<script>([\s\S]*?)<\/script>/)[1];
  const factories = {};
  const ctx = {
    window: { AppShared: { getAssetAliasLabel: () => '別名', getAssetAliasDisplay: () => '-' } },
    document: { addEventListener: (ev, cb) => { if (ev === 'alpine:init') cb(); } },
    Alpine: { data: (name, fn) => { factories[name] = fn; }, store: () => ({}) },
    console: { log() {}, warn() {}, error() {} }
  };
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  return { factories, ctx };
}

function instantiate(factories, ctx, name, store) {
  const comp = factories[name]();
  const watchers = {};
  const alerts = [];
  ctx.alert = msg => alerts.push(msg);
  ctx.confirm = () => true;
  comp.$store = { app: store };
  comp.$watch = (key, cb) => { watchers[key] = cb; };
  comp.$nextTick = cb => cb();
  if (typeof comp.init === 'function') comp.init();
  // 模擬 x-model 改選模式：寫入後觸發 watcher
  const setMode = mode => { comp.transferMode = mode; if (watchers.transferMode) watchers.transferMode(mode); };
  return { comp, alerts, setMode, watchers };
}

const options = {
  custodians: { 'cus@x.com': '駐管甲' }, keepers: { 'k@x.com': '保管乙' }, users: {}, labMembers: {}, locations: ['R1'], stationLocations: ['S1']
};
const FIELDS = ['changeLocation', 'changeKeeper', 'changeUser', 'newLocation', 'newKeeperEmail', 'newUserEmail',
  'infoOutTargetEmail', 'labType', 'labTargetEmail', 'custodianEmail', 'stationLocation'];
const CLEARED = { changeLocation: false, changeKeeper: false, changeUser: false, newLocation: '', newKeeperEmail: '', newUserEmail: '',
  infoOutTargetEmail: '', labType: 'personal', labTargetEmail: '', custodianEmail: '', stationLocation: '' };
const pick = c => Object.fromEntries(FIELDS.map(k => [k, c[k]]));
const dirty = c => Object.assign(c, { changeLocation: true, changeKeeper: true, changeUser: true, newLocation: 'R1', newKeeperEmail: 'k@x.com',
  newUserEmail: 'u@x.com', infoOutTargetEmail: 'io@x.com', labType: 'common', labTargetEmail: 'lab@x.com', custodianEmail: 'cus@x.com', stationLocation: 'S1' });

const cases = [
  { file: 'alpine_modals_single.html', name: 'quickTransferModal', store: () => ({ transferOptions: options, selectedAsset: { assetId: 'P1', leaderEmail: 'o@x.com' }, handleQueueAction() { this.queued = true; } }) },
  { file: 'alpine_modals_batch.html', name: 'batchTransferModal', store: () => ({ transferOptions: options, batchActionAssetIds: ['P1'], allAssets: [{ assetId: 'P1', leaderEmail: 'o@x.com' }], handleQueueAction() { this.queued = true; }, handleBatchQueueAction() { this.queued = true; } }) }
];

for (const c of cases) {
  const { factories, ctx } = loadComponents(c.file);
  const tag = c.name;
  assert.ok(factories[c.name], '找不到元件 ' + c.name);

  { // 預設不選、未選送出提示
    const store = c.store();
    const { comp, alerts } = instantiate(factories, ctx, c.name, store);
    check(`${tag} 1 預設不預選模式`, comp.transferMode, '');
    comp.handleSubmit();
    check(`${tag} 2 未選模式送出提示`, alerts, ['請選擇轉移模式']);
    check(`${tag} 3 未選模式不送出`, !!store.queued, false);
  }
  { // 切換任何模式都清空所有模式欄位
    const { comp, setMode } = instantiate(factories, ctx, c.name, c.store());
    setMode('normal'); dirty(comp); setMode('lab');
    check(`${tag} 4 一般轉移 → 實驗組 清空`, pick(comp), CLEARED);
    dirty(comp); setMode('station');
    check(`${tag} 5 實驗組 → 駐站 清空`, pick(comp), CLEARED);
    dirty(comp); setMode('normal');
    check(`${tag} 6 駐站 → 一般轉移 清空`, pick(comp), CLEARED);
  }
  { // 摘要文字
    const { comp, setMode } = instantiate(factories, ctx, c.name, c.store());
    setMode('station'); comp.custodianEmail = 'cus@x.com'; comp.stationLocation = 'S1';
    check(`${tag} 7 駐站摘要`, comp.buildSummary(), '中心／駐站轉駐站｜駐管:駐管甲｜地點:S1');
  }
  { // 方法名稱不可與 Object.prototype 撞名（2026-10-02 searchSelect 事件）
    const comp = factories[c.name]();
    const clash = Object.keys(comp).filter(k => k in Object.prototype);
    check(`${tag} 8 無 Object.prototype 撞名`, clash, []);
  }

  // markup
  const html = read(c.file);
  const radioName = c.name === 'quickTransferModal' ? 'transferMode' : 'batchTransferMode';
  const order = [...html.matchAll(new RegExp(`name="${radioName}" value="([a-z_]+)"`, 'g'))].map(m => m[1]);
  check(`${tag} 9 選項順序（一般轉移在最後）`, order, ['info_out', 'lab', 'station', 'info', 'intake', 'normal']);
  check(`${tag} 10 駐站選項新文字`, html.includes('<span>中心轉給駐站、駐站轉給駐站</span>') && !html.includes('<span>中心轉給駐站</span>'), true);
  check(`${tag} 11 一般轉移灰色說明`, html.includes('（自選變更地點／保管人／使用人，較少使用）'), true);
  check(`${tag} 12 未選提示`, html.includes('<p x-show="!transferMode" class="mt-3 text-sm text-slate-400 transfer-mode-hint">請先選擇轉移模式</p>'), true);
  check(`${tag} 13 三個勾選仍只在一般轉移顯示`, html.includes(`<template x-if="transferMode === 'normal'">`), true);
}

console.log(`✅ 轉移模式選項：${passed} 項通過`);
