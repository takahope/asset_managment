// 待辦卡片顯示規則測試（2026-10-19）：使用者視角隱藏兩張「待列印」卡，待辦總數不計入
// 自 alpine_store.html / alpine_views.html 擷取實際程式碼，以 vm 執行並 stub Alpine store。
// 執行：node scripts/test_todo_card_visibility.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const storeHtml = fs.readFileSync(path.join(ROOT, 'alpine_store.html'), 'utf8');
const viewsHtml = fs.readFileSync(path.join(ROOT, 'alpine_views.html'), 'utf8');

// 擷取 store 成員（12 格縮排的屬性，至同縮排的結尾 `},`）
function extractMember(src, head) {
  const start = src.indexOf(head);
  assert.ok(start !== -1, '找不到 alpine_store.html 中的 ' + head);
  const end = src.indexOf('\n            },', start);
  assert.ok(end !== -1, '找不到 ' + head + ' 的結尾');
  return src.slice(start, end + '\n            },'.length);
}
const members = [
  extractMember(storeHtml, 'get isAdminView()'),
  extractMember(storeHtml, 'get canSeePrintTodo()'),
  extractMember(storeHtml, 'applyPrintTodoUserVisible: function'),
  extractMember(storeHtml, 'isTodoCardVisible: function'),
  extractMember(storeHtml, 'get sidebarPendingTotal()'),
  extractMember(storeHtml, 'showSuccessPrompt: function')
].join('\n');

const comp = viewsHtml.match(/Alpine\.data\('dashboardCards'[\s\S]*?\n    \}\);\n/);
assert.ok(comp, '找不到 dashboardCards 元件註冊程式碼');

const context = {};
vm.createContext(context);
// cardCounts 以一般屬性 stub（其計算邏輯不在本測試範圍）
vm.runInContext('this.makeStore = function (cardCounts) { return {\n'
  + 'isAdmin: false, viewMode: "user", cardCounts: cardCounts,\n' + members + '\n}; };', context);

let store;
const registry = {};
context.Alpine = {
  data: (name, factory) => { registry[name] = factory; },
  store: () => store
};
vm.runInContext(comp[0], context);
assert.strictEqual(typeof registry.dashboardCards, 'function', 'dashboardCards 已註冊');

const ALL_IDS = 'transferring|pending|lent|scrapPending|transferPending|inventory|locationError';
const USER_IDS = 'transferring|pending|lent|inventory|locationError';
const counts = { transferring: 1, pending: 2, lent: 4, scrapPending: 8, transferPending: 16, inventory: 32, locationError: 64 };

function setup(view, cardCounts) {
  store = context.makeStore(cardCounts);
  store.isAdmin = view === 'admin';
  store.viewMode = view === 'admin' ? 'admin' : 'user';
  const cards = registry.dashboardCards();
  const visibleIds = () => cards.visibleCards.map(c => c.id).join('|');
  return { store, cards, visibleIds };
}

let passed = 0;
function check(fn, name) { fn(); passed++; console.log('  ✓ ' + name); }

check(() => {
  const { cards, visibleIds } = setup('user', counts);
  assert.strictEqual(cards.cards.length, 7, '卡片定義仍保留 7 張');
  assert.strictEqual(visibleIds(), USER_IDS);
}, '使用者視角：可見 5 張卡、不含兩張待列印卡、順序不變');

check(() => {
  const { store } = setup('user', counts);
  assert.strictEqual(store.sidebarPendingTotal, 1 + 2 + 4 + 32 + 64);
}, '使用者視角：待辦總數不計兩張待列印卡（其數字非 0）');

check(() => {
  const { visibleIds } = setup('admin', counts);
  assert.strictEqual(visibleIds(), ALL_IDS);
}, '管理員視角：可見 7 張卡、順序不變');

check(() => {
  const { store } = setup('admin', counts);
  assert.strictEqual(store.sidebarPendingTotal, 127);
}, '管理員視角：待辦總數為 7 張總和');

check(() => {
  const { store, visibleIds } = setup('admin', counts);
  store.viewMode = 'user';
  assert.strictEqual(visibleIds(), USER_IDS);
  assert.strictEqual(store.sidebarPendingTotal, 103);
  store.viewMode = 'admin';
  assert.strictEqual(visibleIds(), ALL_IDS);
  assert.strictEqual(store.sidebarPendingTotal, 127);
}, '視角切換：清單與總數隨之改變並可恢復');

check(() => {
  const sparse = { transferring: undefined, pending: null, lent: 3, scrapPending: null, transferPending: undefined, inventory: 5 };
  assert.strictEqual(setup('admin', sparse).store.sidebarPendingTotal, 8);
  assert.strictEqual(setup('user', sparse).store.sidebarPendingTotal, 8);
}, '數字缺值（undefined／null）視為 0');

