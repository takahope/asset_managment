// 財產轉移歷程分頁 Node 測試（spec 2026-11-27）
// 後端：以 vm 載入 transfer_timeline.js + transfer_applicant_label.js，GAS 服務以 stub 取代。
// 前端：擷取 alpine_modals_print.html 的 <transfer-timeline-logic> 區段。
// 執行：node scripts/test_transfer_timeline.mjs
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let passed = 0;
const plain = v => JSON.parse(JSON.stringify(v)); // vm 跨 realm 物件先轉成本 realm
const check = (name, actual, expected) => { assert.deepStrictEqual(plain(actual), expected, name); passed++; };
const ok = (name, cond) => { assert.ok(cond, name); passed++; };

// ---------- 後端 ----------
const AL = {
  AL_APP_ID_COLUMN_INDEX: 1, AL_APP_TIME_COLUMN_INDEX: 2, AL_ASSET_ID_COLUMN_INDEX: 3,
  AL_OLD_LEADER_COLUMN_INDEX: 4, AL_OLD_LOCATION_COLUMN_INDEX: 5, AL_NEW_LEADER_COLUMN_INDEX: 6,
  AL_NEW_LOCATION_COLUMN_INDEX: 7, AL_STATUS_COLUMN_INDEX: 8, AL_NEW_LEADER_EMAIL_COLUMN_INDEX: 9,
  AL_REVIEW_TIME_COLUMN_INDEX: 10, AL_OLD_USER_COLUMN_INDEX: 12, AL_NEW_USER_COLUMN_INDEX: 13,
  AL_TRANSFER_TYPE_COLUMN_INDEX: 15, AL_APPROVER_EMAIL_COLUMN_INDEX: 16, AL_APPLICANT_EMAIL_COLUMN_INDEX: 17,
  AL_DOC_URL_COLUMN_INDEX: 18
};
const logRow = o => {
  const r = new Array(19).fill('');
  const put = (k, v) => { if (v !== undefined) r[AL[k] - 1] = v; };
  put('AL_APP_ID_COLUMN_INDEX', o.id); put('AL_APP_TIME_COLUMN_INDEX', o.time); put('AL_ASSET_ID_COLUMN_INDEX', o.asset);
  put('AL_OLD_LEADER_COLUMN_INDEX', o.ok); put('AL_NEW_LEADER_COLUMN_INDEX', o.nk);
  put('AL_OLD_LOCATION_COLUMN_INDEX', o.ol); put('AL_NEW_LOCATION_COLUMN_INDEX', o.nl);
  put('AL_OLD_USER_COLUMN_INDEX', o.ou); put('AL_NEW_USER_COLUMN_INDEX', o.nu);
  put('AL_STATUS_COLUMN_INDEX', o.status); put('AL_REVIEW_TIME_COLUMN_INDEX', o.review);
  put('AL_TRANSFER_TYPE_COLUMN_INDEX', o.type); put('AL_APPLICANT_EMAIL_COLUMN_INDEX', o.applicant);
  put('AL_APPROVER_EMAIL_COLUMN_INDEX', o.approver); put('AL_DOC_URL_COLUMN_INDEX', o.doc);
  return r;
};

const masterAssets = [
  { assetId: 'P1', assetName: '筆電', assetCategory: '財產', leaderName: '丙', leaderEmail: 'c@x.com', userName: '丙', userEmail: 'c@x.com', location: 'R3', isUploaded: '', defaultGroup: '' },
  { assetId: 'P2', assetName: '螢幕', assetCategory: '財產', leaderName: '丁', leaderEmail: 'd@x.com', userName: '', userEmail: '', location: 'R9', isUploaded: 'V', defaultGroup: 'B組' },
  { assetId: 'I1', assetName: '椅子', assetCategory: '非消耗品', leaderName: '甲', leaderEmail: 'a@x.com', location: 'R1', isUploaded: '' },
  { assetId: 'P3', assetName: '印表機', assetCategory: '財產', leaderName: '戊', leaderEmail: 'e@x.com', location: 'R5', isUploaded: '' }
];
const sheetRows = [
  logRow({ id: 'A2', time: new Date('2026-03-01T02:00:00Z'), asset: 'P1', ok: '乙', nk: '丙', ol: 'R2', nl: 'R3', ou: '乙', nu: '丙', status: '已完成', review: new Date('2026-03-02T02:00:00Z'), type: '【同組代理】保管人+使用人+地點（原保管人：乙，申請人：甲）', applicant: 'a@x.com', approver: 'c@x.com', doc: 'https://doc/2' }),
  logRow({ id: 'A1', time: new Date('2026-01-01T02:00:00Z'), asset: 'P1', ok: '甲', nk: '乙', ol: 'R1', nl: 'R2', ou: '甲', nu: '乙', status: '已完成', review: new Date('2026-01-02T02:00:00Z'), type: '保管人+使用人+地點', applicant: 'a@x.com', approver: 'b@x.com' }),
  logRow({ id: 'B1', time: '2026/02/01 10:00', asset: 'P2', ok: '丁', nk: '丁', ol: 'R8', nl: 'R9', status: '已完成', type: '地點', applicant: 'd@x.com' }),
  logRow({ id: 'G1', time: new Date('2026-01-05T00:00:00Z'), asset: 'GONE', status: '已完成' }),
  logRow({ id: 'C1', time: new Date('2026-04-01T00:00:00Z'), asset: 'I1', ok: '甲', nk: '庚', ol: 'R1', nl: 'R1', status: '已取消', applicant: 'a@x.com' }),
  logRow({ id: 'E1', time: new Date('2026-05-01T00:00:00Z'), asset: 'P3', ok: '戊', nk: '己', ol: 'R5', nl: 'R5', status: '待接收', applicant: 'x@x.com' })
];

