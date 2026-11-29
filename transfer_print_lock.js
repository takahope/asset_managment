/**
 * 轉移單未列印時鎖定轉移／出借／報廢（spec 2026-11-27-transfer-print-lock）
 * 開關開啟時，總表 Q 欄（接收時間）有值且 R 欄（是否上傳）≠ V 的財產不能轉移、出借、報廢。
 * 純函式為主，scripts/test_transfer_print_lock.mjs 直接載入測試。
 */

/** 鎖定開關：Script Property TRANSFER_PRINT_LOCK_ENABLED 為 'true' 才開，預設關閉 */
function isTransferPrintLockEnabled_() {
  try {
    return PropertiesService.getScriptProperties().getProperty('TRANSFER_PRINT_LOCK_ENABLED') === 'true';
  } catch (e) {
    Logger.log('isTransferPrintLockEnabled_ 讀取失敗：' + e.message);
    return false;
  }
}

/** 空值轉字串並去空白（Date 物件轉成非空字串） */
function printLockText_(v) {
  return String(v === null || v === undefined ? '' : v).trim();
}

/** 跨 realm 也能判斷 Date */
function isPrintLockDate_(v) {
  return Object.prototype.toString.call(v) === '[object Date]';
}

/**
 * 財產是否待列印轉移申請單：Q 欄有值 且 R 欄 ≠ V（只認大寫 V，與待列印清單相同）
 * @param {{transferTime, isUploaded}} asset
 * @return {boolean}
 */
function isAssetPrintPending_(asset) {
  if (!asset) return false;
  return printLockText_(asset.transferTime) !== '' && printLockText_(asset.isUploaded) !== 'V';
}

/** 結果訊息附註：尚未列印轉移申請單而略過的財產編號（最多列 20 筆） */
function formatPrintLockSkipNote_(assetIds) {
  const ids = assetIds || [];
  if (ids.length === 0) return '';
  const shown = ids.slice(0, 20).join('、') + (ids.length > 20 ? ` 等` : '');
  return `（尚未列印轉移申請單，已略過 ${ids.length} 筆：${shown}）`;
}

/** 鎖定說明：canPrintSelf = 管理員或「待列印卡片可見」開啟 */
/**
 * 權限不足略過附註（與既有成功訊息「（注意：N 筆財產因權限不足已跳過）」同字樣）；0 筆回空字串
 */
function formatUnauthorizedSkipNote_(count) {
  return count > 0 ? `（注意：${count} 筆財產因權限不足已跳過）` : '';
}

function printLockMessage_(canPrintSelf) {
  return canPrintSelf
    ? '此財產的轉移申請單尚未列印，請先至『待列印轉移申請單』列印並更新狀態'
    : '此財產的轉移申請單尚未列印，請聯絡資料更新承辦窗口列印後再操作';
}

/**
 * 比對鎖定與待列印清單的不一致（供 previewPrintLockOrphans 使用，只列不改）
 * listed = 有「已完成」且審核時間可解析為日期的紀錄 ∧ R ≠ V（同 getTransferDataForPrint）
 * @param {Array<{assetId, assetName, assetCategory, transferTime, isUploaded, assetStatus}>} assets
 * @param {any[][]} logRows 轉移申請紀錄資料列（不含表頭）
 * @param {{assetId: number, status: number, reviewTime: number}} cols 1-based 欄位索引
 * @return {{lockedNotListed: object[], listedNotLocked: object[]}}
 */
function buildPrintLockMismatch_(assets, logRows, cols) {
  // 有已完成且審核時間有效紀錄的財產編號
  const completedIds = new Set();
  (logRows || []).forEach(row => {
    const assetId = printLockText_(row[cols.assetId - 1]);
    if (!assetId) return;
    const status = printLockText_(row[cols.status - 1]);
    const reviewTime = row[cols.reviewTime - 1];
    if (status !== '已完成' || !reviewTime) return;
    if (isNaN(new Date(reviewTime).getTime())) return;
    completedIds.add(assetId);
  });

  const toOutput = (asset, assetId) => {
    const tt = asset.transferTime;
    let transferTime = '';
    if (isPrintLockDate_(tt)) {
      transferTime = isNaN(tt.getTime()) ? '' : tt.toISOString();
    } else if (tt !== null && tt !== undefined) {
      transferTime = String(tt);
    }
    return {
      assetId: assetId,
      assetName: asset.assetName,
      assetCategory: asset.assetCategory,
      assetStatus: asset.assetStatus,
      transferTime: transferTime,
      isUploaded: printLockText_(asset.isUploaded)
    };
  };

  const lockedNotListed = [];
  const listedNotLocked = [];
  (assets || []).forEach(asset => {
    if (!asset) return;
    const assetId = printLockText_(asset.assetId);
    if (!assetId) return;
    const locked = isAssetPrintPending_(asset);
    // 待列印清單只有「財產」「非消耗品」兩個分頁（getTransferDataForPrint 依類別篩選），其他類別列不出來
    const category = printLockText_(asset.assetCategory);
    const listed = completedIds.has(assetId) && printLockText_(asset.isUploaded) !== 'V' &&
      (category === '財產' || category === '非消耗品');
    if (locked && !listed) lockedNotListed.push(toOutput(asset, assetId));
    else if (listed && !locked) listedNotLocked.push(toOutput(asset, assetId));
  });
  return { lockedNotListed: lockedNotListed, listedNotLocked: listedNotLocked };
}

/**
 * 開啟鎖定開關前的檢查工具（GAS 編輯器執行，需管理員；只列不改）
 * 列出兩類「鎖定」與「待列印清單」對不上的財產，由管理員決定補 V 或重新列印：
 * 1. 被鎖但不在清單：總表 Q 欄（接收時間）有值、R 欄 ≠ V，但轉移申請紀錄沒有「已完成」且有審核時間的紀錄
 *    （例如手動填了 Q 欄、舊資料、紀錄被刪或編號不符）。開關開啟後會被鎖，卻無法從待列印清單列印解鎖。
 * 2. 在清單但不會鎖：有已完成紀錄、R 欄 ≠ V，但 Q 欄空白（例如過去轉移被拒絕／取消時清掉了 Q 欄）。
 *    部署前已送出、目前仍「轉移中」的財產也可能列在這類，審核通過時會寫入 Q 欄，自然恢復一致，不必處理。
 * @return {{lockedNotListed: object[], listedNotLocked: object[]}}
 */
function previewPrintLockOrphans() {
  if (!checkAdminPermissions()) {
    throw new Error('權限不足：僅管理員可執行 previewPrintLockOrphans');
  }
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
  const logRows = sheet ? sheet.getDataRange().getValues().slice(1) : [];
  const result = buildPrintLockMismatch_(getAllAssets(), logRows, {
    assetId: AL_ASSET_ID_COLUMN_INDEX,
    status: AL_STATUS_COLUMN_INDEX,
    reviewTime: AL_REVIEW_TIME_COLUMN_INDEX
  });

  const logList = (title, list) => {
    Logger.log(`${title}：${list.length} 筆`);
    if (list.length === 0) return;
    Logger.log('編號｜名稱｜類別｜狀態｜接收時間｜R 欄');
    list.forEach(a => {
      Logger.log([a.assetId, a.assetName, a.assetCategory, a.assetStatus, a.transferTime, a.isUploaded]
        .map(printLockText_).join('｜'));
    });
  };
  logList('1. 被鎖但不在待列印清單', result.lockedNotListed);
  logList('2. 在待列印清單但不會被鎖', result.listedNotLocked);
  return result;
}
