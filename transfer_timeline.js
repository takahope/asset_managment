// 財產轉移歷程（列印轉移申請單彈窗「財產轉移歷程」分頁，spec 2026-11-27）
// 依財產分組「轉移申請紀錄」，回傳由舊到新的完整歷程；財產層級狀態與不連續判斷在前端計算。

/** 時間欄位轉字串（Date 依注入的 formatter；字串原樣），並回傳排序用毫秒 */
function toTimelineTime_(value, formatDate) {
  if (value === null || value === undefined || value === '') return { text: '', ms: null };
  if (Object.prototype.toString.call(value) === '[object Date]') {
    const ms = value.getTime();
    return isNaN(ms) ? { text: '', ms: null } : { text: formatDate(value), ms: ms };
  }
  const text = String(value).trim();
  const ms = Date.parse(text.replace(/-/g, '/'));
  return { text: text, ms: isNaN(ms) ? null : ms };
}

/** 代理標籤（同組代理／管理員代理） */
function timelineProxyLabel_(transferType) {
  const m = String(transferType || '').trim().match(/^【(同組代理|管理員代理)】/);
  return m ? m[1] : '';
}

/**
 * 純函式：把轉移申請紀錄依財產分組。
 * @param {Array<Array>} rows 轉移申請紀錄第 2 列起
 * @param {Object} options
 *   - assetsById: Map<string, asset>（總表資產，V3 物件）
 *   - assetCategory: '財產' | '非消耗品'
 *   - isVisible: (asset) => boolean（權限範圍）
 *   - nameOf: (email) => string（Email → 顯示名稱）
 *   - formatDate: (Date) => string
 * @returns {{ assets: Array, missingCount: number }}
 */
function buildTransferTimelines_(rows, options) {
  const assetsById = options.assetsById;
  const nameOf = options.nameOf || (e => String(e || '').split('@')[0]);
  const isVisible = options.isVisible || (() => true);
  const formatDate = options.formatDate || (d => d.toISOString());
  const cell = (row, idx) => {
    const v = row[idx - 1];
    return v === null || v === undefined ? '' : v;
  };
  const text = (row, idx) => String(cell(row, idx)).trim();

  const groups = new Map();
  const missing = new Set();
  (rows || []).forEach((row, i) => {
    const assetId = text(row, AL_ASSET_ID_COLUMN_INDEX);
    if (!assetId) return;
    const asset = assetsById.get(assetId);
    if (!asset) { missing.add(assetId); return; }
    if (String(asset.assetCategory || '').trim() !== options.assetCategory) return;

    const appTime = toTimelineTime_(cell(row, AL_APP_TIME_COLUMN_INDEX), formatDate);
    const reviewTime = toTimelineTime_(cell(row, AL_REVIEW_TIME_COLUMN_INDEX), formatDate);
    const transferType = text(row, AL_TRANSFER_TYPE_COLUMN_INDEX);
    const applicantEmail = text(row, AL_APPLICANT_EMAIL_COLUMN_INDEX);
    const approverEmail = text(row, AL_APPROVER_EMAIL_COLUMN_INDEX);
    const record = {
      appId: text(row, AL_APP_ID_COLUMN_INDEX),
      appTime: appTime.text,
      appTimeMs: appTime.ms,
      reviewTime: reviewTime.text,
      status: text(row, AL_STATUS_COLUMN_INDEX),
      transferType: transferType,
      proxyLabel: timelineProxyLabel_(transferType),
      oldKeeper: text(row, AL_OLD_LEADER_COLUMN_INDEX),
      newKeeper: text(row, AL_NEW_LEADER_COLUMN_INDEX),
      oldUser: text(row, AL_OLD_USER_COLUMN_INDEX),
      newUser: text(row, AL_NEW_USER_COLUMN_INDEX),
      oldLocation: text(row, AL_OLD_LOCATION_COLUMN_INDEX),
      newLocation: text(row, AL_NEW_LOCATION_COLUMN_INDEX),
      applicantName: applicantEmail ? nameOf(applicantEmail) : '',
      approverName: approverEmail ? nameOf(approverEmail) : '',
      docUrl: text(row, AL_DOC_URL_COLUMN_INDEX),
      rowOrder: i
    };
    if (!groups.has(assetId)) groups.set(assetId, { asset: asset, records: [] });
    groups.get(assetId).records.push(record);
  });

  const assets = [];
  groups.forEach((g, assetId) => {
    if (!isVisible(g.asset)) return;
    // 由舊到新：申請時間，缺值或同時間依工作表列序
    g.records.sort((a, b) => {
      if (a.appTimeMs !== null && b.appTimeMs !== null && a.appTimeMs !== b.appTimeMs) return a.appTimeMs - b.appTimeMs;
      return a.rowOrder - b.rowOrder;
    });
    const records = g.records.map((r, idx) => {
      const out = Object.assign({ seq: idx + 1 }, r);
      delete out.rowOrder;
      return out;
    });
    const latest = records[records.length - 1];
    const a = g.asset;
    assets.push({
      assetId: assetId,
      assetName: String(a.assetName || ''),
      assetAlias: String(a.assetAlias || ''),
      modelBrand: String(a.modelBrand || ''),
      currentKeeper: String(a.leaderName || ''),
      currentUser: String(a.userName || ''),
      currentLocation: String(a.location || ''),
      isUploaded: String(a.isUploaded || '').trim() === 'V',
      latestAppTime: latest.appTime,
      latestAppTimeMs: latest.appTimeMs,
      records: records
    });
  });
  return { assets: assets, missingCount: missing.size };
}