function backendContext(opts) {
  const logs = [];
  const ctx = Object.assign({}, AL, {
    Logger: { log: m => logs.push(String(m)) },
    APPLICATION_LOG_SHEET_NAME: '轉移申請紀錄', SPREADSHEET_ID: 'X',
    Session: { getActiveUser: () => ({ getEmail: () => opts.email }) },
    checkAdminPermissions: () => !!opts.admin,
    isGroupProxyTransferEnabled: () => !!opts.group,
    getGroupMemberEmails: () => opts.groupEmails || [opts.email],
    canonicalizeGroupName_: g => String(g || '').trim(),
    getKeeperDirectory_: () => ({ emailToName: { 'a@x.com': '甲', 'b@x.com': '乙', 'c@x.com': '丙' }, emailToGroup: opts.emailToGroup || {} }),
    getAllAssets: () => masterAssets,
    Utilities: { formatDate: d => d.toISOString().slice(0, 16).replace('T', ' ') },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => ({
      getLastRow: () => sheetRows.length + 1, getLastColumn: () => 19,
      getRange: () => ({ getValues: () => sheetRows })
    }) }) }
  });
  // isAssetInUserGroupScope_ 取自 code.js 實際實作
  const codeJs = read('code.js');
  const scopeSrc = codeJs.match(/function isAssetInUserGroupScope_\([\s\S]*?\n}\n/)[0];
  vm.createContext(ctx);
  vm.runInContext(scopeSrc, ctx);
  vm.runInContext(read('transfer_applicant_label.js'), ctx);
  vm.runInContext(read('transfer_timeline.js'), ctx);
  ctx.__logs = logs;
  return ctx;
}

