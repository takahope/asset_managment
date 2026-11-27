/**
 * 轉移申請「無實際變更」判定（spec 2026-11-27）
 * processBatchTransferApplication 所有轉移模式共用：保管人、使用人、地點皆與目前相同的財產略過不寫紀錄。
 * 純函式，scripts/test_transfer_no_change.mjs 直接載入測試。
 */

function normTransferEmail_(v) {
  return String(v === null || v === undefined ? '' : v).toLowerCase().trim();
}

function normTransferText_(v) {
  return String(v === null || v === undefined ? '' : v).trim();
}

/**
 * 比對轉移前後是否有變更。Email 不分大小寫、去空白；地點與姓名去空白。
 * 物品總表沒有使用人欄位，使用人一律不算變更。
 * @param {{leaderEmail, userEmail, userName, location}} asset 目前總表值
 * @param {{keeperEmail, userEmail, userName, location, hasUserColumn}} target 申請的新值（未指定者為空）
 * @return {{keeper: boolean, user: boolean, location: boolean, any: boolean}}
 */
function detectTransferChanges_(asset, target) {
  const keeper = !!normTransferEmail_(target.keeperEmail) &&
    normTransferEmail_(asset.leaderEmail) !== normTransferEmail_(target.keeperEmail);
  const location = !!normTransferText_(target.location) &&
    normTransferText_(asset.location) !== normTransferText_(target.location);
  const user = !!target.hasUserColumn && (
    (!!normTransferEmail_(target.userEmail) && normTransferEmail_(asset.userEmail) !== normTransferEmail_(target.userEmail)) ||
    (!!normTransferText_(target.userName) && normTransferText_(asset.userName) !== normTransferText_(target.userName))
  );
  return { keeper: keeper, user: user, location: location, any: keeper || user || location };
}

/** 結果訊息附註：無實際變更而略過的財產編號（最多列 20 筆） */
function formatNoChangeSkipNote_(assetIds) {
  const ids = assetIds || [];
  if (ids.length === 0) return '';
  const shown = ids.slice(0, 20).join('、') + (ids.length > 20 ? ` 等` : '');
  return `（無實際變更，已略過 ${ids.length} 筆：${shown}）`;
}