check(() => {
  const extended = Object.assign({}, counts, { newCard: 128 });
  assert.strictEqual(setup('admin', extended).store.sidebarPendingTotal, 255);
  assert.strictEqual(setup('user', extended).store.sidebarPendingTotal, 231);
}, 'cardCounts 新增的卡片 key（預設可見）自動計入待辦總數');

check(() => {
  const { store } = setup('user', counts);
  store.showSuccessPrompt({ actionType: 'TRANSFER', requiresPrint: true });
  assert.strictEqual(store.successPromptData.requiresPrint, false);
}, '使用者視角：成功提示不顯示「前往列印申請單」');

check(() => {
  const { store } = setup('admin', counts);
  store.showSuccessPrompt({ actionType: 'SCRAP', requiresPrint: true });
  assert.strictEqual(store.successPromptData.requiresPrint, true);
  store.showSuccessPrompt({ actionType: 'SCRAP' });
  assert.strictEqual(store.successPromptData.requiresPrint, false);
}, '管理員視角：成功提示依 requiresPrint 顯示列印按鈕');

// ---------- 2026-11-27 待列印卡片可見開關 ----------
check(() => {
  const { store, visibleIds } = setup('user', counts);
  store.printTodoUserVisible = false;
  assert.strictEqual(visibleIds(), USER_IDS);
  assert.strictEqual(store.sidebarPendingTotal, 103);
}, 'T-off 開關關閉：一般使用者仍隱藏兩張待列印卡');

check(() => {
  const { store, visibleIds } = setup('user', counts);
  store.printTodoUserVisible = true;
  assert.strictEqual(visibleIds(), ALL_IDS);
  assert.strictEqual(store.sidebarPendingTotal, 127);
}, 'T-on 開關開啟：一般使用者可見 7 張卡並計入待辦總數');

check(() => {
  const { store, visibleIds } = setup('admin', counts);
  store.viewMode = 'user';
  store.printTodoUserVisible = false;
  assert.strictEqual(visibleIds(), USER_IDS);
  store.printTodoUserVisible = true;
  assert.strictEqual(visibleIds(), ALL_IDS);
}, 'T-admin-userview 管理員使用者視角依開關決定');

check(() => {
  const { store, visibleIds } = setup('user', counts);
  assert.strictEqual(store.printTodoUserVisible, undefined);
  assert.strictEqual(visibleIds(), USER_IDS);
}, 'T-undefined 旗標缺值視為關閉');

check(() => {
  const { store } = setup('user', counts);
  store.printTodoUserVisible = true;
  store.showSuccessPrompt({ actionType: 'TRANSFER', requiresPrint: true });
  assert.strictEqual(store.successPromptData.requiresPrint, true);
}, 'T-prompt 開關開啟：一般使用者成功提示顯示「前往列印申請單」');

check(() => {
  const { store } = setup('user', counts);
  store.applyPrintTodoUserVisible(true);
  assert.strictEqual(store.isTodoCardVisible('scrapPending'), true);
  store.applyPrintTodoUserVisible(false);
  assert.strictEqual(store.isTodoCardVisible('transferPending'), false);
}, 'T-apply 設定儲存後即時套用');

const settingHtml = fs.readFileSync(path.join(ROOT, 'alpine_model_setting.html'), 'utf8');
const printHtml = fs.readFileSync(path.join(ROOT, 'alpine_modals_print.html'), 'utf8');
check(() => {
  assert.ok(settingHtml.includes('待列印卡片可見'), '設定頁開關標題');
  assert.ok(settingHtml.includes('@click="printTodoUserVisible = !printTodoUserVisible"'), '開關繫結');
  assert.ok(settingHtml.includes('printTodoUserVisible: self.printTodoUserVisible'), '儲存帶入');
  assert.ok(settingHtml.includes('self.printTodoUserVisible = !!settings.printTodoUserVisible'), '讀取設定');
  assert.ok(settingHtml.includes('self.$store.app.applyPrintTodoUserVisible(self.printTodoUserVisible)'), '儲存後套用');
  assert.ok(/x-show="\$store\.app\.isAdmin"[^>]*activeTab = 'byDate'|activeTab = 'byDate'[^>]*x-show="\$store\.app\.isAdmin"/.test(printHtml), '列印已報廢資產分頁僅管理員');
  assert.ok((storeHtml.match(/self\.printTodoUserVisible = !!\w+\.printTodoUserVisible;/g) || []).length >= 2, '首頁 core 與 bundle 皆套用旗標');
}, 'markup 與資料接線');

console.log('✅ 待辦卡片顯示規則：' + passed + ' 項通過');