{
  const ctx = backendContext({ email: 'boss@x.com', admin: true });
  const res = ctx.getTransferTimelines('財產', false);
  const byId = Object.fromEntries(res.assets.map(a => [a.assetId, a]));
  check('B1 管理員：財產類別列出 P1/P2/P3（不含非消耗品與總表查無）', Object.keys(byId).sort(), ['P1', 'P2', 'P3']);
  check('B2 由舊到新排序並編號', byId.P1.records.map(r => [r.seq, r.appId]), [[1, 'A1'], [2, 'A2']]);
  check('B3 時間轉字串', [byId.P1.records[0].appTime, byId.P1.records[0].reviewTime], ['2026-01-01 02:00', '2026-01-02 02:00']);
  check('B4 申請人／審核者姓名', [byId.P1.records[1].applicantName, byId.P1.records[1].approverName], ['甲', '丙']);
  check('B5 代理標籤', [byId.P1.records[1].proxyLabel, byId.P1.records[0].proxyLabel], ['同組代理', '']);
  check('B6 查無姓名用 Email 前綴', byId.P3.records[0].applicantName, 'x');
  check('B7 字串時間原樣保留', byId.P2.records[0].appTime, '2026/02/01 10:00');
  check('B8 最近申請時間', byId.P1.latestAppTime, '2026-03-01 02:00');
  check('B9 已上傳旗標', [byId.P1.isUploaded, byId.P2.isUploaded], [false, true]);
  check('B10 目前保管人／地點', [byId.P1.currentKeeper, byId.P1.currentLocation], ['丙', 'R3']);
  check('B11 文件連結', byId.P1.records[1].docUrl, 'https://doc/2');
  ok('B12 總表查無寫入執行記錄', ctx.__logs.some(l => l.includes('1 個財產編號在總表查無')));
  ok('B13 時間欄位皆為字串（可序列化）', typeof res.generatedAt === 'string' &&
    res.assets.every(a => a.records.every(r => typeof r.appTime === 'string' && typeof r.reviewTime === 'string')));
  const items = ctx.getTransferTimelines('非消耗品', false);
  check('B14 非消耗品類別', items.assets.map(a => a.assetId), ['I1']);
  check('B15 無效類別視為財產', ctx.getTransferTimelines('亂填', false).assets.length, 3);
  const forced = ctx.getTransferTimelines('財產', true);
  check('B16 管理員 forceUserScope 只看本人（無）', forced.assets.length, 0);
}
{
  const ctx = backendContext({ email: 'c@x.com', admin: false, group: false });
  check('B17 一般使用者：只看總表目前保管人／使用人為本人', ctx.getTransferTimelines('財產', false).assets.map(a => a.assetId), ['P1']);
}
{
  const ctx = backendContext({ email: 'z@x.com', admin: false, group: true, groupEmails: ['z@x.com', 'e@x.com'], emailToGroup: { 'z@x.com': 'B組' } });
  check('B18 同組雙軌：AE 屬本組（P2）＋保管人同組（P3）', ctx.getTransferTimelines('財產', false).assets.map(a => a.assetId).sort(), ['P2', 'P3']);
}
{
  const ctx = backendContext({ email: 'z@x.com', admin: false, group: false, groupEmails: ['z@x.com', 'e@x.com'], emailToGroup: { 'z@x.com': 'B組' } });
  check('B19 同組代理關閉：不看同組', ctx.getTransferTimelines('財產', false).assets.length, 0);
}

// ---------- 前端 ----------
const html = read('alpine_modals_print.html');
const block = html.match(/\/\/ <transfer-timeline-logic>[\s\S]*?\/\/ <\/transfer-timeline-logic>/);
assert.ok(block, '找不到 <transfer-timeline-logic> 區段');
const fctx = { window: {} };
vm.createContext(fctx);
vm.runInContext(block[0], fctx);
const TL = fctx.window.TransferTimelineLogic;

const rec = (status, o) => Object.assign({ status: status, oldKeeper: '', newKeeper: '', oldUser: '', newUser: '', oldLocation: '', newLocation: '' }, o);
check('F1 已完成有 R 欄連結 → 已列印', TL.recordStatus(rec('已完成', { docUrl: 'https://doc/1' })), '已列印');
check('F2 已完成無 R 欄連結 → 待列印（不看總表已上傳欄）', TL.recordStatus(rec('已完成', { docUrl: '  ' })), '待列印');
check('F3 其他狀態照 H 欄', ['待接收', '已取消', '已退回'].map(s => TL.recordStatus(rec(s, { docUrl: 'x' }))), ['待接收', '已取消', '已退回']);
check('F4 最新一筆：申請時間最新、同時間取較後列、無時間不比較、全無時間取最後',
  [TL.latestIndex([rec('已完成', { appTimeMs: 5 }), rec('已完成', { appTimeMs: 9 }), rec('已完成', { appTimeMs: null })]),
   TL.latestIndex([rec('已完成', { appTimeMs: 9 }), rec('已退回', { appTimeMs: 9 })]),
   TL.latestIndex([rec('已完成', { appTimeMs: null }), rec('已完成', { appTimeMs: null })]),
   TL.latestIndex([])], [1, 1, 1, -1]);
const sum = recs => TL.statusSummary(recs, TL.latestIndex(recs)).map(b => TL.badgeText(b.status, b.latest, b.count));
check('F4a 最新待列印排第一，其餘依序並附筆數', sum([rec('已完成', { appTimeMs: 1, docUrl: 'u' }), rec('已完成', { appTimeMs: 2, docUrl: 'u' }), rec('已完成', { appTimeMs: 3 })]), ['＊待列印1', '已列印2']);
check('F4b 最新已退回', sum([rec('已完成', { appTimeMs: 1, docUrl: 'u' }), rec('已完成', { appTimeMs: 2, docUrl: 'u' }), rec('已退回', { appTimeMs: 3 })]), ['＊已退回1', '已列印2']);
check('F4c 已退回多筆、最新已列印、含已取消與待接收順序', sum([rec('已退回', { appTimeMs: 1 }), rec('已取消', { appTimeMs: 2 }), rec('已退回', { appTimeMs: 3 }),
  rec('待接收', { appTimeMs: null }), rec('已完成', { appTimeMs: 4, docUrl: 'u' })]), ['＊已列印1', '待接收1', '已退回2', '已取消1']);
