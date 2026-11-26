// 轉移類型（O 欄）代理紀錄加註申請人（spec 2026-11-26）
// 格式：【同組代理】保管人+地點（原保管人：王小明，申請人：李大華）
// 申請寫入與舊紀錄回填共用；normalizeTransferType_ 會連同整組括號一併移除，不影響權限判斷。

const TRANSFER_PROXY_PREFIXES_ = ['【同組代理】', '【管理員代理】'];
const TRANSFER_APPLICANT_MARK_ = '申請人：';

/** 申請人顯示名稱：HR 名錄姓名，查不到則用 Email 前綴 */
function resolveTransferApplicantName_(email, directory) {
  const key = String(email == null ? '' : email).toLowerCase().trim();
  if (!key) return '';
  const names = (directory && directory.emailToName) || {};
  return names[key] || key.split('@')[0];
}

/** 是否為代理轉移紀錄（同組代理／管理員代理） */
function isProxyTransferType_(transferType) {
  const raw = String(transferType == null ? '' : transferType).trim();
  return TRANSFER_PROXY_PREFIXES_.some(prefix => raw.indexOf(prefix) === 0);
}

/**
 * 在代理轉移類型的括號內補上申請人；非代理、已含申請人或姓名空白時原樣回傳。
 * 括號結尾為「）」時插入其前，否則另加一組括號。
 */
function appendApplicantToTransferType_(transferType, applicantName) {
  const raw = String(transferType == null ? '' : transferType).trim();
  const name = String(applicantName == null ? '' : applicantName).trim();
  if (!name || !isProxyTransferType_(raw) || raw.indexOf(TRANSFER_APPLICANT_MARK_) !== -1) return raw;
  if (raw.slice(-1) === '）') {
    return `${raw.slice(0, -1)}，${TRANSFER_APPLICANT_MARK_}${name}）`;
  }
  return `${raw}（${TRANSFER_APPLICANT_MARK_}${name}）`;
}

/**
 * 回填規劃（純函式）：rows 為「轉移申請紀錄」第 2 列起的資料。
 * 條件：O 欄為代理紀錄、尚未含申請人、Q 欄有 Email；Q 欄空白者列入 skipped。不分狀態。
 * @returns {{changes:Array, skipped:Array, alreadyDone:number}}
 */
function planTransferApplicantBackfill_(rows, directory) {
  const changes = [];
  const skipped = [];
  let alreadyDone = 0;
  (rows || []).forEach((row, i) => {
    const type = String(row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] == null ? '' : row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1]).trim();
    if (!isProxyTransferType_(type)) return;
    if (type.indexOf(TRANSFER_APPLICANT_MARK_) !== -1) { alreadyDone++; return; }
    const item = {
      sheetRow: i + 2,
      appId: String(row[AL_APP_ID_COLUMN_INDEX - 1] == null ? '' : row[AL_APP_ID_COLUMN_INDEX - 1]),
      assetId: String(row[AL_ASSET_ID_COLUMN_INDEX - 1] == null ? '' : row[AL_ASSET_ID_COLUMN_INDEX - 1]),
      before: type
    };
    const email = String(row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1] == null ? '' : row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1]).trim();
    if (!email) {
      item.reason = 'Q 欄（申請操作人員Email）空白';
      skipped.push(item);
      return;
    }
    item.after = appendApplicantToTransferType_(type, resolveTransferApplicantName_(email, directory));
    changes.push(item);
  });
  return { changes: changes, skipped: skipped, alreadyDone: alreadyDone };
}

// --- 舊紀錄回填（GAS 編輯器手動執行） ---

/** [管理員・GAS 編輯器] 預覽代理轉移紀錄的申請人回填（不修改） */
function previewTransferApplicantBackfill() {
  return runTransferApplicantBackfill_(false);
}

/** [管理員・GAS 編輯器] 回填代理轉移紀錄的申請人（只寫 O 欄，可重複執行） */
function applyTransferApplicantBackfill() {
  return runTransferApplicantBackfill_(true);
}

function runTransferApplicantBackfill_(apply) {
  if (!checkAdminPermissions()) throw new Error('權限不足：僅管理員可執行轉移申請人回填。');
  const lock = LockService.getScriptLock();
  if (apply && !lock.tryLock(30000)) throw new Error('系統忙碌中，請稍後再試。');
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!sheet) throw new Error(`找不到工作表：${APPLICATION_LOG_SHEET_NAME}`);
    const lastRow = sheet.getLastRow();
    const width = Math.min(sheet.getLastColumn(), Math.max(AL_TRANSFER_TYPE_COLUMN_INDEX, AL_APPLICANT_EMAIL_COLUMN_INDEX));
    const rows = lastRow < 2 ? [] : sheet.getRange(2, 1, lastRow - 1, width).getValues();
    const plan = planTransferApplicantBackfill_(rows, getKeeperDirectory_());

    Logger.log(`=== 轉移申請人回填${apply ? '' : '預覽'}：可回填 ${plan.changes.length}／無法回填 ${plan.skipped.length}／已含申請人 ${plan.alreadyDone} ===`);
    plan.changes.forEach(c => Logger.log(`✏️ 第 ${c.sheetRow} 列 ${c.appId} ${c.assetId}｜${c.before} → ${c.after}`));
    plan.skipped.forEach(s => Logger.log(`⏭️ 第 ${s.sheetRow} 列 ${s.appId} ${s.assetId}｜${s.before}｜${s.reason}`));
    if (!apply) return plan;

    // 只改有變動的儲存格；寫入前比對當下值，避免覆寫執行期間被修改的紀錄
    let updated = 0;
    plan.changes.forEach(c => {
      const cell = sheet.getRange(c.sheetRow, AL_TRANSFER_TYPE_COLUMN_INDEX);
      if (String(cell.getValue()).trim() !== c.before) {
        Logger.log(`⏭️ 第 ${c.sheetRow} 列 O 欄已變動，略過`);
        return;
      }
      cell.setValue(c.after);
      updated++;
    });
    Logger.log(`=== 轉移申請人回填完成：實際更新 ${updated} 筆 ===`);
    return { updated: updated, skipped: plan.skipped, alreadyDone: plan.alreadyDone };
  } finally {
    if (apply) lock.releaseLock();
  }
}