/**
 * [前端呼叫] 取得指定類別所有有轉移紀錄的財產及其完整轉移歷程。
 * 管理員看全部；一般使用者（或 forceUserScope）只看總表目前保管人／使用人為本人，
 * 或同組代理開啟時符合同組雙軌範圍（isAssetInUserGroupScope_）的財產。
 * @param {string} assetCategory '財產' | '非消耗品'
 * @param {boolean} forceUserScope
 */
function getTransferTimelines(assetCategory, forceUserScope) {
  const category = assetCategory === '非消耗品' ? '非消耗品' : '財產';
  const currentUserEmail = String(Session.getActiveUser().getEmail() || '').toLowerCase().trim();
  const useAdminScope = checkAdminPermissions() && !forceUserScope;

  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 1) return { assets: [], generatedAt: new Date().toISOString() };
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  const assetsById = new Map();
  getAllAssets().forEach(a => {
    const id = String(a.assetId === null || a.assetId === undefined ? '' : a.assetId).trim();
    if (id && !assetsById.has(id)) assetsById.set(id, a);
  });

  const directory = getKeeperDirectory_();
  let isVisible = () => true;
  if (!useAdminScope) {
    const groupEnabled = isGroupProxyTransferEnabled();
    const currentUserGroup = (directory.emailToGroup && directory.emailToGroup[currentUserEmail]) || '未分組';
    const normalizedGroup = canonicalizeGroupName_(currentUserGroup).toLowerCase();
    const groupEmailSet = groupEnabled
      ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e).toLowerCase().trim()))
      : null;
    isVisible = asset => {
      const leader = String(asset.leaderEmail || '').toLowerCase().trim();
      const user = String(asset.userEmail || '').toLowerCase().trim();
      if (leader === currentUserEmail || (user && user === currentUserEmail)) return true;
      return groupEnabled && isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet, normalizedGroup);
    };
  }

  const result = buildTransferTimelines_(rows, {
    assetsById: assetsById,
    assetCategory: category,
    isVisible: isVisible,
    nameOf: email => resolveTransferApplicantName_(email, directory),
    formatDate: d => Utilities.formatDate(d, 'Asia/Taipei', 'yyyy/MM/dd HH:mm')
  });
  if (result.missingCount > 0) {
    Logger.log(`getTransferTimelines：${result.missingCount} 個財產編號在總表查無，未列出`);
  }
  return { assets: result.assets, generatedAt: new Date().toISOString() };
}
