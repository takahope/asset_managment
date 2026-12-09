/**
 * 診斷工具（只讀）：說明某位使用者的「待接收」清單為何會出現每一筆項目。
 * GAS 編輯器執行：diagnosePendingVisibility('someone@example.com')（需管理員）。
 * 判定與 getTransferOverviewForUserState / getPendingApprovals 一致（首次載入不帶使用者視角）。
 */
function diagnosePendingVisibility(targetEmail) {
  if (!checkAdminPermissions()) {
    throw new Error('權限不足：僅管理員可執行 diagnosePendingVisibility');
  }
  const t = String(targetEmail || '').toLowerCase().trim();
  if (!t) throw new Error('請傳入要診斷的 Email');

  const directory = getKeeperDirectory_();
  const nameOf = e => (directory.emailToName && directory.emailToName[e]) || e || '（空白）';
  const groupOf = e => (directory.emailToGroup && directory.emailToGroup[e]) || '未分組';

  const isAdmin = getAdminEmails().map(e => e.toLowerCase().trim()).indexOf(t) !== -1;
  const isDataUpdate = getDataUpdateEmails().map(e => e.toLowerCase().trim()).indexOf(t) !== -1;
  const isProjectViewer = (directory.projectViewerEmails || []).indexOf(t) !== -1;
  const fullScope = isAdmin || isDataUpdate || isProjectViewer;
  const groupProxyEnabled = !fullScope && isGroupProxyTransferEnabled();
  const groupEmailSet = new Set(getGroupMemberEmails(t).map(e => String(e || '').toLowerCase().trim()));

  // 此人擔任哪些組別的通知窗口（僅供對照；窗口設定不影響可見範圍）
  const contacts = getGroupNotifyContacts_();
  const windowOf = Object.keys(contacts).filter(k => (contacts[k] || []).indexOf(t) !== -1);

  Logger.log(`=== ${nameOf(t)} <${t}> ===`);
  Logger.log(`管理員：${isAdmin}｜資料更新承辦窗口：${isDataUpdate}｜專案檢視員(GRP-PROJ)：${isProjectViewer}`);
  Logger.log(`HR 主職組別（權限用）：${groupOf(t)}｜同組人數：${groupEmailSet.size}｜同組代理轉移開關：${isGroupProxyTransferEnabled()}`);
  Logger.log(`擔任通知窗口的組別：${windowOf.length ? windowOf.join('、') : '（無）'}`);
  if (fullScope) {
    Logger.log('⚠️ 此人為全範圍身分：首次載入時「所有」待接收項目都會列出（與通知窗口設定無關）。');
  }

  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
  const rows = sheet && sheet.getLastRow() > 1
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues()
    : [];

  const result = [];
  rows.forEach(row => {
    if (row[AL_STATUS_COLUMN_INDEX - 1] !== '待接收') return;
    const newLeader = String(row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase().trim();
    const newUser = String(row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase().trim();
    const type = row.length > AL_TRANSFER_TYPE_COLUMN_INDEX - 1 ? row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] : '地點';
    const canApprove = canApproveTransfer_({
      currentUserEmailLower: t,
      newLeaderEmailLower: newLeader,
      newUserEmailLower: newUser,
      transferType: type,
      groupProxyEnabled: groupProxyEnabled,
      groupEmailSet: groupProxyEnabled ? groupEmailSet : null
    });
    if (!fullScope && !canApprove) return;

    let reason;
    if (fullScope) reason = '全範圍身分';
    else if (String(type).indexOf('轉移實驗組(共同)') !== -1 && t !== newLeader) reason = '實驗組共同財產（實驗組成員皆可接收）';
    else if (t === newLeader || t === newUser) reason = '本人為接收人';
    else reason = '同組代理轉移（接收人與此人同屬 HR 組別）';

    result.push({
      appId: row[AL_APP_ID_COLUMN_INDEX - 1],
      assetId: String(row[AL_ASSET_ID_COLUMN_INDEX - 1] || ''),
      type: String(type || ''),
      newLeader: `${nameOf(newLeader)}（${groupOf(newLeader)}）`,
      newUser: newUser ? `${nameOf(newUser)}（${groupOf(newUser)}）` : '',
      reason: reason,
      canActuallyApprove: isAdmin || isDataUpdate || canApprove
    });
  });

  Logger.log(`此人待接收清單共 ${result.length} 筆：`);
  Logger.log('申請ID｜財產編號｜類型｜新保管人（組別）｜新使用人（組別）｜出現原因｜實際可接收');
  result.forEach(r => {
    Logger.log([r.appId, r.assetId, r.type, r.newLeader, r.newUser, r.reason, r.canActuallyApprove ? '是' : '否（送出會被拒）'].join('｜'));
  });
  return {
    email: t, isAdmin: isAdmin, isDataUpdate: isDataUpdate, isProjectViewer: isProjectViewer,
    hrGroup: groupOf(t), groupProxyEnabled: groupProxyEnabled, windowOf: windowOf, items: result
  };
}