check('F4d 單筆待接收', sum([rec('待接收', { appTimeMs: 1 })]), ['＊待接收1']);

const annotated = TL.annotateRecords([
  rec('已完成', { oldKeeper: '甲', newKeeper: '乙', oldLocation: 'R1', newLocation: 'R2' }),
  rec('已取消', { oldKeeper: '丙', newKeeper: '丁', oldLocation: 'R9', newLocation: 'R9' }),
  rec('已完成', { oldKeeper: '乙', newKeeper: '乙', oldLocation: 'R2', newLocation: 'R3' }),
  rec('已完成', { oldKeeper: '戊', newKeeper: '己', oldLocation: 'R3', newLocation: 'R3', oldUser: '', newUser: '' }),
  rec('待接收', { oldKeeper: '己', newKeeper: '庚', oldLocation: 'R7', newLocation: 'R7' })
]);
check('F5 變動欄位標記', annotated[0].changes, { keeper: true, user: false, location: true });
check('F6 未變動不標色', annotated[2].changes, { keeper: false, user: false, location: true });
check('F7 已取消不判斷不連續', annotated[1].discontinuity, []);
check('F8 略過已取消，和上一筆已完成比對：連續', annotated[2].discontinuity, []);
check('F9 保管人不連續', annotated[3].discontinuity, ['保管人']);
check('F10 待接收也判斷（地點不連續）', annotated[4].discontinuity, ['地點']);
check('F11 狀態旗標', [annotated[1].inactive, annotated[4].pendingReceive, annotated[0].inactive], [true, true, false]);
check('F12 空白值不判斷不連續', TL.annotateRecords([rec('已完成', { newKeeper: '乙' }), rec('已完成', { oldKeeper: '', newKeeper: '丙' })])[1].discontinuity, []);
check('F13 上一筆新值空白時用其舊值', TL.annotateRecords([rec('已完成', { oldLocation: 'R1', newLocation: '' }), rec('已完成', { oldLocation: 'R2' })])[1].discontinuity, ['地點']);

const mk = (id, ms, recs, extra) => Object.assign({ assetId: id, assetName: '名' + id, assetAlias: '', modelBrand: '', currentKeeper: '', currentUser: '', currentLocation: '',
  isUploaded: false, latestAppTime: ms === null ? '' : 't' + ms, latestAppTimeMs: ms, records: recs }, extra || {});
const rows = TL.decorate([
  mk('P10', 100, [rec('已完成', { applicantName: '李大華', appTimeMs: 100 })]),
  mk('P2', 300, [rec('待接收', { newLocation: 'B219', appTimeMs: 300 })]),
  mk('P1', null, [rec('已取消', { appTimeMs: null })]),
  mk('P3', 200, [rec('已完成', { appTimeMs: 150, docUrl: 'u' }), rec('已完成', { appTimeMs: 200, docUrl: 'u' })], { isUploaded: false }),
  mk('P4', 50, [rec('已完成', { appTimeMs: 40, docUrl: 'u' }), rec('已退回', { appTimeMs: 50 })], { isUploaded: true })
]);
check('F14 decorate 最新狀態與筆數', rows.map(r => [r.assetId, r.status, r.recordCount]), [['P10', '待列印', 1], ['P2', '待接收', 1], ['P1', '已取消', 1], ['P3', '已列印', 2], ['P4', '已退回', 2]]);
check('F14a 時間軸每筆顯示狀態與最新標記', rows[4].records.map(r => [r.displayStatus, r.isLatest]), [['已列印', false], ['已退回', true]]);
check('F14b 狀態欄標籤', rows[4].statusSummary.map(b => TL.badgeText(b.status, b.latest, b.count)), ['＊已退回1', '已列印1']);
const ids = list => list.map(r => r.assetId);
check('F15 預設依最近申請時間新到舊，無時間置後', ids(TL.filterAndSort(rows, {})), ['P2', 'P3', 'P10', 'P4', 'P1']);
check('F16 狀態篩選依最新狀態', [ids(TL.filterAndSort(rows, { status: '待列印' })), ids(TL.filterAndSort(rows, { status: '已列印' })), ids(TL.filterAndSort(rows, { status: '已退回' }))], [['P10'], ['P3'], ['P4']]);
check('F17 搜尋涵蓋歷程申請人', ids(TL.filterAndSort(rows, { search: '李大華' })), ['P10']);
check('F18 搜尋涵蓋歷程地點（不分大小寫）', ids(TL.filterAndSort(rows, { search: 'b219' })), ['P2']);
check('F19 財產編號數字排序', ids(TL.filterAndSort(rows, { sortCol: 'assetId', sortDir: 'asc' })), ['P1', 'P2', 'P3', 'P4', 'P10']);
check('F20 筆數降冪', ids(TL.filterAndSort(rows, { sortCol: 'recordCount', sortDir: 'desc' })).slice(0, 1), ['P3']);
check('F21 時間升冪且無時間仍置後', ids(TL.filterAndSort(rows, { sortCol: 'latestAppTime', sortDir: 'asc' })), ['P4', 'P10', 'P3', 'P2', 'P1']);
check('F22 時間降冪且無時間仍置後', ids(TL.filterAndSort(rows, { sortCol: 'latestAppTime', sortDir: 'desc' })), ['P2', 'P3', 'P10', 'P4', 'P1']);
const sameStatus = TL.decorate([mk('Q1', 10, [rec('已完成', { appTimeMs: 10 })]), mk('Q2', 30, [rec('已完成', { appTimeMs: 30 })]), mk('Q3', null, [rec('已完成', { appTimeMs: null })]), mk('Q4', 20, [rec('待接收', { appTimeMs: 20 })])]);
check('F22a 狀態升冪：待接收→待列印→已列印→已退回→已取消', ids(TL.filterAndSort(rows, { sortCol: 'status', sortDir: 'asc' })), ['P2', 'P10', 'P3', 'P4', 'P1']);
check('F22b 狀態降冪', ids(TL.filterAndSort(rows, { sortCol: 'status', sortDir: 'desc' })), ['P1', 'P4', 'P3', 'P10', 'P2']);
check('F22c 同狀態依最近申請時間新到舊（升降冪皆同，無時間置後）', [ids(TL.filterAndSort(sameStatus, { sortCol: 'status', sortDir: 'asc' })), ids(TL.filterAndSort(sameStatus, { sortCol: 'status', sortDir: 'desc' }))], [['Q4', 'Q2', 'Q1', 'Q3'], ['Q2', 'Q1', 'Q3', 'Q4']]);
check('F23 篩選鈕與計數（以財產為單位）', [TL.STATUS_OPTIONS, TL.STATUS_OPTIONS.map(s => TL.countByStatus(rows, s))], [['全部', '待接收', '待列印', '已列印', '已退回', '已取消'], [5, 1, 1, 1, 1, 1]]);

const many = Array.from({ length: 120 }, (_, i) => ({ assetId: 'A' + i }));
check('F24 每頁 50 筆', [TL.paginate(many, 1).rows.length, TL.paginate(many, 3).rows.length, TL.paginate(many, 1).pageCount], [50, 20, 3]);
check('F25 頁碼夾在範圍內', [TL.paginate(many, 9).page, TL.paginate(many, 0).page, TL.paginate([], 1).page], [3, 1, 1]);
check('F26 範圍文字', [TL.paginate(many, 3).from, TL.paginate(many, 3).to, TL.paginate([], 1).from], [101, 120, 0]);
check('F27 標籤 class', [TL.badgeClass('待列印'), TL.badgeClass('已退回', true), TL.badgeClass('已取消'), TL.badgeClass('???')],
  ['tl-badge tl-badge--print', 'tl-badge tl-badge--returned tl-badge--latest', 'tl-badge tl-badge--none', 'tl-badge tl-badge--none']);
check('F28 標籤文字', [TL.badgeText('已列印', false, 3), TL.badgeText('已退回', true, 1), TL.badgeText('待接收', true), TL.badgeText('', false)], ['已列印3', '＊已退回1', '＊待接收', '-']);

// ---------- markup 繫結 ----------
ok('M1 分頁按鈕', html.includes(">財產轉移歷程</button>"));
ok('M2 呼叫後端 API', html.includes('.getTransferTimelines(category, self.$store.app.viewMode === \'user\')'));
ok('M3 頁尾關閉涵蓋歷程分頁', html.includes("x-show=\"activeTab === 'history' || activeTab === 'timeline'\""));

console.log(`✅ 財產轉移歷程：${passed} 項通過`);
