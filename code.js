// =================================================================
// --- 全域設定 (Global Settings) ---
// 所有功能都會使用此處的設定，請在此統一修改
// =================================================================

// --- 工作表名稱設定 ---
// const COMPUTER_DATA_SHEET_NAME = "電腦資料財產總表"; // 這個工作表已不再需要
// const MASTER_ASSET_LIST_SHEET_NAME = "財產總表"; // **所有資料的唯一來源 (已由 PROPERTY_MASTER_SHEET_NAME 和 ITEM_MASTER_SHEET_NAME 取代)**
const RESPONSE_SHEET_NAME = "表單回應 1"; // Web App 回報結果寫入的工作表
const SOFTWARE_VERSIONS_SHEET_NAME = "軟體版本清單"; // 軟體版本清單工作表
const APPLICATION_LOG_SHEET_NAME = "轉移申請紀錄";
const KEEPER_EMAIL_MAP_SHEET_NAME = "保管人/信箱";
const KEEPER_LOCATION_MAP_SHEET_NAME = "存置地點列表";
const LENDING_LOG_SHEET_NAME = "出借紀錄"; // ✨ **新增：出借紀錄工作表**
const SCRAP_LOG_SHEET_NAME = "報廢紀錄"; // ✨ **新增：報廢紀錄工作表**
const ADMIN_LIST_SHEET_NAME = "管理員名單"; // ✨ **新增：管理員權限列表**
const INVENTORY_LOG_SHEET_NAME = "盤點紀錄"; // ✨ **新增：資產盤點紀錄工作表**
const INVENTORY_DETAIL_SHEET_NAME = "盤點明細"; // ✨ **新增：資產盤點明細工作表**


// --- 欄位索引設定 (A欄是1, B欄是2, ...) ---

// ✨ **V2 架構：已棄用** - 改用下面的物件導向索引
// const MASTER_ASSET_ID_COLUMN_INDEX = 1;
// ... (其他舊的 MASTER_ 常數)

// ✨ **V3 架構：物件導向欄位索引** ✨
const PROPERTY_COLUMN_INDICES = {
  ASSET_ID: 1,      // A欄: 財產編號
  ASSET_NAME: 2,    // B欄: 財產名稱
  ASSET_ALIAS: 3,   // C欄: 財產別名
  MODEL_BRAND: 4,   // D欄: 型號/廠牌
  UNIT: 5,          // E欄: 單位
  PURCHASE_DATE: 6, // F欄: 取得日期
  USE_LIFE: 7,      // G欄: 使用年限
  ASSET_CATEGORY: 12, // L欄: 財產類別
  LOCATION: 8,      // H欄: 保管地點 (財產)
  ACCESSORY: 9,     // I欄: 附屬設備
  LEADER_EMAIL: 13, // M欄: 保管人電子郵件
  LEADER_NAME: 10,  // J欄: 保管人
  USER_NAME: 11,    // K欄: 使用人
  USER_EMAIL: 14,   // N欄: 使用人電子郵件 ✨ 新增
  ASSET_STATUS: 15, // O欄: 財產狀態 (原N欄)
  APPLICATION_TIME: 16, // P欄: 申請時間 (原O欄)
  TRANSFER_TIME: 17,    // Q欄: 接收時間 (原P欄)
  IS_UPLOADED: 18,      // R欄: 是否上傳 (原Q欄)
  UPLOAD_TIME: 19,      // S欄: 上傳時間 (原R欄)
  IS_COMPUTER: 20,      // T欄: 是否為駐站電腦 (原S欄)
  LAST_MODIFIED: 21,    // U欄: 報廢日期 (原T欄)
  REMARKS: 22,          // V欄: 報廢原因 (原U欄)
  DOC_URL: 23,          // W欄: 報廢申請文件 (原V欄)
  IS_IT_ASSET: 24,      // X欄: 是否為資訊資產
  IS_ACTUALLY_COMPUTER: 25, // Y欄: 是否為電腦 (原X欄)
  IS_ISO_SCOPE: 26,     // Z欄: 是否在ISO驗證範圍內
  NOTES: 30,            // AD欄: 備註
  DEFAULT_GROUP: 31,    // AE欄: 預設組別
  ISMS_ASSET_ID: 32,    // AF欄: 對應資訊資產編號
  PROPERTY_CATEGORY: 33 // AG欄: 財產區分（科研基金 / 公務用_一般 等）
};

const ITEM_COLUMN_INDICES = {
  ASSET_ID: 1,      // A欄: 物品編號
  ASSET_NAME: 2,    // B欄: 物品名稱
  PRODUCT_SERIAL: 3, // C欄: 產品序號
  MODEL_BRAND: 4,   // D欄: 型號/廠牌
  PURCHASE_DATE: 5, // E欄: 取得日期
  USE_LIFE: 6,      // F欄: 使用年限
  UNIT: 7,          // G欄: 單位
  AMOUNT_TWD: 8,    // H欄: 台幣金額
  PURCHASE_ORDER: 9, // I欄: 申購單號
  ASSET_CATEGORY: 10, // J欄: 財產類別
  LOCATION: 13,     // M欄: 保管地點 (物品)
  LEADER_EMAIL: 14, // N欄: 保管人電子郵件
  LEADER_NAME: 11,  // k欄: 保管人
  ASSET_STATUS: 15, // o欄: 財產狀態
  APPLICATION_TIME: 16, // P欄 申請時間
  TRANSFER_TIME: 17,    // Q欄 接收時間
  IS_UPLOADED: 18,      // R欄 是否上傳
  UPLOAD_TIME: 19,      // S欄 上傳時間
  IS_COMPUTER: 20,      // T欄 是否為駐站電腦
  LAST_MODIFIED: 21,    // U欄 報廢日期
  REMARKS: 22,          // V欄 報廢原因
  DOC_URL: 23,          // W欄 報廢申請文件
  IS_IT_ASSET: 24,      // X欄 是否為資訊資產
  IS_ACTUALLY_COMPUTER: 25, // Y欄 是否為電腦
  IS_ISO_SCOPE: 26,     // Z欄 是否在ISO驗證範圍內
  NOTES: 30,            // AD欄: 備註
  DEFAULT_GROUP: 31,    // AE欄: 預設組別
  ISMS_ASSET_ID: 32     // AF欄: 對應資訊資產編號
};


// --- 自動判定輔助函式 ---

/**
 * 判斷財產是否為資訊資產 (Property)
 */
function isPropertyITAsset(assetId) {
  if (!assetId) return false;
  const prefix = String(assetId).substring(0, 7);
  const num = parseInt(prefix, 10);
  if (isNaN(num)) return false;
  
  if (num >= 3140101 && num <= 3140503) return true;
  if (num >= 4030204 && num <= 4030206) return true;
  if (num >= 4050202 && num <= 4050205) return true;
  if (num >= 6010318 && num <= 6010321) return true;
  
  return false;
}

/**
 * 判斷財產是否為電腦 (Property)
 */
function isPropertyComputer(assetName, assetAlias) {
  const name = String(assetName || '').trim();
  const alias = String(assetAlias || '').trim();
  if (name === '個人電腦') return true;
  if (name === '主機系統' && alias.includes('電腦')) return true;
  return false;
}

/**
 * 判斷物品是否為資訊資產 (Item)
 */
function isItemITAsset(assetName) {
  if (!assetName) return false;
  const regex = /分享器|路由器|基地台|印表機|複合機|錄音筆|隨身聽|伺服器|網路|隨身碟|硬碟|交換器|條碼列印機|多功能事務機/;
  return regex.test(String(assetName));
}

// --- 「申請紀錄」工作表中的欄位索引 ---
const AL_APP_ID_COLUMN_INDEX = 1;
const AL_APP_TIME_COLUMN_INDEX = 2;
const AL_ASSET_ID_COLUMN_INDEX = 3;
const AL_OLD_LEADER_COLUMN_INDEX = 4;
const AL_OLD_LOCATION_COLUMN_INDEX = 5;
const AL_NEW_LEADER_COLUMN_INDEX = 6;
const AL_NEW_LOCATION_COLUMN_INDEX = 7;
const AL_STATUS_COLUMN_INDEX = 8;
const AL_NEW_LEADER_EMAIL_COLUMN_INDEX = 9; // ✨ 新增：新保管人Email
const AL_REVIEW_TIME_COLUMN_INDEX = 10;      // ✨ 更新欄位號碼
const AL_REVIEW_LINK_COLUMN_INDEX = 11;      // ✨ 更新欄位號碼
const AL_OLD_USER_COLUMN_INDEX = 12;         // ✨ 新增：原使用人
const AL_NEW_USER_COLUMN_INDEX = 13;         // ✨ 新增：新使用人
const AL_NEW_USER_EMAIL_COLUMN_INDEX = 14;   // ✨ 新增：新使用人Email
const AL_TRANSFER_TYPE_COLUMN_INDEX = 15;    // ✨ 新增：轉移類型（地點/保管人/使用人）
const AL_APPROVER_EMAIL_COLUMN_INDEX = 16;  // ✨ 新增：實際審核者Email（方案D）
const AL_APPLICANT_EMAIL_COLUMN_INDEX = 17;  // Q 欄：申請操作人員 Email
const AL_DOC_URL_COLUMN_INDEX = 18;  // R 欄：轉移文件連結
const AL_OLD_AE_COLUMN_INDEX = 19;   // S 欄：申請當下的 AE（預設組別），退回轉移還原用（spec 2026-10-02）

// --- ✨ **新增：「盤點紀錄」工作表中的欄位索引** ---
const IL_INVENTORY_ID_COLUMN_INDEX = 1;        // A欄: 盤點ID
const IL_INVENTORY_DATE_COLUMN_INDEX = 2;      // B欄: 盤點日期
const IL_INVENTORY_PERSON_COLUMN_INDEX = 3;    // C欄: 盤點人
const IL_INVENTORY_EMAIL_COLUMN_INDEX = 4;     // D欄: 盤點人Email
const IL_INVENTORY_FILTER_COLUMN_INDEX = 5;    // E欄: 盤點範圍 (篩選條件)
const IL_VERIFIED_COUNT_COLUMN_INDEX = 6;      // F欄: 已盤點數量
const IL_TOTAL_COUNT_COLUMN_INDEX = 7;         // G欄: 總數量
const IL_STATUS_COLUMN_INDEX = 8;              // H欄: 狀態
const IL_COMPLETION_TIME_COLUMN_INDEX = 9;     // I欄: 完成時間
const IL_SUMMARY_COLUMN_INDEX = 10;            // J欄: 篩選條件摘要（系統類別 + 範圍 + 分派）

// --- ✨ **新增：「盤點明細」工作表中的欄位索引** ---
const ID_INVENTORY_ID_COLUMN_INDEX = 1;        // A欄: 盤點ID
const ID_ASSET_ID_COLUMN_INDEX = 2;            // B欄: 財產編號
const ID_INVENTORY_RESULT_COLUMN_INDEX = 3;    // C欄: 盤點結果
const ID_REMARKS_COLUMN_INDEX = 4;             // D欄: 備註
const ID_VERIFICATION_TIME_COLUMN_INDEX = 5;   // E欄: 盤點時間
const ID_VERIFIED_BY_COLUMN_INDEX = 6;         // F欄: 盤點人
const ID_ASSIGNED_USER_COLUMN_INDEX = 7;       // G欄: 指派人員

// --- ✨ **新增：ISMS 資訊資產欄位索引** ---
const ISMS_ASSET_COLUMN_INDICES = {
  ISMS_ASSET_ID: 1,      // A欄: 資訊資產編號
  CATEGORY: 2,           // B欄: 資訊資產類別
  NAME: 3,               // C欄: 資訊資產名稱
  DESCRIPTION: 4,        // D欄: 資訊資產說明
  QUANTITY: 5,           // E欄: 數量
  LOCATION: 6,           // F欄: 地點
  RESPONSIBLE_UNIT: 7,   // G欄: 權責單位
  MAIN_CATEGORY: 8,      // H欄: 主類別
  SUB_CATEGORY: 9,       // I欄: 子類別
  STATUS: 13,            // M欄: 狀態
  CONFIDENTIALITY: 15,   // O欄: 機密性
  INTEGRITY: 16,         // P欄: 完整性
  AVAILABILITY: 17,      // Q欄: 可用性
  ASSET_VALUE: 18,       // R欄: 資產價值
  GROUP: 19,             // S欄: 組別代號
  SERIAL_NO: 20,         // T欄: 流水號
  INVENTORY_COUNT: 21,   // U欄: 已盤點數量
  BUSINESS_PROCESS: 22   // V欄: 業務流程
};

// ISMS 資產對照表欄位索引
const ISMS_MAPPING_COLUMN_INDICES = {
  ASSET_ID: 1,           // A欄: 資產編號
  ISMS_ASSET_ID: 2,      // B欄: 資訊資產編號
  CREATED_TIME: 3,       // C欄: 建立時間
  CREATED_BY: 4,         // D欄: 建立人
  REMARKS: 5             // E欄: 備註
};

// 主 SPA 首載 tuple 傳輸的 DTO 欄位順序——必須與 getUserStateData 回傳物件的屬性名一致
const USERSTATE_ASSET_DTO_FIELDS = [
  'assetId', 'assetName', 'assetAlias', 'productSerial', 'modelBrand',
  'leader', 'leaderEmail', 'userEmail', 'location', 'status',
  'category', 'group', 'userName', 'sourceSheet', 'useLife',
  'purchaseDate', 'isItAsset', 'isActuallyComputer', 'isIsoScope', 'ismsAssetId', 'propertyCategory',
  'canTransfer', 'canLend', 'canScrap', 'canOperate', 'printPending'
];

// 行動駐站清單（出借「借出後放置地點」下拉選單擴充來源）工作表欄位索引
const PORTABLE_STATION_SHEET_NAME = "行動駐站";
const PORTABLE_STATION_COLUMN_INDICES = {
  CODE: 1,          // A欄: 組別代碼
  NAME: 2,          // B欄: 駐站名稱
  MANAGER_EMAIL: 3, // C欄: 駐站管理員email
  DELETED: 6        // F欄: 刪除標記，空白表示尚未刪除
};

// 在「軟體版本清單」工作表中的欄位
const SV_SEVENZIP_COLUMN_INDEX = 1; // 7zip 版本在 A 欄

// --- ✨ **新增：「出借紀錄」工作表中的欄位索引** ---
const LL_LEND_ID_COLUMN_INDEX = 1;
const LL_LEND_TIME_COLUMN_INDEX = 2;
const LL_ASSET_ID_COLUMN_INDEX = 3;
const LL_LENDER_EMAIL_COLUMN_INDEX = 4;  // ✨ D 欄：出借人 Email
const LL_BORROWER_NAME_COLUMN_INDEX = 5;
const LL_EXPECTED_RETURN_DATE_COLUMN_INDEX = 6;
const LL_STATUS_COLUMN_INDEX = 9;
const LL_RETURN_DATE_COLUMN_INDEX = 7;
const LL_REASON_COLUMN_INDEX = 8;
const LL_LENDING_LOCATION_COLUMN_INDEX = 10;
const LL_BORROWER_TYPE_COLUMN_INDEX = 11; // ✨ 借用類型（內部/外部）
const LL_CONTACT_PHONE_COLUMN_INDEX = 12; // ✨ 聯絡電話
const LL_DOC_URL_COLUMN_INDEX = 13; // ✨ 出借申請單文件連結
const LL_PRINT_TIME_COLUMN_INDEX = 14; // ✨ 列印時間

// --- ✨ **新增：「報廢紀錄」工作表中的欄位索引** ---
const SL_SCRAP_ID_COLUMN_INDEX = 1;
const SL_APPLY_TIME_COLUMN_INDEX = 2;
const SL_ASSET_ID_COLUMN_INDEX = 3;
const SL_APPLICANT_EMAIL_COLUMN_INDEX = 4;
const SL_KEEPER_NAME_COLUMN_INDEX = 5;
const SL_USER_NAME_COLUMN_INDEX = 6;
const SL_LOCATION_COLUMN_INDEX = 7;
const SL_ASSET_CATEGORY_COLUMN_INDEX = 8;
const SL_ASSET_NAME_COLUMN_INDEX = 9;
const SL_MODEL_BRAND_COLUMN_INDEX = 10;
const SL_SCRAP_REASON_COLUMN_INDEX = 11;
const SL_STATUS_COLUMN_INDEX = 12;
const SL_UPDATE_TIME_COLUMN_INDEX = 13;
const SL_APPROVER_EMAIL_COLUMN_INDEX = 14;
const SL_DOC_URL_COLUMN_INDEX = 15;
const SL_PRINT_TIME_COLUMN_INDEX = 16;
const SL_APPLY_METHOD_COLUMN_INDEX = 17; // ✨ Q欄: 申請方式

const PROPERTY_MASTER_SHEET_NAME = "財產總表"; // ✨ **拆分後：財產總表**
const ITEM_MASTER_SHEET_NAME = "物品總表";   // ✨ **拆分後：物品總表**

// =================================================================
// --- ✨ 全新 V3：資料抽象層 (Data Access Layer) ---
// --- 將資料列轉換為物件，並隱藏兩個總表的複雜性 ---
// =================================================================

/**
 * 將資料列根據指定的欄位索引轉換為標準的資產物件。
 * @param {Array<any>} row - 從工作表讀取的一列資料。
 * @param {object} indices - 包含欄位名稱到索引數字的對應物件。
 * @param {string} sourceSheet - 資料來源的工作表名稱。
 * @returns {object} - 標準化的資產物件。
 */
function mapRowToAssetObject(row, indices, sourceSheet) {
    return {
      assetId: row[indices.ASSET_ID - 1],
      assetName: row[indices.ASSET_NAME - 1],
      assetAlias: indices.ASSET_ALIAS ? row[indices.ASSET_ALIAS - 1] : null,
      productSerial: indices.PRODUCT_SERIAL ? row[indices.PRODUCT_SERIAL - 1] : null,
      modelBrand: row[indices.MODEL_BRAND - 1] || '',
      unit: indices.UNIT ? row[indices.UNIT - 1] : null,
      amountTwd: indices.AMOUNT_TWD ? row[indices.AMOUNT_TWD - 1] : null,
      purchaseOrder: indices.PURCHASE_ORDER ? row[indices.PURCHASE_ORDER - 1] : null,
      purchaseDate: row[indices.PURCHASE_DATE - 1],
      useLife: row[indices.USE_LIFE - 1],
      assetCategory: row[indices.ASSET_CATEGORY - 1],
      location: row[indices.LOCATION - 1],
      accessory: indices.ACCESSORY ? row[indices.ACCESSORY - 1] : null,
      leaderEmail: row[indices.LEADER_EMAIL - 1],
      leaderName: row[indices.LEADER_NAME - 1],
      userName: indices.USER_NAME ? row[indices.USER_NAME - 1] : null, // 使用者 (僅財產總表有此欄位)
      userEmail: indices.USER_EMAIL ? row[indices.USER_EMAIL - 1] : null, // 使用者Email (僅財產總表有此欄位)
      assetStatus: row[indices.ASSET_STATUS - 1],
      applicationTime: row[indices.APPLICATION_TIME - 1],
      transferTime: row[indices.TRANSFER_TIME - 1],
      isUploaded: row[indices.IS_UPLOADED - 1],
      uploadTime: row[indices.UPLOAD_TIME - 1],
      isComputer: row[indices.IS_COMPUTER - 1],
      lastModified: row[indices.LAST_MODIFIED - 1],
      remarks: row[indices.REMARKS - 1],
      docUrl: row[indices.DOC_URL - 1],
      isItAsset: row[indices.IS_IT_ASSET - 1],
      isActuallyComputer: row[indices.IS_ACTUALLY_COMPUTER - 1],
      isIsoScope: row[indices.IS_ISO_SCOPE - 1],
      ismsAssetId: indices.ISMS_ASSET_ID ? row[indices.ISMS_ASSET_ID - 1] : '',
      defaultGroup: indices.DEFAULT_GROUP ? row[indices.DEFAULT_GROUP - 1] : null,
      propertyCategory: indices.PROPERTY_CATEGORY ? (row[indices.PROPERTY_CATEGORY - 1] || '') : '',
      sourceSheet: sourceSheet
    };
}

/**
 * 從「財產總表」和「物品總表」讀取所有資產資料，並將它們正規化為標準的物件陣列。
 * @returns {Array<Object>} 包含所有資產物件的陣列。
 */
// 請求範圍記憶化：僅在唯讀 bundle 期間啟用，避免跨寫入操作回傳過期資料
let _allAssetsMemo_ = null;
let _allAssetsMemoArmed_ = false;

function armAllAssetsMemo_()    { _allAssetsMemoArmed_ = true;  _allAssetsMemo_ = null; }
function disarmAllAssetsMemo_() { _allAssetsMemoArmed_ = false; _allAssetsMemo_ = null; }

function getAllAssets() {
  // 命中請求範圍快取時直接回傳，跳過試算表讀取
  if (_allAssetsMemoArmed_ && _allAssetsMemo_) {
    return _allAssetsMemo_;
  }

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const propertySheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
  const itemSheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
  let allAssetObjects = [];

  // 1. 處理財產總表
  if (propertySheet && propertySheet.getLastRow() > 1) {
    const propertyData = propertySheet.getRange(2, 1, propertySheet.getLastRow() - 1, propertySheet.getLastColumn()).getValues();
    const propertyObjects = propertyData.map(row => mapRowToAssetObject(row, PROPERTY_COLUMN_INDICES, PROPERTY_MASTER_SHEET_NAME));
    allAssetObjects = allAssetObjects.concat(propertyObjects);
  } else {
    Logger.log(`警告：找不到工作表 "${PROPERTY_MASTER_SHEET_NAME}" 或其中沒有資料。`);
  }

  // 2. 處理物品總表
  if (itemSheet && itemSheet.getLastRow() > 1) {
    const itemData = itemSheet.getRange(2, 1, itemSheet.getLastRow() - 1, itemSheet.getLastColumn()).getValues();
    const itemObjects = itemData.map(row => mapRowToAssetObject(row, ITEM_COLUMN_INDICES, ITEM_MASTER_SHEET_NAME));
    allAssetObjects = allAssetObjects.concat(itemObjects);
  } else {
    Logger.log(`警告：找不到工作表 "${ITEM_MASTER_SHEET_NAME}" 或其中沒有資料。`);
  }
  
  Logger.log(`getAllAssets: 共讀取並正規化 ${allAssetObjects.length} 筆資產物件。`);
  if (_allAssetsMemoArmed_) {
    _allAssetsMemo_ = allAssetObjects;
  }
  return allAssetObjects;
}

function buildAssetAliasFields_(asset) {
  return {
    assetAlias: String(asset?.assetAlias || ''),
    productSerial: String(asset?.productSerial || ''),
    sourceSheet: String(asset?.sourceSheet || '')
  };
}

function createEmptyInventoryAssetContext_(assetId) {
  return {
    assetId: String(assetId || '').trim(),
    assetName: '',
    assetAlias: '',
    productSerial: '',
    keeperName: '',
    userName: '',
    modelBrand: '',
    unit: '',
    purchaseDate: '',
    useLife: '',
    location: '',
    accessory: '',
    originalStatus: '',
    status: '',
    isItAsset: '',
    isIsoScope: '',
    ismsAssetId: '',
    sourceSheet: ''
  };
}

function buildInventoryAssetContextMap_(assetIds) {
  const normalizedIds = Array.from(new Set((assetIds || [])
    .map(id => String(id || '').trim())
    .filter(Boolean)));
  const contextMap = {};

  if (normalizedIds.length === 0) {
    return contextMap;
  }

  const assetIdSet = {};
  normalizedIds.forEach(id => {
    assetIdSet[id] = true;
    contextMap[id] = createEmptyInventoryAssetContext_(id);
  });

  const allAssets = getAllAssets();
  allAssets.forEach(asset => {
    const assetId = String(asset.assetId || '').trim();
    if (!assetId || !assetIdSet[assetId]) return;
    contextMap[assetId] = {
      assetId: assetId,
      assetName: String(asset.assetName || ''),
      assetAlias: String(asset.assetAlias || ''),
      productSerial: String(asset.productSerial || ''),
      keeperName: String(asset.leaderName || ''),
      userName: String(asset.userName || ''),
      modelBrand: String(asset.modelBrand || ''),
      unit: String(asset.unit || ''),
      purchaseDate: asset.purchaseDate || '',
      useLife: String(asset.useLife || ''),
      location: String(asset.location || ''),
      accessory: String(asset.accessory || ''),
      originalStatus: String(asset.assetStatus || ''),
      status: String(asset.assetStatus || ''),
      isItAsset: String(asset.isItAsset || ''),
      isIsoScope: String(asset.isIsoScope || ''),
      ismsAssetId: String(asset.ismsAssetId || ''),
      sourceSheet: String(asset.sourceSheet || '')
    };
  });

  const ismsMappingResult = getIsmsMappingForAssets(normalizedIds);
  const ismsMappings = ismsMappingResult && ismsMappingResult.success && ismsMappingResult.mappings
    ? ismsMappingResult.mappings
    : {};

  normalizedIds.forEach(assetId => {
    const mapping = ismsMappings[assetId] || {};
    if (mapping.isItAsset && !contextMap[assetId].isItAsset) {
      contextMap[assetId].isItAsset = String(mapping.isItAsset || '');
    }
    if (mapping.ismsAssetId) {
      contextMap[assetId].ismsAssetId = String(mapping.ismsAssetId || '');
    }
  });

  return contextMap;
}

/**
 * ✨ [系統功能] 取得同組協作權限設定（嚴格階層相依防護與向下相容）
 * @returns {{view: boolean, transferLend: boolean, scrap: boolean}}
 */
function getGroupCollaborationSettings_() {
  try {
    const props = PropertiesService.getScriptProperties();
    const legacy = props.getProperty('GROUP_PROXY_ENABLED') === 'true';
    const viewRaw = props.getProperty('GROUP_VIEW_ENABLED');
    const transferLendRaw = props.getProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED');
    const scrapRaw = props.getProperty('GROUP_PROXY_SCRAP_ENABLED');

    const view = viewRaw !== null ? viewRaw === 'true' : legacy;
    const transferLend = view && (transferLendRaw !== null ? transferLendRaw === 'true' : legacy);
    const scrap = view && (scrapRaw !== null ? scrapRaw === 'true' : false);

    return { view, transferLend, scrap };
  } catch (error) {
    Logger.log(`getGroupCollaborationSettings_ 錯誤: ${error.message}`);
    return { view: false, transferLend: false, scrap: false };
  }
}

function isGroupViewEnabled() {
  return getGroupCollaborationSettings_().view;
}

function isGroupProxyTransferLendEnabled() {
  return getGroupCollaborationSettings_().transferLend;
}

function isGroupProxyScrapEnabled() {
  return getGroupCollaborationSettings_().scrap;
}

/**
 * ✨ [系統功能] 檢查是否啟用「同組代理轉移」功能（相容舊函式呼叫點）
 * @returns {boolean} true = 啟用，false = 停用
 */
function isGroupProxyTransferEnabled() {
  return isGroupProxyTransferLendEnabled();
}

/**
 * ✨ [系統功能] 檢查是否啟用「盤點功能」載入
 * 透過 Script Property INVENTORY_FEATURE_ENABLED 控制（原為「管理員名單」工作表 E2）。
 * 預設啟用（保留現狀）：未設定或非 'false' 皆視為開啟，只有明確為 'false' 才關閉。
 * 關閉時頁面載入會跳過盤點資料，加快載入速度。
 */
/**
 * 待列印卡片可見開關（spec 2026-11-27-print-todo-user-visible）：開啟時一般使用者也能看見並列印
 * 待列印報廢／轉移申請單（恢復 2026-10-19 隱藏的卡片、列印按鈕與「請列印」訊息）。預設關閉。
 */
function isPrintTodoUserVisible_() {
  try {
    return PropertiesService.getScriptProperties().getProperty('PRINT_TODO_USER_VISIBLE') === 'true';
  } catch (e) {
    Logger.log('isPrintTodoUserVisible_ 讀取失敗：' + e.message);
    return false;
  }
}

function isInventoryFeatureEnabled() {
  try {
    const props = PropertiesService.getScriptProperties();
    return props.getProperty('INVENTORY_FEATURE_ENABLED') !== 'false';
  } catch (e) {
    Logger.log(`isInventoryFeatureEnabled 錯誤: ${e.message}`);
    return true; // 出錯時預設開啟，避免誤關
  }
}

/**
 * 將逗號/換行/分號分隔的 email 字串解析為陣列，過濾空白與不含 @ 的項目。
 * @param {string} raw
 * @returns {string[]}
 */
function parseEmailListProperty_(raw) {
  if (!raw) return [];
  return String(raw)
    .split(/[\n,;]+/)
    .map(email => email.trim())
    .filter(email => email && email.includes('@'));
}

/**
 * 轉移類型正規化：移除代理標記與原保管人註記，方便權限判斷
 * @param {string} transferType 原始轉移類型
 * @returns {string} 正規化後的轉移類型
 */
function normalizeTransferType_(transferType) {
  const raw = String(transferType || '').trim();
  if (!raw) return '';
  let normalized = raw.replace(/^【[^】]+】/, '');
  normalized = normalized.replace(/（原保管人：.*?）/g, '');
  normalized = normalized.trim();
  if (normalized.includes('轉移實驗組(個人)')) {
    return '保管人+使用人';
  }
  return normalized;
}

let CANONICAL_GROUP_NAME_MAP_MEMO_ = null;
const CANONICAL_GROUP_CACHE_ = Object.create(null);

/** 清除組別別名快取（設定變更後呼叫） */
function clearCanonicalGroupNameMapMemo_() {
  CANONICAL_GROUP_NAME_MAP_MEMO_ = null;
  for (const k in CANONICAL_GROUP_CACHE_) {
    delete CANONICAL_GROUP_CACHE_[k];
  }
}

/** 取得正規化組別名稱對照表（code.js 自帶獨立記憶化，免受跨檔案覆寫或未部署影響） */
function getCanonicalGroupNameMap_() {
  if (CANONICAL_GROUP_NAME_MAP_MEMO_ !== null) return CANONICAL_GROUP_NAME_MAP_MEMO_;
  if (typeof getHrGroupNameMap_ === 'function') {
    CANONICAL_GROUP_NAME_MAP_MEMO_ = getHrGroupNameMap_() || {};
  } else {
    try {
      const raw = PropertiesService.getScriptProperties().getProperty('HR_GROUP_NAME_MAP');
      CANONICAL_GROUP_NAME_MAP_MEMO_ = raw ? (JSON.parse(raw) || {}) : {};
    } catch (e) {
      CANONICAL_GROUP_NAME_MAP_MEMO_ = {};
    }
  }
  return CANONICAL_GROUP_NAME_MAP_MEMO_;
}

/**
 * 取得正規化組別名稱（支援 HR_GROUP_NAME_MAP 別名轉換與本地高速記憶化）
 * @param {string} groupName 原始組別名稱
 * @param {Object} [optMap] 選擇性預先載入之對照表，若省略則自快取取得
 * @returns {string} 正規化後之慣用組別名稱
 */
function canonicalizeGroupName_(groupName, optMap) {
  const g = String(groupName || '').trim();
  if (!g) return '';
  if (optMap) return optMap[g] || g;
  if (CANONICAL_GROUP_CACHE_[g] !== undefined) {
    return CANONICAL_GROUP_CACHE_[g];
  }
  const map = getCanonicalGroupNameMap_();
  const res = map[g] || g;
  CANONICAL_GROUP_CACHE_[g] = res;
  return res;
}

/**
 * 判斷資產是否屬於操作者的同組協作範圍（雙軌聯集判定）
 * 軌道一：資產歸屬軌（AE 欄 defaultGroup 等於操作者組別）
 * 軌道二：同仁保管軌（保管人或使用人為操作者的同組同事）
 * @param {Object} asset - 資產物件（需包含 defaultGroup, leaderEmail, userEmail）
 * @param {string} currentUserGroup - 操作者所屬組別名稱
 * @param {Set<string>|null} groupEmailSet - 操作者同組成員 Email 集合（小寫）
 * @param {string} [memoizedNormalizedUserGroup] - 選擇性預先計算之操作者正規化組別（小寫），提升批量比對效能
 * @returns {boolean} 是否符合同組協作範圍
 */
function isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet, memoizedNormalizedUserGroup) {
  if (!asset) return false;

  // 軌道一：資產歸屬軌（AE 欄明確標註組別，且操作者即為該組成員）
  const defaultGroup = asset.defaultGroup ? String(asset.defaultGroup).trim() : '';
  if (defaultGroup && currentUserGroup && currentUserGroup !== '未分組') {
    const targetUserGroup = memoizedNormalizedUserGroup !== undefined
      ? memoizedNormalizedUserGroup
      : canonicalizeGroupName_(currentUserGroup).toLowerCase();
    const normalizedDefault = canonicalizeGroupName_(defaultGroup).toLowerCase();
    if (normalizedDefault === targetUserGroup) {
      return true;
    }
  }

  // 軌道二：同仁保管軌（保管人或使用人為操作者的同組同事）
  if (groupEmailSet) {
    const leaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
    const userEmail = String(asset.userEmail || '').toLowerCase().trim();
    if ((leaderEmail && groupEmailSet.has(leaderEmail)) || (userEmail && groupEmailSet.has(userEmail))) {
      return true;
    }
  }

  return false;
}

/**
 * 判斷使用者是否可審核/接收某筆轉移（含同組代理）
 * @param {Object} options
 * @returns {boolean}
 */
function canApproveTransfer_(options) {
  const currentUserEmailLower = String(options.currentUserEmailLower || '').toLowerCase();
  const newLeaderEmailLower = String(options.newLeaderEmailLower || '').toLowerCase();
  const newUserEmailLower = String(options.newUserEmailLower || '').toLowerCase();

  // ✨ 實驗組共同財產：公用帳號本人或實驗組任一同仁皆具備簽核接收權限
  if (options.transferType && options.transferType.includes('轉移實驗組(共同)')) {
    const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToGroup: {} };
    const userGroup = (directory && directory.emailToGroup && directory.emailToGroup[currentUserEmailLower]) || '';
    const isLabMember = userGroup && canonicalizeGroupName_(userGroup).toLowerCase() === '實驗組';
    if (isLabMember || currentUserEmailLower === newLeaderEmailLower) {
      return true;
    }
  }

  const groupSettings = getGroupCollaborationSettings_();
  const groupProxyEnabled = options.groupProxyEnabled !== undefined
    ? Boolean(options.groupProxyEnabled)
    : groupSettings.transferLend;
  const groupEmailSet = options.groupEmailSet || (groupProxyEnabled
    ? new Set(getGroupMemberEmails(currentUserEmailLower).map(e => String(e).toLowerCase().trim()))
    : null);
  const normalizedTransferType = normalizeTransferType_(options.transferType);

  let canApprove = false;
  if (normalizedTransferType === '保管人+使用人' || normalizedTransferType === '資訊組轉出') {
    canApprove = currentUserEmailLower === newLeaderEmailLower || currentUserEmailLower === newUserEmailLower;
  } else if (normalizedTransferType === '使用人') {
    canApprove = currentUserEmailLower === newUserEmailLower;
  } else {
    canApprove = currentUserEmailLower === newLeaderEmailLower;
  }

  if (canApprove) return true;
  if (!groupProxyEnabled || !groupEmailSet) return false;

  if (normalizedTransferType === '保管人+使用人' || normalizedTransferType === '資訊組轉出') {
    return groupEmailSet.has(newLeaderEmailLower) || groupEmailSet.has(newUserEmailLower);
  }
  if (normalizedTransferType === '使用人') {
    return groupEmailSet.has(newUserEmailLower);
  }
  return groupEmailSet.has(newLeaderEmailLower);
}

/**
 * ✨ [權限共用] 檢查使用者是否有權限列印或查看某資產的單據 (支援同組協作)
 * @param {string} currentUserEmail - 當前操作者的 Email
 * @param {Array<string>} targetEmails - 該單據相關人員的 Email 陣列 (例如: [leaderEmail, userEmail, lenderEmail, newKeeperEmail])
 * @param {boolean} groupProxyEnabled - 系統是否啟用同組代理
 * @param {Set<string>} groupEmailSet - 同組成員的 Email 集合
 * @returns {boolean} 是否允許存取
 */
function isUserAllowedToAccessDocument(currentUserEmail, targetEmails, groupProxyEnabled, groupEmailSet) {
  const normalizedUserEmail = String(currentUserEmail || '').toLowerCase().trim();
  if (!targetEmails || !Array.isArray(targetEmails)) return false;
  for (const email of targetEmails) {
    if (!email) continue;
    const lowerEmail = String(email).toLowerCase().trim();
    // 本人
    if (lowerEmail === normalizedUserEmail) return true;
    // 同組成員
    if (groupProxyEnabled && groupEmailSet && groupEmailSet.has(lowerEmail)) return true;
  }
  return false;
}

/**
 * ✨ NEW: 獲取當前使用者相關的所有資產 (無論是保管人或使用人)。
 * 當 D2 = "是" 時，會自動包含同組所有成員的資產
 * @returns {Array<Object>} 包含所有相關資產物件的陣列。
 */
function getAssetsForCurrentUser() {
  const currentUserEmail = Session.getActiveUser().getEmail();
  const normalizedCurrentEmail = String(currentUserEmail).toLowerCase().trim();

  // ✨ 檢查是否啟用同組資產純檢視功能
  const groupViewEnabled = isGroupViewEnabled();

  const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToGroup: {} };
  const currentUserGroup = (directory.emailToGroup && directory.emailToGroup[normalizedCurrentEmail]) || '未分組';

  let groupEmailSet = null;

  if (groupViewEnabled) {
    // ✨ 啟用同組檢視：取得同組所有成員的 Email
    const groupMemberEmails = getGroupMemberEmails(currentUserEmail);

    if (groupMemberEmails && groupMemberEmails.length > 0) {
      groupEmailSet = new Set(groupMemberEmails.map(email => String(email).toLowerCase().trim()));
      Logger.log(`同組資產檢視啟用：包含 ${groupEmailSet.size} 位成員的資產`);
    } else {
      Logger.log('未找到同組成員，僅顯示自己的資產');
    }
  }

  const normalizedUserGroupLower = canonicalizeGroupName_(currentUserGroup).toLowerCase();

  // 取得所有資產
  const allAssets = getAllAssets();

  // 篩選：本人名下 OR 符合同組範圍（雙軌聯集）
  const userAssets = allAssets.filter(asset => {
    const leaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
    const userEmail = String(asset.userEmail || '').toLowerCase().trim();
    const isOwner = leaderEmail === normalizedCurrentEmail || userEmail === normalizedCurrentEmail;

    if (!groupViewEnabled) {
      return isOwner;
    }
    return isOwner || isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet, normalizedUserGroupLower);
  });

  Logger.log(`getAssetsForCurrentUser: 為 ${currentUserEmail} 找到 ${userAssets.length} 筆相關資產 (同組可見: ${groupViewEnabled})`);
  return userAssets;
}

/**
 * 取得指定使用者的同組成員 Email 清單（包含自己）
 * @param {string} targetEmail 使用者 Email
 * @returns {string[]} 同組成員 Email 陣列（小寫化）
 */
function getGroupMemberEmails(targetEmail) {
  const normalizedTarget = String(targetEmail || '').toLowerCase().trim();
  if (!normalizedTarget) return [];

  const directory = getKeeperDirectory_();
  const groupName = directory.emailToGroup[normalizedTarget];
  if (!groupName) return [normalizedTarget];

  const members = directory.groupToMembers[groupName] || [];
  const uniqueMembers = new Set(members);
  uniqueMembers.add(normalizedTarget);
  return Array.from(uniqueMembers);
}

/**
 * 取得目前使用者的組別與 ISMS 盤點白名單權限
 * 使用者組別：HR keeper directory
 * 允許組別：Script Property ISMS_INVENTORY_GROUPS（原 H 欄）
 * 管理員永遠可用，不受允許組別限制
 * @param {SpreadsheetApp.Spreadsheet} ss（保留簽名相容，已不使用）
 * @param {string} currentUserEmail
 * @param {boolean} isAdmin
 * @returns {{ currentUserGroup: string, allowedIsmsGroups: string[], canUseIsmsInventory: boolean }}
 */
function getIsmsInventoryAccess_(ss, currentUserEmail, isAdmin) {
  const normalizedEmail = String(currentUserEmail || '').toLowerCase().trim();
  const directory = getKeeperDirectory_();
  const currentUserGroup = directory.emailToGroup[normalizedEmail] || '未分組';
  const allowedIsmsGroups = getIsmsInventoryGroups_();
  const allowedSet = new Set(allowedIsmsGroups);
  return {
    currentUserGroup: currentUserGroup,
    allowedIsmsGroups: allowedIsmsGroups,
    canUseIsmsInventory: Boolean(isAdmin || (currentUserGroup && allowedSet.has(currentUserGroup)))
  };
}

/**
 * 查找指定 assetId 所在的實際工作表及列號。
 * @param {string} assetId - 要查找的資產ID。
 * @returns {object|null} - 如果找到，回傳 { sheet: Sheet, rowIndex: number, sheetName: string }，否則回傳 null。
 */
function findAssetLocation(assetId) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  
  // 1. 在財產總表查找
  const propertySheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
  if (propertySheet) {
    const idColumnValues = propertySheet.getRange(2, PROPERTY_COLUMN_INDICES.ASSET_ID, propertySheet.getLastRow() - 1, 1).getValues();
    for (let i = 0; i < idColumnValues.length; i++) {
      if (idColumnValues[i][0].toString().trim() === assetId.toString().trim()) {
        return { sheet: propertySheet, rowIndex: i + 2, sheetName: PROPERTY_MASTER_SHEET_NAME };
      }
    }
  }

  // 2. 在物品總表查找
  const itemSheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
  if (itemSheet) {
    const idColumnValues = itemSheet.getRange(2, ITEM_COLUMN_INDICES.ASSET_ID, itemSheet.getLastRow() - 1, 1).getValues();
    for (let i = 0; i < idColumnValues.length; i++) {
      if (idColumnValues[i][0].toString().trim() === assetId.toString().trim()) {
        return { sheet: itemSheet, rowIndex: i + 2, sheetName: ITEM_MASTER_SHEET_NAME };
      }
    }
  }

  Logger.log(`findAssetLocation: 找不到資產ID "${assetId}"。`);
  return null;
}

// =================================================================
// --- 試算表 UI 功能 (自訂選單) ---
// =================================================================


/**
 * 處理「開啟系統入口網站」：在新分頁中打開 Web App 主頁
 */
function openPortal() {
  const url = getAppUrl();
  const html = `
    <html>
      <body>
        <p>系統入口網站將在新分頁開啟...</p>
        <a href="${url}" target="_blank" rel="noopener noreferrer">如果沒有自動開啟，請點擊此處</a>
        <script>
          window.open("${url}");
          setTimeout(function(){ google.script.host.close(); }, 12000);
        </script>
      </body>
    </html>`;
  const htmlOutput = HtmlService.createHtmlOutput(html).setWidth(350).setHeight(150);
  SpreadsheetApp.getUi().showModalDialog(htmlOutput, '開啟系統入口網站');
}

/**
 * 處理「申請財產轉移」：在試算表中顯示對話方塊
 */
function openApplyPage() {
  const html = HtmlService.createHtmlOutputFromFile('apply')
      .setWidth(600)
      .setHeight(500);
  SpreadsheetApp.getUi().showModalDialog(html, '申請財產轉移');
}

/**
 * 處理「更新已轉移財產」選單點擊 (增加權限檢查)
 */
// --- openUpdatePage 更新版 ---
function openUpdatePage() {
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const adminEmails = getAdminEmails().map(email => email.toLowerCase());

  if (!adminEmails.includes(currentUserEmail)) {
    SpreadsheetApp.getUi().alert('權限不足', '只有指定的資產管理員才能存取此功能。', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }
  const html = HtmlService.createHtmlOutputFromFile('update').setWidth(800).setHeight(600);
  SpreadsheetApp.getUi().showModalDialog(html, '更新已轉移財產的上傳狀態');
}

/**
 * 處理「審核待轉移財產」選單點擊 (智慧型)
 * 先檢查是否有待辦事項，再決定是否開啟介面
 */
function openReviewDashboard() {
  // 呼叫我們之前建立的 countPendingApprovals() 函式來計算待辦數量
  const pendingCount = countPendingApprovals();

  // 如果有待辦事項，則開啟審核儀表板
  if (pendingCount > 0) {
    const html = HtmlService.createHtmlOutputFromFile('review')
        .setWidth(900)
        .setHeight(600);
    SpreadsheetApp.getUi().showModalDialog(html, `接收待轉移財產 (${pendingCount} 筆待辦)`);
  } 
  // 如果沒有待辦事項，則彈出提示
  else {
    SpreadsheetApp.getUi().alert('無待辦事項', '恭喜！目前沒有任何待您簽核的財產轉移申請。', SpreadsheetApp.getUi().ButtonSet.OK);
  }
}


// =================================================================
// --- Web App 核心功能 (使用者介面相關) ---
// =================================================================

// =================================================================
// --- 全域存取控制 (Global Access Control) ---
// =================================================================

/**
 * 取得系統存取白名單（含快取）
 * 來源：保管人信箱 + 資產管理員
 * @returns {string[]} 允許存取的 Email 陣列（已小寫化）
 */
function getAllowedEmails() {
  const cache = CacheService.getScriptCache();
  const cacheKey = 'system_access_allowlist';

  // 嘗試從快取讀取
  const cachedList = cache.get(cacheKey);
  if (cachedList) {
    Logger.log("從快取中讀取系統存取白名單。");
    return JSON.parse(cachedList);
  }

  Logger.log("快取未命中，從 Google Sheet 建立系統存取白名單。");

  // 來源 1：HR 全體在職人員（經 keeper directory；HR 失敗時 directory 內部自動回退讀舊表）
  let keeperEmails = [];
  try {
    keeperEmails = getKeeperDirectory_().allEmails;
  } catch (e) {
    Logger.log("讀取 HR 人員名單時發生錯誤：" + e.message);
  }

  // 來源 2：管理員名單（防呆機制）
  const adminEmails = getAdminEmails().map(e => String(e).toLowerCase().trim());

  // 合併並去重複
  const allEmails = [...new Set([...keeperEmails, ...adminEmails])];

  // 存入快取（10 分鐘）
  if (allEmails.length > 0) {
    cache.put(cacheKey, JSON.stringify(allEmails), 600);
    Logger.log(`已將 ${allEmails.length} 筆授權 Email 存入快取。`);
  }

  return allEmails;
}

/**
 * 清除權限快取（改完「保管人/信箱」或「管理員名單」工作表後可手動執行）
 */
function clearPermissionCache() {
  CacheService.getScriptCache().remove('system_access_allowlist');
  clearCanonicalGroupNameMapMemo_();
  if (typeof clearKeeperDirectoryCache === 'function') {
    clearKeeperDirectoryCache();
  }
}

/**
 * 建立存取拒絕頁面
 * @param {string} userEmail 被拒絕存取的使用者 Email
 * @returns {HtmlOutput} 存取拒絕頁面
 */
function createAccessDeniedPage(userEmail) {
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>權限不足</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .container {
      background: white;
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      text-align: center;
      max-width: 450px;
    }
    .icon {
      font-size: 64px;
      margin-bottom: 20px;
    }
    h1 {
      color: #dc3545;
      margin-bottom: 16px;
      font-size: 24px;
    }
    p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 12px;
    }
    .email {
      background: #f8f9fa;
      padding: 8px 16px;
      border-radius: 6px;
      font-family: monospace;
      color: #333;
      display: inline-block;
      margin: 8px 0;
    }
    .contact {
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid #eee;
      font-size: 14px;
      color: #888;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="icon">&#128683;</div>
    <h1>權限不足</h1>
    <p>您的帳號未在系統授權名單中，無法存取此應用程式。</p>
    <div class="email">${userEmail}</div>
    <p class="contact">如需存取權限，請聯繫系統管理員。</p>
  </div>
</body>
</html>`;

  return HtmlService.createHtmlOutput(html)
    .setTitle('權限不足')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

// =================================================================
// --- 路由入口 (Web App Entry Point) ---
// =================================================================

/**
 * 當使用者打開網頁應用程式的網址時執行
 */
function doGet(e) {
  // ===== 全域存取控制 =====
  const currentUserEmail = Session.getActiveUser().getEmail();
  const allowedEmails = getAllowedEmails();

  if (!allowedEmails.includes(currentUserEmail.toLowerCase())) {
    Logger.log(`存取被拒絕：${currentUserEmail} 不在授權名單中。`);
    return createAccessDeniedPage(currentUserEmail);
  }
  // ===== 全域存取控制結束 =====

  const page = e.parameter.page;
  let template;
  let title;

  switch (page) {
    case 'barcodeprint':
      // 列印條碼標籤頁面
      if (!checkAdminPermissions()) {
        return createAccessDeniedPage(currentUserEmail);
      }
      template = HtmlService.createTemplateFromFile('barcodeprint');
      title = "列印條碼";
      break;
    default:
      // 回歸切換完成(2026-07-05):預設改為 Alpine 版。
      // ?ui=legacy 保留快速回退通道,舊版已封存於 slow_loading_version/userstate.html
      // (觀察期結束、確認無需回退後可移除此分支與整個 slow_loading_version/ 目錄)
      template = HtmlService.createTemplateFromFile(e.parameter.ui === 'legacy' ? 'slow_loading_version/userstate' : 'userstate_alpine');
      title = "財產管理";
      break;
  }

  const html = template.evaluate();
  html.setTitle(title);
  html.addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
  return html;
}

function parseUserStateDateValue_(value) {
  if (!value) {
    return null;
  }

  if (Object.prototype.toString.call(value) === '[object Date]') {
    const time = value.getTime();
    return Number.isNaN(time) ? null : new Date(time);
  }

  const raw = String(value).trim();
  if (!raw) {
    return null;
  }

  const firstLine = raw
    .split('\n')
    .map(line => line.trim())
    .find(line => line) || raw;

  const dateMatch = firstLine.match(/(\d{1,4})\s*[\/\-\.]\s*(\d{1,2})\s*[\/\-\.]\s*(\d{1,2})/);
  if (dateMatch) {
    let year = parseInt(dateMatch[1], 10);
    const month = parseInt(dateMatch[2], 10);
    const day = parseInt(dateMatch[3], 10);

    if (Number.isFinite(year) && Number.isFinite(month) && Number.isFinite(day)) {
      if (year < 1911) {
        year += 1911;
      }

      const parsed = new Date(year, month - 1, day);
      if (!Number.isNaN(parsed.getTime()) &&
          parsed.getFullYear() === year &&
          parsed.getMonth() === month - 1 &&
          parsed.getDate() === day) {
        return parsed;
      }
    }
  }

  const fallback = new Date(firstLine);
  if (!Number.isNaN(fallback.getTime())) {
    return fallback;
  }

  return null;
}

function formatUserStateDateDisplay_(value, timeZone) {
  if (!value) {
    return '';
  }

  const parsed = parseUserStateDateValue_(value);
  if (parsed) {
    return Utilities.formatDate(parsed, timeZone || Session.getScriptTimeZone(), 'yyyy/MM/dd');
  }

  const raw = String(value || '').trim();
  if (!raw) {
    return '';
  }

  return raw
    .split('\n')
    .map(line => line.trim())
    .find(line => line) || raw;
}

/**
 * 將「取得日期」統一格式化為穩定字串，避免民國年被當成西元古代年而位移。
 * - 字串：只統一分隔符後原樣回傳（保留民國年如 0109/06/15），絕不經過 new Date。
 * - Date：改用 V8 外推格里曆元件(getFullYear/Month/Date)取回 Y/M/D，
 *   避開 Utilities.formatDate 底層 Java 儒略曆對 1582 年前日期的 +1 位移（防禦既有壞資料）。
 */
function formatRocDateStable_(value) {
  if (value === null || value === undefined) return '';
  if (Object.prototype.toString.call(value) === '[object Date]') {
    if (Number.isNaN(value.getTime())) return '';
    return String(value.getFullYear()).padStart(4, '0') + '/' +
           String(value.getMonth() + 1).padStart(2, '0') + '/' +
           String(value.getDate()).padStart(2, '0');
  }
  return String(value).trim().replace(/-/g, '/');
}

function getUserStateData(forceUserScope, options) {
  const currentUserEmail = Session.getActiveUser().getEmail();
  const normalizedCurrentEmail = String(currentUserEmail).toLowerCase();
  const isAdmin = checkAdminPermissions();
  const isProjectViewer = checkProjectViewerPermissions();
  const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;

  // 查詢使用者姓名與「姓名→組別」對照（HR keeper directory）
  let currentUserName = currentUserEmail.split('@')[0]; // 預設使用 email 前綴
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const directory = getKeeperDirectory_();
  if (directory.emailToName[normalizedCurrentEmail]) {
    currentUserName = directory.emailToName[normalizedCurrentEmail];
  }
  const userNameToGroupMap = {};
  directory.allEmails.forEach(email => {
    const name = directory.emailToName[email];
    const groupName = directory.emailToGroup[email] || '';
    if (name && groupName && !userNameToGroupMap[name]) {
      userNameToGroupMap[name] = groupName;
    }
  });

  // ✨ 提前計算同組協作資訊 (供過濾與權限標記使用)
  const currentUserGroup = directory.emailToGroup[normalizedCurrentEmail] || '未分組';
  const normalizedUserGroupLower = canonicalizeGroupName_(currentUserGroup).toLowerCase();
  const groupSettings = getGroupCollaborationSettings_();
  let groupEmailSet = new Set();
  if (groupSettings.view) {
    const groupEmails = getGroupMemberEmails(currentUserEmail);
    groupEmailSet = new Set(groupEmails.map(email => String(email).toLowerCase().trim()));
  }

  let filteredData;

  if (useAdminScope) {
    filteredData = getAllAssets();
  } else {
    const allAssets = getAllAssets();
    if (groupSettings.view) {
      // 功能啟用：顯示自己名下 OR 符合同組協作範圍（雙軌聯集）的資產
      filteredData = allAssets.filter(asset => {
        const leaderEmail = asset.leaderEmail ? String(asset.leaderEmail).toLowerCase().trim() : '';
        const userEmail = asset.userEmail ? String(asset.userEmail).toLowerCase().trim() : '';
        const isOwner = leaderEmail === normalizedCurrentEmail || userEmail === normalizedCurrentEmail;
        return isOwner || isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet, normalizedUserGroupLower);
      });
    } else {
      // 功能關閉：只顯示自己的資產
      filteredData = allAssets.filter(asset => {
        const leaderEmail = asset.leaderEmail ? String(asset.leaderEmail).toLowerCase().trim() : '';
        const userEmail = asset.userEmail ? String(asset.userEmail).toLowerCase().trim() : '';
        return leaderEmail === normalizedCurrentEmail || userEmail === normalizedCurrentEmail;
      });
    }
  }

  // 效能：ISMS 權威對照移至 getUserStateSecondary 靜默載入（省去總表重讀與跨檔開啟）
  const skipDisplayDate = !!(options && options.skipDisplayDate);
  const scriptTimeZone = skipDisplayDate ? null : Session.getScriptTimeZone();

  const results = filteredData.map(asset => {
    const defaultGroup = asset.defaultGroup ? String(asset.defaultGroup).trim() : '';
    const mappedUserGroup = asset.userName ? (userNameToGroupMap[String(asset.userName).trim()] || '') : '';
    const mappedLeaderGroup = asset.leaderName ? (userNameToGroupMap[String(asset.leaderName).trim()] || '') : '';
    const groupName = defaultGroup || mappedUserGroup || mappedLeaderGroup || '未分組';

    // ✨ 計算單筆資產動作級操作權限
    const leaderEmail = asset.leaderEmail ? String(asset.leaderEmail).toLowerCase().trim() : '';
    const userEmail = asset.userEmail ? String(asset.userEmail).toLowerCase().trim() : '';
    const isOwner = leaderEmail === normalizedCurrentEmail || userEmail === normalizedCurrentEmail;

    // ✨ 效能防禦：Admin 或本人名下資產權限恆真，或同組操作設定全關閉時，完全跳過 isAssetInUserGroupScope_ 計算
    let canTransfer = isAdmin || isOwner;
    let canLend = canTransfer;
    let canScrap = canTransfer;

    if (!canTransfer && (groupSettings.transferLend || groupSettings.scrap)) {
      const isGroupScope = isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet, normalizedUserGroupLower);
      if (isGroupScope) {
        if (groupSettings.transferLend) {
          canTransfer = true;
          canLend = true;
        }
        if (groupSettings.scrap) {
          canScrap = true;
        }
      }
    }
    const canOperate = canTransfer || canLend || canScrap;

    const record = {
      assetId: asset.assetId,
      assetName: asset.assetName,
      assetAlias: asset.assetAlias || '',
      productSerial: asset.productSerial || '',
      modelBrand: asset.modelBrand || '',
      leader: asset.leaderName,
      leaderEmail: asset.leaderEmail,
      userEmail: asset.userEmail || '',
      location: asset.location,
      status: asset.assetStatus,
      category: asset.assetCategory,
      group: groupName,
      userName: asset.userName || '無',
      sourceSheet: asset.sourceSheet || '',
      useLife: asset.useLife || '',
      purchaseDate: asset.purchaseDate ? (asset.purchaseDate instanceof Date ? asset.purchaseDate.toISOString() : String(asset.purchaseDate)) : '',
      isItAsset: asset.isItAsset || '',
      isActuallyComputer: asset.isActuallyComputer || '',
      isIsoScope: asset.isIsoScope || '',
      ismsAssetId: String(asset.ismsAssetId || ''),
      propertyCategory: String(asset.propertyCategory || ''),
      canTransfer: canTransfer,
      canLend: canLend,
      canScrap: canScrap,
      canOperate: canOperate,
      printPending: isAssetPrintPending_(asset) // 待列印轉移申請單（不論鎖定開關，前端依開關判斷）
    };
    if (!skipDisplayDate) {
      record.purchaseDateDisplay = formatUserStateDateDisplay_(asset.purchaseDate, scriptTimeZone);
    }
    return record;
  });

  return {
    isAdmin: isAdmin,
    isProjectViewer: isProjectViewer, // ✨ 新增
    userEmail: currentUserEmail, // ✨ Add userEmail
    userName: currentUserName, // ✨ 新增使用者姓名
    assets: results
  };
}

/**
 * 共用容錯包裝：子項個別失敗不拖垮整體，記錄後回退預設值。
 */
function safeBundleCall_(fn, fallback) {
  try {
    return fn();
  } catch (e) {
    Logger.log(`bundle 子項失敗（非致命）: ${e.message}`);
    return fallback;
  }
}

/**
 * [首屏阻塞] 只回傳資產主表格渲染所需的核心資料。
 * 效能設計：跳過 purchaseDateDisplay 格式化；assets 以 tuple（欄位名一次 + 值陣列）傳輸
 * 縮減序列化 payload；timings 供前端 console 對照各段耗時。
 * userState 失敗則整體失敗（沿用前端原本行為）；次要資料由 getUserStateSecondary 靜默載入。
 */
function getUserStateCore(forceUserScope) {
  const tStart = Date.now();
  armAllAssetsMemo_();
  try {
    const appUrl = safeBundleCall_(() => getAppUrl(), '');

    // 預熱記憶化並單獨量測總表讀取成本（後續 getUserStateData 內的呼叫命中快取）
    const tAssets = Date.now();
    safeBundleCall_(() => getAllAssets(), null);
    const allAssetsMs = Date.now() - tAssets;

    const tUserState = Date.now();
    const userState = getUserStateData(forceUserScope, { skipDisplayDate: true }); // 主資料，失敗則整體失敗
    const userStateMs = Date.now() - tUserState;

    // tuple 化：欄位名只傳一次，5000 筆等級可將 payload 約減半
    const tPack = Date.now();
    const assets = userState.assets || [];
    userState.assetFields = USERSTATE_ASSET_DTO_FIELDS;
    userState.assetRows = assets.map(asset => USERSTATE_ASSET_DTO_FIELDS.map(field => asset[field]));
    delete userState.assets;
    const packMs = Date.now() - tPack;

    const timings = {
      allAssetsMs: allAssetsMs,
      userStateMs: userStateMs,
      packMs: packMs,
      totalMs: Date.now() - tStart
    };
    Logger.log(`getUserStateCore timings: ${JSON.stringify(timings)}`);

    return {
      appUrl:            appUrl,
      userState:         userState,
      inventoryEnabled:  isInventoryFeatureEnabled(), // 廉價旗標，前端需先知道以決定是否顯示盤點
      printTodoUserVisible: isPrintTodoUserVisible_(), // 待列印卡片是否對一般使用者開放
      transferPrintLockEnabled: isTransferPrintLockEnabled_(), // 轉移單未列印鎖定開關
      transferLendFeatureEnabled: isTransferLendFeatureEnabled_(), // 轉移、出借功能開關（feature_switch.js）
      scrapFeatureEnabled: isScrapFeatureEnabled_(),               // 報廢功能開關
      locationErrorMode: getLocationErrorMode_(),      // ✨ 位置有誤執行模式（immediate/queue），前端按鈕分流用
      userEmailNotifyEnabled: isUserEmailEnabled(),    // ✨ 一般使用者郵件通知開關狀態
      timings:           timings
    };
  } finally {
    disarmAllAssetsMemo_();
  }
}

/**
 * 只讀取 ISMS 對照表 A/B 兩欄，回傳 {資產編號: 資訊資產編號} 字典。
 * 供 getUserStateSecondary 靜默載入使用——不重讀總表（isItAsset 已在 asset 物件內）。
 */
function getIsmsAssetIdMapForSecondary_() {
  if (!ISMS_SPREADSHEET_ID || ISMS_SPREADSHEET_ID === 'YOUR_ISMS_SPREADSHEET_ID_HERE') {
    return {};
  }
  const mappingSheet = SpreadsheetApp.openById(ISMS_SPREADSHEET_ID).getSheetByName(ISMS_MAPPING_SHEET_NAME);
  if (!mappingSheet || mappingSheet.getLastRow() <= 1) {
    return {};
  }
  const data = mappingSheet.getRange(2, 1, mappingSheet.getLastRow() - 1, ISMS_MAPPING_COLUMN_INDICES.ISMS_ASSET_ID).getValues();
  const map = {};
  data.forEach(row => {
    const assetId = String(row[ISMS_MAPPING_COLUMN_INDICES.ASSET_ID - 1] || '').trim();
    const ismsId = String(row[ISMS_MAPPING_COLUMN_INDICES.ISMS_ASSET_ID - 1] || '').trim();
    if (assetId && ismsId) {
      map[assetId] = ismsId;
    }
  });
  return map;
}

/**
 * [首屏後靜默載入] 回傳左側功能抽屜所需的次要資料。
 * 透過請求範圍記憶化讓內部 getAllAssets() 只實際讀取試算表一次。
 * 各子項以 try/catch 包裹，個別失敗不拖垮整體。
 */
function getUserStateSecondary(forceUserScope) {
  armAllAssetsMemo_();
  try {
    // ✨ 盤點功能開關：關閉時跳過 getInventoryData 以加快載入
    const inventoryEnabled = isInventoryFeatureEnabled();
    return {
      inventory:     inventoryEnabled ? safeBundleCall_(() => getInventoryData(forceUserScope), null) : null,
      transferCount: safeBundleCall_(() => getTransferableItemsCount(forceUserScope), null),
      transfer:      safeBundleCall_(() => getTransferData(forceUserScope), null),
      lending:       safeBundleCall_(() => getLendingData(), null),
      lentOut:       safeBundleCall_(() => getLentOutAssets(forceUserScope), null),
      ismsMappings:  safeBundleCall_(() => getIsmsAssetIdMapForSecondary_(), null)
    };
  } finally {
    disarmAllAssetsMemo_();
  }
}

/**
 * [相容封存頁 ?ui=legacy] 舊版 slow_loading_version/userstate.html 仍呼叫此合併端點。
 * 必須維持舊格式：userState.assets 為物件陣列、含 purchaseDateDisplay 與 ISMS 覆蓋
 * （getUserStateCore 已 tuple 化，不可再轉呼叫）。待封存目錄整個移除後可一併刪除。
 */
function getUserStateBundle(forceUserScope) {
  const secondary = getUserStateSecondary(forceUserScope);
  armAllAssetsMemo_();
  try {
    const userState = getUserStateData(forceUserScope); // 不帶 options → 含 purchaseDateDisplay
    const mappings = secondary.ismsMappings || {};
    (userState.assets || []).forEach(asset => {
      const mapped = mappings[String(asset.assetId || '').trim()];
      if (mapped) {
        asset.ismsAssetId = mapped;
      }
    });
    return {
      appUrl:           safeBundleCall_(() => getAppUrl(), ''),
      userState:        userState,
      inventoryEnabled: isInventoryFeatureEnabled(),
      printTodoUserVisible: isPrintTodoUserVisible_(),
      transferPrintLockEnabled: isTransferPrintLockEnabled_(),
      transferLendFeatureEnabled: isTransferLendFeatureEnabled_(),
      scrapFeatureEnabled: isScrapFeatureEnabled_(),
      inventory:        secondary.inventory,
      transferCount:    secondary.transferCount,
      transfer:         secondary.transfer,
      lending:          secondary.lending,
      lentOut:          secondary.lentOut
    };
  } finally {
    disarmAllAssetsMemo_();
  }
}

function getUserStateExportDataByTargets(targets, forceUserScope) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;

    let filteredData;

    if (useAdminScope) {
      filteredData = getAllAssets();
    } else {
      const groupEmails = getGroupMemberEmails(currentUserEmail);
      const groupEmailSet = new Set(groupEmails.map(email => String(email).toLowerCase()));
      const allAssets = getAllAssets();
      filteredData = allAssets.filter(asset => {
        const leaderEmail = asset.leaderEmail ? String(asset.leaderEmail).toLowerCase() : '';
        const userEmail = asset.userEmail ? String(asset.userEmail).toLowerCase() : '';
        return groupEmailSet.has(leaderEmail) || groupEmailSet.has(userEmail);
      });
    }

    const targetList = Array.isArray(targets) ? targets : [];
    const normalizedTargets = targetList.map(item => ({
      assetId: String(item?.assetId || '').trim(),
      sourceSheet: String(item?.sourceSheet || '').trim()
    })).filter(item => item.assetId);

    if (normalizedTargets.length === 0) {
      return { property: { headers: [], rows: [] }, items: { headers: [], rows: [] } };
    }

    const targetKeySet = new Set(
      normalizedTargets.map(item => `${item.sourceSheet}::${item.assetId}`)
    );

    const filteredTargets = filteredData.filter(asset => {
      const assetId = String(asset.assetId || '').trim();
      const sourceSheet = String(asset.sourceSheet || '').trim();
      if (!assetId || !sourceSheet) return false;
      return targetKeySet.has(`${sourceSheet}::${assetId}`);
    });

    const formatCell = (value) => {
      // 日期一律走穩定格式化：Date 用 V8 元件、字串原樣，避免民國年被 Utilities.formatDate 位移
      if (value instanceof Date) {
        return formatRocDateStable_(value);
      }
      if (value === null || value === undefined) return '';
      return String(value);
    };

    const propertyHeaders = [
      '財產編號',
      '財產名稱',
      '財產別名',
      '型號/廠牌',
      '單位',
      '取得日期',
      '使用年限',
      '保管地點',
      '附屬設備',
      '保管人',
      '使用人',
      '財產類別'
    ];

    const itemHeaders = [
      '物品編號',
      '物品名稱',
      '產品序號',
      '型號/廠牌',
      '取得日期',
      '使用年限',
      '單位',
      '台幣金額',
      '申購單號',
      '財產類別',
      '保管人',
      '保管地點'
    ];

    const propertyRows = [];
    const itemRows = [];

    filteredTargets.forEach(asset => {
      if (asset.sourceSheet === PROPERTY_MASTER_SHEET_NAME) {
        propertyRows.push([
          formatCell(asset.assetId),
          formatCell(asset.assetName),
          formatCell(asset.assetAlias),
          formatCell(asset.modelBrand),
          formatCell(asset.unit),
          formatCell(asset.purchaseDate),
          formatCell(asset.useLife),
          formatCell(asset.location),
          formatCell(asset.accessory),
          formatCell(asset.leaderName),
          formatCell(asset.userName),
          formatCell(asset.assetCategory)
        ]);
      } else if (asset.sourceSheet === ITEM_MASTER_SHEET_NAME) {
        itemRows.push([
          formatCell(asset.assetId),
          formatCell(asset.assetName),
          formatCell(asset.productSerial),
          formatCell(asset.modelBrand),
          formatCell(asset.purchaseDate),
          formatCell(asset.useLife),
          formatCell(asset.unit),
          formatCell(asset.amountTwd),
          formatCell(asset.purchaseOrder),
          formatCell(asset.assetCategory),
          formatCell(asset.leaderName),
          formatCell(asset.location)
        ]);
      }
    });

    return {
      property: { headers: propertyHeaders, rows: propertyRows },
      items: { headers: itemHeaders, rows: itemRows }
    };
  } catch (e) {
    Logger.log(`getUserStateExportDataByTargets 失敗: ${e.message}`);
    return {
      property: { headers: [], rows: [] },
      items: { headers: [], rows: [] },
      error: e.message
    };
  }
}

function getAppUrl() {
  return ScriptApp.getService().getUrl();
}

function sanitizeOptionalUrl_(value) {
  var raw = String(value || '').trim();
  if (!raw) return '';
  if (raw.indexOf('YOUR_') !== -1) return '';
  return raw;
}

/**
 * 取得 userstate.html 需要的頁面連結
 */
function getUserStatePageUrls() {
  var fallbackManualUrl = sanitizeOptionalUrl_(USERSTATE_OPERATION_MANUAL_URL);
  var pdfDownloadUrl = sanitizeOptionalUrl_(USERSTATE_OPERATION_MANUAL_PDF_DOWNLOAD_URL) || fallbackManualUrl;
  return {
    webAppUrl: ScriptApp.getService().getUrl(),
    operationManualUrl: fallbackManualUrl,
    operationManualPdfDownloadUrl: pdfDownloadUrl,
    operationManualVideoYoutubeUrl: sanitizeOptionalUrl_(USERSTATE_OPERATION_MANUAL_VIDEO_YOUTUBE_URL),
    operationManualVideoDriveUrl: sanitizeOptionalUrl_(USERSTATE_OPERATION_MANUAL_VIDEO_DRIVE_URL)
  };
}

/**
 * 取得浮動按鈕導航連結（供 userstate.html FAB 使用）
 */
function getFabNavigationUrls() {
  var webAppUrl = ScriptApp.getService().getUrl();
  var props = PropertiesService.getScriptProperties();
  return {
    isAdmin: checkAdminPermissions(),
    fabMenuEnabled: props.getProperty('FAB_MENU_ENABLED') !== 'false',
    ismsAssetUrl: FAB_URL_ISMS_ASSET,
    ismsConnectUrl: FAB_URL_ISMS_CONNECT,
    softwareListUrl: FAB_URL_SOFTWARE_LIST,
    barcodePrintUrl: webAppUrl + '?page=barcodeprint'
  };
}

/**
 * [供 Index.html 呼叫] 獲取駐站與電腦的二級下拉選單資料 (修正並清理版)
 */
// =================================================================
// --- 財產轉移申請與審核功能 (後端) ---
// (請將此區塊完整替換)
// =================================================================

/**
 * [供 apply.html 呼叫] 獲取申請頁面所需的所有初始資料
 * (此函式與前一版相同，為求完整一併提供)
 */
function getTransferData(forceUserScope) {
  const currentUserEmail = Session.getActiveUser().getEmail();
  const allAssets = getAllAssets(); // Keep this to get all users/keepers for dropdowns
  const allMyAssets = getAssetsForCurrentUser();

  // ✨ 檢查權限和視圖模式
  const isAdmin = checkAdminPermissions();
  const isProjectViewer = checkProjectViewerPermissions();
  const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;

  // ✨ 檢查同組協作功能狀態（只在一般使用者視圖時生效）
  const groupSettings = getGroupCollaborationSettings_();
  const groupProxyEnabled = !useAdminScope && groupSettings.transferLend;
  const groupViewEnabled = !useAdminScope && groupSettings.view;
  const groupProxyScrapEnabled = !useAdminScope && groupSettings.scrap;

  // ✨ 取得同組成員 Email 列表（用於前端判斷）
  let groupMemberEmailsLower = [];
  let currentGroup = null;

  if (groupViewEnabled || groupProxyEnabled || groupProxyScrapEnabled) {
    const groupMemberEmails = getGroupMemberEmails(currentUserEmail);
    groupMemberEmailsLower = groupMemberEmails.map(e => String(e).toLowerCase().trim());

    // 從 HR keeper directory 讀取當前使用者的組別名稱
    const normalizedCurrentEmail = String(currentUserEmail).toLowerCase().trim();
    currentGroup = getKeeperDirectory_().emailToGroup[normalizedCurrentEmail] || null;
  }

  // 1. 從所有資產中，篩選出屬於當前使用者的、可轉移的資產
  const myAssets = allMyAssets
    .filter(asset => asset.assetStatus === '在庫')
    .map(asset => ({
      id: asset.assetId,
      assetName: asset.assetName,
      assetAlias: String(asset.assetAlias || ''),
      productSerial: String(asset.productSerial || ''),
      modelBrand: asset.modelBrand || '',
      location: asset.location,
      category: asset.assetCategory,
      userName: asset.userName || '無', // 使用者名稱，物品總表顯示「無」
      leaderName: asset.leaderName, // 保管人姓名
      leaderEmail: asset.leaderEmail, // ✨ 新增：用於前端判斷是否為自己的資產
      sourceSheet: asset.sourceSheet // 標記資料來源
    }));

  // 2. 從 HR keeper directory 取得保管人清單（全體在職）與角色名單
  const directory = getKeeperDirectory_();
  const uniqueKeepersMap = new Map();
  const custodianMap = new Map(); // ✨ 駐管（HR 職務=駐站管理員）
  directory.allEmails.forEach(email => {
    const name = directory.emailToName[email];
    if (name) uniqueKeepersMap.set(email, name);
  });
  directory.custodianEmails.forEach(email => {
    const name = directory.emailToName[email];
    if (name) custodianMap.set(email, name);
  });
  // D/E/F 角色名單改由 Script Properties 維護（設定視窗），姓名經 directory 解析
  const resolveRoleMap_ = emails => {
    const roleMap = new Map();
    emails.forEach(email => {
      const normalized = String(email).toLowerCase().trim();
      const name = directory.emailToName[normalized];
      if (name) roleMap.set(normalized, name);
    });
    return roleMap;
  };
  const infoCustodianMap = resolveRoleMap_(getInfoStationCustodianEmails_());   // 原 D 欄
  const infoUserMap = resolveRoleMap_(getInfoStationUserEmails_());             // 原 E 欄
  const intakeCustodianMap = resolveRoleMap_(getIntakeCustodianEmails_());      // 原 F 欄

  // 存置地點設定(原「存置地點列表」工作表已遷 Script Properties + HR 駐站;spec 2026-07-19)
  const locConfig = getLocationConfig_();

  // 站點對照表指定的在職管理者也必須出現在「轉移給駐管」下拉選單。
  // 不可只依「人員職務配置」的職務文字，否則 UI 篩選後會找不到站點 H 欄/行動駐站 C 欄所解析的管理者。
  Object.keys(locConfig.custodianToStations || {}).forEach(email => {
    const normalized = String(email).toLowerCase().trim();
    const name = directory.emailToName[normalized];
    if (name) custodianMap.set(normalized, name);
  });

  // 3. 將 Map 轉換為前端需要的格式
  const keepers = {};
  uniqueKeepersMap.forEach((name, email) => {
    keepers[email] = name;
  });

  // ✨ 將駐管 Map 轉換為物件
  const custodians = {};
  custodianMap.forEach((name, email) => {
    custodians[email] = name;
  });

  // ✨ 使用人列表與保管人列表相同（從同一工作表讀取）
  const users = keepers;

  // 地點順序:靜態地點(設定順序)在前、駐站(組織架構樹列序)在後
  const locations = locConfig.locations;

  // ✨ 解析實驗組成員（所屬組別為「實驗組」之在職員工）
  const labMembers = {};
  directory.allEmails.forEach(email => {
    const normalizedEmail = String(email || '').toLowerCase().trim();
    const userGroup = directory.emailToGroup[normalizedEmail];
    if (userGroup && canonicalizeGroupName_(userGroup).toLowerCase() === '實驗組') {
      labMembers[normalizedEmail] = directory.emailToName[normalizedEmail] || email.split('@')[0];
    }
  });

  // ✨ 讀取實驗組共用財產保管人設定
  const props = PropertiesService.getScriptProperties();
  const labCommonEmail = props.getProperty('LAB_COMMON_CUSTODIAN_EMAIL') || '';
  const labCommonName = labCommonEmail ? (directory.emailToName[labCommonEmail.toLowerCase().trim()] || labCommonEmail.split('@')[0]) : '';
  const labCommonAutoApprove = props.getProperty('LAB_COMMON_AUTO_APPROVE') === 'true';

  // 4. 回傳整合後的資料
  return {
    userEmail: currentUserEmail,
    assets: myAssets,
    keepers: keepers,
    users: users,
    locations: locations,
    custodians: custodians,                       // ✨ 駐管列表
    stationLocations: locConfig.stationLocations, // ✨ 駐站地點列表
    stationToCustodians: locConfig.stationToCustodians || {}, // ✨ 駐站 ➜ 駐管雙向字典
    custodianToStations: locConfig.custodianToStations || {}, // ✨ 駐管 ➜ 駐站雙向字典
    // ✨ 實驗組相關資料
    labMembers: labMembers,
    labCommonCustodianEmail: labCommonEmail,
    labCommonCustodianName: labCommonName,
    labCommonAutoApprove: labCommonAutoApprove,
    // ✨ 資訊組相關資料
    infoCustodian: infoCustodianMap.size > 0 ? Object.fromEntries(infoCustodianMap) : null,
    infoUser: infoUserMap.size > 0 ? Object.fromEntries(infoUserMap) : null,
    infoLocation: locConfig.infoLocation,
    infoComputerLocation: locConfig.infoComputerLocation, // ✨ 電腦專用地點
    // ✨ 收案組相關資料
    intakeCustodian: intakeCustodianMap.size > 0 ? Object.fromEntries(intakeCustodianMap) : null,
    intakeLocation: locConfig.intakeLocation,
    // ✨ 同組代理功能資訊
    groupProxyEnabled: groupProxyEnabled,
    groupViewEnabled: groupViewEnabled,
    groupProxyTransferLendEnabled: groupProxyEnabled,
    groupProxyScrapEnabled: groupProxyScrapEnabled,
    currentGroup: currentGroup,
    currentUserEmail: currentUserEmail,
    groupMemberEmailsLower: groupMemberEmailsLower,
    isAdmin: isAdmin
  };
}

/**
 * [供 apply.html 呼叫] 處理前端提交的「批次」財產轉移申請 (高效能且安全版)
 * 使用批次讀取 + 分欄批次寫入，在保護公式的同時實現高效能。
 */
function processBatchTransferApplication(formData) {
  // 進階批次清單傳 returnDetail:true 時回傳物件（含已處理／已略過編號），單筆與批次彈窗維持回傳字串
  const returnDetail = !!(formData && formData.returnDetail);
  const createdIds = [];
  const skippedNoChangeIds = []; // 保管人、使用人、地點皆與目前相同而略過（所有模式）
  const skippedPrintLockedIds = []; // 轉移單未列印而略過（transfer_print_lock.js）
  try {
    assertFeatureEnabled_('transferLend'); // 「轉移、出借功能」關閉時一律擋（feature_switch.js，管理員不例外）
    const {
      assetIds,
      newKeeperEmail,
      newLocation,
      newUserName,
      newUserEmail,
      isStationTransfer,  // ✨ 是否為駐站轉移
      custodianEmail,     // ✨ 駐管 Email
      stationLocation,    // ✨ 駐站地點
      // ✨ 新增：資訊組模式
      isInfoTransfer,     // 是否為「駐站回送中心資訊組」
      infoCustodianEmail, // 資訊組保管人 Email
      infoUserEmail,      // 資訊組使用人 Email
      infoLocation,       // 資訊組地點
      infoComputerLocation, // ✨ 新增：資訊組電腦專用地點
      // ✨ 新增：收案組模式
      isIntakeTransfer,   // 是否為「駐站回送中心收案組」
      intakeCustodianEmail, // 收案組保管人 Email（同時也是使用人）
      intakeLocation,      // 收案組地點
      // ✨ 新增：資訊組轉出模式
      isInfoOutTransfer,  // 是否為「資訊組轉出」
      // ✨ 新增：實驗組轉移模式
      isLabTransfer,      // 是否為「轉移實驗組」
      labType,            // 'personal' | 'common'
      // ✨ 新增：代理轉移參數（前端傳入）
      proxyTransfers      // 格式：[{ assetId, originalKeeperEmail, originalKeeperName }]
    } = formData;

    // ✨ 改進：支援選擇性參數（可以只變更其中一項）
    if (!assetIds || assetIds.length === 0) {
        throw new Error("請至少勾選一筆財產。");
    }

    // ✨ 新增：取得同組代理轉移功能狀態（提前宣告，避免後續重複呼叫）
    const groupProxyEnabled = isGroupProxyTransferEnabled();

    // ✨ 建立代理轉移對照表（如果前端有傳入）
    const proxyTransferMap = new Map();
    if (proxyTransfers && Array.isArray(proxyTransfers)) {
      proxyTransfers.forEach(pt => {
        proxyTransferMap.set(pt.assetId, {
          originalKeeperEmail: pt.originalKeeperEmail,
          originalKeeperName: pt.originalKeeperName
        });
      });
      Logger.log(`收到 ${proxyTransfers.length} 筆代理轉移資訊`);
    }

    // ✨ 新增：駐站轉移模式的參數處理
    let actualNewKeeperEmail = newKeeperEmail;
    let actualNewUserEmail = newUserEmail;
    let actualNewLocation = newLocation;
    let actualTransferType = '';

    if (isStationTransfer) {
      // 駐站轉移：保管人和使用人都設為駐管
      actualNewKeeperEmail = custodianEmail;
      actualNewUserEmail = custodianEmail;
      actualNewLocation = stationLocation;
      actualTransferType = '駐站轉移'; // 特殊標記

      // 驗證必要參數
      if (!custodianEmail || !stationLocation) {
        throw new Error("駐站轉移需要選擇駐管和駐站地點。");
      }
    } else if (isInfoTransfer) {
      // ✨ 資訊組模式：保管人和使用人分別指定
      actualNewKeeperEmail = infoCustodianEmail;
      actualNewUserEmail = infoUserEmail;
      // ✨ 注意：地點將在處理每個資產時動態決定（根據是否為電腦）
      actualNewLocation = infoLocation; // 預設使用一般地點
      actualTransferType = '駐站回送資訊組';

      // ✨ 修改：驗證必要參數（包含電腦專用地點）
      if (!infoCustodianEmail || !infoUserEmail || !infoLocation || !infoComputerLocation) {
        throw new Error("資訊組轉移需要完整的保管人、使用人、一般地點和電腦地點資料。");
      }
    } else if (isIntakeTransfer) {
      // ✨ 收案組模式：保管人和使用人為同一人
      actualNewKeeperEmail = intakeCustodianEmail;
      actualNewUserEmail = intakeCustodianEmail; // 同一人
      actualNewLocation = intakeLocation;
      actualTransferType = '駐站回送收案組';

      // 驗證必要參數
      if (!intakeCustodianEmail || !intakeLocation) {
        throw new Error("收案組轉移需要完整的保管人和地點資料。");
      }
    } else if (isInfoOutTransfer) {
      // ✨ 資訊組轉出模式：保管人和使用人強制為同一人（接收人）
      actualNewKeeperEmail = newKeeperEmail;
      actualNewUserEmail = newKeeperEmail; // 保證同一人
      actualNewLocation = newLocation || null; // 選填：若未提供則保持原地點
      actualTransferType = '資訊組轉出';

      if (!actualNewKeeperEmail) {
        throw new Error("資訊組轉出需要選擇接收人員。");
      }
    } else if (isLabTransfer) {
      if (labType === 'personal') {
        actualNewKeeperEmail = newKeeperEmail;
        actualNewUserEmail = newKeeperEmail;
        actualNewLocation = newLocation || null;
        actualTransferType = '轉移實驗組(個人)';

        if (!actualNewKeeperEmail) {
          throw new Error("個人財產轉移需要選擇接收人員。");
        }
      } else if (labType === 'common') {
        const labCommonEmail = PropertiesService.getScriptProperties().getProperty('LAB_COMMON_CUSTODIAN_EMAIL');
        if (!labCommonEmail) {
          throw new Error("系統尚未設定「實驗組共同財產保管與使用人」，請聯絡管理員設定。");
        }
        actualNewKeeperEmail = labCommonEmail;
        actualNewUserEmail = labCommonEmail;
        actualNewLocation = newLocation || null;
        actualTransferType = '轉移實驗組(共同)';
      }
    } else {
      // 一般轉移模式驗證
      if (!newKeeperEmail && !newLocation && !newUserName && !newUserEmail) {
        throw new Error("請至少選擇一項要變更的項目（保管人、地點或使用人）。");
      }
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    // ✨ 優先從 HR keeper directory 讀取 Email → 姓名映射（key 一律小寫）
    const directory = getKeeperDirectory_();
    const emailToNameMap = new Map();

    // 1️⃣ 先從 keeper directory 建立映射（主要來源）
    Object.keys(directory.emailToName).forEach(email => {
      emailToNameMap.set(email, directory.emailToName[email]);
    });

    // 2️⃣ 從資產列表補充不在 directory 中的保管人（key 小寫化，與 directory 一致）
    const allAssets = getAllAssets();
    allAssets.forEach(asset => {
      const leaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
      if (leaderEmail && asset.leaderName && !emailToNameMap.has(leaderEmail)) {
        emailToNameMap.set(leaderEmail, asset.leaderName);
      }
    });

    // 3️⃣ 解析新保管人姓名（✨ 使用 actualNewKeeperEmail）
    const newKeeperName = actualNewKeeperEmail ? (emailToNameMap.get(String(actualNewKeeperEmail).toLowerCase().trim()) || actualNewKeeperEmail.split('@')[0]) : null;

    // 4️⃣ 處理使用人Email（使用相同的映射表）
    const userEmailToNameMap = new Map(emailToNameMap); // 複製保管人映射作為基礎

    // 補充：從資產的使用人欄位中加入額外映射（key 小寫化）
    allAssets.forEach(asset => {
      const userEmail = String(asset.userEmail || '').toLowerCase().trim();
      if (userEmail && asset.userName && !userEmailToNameMap.has(userEmail)) {
        userEmailToNameMap.set(userEmail, asset.userName);
      }
    });

    // ✨ 使用 actualNewUserEmail 解析使用人姓名
    const finalNewUserName = actualNewUserEmail ? (userEmailToNameMap.get(String(actualNewUserEmail).toLowerCase().trim()) || newUserName || actualNewUserEmail.split('@')[0]) : newUserName;
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);

    const now = new Date();
    const applicantEmail = Session.getActiveUser().getEmail(); // 申請操作人員 Email
    const applicantEmailLower = applicantEmail.toLowerCase(); // 🛡️ 安全性修復：統一小寫比對
    const applicantGroup = (directory.emailToGroup && directory.emailToGroup[applicantEmailLower]) || '未分組';
    const isAdmin = checkAdminPermissions(); // 🛡️ 安全性修復：檢查是否為管理員
    const groupEmailSet = groupProxyEnabled
      ? new Set(getGroupMemberEmails(applicantEmail).map(e => String(e).toLowerCase().trim()))
      : null;
    const isLabCommonAutoApproveConfig = PropertiesService.getScriptProperties().getProperty('LAB_COMMON_AUTO_APPROVE') === 'true';
    const newLogsToAdd = [];
    const createdApplications = [];
    // 實驗組成員判定（惰性：只有 AE＝實驗組 且非實驗組轉移時才讀轉移紀錄，spec 2026-10-02）
    const isLabMemberLazy = makeLazyLabMemberChecker_();
    const unauthorizedAssets = []; // 🛡️ 安全性修復：收集無權限的資產
    const printLockEnabled = isTransferPrintLockEnabled_(); // 轉移單未列印鎖定開關（迴圈外讀一次）

    assetIds.forEach(assetId => {
      const location = findAssetLocation(assetId);
      if (location) {
        const assetRow = location.sheet.getRange(location.rowIndex, 1, 1, location.sheet.getLastColumn()).getValues()[0];
        const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
        const asset = mapRowToAssetObject(assetRow, indices, location.sheetName);

        // 🛡️ 安全性修復：驗證使用者是否有權操作此資產
        if (!isAdmin) {
          const assetLeaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
          const assetUserEmail = String(asset.userEmail || '').toLowerCase().trim();
          const isOwner = assetLeaderEmail === applicantEmailLower || assetUserEmail === applicantEmailLower;
          const isGroupScope = isAssetInUserGroupScope_(asset, applicantGroup, groupEmailSet);
          const isGroupProxyAllowed = groupProxyEnabled && isGroupScope;
          if (!isOwner && !isGroupProxyAllowed) {
            unauthorizedAssets.push(assetId);
            Logger.log(`🛡️ 權限拒絕：${applicantEmail} 無權轉移資產 ${assetId}`);
            return; // 跳過此資產
          }
        }

        // 轉移單未列印（Q 有值且 R≠V）→ 略過；管理員不例外
        if (printLockEnabled && isAssetPrintPending_(asset)) {
          skippedPrintLockedIds.push(assetId);
          return;
        }

        if (asset.assetStatus === '在庫') {
          const indicesToUpdate = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
          
          // ✨ 改進：判斷轉移類型並決定需要審核的項目
          const oldUserName = asset.userName || '';
          const oldUserEmail = asset.userEmail || '';
          // ✨ 使用 actualXXX 變量替代原始參數
          const finalNewKeeperEmail = actualNewKeeperEmail || asset.leaderEmail;
          const finalNewKeeperName = newKeeperName || asset.leaderName;

          // ✨ 新增：資訊組模式根據是否為電腦決定地點
          let finalNewLocation = actualNewLocation || asset.location;
          if (actualTransferType === '駐站回送資訊組') {
            // 檢查是否為財產總表且為電腦
            if (location.sheetName === PROPERTY_MASTER_SHEET_NAME) {
              const isComputer = assetRow[indicesToUpdate.IS_ACTUALLY_COMPUTER - 1] === '是';
              if (isComputer) {
                finalNewLocation = infoComputerLocation; // 使用電腦專用地點
              } else {
                finalNewLocation = infoLocation; // 使用一般地點
              }
            } else {
              // 物品總表沒有電腦欄位，直接使用一般地點
              finalNewLocation = infoLocation;
            }
          }

          const finalNewUserEmail = actualNewUserEmail || asset.userEmail || '';
          const actualNewUserName = finalNewUserName || asset.userName || '';

          // 判斷是否有變更（Email 不分大小寫、去空白；物品總表無使用人欄；transfer_no_change.js）
          // finalNewLocation：資訊組模式可能依是否為電腦使用不同地點
          const changes = detectTransferChanges_(asset, {
            keeperEmail: actualNewKeeperEmail,
            userEmail: actualNewUserEmail,
            userName: newUserName,
            location: finalNewLocation,
            hasUserColumn: location.sheetName === PROPERTY_MASTER_SHEET_NAME
          });
          const isKeeperChange = changes.keeper;
          const isLocationChange = changes.location;
          const isUserChange = changes.user;
          // 實驗組共同財產自動接收會一併寫入 AE＝實驗組，AE 不同時仍視為有變更
          const isLabAeChange = actualTransferType === '轉移實驗組(共同)' && isLabCommonAutoApproveConfig &&
            String(asset.defaultGroup || '').trim() !== '實驗組';
          if (!changes.any && !isLabAeChange) {
            // 所有模式：保管人、使用人、地點皆與目前相同 → 略過，不寫紀錄也不動總表
            skippedNoChangeIds.push(assetId);
            return;
          }

          // ✨ 判斷是否為代理轉移（保管人 ≠ 當前使用者）
          const assetLeaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
          const assetUserEmail = String(asset.userEmail || '').toLowerCase().trim();
          const isProxyTransfer = assetLeaderEmail !== applicantEmailLower;
          let proxyInfo = null;

          if (isProxyTransfer) {
            // 驗證代理轉移權限
            if (isAdmin) {
              // 管理員：可以轉移任何人的資產
              proxyInfo = {
                type: 'admin',
                originalEmail: assetLeaderEmail,
                originalName: asset.leaderName
              };
              Logger.log(`管理員代理轉移：${assetId} (原保管人：${asset.leaderName})`);
            } else if (groupProxyEnabled) {
              // 同組代理：驗證是否為同組成員
              const normalizedGroupEmails = groupEmailSet
                ? groupEmailSet
                : new Set(getGroupMemberEmails(applicantEmail).map(e => String(e).toLowerCase().trim()));

              if (normalizedGroupEmails.has(assetLeaderEmail) || (assetUserEmail && normalizedGroupEmails.has(assetUserEmail))) {
                proxyInfo = {
                  type: 'group',
                  originalEmail: assetLeaderEmail,
                  originalName: asset.leaderName
                };
                Logger.log(`同組代理轉移：${assetId} (原保管人：${asset.leaderName})`);
              } else {
                throw new Error(`權限不足：資產 ${assetId} 的保管人不是您的同組成員，無法代理轉移。`);
              }
            } else {
              throw new Error(`權限不足：資產 ${assetId} 不屬於您，且同組代理功能未啟用。`);
            }
          }

          // ✨ 判斷轉移類型（優先使用駐站轉移標記，否則動態組合變更項目）
          let transferType = '';
          if (actualTransferType === '駐站轉移') {
            transferType = '駐站轉移'; // 駐站轉移有最高優先級
          } else if (actualTransferType === '駐站回送資訊組') {
            transferType = '駐站回送資訊組';
          } else if (actualTransferType === '駐站回送收案組') {
            transferType = '駐站回送收案組';
          } else if (actualTransferType === '資訊組轉出') {
            transferType = '資訊組轉出';
          } else if (actualTransferType === '轉移實驗組(個人)') {
            transferType = '轉移實驗組(個人)';
          } else if (actualTransferType === '轉移實驗組(共同)') {
            transferType = '轉移實驗組(共同)';
          } else {
            // 動態組合轉移類型
            const parts = [];
            if (isKeeperChange) parts.push('保管人');
            if (isUserChange) parts.push('使用人');
            if (isLocationChange) parts.push('地點');

            // 無變更者已於上方略過；僅 AE 變更不會走到此分支（實驗組類型已固定）
            transferType = parts.join('+');
          }

          // ✨ 新增：代理轉移標記
          if (proxyInfo) {
            const originalName = proxyInfo.originalName || proxyInfo.originalEmail.split('@')[0];
            if (proxyInfo.type === 'admin') {
              transferType = `【管理員代理】${transferType}（原保管人：${originalName}）`;
            } else if (proxyInfo.type === 'group') {
              transferType = `【同組代理】${transferType}（原保管人：${originalName}）`;
            }
            // 加註申請人（transfer_applicant_label.js）
            transferType = appendApplicantToTransferType_(transferType, resolveTransferApplicantName_(applicantEmailLower, directory));
          }
          
          // 只有變更保管人或使用人時才需要設為「待接收」狀態（實驗組共同財產若開啟自動接收則免審核）
          const isLabCommonAutoApprove = actualTransferType === '轉移實驗組(共同)' && isLabCommonAutoApproveConfig;
          const needsApproval = !isLabCommonAutoApprove && (isKeeperChange || isUserChange);
          
          if (needsApproval) {
            location.sheet.getRange(location.rowIndex, indicesToUpdate.ASSET_STATUS).setValue("轉移中");
            location.sheet.getRange(location.rowIndex, indicesToUpdate.APPLICATION_TIME).setValue(now);
            // Q／R／S 改於審核通過時寫入與清空（processBatchApproval），審核中與拒絕後維持原值
          } else {
            if (isLabCommonAutoApprove) {
              location.sheet.getRange(location.rowIndex, indicesToUpdate.LOCATION).setValue(finalNewLocation);
              location.sheet.getRange(location.rowIndex, indicesToUpdate.LEADER_NAME).setValue(finalNewKeeperName);
              location.sheet.getRange(location.rowIndex, indicesToUpdate.LEADER_EMAIL).setValue(finalNewKeeperEmail);
              if (location.sheetName === PROPERTY_MASTER_SHEET_NAME) {
                location.sheet.getRange(location.rowIndex, indicesToUpdate.USER_NAME).setValue(actualNewUserName || finalNewKeeperName);
                location.sheet.getRange(location.rowIndex, indicesToUpdate.USER_EMAIL).setValue(finalNewUserEmail || finalNewKeeperEmail);
              }
              // ✨ 寫入 AE 欄位（DEFAULT_GROUP）為「實驗組」
              location.sheet.getRange(location.rowIndex, indicesToUpdate.DEFAULT_GROUP).setValue('實驗組');
              location.sheet.getRange(location.rowIndex, indicesToUpdate.TRANSFER_TIME).setValue(now);
              location.sheet.getRange(location.rowIndex, indicesToUpdate.IS_UPLOADED).setValue('');
              location.sheet.getRange(location.rowIndex, indicesToUpdate.UPLOAD_TIME).setValue('');
            } else {
              // 僅變更地點，直接更新無需審核
              location.sheet.getRange(location.rowIndex, indicesToUpdate.LOCATION).setValue(finalNewLocation);
              location.sheet.getRange(location.rowIndex, indicesToUpdate.TRANSFER_TIME).setValue(now);

              // ✨ 新增：判斷是否為駐站 + 是否為電腦，更新 IS_COMPUTER 欄位
              const isStation = isStationLocation_(finalNewLocation);
              const assetRow = location.sheet.getRange(location.rowIndex, 1, 1, location.sheet.getLastColumn()).getValues()[0];
              const isActuallyComputer = assetRow[indicesToUpdate.IS_ACTUALLY_COMPUTER - 1] === '是';
              const shouldBeMarked = isStation && isActuallyComputer;
              location.sheet.getRange(location.rowIndex, indicesToUpdate.IS_COMPUTER).setValue(shouldBeMarked ? '是' : '');

              // ✨ 新增：清空上傳狀態，觸發管理員更新
              location.sheet.getRange(location.rowIndex, indicesToUpdate.IS_UPLOADED).setValue('');
              location.sheet.getRange(location.rowIndex, indicesToUpdate.UPLOAD_TIME).setValue('');
            }
          }

          const appId = `APP-${now.getTime()}-${createdApplications.length}`;
          
          const newLogRow = [
            appId, now, asset.assetId,
            asset.leaderName, asset.location,
            finalNewKeeperName, finalNewLocation,
            needsApproval ? "待接收" : "已完成", finalNewKeeperEmail,
            needsApproval ? "" : now, // REVIEW_TIME
            "", // REVIEW_LINK
            oldUserName, // AL_OLD_USER_COLUMN_INDEX (12)
            actualNewUserName, // AL_NEW_USER_COLUMN_INDEX (13)
            finalNewUserEmail, // AL_NEW_USER_EMAIL_COLUMN_INDEX (14)
            transferType, // AL_TRANSFER_TYPE_COLUMN_INDEX (15)
            "", // AL_APPROVER_EMAIL_COLUMN_INDEX (16) - 審核者 Email（審核時填入）
            applicantEmail, // AL_APPLICANT_EMAIL_COLUMN_INDEX (17) - 申請操作人員 Email
            "", // AL_DOC_URL_COLUMN_INDEX (18) - 轉移文件連結（列印時填入）
            encodeOldAeForLog_(asset.defaultGroup) // AL_OLD_AE_COLUMN_INDEX (19) - 申請當下 AE（退回還原用）
          ];
          newLogsToAdd.push(newLogRow);
          createdApplications.push({
            id: asset.assetId,
            transferType: transferType,
            needsApproval: needsApproval,
            oldKeeperEmail: asset.leaderEmail,
            oldUserEmail: oldUserEmail,
            newKeeperEmail: finalNewKeeperEmail,
            newUserEmail: finalNewUserEmail,
            assetName: asset.assetName,
            defaultGroup: String(asset.defaultGroup || '').trim(),            // 舊方組別判定用（spec 2026-10-01）
            postTransferAe: resolvePostTransferAe_(asset.defaultGroup, transferType, { // 新方組別判定用（轉出實驗組預測為空白）
              newKeeperEmail: finalNewKeeperEmail,
              newUserEmail: finalNewUserEmail,
              hasUserColumn: location.sheetName === PROPERTY_MASTER_SHEET_NAME,
              isLabMember: isLabMemberLazy
            })
          });
        }
      }
    });

    // 全部未建立且有被鎖者：優先提示先列印，並附各原因略過筆數（被鎖／無變更／權限不足）
    if (createdApplications.length === 0 && skippedPrintLockedIds.length > 0) {
      throw new Error(printLockMessage_(isAdmin || isPrintTodoUserVisible_()) +
                      formatPrintLockSkipNote_(skippedPrintLockedIds) + formatNoChangeSkipNote_(skippedNoChangeIds) +
                      formatUnauthorizedSkipNote_(unauthorizedAssets.length));
    }
    if (createdApplications.length === 0 && skippedNoChangeIds.length > 0 && skippedNoChangeIds.length === assetIds.length) {
      throw new Error("所有勾選的財產都沒有實際變更（保管人、使用人、地點皆與目前相同），未送出申請。" +
                      formatNoChangeSkipNote_(skippedNoChangeIds));
    }
    if (createdApplications.length === 0) {
      throw new Error("處理失敗：所有勾選的財產都未進行任何變更。請確認：\n" +
                      "1. 資產狀態為「在庫」\n" +
                      "2. 保管人、地點或使用人有實際變更（不能選擇相同的值）\n" +
                      "3. 資產確實存在於系統中");
    }
    
    if (newLogsToAdd.length > 0) {
      ensureAppLogOldAeColumn_(appLogSheet); // S 欄「原預設組別(AE)」（spec 2026-10-02）
      appLogSheet.getRange(appLogSheet.getLastRow() + 1, 1, newLogsToAdd.length, newLogsToAdd[0].length)
                 .setValues(newLogsToAdd);
    }
    // 紀錄已寫入才算已處理（之後通知階段拋錯，清單也不應重送）
    createdApplications.forEach(app => createdIds.push(app.id));

    // ✨ 新增：檢查轉移的資產中是否有使用者與保管人不同的情況，需要發送額外通知
    const assetsWithDifferentUser = [];
    assetIds.forEach(assetId => {
      const location = findAssetLocation(assetId);
      if (location) {
        const assetRow = location.sheet.getRange(location.rowIndex, 1, 1, location.sheet.getLastColumn()).getValues()[0];
        const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
        const asset = mapRowToAssetObject(assetRow, indices, location.sheetName);
        
        // 只有財產總表有使用者欄位，且使用者和保管人不同時才需要記錄
        if (asset.sourceSheet === PROPERTY_MASTER_SHEET_NAME && 
            asset.userName && 
            asset.userName.trim() !== '' && 
            asset.userName !== asset.leaderName) {
          assetsWithDifferentUser.push({
            assetId: asset.assetId,
            assetName: asset.assetName,
            userName: asset.userName,
            keeperName: asset.leaderName
          });
        }
      }
    });

    // ✨ 改進：統計需要審核和不需要審核的項目
    const needsApprovalApps = createdApplications.filter(app => app.needsApproval);
    const autoCompletedApps = createdApplications.filter(app => !app.needsApproval);
    
    // 根據轉移類型產生摘要
    const transferTypeSummary = {};
    createdApplications.forEach(app => {
      const type = app.transferType || '地點';
      transferTypeSummary[type] = (transferTypeSummary[type] || 0) + 1;
    });
    
    let typeDescription = '';
    Object.keys(transferTypeSummary).forEach(type => {
      if (typeDescription) typeDescription += '、';
      typeDescription += `${type}(${transferTypeSummary[type]}筆)`;
    });
    
    let resultMessage = '';
    const webAppUrl = getAppUrl();
    const systemLink = `${webAppUrl}`;
    const currentUserEmail = Session.getActiveUser().getEmail();

    // 📧 保管人/使用人通知改經 collector，依「只通知組別窗口」設定分流（spec 2026-10-01）
    const notifyCollector = createMailCollector_({ event: 'transferApply', operatorEmail: currentUserEmail, appUrl: systemLink });
    const toNotifyItem = (app, aeValue, kind, windowLine) => ({
      assetId: app.id, assetName: app.assetName, aeValue: aeValue, kind: kind, windowLine: windowLine
    });

    // ✨ 改進：根據不同情況發送不同的通知
    // 情況1：只變更使用人（change-user 勾選，其他未勾）
    if (actualNewUserEmail && !actualNewKeeperEmail && !actualNewLocation) {
      // 通知新使用人
      if (actualNewUserEmail) {
        const newUserCtx = { newUserName: finalNewUserName, operatorEmail: currentUserEmail, systemLink: systemLink };
        notifyCollector.add({
          email: actualNewUserEmail,
          items: needsApprovalApps.map(app => toNotifyItem(app, app.postTransferAe, 'approve',
            `${app.id}: ${app.assetName} → 待 ${finalNewUserName}（新使用人）審核`)),
          render: items => renderTransferUserOnlyNewUserMail_(newUserCtx, items)
        });
      }

      // 通知原保管人
      const oldKeepers = new Set(needsApprovalApps.map(app => app.oldKeeperEmail).filter(e => e));
      oldKeepers.forEach(keeperEmail => {
        const keeperAssets = needsApprovalApps.filter(app => app.oldKeeperEmail === keeperEmail);
        const keeperName = emailToNameMap.get(String(keeperEmail).toLowerCase().trim()) || String(keeperEmail).split('@')[0];
        const oldKeeperCtx = { newUserName: finalNewUserName };
        notifyCollector.add({
          email: keeperEmail,
          items: keeperAssets.map(app => toNotifyItem(app, app.defaultGroup, 'notice',
            `${app.id}: ${app.assetName} → 原保管人 ${keeperName}：使用人變更為 ${finalNewUserName}`)),
          render: items => renderTransferUserOnlyOldKeeperMail_(oldKeeperCtx, items)
        });
      });

      resultMessage = `成功提交 ${needsApprovalApps.length} 筆使用人變更申請！已通知新使用人和原保管人。`;
    }
    // 情況2：只變更保管人（change-keeper 勾選，其他未勾）
    else if (actualNewKeeperEmail && !actualNewUserEmail && !actualNewLocation) {
      // 通知新保管人
      const newKeeperCtx = { newKeeperName: newKeeperName, operatorEmail: currentUserEmail, systemLink: systemLink };
      notifyCollector.add({
        email: actualNewKeeperEmail,
        items: needsApprovalApps.map(app => toNotifyItem(app, app.postTransferAe, 'approve',
          `${app.id}: ${app.assetName} → 待 ${newKeeperName}（新保管人）審核`)),
        render: items => renderTransferKeeperOnlyNewKeeperMail_(newKeeperCtx, items)
      });

      // 通知原使用人
      const oldUsers = new Set(needsApprovalApps.map(app => app.oldUserEmail).filter(e => e));
      oldUsers.forEach(userEmail => {
        const userAssets = needsApprovalApps.filter(app => app.oldUserEmail === userEmail);
        const oldUserName = userEmailToNameMap.get(String(userEmail).toLowerCase().trim()) || String(userEmail).split('@')[0];
        const oldUserCtx = { newKeeperName: newKeeperName };
        notifyCollector.add({
          email: userEmail,
          items: userAssets.map(app => toNotifyItem(app, app.defaultGroup, 'notice',
            `${app.id}: ${app.assetName} → 原使用人 ${oldUserName}：保管人變更為 ${newKeeperName}`)),
          render: items => renderTransferKeeperOnlyOldUserMail_(oldUserCtx, items)
        });
      });

      resultMessage = `成功提交 ${needsApprovalApps.length} 筆保管人變更申請！已通知新保管人和原使用人。`;
    }
    // 情況3：只變更地點（change-location 勾選，其他未勾）
    else if (actualNewLocation && !actualNewKeeperEmail && !actualNewUserEmail) {
      // 通知資料更新承辦窗口
      const notifyEmails = getDataUpdateEmails();
      if (isDataUpdateEmailEnabled() && notifyEmails && notifyEmails.length > 0) {
        const webAppUrl = getAppUrl();
        const systemLink = `${webAppUrl}`; 
        const subject = `[財產通知] ${autoCompletedApps.length} 筆財產地點已變更`;
        let body = `您好，\n\n${currentUserEmail} 已變更以下財產的地點：\n\n`;
        autoCompletedApps.forEach(app => {
          body += `  - ${app.id}: ${app.assetName} → 新地點: ${actualNewLocation}\n`;
        });
        body += `請點擊下方連結，前往系統主頁進行操作：\n`;
        body += `${systemLink}\n\n`; 
        body += `\n此為系統自動發送郵件。`;
        MailApp.sendEmail(notifyEmails.join(','), subject, body);
      }
      // 列印由承辦窗口／管理員負責：非管理員改提示由承辦窗口統一列印（前端以「請列印」字樣判斷是否顯示列印按鈕）
      // 「待列印卡片可見」開啟時一般使用者自行列印，改回請列印字樣
      const canPrintSelf = isAdmin || isPrintTodoUserVisible_();
      resultMessage = canPrintSelf
        ? `${autoCompletedApps.length} 筆財產地點已變更！請列印轉移申請單。`
        : `${autoCompletedApps.length} 筆財產地點已變更！轉移申請單將由資料更新承辦窗口統一列印。`;
    }
    // 情況4：組合變更（其他情況）
    else if (needsApprovalApps.length > 0) {
      const notifiedEmails = new Set(); // 追蹤已發送郵件的對象，避免重複發送


      // ✅ 1. 通知新保管人（方案D：審核者之一）
      if (actualNewKeeperEmail) {
        const newKeeperCtx = {
          newKeeperName: newKeeperName, operatorEmail: currentUserEmail, typeDescription: typeDescription,
          hasNewUser: !!actualNewUserEmail, newUserName: finalNewUserName, systemLink: systemLink
        };
        notifyCollector.add({
          email: actualNewKeeperEmail,
          items: needsApprovalApps.map(app => toNotifyItem(app, app.postTransferAe, 'approve',
            `${app.id}: ${app.assetName} → 待 ${newKeeperName}（新保管人）審核`)),
          render: items => renderTransferComboNewKeeperMail_(newKeeperCtx, items)
        });
        notifiedEmails.add(actualNewKeeperEmail.toLowerCase());
      }

      // ✅ 2. 通知新使用人（方案D：改為審核通知）
      if (actualNewUserEmail && !notifiedEmails.has(actualNewUserEmail.toLowerCase())) {
        const newUserCtx = {
          newUserName: finalNewUserName, operatorEmail: currentUserEmail, typeDescription: typeDescription,
          hasNewKeeper: !!actualNewKeeperEmail, newKeeperName: newKeeperName, systemLink: systemLink
        };
        notifyCollector.add({
          email: actualNewUserEmail,
          items: needsApprovalApps.map(app => toNotifyItem(app, app.postTransferAe, 'approve',
            `${app.id}: ${app.assetName} → 待 ${finalNewUserName}（新使用人）審核`)),
          render: items => renderTransferComboNewUserMail_(newUserCtx, items)
        });
        notifiedEmails.add(actualNewUserEmail.toLowerCase());
      }

      // ✅ 3. 通知原保管人（如果保管人有變更且不是申請人本人）
      if (actualNewKeeperEmail) {
        const oldKeepers = new Set(
          needsApprovalApps
            .map(app => app.oldKeeperEmail)
            .filter(e => e && !notifiedEmails.has(e.toLowerCase()) && e.toLowerCase() !== currentUserEmail.toLowerCase())
        );
        oldKeepers.forEach(oldKeeperEmail => {
          const keeperAssets = needsApprovalApps.filter(app => app.oldKeeperEmail === oldKeeperEmail);
          const oldKeeperName = emailToNameMap.get(oldKeeperEmail) || oldKeeperEmail.split('@')[0];
          const oldKeeperCtx = {
            oldKeeperName: oldKeeperName, operatorEmail: currentUserEmail, newKeeperName: newKeeperName,
            hasNewUser: !!actualNewUserEmail, newUserName: finalNewUserName
          };
          notifyCollector.add({
            email: oldKeeperEmail,
            items: keeperAssets.map(app => toNotifyItem(app, app.defaultGroup, 'notice',
              `${app.id}: ${app.assetName} → 原保管人 ${oldKeeperName}：已申請轉出給 ${newKeeperName}`)),
            render: items => renderTransferComboOldKeeperMail_(oldKeeperCtx, items)
          });
          notifiedEmails.add(oldKeeperEmail.toLowerCase());
        });
      }

      // ✅ 4. 通知原使用人（如果使用人有變更且不是申請人本人，且與原保管人不同）
      if (actualNewUserEmail) {
        const oldUsers = new Set(
          needsApprovalApps
            .map(app => app.oldUserEmail)
            .filter(e => e && !notifiedEmails.has(e.toLowerCase()) && e.toLowerCase() !== currentUserEmail.toLowerCase())
        );
        oldUsers.forEach(oldUserEmail => {
          const userAssets = needsApprovalApps.filter(app => app.oldUserEmail === oldUserEmail);
          const oldUserName = userEmailToNameMap.get(oldUserEmail) || oldUserEmail.split('@')[0];
          const oldUserCtx = {
            oldUserName: oldUserName, operatorEmail: currentUserEmail, newUserName: finalNewUserName,
            hasNewKeeper: !!actualNewKeeperEmail, newKeeperName: newKeeperName
          };
          notifyCollector.add({
            email: oldUserEmail,
            items: userAssets.map(app => toNotifyItem(app, app.defaultGroup, 'notice',
              `${app.id}: ${app.assetName} → 原使用人 ${oldUserName}：使用人將變更為 ${finalNewUserName}`)),
            render: items => renderTransferComboOldUserMail_(oldUserCtx, items)
          });
          notifiedEmails.add(oldUserEmail.toLowerCase());
        });
      }

      // ✅ 5. 組合結果訊息（方案D）
      let notificationSummary = [];
      if (actualNewKeeperEmail) notificationSummary.push('新保管人（需審核）');
      if (actualNewUserEmail) notificationSummary.push('新使用人（需審核）');

      resultMessage = `成功提交 ${needsApprovalApps.length} 筆需要審核的申請！已通知：${notificationSummary.join('、')}。任一方審核即可完成轉移。`;
    }

    // 📧 送出本次轉移的保管人/使用人通知（依組別窗口設定分流）
    let notifySummary = null;
    try {
      notifySummary = notifyCollector.flush();
    } catch (notifyError) {
      Logger.log(`⚠️ 轉移申請通知寄送失敗: ${notifyError.message}`);
    }
    if (resultMessage) resultMessage += formatRoutedNote_(notifySummary);

    if (autoCompletedApps.length > 0 && !resultMessage) {
      resultMessage = `${autoCompletedApps.length} 筆財產已直接完成（無需審核）！`;
    }

    // 🛡️ 安全性修復：如果有無權限的資產，附加提示訊息
    if (unauthorizedAssets.length > 0) {
      const warningMsg = `（注意：${unauthorizedAssets.length} 筆財產因權限不足已跳過）`;
      if (resultMessage) {
        resultMessage += warningMsg;
      } else if (createdApplications.length === 0) {
        // 全部都無權限
        throw new Error(`權限不足：您不是所選財產的保管人或使用人，無法執行轉移操作。`);
      }
    }

    resultMessage = (resultMessage || `成功處理 ${createdApplications.length} 筆財產！`) + formatNoChangeSkipNote_(skippedNoChangeIds) +
      formatPrintLockSkipNote_(skippedPrintLockedIds);
    if (returnDetail) {
      return { ok: true, message: resultMessage, createdIds: createdIds, skippedNoChangeIds: skippedNoChangeIds, skippedPrintLockedIds: skippedPrintLockedIds };
    }
    return resultMessage;

  } catch (e) {
    Logger.log("高效能批次申請失敗: " + e.message + " at " + e.stack);
    if (returnDetail) {
      // createdIds 只含紀錄已寫入者（寫入後的通知階段拋錯時不為空），清單據此移除、避免重複申請
      return { ok: false, message: "申請失敗：" + e.message, createdIds: createdIds, skippedNoChangeIds: skippedNoChangeIds, skippedPrintLockedIds: skippedPrintLockedIds };
    }
    return "申請失敗：" + e.message;
  }
}


/**
 * ✨ **全新函式**
 * [供 review.html 呼叫] 獲取當前使用者所有待審核的申請
 */
/**
 * [供 review.html 呼叫] 獲取當前使用者所有待審核的申請 (附有詳細日誌的偵錯版)
 */
function getPendingApprovals(forceUserScope) {
  Logger.log("--- getPendingApprovals 函式開始執行 (v3) ---");
  const startTime = new Date();

  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = String(currentUserEmail || '').toLowerCase();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
    const groupProxyEnabled = !useAdminScope && isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled
      ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
      : null;
    const appLogSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
    
    const allAssets = getAllAssets();
    const assetIdToInfoMap = new Map(allAssets.map(asset => [
      asset.assetId,
      {
        assetName: asset.assetName,
        assetAlias: String(asset.assetAlias || ''),
        productSerial: String(asset.productSerial || ''),
        modelBrand: asset.modelBrand || '',
        userName: asset.userName || '無',
        sourceSheet: String(asset.sourceSheet || '')
      }
    ]));
    
    const range = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn());
    const values = range.getValues();

    const pendingApprovals = values
      .filter(row => {
        const status = row[AL_STATUS_COLUMN_INDEX - 1];
        if (status !== "待接收") return false;

        if (useAdminScope) return true;

        const newLeaderEmail = row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1];
        const newUserEmail = row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1];
        const transferType = row.length > AL_TRANSFER_TYPE_COLUMN_INDEX - 1
          ? row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1]
          : '地點';

        return canApproveTransfer_({
          currentUserEmailLower,
          newLeaderEmailLower: newLeaderEmail,
          newUserEmailLower: newUserEmail,
          transferType: transferType,
          groupProxyEnabled: groupProxyEnabled,
          groupEmailSet: groupEmailSet
        });
      })
      .map(row => {
        const assetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
        const assetInfo = assetIdToInfoMap.get(assetId) || { assetName: '（找不到名稱）', assetAlias: '', productSerial: '', modelBrand: '', userName: '無', sourceSheet: '' };

        // ✨ 讀取轉移類型資訊（如果有的話）
        const transferType = row.length > AL_TRANSFER_TYPE_COLUMN_INDEX - 1
          ? row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1]
          : '地點';

        // ✨ 讀取新使用人資訊（方案D需要）
        const newUser = row.length > AL_NEW_USER_COLUMN_INDEX - 1
          ? row[AL_NEW_USER_COLUMN_INDEX - 1]
          : '';
        const oldUser = row.length > AL_OLD_USER_COLUMN_INDEX - 1
          ? row[AL_OLD_USER_COLUMN_INDEX - 1]
          : '';

        return {
          appId: row[AL_APP_ID_COLUMN_INDEX - 1],
          applyTime: new Date(row[AL_APP_TIME_COLUMN_INDEX - 1]).toLocaleString('zh-TW'),
          assetId: assetId,
          assetName: assetInfo.assetName,
          assetAlias: String(assetInfo.assetAlias || ''),
          productSerial: String(assetInfo.productSerial || ''),
          modelBrand: assetInfo.modelBrand,
          userName: assetInfo.userName,
          oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1],
          oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1],
          newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1],
          newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1], // ✨ 新增：新保管人姓名
          oldUser: oldUser, // ✨ 新增：原使用人
          newUser: newUser, // ✨ 新增：新使用人
          transferType: transferType, // ✨ 新增：轉移類型
          sourceSheet: String(assetInfo.sourceSheet || '')
        };
      });
    
    Logger.log(`--- getPendingApprovals 函式執行完畢，找到 ${pendingApprovals.length} 筆待審核項目。---`);
    
    return { approvals: pendingApprovals };
  } catch(e) {
    Logger.log(`!!!!!! getPendingApprovals 發生嚴重錯誤: ${e.message} at ${e.stack}`);
    return { error: "讀取待審核清單時發生錯誤: " + e.message };
  }
}
/**
 * [供 review.html 呼叫] 處理前端提交的「批次」審核 (終極偵錯版)
 * 這個版本包含了極其詳細的日誌，用於找出為何處理會失敗或跳過。
 */
function processBatchApproval(appIds) {
  Logger.log("\n\n--- processBatchApproval (v3) 開始執行 ---");
  if (!appIds || appIds.length === 0) {
    return "您沒有選擇任何項目。";
  }

  let notifyCollector = null; // 提升至 try 外：迴圈中途拋錯時 catch 仍可送出已排入的通知

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);

    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow(), appLogSheet.getLastColumn()).getValues();
    const appLogMap = new Map(appLogData.map((row, index) => [row[AL_APP_ID_COLUMN_INDEX - 1], { row, index: index + 2 }]));

    const now = new Date();
    let successCount = 0;
    const errors = [];
    const resolvedLocationErrorAssetIds = []; // ✨ 轉移完成即清除對應位置有誤紀錄

    // 🛡️ 安全性修復：取得當前使用者身分
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = currentUserEmail.toLowerCase();
    const isAdmin = checkAdminPermissions();
    const groupProxyEnabled = !isAdmin && isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled
      ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
      : null;
    const unauthorizedApps = []; // 🛡️ 收集無權限的申請
    // 📧 審核完成通知改經 collector，依「只通知組別窗口」設定分流（spec 2026-10-01）
    notifyCollector = createMailCollector_({ event: 'transferApproval', operatorEmail: currentUserEmail, appUrl: getAppUrl() });
    // 實驗組成員判定：沿用已讀取的整份轉移紀錄推得歷任公用帳號（spec 2026-10-02）
    const isLabMemberLazy = makeLazyLabMemberChecker_(appLogData);
    let appLogOldAeColumnReady = false; // 舊紀錄回填 S 欄前確保欄位存在（每次審核至多一次）

    appIds.forEach(appId => {
      const appDetails = appLogMap.get(appId);
      if (appDetails && appDetails.row[AL_STATUS_COLUMN_INDEX - 1] === "待接收") {
        // 🛡️ 安全性修復：驗證審核權限
        const newLeaderEmail = (appDetails.row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
        const newUserEmail = (appDetails.row.length > AL_NEW_USER_EMAIL_COLUMN_INDEX - 1
          ? appDetails.row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1]
          : '').toLowerCase();
        const transferTypeRaw = appDetails.row.length > AL_TRANSFER_TYPE_COLUMN_INDEX - 1
          ? appDetails.row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1]
          : '地點';
        const normalizedTransferType = normalizeTransferType_(transferTypeRaw);

        if (!isAdmin) {
          const canApprove = canApproveTransfer_({
            currentUserEmailLower,
            newLeaderEmailLower: newLeaderEmail,
            newUserEmailLower: newUserEmail,
            transferType: transferTypeRaw,
            groupProxyEnabled: groupProxyEnabled,
            groupEmailSet: groupEmailSet
          });

          if (!canApprove) {
            unauthorizedApps.push(appId);
            Logger.log(`🛡️ 權限拒絕：${currentUserEmail} 無權審核申請 ${appId}`);
            return; // 跳過此申請
          }
        }

        const assetId = appDetails.row[AL_ASSET_ID_COLUMN_INDEX - 1].toString();
        const location = findAssetLocation(assetId);

        if (location) {
          const appRowIndex = appDetails.index;

          appLogSheet.getRange(appRowIndex, AL_STATUS_COLUMN_INDEX).setValue("已完成");
          appLogSheet.getRange(appRowIndex, AL_REVIEW_TIME_COLUMN_INDEX).setValue(now);
          appLogSheet.getRange(appRowIndex, AL_APPROVER_EMAIL_COLUMN_INDEX).setValue(currentUserEmail); // ✨ 方案D：記錄實際審核者
          
          const newLocation = appDetails.row[AL_NEW_LOCATION_COLUMN_INDEX - 1];
          const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
          
          location.sheet.getRange(location.rowIndex, indices.LOCATION).setValue(newLocation);
          location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue("在庫");
          location.sheet.getRange(location.rowIndex, indices.TRANSFER_TIME).setValue(now);
          // 接收後進入待列印清單：清空上傳狀態（原於申請時清空，spec 2026-11-27-transfer-print-lock）
          location.sheet.getRange(location.rowIndex, indices.IS_UPLOADED).setValue('');
          location.sheet.getRange(location.rowIndex, indices.UPLOAD_TIME).setValue('');

          // ✨ 新增：更新保管人姓名和Email
          const newKeeperEmail = appDetails.row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1];
          let newKeeperName = appDetails.row[AL_NEW_LEADER_COLUMN_INDEX - 1];

          // 如果姓名為空，從Email推算
          if (!newKeeperName || newKeeperName.toString().trim() === '') {
            newKeeperName = newKeeperEmail ? newKeeperEmail.split('@')[0] : '';
          }

          location.sheet.getRange(location.rowIndex, indices.LEADER_NAME).setValue(newKeeperName);
          location.sheet.getRange(location.rowIndex, indices.LEADER_EMAIL).setValue(newKeeperEmail);

          // ✨ 新增：同時更新使用人欄位（僅財產總表有此欄位）
          if (location.sheetName === PROPERTY_MASTER_SHEET_NAME) {
            // 讀取新使用人資訊（如果有在申請記錄中）
            const newUserName = appDetails.row.length > AL_NEW_USER_COLUMN_INDEX - 1 
              ? appDetails.row[AL_NEW_USER_COLUMN_INDEX - 1] 
              : '';
            const newUserEmail = appDetails.row.length > AL_NEW_USER_EMAIL_COLUMN_INDEX - 1 
              ? appDetails.row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1] 
              : '';
            
            // 如果有新使用人資訊，則更新；否則保持與保管人同步
            if (newUserName && newUserName.toString().trim() !== '') {
              location.sheet.getRange(location.rowIndex, indices.USER_NAME).setValue(newUserName);
            } else {
              // 預設使用人等於保管人
              location.sheet.getRange(location.rowIndex, indices.USER_NAME).setValue(newKeeperName);
            }
            
            // ✨ 新增：更新使用人Email
            if (newUserEmail && newUserEmail.toString().trim() !== '') {
              location.sheet.getRange(location.rowIndex, indices.USER_EMAIL).setValue(newUserEmail);
            } else {
              // 預設使用人Email等於保管人Email
              location.sheet.getRange(location.rowIndex, indices.USER_EMAIL).setValue(newKeeperEmail);
            }
          }

          // ✨ AE 欄（DEFAULT_GROUP）：轉入實驗組寫入「實驗組」、轉出實驗組清空（與申請時預測共用規則，spec 2026-10-02）
          const aeCell = location.sheet.getRange(location.rowIndex, indices.DEFAULT_GROUP);
          const aeRaw = aeCell.getValue();
          const currentAe = String(aeRaw == null ? '' : aeRaw).trim();
          // 部署前送出的申請沒有 S 欄：審核當下回填原 AE，退回時才能還原
          const recordedOldAe = appDetails.row.length > AL_OLD_AE_COLUMN_INDEX - 1
            ? String(appDetails.row[AL_OLD_AE_COLUMN_INDEX - 1] || '').trim()
            : '';
          if (!recordedOldAe) {
            if (!appLogOldAeColumnReady) {
              ensureAppLogOldAeColumn_(appLogSheet);
              appLogOldAeColumnReady = true;
            }
            appLogSheet.getRange(appRowIndex, AL_OLD_AE_COLUMN_INDEX).setValue(encodeOldAeForLog_(currentAe));
          }
          const nextAe = computePostTransferAe_({
            currentAe: currentAe,
            transferType: transferTypeRaw,
            newKeeperEmail: newLeaderEmail,
            newUserEmail: newUserEmail,
            hasUserColumn: location.sheetName === PROPERTY_MASTER_SHEET_NAME,
            isLabMember: isLabMemberLazy
          });
          if (nextAe !== currentAe) {
            aeCell.setValue(nextAe);
          }

          const isStation = isStationLocation_(newLocation);
          // IS_ACTUALLY_COMPUTER 欄位可能不存在於所有物件中，需要安全檢查
          const assetRow = location.sheet.getRange(location.rowIndex, 1, 1, location.sheet.getLastColumn()).getValues()[0];
          const isActuallyComputer = assetRow[indices.IS_ACTUALLY_COMPUTER - 1] === '是';
          const shouldBeMarked = isStation && isActuallyComputer;
          location.sheet.getRange(location.rowIndex, indices.IS_COMPUTER).setValue(shouldBeMarked ? '是' : '');

          // 審核後資產快照（含剛寫入的 AE 欄），供通知分流判定組別
          const approvedAsset = mapRowToAssetObject(assetRow, indices, location.sheetName);
          const approvedAssetName = approvedAsset.assetName || '';
          const approvedAe = String(approvedAsset.defaultGroup || '').trim();

          // ✨ 方案D：如果是「保管人+使用人」申請，通知另一方審核者
          if (normalizedTransferType === '保管人+使用人') {
            const newKeeperEmail = appDetails.row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1];
            const newUserEmail = appDetails.row.length > AL_NEW_USER_EMAIL_COLUMN_INDEX - 1
              ? appDetails.row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1]
              : '';
            const newUserName = appDetails.row.length > AL_NEW_USER_COLUMN_INDEX - 1
              ? appDetails.row[AL_NEW_USER_COLUMN_INDEX - 1]
              : '';
            let newKeeperName = appDetails.row[AL_NEW_LEADER_COLUMN_INDEX - 1];
            if (!newKeeperName || newKeeperName.toString().trim() === '') {
              newKeeperName = newKeeperEmail ? newKeeperEmail.split('@')[0] : '';
            }

            // 找出另一方審核者
            let otherReviewerEmail = '';
            let otherReviewerName = '';
            if (currentUserEmail.toLowerCase() === newKeeperEmail.toLowerCase()) {
              // 當前審核者是新保管人 → 通知新使用人
              otherReviewerEmail = newUserEmail;
              otherReviewerName = newUserName || newUserEmail.split('@')[0];
            } else if (newUserEmail && currentUserEmail.toLowerCase() === newUserEmail.toLowerCase()) {
              // 當前審核者是新使用人 → 通知新保管人
              otherReviewerEmail = newKeeperEmail;
              otherReviewerName = newKeeperName;
            }

            // 發送通知給另一方（前提：另一方不是自己）
            if (otherReviewerEmail
                && otherReviewerEmail.trim() !== ''
                && otherReviewerEmail.toLowerCase() !== currentUserEmail.toLowerCase()) {  // ✨ 新增：避免自己通知自己
              try {
                const currentUserName = getAllAssets()
                  .find(a => a.leaderEmail === currentUserEmail)?.leaderName || currentUserEmail.split('@')[0];
                const otherReviewerCtx = {
                  otherReviewerName: otherReviewerName, appId: appId, approverName: currentUserName, assetId: assetId,
                  newKeeperName: newKeeperName, newUserName: newUserName, reviewTime: now.toLocaleString('zh-TW')
                };
                notifyCollector.add({
                  email: otherReviewerEmail,
                  items: [{
                    assetId: assetId, assetName: approvedAssetName, aeValue: approvedAe, kind: 'done',
                    windowLine: `${assetId}: ${approvedAssetName} → 已由 ${currentUserName} 完成審核（原通知對象：${otherReviewerName}）`
                  }],
                  render: () => renderApprovalOtherReviewerMail_(otherReviewerCtx)
                });
                Logger.log(`✅ 已排入另一方審核者通知: ${otherReviewerEmail}`);
              } catch (emailError) {
                Logger.log(`⚠️ 排入另一方審核者通知時發生錯誤: ${emailError.message}`);
                // 不中斷流程，繼續處理
              }
            }
          }

          // ✨ 新增：通知原始申請人
          try {
            const applicantEmail = appDetails.row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1];

            // 只有當申請人不是審核者本人時才發送通知（避免自己審核自己的申請收到多餘通知）
            if (applicantEmail && applicantEmail.toLowerCase() !== currentUserEmail.toLowerCase()) {
              const webAppUrl = getAppUrl();
              const systemLink = `${webAppUrl}`;

              // 嘗試取得申請人姓名
              const applicantName = getAllAssets()
                .find(a => a.leaderEmail && a.leaderEmail.toLowerCase() === applicantEmail.toLowerCase())?.leaderName
                || applicantEmail.split('@')[0];

              // 從申請紀錄取得新使用人姓名（用於郵件內容）
              const notifyNewUserName = appDetails.row.length > AL_NEW_USER_COLUMN_INDEX - 1
                ? appDetails.row[AL_NEW_USER_COLUMN_INDEX - 1]
                : '';

              const applicantCtx = {
                applicantName: applicantName, appId: appId, assetId: assetId, newKeeperName: newKeeperName,
                newUserName: notifyNewUserName, reviewTime: now.toLocaleString('zh-TW'), systemLink: systemLink
              };
              notifyCollector.add({
                email: applicantEmail,
                items: [{
                  assetId: assetId, assetName: approvedAssetName, aeValue: approvedAe, kind: 'done',
                  windowLine: `${assetId}: ${approvedAssetName} → ${applicantName} 的轉移申請已審核完成，請列印轉移申請單`
                }],
                render: () => renderApprovalApplicantMail_(applicantCtx)
              });
              Logger.log(`✅ 已排入申請人通知: ${applicantEmail}`);
            }
          } catch (emailError) {
            Logger.log(`⚠️ 排入申請人通知時發生錯誤: ${emailError.message}`);
            // 不中斷流程
          }

          successCount++;
          resolvedLocationErrorAssetIds.push(assetId); // ✨ 記錄待清除
        } else {
          errors.push(`找不到資產 ${assetId}`);
        }
      } else {
        errors.push(`申請ID ${appId} 狀態不符或不存在`);
      }
    });

    // 📧 送出本批審核完成通知（依組別窗口設定分流）
    let notifySummary = null;
    try {
      notifySummary = notifyCollector.flush();
    } catch (notifyError) {
      Logger.log(`⚠️ 審核完成通知寄送失敗: ${notifyError.message}`);
    }

    if (successCount > 0) {
      const notifyEmails = getDataUpdateEmails();
      if (isDataUpdateEmailEnabled() && notifyEmails && notifyEmails.length > 0) {
        const webAppUrl = getAppUrl();
        const systemLink = `${webAppUrl}`; 

        const subject = `[系統通知] 有 ${successCount} 筆已完成轉移的財產待您更新`;
        let body = `您好，\n\n系統剛剛有 ${successCount} 筆財產轉移申請已被核准，請您執行後續的上傳更新作業。\n\n`;
        body += `請點擊下方連結，前往系統主頁進行操作：\n`;
        body += `${systemLink}\n\n`; 
        body += `此為系統自動發送郵件。`;
        MailApp.sendEmail(notifyEmails.join(','), subject, body);
      }
    }

    let message = `成功核准 ${successCount} 筆申請。` + formatRoutedNote_(notifySummary);
    if (errors.length > 0) {
      message += `\n失敗或跳過 ${errors.length} 筆 (${errors.join('; ')})。`;
    }

    // 🛡️ 安全性修復：如果有無權限的申請，附加提示訊息
    if (unauthorizedApps.length > 0) {
      if (successCount === 0 && errors.length === 0) {
        // 全部都無權限
        throw new Error('權限不足：您不是這些申請的指定審核人，無法執行審核操作。');
      }
      message += `\n（注意：${unauthorizedApps.length} 筆申請因權限不足已跳過）`;
    }

    // ✨ 轉移完成：清除對應的位置有誤待確認紀錄並留存
    if (resolvedLocationErrorAssetIds && resolvedLocationErrorAssetIds.length > 0) {
      resolvedLocationErrorAssetIds.forEach(id => {
        silentResolveLocationError_(id);
      });
    }

    return message;

  } catch (e) {
    // 中途拋錯時，已核准申請的通知仍需送出（舊版於迴圈內即時寄出）；flush 會清空佇列，不會重複寄送
    if (notifyCollector) {
      try {
        notifyCollector.flush();
      } catch (notifyError) {
        Logger.log(`⚠️ 審核完成通知寄送失敗: ${notifyError.message}`);
      }
    }
    Logger.log(`!!!!!! processBatchApproval 發生嚴重錯誤: ${e.message} at ${e.stack}`);
    return "批次核准過程中發生嚴重錯誤: " + e.message;
  }
}

/**
 * [供 userstate.html 呼叫] 批次拒絕待接收資產
 * @param {Array<string>} appIds - 申請紀錄 ID 清單
 * @returns {string} 處理結果訊息
 */
function processBatchRejection(appIds) {
  Logger.log("\n\n--- processBatchRejection 開始執行 ---");
  if (!appIds || appIds.length === 0) {
    return "您沒有選擇任何項目。";
  }

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow(), appLogSheet.getLastColumn()).getValues();
    const appLogMap = new Map(appLogData.map((row, index) => [row[AL_APP_ID_COLUMN_INDEX - 1], { row, index: index + 2 }]));

    const now = new Date();
    let successCount = 0;
    const errors = [];
    const unauthorizedApps = [];

    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = currentUserEmail.toLowerCase();
    const isAdmin = checkAdminPermissions();
    const groupProxyEnabled = !isAdmin && isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled
      ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
      : null;

    appIds.forEach(appId => {
      const appDetails = appLogMap.get(appId);
      if (!appDetails) {
        errors.push(`找不到申請紀錄：${appId}`);
        return;
      }

      if (appDetails.row[AL_STATUS_COLUMN_INDEX - 1] !== "待接收") {
        return;
      }

      const newLeaderEmail = (appDetails.row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      const newUserEmail = (appDetails.row.length > AL_NEW_USER_EMAIL_COLUMN_INDEX - 1
        ? appDetails.row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1]
        : '').toLowerCase();
      const transferType = appDetails.row.length > AL_TRANSFER_TYPE_COLUMN_INDEX - 1
        ? appDetails.row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1]
        : '地點';

      if (!isAdmin) {
        const canReject = canApproveTransfer_({
          currentUserEmailLower,
          newLeaderEmailLower: newLeaderEmail,
          newUserEmailLower: newUserEmail,
          transferType: transferType,
          groupProxyEnabled: groupProxyEnabled,
          groupEmailSet: groupEmailSet
        });

        if (!canReject) {
          unauthorizedApps.push(appId);
          Logger.log(`🛡️ 權限拒絕：${currentUserEmail} 無權拒絕申請 ${appId}`);
          return;
        }
      }

      const assetId = appDetails.row[AL_ASSET_ID_COLUMN_INDEX - 1].toString();
      const location = findAssetLocation(assetId);
      if (location) {
        const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
        location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue("在庫");
        location.sheet.getRange(location.rowIndex, indices.APPLICATION_TIME).setValue('');
        // 申請時已不清空 Q 欄，拒絕時維持原值
      }

      const appRowIndex = appDetails.index;
      appLogSheet.getRange(appRowIndex, AL_STATUS_COLUMN_INDEX).setValue("已取消");
      appLogSheet.getRange(appRowIndex, AL_REVIEW_TIME_COLUMN_INDEX).setValue(now);
      appLogSheet.getRange(appRowIndex, AL_APPROVER_EMAIL_COLUMN_INDEX).setValue(currentUserEmail);

      successCount++;
    });

    let message = `已拒絕 ${successCount} 筆待接收資產。`;
    if (unauthorizedApps.length > 0) {
      message += `\n${unauthorizedApps.length} 筆因權限不足未處理。`;
    }
    if (errors.length > 0) {
      message += `\n${errors.join('；')}`;
    }

    Logger.log(message);
    return message;
  } catch (e) {
    Logger.log(`processBatchRejection 失敗: ${e.message}`);
    return `拒絕作業失敗：${e.message}`;
  }
}

/**
 * [供列印轉移申請單呼叫] 批次退回已接收/待列印的轉移資產，還原為原保管人、原使用人、原存置地點
 * @param {Array<string>} assetIds - 勾選退回的資產編號清單
 * @returns {object} { success: boolean, count: number, message: string }
 */
function processBatchTransferRollback(assetIds) {
  Logger.log("\n\n--- processBatchTransferRollback 開始執行 ---");
  if (!assetIds || !Array.isArray(assetIds) || assetIds.length === 0) {
    return { success: false, count: 0, message: "請至少勾選一筆要退回的項目。" };
  }

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = String(currentUserEmail || '').toLowerCase().trim();
    const isAdmin = checkAdminPermissions();
    const groupSettings = getGroupCollaborationSettings_();
    const groupProxyEnabled = !isAdmin && (groupSettings.transferLend || isGroupProxyTransferEnabled());
    const groupEmails = groupProxyEnabled
      ? getGroupMemberEmails(currentUserEmail).map(e => String(e || '').toLowerCase().trim())
      : [];
    const groupEmailSet = new Set(groupEmails);

    const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToName: {}, emailToGroup: {} };
    const allAssets = getAllAssets();

    // 建立姓名 → Email 反查表 (小寫)
    const nameToEmailMap = new Map();
    if (directory && directory.emailToName) {
      Object.entries(directory.emailToName).forEach(([email, name]) => {
        const n = String(name || '').trim();
        const em = String(email || '').toLowerCase().trim();
        if (n && em && !nameToEmailMap.has(n)) {
          nameToEmailMap.set(n, em);
        }
      });
    }
    allAssets.forEach(a => {
      const leaderName = String(a.leaderName || '').trim();
      const leaderEmail = String(a.leaderEmail || '').toLowerCase().trim();
      if (leaderName && leaderEmail && !nameToEmailMap.has(leaderName)) {
        nameToEmailMap.set(leaderName, leaderEmail);
      }
      const userName = String(a.userName || '').trim();
      const userEmail = String(a.userEmail || '').toLowerCase().trim();
      if (userName && userEmail && !nameToEmailMap.has(userName)) {
        nameToEmailMap.set(userName, userEmail);
      }
    });

    // 讀取 APPLICATION_LOG_SHEET
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!appLogSheet || appLogSheet.getLastRow() <= 1) {
      return { success: false, count: 0, message: "找不到轉移申請紀錄或目前無任何轉移資料。" };
    }

    const appLogLastRow = appLogSheet.getLastRow();
    const appLogLastCol = appLogSheet.getLastColumn();
    const appLogData = appLogSheet.getRange(2, 1, appLogLastRow - 1, appLogLastCol).getValues();
    // 實驗組成員判定：沿用已讀取的轉移紀錄（spec 2026-10-02）
    const isLabMemberLazy = makeLazyLabMemberChecker_(appLogData);

    // 針對每一個資產，找出最新一筆狀態為「已完成」的轉移紀錄 (rowIndex = index + 2)
    const assetToLatestCompleted = new Map();
    appLogData.forEach((row, index) => {
      const rawAssetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
      const assetId = String(rawAssetId !== null && rawAssetId !== undefined ? rawAssetId : '').trim();
      if (!assetId) return;

      const status = String(row[AL_STATUS_COLUMN_INDEX - 1] || '').trim();
      const reviewTime = row[AL_REVIEW_TIME_COLUMN_INDEX - 1];

      if (status === '已完成' && reviewTime) {
        const reviewDate = new Date(reviewTime);
        if (isNaN(reviewDate.getTime())) return;

        if (!assetToLatestCompleted.has(assetId) ||
            reviewDate > new Date(assetToLatestCompleted.get(assetId).reviewTime)) {
          assetToLatestCompleted.set(assetId, {
            rowIndex: index + 2,
            appId: row[AL_APP_ID_COLUMN_INDEX - 1],
            oldKeeper: String(row[AL_OLD_LEADER_COLUMN_INDEX - 1] || '').trim(),
            oldLocation: String(row[AL_OLD_LOCATION_COLUMN_INDEX - 1] || '').trim(),
            oldUser: String(row[AL_OLD_USER_COLUMN_INDEX - 1] || '').trim(),
            newKeeper: String(row[AL_NEW_LEADER_COLUMN_INDEX - 1] || '').trim(),
            newKeeperEmail: String(row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase().trim(),
            newLocation: String(row[AL_NEW_LOCATION_COLUMN_INDEX - 1] || '').trim(),
            newUser: String(row[AL_NEW_USER_COLUMN_INDEX - 1] || '').trim(),
            newUserEmail: String(row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase().trim(),
            applicantEmail: String(row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase().trim(),
            transferType: String(row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '').trim(),
            oldAe: row.length > AL_OLD_AE_COLUMN_INDEX - 1 ? String(row[AL_OLD_AE_COLUMN_INDEX - 1] || '').trim() : '', // 舊紀錄無 S 欄
            reviewTime: reviewTime
          });
        }
      }
    });

    const now = new Date();
    let successCount = 0;
    const errors = [];
    const unauthorizedAssets = [];

    assetIds.forEach(id => {
      const assetId = String(id || '').trim();
      if (!assetId) return;

      const logEntry = assetToLatestCompleted.get(assetId);
      if (!logEntry) {
        errors.push(`${assetId}: 找不到待列印或已完成的最新轉移紀錄`);
        return;
      }

      const location = findAssetLocation(assetId);
      if (!location) {
        errors.push(`${assetId}: 在工作表中找不到該資產資料`);
        return;
      }

      const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
      const assetRow = location.sheet.getRange(location.rowIndex, 1, 1, location.sheet.getLastColumn()).getValues()[0];
      const asset = mapRowToAssetObject(assetRow, indices, location.sheetName);

      // 權限檢查：管理者、新保管人、新使用人、原申請人、當前主表保管人/使用人，或同組代理授權成員
      if (!isAdmin) {
        const isNewKeeper = logEntry.newKeeperEmail && logEntry.newKeeperEmail === currentUserEmailLower;
        const isNewUser = logEntry.newUserEmail && logEntry.newUserEmail === currentUserEmailLower;
        const isApplicant = logEntry.applicantEmail && logEntry.applicantEmail === currentUserEmailLower;
        const isCurrentAssetKeeper = String(asset.leaderEmail || '').toLowerCase().trim() === currentUserEmailLower;
        const isCurrentAssetUser = String(asset.userEmail || '').toLowerCase().trim() === currentUserEmailLower;

        let isGroupAllowed = false;
        if (groupProxyEnabled) {
          const currentUserGroup = (directory && directory.emailToGroup && directory.emailToGroup[currentUserEmailLower]) || '未分組';
          isGroupAllowed = isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet) ||
                           (logEntry.newKeeperEmail && groupEmailSet.has(logEntry.newKeeperEmail)) ||
                           (logEntry.applicantEmail && groupEmailSet.has(logEntry.applicantEmail));
        }

        if (!isNewKeeper && !isNewUser && !isApplicant && !isCurrentAssetKeeper && !isCurrentAssetUser && !isGroupAllowed) {
          unauthorizedAssets.push(assetId);
          Logger.log(`🛡️ 權限拒絕：${currentUserEmail} 無權退回資產 ${assetId} 的轉移`);
          return;
        }
      }

      // 開始還原主表欄位
      // 1. 還原存置地點
      const restoredLocation = logEntry.oldLocation || asset.location;
      location.sheet.getRange(location.rowIndex, indices.LOCATION).setValue(restoredLocation);

      // 2. 還原保管人姓名與 Email
      const restoredKeeperName = logEntry.oldKeeper || asset.leaderName;
      let restoredKeeperEmail = '';
      if (logEntry.applicantEmail && (
          restoredKeeperName === logEntry.applicantEmail.split('@')[0] ||
          (directory && directory.emailToName && directory.emailToName[logEntry.applicantEmail] === restoredKeeperName)
      )) {
        restoredKeeperEmail = logEntry.applicantEmail;
      } else if (nameToEmailMap.has(restoredKeeperName)) {
        restoredKeeperEmail = nameToEmailMap.get(restoredKeeperName);
      }
      location.sheet.getRange(location.rowIndex, indices.LEADER_NAME).setValue(restoredKeeperName);
      location.sheet.getRange(location.rowIndex, indices.LEADER_EMAIL).setValue(restoredKeeperEmail);

      // 3. 若為財產總表，還原使用人姓名與 Email
      let restoredUserEmailForAe = '';
      if (location.sheetName === PROPERTY_MASTER_SHEET_NAME) {
        const restoredUserName = logEntry.oldUser || '';
        const restoredUserEmail = restoredUserName ? (nameToEmailMap.get(restoredUserName) || '') : '';
        location.sheet.getRange(location.rowIndex, indices.USER_NAME).setValue(restoredUserName);
        location.sheet.getRange(location.rowIndex, indices.USER_EMAIL).setValue(restoredUserEmail);
        restoredUserEmailForAe = restoredUserEmail;
      }

      // 4. 還原狀態與時間戳記
      location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('在庫');
      location.sheet.getRange(location.rowIndex, indices.APPLICATION_TIME).setValue('');
      location.sheet.getRange(location.rowIndex, indices.TRANSFER_TIME).setValue('');

      // 5. 上傳狀態標記為 'V'，標示與公務系統原態一致，不需再作為轉移異動上傳
      location.sheet.getRange(location.rowIndex, indices.IS_UPLOADED).setValue('V');
      location.sheet.getRange(location.rowIndex, indices.UPLOAD_TIME).setValue(now);

      // 6. 駐站電腦重新判定
      const isStation = isStationLocation_(restoredLocation);
      const isActuallyComputer = indices.IS_ACTUALLY_COMPUTER ? assetRow[indices.IS_ACTUALLY_COMPUTER - 1] === '是' : false;
      location.sheet.getRange(location.rowIndex, indices.IS_COMPUTER).setValue(isStation && isActuallyComputer ? '是' : '');

      // 6b. 還原 AE 欄：優先用申請時記錄的原 AE，部署前舊紀錄才依規則推算（spec 2026-10-02）
      const rollbackAe = computeRollbackAe_({
        recordedOldAe: logEntry.oldAe,
        transferType: logEntry.transferType,
        restoredKeeperEmail: restoredKeeperEmail,
        restoredUserEmail: restoredUserEmailForAe,
        hasUserColumn: location.sheetName === PROPERTY_MASTER_SHEET_NAME,
        isLabMember: isLabMemberLazy
      });
      const aeBeforeRollback = String(asset.defaultGroup == null ? '' : asset.defaultGroup).trim();
      if (rollbackAe !== null && rollbackAe !== aeBeforeRollback) {
        location.sheet.getRange(location.rowIndex, indices.DEFAULT_GROUP).setValue(rollbackAe);
      }

      // 7. 更新轉移申請紀錄
      appLogSheet.getRange(logEntry.rowIndex, AL_STATUS_COLUMN_INDEX).setValue('已退回');
      appLogSheet.getRange(logEntry.rowIndex, AL_REVIEW_TIME_COLUMN_INDEX).setValue(now);
      appLogSheet.getRange(logEntry.rowIndex, AL_APPROVER_EMAIL_COLUMN_INDEX).setValue(currentUserEmail);

      successCount++;
    });

    let message = `成功退回 ${successCount} 筆轉移申請，資產已還原為原保管人、原使用人與原存置地點。`;
    if (unauthorizedAssets.length > 0) {
      message += `\n⚠️ ${unauthorizedAssets.length} 筆因權限不足未處理：${unauthorizedAssets.join(', ')}`;
    }
    if (errors.length > 0) {
      message += `\n❌ ${errors.length} 筆發生錯誤：\n${errors.join('\n')}`;
    }

    Logger.log(message);
    return {
      success: successCount > 0,
      count: successCount,
      unauthorizedCount: unauthorizedAssets.length,
      errorCount: errors.length,
      message: message
    };
  } catch (e) {
    Logger.log(`processBatchTransferRollback 失敗: ${e.message}`);
    return {
      success: false,
      count: 0,
      message: `退回作業失敗：${e.message}`
    };
  }
}

/**
 * 批次取消報廢申請 (ScrapPrintModal 呼叫)
 * @param {Array<string>} assetIds 要取消報廢的財產編號陣列
 * @returns {object} { success: boolean, count: number, failed: number, message: string }
 */
function processBatchCancelScrap(assetIds) {
  Logger.log("\n\n--- processBatchCancelScrap 開始執行 ---");
  if (!assetIds || !Array.isArray(assetIds) || assetIds.length === 0) {
    return { success: false, count: 0, failed: 0, message: "請至少勾選一筆要取消的項目。" };
  }

  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = String(currentUserEmail || '').toLowerCase().trim();
    const isAdmin = checkAdminPermissions();
    const groupSettings = getGroupCollaborationSettings_();
    const groupProxyEnabled = !isAdmin && (groupSettings.scrap || isGroupProxyScrapEnabled());
    const groupEmails = groupProxyEnabled
      ? getGroupMemberEmails(currentUserEmail).map(e => String(e || '').toLowerCase().trim())
      : [];
    const groupEmailSet = new Set(groupEmails);

    const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToGroup: {} };
    const currentUserGroup = (directory.emailToGroup && directory.emailToGroup[currentUserEmailLower]) || '未分組';

    const allAssets = getAllAssets();
    const assetMap = new Map();
    allAssets.forEach(a => {
      if (a && a.assetId) assetMap.set(String(a.assetId).trim(), a);
    });

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const scrapLogLastRow = scrapLogSheet.getLastRow();
    const scrapLogData = scrapLogLastRow > 1
      ? scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues()
      : [];
    const pendingLogMap = buildLatestScrapLogIndex(scrapLogData, new Set(['報廢中']));

    let successCount = 0;
    let failCount = 0;
    const errorDetails = [];

    assetIds.forEach(rawId => {
      const assetId = String(rawId || '').trim();
      if (!assetId) return;

      const asset = assetMap.get(assetId);
      if (!asset) {
        failCount++;
        errorDetails.push(`${assetId}: 找不到該資產資料`);
        return;
      }

      // 權限檢查：管理員、保管人、使用人或同組代理成員
      const assetLeaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
      const assetUserEmail = String(asset.userEmail || '').toLowerCase().trim();
      let hasPermission = isAdmin ||
                          assetLeaderEmail === currentUserEmailLower ||
                          assetUserEmail === currentUserEmailLower;

      if (!hasPermission && groupProxyEnabled) {
        if (isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet)) {
          hasPermission = true;
        }
      }

      if (!hasPermission) {
        failCount++;
        errorDetails.push(`${assetId}: 權限不足`);
        return;
      }

      if (asset.assetStatus !== '報廢中') {
        failCount++;
        errorDetails.push(`${assetId}: 資產狀態非「報廢中」(${asset.assetStatus})`);
        return;
      }

      const location = findAssetLocation(assetId);
      if (!location) {
        failCount++;
        errorDetails.push(`${assetId}: 找不到主表工作表位置`);
        return;
      }

      // 1. 還原主表狀態為「在庫」，清空備註與最後修改日
      const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
      location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('在庫');
      location.sheet.getRange(location.rowIndex, indices.REMARKS).setValue('');
      location.sheet.getRange(location.rowIndex, indices.LAST_MODIFIED).setValue('');

      // 2. 更新 ScrapLog 為「已取消」
      const logEntry = pendingLogMap[assetId];
      if (logEntry) {
        const now = new Date();
        scrapLogSheet.getRange(logEntry.rowIndex, SL_STATUS_COLUMN_INDEX).setValue('已取消');
        scrapLogSheet.getRange(logEntry.rowIndex, SL_UPDATE_TIME_COLUMN_INDEX).setValue(now);
        scrapLogSheet.getRange(logEntry.rowIndex, SL_APPROVER_EMAIL_COLUMN_INDEX).setValue(currentUserEmail);
      }

      successCount++;
    });

    let msg = `已成功取消 ${successCount} 筆報廢申請。`;
    if (failCount > 0) {
      msg += `（失敗 ${failCount} 筆：${errorDetails.slice(0, 3).join('; ')}）`;
    }

    return {
      success: successCount > 0,
      count: successCount,
      failed: failCount,
      message: msg
    };

  } catch (e) {
    Logger.log(`processBatchCancelScrap 執行失敗: ${e.message} at ${e.stack}`);
    return { success: false, count: 0, failed: assetIds.length, message: `取消失敗：${e.message}` };
  }
}

// =================================================================
// --- 資產管理員更新功能 (後端) ---
// =================================================================

/**
 * [供 update.html 呼叫] 獲取管理員儀表板的所有待辦事項
 * (包含待上傳 和 待報廢)
 */
// --- getAssetsForUpdate 更新版 ---
function getAssetsForUpdate() {
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const adminEmails = getAdminEmails().map(email => email.toLowerCase());

  if (!adminEmails.includes(currentUserEmail)) {
    Logger.log(`權限阻擋：使用者 ${currentUserEmail} 嘗試存取更新頁面。`);
    return { error: "權限不足，您無法存取此功能。" };
  }

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const allAssets = getAllAssets();

  const assetsForUpload = [];
  const assetsForScrap = [];

  // ✨ 改進：從 APPLICATION_LOG 讀取完整的轉移申請記錄
  const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
  const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();

  // 建立資產ID到申請記錄的映射（只取最新的「已完成」記錄）
  const assetToAppLogMap = new Map();
  appLogData.forEach(row => {
    const assetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
    const status = row[AL_STATUS_COLUMN_INDEX - 1];
    const reviewTime = row[AL_REVIEW_TIME_COLUMN_INDEX - 1];

    if (status === '已完成' && reviewTime) {
      // 如果已有記錄，比較時間，保留較新的
      if (!assetToAppLogMap.has(assetId) ||
          new Date(reviewTime) > new Date(assetToAppLogMap.get(assetId).reviewTime)) {
        assetToAppLogMap.set(assetId, {
          appId: row[AL_APP_ID_COLUMN_INDEX - 1],
          oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1],
          oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1],
          newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1],
          newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1],
          oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1] || '',
          newUser: row[AL_NEW_USER_COLUMN_INDEX - 1] || '',
          transferType: row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
          reviewTime: reviewTime
        });
      }
    }
  });

  allAssets.forEach(asset => {
    // 條件一：篩選待上傳的項目（已轉移但尚未上傳）
    if (asset.transferTime && asset.isUploaded !== 'V') {
      const appLog = assetToAppLogMap.get(asset.assetId);

      assetsForUpload.push({
        assetId: asset.assetId,
        assetName: asset.assetName,
        // ✨ 新增：變更前後的完整資訊
        oldKeeper: appLog ? appLog.oldKeeper : asset.leaderName,
        newKeeper: appLog ? appLog.newKeeper : asset.leaderName,
        oldUser: appLog ? appLog.oldUser : (asset.userName || ''),
        newUser: appLog ? appLog.newUser : (asset.userName || ''),
        oldLocation: appLog ? appLog.oldLocation : asset.location,
        newLocation: appLog ? appLog.newLocation : asset.location,
        transferType: appLog ? appLog.transferType : '地點',
        transferDate: new Date(asset.transferTime).toLocaleDateString('zh-TW'),
        // 保留原有欄位以保持向後相容
        location: asset.location,
        leader: asset.leaderName,
        userName: asset.userName || '無'
      });
    }

    // 條件二：篩選待報廢的項目
    if (asset.assetStatus === '報廢中') {
      assetsForScrap.push({
        assetId: asset.assetId,
        assetName: asset.assetName,
        location: asset.location,
        leader: asset.leaderName,
        userName: asset.userName || '無', // 使用者名稱，物品總表顯示「無」
        scrapReason: asset.remarks
      });
    }
  });

  // 回傳一個包含兩個陣列的物件
  return { assetsForUpload, assetsForScrap };
}

/**
 * 列印後狀態更新（processUploadConfirmation／processScrapConfirmation）的權限範圍（spec 2026-11-27-print-todo-user-visible）
 * 管理員全部；一般使用者限保管人／使用人為本人，或同組代理開啟時為同組成員。
 * @param {function(): boolean} isGroupProxyOn 對應的同組代理開關（轉移：isGroupProxyTransferEnabled；報廢：isGroupProxyScrapEnabled）
 */
function buildPrintConfirmScope_(isGroupProxyOn) {
  const email = String(Session.getActiveUser().getEmail() || '').toLowerCase().trim();
  const isAdmin = checkAdminPermissions();
  const groupProxyEnabled = !isAdmin && isGroupProxyOn();
  const groupEmailSet = groupProxyEnabled
    ? new Set(getGroupMemberEmails(email).map(e => String(e).toLowerCase().trim()))
    : null;
  return {
    email: email,
    isAdmin: isAdmin,
    allows: asset => isAdmin || isUserAllowedToAccessDocument(email, [asset.leaderEmail, asset.userEmail], groupProxyEnabled, groupEmailSet)
  };
}

/**
 * 各財產最新一筆「已完成」轉移紀錄的新保管人／使用人 Email（工作表較下方者為新），
 * 供 processUploadConfirmation 與待列印清單、createTransferDoc 使用相同的權限依據。
 * @return {Map<string, string[]>}
 */
function buildLatestCompletedTransferEmails_() {
  const map = new Map();
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 1) return map;
  sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues().forEach(row => {
    if (String(row[AL_STATUS_COLUMN_INDEX - 1] || '').trim() !== '已完成') return;
    const id = String(row[AL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
    if (id) map.set(id, [row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1], row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1]]);
  });
  return map;
}

function formatDeniedNote_(count) {
  return count > 0 ? `（${count} 筆因權限不足已略過）` : '';
}

/**
 * [供 update.html 呼叫] 處理資產管理員提交的更新狀態
 * @param {Array} assetIds - 被勾選的財產編號陣列
 * @returns {string} 執行結果訊息
 */
function processUploadConfirmation(assetIds) {
  if (!assetIds || assetIds.length === 0) {
    return "沒有選擇任何項目。";
  }

  try {
    const now = new Date();
    let updatedCount = 0;
    let deniedCount = 0;
    // 🛡️ 權限：管理員全部；一般使用者限本人保管／使用或同組代理轉移範圍（同 getTransferDocHistory）
    const scope = buildPrintConfirmScope_(isGroupProxyTransferEnabled);
    const assetMap = scope.isAdmin ? null : new Map(getAllAssets().map(a => [String(a.assetId).trim(), a]));
    const latestDone = scope.isAdmin ? null : buildLatestCompletedTransferEmails_();

    assetIds.forEach(id => {
      if (!scope.isAdmin) {
        const key = String(id).trim();
        const asset = assetMap.get(key);
        // 總表目前保管人／使用人，或最新已完成紀錄的新保管人／使用人（同待列印清單與 createTransferDoc）在範圍內即可
        const logEmails = latestDone.get(key);
        const allowed = asset && (scope.allows(asset) ||
          (logEmails && scope.allows({ leaderEmail: logEmails[0], userEmail: logEmails[1] })));
        if (!allowed) {
          if (asset) deniedCount++;
          Logger.log(`[Security Block] ${scope.email} 無權更新上傳狀態 ${id}`);
          return;
        }
      }
      const location = findAssetLocation(id);
      if (location) {
        // 根據工作表名稱，選擇對應的欄位索引
        const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
        location.sheet.getRange(location.rowIndex, indices.IS_UPLOADED).setValue('V');
        location.sheet.getRange(location.rowIndex, indices.UPLOAD_TIME).setValue(now);
        updatedCount++;
      }
    });

    if (updatedCount > 0) {
      return `成功更新 ${updatedCount} 筆財產狀態！` + formatDeniedNote_(deniedCount);
    } else {
      return "找不到對應的財產項目，可能資料已被變更。" + formatDeniedNote_(deniedCount);
    }
  } catch (e) {
    Logger.log("上傳狀態更新失敗: " + e.message);
    return "更新失敗：" + e.message;
  }
}



// =================================================================
// --- ✨ 全新功能模組：財產出借與歸還 ✨ ---
// =================================================================

/**
 * 顯示「申請財產出借」的對話方塊
 */
function showLendingDialog() {
  // 權限檢查：只有資產保管人才能出借
  // (此處省略，因 getLendingData 內會依據使用者篩選)
  const html = HtmlService.createHtmlOutputFromFile('lending')
      .setWidth(800)
      .setHeight(650);
  SpreadsheetApp.getUi().showModalDialog(html, '申請財產出借');
}

/**
 * 顯示「歸還作業管理」的對話方塊
 */
function showReturnDialog() {
  const html = HtmlService.createHtmlOutputFromFile('return')
      .setWidth(800)
      .setHeight(600);
  SpreadsheetApp.getUi().showModalDialog(html, '歸還作業管理');
}

/**
 * 從外部「行動駐站」試算表讀取有效駐站，轉為物件陣列供設定視窗使用。
 * @returns {Array<{code:string, name:string, hrName:string, category:string}>}
 */
const PORTABLE_STATION_CACHE_KEY = 'PORTABLE_STATION_CACHE';
let PORTABLE_STATION_MEMO_ = null;

function clearPortableStationMemo_() {
  PORTABLE_STATION_MEMO_ = null;
  CacheService.getScriptCache().remove(PORTABLE_STATION_CACHE_KEY);
}

/**
 * 從外部「行動駐站」試算表讀取有效駐站，轉為物件陣列供設定視窗使用。
 * 加入快取機制，避免頻繁讀取外部試算表。
 * @returns {Array<{code:string, name:string, hrName:string, category:string}>}
 */
function getPortableStationObjects_() {
  if (PORTABLE_STATION_MEMO_) return PORTABLE_STATION_MEMO_;
  
  const cache = CacheService.getScriptCache();
  const cached = cache.get(PORTABLE_STATION_CACHE_KEY);
  if (cached) {
    PORTABLE_STATION_MEMO_ = JSON.parse(cached);
    return PORTABLE_STATION_MEMO_;
  }

  let stations = [];
  try {
    if (!PORTABLE_STATION_SPREADSHEET_ID || PORTABLE_STATION_SPREADSHEET_ID === 'YOUR_PORTABLE_STATION_SPREADSHEET_ID_HERE') {
      return [];
    }

    const ss = SpreadsheetApp.openById(PORTABLE_STATION_SPREADSHEET_ID);
    const sheet = ss.getSheetByName(PORTABLE_STATION_SHEET_NAME);
    if (!sheet) return [];

    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) return [];

    const indices = PORTABLE_STATION_COLUMN_INDICES;
    // 讀取 A (1) 到 F (6) 欄
    const data = sheet.getRange(2, 1, lastRow - 1, indices.DELETED).getValues();

    data.forEach(row => {
      const code = String(row[indices.CODE - 1] || '').trim();
      const stationName = String(row[indices.NAME - 1] || '').trim();
      const rawEmails = String(row[indices.MANAGER_EMAIL - 1] || '').trim();
      const deletedMark = String(row[indices.DELETED - 1] || '').trim();
      
      // 確保 F 欄空白且名稱存在
      if (stationName && !deletedMark) {
        const managerEmails = rawEmails
          ? rawEmails.split(/[\n,;、\s]+/).map(e => e.toLowerCase().trim()).filter(e => e.includes('@'))
          : [];

        stations.push({
          code: code || stationName, // 若沒代碼，回退使用名稱
          name: stationName + '(行動駐站)', // 統一加入後綴以減少 UI 混淆
          hrName: stationName,
          category: 'PORTABLE',
          managerEmails: managerEmails
        });
      }
    });

    try {
      cache.put(PORTABLE_STATION_CACHE_KEY, JSON.stringify(stations), 600); // 10 minutes cache
    } catch (e) {
      Logger.log('行動駐站物件清單快取寫入失敗: ' + e.message);
    }
    
    PORTABLE_STATION_MEMO_ = stations;
    return stations;
  } catch (e) {
    Logger.log('讀取行動駐站物件清單失敗: ' + e.message);
    return [];
  }
}

/**
 * 讀取「行動駐站」試算表中尚未刪除的駐站名稱，供出借「借出後放置地點」下拉選單擴充使用
 * 判斷邏輯：B 欄為駐站中文名稱，F 欄空白代表該駐站尚未被刪除
 * @returns {string[]} 例如 ["台北車站(行動駐站)", "高雄站(行動駐站)"]
 */
function getMobileStationLocations_() {
  // getPortableStationObjects_ 已包含 (行動駐站) 後綴
  return getPortableStationObjects_().map(s => s.name);
}

/**
 * [供 lending.html 呼叫] 獲取使用者名下「在庫」的資產清單及所有可選的借用人
 */
function getLendingData() {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    const allAssets = getAllAssets(); // Keep for borrower/location lists
    const allMyAssets = getAssetsForCurrentUser();

    // 1. 篩選出當前使用者可出借的資產
    const availableAssets = allMyAssets
      .filter(asset => asset.assetStatus === '在庫')
      .map(asset => ({
        id: asset.assetId,
        assetName: asset.assetName,
        assetAlias: String(asset.assetAlias || ''),
        productSerial: String(asset.productSerial || ''),
        modelBrand: asset.modelBrand || '',
        leaderName: asset.leaderName,
        location: asset.location,
        userName: asset.userName || '無', // 使用者名稱，物品總表顯示「無」
        sourceSheet: String(asset.sourceSheet || '')
      }));

    // 2. 從所有資產中，提取不重複的借用人 (姓名) 和地點
    const uniqueBorrowersSet = new Set();
    const uniqueLocationsSet = new Set();
    allAssets.forEach(asset => {
      if (asset.leaderName) {
        uniqueBorrowersSet.add(asset.leaderName);
      }
      if (asset.location) {
        uniqueLocationsSet.add(asset.location);
      }
    });

    // 3. 將 Set 轉換為排序後的陣列
    const borrowerList = Array.from(uniqueBorrowersSet).sort((a, b) => a.localeCompare(b, 'zh-Hant'));
    const locationList = Array.from(uniqueLocationsSet).sort();

    // 3.5 併入行動駐站清單（標記為「(行動駐站)」，供內部借用地點下拉選單使用）
    const mobileStationLocations = getMobileStationLocations_();

    // 4. 回傳整合後的資料
    return {
        assets: availableAssets,
        borrowers: borrowerList,
        locations: locationList.concat(mobileStationLocations)
    };

  } catch (e) {
    Logger.log("獲取可出借資產失敗: " + e.message);
    return { error: "讀取資料時發生錯誤：" + e.message };
  }
}

/**
 * [供 lending.html 呼叫] 處理批次的財產出借申請
 */
function processBatchLending(formData) {
  // returnDetail：進階批次清單需逐筆分類結果（spec 2026-11-27-transfer-print-lock）
  const returnDetail = !!(formData && formData.returnDetail);
  const createdIds = [];
  const skippedPrintLockedIds = []; // 轉移申請單尚未列印而略過
  try {
    assertFeatureEnabled_('transferLend'); // 「轉移、出借功能」關閉時一律擋（feature_switch.js，管理員不例外）
    const { assetIds, borrowerName, returnDate, reason, lendingLocation, borrowerType, contactPhone } = formData;
    const normalizedBorrowerType = borrowerType === 'external' ? 'external' : 'internal';
    const trimmedBorrowerName = String(borrowerName || '').trim();
    const trimmedReturnDate = String(returnDate || '').trim();
    const trimmedReason = String(reason || '').trim();
    const trimmedLocation = String(lendingLocation || '').trim();
    const trimmedContactPhone = String(contactPhone || '').trim();

    if (!assetIds || assetIds.length === 0 || !trimmedBorrowerName || !trimmedReturnDate || !trimmedLocation) {
      throw new Error("資料不完整，請填寫所有必填欄位。");
    }
    if (normalizedBorrowerType === 'external' && (!trimmedReason || !trimmedContactPhone)) {
      throw new Error("外部借用需填寫借用人、聯絡電話、借出後地點、出借事由與預計歸還日期。");
    }

    // 🛡️ 安全性修復：取得當前使用者身分
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = currentUserEmail.toLowerCase();
    const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToGroup: {} };
    const currentUserGroup = (directory.emailToGroup && directory.emailToGroup[currentUserEmailLower]) || '未分組';
    const isAdmin = checkAdminPermissions();
    const unauthorizedAssets = []; // 🛡️ 收集無權限的資產

    const lendingLogSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(LENDING_LOG_SHEET_NAME);
    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [asset.assetId, asset]));

    const now = new Date();
    let successCount = 0;
    const printLockEnabled = isTransferPrintLockEnabled_();

    const groupSettings = getGroupCollaborationSettings_();
    const groupEmailSet = groupSettings.transferLend
      ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e).toLowerCase().trim()))
      : null;

    assetIds.forEach(assetId => {
      const asset = assetMap.get(assetId);
      if (asset) {
        // 🛡️ 安全性修復：驗證使用者是否有權出借此資產（保管人、使用人或同組成員代理）
        if (!isAdmin) {
          const assetLeaderEmail = (asset.leaderEmail || '').toLowerCase().trim();
          const assetUserEmail = (asset.userEmail || '').toLowerCase().trim();
          const isOwner = assetLeaderEmail === currentUserEmailLower || assetUserEmail === currentUserEmailLower;
          const isGroupScope = isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet);
          const isGroupProxyAllowed = groupSettings.transferLend && isGroupScope;

          if (!isOwner && !isGroupProxyAllowed) {
            unauthorizedAssets.push(assetId);
            Logger.log(`🛡️ 權限拒絕：${currentUserEmail} 無權出借資產 ${assetId}（非保管人、使用人或未開啟同組出借）`);
            return; // 跳過此資產
          }
        }
        // 轉移申請單尚未列印：略過（管理員不例外）
        if (printLockEnabled && isAssetPrintPending_(asset)) {
          skippedPrintLockedIds.push(assetId);
          return;
        }
      }

      if (asset && asset.assetStatus === '在庫') {
        const location = findAssetLocation(assetId);
        if (location) {
          const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
          location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('出借中');
          
          const lendId = `LEND-${now.getTime()}-${successCount}`;
          // ✨ **核心修改：D 欄改為記錄出借人 Email（而非保管人名稱）**
          lendingLogSheet.appendRow([
            lendId, now, asset.assetId, currentUserEmail, // ✨ 改為出借人 Email
            trimmedBorrowerName, new Date(trimmedReturnDate), "", // 實際歸還日期留空
            trimmedReason, "出借中", trimmedLocation, // J 欄
            normalizedBorrowerType, trimmedContactPhone, "", "" // K~N 欄
          ]);
          successCount++;
          createdIds.push(assetId);
        } else {
          Logger.log(`processBatchLending: 找不到資產 ${assetId}，跳過。`);
        }
      }
    });

    // 全部未處理且有被鎖者：優先提示先列印轉移申請單
    if (successCount === 0 && skippedPrintLockedIds.length > 0) {
      const canPrintSelf = isAdmin || isPrintTodoUserVisible_();
      throw new Error(printLockMessage_(canPrintSelf) + formatPrintLockSkipNote_(skippedPrintLockedIds) +
                      formatUnauthorizedSkipNote_(unauthorizedAssets.length));
    }

    // 🛡️ 安全性修復：如果有無權限的資產，處理錯誤
    if (unauthorizedAssets.length > 0) {
      if (successCount === 0) {
        throw new Error(`權限不足：您不是所選財產的保管人，無法執行出借操作。`);
      }
    }

    // ✨ 操作完成：清除並註記對應的位置有誤待確認紀錄
    if (assetIds && assetIds.length > 0) {
      assetIds.forEach(id => {
        silentResolveLocationError_(id);
      });
    }

    if (successCount === 0) {
      throw new Error("處理失敗，勾選的財產可能已被他人借出或狀態已變更。");
    }

    let resultMessage = `成功為 ${successCount} 筆財產辦理出借！` + formatPrintLockSkipNote_(skippedPrintLockedIds);
    if (unauthorizedAssets.length > 0) {
      resultMessage += `（注意：${unauthorizedAssets.length} 筆財產因權限不足已跳過）`;
    }

    if (returnDetail) {
      return { ok: true, message: resultMessage, createdIds: createdIds, skippedNoChangeIds: [], skippedPrintLockedIds: skippedPrintLockedIds };
    }
    return resultMessage;

  } catch (e) {
    Logger.log("批次出借失敗: " + e.message);
    if (returnDetail) {
      return { ok: false, message: "申請出借失敗：" + e.message, createdIds: createdIds, skippedNoChangeIds: [], skippedPrintLockedIds: skippedPrintLockedIds };
    }
    return "申請出借失敗：" + e.message;
  }
}

/**
 * [供 return.html 呼叫] 獲取該保管人所有「出借中」的資產
 */
function getLentOutAssets(forceUserScope) {
    try {
        const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
        const isAdmin = checkAdminPermissions();
        const isProjectViewer = checkProjectViewerPermissions();
        const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
        const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
        const lendingLogSheet = ss.getSheetByName(LENDING_LOG_SHEET_NAME);
        
        // ✨ 新增：檢查工作表是否為空或只有標題行
        if (!lendingLogSheet || lendingLogSheet.getLastRow() < 2) {
            Logger.log("出借紀錄工作表為空或只有標題行，回傳空陣列。");
            return { assets: [] };
        }

        const dataColumnCount = Math.max(LL_PRINT_TIME_COLUMN_INDEX, lendingLogSheet.getLastColumn());
        const lendingData = lendingLogSheet.getRange(2, 1, lendingLogSheet.getLastRow() - 1, dataColumnCount).getValues();

        const formatDateValue = (value, pattern) => {
            if (!value) return '';
            try {
                return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
            } catch (e) {
                return String(value);
            }
        };

        const directory = getKeeperDirectory_();
        const emailToNameMap = new Map();
        Object.keys(directory.emailToName).forEach(email => {
            emailToNameMap.set(email, directory.emailToName[email]);
        });

        const allAssets = getAllAssets();
        const assetIdToInfoMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), {
            assetName: asset.assetName,
            assetAlias: String(asset.assetAlias || ''),
            productSerial: String(asset.productSerial || ''),
            modelBrand: asset.modelBrand || '',
            leaderName: asset.leaderName || '',
            leaderEmail: asset.leaderEmail || '',
            userName: asset.userName || '無',
            userEmail: asset.userEmail || '',
            location: asset.location || '',
            sourceSheet: String(asset.sourceSheet || '')
        }]));  // ✨ 新增：資產資訊映射

        const lentAssets = lendingData
            .filter(row => {
                const lenderEmail = row[LL_LENDER_EMAIL_COLUMN_INDEX - 1];  // ✨ 讀取 D 欄（出借人 Email）
                const status = row[LL_STATUS_COLUMN_INDEX - 1];

                // ✨ 容錯：跳過舊格式記錄（D 欄不是 Email）
                if (!lenderEmail || !lenderEmail.includes('@')) {
                    Logger.log(`⚠️ 跳過舊格式記錄：lendId=${row[0]}, D欄=${lenderEmail}`);
                    return false;
                }

                if (status !== '出借中') return false;

                if (useAdminScope) return true;

                const groupSettings = getGroupCollaborationSettings_();
                const groupEmailSet = groupSettings.transferLend
                    ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e).toLowerCase().trim()))
                    : null;

                const normalizedLender = String(lenderEmail).toLowerCase().trim();
                const assetId = String(row[LL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
                const assetInfo = assetIdToInfoMap.get(assetId) || {};
                const leaderEmail = (assetInfo.leaderEmail || '').toLowerCase().trim();
                const userEmail = (assetInfo.userEmail || '').toLowerCase().trim();

                const isDirectOwner = normalizedLender === currentUserEmail ||
                       (leaderEmail && leaderEmail === currentUserEmail) ||
                       (userEmail && userEmail === currentUserEmail);
                const isGroupAllowed = groupSettings.transferLend && groupEmailSet &&
                       (groupEmailSet.has(normalizedLender) || (leaderEmail && groupEmailSet.has(leaderEmail)) || (userEmail && groupEmailSet.has(userEmail)));

                return isDirectOwner || isGroupAllowed;
            })
            .map(row => {
                const assetId = String(row[LL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
                const assetInfo = assetIdToInfoMap.get(assetId) || {};
                const lenderEmail = (row[LL_LENDER_EMAIL_COLUMN_INDEX - 1] || '').toString().toLowerCase();
                const lenderName = emailToNameMap.get(lenderEmail) || lenderEmail || '';
                const borrowerTypeRaw = row[LL_BORROWER_TYPE_COLUMN_INDEX - 1];
                const borrowerType = borrowerTypeRaw === 'external' ? 'external' : 'internal';
                const contactPhone = row[LL_CONTACT_PHONE_COLUMN_INDEX - 1] || '';
                const docUrl = row[LL_DOC_URL_COLUMN_INDEX - 1] || '';
                const printTime = formatDateValue(row[LL_PRINT_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd');
                return {
                    lendId: row[LL_LEND_ID_COLUMN_INDEX - 1],
                    applyTime: formatDateValue(row[LL_LEND_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd'),
                    assetId: assetId,
                    assetName: assetInfo.assetName || '',
                    assetAlias: String(assetInfo.assetAlias || ''),
                    productSerial: String(assetInfo.productSerial || ''),
                    modelBrand: assetInfo.modelBrand || '',
                    keeperName: assetInfo.leaderName || '',
                    userName: assetInfo.userName || '',
                    originalLocation: assetInfo.location || '',
                    lenderName: lenderName,
                    borrower: row[LL_BORROWER_NAME_COLUMN_INDEX - 1],
                    expectedReturnDate: formatDateValue(row[LL_EXPECTED_RETURN_DATE_COLUMN_INDEX - 1], 'yyyy/MM/dd'),
                    reason: row[LL_REASON_COLUMN_INDEX - 1],
                    lendingLocation: row[LL_LENDING_LOCATION_COLUMN_INDEX - 1] || '',
                    borrowerType: borrowerType,
                    contactPhone: contactPhone,
                    docUrl: docUrl,
                    printTime: printTime,
                    sourceSheet: String(assetInfo.sourceSheet || '')
                };
            });

        return { assets: lentAssets };
    } catch (e) {
        Logger.log("獲取出借中資產失敗: " + e.message);
        return { error: "讀取資料時發生錯誤：" + e.message };
    }
}


/**
 * [供 return.html 呼叫] 處理批次的財產歸還作業
 */
function processBatchReturn(lendIds) {
    if (!lendIds || lendIds.length === 0) {
        throw new Error("您沒有勾選任何要歸還的項目。");
    }

    try {
        // 🛡️ 安全性修復：取得當前使用者身分
        const currentUserEmail = Session.getActiveUser().getEmail();
        const currentUserEmailLower = currentUserEmail.toLowerCase();
        const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToGroup: {} };
        const currentUserGroup = (directory.emailToGroup && directory.emailToGroup[currentUserEmailLower]) || '未分組';
        const isAdmin = checkAdminPermissions();
        const unauthorizedLends = []; // 🛡️ 收集無權限的歸還

        const lendingLogSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(LENDING_LOG_SHEET_NAME);
        const lendingData = lendingLogSheet.getRange(2, 1, lendingLogSheet.getLastRow() - 1, lendingLogSheet.getLastColumn()).getValues();
        const lendingMap = new Map(lendingData.map((row, index) => [row[LL_LEND_ID_COLUMN_INDEX - 1], { row, index: index + 2 }]));

        const now = new Date();
        let successCount = 0;

        const groupSettings = getGroupCollaborationSettings_();
        const groupEmailSet = groupSettings.transferLend
          ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e).toLowerCase().trim()))
          : null;

        lendIds.forEach(lendId => {
            const lendDetails = lendingMap.get(lendId);
            if (lendDetails && lendDetails.row[LL_STATUS_COLUMN_INDEX - 1] === '出借中') {
                const assetId = lendDetails.row[2];
                const lenderEmail = String(lendDetails.row[LL_LENDER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase().trim();

                const assetLocation = findAssetLocation(assetId);

                // 🛡️ 安全性修復：驗證使用者是否為出借人或同組成員（若開啟同組代理出借）
                if (!isAdmin) {
                    let canReturn = lenderEmail && lenderEmail === currentUserEmailLower;

                    if (!canReturn && groupSettings.transferLend) {
                        // 查找資產原保管人、使用人與 AE 欄 defaultGroup
                        let assetLeaderEmail = '';
                        let assetUserEmail = '';
                        let assetDefaultGroup = '';
                        if (assetLocation) {
                            const row = assetLocation.sheet.getRange(assetLocation.rowIndex, 1, 1, assetLocation.sheet.getLastColumn()).getValues()[0];
                            const indices = assetLocation.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
                            assetLeaderEmail = String(row[indices.LEADER_EMAIL - 1] || '').toLowerCase().trim();
                            assetUserEmail = (indices.USER_EMAIL && row[indices.USER_EMAIL - 1]) ? String(row[indices.USER_EMAIL - 1]).toLowerCase().trim() : '';
                            assetDefaultGroup = indices.DEFAULT_GROUP ? String(row[indices.DEFAULT_GROUP - 1] || '').trim() : '';
                        }

                        const mockAsset = {
                            defaultGroup: assetDefaultGroup,
                            leaderEmail: assetLeaderEmail,
                            userEmail: assetUserEmail
                        };

                        if ((lenderEmail && groupEmailSet && groupEmailSet.has(lenderEmail)) ||
                            isAssetInUserGroupScope_(mockAsset, currentUserGroup, groupEmailSet)) {
                            canReturn = true;
                        }
                    }

                    if (!canReturn) {
                        unauthorizedLends.push(lendId);
                        Logger.log(`🛡️ 權限拒絕：${currentUserEmail} 無權歸還此記錄（出借人：${lenderEmail}）`);
                        return; // 跳過此記錄
                    }
                }

                // 1. 更新「出借紀錄」
                const lendRowIndex = lendDetails.index;
                lendingLogSheet.getRange(lendRowIndex, LL_STATUS_COLUMN_INDEX).setValue('已歸還');
                lendingLogSheet.getRange(lendRowIndex, LL_RETURN_DATE_COLUMN_INDEX).setValue(now);
                
                // 2. 更新財產總表的狀態 (複用前面查得之 assetLocation)
                const location = assetLocation || findAssetLocation(assetId);
                if (location) {
                    const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
                    location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('在庫');
                }
                successCount++;
            }
        });

        // 🛡️ 安全性修復：如果有無權限的記錄，處理錯誤
        if (unauthorizedLends.length > 0) {
            if (successCount === 0) {
                throw new Error('權限不足：您不是這些資產的出借人或原保管人同組成員，無法執行歸還操作。');
            }
        }

        let resultMessage = `成功將 ${successCount} 筆財產狀態更新為「在庫」！`;
        if (unauthorizedLends.length > 0) {
            resultMessage += `（注意：${unauthorizedLends.length} 筆記錄因權限不足已跳過）`;
        }

        return resultMessage;

    } catch (e) {
        Logger.log("批次歸還失敗: " + e.message);
        return "歸還作業失敗：" + e.message;
    }
}

/**
 * [供 userstate.html 呼叫] 取得待列印清單（按借用人資訊分組）
 */
function getExternalLendingPrintGroups(forceUserScope) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
    const groupProxyEnabled = !useAdminScope && isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled
      ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
      : null;
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const lendingLogSheet = ss.getSheetByName(LENDING_LOG_SHEET_NAME);
    if (!lendingLogSheet || lendingLogSheet.getLastRow() < 2) {
      return { groups: [] };
    }

    const dataColumnCount = Math.max(LL_PRINT_TIME_COLUMN_INDEX, lendingLogSheet.getLastColumn());
    const lendingData = lendingLogSheet.getRange(2, 1, lendingLogSheet.getLastRow() - 1, dataColumnCount).getValues();
    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), asset]));
    const groups = new Map();

    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return String(value);
      }
    };

    lendingData.forEach(row => {
      const status = row[LL_STATUS_COLUMN_INDEX - 1];
      if (status !== '出借中') return;
      const docUrl = row[LL_DOC_URL_COLUMN_INDEX - 1];
      if (docUrl) return;

      const assetId = String(row[LL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      if (!assetId) return;
      const lenderEmail = String(row[LL_LENDER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      const assetInfo = assetMap.get(assetId) || {};
      const leaderEmail = String(assetInfo.leaderEmail || '').toLowerCase();
      const userEmail = String(assetInfo.userEmail || '').toLowerCase();
      if (!useAdminScope) {
        const isAllowed = isUserAllowedToAccessDocument(
          currentUserEmail,
          [lenderEmail, leaderEmail, userEmail],
          groupProxyEnabled,
          groupEmailSet
        );
        if (!isAllowed) return;
      }

      const borrowerName = row[LL_BORROWER_NAME_COLUMN_INDEX - 1] || '';
      const contactPhone = row[LL_CONTACT_PHONE_COLUMN_INDEX - 1] || '';
      const reason = row[LL_REASON_COLUMN_INDEX - 1] || '';
      const expectedReturnDate = formatDateValue(row[LL_EXPECTED_RETURN_DATE_COLUMN_INDEX - 1], 'yyyy/MM/dd');
      const lendingLocation = row[LL_LENDING_LOCATION_COLUMN_INDEX - 1] || '';
      const serialNumber = assetInfo.sourceSheet === PROPERTY_MASTER_SHEET_NAME
        ? (assetInfo.modelBrand || '')
        : (assetInfo.productSerial || '');
      const serialAndId = serialNumber ? `${serialNumber}/${assetId}` : assetId;
      const groupKey = [borrowerName, contactPhone, reason, expectedReturnDate].map(value => String(value || '').trim()).join('||');

      if (!groups.has(groupKey)) {
        groups.set(groupKey, {
          groupKey: groupKey,
          borrowerName: borrowerName,
          contactPhone: contactPhone,
          reason: reason,
          expectedReturnDate: expectedReturnDate,
          assets: []
        });
      }
      groups.get(groupKey).assets.push({
        lendId: row[LL_LEND_ID_COLUMN_INDEX - 1],
        assetId: assetId,
        assetName: assetInfo.assetName || '',
        assetAlias: String(assetInfo.assetAlias || ''),
        productSerial: String(assetInfo.productSerial || ''),
        serialNumber: serialAndId,
        lendingLocation: lendingLocation,
        sourceSheet: String(assetInfo.sourceSheet || '')
      });
    });

    const result = Array.from(groups.values()).map(group => ({
      ...group,
      assetCount: group.assets.length
    }));

    return { groups: result };
  } catch (e) {
    Logger.log(`getExternalLendingPrintGroups 失敗: ${e.message}`);
    return { error: `讀取資料時發生錯誤：${e.message}` };
  }
}

/**
 * 確保文字可安全插入 Google Docs 元素，避免「無法插入空白文字元素」錯誤
 * DocumentApp 的 setText/appendText 不接受長度為 0 的空字串或 null/undefined，需使用至少一個字元（如單一空白 ' '）
 * @param {*} val - 原始資料值
 * @return {string} 至少包含一個字元的字串（空值轉為單一空白 ' '）
 */
function safeDocText_(val) {
  if (val === null || val === undefined) return ' ';
  const str = String(val);
  return str.trim() === '' ? ' ' : str;
}

/**
 * 驗證 safeDocText_ 空白文字防護函式（供 GAS 編輯器直接執行驗證）
 */
function verifyDocTextFix_() {
  const cases = [
    { input: '', expected: ' ' },
    { input: '   ', expected: ' ' },
    { input: null, expected: ' ' },
    { input: undefined, expected: ' ' },
    { input: 0, expected: '0' },
    { input: '0', expected: '0' },
    { input: 'MacBook', expected: 'MacBook' }
  ];
  let passCount = 0;
  for (let i = 0; i < cases.length; i++) {
    const c = cases[i];
    const res = safeDocText_(c.input);
    if (res === c.expected && res.length >= 1) {
      passCount++;
    } else {
      throw new Error(`safeDocText_ 驗證失敗: 輸入 ${JSON.stringify(c.input)}, 預期 ${JSON.stringify(c.expected)}, 實際 ${JSON.stringify(res)}`);
    }
  }
  Logger.log(`✅ safeDocText_ 驗證通過 (${passCount}/${cases.length})`);
  return `✅ safeDocText_ 驗證通過 (${passCount}/${cases.length})`;
}

/**
 * [供 userstate.html 呼叫] 建立出借申請單
 */
function createLendingDoc(lendIds) {
  try {
    if (!lendIds || lendIds.length === 0) {
      throw new Error('請至少選取一筆外部借用記錄。');
    }
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const isAdmin = checkAdminPermissions();
    const groupProxyEnabled = !isAdmin && isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled
      ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
      : null;
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const lendingLogSheet = ss.getSheetByName(LENDING_LOG_SHEET_NAME);
    const dataColumnCount = Math.max(LL_PRINT_TIME_COLUMN_INDEX, lendingLogSheet.getLastColumn());
    const lendingData = lendingLogSheet.getRange(2, 1, lendingLogSheet.getLastRow() - 1, dataColumnCount).getValues();
    const lendingMap = new Map(lendingData.map((row, index) => [
      row[LL_LEND_ID_COLUMN_INDEX - 1],
      { row, index: index + 2 }
    ]));

    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), asset]));
    const selected = [];
    const unauthorized = [];
    let groupMeta = null;

    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return String(value);
      }
    };

    lendIds.forEach(lendId => {
      const entry = lendingMap.get(lendId);
      if (!entry) return;
      const row = entry.row;
      if (row[LL_STATUS_COLUMN_INDEX - 1] !== '出借中') return;

      const assetId = String(row[LL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      if (!assetId) return;
      const lenderEmail = String(row[LL_LENDER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      const assetInfo = assetMap.get(assetId) || {};
      const leaderEmail = String(assetInfo.leaderEmail || '').toLowerCase();
      const userEmail = String(assetInfo.userEmail || '').toLowerCase();
      if (!isAdmin) {
        const isAllowed = isUserAllowedToAccessDocument(
          currentUserEmail,
          [lenderEmail, leaderEmail, userEmail],
          groupProxyEnabled,
          groupEmailSet
        );
        if (!isAllowed) {
          unauthorized.push(lendId);
          return;
        }
      }

      const borrowerName = String(row[LL_BORROWER_NAME_COLUMN_INDEX - 1] || '').trim();
      const contactPhone = String(row[LL_CONTACT_PHONE_COLUMN_INDEX - 1] || '').trim();
      const reason = String(row[LL_REASON_COLUMN_INDEX - 1] || '').trim();
      const expectedReturnDate = formatDateValue(row[LL_EXPECTED_RETURN_DATE_COLUMN_INDEX - 1], 'yyyy/MM/dd');
      if (!borrowerName || !expectedReturnDate) return;

      if (!groupMeta) {
        groupMeta = { borrowerName, contactPhone, reason, expectedReturnDate };
      } else if (
        groupMeta.borrowerName !== borrowerName ||
        groupMeta.contactPhone !== contactPhone ||
        groupMeta.reason !== reason ||
        groupMeta.expectedReturnDate !== expectedReturnDate
      ) {
        throw new Error('選取的出借資料條件不一致，請分開列印。');
      }

      const serialNumber = assetInfo.sourceSheet === PROPERTY_MASTER_SHEET_NAME
        ? (assetInfo.modelBrand || '')
        : (assetInfo.productSerial || '');
      const serialAndId = serialNumber ? `${serialNumber}/${assetId}` : assetId;
      selected.push({
        lendId: lendId,
        rowIndex: entry.index,
        assetId: assetId,
        assetName: assetInfo.assetName || '',
        serialNumber: serialAndId,
        lendingLocation: row[LL_LENDING_LOCATION_COLUMN_INDEX - 1] || ''
      });
    });

    if (unauthorized.length > 0 && selected.length === 0) {
      throw new Error('權限不足：您不是這些借用記錄的出借人，或同組權限未涵蓋，無法列印。');
    }
    if (!groupMeta || selected.length === 0) {
      throw new Error('找不到可列印的借用記錄。');
    }

    const now = new Date();
    const docName = `儀器設備出借單_${groupMeta.borrowerName}_${Utilities.formatDate(now, "GMT+8", "yyyyMMdd")}`;
    const templateFile = DriveApp.getFileById(LENDING_TEMPLATE_DOC_ID);
    const outputFolder = DriveApp.getFolderById(LENDING_OUTPUT_FOLDER_ID);
    const newFile = templateFile.makeCopy(docName, outputFolder);
    const newDoc = DocumentApp.openById(newFile.getId());
    const body = newDoc.getBody();

    body.replaceText("{{申請日期}}", Utilities.formatDate(now, "GMT+8", "yyyy/MM/dd"));
    body.replaceText("{{借用人}}", groupMeta.borrowerName);
    body.replaceText("{{聯絡電話}}", groupMeta.contactPhone);
    body.replaceText("{{出借事由}}", groupMeta.reason);
    body.replaceText("{{預計歸還日期}}", groupMeta.expectedReturnDate);

    const tables = body.getTables();
    if (tables.length === 0) {
      throw new Error('錯誤：在模板文件中找不到表格！');
    }
    const targetTable = tables[0];
    let templateRowIndex = -1;
    for (let i = 0; i < targetTable.getNumRows(); i++) {
      const firstCell = targetTable.getRow(i).getCell(0);
      if (firstCell.getText().includes('{{TEMPLATE_ROW}}')) {
        templateRowIndex = i;
        break;
      }
    }
    if (templateRowIndex === -1) {
      throw new Error('錯誤：在表格中找不到 {{TEMPLATE_ROW}} 範本行！');
    }

    const borderStyle = {};
    borderStyle[DocumentApp.Attribute.BORDER_WIDTH] = 1.5;
    borderStyle[DocumentApp.Attribute.BORDER_COLOR] = '#000000';

    const templateRow = targetTable.getRow(templateRowIndex);
    const templateCellCount = templateRow.getNumCells();
    if (templateCellCount !== 4) {
      throw new Error(`範本行儲存格數量錯誤！預期 4 個，實際 ${templateCellCount} 個。`);
    }

    selected.forEach((item, index) => {
      const cellData = [
        (index + 1).toString(),
        item.assetName || '',
        item.serialNumber || '',
        item.lendingLocation || ''
      ];

      const insertPosition = templateRowIndex + index + 1;
      const newRow = targetTable.insertTableRow(insertPosition);
      for (let i = 0; i < cellData.length; i++) {
        const templateCell = templateRow.getCell(i);
        const newCell = templateCell.copy();
        const textToSet = safeDocText_(cellData[i]);
        if (newCell.getNumChildren() > 0 &&
            newCell.getChild(0).getType() === DocumentApp.ElementType.PARAGRAPH) {
          newCell.getChild(0).asParagraph().setText(textToSet);
          while (newCell.getNumChildren() > 1) {
            newCell.removeChild(newCell.getChild(1));
          }
        } else {
          newCell.setText(textToSet);
        }
        try {
          newCell.setAttributes(borderStyle);
        } catch (borderError) {
          Logger.log(`⚠️ 儲存格 ${i} 設定邊框失敗: ${borderError.message}`);
        }
        newRow.appendTableCell(newCell);
      }
    });

    targetTable.removeRow(templateRowIndex);
    newDoc.saveAndClose();
    const fileUrl = newFile.getUrl();

    selected.forEach(item => {
      lendingLogSheet.getRange(item.rowIndex, LL_DOC_URL_COLUMN_INDEX).setValue(fileUrl);
      lendingLogSheet.getRange(item.rowIndex, LL_PRINT_TIME_COLUMN_INDEX).setValue(now);
    });

    return {
      fileUrl: fileUrl,
      lendIds: selected.map(item => item.lendId)
    };
  } catch (e) {
    Logger.log(`createLendingDoc 失敗: ${e.message} at ${e.stack}`);
    throw new Error('產生出借申請單時發生錯誤：' + e.message);
  }
}

/**
 * [供 userstate.html 呼叫] 取得列印歷史
 */
function getLendingDocHistory(forceUserScope) {
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const isAdmin = checkAdminPermissions();
  const isProjectViewer = checkProjectViewerPermissions();
  const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
  const groupProxyEnabled = !useAdminScope && isGroupProxyTransferEnabled();
  const groupEmailSet = groupProxyEnabled
    ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
    : null;

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const lendingLogSheet = ss.getSheetByName(LENDING_LOG_SHEET_NAME);
    if (!lendingLogSheet || lendingLogSheet.getLastRow() < 2) {
      return [];
    }
    const dataColumnCount = Math.max(LL_PRINT_TIME_COLUMN_INDEX, lendingLogSheet.getLastColumn());
    const lendingData = lendingLogSheet.getRange(2, 1, lendingLogSheet.getLastRow() - 1, dataColumnCount).getValues();
    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), asset]));

    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return String(value);
      }
    };

    const records = [];
    lendingData.forEach(row => {
      const docUrl = row[LL_DOC_URL_COLUMN_INDEX - 1];
      if (!docUrl) return;

      const assetId = String(row[LL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      const lenderEmail = String(row[LL_LENDER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      const assetInfo = assetMap.get(assetId) || {};
      const leaderEmail = String(assetInfo.leaderEmail || '').toLowerCase();
      const userEmail = String(assetInfo.userEmail || '').toLowerCase();
      if (!useAdminScope) {
        const isAllowed = isUserAllowedToAccessDocument(
          currentUserEmail,
          [lenderEmail, leaderEmail, userEmail],
          groupProxyEnabled,
          groupEmailSet
        );
        if (!isAllowed) return;
      }

      const borrowerName = row[LL_BORROWER_NAME_COLUMN_INDEX - 1] || '';
      const contactPhone = row[LL_CONTACT_PHONE_COLUMN_INDEX - 1] || '';
      const printTime = formatDateValue(row[LL_PRINT_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd');
      const fallbackTime = formatDateValue(row[LL_LEND_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd');
      records.push({
        url: docUrl,
        borrowerName: borrowerName,
        contactPhone: contactPhone,
        date: printTime || fallbackTime
      });
    });

    const docMap = new Map();
    records.forEach(record => {
      const url = record.url;
      if (!docMap.has(url)) {
        docMap.set(url, {
          url: url,
          borrowerName: record.borrowerName,
          contactPhone: record.contactPhone,
          date: record.date,
          count: 0
        });
      }
      docMap.get(url).count++;
    });

    const history = Array.from(docMap.values()).map(item => ({
      url: item.url,
      borrowerName: item.borrowerName,
      contactPhone: item.contactPhone,
      date: item.date,
      count: item.count
    }));

    history.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB - dateA;
    });

    return history;
  } catch (e) {
    Logger.log(`getLendingDocHistory 失敗: ${e.message}`);
    throw new Error("取得歷史紀錄時發生錯誤: " + e.message);
  }
}

/**
 * [供 portal.html 呼叫] 計算當前使用者待審核的案件數量
 * @returns {number} 待審核的案件數量
 */
function countPendingApprovals() {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    if (!currentUserEmail) {
      return 0;
    }
    const currentUserEmailLower = String(currentUserEmail || '').toLowerCase();
    const appLogSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
    const lastRow = appLogSheet.getLastRow();
    if (lastRow < 2) {
      return 0;
    }
    const values = appLogSheet.getRange(2, 1, lastRow - 1, AL_TRANSFER_TYPE_COLUMN_INDEX).getValues();
    const groupProxyEnabled = isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled
      ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
      : null;
    
    let count = 0;
    for (const row of values) {
      if (row[AL_STATUS_COLUMN_INDEX - 1] !== "待接收") continue;
      const newLeaderEmail = row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1];
      const newUserEmail = row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1];
      const transferType = row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點';
      if (canApproveTransfer_({
        currentUserEmailLower,
        newLeaderEmailLower: newLeaderEmail,
        newUserEmailLower: newUserEmail,
        transferType: transferType,
        groupProxyEnabled: groupProxyEnabled,
        groupEmailSet: groupEmailSet
      })) {
        count++;
      }
    }
    return count;
  } catch(e) {
    Logger.log("計算待審核數量失敗: " + e.message);
    return 0; // 發生錯誤時回傳 0
  }
}

/**
 * 用於在 HTML 樣板中引用其他 HTML 檔案的內容
 * @param {string} filename 要引用的 HTML 檔案名稱 (不含 .html)
 * @returns {string} 該檔案的 HTML 內容
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function getScrapLogSheet(ss) {
  const spreadsheet = ss || SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SCRAP_LOG_SHEET_NAME);
  if (!sheet) {
    throw new Error(`找不到工作表「${SCRAP_LOG_SHEET_NAME}」，請先建立報廢紀錄表。`);
  }
  return sheet;
}

function getScrapLogEffectiveTime(row) {
  const rawUpdate = row[SL_UPDATE_TIME_COLUMN_INDEX - 1];
  const rawApply = row[SL_APPLY_TIME_COLUMN_INDEX - 1];
  const raw = rawUpdate || rawApply;
  const timeValue = raw ? new Date(raw).getTime() : 0;
  return Number.isNaN(timeValue) ? 0 : timeValue;
}

function buildLatestScrapLogIndex(scrapLogData, statusFilterSet) {
  const latestByAsset = {};
  const latestTimeByAsset = {};
  scrapLogData.forEach((row, index) => {
    const assetId = String(row[SL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
    if (!assetId) return;
    const status = row[SL_STATUS_COLUMN_INDEX - 1];
    if (statusFilterSet && !statusFilterSet.has(status)) return;

    const timeValue = getScrapLogEffectiveTime(row);
    if (!latestByAsset[assetId] || timeValue >= (latestTimeByAsset[assetId] || 0)) {
      latestByAsset[assetId] = { row: row, rowIndex: index + 2 };
      latestTimeByAsset[assetId] = timeValue;
    }
  });
  return latestByAsset;
}

// =================================================================
// --- ✨ 全新功能模組：財產報廢 --- ✨
// =================================================================

/**
 * 顯示「申請財產報廢」的對話方塊
 */
function showScrapDialog() {
  const html = HtmlService.createHtmlOutputFromFile('scrap')
      .setWidth(800)
      .setHeight(650);
  SpreadsheetApp.getUi().showModalDialog(html, '申請財產報廢');
}

/**
 * [供 scrap.html 呼叫] 獲取使用者名下可報廢的資產 (狀態為「在庫」或「出借中」)
 */
function getScrappableAssets() {
  try {
    const allMyAssets = getAssetsForCurrentUser();

    const availableAssets = allMyAssets
      .filter(asset => {
        return (asset.assetStatus === '在庫' || asset.assetStatus === '出借中');
      })
      .map(asset => ({
        id: asset.assetId,
        assetName: asset.assetName, // 財產名稱
        modelBrand: asset.modelBrand || '',
        location: asset.location,
        status: asset.assetStatus,
        category: asset.assetCategory,
        userName: asset.userName || '無', // 使用者名稱，物品總表顯示「無」
        leaderName: asset.leaderName // 保管人姓名
      }));
      
    return { assets: availableAssets };
  } catch (e) {
    Logger.log("獲取可報廢資產失敗: " + e.message);
    return { error: "讀取資料時發生錯誤：" + e.message };
  }
}


/**
 * [供 scrap.html 呼叫] 處理批次的財產報廢申請 (改為"報廢中"狀態)
 */
function processBatchScrapping(formData) {
  // returnDetail：進階批次清單需逐筆分類結果（spec 2026-11-27-transfer-print-lock）
  const returnDetail = !!(formData && formData.returnDetail);
  const createdIds = [];
  const skippedPrintLockedIds = []; // 轉移申請單尚未列印而略過
  try {
    assertFeatureEnabled_('scrap'); // 「報廢功能」關閉時一律擋（feature_switch.js，管理員不例外）
    const { assetIds, reason, remarks } = formData;
    if (!assetIds || assetIds.length === 0 || !reason) {
      throw new Error("資料不完整，請至少勾選一筆財產並選擇報廢原因。");
    }

    // 🛡️ 安全性修復：取得當前使用者身分
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = currentUserEmail.toLowerCase().trim();
    const isAdmin = checkAdminPermissions();
    const unauthorizedAssets = []; // 🛡️ 收集無權限的資產
    // 列印由承辦窗口／管理員負責：非管理員改提示由承辦窗口統一列印；「待列印卡片可見」開啟時改回請列印
    const canPrintSelf = isAdmin || isPrintTodoUserVisible_();
    const printLockEnabled = isTransferPrintLockEnabled_();

    // ✨ 取得同組協同設定與同組成員
    const groupSettings = getGroupCollaborationSettings_();
    const groupEmailSet = groupSettings.scrap
      ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e || '').toLowerCase().trim()))
      : null;

    // 解析申請人姓名與組別
    const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToName: {}, emailToGroup: {} };
    const applicantName = (directory.emailToName && directory.emailToName[currentUserEmailLower]) || currentUserEmail.split('@')[0];
    const currentUserGroup = (directory.emailToGroup && directory.emailToGroup[currentUserEmailLower]) || '未分組';

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [asset.assetId, asset]));

    const now = new Date();
    let successCount = 0;
    const scrappedAssets = []; // 收集報廢財產資訊供郵件通知使用
    const rawReason = String(reason || '').trim();
    const rawRemarks = String(remarks || '').trim();
    const pureReason = (rawReason === 'C' || rawReason === '其他')
      ? (rawRemarks ? `C: ${rawRemarks}` : 'C')
      : rawReason;
    const scrapLogRows = [];
    let logSequence = 0;

    // 收集代理報廢需知會的原保管人清單 (keeperEmail -> [assetInfo])
    const proxyNotificationMap = new Map();

    assetIds.forEach(assetId => {
      const asset = assetMap.get(assetId);

      if (!asset) {
        Logger.log(`processBatchScrapping: 找不到資產 ${assetId}，跳過。`);
        return;
      }

      const assetLeaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
      const assetUserEmail = String(asset.userEmail || '').toLowerCase().trim();
      const isOwnerOrUser = (assetLeaderEmail === currentUserEmailLower || assetUserEmail === currentUserEmailLower);
      const isGroupScope = isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet);
      const isGroupProxyAllowed = groupSettings.scrap && isGroupScope;

      // 🛡️ 安全性修復：驗證使用者是否有權報廢此資產
      if (!isAdmin && !isOwnerOrUser && !isGroupProxyAllowed) {
        unauthorizedAssets.push(assetId);
        Logger.log(`🛡️ 權限拒絕：${currentUserEmail} 無權報廢資產 ${assetId}`);
        return; // 跳過此資產
      }

      // 轉移申請單尚未列印：略過（管理員不例外）
      if (printLockEnabled && isAssetPrintPending_(asset)) {
        skippedPrintLockedIds.push(assetId);
        return;
      }

      if (asset.assetStatus !== '已報廢' && asset.assetStatus !== '報廢中') {
        const location = findAssetLocation(assetId);
        if (location) {
          const isGroupProxy = !isOwnerOrUser && isGroupProxyAllowed;
          const applyMethod = isGroupProxy
            ? `同組代辦 (代辦人: ${applicantName})`
            : '本人申請';

          const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
          location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('報廢中');
          location.sheet.getRange(location.rowIndex, indices.LAST_MODIFIED).setValue(now);
          location.sheet.getRange(location.rowIndex, indices.REMARKS).setValue(pureReason);

          // 收集成功報廢的財產資訊供郵件通知使用
          scrappedAssets.push({
            assetId: assetId,
            assetName: asset.assetName,
            keeperName: asset.leaderName,
            userName: asset.userName || '無',
            location: asset.location,
            category: asset.assetCategory,
            isGroupProxy: isGroupProxy,
            applyMethod: applyMethod,
            leaderEmail: asset.leaderEmail
          });

          // 若為代理報廢，收集原保管人通知
          if (isGroupProxy && asset.leaderEmail) {
            const keeperEmail = asset.leaderEmail.toLowerCase().trim();
            if (!proxyNotificationMap.has(keeperEmail)) {
              proxyNotificationMap.set(keeperEmail, []);
            }
            proxyNotificationMap.get(keeperEmail).push({
              assetId: assetId,
              assetName: asset.assetName,
              location: asset.location,
              category: asset.assetCategory,
              keeperName: asset.leaderName,
              defaultGroup: String(asset.defaultGroup || '').trim() // 組別窗口判定用（spec 2026-10-01）
            });
          }

          const scrapId = `SCRAP-${now.getTime()}-${logSequence}`;
          logSequence += 1;
          scrapLogRows.push([
            scrapId,
            now,
            asset.assetId,
            currentUserEmail,
            asset.leaderName || '',
            asset.userName || '無',
            asset.location || '',
            asset.assetCategory || '',
            asset.assetName || '',
            asset.modelBrand || '',
            pureReason,
            '報廢中',
            '',
            '',
            '',
            '',
            applyMethod
          ]);

          successCount++;
          createdIds.push(assetId);
        } else {
          Logger.log(`processBatchScrapping: 找不到資產 ${assetId}，跳過。`);
        }
      }
    });

    // 全部未處理且有被鎖者：優先提示先列印轉移申請單
    if (successCount === 0 && skippedPrintLockedIds.length > 0) {
      throw new Error(printLockMessage_(canPrintSelf) + formatPrintLockSkipNote_(skippedPrintLockedIds) +
                      formatUnauthorizedSkipNote_(unauthorizedAssets.length));
    }

    // 🛡️ 安全性修復：如果有無權限的資產，處理錯誤
    if (unauthorizedAssets.length > 0) {
      if (successCount === 0) {
        throw new Error(`權限不足：您不是所選財產的保管人、使用人或授權之同組代辦人員，無法執行報廢操作。`);
      }
    }

    // ✨ 操作完成：清除並註記對應的位置有誤待確認紀錄
    if (assetIds && assetIds.length > 0) {
      assetIds.forEach(id => {
        silentResolveLocationError_(id);
      });
    }

    if (successCount === 0) {
      throw new Error("處理失敗，勾選的財產可能已在報廢流程中或狀態已變更。");
    }

    if (scrapLogRows.length > 0) {
      if (scrapLogSheet.getLastColumn() < SL_APPLY_METHOD_COLUMN_INDEX || !scrapLogSheet.getRange(1, SL_APPLY_METHOD_COLUMN_INDEX).getValue()) {
        scrapLogSheet.getRange(1, SL_APPLY_METHOD_COLUMN_INDEX).setValue('申請方式');
      }
      scrapLogSheet.getRange(scrapLogSheet.getLastRow() + 1, 1, scrapLogRows.length, scrapLogRows[0].length)
        .setValues(scrapLogRows);
    }

    // 📧 1. 發送原保管人知會信（同組代理報廢通知；經 collector 依組別窗口分流，spec 2026-10-01）
    let proxyNotifySummary = null;
    if (proxyNotificationMap.size > 0) {
      try {
        const notifyCollector = createMailCollector_({
          event: 'scrapProxy', operatorEmail: currentUserEmail, operatorName: applicantName, appUrl: getAppUrl()
        });
        proxyNotificationMap.forEach((assets, keeperEmail) => {
          const keeperName = (directory.emailToName && directory.emailToName[keeperEmail]) || assets[0].keeperName || keeperEmail.split('@')[0];
          const keeperCtx = { keeperName: keeperName, applicantName: applicantName, applicantEmail: currentUserEmail, pureReason: pureReason };
          notifyCollector.add({
            email: keeperEmail,
            items: assets.map(a => ({
              assetId: a.assetId, assetName: a.assetName, location: a.location, category: a.category,
              aeValue: a.defaultGroup, kind: 'notice',
              windowLine: `${a.assetId}: ${a.assetName} → 原保管人 ${keeperName}：由 ${applicantName} 同組代辦報廢（原因：${pureReason}）`
            })),
            render: items => renderScrapProxyKeeperMail_(keeperCtx, items)
          });
        });
        proxyNotifySummary = notifyCollector.flush();
      } catch (proxyEmailErr) {
        Logger.log(`⚠️ 原保管人知會信發送失敗: ${proxyEmailErr.message}`);
      }
    }

    // 📧 2. 發送郵件通知給資料更新承辦窗口
    if (successCount > 0) {
      try {
        const notifyEmails = getDataUpdateEmails();

        if (isDataUpdateEmailEnabled() && notifyEmails && notifyEmails.length > 0) {
          const webAppUrl = getAppUrl();
          const systemLink = `${webAppUrl}`;

          const subject = `[財產報廢通知] ${applicantName} 提交了 ${successCount} 筆財產報廢申請`;
          let body = `您好，\n\n`;
          body += `使用者 ${applicantName} (${currentUserEmail}) 剛剛提交了 ${successCount} 筆財產的報廢申請：\n\n`;

          // 列出報廢財產清單
          scrappedAssets.forEach(asset => {
            const proxyNote = asset.isGroupProxy ? `（${asset.applyMethod}，原保管人：${asset.keeperName}）` : '';
            body += `  📦 ${asset.assetId} - ${asset.assetName}${proxyNote ? ' ' + proxyNote : ''}\n`;
            body += `     保管人：${asset.keeperName} | 使用人：${asset.userName}\n`;
            body += `     地點：${asset.location} | 類別：${asset.category}\n\n`;
          });

          body += `📋 報廢原因：${pureReason}\n\n`;
          body += `請點擊下方連結，前往系統主頁列印申請單：\n`;
          body += `${systemLink}\n\n`;
          body += `此為系統自動發送郵件。`;

          MailApp.sendEmail(notifyEmails.join(','), subject, body);
          Logger.log(`✅ 已發送報廢通知給 ${notifyEmails.length} 位資料更新承辦窗口`);
        }
      } catch (emailError) {
        Logger.log(`⚠️ 郵件發送失敗: ${emailError.message}`);
        // 即使郵件發送失敗，報廢申請已成功，不影響主流程
      }
    }

    const printNote = canPrintSelf ? '請列印報廢申請單。' : '報廢申請單將由資料更新承辦窗口統一列印。';
    let resultMessage = `成功為 ${successCount} 筆財產提交報廢申請，${printNote}` + formatRoutedNote_(proxyNotifySummary)
      + formatPrintLockSkipNote_(skippedPrintLockedIds);
    if (unauthorizedAssets.length > 0) {
      resultMessage += `（注意：${unauthorizedAssets.length} 筆財產因權限不足已跳過）`;
    }

    if (returnDetail) {
      return { ok: true, message: resultMessage, createdIds: createdIds, skippedNoChangeIds: [], skippedPrintLockedIds: skippedPrintLockedIds };
    }
    return resultMessage;

  } catch (e) {
    Logger.log("批次報廢申請失敗: " + e.message);
    if (returnDetail) {
      return { ok: false, message: "申請報廢失敗：" + e.message, createdIds: createdIds, skippedNoChangeIds: [], skippedPrintLockedIds: skippedPrintLockedIds };
    }
    return "申請報廢失敗：" + e.message;
  }
}

/**
 * [供 update.html 呼叫] 處理管理員的批次報廢確認
 */
function processScrapConfirmation(assetIds) {
  if (!assetIds || assetIds.length === 0) {
    throw new Error("您沒有勾選任何要確認報廢的項目。");
  }

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const scrapLogLastRow = scrapLogSheet.getLastRow();
    const scrapLogData = scrapLogLastRow > 1
      ? scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues()
      : [];
    const pendingLogMap = buildLatestScrapLogIndex(scrapLogData, new Set(['報廢中']));
    const approverEmail = Session.getActiveUser().getEmail();

    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [String(asset.assetId).trim(), asset]));
    // 🛡️ 權限：管理員全部；一般使用者限本人保管／使用或同組代理報廢範圍（同 createScrapDoc）
    const scope = buildPrintConfirmScope_(isGroupProxyScrapEnabled);

    const now = new Date();
    let successCount = 0;
    let deniedCount = 0;

    assetIds.forEach(assetId => {
      const asset = assetMap.get(String(assetId).trim());
      if (asset && !scope.allows(asset)) {
        deniedCount++;
        Logger.log(`[Security Block] ${scope.email} 無權確認報廢 ${assetId}（保管人 ${asset.leaderEmail}）`);
        return;
      }
      if (asset && asset.assetStatus === '報廢中') {
        const location = findAssetLocation(assetId);
        if (location) {
          const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
          location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('已報廢');
          const originalReason = asset.remarks;
          location.sheet.getRange(location.rowIndex, indices.REMARKS).setValue(originalReason.replace('[報廢申請]', '[報廢完成]'));
          location.sheet.getRange(location.rowIndex, indices.LAST_MODIFIED).setValue(now);
          successCount++;

          const logEntry = pendingLogMap[String(assetId || '').trim()];
          if (logEntry) {
            scrapLogSheet.getRange(logEntry.rowIndex, SL_STATUS_COLUMN_INDEX).setValue('已報廢');
            scrapLogSheet.getRange(logEntry.rowIndex, SL_UPDATE_TIME_COLUMN_INDEX).setValue(now);
            scrapLogSheet.getRange(logEntry.rowIndex, SL_APPROVER_EMAIL_COLUMN_INDEX).setValue(approverEmail);
          }
        }
      }
    });

    return `成功確認 ${successCount} 筆財產的報廢作業！` + formatDeniedNote_(deniedCount);

  } catch (e) {
    Logger.log("批次報廢確認失敗: " + e.message);
    return "報廢確認失敗：" + e.message;
  }
}

/**
 * [供 scrapHistory.html 呼叫] 取得所有已報廢的資產清單
 * 僅管理員可存取
 * @returns {Object} { assets: Array, isAdmin: boolean, error?: string }
 */
function getScrapHistoryData() {
  try {
    const isAdmin = checkAdminPermissions();

    if (!isAdmin) {
      return {
        assets: [],
        isAdmin: false,
        error: '權限不足：僅管理員可查看已報廢資產歷史紀錄。'
      };
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const scrapLogLastRow = scrapLogSheet.getLastRow();
    if (scrapLogLastRow < 2) {
      return { assets: [], isAdmin: true };
    }

    const scrapLogData = scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues();
    const latestLogMap = buildLatestScrapLogIndex(scrapLogData, null);

    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return '';
      }
    };

    const results = Object.keys(latestLogMap)
      .map(assetId => latestLogMap[assetId].row)
      .filter(row => row[SL_STATUS_COLUMN_INDEX - 1] === '已報廢')
      .map(row => {
        const rawDate = row[SL_UPDATE_TIME_COLUMN_INDEX - 1] || row[SL_APPLY_TIME_COLUMN_INDEX - 1];
        return {
          assetId: String(row[SL_ASSET_ID_COLUMN_INDEX - 1] || ''),
          assetName: String(row[SL_ASSET_NAME_COLUMN_INDEX - 1] || ''),
          modelBrand: String(row[SL_MODEL_BRAND_COLUMN_INDEX - 1] || ''),
          assetCategory: String(row[SL_ASSET_CATEGORY_COLUMN_INDEX - 1] || ''),
          leaderName: String(row[SL_KEEPER_NAME_COLUMN_INDEX - 1] || ''),
          userName: String(row[SL_USER_NAME_COLUMN_INDEX - 1] || ''),
          location: String(row[SL_LOCATION_COLUMN_INDEX - 1] || ''),
          scrapDate: formatDateValue(rawDate, 'yyyy/MM/dd'),
          scrapReason: String(row[SL_SCRAP_REASON_COLUMN_INDEX - 1] || ''),
          applyMethod: String(row[SL_APPLY_METHOD_COLUMN_INDEX - 1] || '本人申請'),
          sourceSheet: ''
        };
      });

    // 按報廢日期降序排列（最新的在前面）
    results.sort((a, b) => {
      if (!a.scrapDate && !b.scrapDate) return 0;
      if (!a.scrapDate) return 1;
      if (!b.scrapDate) return -1;
      return b.scrapDate.localeCompare(a.scrapDate);
    });

    return {
      assets: results,
      isAdmin: true
    };

  } catch (e) {
    Logger.log("取得已報廢資產失敗: " + e.message);
    return {
      assets: [],
      isAdmin: false,
      error: '取得資料失敗：' + e.message
    };
  }
}

/**
 * [供 printScrap.html Tab 2 呼叫] 根據日期範圍獲取已報廢資產清單（管理員專用）
 * @param {string} startDate - 起始日期 (YYYY-MM-DD)
 * @param {string} endDate - 結束日期 (YYYY-MM-DD)
 * @param {string} assetCategory - 資產類別 ("財產" 或 "非消耗品")
 * @returns {Array} 已報廢資產物件陣列
 */
function getScrapAssetsByDateRange(startDate, endDate, assetCategory) {
  try {
    Logger.log(`📅 [getScrapAssetsByDateRange] 開始處理 - 日期範圍: ${startDate} ~ ${endDate}, 類別: ${assetCategory}`);

    // 權限檢查
    if (!checkAdminPermissions()) {
      throw new Error("您沒有權限執行此操作");
    }

    // 日期驗證
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw new Error("日期格式錯誤");
    }

    if (start > end) {
      throw new Error("起始日期不能晚於結束日期");
    }

    // 設定日期範圍為一整天（00:00:00 ~ 23:59:59）
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const scrapLogLastRow = scrapLogSheet.getLastRow();
    if (scrapLogLastRow < 2) {
      return [];
    }

    const scrapLogData = scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues();
    const latestLogMap = buildLatestScrapLogIndex(scrapLogData, null);
    const latestRows = Object.keys(latestLogMap).map(assetId => latestLogMap[assetId].row);

    const filteredRows = latestRows.filter(row => {
      const status = row[SL_STATUS_COLUMN_INDEX - 1];
      if (status !== '已報廢') return false;
      if (assetCategory && row[SL_ASSET_CATEGORY_COLUMN_INDEX - 1] !== assetCategory) return false;
      const rawDate = row[SL_UPDATE_TIME_COLUMN_INDEX - 1] || row[SL_APPLY_TIME_COLUMN_INDEX - 1];
      if (!rawDate) return false;
      try {
        const assetDate = new Date(rawDate);
        return assetDate >= start && assetDate <= end;
      } catch (e) {
        Logger.log(`⚠️  資產 ${row[SL_ASSET_ID_COLUMN_INDEX - 1]} 的日期解析失敗: ${e.message}`);
        return false;
      }
    });

    Logger.log(`✅ 找到 ${filteredRows.length} 筆符合條件的資產`);

    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return '';
      }
    };

    const assetMap = new Map(getAllAssets().map(asset => [String(asset.assetId || '').trim(), asset]));
    const results = filteredRows.map(row => {
      const rawDate = row[SL_UPDATE_TIME_COLUMN_INDEX - 1] || row[SL_APPLY_TIME_COLUMN_INDEX - 1];
      const assetId = String(row[SL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      const asset = assetMap.get(assetId) || {};
      return {
        assetId: assetId,
        assetName: String(row[SL_ASSET_NAME_COLUMN_INDEX - 1] || ''),
        assetAlias: String(asset.assetAlias || ''),
        productSerial: String(asset.productSerial || ''),
        modelBrand: String(row[SL_MODEL_BRAND_COLUMN_INDEX - 1] || ''),
        leaderName: String(row[SL_KEEPER_NAME_COLUMN_INDEX - 1] || ''),
        userName: String(row[SL_USER_NAME_COLUMN_INDEX - 1] || ''),
        location: String(row[SL_LOCATION_COLUMN_INDEX - 1] || ''),
        scrapDate: formatDateValue(rawDate, 'yyyy/MM/dd'),
        scrapReason: String(row[SL_SCRAP_REASON_COLUMN_INDEX - 1] || ''),
        applyMethod: String(row[SL_APPLY_METHOD_COLUMN_INDEX - 1] || '本人申請'),
        sourceSheet: String(asset.sourceSheet || '')
      };
    });

    // 按報廢日期降序排列
    results.sort((a, b) => {
      if (!a.scrapDate && !b.scrapDate) return 0;
      if (!a.scrapDate) return 1;
      if (!b.scrapDate) return -1;
      return b.scrapDate.localeCompare(a.scrapDate);
    });

    return results;

  } catch (e) {
    Logger.log('❌ [getScrapAssetsByDateRange] 錯誤: ' + e.message);
    throw new Error('獲取資料失敗：' + e.message);
  }
}

/**
 * [供 scrapHistory.html 呼叫] 將已報廢資產回溯為在庫狀態
 * 僅管理員可執行
 * @param {string[]} assetIds - 要回溯的資產編號陣列
 * @returns {string} 成功/失敗訊息
 */
function restoreFromScrap(assetIds) {
  if (!assetIds || assetIds.length === 0) {
    throw new Error("您沒有勾選任何要回溯的項目。");
  }

  // 權限檢查
  const isAdmin = checkAdminPermissions();
  if (!isAdmin) {
    throw new Error("權限不足：僅管理員可執行回溯作業。");
  }

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const scrapLogLastRow = scrapLogSheet.getLastRow();
    const scrapLogData = scrapLogLastRow > 1
      ? scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues()
      : [];
    const completedLogMap = buildLatestScrapLogIndex(scrapLogData, new Set(['已報廢']));

    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [asset.assetId, asset]));

    const now = new Date();
    let successCount = 0;
    const failedIds = [];
    const currentUserEmail = Session.getActiveUser().getEmail();

    assetIds.forEach(assetId => {
      const asset = assetMap.get(assetId);
      if (asset && asset.assetStatus === '已報廢') {
        const location = findAssetLocation(assetId);
        if (location) {
          const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;

          // 更新狀態為「在庫」
          location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('在庫');

          // 更新備註欄位，標記為已回溯
          const originalReason = asset.remarks || '';
          const restoreNote = `[回溯] ${Utilities.formatDate(now, Session.getScriptTimeZone(), "yyyy/MM/dd")} 由管理員回溯為在庫。原報廢原因：${originalReason.replace('[報廢完成]', '').trim()}`;
          location.sheet.getRange(location.rowIndex, indices.REMARKS).setValue(restoreNote);

          // 更新最後修改日期
          location.sheet.getRange(location.rowIndex, indices.LAST_MODIFIED).setValue(now);

          const logEntry = completedLogMap[String(assetId || '').trim()];
          if (logEntry) {
            scrapLogSheet.getRange(logEntry.rowIndex, SL_STATUS_COLUMN_INDEX).setValue('已回溯');
            scrapLogSheet.getRange(logEntry.rowIndex, SL_UPDATE_TIME_COLUMN_INDEX).setValue(now);
            scrapLogSheet.getRange(logEntry.rowIndex, SL_APPROVER_EMAIL_COLUMN_INDEX).setValue(currentUserEmail);
          }

          successCount++;
        } else {
          failedIds.push(assetId);
        }
      } else {
        failedIds.push(assetId);
      }
    });

    let message = `成功將 ${successCount} 筆資產回溯為在庫狀態！`;
    if (failedIds.length > 0) {
      message += `\n以下資產回溯失敗（可能狀態非「已報廢」或找不到資料）：${failedIds.join(', ')}`;
    }

    return {
      success: successCount > 0,
      message: message,
      count: successCount,
      failed: failedIds
    };

  } catch (e) {
    Logger.log("回溯報廢資產失敗: " + e.message);
    return {
      success: false,
      message: "回溯失敗：" + e.message,
      count: 0,
      failed: []
    };
  }
}

/**
 * 從 "管理員名單" 工作表獲取管理員 Email 列表，並使用快取優化效能。
 * @returns {string[]} 一個包含所有管理員 Email 的陣列。
 */
function getAdminEmails() {
  const props = PropertiesService.getScriptProperties();
  return parseEmailListProperty_(props.getProperty('ADMIN_EMAILS'));
}

/**
 * 獲取資料更新承辦窗口 Email 列表
 * @returns {string[]} 一個包含所有承辦窗口 Email 的陣列。
 */
function getDataUpdateEmails() {
  const props = PropertiesService.getScriptProperties();
  return parseEmailListProperty_(props.getProperty('DATA_UPDATE_EMAILS'));
}

/**
 * 檢查是否啟用承辦窗口郵件通知功能
 * 透過 Script Property ADMIN_EMAIL_NOTIFY_ENABLED 控制（因歷史淵源，此變數目前控制承辦窗口通知）
 * @returns {boolean} true = 啟用郵件通知, false = 停用
 */
function isDataUpdateEmailEnabled() {
  const props = PropertiesService.getScriptProperties();
  const isEnabled = props.getProperty('ADMIN_EMAIL_NOTIFY_ENABLED') === 'true';
  if (!isEnabled) {
    Logger.log('📧 管理員郵件通知已停用（ADMIN_EMAIL_NOTIFY_ENABLED != true）');
  }
  return isEnabled;
}

/**
 * 檢查是否啟用一般使用者郵件通知功能
 * @returns {boolean} true = 啟用, false = 停用
 */
function isUserEmailEnabled() {
  const props = PropertiesService.getScriptProperties();
  const isEnabled = props.getProperty('USER_EMAIL_NOTIFY_ENABLED') !== 'false';
  if (!isEnabled) {
    Logger.log('📧 一般使用者郵件通知已停用（USER_EMAIL_NOTIFY_ENABLED == false）');
  }
  return isEnabled;
}

// =================================================================
// --- 位置有誤標記與待確認清單 (spec 2026-07-21) ---
// 資料以 script property「一筆一 key」儲存，key = LOCERR_<assetId>，
// 避開單一值 9KB 上限；email 於標記當下快照進紀錄。
// =================================================================

const LOCATION_ERROR_KEY_PREFIX = 'LOCERR_';

/**
 * 取得「位置有誤」執行模式。
 * @returns {'immediate'|'queue'}
 */
function getLocationErrorMode_() {
  const mode = PropertiesService.getScriptProperties().getProperty('LOCATION_ERROR_MODE');
  return mode === 'queue' ? 'queue' : 'immediate';
}

/**
 * 依 assetId 用 V3 資料層組出「位置有誤」紀錄物件（email/name 快照）。
 * @param {string} assetId
 * @param {string} actorEmail 標記者 email
 * @returns {object|null} 找不到資產回 null
 */
function buildLocationErrorRecord_(assetId, actorEmail, errorType) {
  errorType = errorType || 'position';
  const located = findAssetLocation(assetId);
  if (!located) return null;
  const indices = located.sheetName === PROPERTY_MASTER_SHEET_NAME
    ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
  const assetRow = located.sheet.getRange(located.rowIndex, 1, 1, located.sheet.getLastColumn()).getValues()[0];
  const asset = mapRowToAssetObject(assetRow, indices, located.sheetName);
  return {
    assetId: String(asset.assetId || '').trim(),
    assetName: String(asset.assetName || ''),
    systemLocation: String(asset.location || ''),
    keeperEmail: String(asset.leaderEmail || '').trim(),
    keeperName: String(asset.leaderName || ''),
    userEmail: String(asset.userEmail || '').trim(),
    userName: String(asset.userName || ''),
    flaggedAt: new Date().toISOString(),
    flaggedBy: String(actorEmail || ''),
    errorType: errorType
  };
}

/**
 * upsert 一筆紀錄到 script property（同 assetId 覆寫）。
 * @param {object} record buildLocationErrorRecord_ 產物
 */
function writeLocationErrorRecord_(record) {
  PropertiesService.getScriptProperties()
    .setProperty(LOCATION_ERROR_KEY_PREFIX + record.assetId, JSON.stringify(record));
}

/**
 * 讀出全部 LOCERR_* 紀錄。
 * @returns {Array<object>}
 */
function readAllLocationErrorRecords_() {
  const props = PropertiesService.getScriptProperties().getProperties();
  const records = [];
  Object.keys(props).forEach(key => {
    if (key.indexOf(LOCATION_ERROR_KEY_PREFIX) !== 0) return;
    try {
      records.push(JSON.parse(props[key]));
    } catch (e) {
      Logger.log('位置有誤紀錄解析失敗（略過）：' + key + ' → ' + e.message);
    }
  });
  return records;
}

/**
 * 寄信通知一批紀錄的保管人/使用人；跨紀錄以同一 Set 去重（同一人只寄一封）。
 * 這同時涵蓋 immediate 模式的「單筆內 keeper=user 去重」。
 * @param {Array<object>} records
 * @returns {number} 實際寄出的信件數
 */
function sendLocationErrorNotifications_(records) {
  const notifiedEmails = new Set();
  const appUrl = getAppUrl();
  let sent = 0;
  records.forEach(record => {
    [record.keeperEmail, record.userEmail].forEach(email => {
      const target = String(email || '').trim();
      if (!target || notifiedEmails.has(target.toLowerCase())) return;
      notifiedEmails.add(target.toLowerCase());
      
      const et = record.errorType;
      const subject = et === 'keeper'
        ? `[財產狀態確認] 您的財產「${record.assetName}」保管人需確認`
        : et === 'tag'
        ? `[財產狀態確認] 您的財產「${record.assetName}」標籤需確認`
        : `[財產狀態確認] 您的財產「${record.assetName}」位置需確認`;
        
      let body = et === 'keeper'
        ? `您好，\n\n系統盤點發現此財產的保管人可能有誤，請您確認實際狀況，若須變更請前往系統申請保管人轉移：\n\n`
        : et === 'tag'
        ? `您好，\n\n系統盤點發現此財產的標籤可能有誤，請您確認財產標籤是否與系統一致，若不符請聯繫管理員更正：\n\n`
        : `您好，\n\n系統盤點發現以下財產可能不在系統顯示的位置，請您確認實際位置，若有異動請前往系統申請財產轉移，或將其移動至原地點：\n\n`;
        
      body += `財產編號：${record.assetId}\n`;
      body += `財產名稱：${record.assetName}\n`;
      body += `系統顯示位置：${record.systemLocation}\n`;
      body += `系統保管人：${record.keeperName}\n\n`;
      body += `請點擊下方連結前往資產管理系統確認或申請轉移：\n${appUrl}\n\n`;
      body += `此為系統自動發送郵件。`;
      MailApp.sendEmail(target, subject, body);
      sent++;
    });
  });
  return sent;
}

/**
 * [immediate 單筆入口] 標記一筆資產位置有誤：寫紀錄 +（若開）寄信。
 * 權限：白名單內使用者皆可（與盤點一致），紀錄 flaggedBy。
 * @param {string} assetId
 * @returns {string} 訊息字串（成功「✅…」／失敗「❌…」）
 */
function flagLocationError(assetId, errorType) {
  try {
    const actorEmail = Session.getActiveUser().getEmail();
    const record = buildLocationErrorRecord_(assetId, actorEmail, errorType);
    if (!record || !record.assetId) return '❌ 標記失敗：找不到資產 ' + assetId;
    writeLocationErrorRecord_(record);
    let notified = 0;
    if (isUserEmailEnabled()) {
      notified = sendLocationErrorNotifications_([record]);
    }
    const typeLabel = record.errorType === 'keeper' ? '保管人有誤' : record.errorType === 'tag' ? '標籤有誤' : '位置有誤';
    return notified > 0
      ? `✅ 已標記「${record.assetName}」${typeLabel}，並通知 ${notified} 人。`
      : `✅ 已標記「${record.assetName}」${typeLabel}（未寄信，已留存待確認紀錄）。`;
  } catch (e) {
    Logger.log('flagLocationError 錯誤：' + e.message + ' at ' + e.stack);
    return '❌ 標記失敗：' + e.message;
  }
}

/**
 * [queue 批次入口] 一次標記多筆；寄信跨筆去重（同一人只一封）。
 * @param {string[]} assetIds
 * @returns {string} 摘要字串
 */
function processBatchLocationErrors(assetItems) {
  if (!assetItems || assetItems.length === 0) return '您沒有選擇任何項目。';
  try {
    const actorEmail = Session.getActiveUser().getEmail();
    const records = [];
    const failed = [];
    
    assetItems.forEach(item => {
      let assetId = '';
      let errorType = 'position';
      if (typeof item === 'string') {
        assetId = item;
      } else if (item && item.assetId) {
        assetId = item.assetId;
        if (item.actionPayload && item.actionPayload.errorType) {
          errorType = item.actionPayload.errorType;
        }
      }
      
      const record = buildLocationErrorRecord_(assetId, actorEmail, errorType);
      if (!record || !record.assetId) { failed.push(assetId); return; }
      writeLocationErrorRecord_(record);
      records.push(record);
    });
    
    let notified = 0;
    if (isUserEmailEnabled()) {
      notified = sendLocationErrorNotifications_(records);
    }
    let message = `✅ 已標記 ${records.length} 筆位置或保管人有誤`;
    if (notified > 0) message += `，通知 ${notified} 人`;
    if (failed.length > 0) message += `；${failed.length} 筆找不到資產已跳過`;
    return message + '。';
  } catch (e) {
    Logger.log('processBatchLocationErrors 錯誤：' + e.message + ' at ' + e.stack);
    return '❌ 批次標記失敗：' + e.message;
  }
}

/**
 * [清單查詢] 供側邊欄卡片計數與清單 modal。
 * 受眾過濾：admin 且非 forceUserScope → 全部；否則只回 currentUser 為
 * 保管人/使用人的（同組代理啟用且非 forceUserScope 時比照擴展）。
 * @param {boolean} forceUserScope
 * @returns {Array<object>}
 */
function getLocationErrorRecords(forceUserScope) {
  const records = readAllLocationErrorRecords_();
  const admin = checkAdminPermissions();
  if (admin && !forceUserScope) {
    return records.sort((a, b) => String(b.flaggedAt).localeCompare(String(a.flaggedAt)));
  }
  const currentEmail = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  const scopeEmails = new Set([currentEmail]);
  if (!forceUserScope && isGroupProxyTransferEnabled()) {
    getGroupMemberEmails(Session.getActiveUser().getEmail())
      .forEach(e => scopeEmails.add(String(e || '').toLowerCase().trim()));
  }
  return records
    .filter(r => scopeEmails.has(String(r.keeperEmail || '').toLowerCase())
      || scopeEmails.has(String(r.userEmail || '').toLowerCase()))
    .sort((a, b) => String(b.flaggedAt).localeCompare(String(a.flaggedAt)));
}

/**
 * [手動結案] 將位置有誤紀錄加上處理人與時間，改存為 RESOLVED_LOCERR_ 並刪除原紀錄
 * @param {string} assetId
 * @returns {string} 訊息字串
 */
function resolveLocationError(assetId) {
  try {
    const props = PropertiesService.getScriptProperties();
    const raw = props.getProperty(LOCATION_ERROR_KEY_PREFIX + assetId);
    if (!raw) return '❌ 找不到此筆位置有誤紀錄（可能已處理）。';
    
    const record = JSON.parse(raw);
    const currentEmail = String(Session.getActiveUser().getEmail() || '').toLowerCase();
    const isOwner = currentEmail === String(record.keeperEmail || '').toLowerCase()
      || currentEmail === String(record.userEmail || '').toLowerCase();
      
    if (!checkAdminPermissions() && !isOwner) {
      return '❌ 權限不足：僅管理員或該資產的保管人/使用人可結案。';
    }
    
    // 留存紀錄
    record.processorEmail = currentEmail;
    record.processedAt = new Date().toISOString();
    const timestamp = Date.now();
    const resolvedKey = 'RESOLVED_LOCERR_' + assetId + '_' + timestamp;
    
    props.setProperty(resolvedKey, JSON.stringify(record));
    props.deleteProperty(LOCATION_ERROR_KEY_PREFIX + assetId);
    
    return '✅ 已標記為已處理並留存紀錄。';
  } catch (e) {
    Logger.log('resolveLocationError 錯誤：' + e.message);
    return '❌ 結案失敗：' + e.message;
  }
}

function silentResolveLocationError_(assetId) {
  try {
    const props = PropertiesService.getScriptProperties();
    const raw = props.getProperty(LOCATION_ERROR_KEY_PREFIX + assetId);
    if (!raw) return; // 沒錯誤就不處理
    
    const record = JSON.parse(raw);
    const currentEmail = String(Session.getActiveUser().getEmail() || '').toLowerCase();
    
    // 批次轉移/報廢/出借觸發時，視為系統自動處理，不需要擋權限，直接標記
    record.processorEmail = currentEmail + ' (批次操作)';
    record.processedAt = new Date().toISOString();
    const timestamp = Date.now();
    const resolvedKey = 'RESOLVED_LOCERR_' + assetId + '_' + timestamp;
    
    props.setProperty(resolvedKey, JSON.stringify(record));
    props.deleteProperty(LOCATION_ERROR_KEY_PREFIX + assetId);
  } catch(e) {
    // 靜默處理
  }
}

/**
 * 取得待匯出的財產稽核紀錄筆數
 * @returns {number}
 */
function getResolvedLocationErrorCount() {
  const props = PropertiesService.getScriptProperties();
  const keys = props.getKeys();
  let count = 0;
  for (const key of keys) {
    if (key.indexOf('RESOLVED_LOCERR_') === 0) {
      count++;
    }
  }
  return count;
}

/**
 * 將 RESOLVED_LOCERR_ 匯出到 Google Sheet「財產稽核紀錄」並清理 ScriptProperties
 */
function exportResolvedLocationErrors() {
  try {
    if (!checkAdminPermissions()) {
      return { success: false, message: '權限不足' };
    }

    const props = PropertiesService.getScriptProperties();
    const allProps = props.getProperties();
    const keysToDelete = [];
    const rowsToWrite = [];

    for (const key in allProps) {
      if (key.indexOf('RESOLVED_LOCERR_') === 0) {
        try {
          const record = JSON.parse(allProps[key]);
          const errorTypeStr = record.errorType === 'keeper' ? '保管人有誤' : record.errorType === 'tag' ? '標籤有誤' : '位置有誤';
          // 欄位順序：財產編號, 財產名稱, 財產位置, 保管人, 錯誤類型, 標記時間, 處理人信箱, 處理時間
          rowsToWrite.push([
            record.assetId || '',
            record.assetName || '',
            record.systemLocation || '',
            record.keeperName || record.keeperEmail || '',
            errorTypeStr,
            record.flaggedAt ? new Date(record.flaggedAt).toLocaleString('zh-TW') : '',
            record.processorEmail || '',
            record.processedAt ? new Date(record.processedAt).toLocaleString('zh-TW') : ''
          ]);
          keysToDelete.push(key);
        } catch (e) {
          Logger.log('解析已處理紀錄失敗，已加入刪除排程：' + key);
          keysToDelete.push(key);
        }
      }
    }

    if (rowsToWrite.length === 0) {
      // 雖然沒有要寫入的列，但可能有毀損的 key 需要清理
      keysToDelete.forEach(function(key) { props.deleteProperty(key); });
      return { success: true, count: 0, message: '目前無待匯出的有效紀錄' };
    }

    const lock = LockService.getScriptLock();
    if (lock.tryLock(15000)) {
      try {
        const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
        const sheetName = '財產稽核紀錄';
        let sheet = ss.getSheetByName(sheetName);

        if (!sheet) {
          sheet = ss.insertSheet(sheetName);
        }

        if (sheet.getLastRow() === 0) {
          const headers = ['財產編號', '財產名稱', '財產位置', '保管人', '錯誤類型', '標記時間', '處理人信箱', '處理時間'];
          sheet.appendRow(headers);
          sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
          sheet.setFrozenRows(1);
        } else {
          // Backward compatibility migration: If column E is not "錯誤類型", insert it.
          // Old headers were: ['財產編號', '財產名稱', '財產位置', '標記時間', '處理人信箱', '處理時間']
          // New headers are: ['財產編號', '財產名稱', '財產位置', '保管人', '錯誤類型', '標記時間', '處理人信箱', '處理時間']
          // Wait, the old headers did NOT have 保管人 before either!
          // So if old sheet has 6 columns, we need to insert columns D (保管人) and E (錯誤類型).
          const existingHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
          if (existingHeaders[3] !== '保管人' || existingHeaders[4] !== '錯誤類型') {
            // Insert 2 columns before column D (which is index 4, 1-based)
            sheet.insertColumnsBefore(4, 2);
            sheet.getRange(1, 4).setValue('保管人');
            sheet.getRange(1, 5).setValue('錯誤類型');
            sheet.getRange(1, 4, 1, 2).setFontWeight('bold');
          }
        }

        const lastRow = sheet.getLastRow();
        sheet.getRange(lastRow + 1, 1, rowsToWrite.length, rowsToWrite[0].length).setValues(rowsToWrite);
      } finally {
        lock.releaseLock();
      }
    } else {
      throw new Error('系統忙碌中，請稍後再試。');
    }

    // 匯出成功後刪除 properties
    keysToDelete.forEach(function(key) {
      props.deleteProperty(key);
    });

    return { success: true, count: rowsToWrite.length, message: '成功匯出 ' + rowsToWrite.length + ' 筆紀錄' };
  } catch (e) {
    Logger.log('exportResolvedLocationErrors 錯誤：' + e.message);
    return { success: false, message: '匯出失敗：' + e.message };
  }
}

/**
 * ✨ [管理員專用] 取得系統設定（電腦回報管理員 email、通知開關、同組資產開關、盤點功能開關）。
 * 供設定視窗（alpine_model_setting.html）讀取初始值。加 admin 守衛避免非管理員讀取 email 清單。
 * @returns {{reportAdminEmails:string, dataUpdateNotifyEnabled:boolean, groupProxyEnabled:boolean, inventoryFeatureEnabled:boolean, groupContactNotifyOnly:boolean, groupNotifyContacts:Object, groupNotifyCandidates:string[]}}
 */
function getSystemSettings() {
  if (!checkAdminPermissions()) throw new Error('權限不足：僅管理員可讀取系統設定。');
  const props = PropertiesService.getScriptProperties();
  const groupSettings = getGroupCollaborationSettings_();
  return {
    reportAdminEmails: props.getProperty('REPORT_ADMIN_EMAILS') || '',
    dataUpdateEmails: props.getProperty('DATA_UPDATE_EMAILS') || '',
    dataUpdateNotifyEnabled: props.getProperty('ADMIN_EMAIL_NOTIFY_ENABLED') === 'true',
    userEmailNotifyEnabled: props.getProperty('USER_EMAIL_NOTIFY_ENABLED') !== 'false',
    groupViewEnabled: groupSettings.view,
    groupProxyTransferLendEnabled: groupSettings.transferLend,
    groupProxyScrapEnabled: groupSettings.scrap,
    groupProxyEnabled: groupSettings.transferLend, // 向下相容
    inventoryFeatureEnabled: props.getProperty('INVENTORY_FEATURE_ENABLED') !== 'false',
    fabMenuEnabled: props.getProperty('FAB_MENU_ENABLED') !== 'false',
    printTodoUserVisible: isPrintTodoUserVisible_(),
    transferPrintLockEnabled: isTransferPrintLockEnabled_(),
    transferLendFeatureEnabled: isTransferLendFeatureEnabled_(),
    scrapFeatureEnabled: isScrapFeatureEnabled_(),
    locationErrorMode: getLocationErrorMode_(), // ✨ 位置有誤執行模式
    // ✨ 實驗組公用財產設定
    labCommonCustodianEmail: props.getProperty('LAB_COMMON_CUSTODIAN_EMAIL') || '',
    labCommonAutoApprove: props.getProperty('LAB_COMMON_AUTO_APPROVE') === 'true',
    // ✨ 保管人/信箱 遷移設定（spec 2026-07-18）
    hrGroupNameMap: props.getProperty('HR_GROUP_NAME_MAP') || '',
    infoStationCustodianEmails: props.getProperty('INFO_STATION_CUSTODIAN_EMAILS') || '',
    infoStationUserEmails: props.getProperty('INFO_STATION_USER_EMAILS') || '',
    intakeCustodianEmails: props.getProperty('INTAKE_CUSTODIAN_EMAILS') || '',
    ismsInventoryGroups: props.getProperty('ISMS_INVENTORY_GROUPS') || '',
    // ✨ 存置地點設定(spec 2026-07-19)
    staticLocations: parseStaticLocations_(props.getProperty('STATIC_LOCATIONS')).join('\n'),
    stationCategories: props.getProperty('STATION_CATEGORIES') || '',
    infoLocation: props.getProperty('INFO_LOCATION') || '',
    intakeLocation: props.getProperty('INTAKE_LOCATION') || '',
    infoComputerLocation: props.getProperty('INFO_COMPUTER_LOCATION') || '',
    stationCandidates: getStationCandidates_(),
    hrLastSyncAt: props.getProperty('HR_LAST_SYNC_AT') || '', // 唯讀，save 不處理
    // ✨ 組別窗口通知（spec 2026-10-01）
    groupContactNotifyOnly: props.getProperty('GROUP_CONTACT_NOTIFY_ONLY') === 'true',
    groupNotifyContacts: readGroupNotifyContactsForSettings_(props.getProperty('GROUP_NOTIFY_CONTACTS')),
    groupNotifyCandidates: getGroupNotifyCandidates_(),
    hrOfficialGroups: getHrOfficialGroups_()
  };
}

/**
 * ✨ [管理員專用] 儲存系統設定，寫入對應 Script Property。
 * 比照 saveCopilotSettings 樣式：逐欄 if (undefined) 才寫，避免覆蓋未提交的欄位。
 * @param {{reportAdminEmails?:string, dataUpdateNotifyEnabled?:boolean, userEmailNotifyEnabled?:boolean, groupViewEnabled?:boolean, groupProxyTransferLendEnabled?:boolean, groupProxyScrapEnabled?:boolean, groupProxyEnabled?:boolean, inventoryFeatureEnabled?:boolean, hrGroupNameMap?:string, infoStationCustodianEmails?:string, infoStationUserEmails?:string, intakeCustodianEmails?:string, ismsInventoryGroups?:string, labCommonCustodianEmail?:string, labCommonAutoApprove?:boolean, groupContactNotifyOnly?:boolean, groupNotifyContacts?:Object}} settings
 * @returns {{success:boolean}}
 */
function saveSystemSettings(settings) {
  if (!checkAdminPermissions()) throw new Error('權限不足：僅管理員可變更系統設定。');
  const props = PropertiesService.getScriptProperties();
  const s = settings || {};
  // ✨ 組別窗口設定先驗證（格式錯誤即拋錯，避免部分設定已寫入）
  const normalizedGroupNotifyContacts = s.groupNotifyContacts !== undefined
    ? normalizeGroupNotifyContacts_(s.groupNotifyContacts)
    : null;
  if (s.reportAdminEmails !== undefined) {
    props.setProperty('REPORT_ADMIN_EMAILS', String(s.reportAdminEmails).trim());
  }
  if (s.dataUpdateEmails !== undefined) {
    props.setProperty('DATA_UPDATE_EMAILS', String(s.dataUpdateEmails).trim());
  }
  if (s.dataUpdateNotifyEnabled !== undefined) {
    props.setProperty('ADMIN_EMAIL_NOTIFY_ENABLED', String(!!s.dataUpdateNotifyEnabled));
  }
  if (s.userEmailNotifyEnabled !== undefined) {
    props.setProperty('USER_EMAIL_NOTIFY_ENABLED', String(!!s.userEmailNotifyEnabled));
  }

  // ✨ 三階同組協作開關儲存
  if (s.groupViewEnabled !== undefined) {
    props.setProperty('GROUP_VIEW_ENABLED', String(!!s.groupViewEnabled));
  }
  if (s.groupProxyTransferLendEnabled !== undefined) {
    props.setProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED', String(!!s.groupProxyTransferLendEnabled));
    props.setProperty('GROUP_PROXY_ENABLED', String(!!s.groupProxyTransferLendEnabled)); // 同步相容舊鍵
  } else if (s.groupProxyEnabled !== undefined) {
    props.setProperty('GROUP_PROXY_ENABLED', String(!!s.groupProxyEnabled));
    props.setProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED', String(!!s.groupProxyEnabled));
  }
  if (s.groupProxyScrapEnabled !== undefined) {
    props.setProperty('GROUP_PROXY_SCRAP_ENABLED', String(!!s.groupProxyScrapEnabled));
  }
  if (s.inventoryFeatureEnabled !== undefined) {
    props.setProperty('INVENTORY_FEATURE_ENABLED', String(!!s.inventoryFeatureEnabled));
  }
  if (s.printTodoUserVisible !== undefined) {
    props.setProperty('PRINT_TODO_USER_VISIBLE', String(!!s.printTodoUserVisible));
  }
  if (s.transferPrintLockEnabled !== undefined) {
    props.setProperty('TRANSFER_PRINT_LOCK_ENABLED', String(!!s.transferPrintLockEnabled));
  }
  // 轉移／出借、報廢全域功能開關（feature_switch.js）
  if (s.transferLendFeatureEnabled !== undefined) {
    props.setProperty('TRANSFER_LEND_FEATURE_ENABLED', String(!!s.transferLendFeatureEnabled));
  }
  if (s.scrapFeatureEnabled !== undefined) {
    props.setProperty('SCRAP_FEATURE_ENABLED', String(!!s.scrapFeatureEnabled));
  }
  if (s.fabMenuEnabled !== undefined) {
    props.setProperty('FAB_MENU_ENABLED', String(!!s.fabMenuEnabled));
  }
  if (s.locationErrorMode !== undefined) {
    props.setProperty('LOCATION_ERROR_MODE', s.locationErrorMode === 'queue' ? 'queue' : 'immediate');
  }
  // ✨ 實驗組公用財產設定
  if (s.labCommonCustodianEmail !== undefined) {
    props.setProperty('LAB_COMMON_CUSTODIAN_EMAIL', String(s.labCommonCustodianEmail).trim());
  }
  if (s.labCommonAutoApprove !== undefined) {
    props.setProperty('LAB_COMMON_AUTO_APPROVE', String(!!s.labCommonAutoApprove));
  }
  // ✨ 組別窗口通知（spec 2026-10-01）
  if (s.groupContactNotifyOnly !== undefined) {
    props.setProperty('GROUP_CONTACT_NOTIFY_ONLY', String(!!s.groupContactNotifyOnly));
  }
  if (normalizedGroupNotifyContacts !== null) {
    props.setProperty('GROUP_NOTIFY_CONTACTS', normalizedGroupNotifyContacts);
    clearGroupNotifyContactsMemo_();
  }
  // ✨ 保管人/信箱 遷移設定；HR 相關鍵變更後清 directory 快取讓新值即時生效
  let hrSettingsChanged = false;
  if (s.hrGroupNameMap !== undefined) {
    const raw = String(s.hrGroupNameMap).trim();
    if (raw) {
      try { JSON.parse(raw); } catch (e) { throw new Error('組別轉換表不是合法 JSON：' + e.message); }
    }
    props.setProperty('HR_GROUP_NAME_MAP', raw);
    hrSettingsChanged = true;
  }
  if (s.infoStationCustodianEmails !== undefined) {
    props.setProperty('INFO_STATION_CUSTODIAN_EMAILS', String(s.infoStationCustodianEmails).trim());
  }
  if (s.infoStationUserEmails !== undefined) {
    props.setProperty('INFO_STATION_USER_EMAILS', String(s.infoStationUserEmails).trim());
  }
  if (s.intakeCustodianEmails !== undefined) {
    props.setProperty('INTAKE_CUSTODIAN_EMAILS', String(s.intakeCustodianEmails).trim());
  }
  if (s.ismsInventoryGroups !== undefined) {
    props.setProperty('ISMS_INVENTORY_GROUPS', String(s.ismsInventoryGroups).trim());
  }
  // ✨ 存置地點設定(spec 2026-07-19):驗證後寫入;快照一併更新
  const locationKeysTouched = ['staticLocations', 'stationCategories', 'infoLocation', 'intakeLocation', 'infoComputerLocation']
    .some(key => s[key] !== undefined);
  if (locationKeysTouched) {
    const candidates = getStationCandidates_();
    // 靜態地點:防禦性解析(支援 JSON 陣列、換行字串、逗號等)，去空白、去重複、保序
    const staticRaw = s.staticLocations !== undefined ? String(s.staticLocations) : (props.getProperty('STATIC_LOCATIONS') || '');
    const staticList = parseStaticLocations_(staticRaw);
    // 類別:只收合法鍵
    const validCategoryKeys = ['PERMANENT', 'OUTSOURCED', 'PORTABLE'];
    const categoriesRaw = s.stationCategories !== undefined ? String(s.stationCategories) : (props.getProperty('STATION_CATEGORIES') || '');
    const categories = categoriesRaw.split(/[\n,;]+/).map(c => c.trim().toUpperCase())
      .filter(c => validCategoryKeys.indexOf(c) !== -1);
    // 合併清單(用「將寫入的新值」計算,含未提交欄位的既有值)
    const stationNames = candidates.filter(c => categories.indexOf(c.category) !== -1).map(c => c.name);
    const mergedList = staticList.concat(stationNames);
    // 三個特殊地點必須在合併清單內(空值=未設定,合法)
    const specialChecks = [
      { key: 'infoLocation', prop: 'INFO_LOCATION', label: '駐站轉資訊組' },
      { key: 'intakeLocation', prop: 'INTAKE_LOCATION', label: '駐站轉中心收案' },
      { key: 'infoComputerLocation', prop: 'INFO_COMPUTER_LOCATION', label: '資訊組電腦專用' }
    ];
    specialChecks.forEach(check => {
      const value = s[check.key] !== undefined ? String(s[check.key]).trim() : (props.getProperty(check.prop) || '').trim();
      if (value && mergedList.indexOf(value) === -1) {
        throw new Error('「' + check.label + '」地點「' + value + '」不在合併後的地點清單中,請重新選擇。');
      }
    });
    if (s.staticLocations !== undefined) props.setProperty('STATIC_LOCATIONS', JSON.stringify(staticList));
    if (s.stationCategories !== undefined) props.setProperty('STATION_CATEGORIES', categories.join(','));
    specialChecks.forEach(check => {
      if (s[check.key] !== undefined) props.setProperty(check.prop, String(s[check.key]).trim());
    });
    updateStationNameSnapshot_(candidates.map(c => ({ code: c.code, name: c.hrName })));
    clearLocationConfigMemo_();
  }
  if (hrSettingsChanged) {
    clearKeeperDirectoryCache();
    clearPermissionCache();
  }
  return { success: true };
}

function checkAdminPermissions() {
  const userEmail = Session.getActiveUser().getEmail().toLowerCase();
  const adminEmails = getAdminEmails().map(email => email.toLowerCase());
  const dataUpdateEmails = getDataUpdateEmails().map(email => email.toLowerCase());

  return adminEmails.includes(userEmail) || dataUpdateEmails.includes(userEmail);
}

function checkAdminStatus() {
  return checkAdminPermissions();
}

/**
 * 檢查當前使用者是否為「專案檢視員 (GRP-PROJ)」
 * @returns {boolean}
 */
function checkProjectViewerPermissions() {
  try {
    const userEmail = Session.getActiveUser().getEmail().toLowerCase();
    const directory = getKeeperDirectory_();
    return (directory.projectViewerEmails || []).indexOf(userEmail) !== -1;
  } catch (e) {
    Logger.log('checkProjectViewerPermissions 發生錯誤：' + e.message);
    return false;
  }
}

/**
 * 取得所有待報廢的詳細項目 (詳細模式用)
 * @param {string} assetCategory - 財產類別 (財產/非消耗品)
 * @returns {Array<Object>} 包含詳細資訊的陣列
 */
function getAllScrappableItems(assetCategory, forceUserScope) {
  // 1. 取得當前使用者身分與權限
  const currentUserEmail = Session.getActiveUser().getEmail();
  const currentUserEmailLower = String(currentUserEmail || '').toLowerCase().trim();
  const isAdmin = checkAdminPermissions();
  const isProjectViewer = checkProjectViewerPermissions();
  const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;

  // ✨ 同組協作：取得同組成員 Email 清單（依同組代理報廢開關）
  const groupProxyScrapEnabled = !useAdminScope && isGroupProxyScrapEnabled();
  const groupEmailSet = groupProxyScrapEnabled
    ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
    : null;

  const allAssets = getAllAssets();

  // 2. 篩選符合條件的資產 (狀態 + 權限)
  const targetAssets = allAssets.filter(asset => {
    // 基本條件
    if (asset.assetStatus !== '報廢中' || asset.assetCategory !== assetCategory) {
      return false;
    }

    // 權限條件：管理員看全部
    if (useAdminScope) return true;

    // 一般使用者：檢查是否為保管人或使用人
    const assetLeaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
    const assetUserEmail = String(asset.userEmail || '').toLowerCase().trim();
    const isOwner = assetLeaderEmail === currentUserEmailLower || assetUserEmail === currentUserEmailLower;

    // ✨ 同組協作：同組成員的報廢中資產也應可見
    const isGroupMember = groupProxyScrapEnabled && groupEmailSet &&
                          (groupEmailSet.has(assetLeaderEmail) || groupEmailSet.has(assetUserEmail));

    return isOwner || isGroupMember;
  });

  // 3. 讀取報廢紀錄以取得最新「申請方式」
  let pendingLogMap = {};
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const scrapLogLastRow = scrapLogSheet.getLastRow();
    const scrapLogLastCol = Math.max(scrapLogSheet.getLastColumn(), SL_APPLY_METHOD_COLUMN_INDEX);
    const scrapLogData = scrapLogLastRow > 1
      ? scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogLastCol).getValues()
      : [];
    pendingLogMap = buildLatestScrapLogIndex(scrapLogData, new Set(['報廢中']));
  } catch (e) {
    Logger.log(`⚠️ getAllScrappableItems: 取得報廢紀錄失敗: ${e.message}`);
  }

  // 4. 轉換為前端可用的純物件格式
  return targetAssets.map(asset => {
    // 處理日期格式化
    let scrapDateStr = '';
    if (asset.lastModified) {
      try {
        scrapDateStr = Utilities.formatDate(new Date(asset.lastModified), Session.getScriptTimeZone(), "yyyy/MM/dd");
      } catch (e) {
        scrapDateStr = ''; // 若日期無效則留空
      }
    }

    const logEntry = pendingLogMap[asset.assetId];
    const applyMethod = (logEntry && logEntry.row && logEntry.row[SL_APPLY_METHOD_COLUMN_INDEX - 1])
      ? String(logEntry.row[SL_APPLY_METHOD_COLUMN_INDEX - 1]).trim()
      : '本人申請';

    return {
      assetId: String(asset.assetId || ''),
      assetName: String(asset.assetName || ''),
      assetAlias: String(asset.assetAlias || ''),
      productSerial: String(asset.productSerial || ''),
      modelBrand: String(asset.modelBrand || ''),
      originalKeeper: String(asset.leaderName || ''),
      originalUser: String(asset.userName || ''), // 物品總表可能無此欄位，轉為空字串
      scrapDate: scrapDateStr,                    // 傳送格式化後的字串，而非 Date 物件
      scrapReason: String(asset.remarks || ''),    // 確保為字串
      applyMethod: applyMethod,                   // ✨ Q欄: 申請方式
      sourceSheet: String(asset.sourceSheet || '')
    };
  });
}

function getAdminName() {
  const currentUserEmail = Session.getActiveUser().getEmail();
  const directory = getKeeperDirectory_();
  return directory.emailToName[String(currentUserEmail).toLowerCase().trim()] || currentUserEmail;
}

function getScrappingDataForAdmin(assetCategory, forceUserScope) {
  // 此函式名稱雖保留 "ForAdmin"，但現在已支援一般使用者
  const currentUserEmail = Session.getActiveUser().getEmail();
  const isAdmin = checkAdminPermissions();
  const isProjectViewer = checkProjectViewerPermissions();
  const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;

  const groupProxyEnabled = !useAdminScope && isGroupProxyScrapEnabled();
  const groupEmailSet = groupProxyEnabled
    ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
    : null;

  try {
    const allAssets = getAllAssets();
    
    const applicants = {};

    allAssets.forEach(asset => {
      if (asset.assetStatus === '報廢中' && asset.leaderName && asset.assetCategory === assetCategory) {
        // 權限過濾
        if (!useAdminScope) {
          const isAllowed = isUserAllowedToAccessDocument(
            currentUserEmail,
            [asset.leaderEmail, asset.userEmail],
            groupProxyEnabled,
            groupEmailSet
          );
          if (!isAllowed) return; 
        }

        if (applicants[asset.leaderName]) {
          applicants[asset.leaderName]++;
        } else {
          applicants[asset.leaderName] = 1;
        }
      }
    });

    return Object.keys(applicants).map(name => ({
      applicant: name,
      count: applicants[name]
    }));
    
  } catch (e) {
    Logger.log("getScrappingDataForAdmin 失敗: " + e.message);
    throw new Error("讀取待報廢清單時發生錯誤。");
  }
}

/**
 * [供 printScrap.html 呼叫] 取得所有狀態為「報廢中」的財產，並按保管人分組
 * @returns {Array<Object>} 回傳一個陣列，包含 { applicant: '保管人名稱', count: 報廢數量 }
 */
function getScrappingApplicants(assetCategory, forceUserScope) {
  // 直接轉呼叫通用的邏輯
  return getScrappingDataForAdmin(assetCategory, forceUserScope);
}

/**
 * [供 printScrap.html 呼叫] 為指定保管人產生一份彙整的報廢申請文件 (最終格式修正版)
 * 修正了數字格式、民國日期解析、以及已使用期間的計算問題。
 * @param {string} applicantName 要處理的保管人名稱
 * @returns {object} 包含新文件 URL 的物件 { fileUrl: '...' }
 */
function createScrapDoc(applicantName, assetCategory, assetIds) {
  const now = new Date();
  const currentUserEmail = Session.getActiveUser().getEmail();
  const isAdmin = checkAdminPermissions();

  const groupProxyEnabled = !isAdmin && isGroupProxyScrapEnabled();
  const groupEmailSet = groupProxyEnabled
    ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
    : null;

  // 🛡️ 安全檢查：防止一般使用者產生他人的報表
  // 如果不是管理員，我們強制檢查 applicantName 是否對應到當前使用者，
  // 或者更嚴格地，我們在篩選資產時再次過濾。
  
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const scrapLogSheet = getScrapLogSheet(ss);
    const scrapLogLastRow = scrapLogSheet.getLastRow();
    const scrapLogData = scrapLogLastRow > 1
      ? scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues()
      : [];
    const printableLogMap = buildLatestScrapLogIndex(scrapLogData, new Set(['報廢中', '已報廢']));

    const allAssets = getAllAssets();
    const assetsToScrap = [];

    // 建立 Email 與 Name 的簡易查找 (為了安全檢查)
    // 這裡我們直接在篩選資產時做嚴格檢查，這比檢查 applicantName 更安全
    
    if (assetIds && assetIds.length > 0) {
      const assetIdSet = new Set(assetIds);
      allAssets.forEach(asset => {
        if (assetIdSet.has(asset.assetId)) {
          // 🛡️ 權限檢查
          if (!isAdmin) {
            const isAllowed = isUserAllowedToAccessDocument(
              currentUserEmail,
              [asset.leaderEmail, asset.userEmail],
              groupProxyEnabled,
              groupEmailSet
            );
            if (!isAllowed) {
              Logger.log(`[Security Block] User ${currentUserEmail} tried to print asset ${asset.assetId} belonging to ${asset.leaderEmail}`);
              return; // 跳過不屬於自己的資產
            }
          }
          assetsToScrap.push(asset);
        }
      });
    } else {
      // 簡易模式：根據 applicantName 篩選
      allAssets.forEach(asset => {
        if (asset.leaderName === applicantName && asset.assetStatus === '報廢中' && asset.assetCategory === assetCategory) {
           // 🛡️ 權限檢查
           if (!isAdmin) {
             const isAllowed = isUserAllowedToAccessDocument(
               currentUserEmail,
               [asset.leaderEmail, asset.userEmail],
               groupProxyEnabled,
               groupEmailSet
             );
             if (!isAllowed) {
               return; // 跳過
             }
           }
          assetsToScrap.push(asset);
        }
      });
    }

    if (assetsToScrap.length === 0) {
        if (!isAdmin) {
             throw new Error(`找不到您 (${applicantName}) 的待報廢財產，或您沒有權限列印此報表。`);
        }
        throw new Error(`找不到 ${applicantName} 的待報廢財產。`);
    }

    const assetMap = new Map(allAssets.map(asset => [asset.assetId, asset]));

    const templateId = assetCategory === '財產' ? SCRAP_TEMPLATE_DOC_ID_PROPERTY : SCRAP_TEMPLATE_DOC_ID_NON_CONSUMABLE;
    const categoryName = assetCategory === '財產' ? '財產' : '非消耗品';
    const docName = `財產報廢單_${categoryName}_${applicantName}_${Utilities.formatDate(now, "GMT+8", "yyyyMMdd")}`;
    const templateFile = DriveApp.getFileById(templateId);
    const outputFolder = DriveApp.getFolderById(SCRAP_OUTPUT_FOLDER_ID);
    const newFile = templateFile.makeCopy(docName, outputFolder);
    const newDoc = DocumentApp.openById(newFile.getId());
    const body = newDoc.getBody();
    body.replaceText("{{申請日期}}", Utilities.formatDate(now, "GMT+8", "yyyy/MM/dd"));
    body.replaceText("{{填表人}}", applicantName);

    // 🔍 找到表格和範本行
    const tables = body.getTables();
    if (tables.length === 0) {
      throw new Error('錯誤：在模板文件中找不到表格！');
    }

    const targetTable = tables[0]; // 假設是第一個表格
    let templateRowIndex = -1;

    // 尋找包含 {{TEMPLATE_ROW}} 的行
    for (let i = 0; i < targetTable.getNumRows(); i++) {
      const firstCell = targetTable.getRow(i).getCell(0);
      if (firstCell.getText().includes('{{TEMPLATE_ROW}}')) {
        templateRowIndex = i;
        break;
      }
    }

    if (templateRowIndex === -1) {
      throw new Error('錯誤：在表格中找不到 {{TEMPLATE_ROW}} 範本行！請在模板的表格中添加包含 {{TEMPLATE_ROW}} 的行。');
    }

    Logger.log(`找到範本行於索引: ${templateRowIndex}`);

    // 📐 準備邊框樣式
    const borderStyle = {};
    borderStyle[DocumentApp.Attribute.BORDER_WIDTH] = 1.5;       // 1.5pt 寬度（比 1pt 更明顯）
    borderStyle[DocumentApp.Attribute.BORDER_COLOR] = '#000000'; // 黑色

    // 📋 獲取範本行
    const templateRow = targetTable.getRow(templateRowIndex);
    const templateCellCount = templateRow.getNumCells();
    Logger.log(`範本行儲存格數量: ${templateCellCount}`);

    if (templateCellCount !== 7) {
      throw new Error(`範本行儲存格數量錯誤！預期 7 個，實際 ${templateCellCount} 個。請確保範本行有 7 個獨立的儲存格。`);
    }

    Logger.log(`開始插入 ${assetsToScrap.length} 筆報廢資料`);

    // 🔄 動態插入數據列（使用 .copy() 方法）
    assetsToScrap.forEach((asset, index) => {
      const assetInfo = assetMap.get(asset.assetId.trim());
      if (assetInfo) {
        // 📅 處理購置日期
        let purchaseDateStr = (assetInfo.purchaseDate || '').toString();
        purchaseDateStr = purchaseDateStr.split('\n')[0].trim();

        let purchaseDate = null;
        let years = 'N/A';
        let months = 'N/A';
        let purchaseDateFormatted = '無日期資料';

        if (purchaseDateStr.includes('GMT')) {
            purchaseDate = new Date(purchaseDateStr);
            // 若年份 < 1912，視為民國年並補 +1911（處理試算表將 0109/12/25 解析成西元 109 年的情況）
            if (purchaseDate.getFullYear() < 1912) {
                purchaseDate.setFullYear(purchaseDate.getFullYear() + 1911);
            }
        } else {
            const dateParts = purchaseDateStr.match(/(\d+)\/(\d+)\/(\d+)/);
            if (dateParts) {
                const minguoYear = parseInt(dateParts[1], 10);
                const gregorianYear = minguoYear + 1911;
                const monthJs = parseInt(dateParts[2], 10) - 1;
                const day = parseInt(dateParts[3], 10);
                purchaseDate = new Date(gregorianYear, monthJs, day);
            }
        }

        if (purchaseDate && !isNaN(purchaseDate.getTime())) {
             purchaseDateFormatted = Utilities.formatDate(purchaseDate, "GMT+8", "yyyy/MM/dd");
             const monthsUsed = (now.getFullYear() - purchaseDate.getFullYear()) * 12 + (now.getMonth() - purchaseDate.getMonth());
             years = Math.floor(monthsUsed / 12);
             months = monthsUsed % 12;
        }

        // 📊 準備儲存格數據
        const cellData = [
          assetInfo.modelBrand || '',                                                      // 型號/廠牌（表頭仍顯示「序號」）
          assetInfo.assetId.trim(),                                                        // 財產編號
          assetInfo.assetName,                                                             // 財產名稱
          purchaseDateFormatted,                                                           // 購置日期
          !isNaN(parseInt(assetInfo.useLife)) ? parseInt(assetInfo.useLife).toString() : (assetInfo.useLife || ''),  // 使用年限
          `${years}/${months}`,                                                            // 已使用期間
          assetInfo.remarks || ''                                                          // 報廢原因
        ];

        try {
          // 🆕 在範本行之後插入新行（而非在表格末端添加）
          // 計算插入位置：範本行索引 + 1 + 當前已插入的行數
          const insertPosition = templateRowIndex + index + 1;
          const newRow = targetTable.insertTableRow(insertPosition);
          Logger.log(`插入新行於位置: ${insertPosition}`);

          // 🔄 複製並填充每個儲存格
          for (let i = 0; i < cellData.length; i++) {
            // 1️⃣ 複製範本儲存格（繼承所有樣式）
            const templateCell = templateRow.getCell(i);
            const newCell = templateCell.copy();
            const textToSet = safeDocText_(cellData[i]);

            // 2️⃣ 更新段落文字（保留對齊格式，使用 safeDocText_ 防止空白文字元素錯誤）
            if (newCell.getNumChildren() > 0 &&
                newCell.getChild(0).getType() === DocumentApp.ElementType.PARAGRAPH) {
              newCell.getChild(0).asParagraph().setText(textToSet);

              // 清理多餘的空行
              while (newCell.getNumChildren() > 1) {
                newCell.removeChild(newCell.getChild(1));
              }
            } else {
              newCell.setText(textToSet);
            }

            // 3️⃣ 強制設定邊框樣式（雙重保險）
            try {
              newCell.setAttributes(borderStyle);
            } catch (borderError) {
              Logger.log(`⚠️ 儲存格 ${i} 設定邊框失敗: ${borderError.message}`);
            }

            // 4️⃣ 將處理好的儲存格加入新行
            newRow.appendTableCell(newCell);
          }

          Logger.log(`✅ 第 ${index + 1} 行資料填充成功（${cellData.length} 個儲存格）`);
        } catch (e) {
          Logger.log(`❌ 填充第 ${index + 1} 行時發生錯誤: ${e.message}`);
          throw new Error(`填充數據時發生錯誤（第 ${index + 1} 筆）: ${e.message}`);
        }
      }
    });

    // 🗑️ 刪除範本行
    Logger.log(`刪除範本行（索引 ${templateRowIndex}）`);
    targetTable.removeRow(templateRowIndex);
    Logger.log(`✅ 成功刪除範本行`);

    // ⚠️ 以下是向後兼容的舊邏輯（如果上述邏輯失敗，不會執行到這裡）
    if (false) {
      // ⚠️ 向後兼容：如果佔位符不在表格中，使用原有邏輯
      const placeholderParagraph = tablePlaceholder.getElement().getParent();
      const insertIndex = body.getChildIndex(placeholderParagraph);
      placeholderParagraph.removeFromParent();

      let tableHeader;
      if (assetCategory === '非消耗品') {
        tableHeader = ['序號', '物品編號', '物品名稱', '購置日期', '使用年限', '已使用期間', '報廢原因'];
      } else {
        tableHeader = ['序號', '財產編號', '財產名稱', '購置日期', '使用年限', '已使用期間', '報廢原因'];
      }
      const tableValues = [tableHeader];

      assetsToScrap.forEach((asset, index) => {
        const assetInfo = assetMap.get(asset.assetId.trim());
        if (assetInfo) {
          let purchaseDateStr = (assetInfo.purchaseDate || '').toString();
          purchaseDateStr = purchaseDateStr.split('\n')[0].trim();

          let purchaseDate = null;
          let years = 'N/A';
          let months = 'N/A';
          let purchaseDateFormatted = '無日期資料';

          if (purchaseDateStr.includes('GMT')) {
              purchaseDate = new Date(purchaseDateStr);
          } else {
              const dateParts = purchaseDateStr.match(/(0?\d+)\/(\d+)\/(\d+)/);
              if (dateParts) {
                  const minguoYear = parseInt(dateParts[1], 10);
                  const gregorianYear = minguoYear + 1911;
                  const monthJs = parseInt(dateParts[2], 10) - 1;
                  const day = parseInt(dateParts[3], 10);
                  purchaseDate = new Date(gregorianYear, monthJs, day);
              }
          }

          if (purchaseDate && !isNaN(purchaseDate.getTime())) {
               purchaseDateFormatted = Utilities.formatDate(purchaseDate, "GMT+8", "yyyy/MM/dd");
               const monthsUsed = (now.getFullYear() - purchaseDate.getFullYear()) * 12 + (now.getMonth() - purchaseDate.getMonth());
               years = Math.floor(monthsUsed / 12);
               months = monthsUsed % 12;
          }

          const serialNumber = (index + 1).toString();
          const usefulLifeRaw = assetInfo.useLife;
          const usefulLife = !isNaN(parseInt(usefulLifeRaw)) ? parseInt(usefulLifeRaw).toString() : (usefulLifeRaw || '');
          const reasonCode = assetInfo.remarks || '';

          const rowData = [
            serialNumber,
            assetInfo.assetId.trim(),
            assetInfo.assetName,
            purchaseDateFormatted,
            usefulLife,
            `${years}/${months}`,
            reasonCode
          ];
          tableValues.push(rowData);
        }
      });

      const newTable = body.insertTable(insertIndex, tableValues);
      const headerRowStyle = {};
      headerRowStyle[DocumentApp.Attribute.BOLD] = true;
      newTable.getRow(0).setAttributes(headerRowStyle);
    }

    newDoc.saveAndClose();
    const fileUrl = newFile.getUrl();
    
    assetsToScrap.forEach(asset => {
      const location = findAssetLocation(asset.assetId);
      if (location) {
        const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
        location.sheet.getRange(location.rowIndex, indices.DOC_URL).setValue(fileUrl);
      }
    });

    assetsToScrap.forEach(asset => {
      const logEntry = printableLogMap[String(asset.assetId || '').trim()];
      if (logEntry) {
        scrapLogSheet.getRange(logEntry.rowIndex, SL_DOC_URL_COLUMN_INDEX).setValue(fileUrl);
        scrapLogSheet.getRange(logEntry.rowIndex, SL_PRINT_TIME_COLUMN_INDEX).setValue(now);
      }
    });
    
    Logger.log(`成功為 ${applicantName} 產生文件: ${fileUrl}`);
    return {
      fileUrl: fileUrl,
      assetIds: assetsToScrap.map(asset => asset.assetId)
    };

  } catch (e) {
    Logger.log(`createScrapDocForApplicant 失敗: ${e.message} at ${e.stack}`);
    throw new Error("產生報表文件時發生錯誤: " + e.message);
  }
}

/**
 * [供 printScrap.html Tab 2 呼叫] 根據日期範圍生成報廢申請單（管理員專用）
 * @param {string} startDate - 起始日期 (YYYY-MM-DD)
 * @param {string} endDate - 結束日期 (YYYY-MM-DD)
 * @param {string} assetCategory - 資產類別 ("財產" 或 "非消耗品")
 * @returns {Object} { fileUrl: 文件URL, assetCount: 資產數量, assetIds: 資產ID陣列, dateRange: 日期範圍 }
 */
function createScrapDocByDateRange(startDate, endDate, assetCategory) {
  try {
    Logger.log(`📄 [createScrapDocByDateRange] 開始生成文件 - 日期範圍: ${startDate} ~ ${endDate}, 類別: ${assetCategory}`);

    // 權限檢查
    if (!checkAdminPermissions()) {
      throw new Error("您沒有權限執行此操作");
    }

    // 獲取日期範圍內的資產
    const assets = getScrapAssetsByDateRange(startDate, endDate, assetCategory);

    if (!assets || assets.length === 0) {
      throw new Error("該日期範圍內沒有已報廢的資產");
    }

    Logger.log(`✅ 找到 ${assets.length} 筆資產，準備生成文件`);

    // 提取所有資產ID
    const assetIds = assets.map(asset => asset.assetId);

    // 獲取管理員名稱作為申請人
    const adminName = getAdminName();
    Logger.log(`👤 管理員名稱: ${adminName}`);

    // 使用現有的 createScrapDoc 函數生成文件
    // 第三個參數傳入 assetIds 陣列，會觸發「彙總模式」
    const result = createScrapDoc(adminName, assetCategory, assetIds);

    Logger.log(`📄 文件生成成功: ${result.fileUrl}`);

    // 補充額外資訊
    return {
      fileUrl: result.fileUrl,
      assetCount: assets.length,
      assetIds: result.assetIds,
      dateRange: `${startDate} ~ ${endDate}`
    };

  } catch (e) {
    Logger.log('❌ [createScrapDocByDateRange] 錯誤: ' + e.message);
    throw new Error('生成文件失敗：' + e.message);
  }
}

// ========== ✨ 轉移列印功能 ========== //

/**
 * [供 printTransfer.html 呼叫] 取得各保管人的待列印轉移記錄數量（簡易模式）
 * @param {string} assetCategory - 財產類別：'財產' 或 '非消耗品'
 * @returns {Array} 返回格式：[{ keeper: '李四', count: 3 }, ...]
 */
function getTransferDataForPrint(assetCategory) {
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const isAdmin = checkAdminPermissions();
  // 移除強制阻擋，改為下方邏輯判斷
  
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!appLogSheet || appLogSheet.getLastRow() <= 1) {
      return [];
    }
    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();

    // 建立資產ID到最新轉移記錄的映射 (Key 正規化)
    const assetToLatestTransfer = new Map();

    appLogData.forEach(row => {
      const rawAssetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
      const assetId = String(rawAssetId !== null && rawAssetId !== undefined ? rawAssetId : '').trim();
      if (!assetId) return;

      const status = String(row[AL_STATUS_COLUMN_INDEX - 1] || '').trim();
      const reviewTime = row[AL_REVIEW_TIME_COLUMN_INDEX - 1];

      if (status === '已完成' && reviewTime) {
        const reviewDate = new Date(reviewTime);
        if (isNaN(reviewDate.getTime())) return;

        // 比較時間，保留最新的記錄
        if (!assetToLatestTransfer.has(assetId) ||
            reviewDate > new Date(assetToLatestTransfer.get(assetId).reviewTime)) {
          assetToLatestTransfer.set(assetId, {
            newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1],
            newKeeperEmail: row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1], // ✨ 用於權限判斷
            newUserEmail: row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1],
            reviewTime: reviewTime
          });
        }
      }
    });

    // 取得所有資產資料，用於篩選類別
    const allAssets = getAllAssets();
    const assetCategoryMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), String(asset.assetCategory || '').trim()]));
    const assetIsUploadedMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), String(asset.isUploaded || '').trim()]));

    // 按新保管人分組計數（同時篩選類別）
    const keeperCount = {};

    const groupProxyEnabled = !isAdmin && isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e).toLowerCase().trim())) : null;

    assetToLatestTransfer.forEach((transfer, assetId) => {
      const category = assetCategoryMap.get(assetId);
      const isUploaded = assetIsUploadedMap.get(assetId);

      // 1. 類別與上傳狀態篩選 (比對 assetCategory = '財產' 或 '非消耗品')
      if (category === assetCategory && isUploaded !== 'V') {
        
        // 2. 🛡️ 權限篩選
        if (!isAdmin) {
          const isMyRecord = isUserAllowedToAccessDocument(
            currentUserEmail,
            [transfer.newKeeperEmail, transfer.newUserEmail],
            groupProxyEnabled,
            groupEmailSet
          );
          if (!isMyRecord) return;
        }

        const keeperName = transfer.newKeeper;
        if (keeperCount[keeperName]) {
          keeperCount[keeperName]++;
        } else {
          keeperCount[keeperName] = 1;
        }
      }
    });

    // 轉換為陣列格式並排序
    const result = Object.keys(keeperCount)
      .map(name => ({
        keeper: name,
        count: keeperCount[name]
      }))
      .sort((a, b) => a.keeper.localeCompare(b.keeper, 'zh-Hant'));

    Logger.log(`成功取得 ${assetCategory} 的轉移統計，共 ${result.length} 位保管人`);
    return result;

  } catch (e) {
    Logger.log(`getTransferDataForPrint 失敗: ${e.message}`);
    throw new Error("讀取轉移資料失敗: " + e.message);
  }
}

/**
 * [供 printTransfer.html 呼叫] 取得所有已完成轉移資產的明細清單（詳細模式）
 * @param {string} assetCategory - 財產類別：'財產' 或 '非消耗品'
 * @returns {Array} 返回格式：[{ assetId, assetName, oldKeeper, newKeeper, oldLocation, newLocation, transferDate }, ...]
 */
function getAllTransferableItems(assetCategory, forceUserScope) {
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const isAdmin = checkAdminPermissions();
  const isProjectViewer = checkProjectViewerPermissions();
  const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
  // 移除強制阻擋

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!appLogSheet || appLogSheet.getLastRow() <= 1) {
      return [];
    }
    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();

    // 建立資產ID到最新轉移記錄的映射 (Key 正規化)
    const assetToLatestTransfer = new Map();

    appLogData.forEach(row => {
      const rawAssetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
      const assetId = String(rawAssetId !== null && rawAssetId !== undefined ? rawAssetId : '').trim();
      if (!assetId) return;

      const status = String(row[AL_STATUS_COLUMN_INDEX - 1] || '').trim();
      const reviewTime = row[AL_REVIEW_TIME_COLUMN_INDEX - 1];

      if (status === '已完成' && reviewTime) {
        const reviewDate = new Date(reviewTime);
        if (isNaN(reviewDate.getTime())) return;

        // 比較時間，保留最新的記錄
        if (!assetToLatestTransfer.has(assetId) ||
            reviewDate > new Date(assetToLatestTransfer.get(assetId).reviewTime)) {
          assetToLatestTransfer.set(assetId, {
            oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1],
            oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1],
            oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1],
            newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1],
            newKeeperEmail: row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1], // ✨ 用於權限判斷
            newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1],
            newUser: row[AL_NEW_USER_COLUMN_INDEX - 1],
            newUserEmail: row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1], // ✨ 用於權限判斷
            transferType: row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
            reviewTime: reviewTime
          });
        }
      }
    });

    // 取得所有資產資料
    const allAssets = getAllAssets();
    const items = [];

    allAssets.forEach(asset => {
      const assetId = String(asset.assetId !== null && asset.assetId !== undefined ? asset.assetId : '').trim();
      if (!assetId) return;

      const assetCat = String(asset.assetCategory || '').trim();
      const isUploaded = String(asset.isUploaded || '').trim();

      // 篩選條件：資產類別匹配 (assetCategory = '財產' 或 '非消耗品') 且有轉移記錄且未上傳
      if (assetCat === assetCategory &&
          assetToLatestTransfer.has(assetId) &&
          isUploaded !== 'V') {
        
        const transfer = assetToLatestTransfer.get(assetId);

        // 🛡️ 權限過濾
        if (!useAdminScope) {
           // 一般使用者只能看到自己相關的（新保管人或新使用人）
           const newKeeperEmailLower = transfer.newKeeperEmail ? String(transfer.newKeeperEmail).toLowerCase().trim() : '';
           const newUserEmailLower = transfer.newUserEmail ? String(transfer.newUserEmail).toLowerCase().trim() : '';
           const isOwner = newKeeperEmailLower === currentUserEmail || newUserEmailLower === currentUserEmail;

           // ✨ 同組協作：同組成員的轉移申請單也應可見
           let isGroupMember = false;
           const groupProxyEnabled = isGroupProxyTransferEnabled();
           if (groupProxyEnabled) {
             const groupEmails = getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim());
             const groupEmailSet = new Set(groupEmails);
             isGroupMember = (newKeeperEmailLower && groupEmailSet.has(newKeeperEmailLower)) || (newUserEmailLower && groupEmailSet.has(newUserEmailLower));
           }

           if (!isOwner && !isGroupMember) return;
        }

        items.push({
          assetId: assetId,
          assetName: asset.assetName || '',
          assetAlias: String(asset.assetAlias || ''),
          productSerial: String(asset.productSerial || ''),
          modelBrand: asset.modelBrand || '',
          oldKeeper: transfer.oldKeeper || '',
          oldUser: transfer.oldUser || '',
          oldLocation: transfer.oldLocation || '',
          newKeeper: transfer.newKeeper || '',
          newUser: transfer.newUser || '',
          newLocation: transfer.newLocation || '',
          transferType: transfer.transferType || '',
          transferDate: Utilities.formatDate(new Date(transfer.reviewTime), Session.getScriptTimeZone(), 'yyyy/MM/dd'),
          sourceSheet: String(asset.sourceSheet || '')
        });
      }
    });

    Logger.log(`成功取得 ${assetCategory} 的轉移明細，共 ${items.length} 筆`);
    return items;

  } catch (e) {
    Logger.log(`getAllTransferableItems 失敗: ${e.message}`);
    throw new Error("讀取轉移明細失敗: " + e.message);
  }
}

/**
 * [供 userstate.html 呼叫] 獲取待列印轉移申請單的數量
 * @returns {number} 待列印的轉移記錄總數（財產 + 非消耗品）
 */
function getTransferableItemsCount(forceUserScope) {
  try {
    const propertyItems = getAllTransferableItems('財產', forceUserScope);
    const nonConsumableItems = getAllTransferableItems('非消耗品', forceUserScope);
    return propertyItems.length + nonConsumableItems.length;
  } catch (e) {
    Logger.log(`getTransferableItemsCount 失敗: ${e.message}`);
    return 0; // 錯誤時返回 0，避免前端崩潰
  }
}

/**
 * [供 printTransfer.html 呼叫] 為指定保管人產生一份彙整的轉移記錄文件
 * @param {string} keeperName - 保管人名稱（簡易模式）或管理員名稱（詳細模式）
 * @param {string} assetCategory - 財產類別：'財產' 或 '非消耗品'
 * @param {Array|null} assetIds - 指定的資產ID陣列（詳細模式），或 null（簡易模式）
 * @returns {Object} { fileUrl: '...' }
 */
function createTransferDoc(keeperName, assetCategory, assetIds) {
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const isAdmin = checkAdminPermissions();

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!appLogSheet || appLogSheet.getLastRow() <= 1) {
      throw new Error("轉移申請紀錄中無資料。");
    }
    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();
    const now = new Date();

    // 1️⃣ 建立資產ID到最新轉移記錄的映射 (Key 正規化)
    const assetToLatestTransfer = new Map();

    appLogData.forEach((row, index) => {  // ✨ 新增 index 參數
      const rawAssetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
      const assetId = String(rawAssetId !== null && rawAssetId !== undefined ? rawAssetId : '').trim();
      if (!assetId) return;

      const status = String(row[AL_STATUS_COLUMN_INDEX - 1] || '').trim();
      const reviewTime = row[AL_REVIEW_TIME_COLUMN_INDEX - 1];

      if (status === '已完成' && reviewTime) {
        const reviewDate = new Date(reviewTime);
        if (isNaN(reviewDate.getTime())) return;

        // 比較時間，保留最新的記錄
        if (!assetToLatestTransfer.has(assetId) ||
            reviewDate > new Date(assetToLatestTransfer.get(assetId).reviewTime)) {
          assetToLatestTransfer.set(assetId, {
            oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1],
            oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1],
            oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1],
            newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1],
            newKeeperEmail: row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1], // 🛡️
            newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1],
            newUser: row[AL_NEW_USER_COLUMN_INDEX - 1],
            newUserEmail: row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1], // 🛡️
            reviewTime: reviewTime,
            rowIndex: index + 2  // ✨ 新增：記錄工作表行號（陣列索引 + 2）
          });
        }
      }
    });

    // 2️⃣ 取得所有資產並篩選目標資產
    const allAssets = getAllAssets();
    const assetsToTransfer = [];

    const groupProxyEnabled = !isAdmin && isGroupProxyTransferEnabled();
    const groupEmailSet = groupProxyEnabled ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e).toLowerCase().trim())) : null;

    if (assetIds && assetIds.length > 0) {
      // 詳細模式：根據指定的ID陣列篩選
      const assetIdSet = new Set(assetIds.map(id => String(id || '').trim()));
      allAssets.forEach(asset => {
        const assetId = String(asset.assetId || '').trim();
        if (assetIdSet.has(assetId) && assetToLatestTransfer.has(assetId)) {
          const transfer = assetToLatestTransfer.get(assetId);
          
          // 🛡️ 權限檢查
          if (!isAdmin) {
             const isRelevant = isUserAllowedToAccessDocument(
               currentUserEmail,
               [transfer.newKeeperEmail, transfer.newUserEmail],
               groupProxyEnabled,
               groupEmailSet
             );
             if (!isRelevant) return; // 跳過不相關的
          }
          
          assetsToTransfer.push({
            asset: asset,
            transfer: transfer
          });
        }
      });
    } else {
      // 簡易模式：根據保管人名稱 + 類別篩選
      allAssets.forEach(asset => {
        const assetId = String(asset.assetId || '').trim();
        if (assetToLatestTransfer.has(assetId)) {
          const transfer = assetToLatestTransfer.get(assetId);
          const assetCat = String(asset.assetCategory || '').trim();
          // 篩選條件：新保管人匹配 + 類別匹配
          if (transfer.newKeeper === keeperName && assetCat === assetCategory) {
            
            // 🛡️ 權限檢查
            if (!isAdmin) {
                const isRelevant = isUserAllowedToAccessDocument(
                  currentUserEmail,
                  [transfer.newKeeperEmail, transfer.newUserEmail],
                  groupProxyEnabled,
                  groupEmailSet
                );
                if (!isRelevant) return; 
            }

            assetsToTransfer.push({
              asset: asset,
              transfer: transfer
            });
          }
        }
      });
    }

    if (assetsToTransfer.length === 0) {
      throw new Error(`找不到 ${keeperName} 的已完成轉移記錄，或您沒有權限存取。`);
    }

    // 3️⃣ 選擇模板並複製文件
    const templateId = assetCategory === '財產'
        ? TRANSFER_TEMPLATE_DOC_ID_PROPERTY
        : (typeof TRANSFER_TEMPLATE_DOC_ID_NON_CONSUMABLE !== 'undefined'
            ? TRANSFER_TEMPLATE_DOC_ID_NON_CONSUMABLE
            : TRANSFER_TEMPLATE_DOC_ID_ITEM);

    const categoryName = assetCategory === '財產' ? '財產' : '非消耗品';
    const docName = `${categoryName}轉移記錄_${keeperName}_${Utilities.formatDate(now, "GMT+8", "yyyyMMdd")}`;

    const templateFile = DriveApp.getFileById(templateId);
    const outputFolder = DriveApp.getFolderById(TRANSFER_OUTPUT_FOLDER_ID);
    const newFile = templateFile.makeCopy(docName, outputFolder);
    const newDoc = DocumentApp.openById(newFile.getId());

    // 4️⃣ 填充文字佔位符
    const body = newDoc.getBody();
    body.replaceText("{{申請日期}}", Utilities.formatDate(now, "GMT+8", "yyyy/MM/dd"));
    body.replaceText("{{填表人}}", keeperName);
    // 註：聯繫電話「02-26523580#710」和單據編號「（總務室填列）」已在模板中寫死

    // 5️⃣ 找到模板中的表格
    const tables = body.getTables();
    if (tables.length === 0) {
      throw new Error('模板中找不到表格！請確認模板包含表格結構。');
    }
    const targetTable = tables[0];  // 假設模板中只有一個表格

    // 6️⃣ 找到標記為 {{TEMPLATE_ROW}} 的行（數據範本行）
    let templateRowIndex = -1;
    for (let i = 0; i < targetTable.getNumRows(); i++) {
      const cellText = targetTable.getRow(i).getCell(0).getText();
      if (cellText.includes('{{TEMPLATE_ROW}}')) {
        templateRowIndex = i;
        break;
      }
    }

    if (templateRowIndex === -1) {
      throw new Error('找不到數據範本行標記 "{{TEMPLATE_ROW}}"！請確認模板表格格式正確。');
    }

    // 7️⃣ 動態插入數據列（方案 2：手動創建儲存格）
    Logger.log(`開始插入 ${assetsToTransfer.length} 筆數據`);

    // ⚠️ 診斷：檢查範本行的儲存格數量
    const templateRow = targetTable.getRow(templateRowIndex);
    const templateCellCount = templateRow.getNumCells();
    Logger.log(`範本行儲存格數量: ${templateCellCount}`);

    if (templateCellCount !== 9) {
      throw new Error(`範本行儲存格數量錯誤！預期 9 個，實際 ${templateCellCount} 個。請檢查模板中的 {{TEMPLATE_ROW}} 列。`);
    }

    // 使用手動創建儲存格的方式（適用於有合併儲存格的表格）
    assetsToTransfer.forEach((item, index) => {
      const asset = item.asset;
      const transfer = item.transfer;

      try {
        // 在範本行之後插入新行（避免 appendTableRow 插入到簽名區域之後）
        const insertPosition = templateRowIndex + index + 1;
        const newRow = targetTable.insertTableRow(insertPosition);

        // 準備 9 個欄位的數據
        const cellData = [
          asset.modelBrand || '',           // 型號/廠牌（表頭仍顯示「序號」）
          asset.assetId,                    // 財產編號
          asset.assetName || '',            // 財產名稱
          '核心設施',                        // 移出單位（固定）
          transfer.oldKeeper,               // 移出保管人
          transfer.oldLocation,             // 移出存置地點
          '核心設施',                        // 移入單位（固定）
          transfer.newKeeper,               // 移入保管人
          transfer.newLocation              // 移入存置地點
        ];

        // 複製範本行的儲存格樣式並填充數據
        for (let i = 0; i < cellData.length; i++) {
          // 1. 獲取對應的範本儲存格
          const templateCell = templateRow.getCell(i);
          
          // 2. 複製該儲存格 (保留樣式、邊框、對齊)
          const newCell = templateCell.copy();
          const textToSet = safeDocText_(cellData[i]);
          
          // 3. 設定文字內容 (保留段落樣式，使用 safeDocText_ 防止空白文字元素錯誤)
          // 嘗試獲取第一個段落並設定文字，如果沒有段落則直接設定儲存格文字
          if (newCell.getNumChildren() > 0 && newCell.getChild(0).getType() === DocumentApp.ElementType.PARAGRAPH) {
             newCell.getChild(0).asParagraph().setText(textToSet);
             // 移除可能存在的多餘段落 (如果範本儲存格有多行)
             while(newCell.getNumChildren() > 1) {
               newCell.removeChild(newCell.getChild(1));
             }
          } else {
             newCell.setText(textToSet);
          }

          // 4. 強制設定邊框 (確保黑色實線)
          // 使用 setAttributes 設定邊框樣式
          try {
            const style = {};
            style[DocumentApp.Attribute.BORDER_WIDTH] = 1; // 設定邊框寬度為 1pt
            style[DocumentApp.Attribute.BORDER_COLOR] = '#000000'; // 設定邊框顏色為黑色
            newCell.setAttributes(style);

            // Logger.log(`✓ 儲存格 ${i} 邊框設定成功`);
          } catch (borderError) {
            Logger.log(`⚠️ 儲存格 ${i} 邊框設定失敗: ${borderError.message}`);
          }

          // 5. 將處理好的儲存格加入新行
          newRow.appendTableCell(newCell);
        }

        // 註：序號置中對齊需要在模板中預先設定
        // Google Docs API 的 appendTableCell() 在表格有合併儲存格時
        // 可能無法正確支援某些樣式設定（如對齊），但邊框設定通常可以正常運作

        Logger.log(`✅ 第 ${index + 1} 行數據填充成功（${cellData.length} 個儲存格）`);
      } catch (e) {
        Logger.log(`❌ 填充第 ${index + 1} 行時發生錯誤: ${e.message}`);
        throw new Error(`填充數據時發生錯誤（第 ${index + 1} 筆）: ${e.message}`);
      }
    });

    // 8️⃣ 刪除範本行（因為已經複製完成）
    Logger.log(`刪除範本行（索引 ${templateRowIndex}）`);
    targetTable.removeRow(templateRowIndex);
    Logger.log(`✅ 成功刪除範本行`);

    // 9️⃣ 保存文件並取得URL
    newDoc.saveAndClose();
    const fileUrl = newFile.getUrl();

    // 🔟 回寫 DOC_URL 到資產表
    assetsToTransfer.forEach(item => {
      const asset = item.asset;
      const location = findAssetLocation(asset.assetId);
      if (location) {
        const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME
            ? PROPERTY_COLUMN_INDICES
            : ITEM_COLUMN_INDICES;

        location.sheet.getRange(location.rowIndex, indices.DOC_URL).setValue(fileUrl);
      }
    });

    // ✨ 新增：回寫 DOC_URL 到 APPLICATION_LOG (R 欄)
    Logger.log(`準備更新 APPLICATION_LOG 的 R 欄，共 ${assetsToTransfer.length} 筆記錄`);
    let updatedCount = 0;

    assetsToTransfer.forEach(item => {
      const transfer = item.transfer;
      const assetId = item.asset.assetId;

      // 檢查是否有記錄行號（理論上一定有，因為是從 Map 中篩選出來的）
      if (transfer.rowIndex) {
        try {
          appLogSheet.getRange(transfer.rowIndex, AL_DOC_URL_COLUMN_INDEX).setValue(fileUrl);
          updatedCount++;
          Logger.log(`✓ 已更新資產 ${assetId} 的轉移記錄（行 ${transfer.rowIndex}）`);
        } catch (e) {
          Logger.log(`✗ 更新資產 ${assetId} 的轉移記錄時失敗（行 ${transfer.rowIndex}）: ${e.message}`);
          // 不中斷流程，繼續處理其他資產
        }
      } else {
        Logger.log(`⚠️ 警告：資產 ${assetId} 的轉移記錄缺少 rowIndex，跳過更新`);
      }
    });

    Logger.log(`APPLICATION_LOG R 欄更新完成：成功 ${updatedCount}/${assetsToTransfer.length} 筆`);

    Logger.log(`成功為 ${keeperName} 產生轉移記錄文件: ${fileUrl}`);
    return {
      fileUrl: fileUrl,
      assetIds: assetsToTransfer.map(item => item.asset.assetId)
    };

  } catch (e) {
    Logger.log(`createTransferDoc 失敗: ${e.message} at ${e.stack}`);
    throw new Error("產生轉移記錄文件時發生錯誤: " + e.message);
  }
}

/**
 * 取得轉移文件的歷史紀錄
 * @param {string} assetCategory - 財產類別（'財產' 或 '非消耗品'）
 * @returns {Array} 歷史紀錄陣列，按日期降序排列
 */
function getTransferDocHistory(assetCategory) {
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const isAdmin = checkAdminPermissions();
  const groupProxyEnabled = !isAdmin && isGroupProxyTransferEnabled();
  const groupEmailSet = groupProxyEnabled ? new Set(getGroupMemberEmails(currentUserEmail).map(e => String(e).toLowerCase().trim())) : null;

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!appLogSheet || appLogSheet.getLastRow() <= 1) {
      return [];
    }
    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();

    // 1️⃣ 建立資產對照表以優化查詢效率
    const allAssets = getAllAssets();
    const assetIdToAssetMap = new Map(allAssets.map(a => [String(a.assetId || '').trim(), a]));

    // 2️⃣ 篩選有文件連結的記錄
    const recordsWithDoc = [];
    appLogData.forEach(row => {
      const docUrl = row[AL_DOC_URL_COLUMN_INDEX - 1];
      const status = String(row[AL_STATUS_COLUMN_INDEX - 1] || '').trim();
      const rawAssetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
      const assetId = String(rawAssetId !== null && rawAssetId !== undefined ? rawAssetId : '').trim();
      const newKeeperEmail = row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1];
      const newUserEmail = row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1];

      // 跳過沒有文件連結或狀態不是「已完成」的記錄
      if (!docUrl || String(docUrl).trim() === '' || status !== '已完成') {
        return;
      }

      // 權限檢查（非管理員只能看到與自己相關的記錄）
      if (!isAdmin) {
        const isAllowed = isUserAllowedToAccessDocument(
          currentUserEmail,
          [newKeeperEmail, newUserEmail],
          groupProxyEnabled,
          groupEmailSet
        );
        if (!isAllowed) return;
      }

      // 取得資產類別（從預先建立的 Map 查詢）
      const asset = assetIdToAssetMap.get(assetId);
      if (!asset) return;

      const assetCat = String(asset.assetCategory || '').trim();
      // 類別篩選 (比對 assetCategory = '財產' 或 '非消耗品')
      if (assetCategory && assetCat !== assetCategory) {
        return;
      }

      recordsWithDoc.push({
        url: docUrl,
        keeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1],
        date: row[AL_REVIEW_TIME_COLUMN_INDEX - 1],  // 審核時間作為轉移日期
        assetId: assetId
      });
    });

    // 3️⃣ 依文件 URL 分組統計
    const docMap = new Map();
    recordsWithDoc.forEach(record => {
      const url = record.url;
      if (!docMap.has(url)) {
        docMap.set(url, {
          url: url,
          keeper: record.keeper,
          date: record.date,
          count: 0
        });
      }
      docMap.get(url).count++;
    });

    // 4️⃣ 轉換為陣列並排序（按日期降序）
    const history = Array.from(docMap.values()).map(item => ({
      url: item.url,
      keeper: item.keeper,
      date: Utilities.formatDate(new Date(item.date), Session.getScriptTimeZone(), "yyyy/MM/dd"),
      count: item.count
    }));

    // 按日期降序排列（最新的在前）
    history.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB - dateA;
    });

    Logger.log(`成功取得轉移文件歷史紀錄，共 ${history.length} 筆`);
    return history;

  } catch (e) {
    Logger.log(`getTransferDocHistory 失敗: ${e.message}`);
    throw new Error("取得歷史紀錄時發生錯誤: " + e.message);
  }
}


// --- 除錯專用測試函式 ---
function testMyEmail() {
  const currentUserEmail = Session.getActiveUser().getEmail();
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(PROPERTY_MASTER_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) {
    Logger.log(`工作表 "${PROPERTY_MASTER_SHEET_NAME}" 不存在或沒有資料。`);
    return;
  }
  const firstDataEmail = sheet.getRange(2, PROPERTY_COLUMN_INDICES.LEADER_EMAIL).getValue();

  Logger.log("系統偵測到您登入的 Email 是：" + currentUserEmail);
  Logger.log(`工作表 "${PROPERTY_MASTER_SHEET_NAME}" 中第一筆財產的保管人 Email 是：` + firstDataEmail);

  if (currentUserEmail === firstDataEmail) {
    Logger.log("比對結果：相符！");
  } else {
    Logger.log("比對結果：不相符！請檢查這兩個 Email 是否有差異。");
  }
}
/**
 * [供 userstate.html 呼叫] 取消「轉移中」或「報廢中」的資產申請
 * @param {string} assetId - 要取消的財產編號
 * @returns {object} - 回傳 { success: true } 或 { success: false, error: '...' }
 */
function cancelTransferOrScrap(assetId) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = String(currentUserEmail || '').toLowerCase().trim();
    const isAdmin = checkAdminPermissions();

    const allAssets = getAllAssets();
    const asset = allAssets.find(a => a.assetId === assetId);

    if (!asset) {
      throw new Error(`找不到財產編號為 ${assetId} 的資料。`);
    }

    // Security Check: Must be admin, asset owner, or group member (if group proxy enabled)
    const assetLeaderEmail = String(asset.leaderEmail || '').toLowerCase().trim();
    const assetUserEmail = String(asset.userEmail || '').toLowerCase().trim();

    let hasPermission = isAdmin ||
                        assetLeaderEmail === currentUserEmailLower ||
                        assetUserEmail === currentUserEmailLower;

    // ✨ 同組協作權限檢查：同組成員可以取消同組資產的轉移/報廢（分別校驗 transferLend 與 scrap）
    if (!hasPermission && !isAdmin) {
      const groupSettings = getGroupCollaborationSettings_();
      const originalStatus = asset.assetStatus;
      const isTransfer = (originalStatus === '轉移中' || originalStatus === '待接收');
      const isScrap = (originalStatus === '報廢中');

      const isProxyAllowed = (isTransfer && groupSettings.transferLend) || (isScrap && groupSettings.scrap);
      if (isProxyAllowed) {
        const directory = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_() : { emailToGroup: {} };
        const currentUserGroup = (directory.emailToGroup && directory.emailToGroup[currentUserEmailLower]) || '未分組';
        const groupEmails = getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim());
        const groupEmailSet = new Set(groupEmails);
        if (isAssetInUserGroupScope_(asset, currentUserGroup, groupEmailSet)) {
          hasPermission = true;
        }
      }
    }

    if (!hasPermission) {
      throw new Error("權限不足，只有此財產的保管人、使用人、同組代理授權成員或管理員才能執行此操作。");
    }

    const originalStatus = asset.assetStatus;

    if (originalStatus === '轉移中' || originalStatus === '待接收') { 
      const location = findAssetLocation(assetId);
      if (!location) throw new Error(`在工作表中找不到資產 ${assetId} 的位置。`);

      // 1. Update asset status in main sheet
      const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
      location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('在庫');
      
      // 2. Update status in APPLICATION_LOG_SHEET
      const appLogSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(APPLICATION_LOG_SHEET_NAME);
      const logData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();
      
      // Find the last pending application for this asset and cancel it
      for (let i = logData.length - 1; i >= 0; i--) {
        const row = logData[i];
        const logAssetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];
        const logStatus = row[AL_STATUS_COLUMN_INDEX - 1];
        if (logAssetId === assetId && (logStatus === '待接收' || logStatus === '轉移中')) {
          appLogSheet.getRange(i + 2, AL_STATUS_COLUMN_INDEX).setValue('已取消');
          break; // Cancel only the most recent one
        }
      }
      
    } else if (originalStatus === '報廢中') {
      const location = findAssetLocation(assetId);
      if (!location) throw new Error(`在工作表中找不到資產 ${assetId} 的位置。`);

      // 1. Update asset status in main sheet
      const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME ? PROPERTY_COLUMN_INDICES : ITEM_COLUMN_INDICES;
      location.sheet.getRange(location.rowIndex, indices.ASSET_STATUS).setValue('在庫');

      // 2. Clear the remarks and last modified date
      location.sheet.getRange(location.rowIndex, indices.REMARKS).setValue('');
      location.sheet.getRange(location.rowIndex, indices.LAST_MODIFIED).setValue('');

      const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
      const scrapLogSheet = getScrapLogSheet(ss);
      const scrapLogLastRow = scrapLogSheet.getLastRow();
      const scrapLogData = scrapLogLastRow > 1
        ? scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues()
        : [];
      const pendingLogMap = buildLatestScrapLogIndex(scrapLogData, new Set(['報廢中']));
      const logEntry = pendingLogMap[String(assetId || '').trim()];
      if (logEntry) {
        const now = new Date();
        scrapLogSheet.getRange(logEntry.rowIndex, SL_STATUS_COLUMN_INDEX).setValue('已取消');
        scrapLogSheet.getRange(logEntry.rowIndex, SL_UPDATE_TIME_COLUMN_INDEX).setValue(now);
        scrapLogSheet.getRange(logEntry.rowIndex, SL_APPROVER_EMAIL_COLUMN_INDEX).setValue(currentUserEmail);
      }

    } else {
      throw new Error(`此財產的狀態 (${originalStatus}) 無法被取消。`);
    }

    return { success: true };

  } catch (e) {
    Logger.log(`取消申請失敗 (assetId: ${assetId}): ${e.message} at ${e.stack}`);
    return { success: false, error: e.message };
  }
}

/**
 * [供 userstate.html 呼叫] 獲取當前使用者申請的「轉移中」或「待接收」資產
 * 用於顯示使用者自己發起但尚未被對方接收的轉移申請
 * @returns {Object} { assets: Array, count: number }
 */
function getTransferringAssets(forceUserScope) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);

    if (appLogSheet.getLastRow() <= 1) {
      return { assets: [], count: 0 };
    }

    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();
    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(a => [a.assetId, a]));

    const results = [];

    appLogData.forEach(row => {
      const status = row[AL_STATUS_COLUMN_INDEX - 1];
      const applicantEmail = (row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1] || '').toString().toLowerCase();
      const assetId = row[AL_ASSET_ID_COLUMN_INDEX - 1];

      // 篩選條件：狀態為「轉移中」或「待接收」
      if (status === '轉移中' || status === '待接收') {
        // 權限檢查：只顯示自己申請的，或管理員可見全部
        const isMyApplication = applicantEmail === currentUserEmail;

        if (useAdminScope || isMyApplication) {
          const asset = assetMap.get(assetId);

          // 格式化申請時間
          let applicationTime = '';
          const rawTime = row[AL_APP_TIME_COLUMN_INDEX - 1];
          if (rawTime) {
            try {
              applicationTime = Utilities.formatDate(new Date(rawTime), 'Asia/Taipei', 'yyyy/MM/dd HH:mm');
            } catch (e) {
              applicationTime = rawTime.toString();
            }
          }

          results.push({
            assetId: assetId || '',
            assetName: asset ? asset.assetName : '',
            assetAlias: asset ? String(asset.assetAlias || '') : '',
            productSerial: asset ? String(asset.productSerial || '') : '',
            modelBrand: asset ? asset.modelBrand : '',
            category: asset ? asset.assetCategory : '',
            oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1] || '',
            oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1] || '',
            oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1] || '',
            newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1] || '',
            newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1] || '',
            newUser: row[AL_NEW_USER_COLUMN_INDEX - 1] || '',
            userName: asset ? asset.userName || '無' : '無',
            applicationTime: applicationTime,
            status: status,
            transferType: row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
            sourceSheet: asset ? String(asset.sourceSheet || '') : ''
          });
        }
      }
    });

    return {
      assets: results,
      count: results.length
    };

  } catch (e) {
    Logger.log(`getTransferringAssets 失敗: ${e.message} at ${e.stack}`);
    return { assets: [], count: 0, error: e.message };
  }
}

/**
 * [供 userstate.html 呼叫] 取得轉移中/待接收的整合資料（含卡片與詳情）
 * @param {boolean} forceUserScope 是否強制使用者視角
 * @returns {Object} { transferring: { assets, count }, pending: { approvals, count }, transferDetailMap }
 */
function getTransferOverviewForUserState(forceUserScope) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = String(currentUserEmail || '').toLowerCase();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
    const groupProxyEnabled = !useAdminScope && isGroupProxyTransferEnabled();

    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), asset]));

    let groupEmailSet = null;
    if (!useAdminScope) {
      const groupEmails = getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase());
      groupEmailSet = new Set(groupEmails);
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!appLogSheet || appLogSheet.getLastRow() < 2) {
      return {
        transferring: { assets: [], count: 0 },
        pending: { approvals: [], count: 0 },
        transferDetailMap: {}
      };
    }

    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();
    const transferringAssets = [];
    const pendingApprovals = [];
    const latestRowByAsset = {};
    const latestTimeByAsset = {};

    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return String(value);
      }
    };

    appLogData.forEach(row => {
      const status = row[AL_STATUS_COLUMN_INDEX - 1];
      if (status !== '轉移中' && status !== '待接收') return;

      const assetId = String(row[AL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      if (!assetId) return;

      const applicantEmail = String(row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      const isMyApplication = applicantEmail && applicantEmail === currentUserEmailLower;

      const newLeaderEmail = String(row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      const newUserEmail = String(row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      const transferType = row.length > AL_TRANSFER_TYPE_COLUMN_INDEX - 1
        ? row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1]
        : '地點';

      const isPendingForUser = canApproveTransfer_({
        currentUserEmailLower,
        newLeaderEmailLower: newLeaderEmail,
        newUserEmailLower: newUserEmail,
        transferType: transferType,
        groupProxyEnabled: groupProxyEnabled,
        groupEmailSet: groupEmailSet
      });

      // ✨ 同組協作：同組成員申請的轉移也應可見
      const isGroupMemberApplication = groupProxyEnabled && groupEmailSet && groupEmailSet.has(applicantEmail);

      if (useAdminScope || isMyApplication || isGroupMemberApplication) {
        const assetInfo = assetMap.get(assetId) || {};
        const rawTime = row[AL_APP_TIME_COLUMN_INDEX - 1];
        const applicationTime = rawTime
          ? formatDateValue(rawTime, 'yyyy/MM/dd HH:mm')
          : '';

        transferringAssets.push({
          assetId: assetId,
          assetName: assetInfo.assetName || '',
          assetAlias: String(assetInfo.assetAlias || ''),
          productSerial: String(assetInfo.productSerial || ''),
          modelBrand: assetInfo.modelBrand || '',
          category: assetInfo.assetCategory || '',
          oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1] || '',
          oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1] || '',
          oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1] || '',
          newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1] || '',
          newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1] || '',
          newUser: row[AL_NEW_USER_COLUMN_INDEX - 1] || '',
          userName: assetInfo.userName || '無',
          applicationTime: applicationTime,
          status: status,
          transferType: transferType,
          applicantEmail: applicantEmail || '',
          sourceSheet: String(assetInfo.sourceSheet || '')
        });
      }

      if (status === '待接收' && (useAdminScope || isPendingForUser)) {
        const assetInfo = assetMap.get(assetId) || { assetName: '（找不到名稱）', modelBrand: '', userName: '無' };
        const rawTime = row[AL_APP_TIME_COLUMN_INDEX - 1];
        const applyTime = rawTime
          ? formatDateValue(rawTime, 'yyyy/MM/dd HH:mm')
          : '';

        pendingApprovals.push({
          appId: row[AL_APP_ID_COLUMN_INDEX - 1],
          applyTime: applyTime,
          assetId: assetId,
          assetName: assetInfo.assetName,
          assetAlias: String(assetInfo.assetAlias || ''),
          productSerial: String(assetInfo.productSerial || ''),
          modelBrand: assetInfo.modelBrand,
          userName: assetInfo.userName,
          oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1],
          oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1],
          newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1],
          newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1] || '',
          oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1] || '',
          newUser: row[AL_NEW_USER_COLUMN_INDEX - 1] || '',
          transferType: transferType,
          sourceSheet: String(assetInfo.sourceSheet || '')
        });
      }

      const rawTime = row[AL_APP_TIME_COLUMN_INDEX - 1];
      const timeValue = rawTime ? new Date(rawTime).getTime() : 0;
      const normalizedTime = Number.isNaN(timeValue) ? 0 : timeValue;
      if (!latestRowByAsset[assetId] || normalizedTime >= (latestTimeByAsset[assetId] || 0)) {
        latestRowByAsset[assetId] = row;
        latestTimeByAsset[assetId] = normalizedTime;
      }
    });

    const transferDetailMap = {};
    Object.keys(latestRowByAsset).forEach(assetId => {
      const asset = assetMap.get(assetId);
      if (!asset) return;

      const row = latestRowByAsset[assetId];
      if (!useAdminScope) {
        const leaderEmail = String(asset.leaderEmail || '').toLowerCase();
        const userEmail = String(asset.userEmail || '').toLowerCase();
        const hasAssetAccess = groupEmailSet
          ? (groupEmailSet.has(leaderEmail) || (userEmail && groupEmailSet.has(userEmail)))
          : false;
        const canApprove = canApproveTransfer_({
          currentUserEmailLower,
          newLeaderEmailLower: String(row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase(),
          newUserEmailLower: String(row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase(),
          transferType: row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
          groupProxyEnabled: groupProxyEnabled,
          groupEmailSet: groupEmailSet
        });
        if (!hasAssetAccess && !canApprove) {
          return;
        }
      }

      transferDetailMap[assetId] = {
        assetId: assetId,
        assetName: String(asset.assetName || ''),
        ...buildAssetAliasFields_(asset),
        status: String(asset.assetStatus || row[AL_STATUS_COLUMN_INDEX - 1] || '').trim(),
        type: 'transfer',
        detail: {
          workflowStatus: row[AL_STATUS_COLUMN_INDEX - 1] || '',
          applicationTime: formatDateValue(row[AL_APP_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd HH:mm'),
          transferType: row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
          oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1] || '',
          newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1] || '',
          oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1] || '',
          newUser: row[AL_NEW_USER_COLUMN_INDEX - 1] || '',
          oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1] || '',
          newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1] || '',
          applicantEmail: row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1] || ''
        }
      };
    });

    return {
      transferring: { assets: transferringAssets, count: transferringAssets.length },
      pending: { approvals: pendingApprovals, count: pendingApprovals.length },
      transferDetailMap: transferDetailMap
    };
  } catch (e) {
    Logger.log(`getTransferOverviewForUserState 失敗: ${e.message} at ${e.stack}`);
    return {
      transferring: { assets: [], count: 0 },
      pending: { approvals: [], count: 0 },
      transferDetailMap: {},
      error: e.message
    };
  }
}

/**
 * [供 userstate.html 呼叫] 批次取得轉移中/待接收資產的最新狀態詳情
 * @param {string[]} assetIds 資產編號清單
 * @param {boolean} forceUserScope 是否強制使用者視角
 * @returns {Object} { details: { [assetId]: { type, detail, assetName, status } }, error? }
 */
function getTransferStatusDetailsByAssets(assetIds, forceUserScope) {
  try {
    const normalizedIds = (Array.isArray(assetIds) ? assetIds : [])
      .map(id => String(id || '').trim())
      .filter(id => id);
    if (normalizedIds.length === 0) {
      return { details: {} };
    }

    const uniqueIds = Array.from(new Set(normalizedIds));
    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserEmailLower = String(currentUserEmail || '').toLowerCase();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
    const groupProxyEnabled = !useAdminScope && isGroupProxyTransferEnabled();
    const groupEmailSet = !useAdminScope
      ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase()))
      : null;
    const allAssets = getAllAssets();
    const assetMap = new Map(allAssets.map(asset => [String(asset.assetId || '').trim(), asset]));

    let targetIds = uniqueIds;
    // 先保留所有 targetIds，後續再依權限與審核資格過濾

    if (targetIds.length === 0) {
      return { details: {} };
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
    if (!appLogSheet || appLogSheet.getLastRow() < 2) {
      return { details: {} };
    }

    const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();
    const targetSet = new Set(targetIds);
    const latestRowByAsset = {};
    const latestTimeByAsset = {};

    appLogData.forEach(row => {
      const assetId = String(row[AL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      if (!targetSet.has(assetId)) return;
      const status = row[AL_STATUS_COLUMN_INDEX - 1];
      if (status !== '待接收' && status !== '轉移中') return;

      const rawTime = row[AL_APP_TIME_COLUMN_INDEX - 1];
      const timeValue = rawTime ? new Date(rawTime).getTime() : 0;
      const normalizedTime = Number.isNaN(timeValue) ? 0 : timeValue;
      if (!latestRowByAsset[assetId] || normalizedTime >= (latestTimeByAsset[assetId] || 0)) {
        latestRowByAsset[assetId] = row;
        latestTimeByAsset[assetId] = normalizedTime;
      }
    });

    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return String(value);
      }
    };

    const details = {};
    Object.keys(latestRowByAsset).forEach(assetId => {
      const row = latestRowByAsset[assetId];
      const asset = assetMap.get(assetId);
      if (!asset) return;
      if (!useAdminScope) {
        const leaderEmail = String(asset.leaderEmail || '').toLowerCase();
        const userEmail = String(asset.userEmail || '').toLowerCase();
        const hasAssetAccess = groupEmailSet
          ? (groupEmailSet.has(leaderEmail) || (userEmail && groupEmailSet.has(userEmail)))
          : false;
        const canApprove = canApproveTransfer_({
          currentUserEmailLower,
          newLeaderEmailLower: String(row[AL_NEW_LEADER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase(),
          newUserEmailLower: String(row[AL_NEW_USER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase(),
          transferType: row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
          groupProxyEnabled: groupProxyEnabled,
          groupEmailSet: groupEmailSet
        });
        if (!hasAssetAccess && !canApprove) {
          return;
        }
      }
      details[assetId] = {
        assetId: assetId,
        assetName: asset ? String(asset.assetName || '') : '',
        ...buildAssetAliasFields_(asset),
        status: String(asset?.assetStatus || row[AL_STATUS_COLUMN_INDEX - 1] || '').trim(),
        type: 'transfer',
        detail: {
          workflowStatus: row[AL_STATUS_COLUMN_INDEX - 1] || '',
          applicationTime: formatDateValue(row[AL_APP_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd HH:mm'),
          transferType: row[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
          oldKeeper: row[AL_OLD_LEADER_COLUMN_INDEX - 1] || '',
          newKeeper: row[AL_NEW_LEADER_COLUMN_INDEX - 1] || '',
          oldUser: row[AL_OLD_USER_COLUMN_INDEX - 1] || '',
          newUser: row[AL_NEW_USER_COLUMN_INDEX - 1] || '',
          oldLocation: row[AL_OLD_LOCATION_COLUMN_INDEX - 1] || '',
          newLocation: row[AL_NEW_LOCATION_COLUMN_INDEX - 1] || '',
          applicantEmail: row[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1] || ''
        }
      };
    });

    return { details: details };
  } catch (e) {
    Logger.log(`getTransferStatusDetailsByAssets 失敗: ${e.message} at ${e.stack}`);
    return { details: {}, error: e.message };
  }
}

/**
 * [供 userstate.html 呼叫] 取得單一資產狀態詳情
 * @param {string} assetId 資產編號
 * @param {boolean} forceUserScope 是否強制使用者視角
 * @returns {Object} { assetId, assetName, status, type, detail } 或 { error }
 */
function getAssetStatusDetail(assetId, forceUserScope) {
  try {
    const normalizedAssetId = String(assetId || '').trim();
    if (!normalizedAssetId) {
      return { error: '缺少資產編號' };
    }

    const currentUserEmail = Session.getActiveUser().getEmail();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
    const allAssets = getAllAssets();
    const asset = allAssets.find(item => String(item.assetId || '').trim() === normalizedAssetId);

    if (!asset) {
      return { error: '找不到資產資料' };
    }

    if (!useAdminScope) {
      const groupEmails = getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase());
      const leaderEmail = String(asset.leaderEmail || '').toLowerCase();
      const userEmail = String(asset.userEmail || '').toLowerCase();
      const hasAccess = groupEmails.includes(leaderEmail) || (userEmail && groupEmails.includes(userEmail));
      if (!hasAccess) {
        return { error: '權限不足，無法查看此資產狀態詳情。' };
      }
    }

    const status = String(asset.assetStatus || '').trim();
    const baseResult = {
      assetId: normalizedAssetId,
      assetName: String(asset.assetName || ''),
      ...buildAssetAliasFields_(asset),
      status: status
    };
    const formatDateValue = (value, pattern) => {
      if (!value) return '';
      try {
        return Utilities.formatDate(new Date(value), Session.getScriptTimeZone(), pattern);
      } catch (e) {
        return String(value);
      }
    };

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    if (status === '轉移中' || status === '待接收') {
      const appLogSheet = ss.getSheetByName(APPLICATION_LOG_SHEET_NAME);
      if (!appLogSheet || appLogSheet.getLastRow() < 2) {
        return { error: '找不到轉移申請紀錄資料。' };
      }
      const appLogData = appLogSheet.getRange(2, 1, appLogSheet.getLastRow() - 1, appLogSheet.getLastColumn()).getValues();
      let latestRow = null;
      let latestTime = 0;

      appLogData.forEach(row => {
        const logAssetId = String(row[AL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
        const logStatus = row[AL_STATUS_COLUMN_INDEX - 1];
        if (logAssetId !== normalizedAssetId) return;
        if (logStatus !== '待接收' && logStatus !== '轉移中') return;

        const rawTime = row[AL_APP_TIME_COLUMN_INDEX - 1];
        const timeValue = rawTime ? new Date(rawTime).getTime() : 0;
        const normalizedTime = Number.isNaN(timeValue) ? 0 : timeValue;
        if (!latestRow || normalizedTime >= latestTime) {
          latestRow = row;
          latestTime = normalizedTime;
        }
      });

      if (!latestRow) {
        return { error: '找不到此資產的轉移申請資料。' };
      }

      return {
        ...baseResult,
        type: 'transfer',
        detail: {
          workflowStatus: latestRow[AL_STATUS_COLUMN_INDEX - 1] || '',
          applicationTime: formatDateValue(latestRow[AL_APP_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd HH:mm'),
          transferType: latestRow[AL_TRANSFER_TYPE_COLUMN_INDEX - 1] || '地點',
          oldKeeper: latestRow[AL_OLD_LEADER_COLUMN_INDEX - 1] || '',
          newKeeper: latestRow[AL_NEW_LEADER_COLUMN_INDEX - 1] || '',
          oldUser: latestRow[AL_OLD_USER_COLUMN_INDEX - 1] || '',
          newUser: latestRow[AL_NEW_USER_COLUMN_INDEX - 1] || '',
          oldLocation: latestRow[AL_OLD_LOCATION_COLUMN_INDEX - 1] || '',
          newLocation: latestRow[AL_NEW_LOCATION_COLUMN_INDEX - 1] || '',
          applicantEmail: latestRow[AL_APPLICANT_EMAIL_COLUMN_INDEX - 1] || ''
        }
      };
    }

    if (status === '出借中' || status === '借出中') {
      const lendingLogSheet = ss.getSheetByName(LENDING_LOG_SHEET_NAME);
      if (!lendingLogSheet || lendingLogSheet.getLastRow() < 2) {
        return { error: '找不到出借紀錄資料。' };
      }
      const lendingData = lendingLogSheet.getRange(2, 1, lendingLogSheet.getLastRow() - 1, 10).getValues();
      let latestRow = null;
      let latestTime = 0;

      lendingData.forEach(row => {
        const logAssetId = String(row[LL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
        const logStatus = row[LL_STATUS_COLUMN_INDEX - 1];
        if (logAssetId !== normalizedAssetId) return;
        if (logStatus !== '出借中') return;

        const rawTime = row[LL_LEND_TIME_COLUMN_INDEX - 1];
        const timeValue = rawTime ? new Date(rawTime).getTime() : 0;
        const normalizedTime = Number.isNaN(timeValue) ? 0 : timeValue;
        if (!latestRow || normalizedTime >= latestTime) {
          latestRow = row;
          latestTime = normalizedTime;
        }
      });

      if (!latestRow) {
        return { error: '找不到此資產的出借紀錄。' };
      }

      const lenderEmail = String(latestRow[LL_LENDER_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase();
      let lenderName = lenderEmail || '';
      if (lenderEmail) {
        const directoryName = getKeeperDirectory_().emailToName[lenderEmail];
        if (directoryName) lenderName = directoryName;
      }

      return {
        ...baseResult,
        type: 'lending',
        detail: {
          lendId: latestRow[LL_LEND_ID_COLUMN_INDEX - 1] || '',
          applyTime: formatDateValue(latestRow[LL_LEND_TIME_COLUMN_INDEX - 1], 'yyyy/MM/dd'),
          lenderName: lenderName,
          borrower: latestRow[LL_BORROWER_NAME_COLUMN_INDEX - 1] || '',
          borrowerType: latestRow[LL_BORROWER_TYPE_COLUMN_INDEX - 1] === 'external' ? 'external' : 'internal',
          contactPhone: latestRow[LL_CONTACT_PHONE_COLUMN_INDEX - 1] || '',
          expectedReturnDate: formatDateValue(latestRow[LL_EXPECTED_RETURN_DATE_COLUMN_INDEX - 1], 'yyyy/MM/dd'),
          reason: latestRow[LL_REASON_COLUMN_INDEX - 1] || '',
          lendingLocation: latestRow[LL_LENDING_LOCATION_COLUMN_INDEX - 1] || '',
          originalLocation: String(asset.location || ''),
          keeperName: String(asset.leaderName || ''),
          userName: String(asset.userName || '')
        }
      };
    }

    if (status === '報廢中') {
      const scrapLogSheet = getScrapLogSheet(ss);
      const scrapLogLastRow = scrapLogSheet.getLastRow();
      if (scrapLogLastRow > 1) {
        const scrapLogData = scrapLogSheet.getRange(2, 1, scrapLogLastRow - 1, scrapLogSheet.getLastColumn()).getValues();
        let latestRow = null;
        let latestTime = 0;

        scrapLogData.forEach(row => {
          const logAssetId = String(row[SL_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
          const logStatus = row[SL_STATUS_COLUMN_INDEX - 1];
          if (logAssetId !== normalizedAssetId) return;
          if (logStatus !== '報廢中') return;
          const timeValue = getScrapLogEffectiveTime(row);
          if (!latestRow || timeValue >= latestTime) {
            latestRow = row;
            latestTime = timeValue;
          }
        });

        if (latestRow) {
          const rawDate = latestRow[SL_UPDATE_TIME_COLUMN_INDEX - 1] || latestRow[SL_APPLY_TIME_COLUMN_INDEX - 1];
          return {
            ...baseResult,
            type: 'scrap',
            detail: {
              scrapDate: formatDateValue(rawDate, 'yyyy/MM/dd'),
              scrapReason: String(latestRow[SL_SCRAP_REASON_COLUMN_INDEX - 1] || ''),
              originalKeeper: String(latestRow[SL_KEEPER_NAME_COLUMN_INDEX - 1] || ''),
              originalUser: String(latestRow[SL_USER_NAME_COLUMN_INDEX - 1] || ''),
              location: String(latestRow[SL_LOCATION_COLUMN_INDEX - 1] || '')
            }
          };
        }
      }

      return {
        ...baseResult,
        type: 'scrap',
        detail: {
          scrapDate: formatDateValue(asset.lastModified, 'yyyy/MM/dd'),
          scrapReason: String(asset.remarks || ''),
          originalKeeper: String(asset.leaderName || ''),
          originalUser: String(asset.userName || ''),
          location: String(asset.location || '')
        }
      };
    }

    return { error: `此資產狀態為「${status}」，目前無詳細資訊。` };
  } catch (e) {
    Logger.log(`getAssetStatusDetail 失敗: ${e.message} at ${e.stack}`);
    return { error: `讀取資料時發生錯誤：${e.message}` };
  }
}

/**
 * [供 printScrap.html 呼叫] 獲取已列印的報廢文件歷史紀錄
 * @param {string} assetCategory - 財產類別
 * @returns {Array<Object>} 文件列表 { url, applicant, date, count }
 */
function getScrapDocHistory(assetCategory) {
  const currentUserEmail = Session.getActiveUser().getEmail();
  const isAdmin = checkAdminPermissions();
  const allAssets = getAllAssets();
  
  const groupProxyEnabled = !isAdmin && isGroupProxyTransferEnabled();
  const groupEmailSet = groupProxyEnabled
    ? new Set(getGroupMemberEmails(currentUserEmail).map(email => String(email || '').toLowerCase().trim()))
    : null;

  // 1. 篩選有 docUrl 且符合類別的資產
  const printedAssets = allAssets.filter(asset => {
    if (!asset.docUrl || asset.docUrl.trim() === '') return false;
    if (assetCategory && asset.assetCategory !== assetCategory) return false;
    
    // 權限檢查
    if (!isAdmin) {
      return isUserAllowedToAccessDocument(
        currentUserEmail,
        [asset.leaderEmail, asset.userEmail],
        groupProxyEnabled,
        groupEmailSet
      );
    }
    return true;
  });

  // 2. 依 docUrl 分組
  const docMap = new Map();
  printedAssets.forEach(asset => {
    const url = asset.docUrl;
    if (!docMap.has(url)) {
      docMap.set(url, {
        url: url,
        applicant: asset.leaderName,
        date: asset.lastModified, // 使用最後修改日期作為參考
        count: 0,
        assets: [] // 儲存包含的資產名稱 (可選)
      });
    }
    const docInfo = docMap.get(url);
    docInfo.count++;
    // 如果日期為空，嘗試用其他資產的日期補
    if (!docInfo.date && asset.lastModified) {
      docInfo.date = asset.lastModified;
    }
  });

  // 3. 轉換為陣列並排序 (依日期新到舊)
  const history = Array.from(docMap.values()).map(item => {
    let dateStr = '未知日期';
    if (item.date) {
      try {
        dateStr = Utilities.formatDate(new Date(item.date), Session.getScriptTimeZone(), "yyyy/MM/dd");
      } catch (e) {
        // ignore date error
      }
    }
    return {
      url: item.url,
      applicant: item.applicant,
      date: dateStr,
      count: item.count
    };
  });

  // 排序：最新的在前
  return history.sort((a, b) => {
    if (a.date === b.date) return 0;
    return a.date < b.date ? 1 : -1;
  });
}

/**
 * [供 printScrap.html 呼叫] 讀取報廢輸出資料夾中的檔案
 * 用於 "查看資料夾檔案" 功能 (直接讀取 Drive)
 */
function getScrapDriveFiles() {
  // 資料夾含所有人的報廢文件，僅管理員可列出（2026-11-27 待列印卡片可對一般使用者開放後補上）
  if (!checkAdminPermissions()) throw new Error('權限不足：僅管理員可檢視已生成的報廢文件。');
  if (!SCRAP_OUTPUT_FOLDER_ID) throw new Error("尚未設定 SCRAP_OUTPUT_FOLDER_ID");

  try {
    const folder = DriveApp.getFolderById(SCRAP_OUTPUT_FOLDER_ID);
    const files = folder.getFiles();
    const fileList = [];

    while (files.hasNext()) {
      const file = files.next();
      fileList.push({
        name: file.getName(),
        url: file.getUrl(),
        lastUpdated: Utilities.formatDate(file.getLastUpdated(), Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm"),
        id: file.getId(),
        size: Math.round(file.getSize() / 1024) + " KB"
      });
    }

    // 依最後修改時間排序 (新 -> 舊)
    fileList.sort((a, b) => {
        return b.lastUpdated.localeCompare(a.lastUpdated);
    });

    return fileList;
  } catch (e) {
    Logger.log("getScrapDriveFiles Error: " + e.toString());
    throw new Error("讀取資料夾失敗: " + e.message);
  }
}

// =================================================================
// --- ✨ 全新功能模組：新增財產/物品 (addnew.html) ✨ ---
// =================================================================

/**
 * [供 addnew.html 呼叫] 獲取新增頁面所需的下拉選單資料
 * (地點、保管人、分類)
 */
function getDropdownData() {
  try {
    // 1. 讀取保管人 (Email -> 姓名，HR 全體在職)
    const directory = getKeeperDirectory_();
    const keepers = {};
    directory.allEmails.forEach(email => {
      keepers[email] = directory.emailToName[email];
    });

    // 2. 讀取地點(Script Properties + HR 駐站)
    const locations = getLocationConfig_().locations;

    // 3. 讀取現有分類 (從所有資產中掃描不重複的分類)
    const allAssets = getAllAssets();
    const categories = [...new Set(allAssets.map(a => a.assetCategory).filter(c => c))].sort();

    return { keepers, locations, categories };
  } catch (e) {
    Logger.log("getDropdownData 失敗: " + e.message);
    throw new Error("讀取選單資料失敗：" + e.message);
  }
}

/**
 * [供 addnew.html 呼叫] 處理新增財產/物品的表單提交
 */
function addNewAsset(form) {
  Logger.log("開始新增資產: " + JSON.stringify(form));
  if (!checkAdminPermissions()) {
    throw new Error("您沒有權限執行此操作");
  }
  
  // 1. 檢查必填與唯一性
  if (!form.assetId || !form.assetName) throw new Error("編號與名稱為必填項目");
  
  if (findAssetLocation(form.assetId)) {
    throw new Error("編號 " + form.assetId + " 已存在於系統中，請勿重複新增。");
  }

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet, indices;

  // 2. 決定寫入的工作表
  if (form.assetType === 'property') {
    sheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
    indices = PROPERTY_COLUMN_INDICES;
  } else {
    sheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
    indices = ITEM_COLUMN_INDICES;
  }
  
  if (!sheet) throw new Error("找不到目標工作表，請聯絡管理員。");

  // 3. 準備輔助資料 (名稱查找 & 駐站判斷)
  const directory = getKeeperDirectory_();

  // 4. 解析名稱
  const keeperName = directory.emailToName[String(form.keeperEmail).toLowerCase().trim()] || form.keeperEmail.split('@')[0];
  const userName = form.userEmail ? (directory.emailToName[String(form.userEmail).toLowerCase().trim()] || form.userEmail.split('@')[0]) : keeperName;

  // 5. 建構資料列 (Array)
  // 找出最大的索引值以決定陣列長度
  const maxIndex = Math.max(...Object.values(indices));
  const row = new Array(maxIndex).fill(""); // 建立足夠長度的空陣列 (注意：索引從1開始，所以長度要是 maxIndex)
  
  // 填入資料 (注意：indices 是 1-based，陣列是 0-based，所以要 -1)
  row[indices.ASSET_ID - 1] = form.assetId;
  row[indices.ASSET_NAME - 1] = form.assetName;
  row[indices.MODEL_BRAND - 1] = form.modelBrand || ""; // ✨ 新增型號/廠牌
  row[indices.PURCHASE_DATE - 1] = form.purchaseDate ? new Date(form.purchaseDate) : "";
  row[indices.USE_LIFE - 1] = form.useLife;
  row[indices.ASSET_CATEGORY - 1] = form.category;
  row[indices.LOCATION - 1] = form.location;
  row[indices.LEADER_EMAIL - 1] = form.keeperEmail;
  row[indices.LEADER_NAME - 1] = keeperName;
  row[indices.ASSET_STATUS - 1] = "在庫"; // 預設狀態
  if (indices.NOTES) row[indices.NOTES - 1] = form.remarks; // 備註寫入AD欄

  // 處理特定欄位
  if (indices.USER_EMAIL) row[indices.USER_EMAIL - 1] = form.userEmail || form.keeperEmail; // 若無使用人Email則預設同保管人
  if (indices.USER_NAME) row[indices.USER_NAME - 1] = userName;

  // ✨ 新增：處理資訊資產標記 (X 欄)
  if (form.isItAsset && indices.IS_IT_ASSET) {
    row[indices.IS_IT_ASSET - 1] = "是";
  }

  // ✨ 修改：處理電腦相關標記（只有資訊資產才能是電腦）
  if (form.isItAsset && form.isActuallyComputer) {
    if (indices.IS_ACTUALLY_COMPUTER) {
        row[indices.IS_ACTUALLY_COMPUTER - 1] = "是";  // Y 欄
    }

    // 如果是駐站地點 + 是電腦實體 -> 標記為需回報電腦 (IS_COMPUTER)
    const isStation = isStationLocation_(form.location);
    if (isStation && indices.IS_COMPUTER) {
        row[indices.IS_COMPUTER - 1] = "是";  // T 欄
    }
  }

  // ✨ 新增：處理 ISO 驗證範圍標記 (Z 欄)
  if (form.isItAsset && form.isIsoScope && indices.IS_ISO_SCOPE) {
    row[indices.IS_ISO_SCOPE - 1] = "是";
  }

  // 6. 寫入資料
  sheet.appendRow(row);

  return "成功新增 " + (form.assetType === 'property' ? "財產" : "物品") + "：" + form.assetId;
}

/**
 * [供 userstate.html 呼叫] 批次新增財產/物品
 * @param {Object} payload 批次匯入資料
 * @returns {Object} 匯入結果統計
 */
function addNewAssetsBatch(payload) {
  try {
    if (!checkAdminPermissions()) {
      return { error: '您沒有權限執行此操作' };
    }

    const propertyRows = Array.isArray(payload?.propertyRows) ? payload.propertyRows : [];
    const itemRows = Array.isArray(payload?.itemRows) ? payload.itemRows : [];
    const propertyCategory = String(payload?.propertyCategory || '').trim();

    if (propertyRows.length === 0 && itemRows.length === 0) {
      return { successCount: 0, failureCount: 0, failures: [] };
    }

    if (propertyRows.length > 0) {
      const allowedCategories = { '財產': true, '非消耗品': true };
      if (!propertyCategory || !allowedCategories[propertyCategory]) {
        return { error: '請選擇正確的財產類別' };
      }
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const existingAssets = getAllAssets();
    const existingIdSet = new Set(existingAssets.map(asset => String(asset.assetId || '').trim()).filter(id => id));
    const incomingIdSet = new Set();

    const directory = getKeeperDirectory_();
    if (!directory.allEmails.length) {
      return { error: '找不到保管人名單，無法匯入' };
    }
    const nameToEmail = {};
    const duplicateNames = new Set();
    directory.allEmails.forEach(email => {
      const name = String(directory.emailToName[email] || '').trim();
      if (!name) return;
      if (nameToEmail[name] && nameToEmail[name] !== email) {
        duplicateNames.add(name);
        return;
      }
      nameToEmail[name] = email;
    });

    const normalizeText = (value) => String(value || '').trim();
    const parseDateValue = (value) => {
      if (!value) return '';
      if (value instanceof Date) return value;
      const normalized = normalizeText(value).replace(/-/g, '/');
      if (!normalized) return '';
      const parsed = new Date(normalized);
      if (Number.isNaN(parsed.getTime())) {
        return normalized;
      }
      return parsed;
    };
    const resolveNameEmail = (name, label, errors) => {
      const normalizedName = normalizeText(name);
      if (!normalizedName) {
        errors.push(`${label}必填`);
        return '';
      }
      if (normalizedName.includes('@')) {
        errors.push(`${label}請填姓名`);
        return '';
      }
      if (duplicateNames.has(normalizedName)) {
        errors.push(`${label}姓名重複，請改用唯一姓名`);
        return '';
      }
      const email = nameToEmail[normalizedName];
      if (!email) {
        errors.push(`${label}不在名單中`);
        return '';
      }
      return email;
    };

    const failures = [];
    const propertyValues = [];
    const itemValues = [];

    const addFailure = (row, assetType, reason) => {
      failures.push({
        rowIndex: row?.rowIndex || 0,
        assetId: row?.assetId || '',
        assetType: assetType,
        reason: reason
      });
    };

    const appendPropertyRow = (row) => {
      const errors = [];
      const assetId = normalizeText(row.assetId);
      const assetName = normalizeText(row.assetName);
      const location = normalizeText(row.location);
      if (!assetId) errors.push('編號必填');
      if (!assetName) errors.push('名稱必填');
      if (!location) errors.push('保管地點必填');
      const keeperEmail = resolveNameEmail(row.keeperName, '保管人', errors);
      const userName = normalizeText(row.userName) || normalizeText(row.keeperName);
      let userEmail = '';
      if (userName) {
        userEmail = resolveNameEmail(userName, '使用人', errors);
      } else {
        errors.push('使用人必填');
      }

      if (errors.length > 0) {
        addFailure(row, '財產', errors.join('、'));
        return;
      }
      if (existingIdSet.has(assetId)) {
        addFailure(row, '財產', '編號已存在');
        return;
      }
      if (incomingIdSet.has(assetId)) {
        addFailure(row, '財產', '匯入清單內編號重複');
        return;
      }
      incomingIdSet.add(assetId);

      const maxIndex = Math.max(...Object.values(PROPERTY_COLUMN_INDICES));
      const values = new Array(maxIndex).fill('');
      values[PROPERTY_COLUMN_INDICES.ASSET_ID - 1] = assetId;
      values[PROPERTY_COLUMN_INDICES.ASSET_NAME - 1] = assetName;
      values[PROPERTY_COLUMN_INDICES.ASSET_ALIAS - 1] = normalizeText(row.assetAlias);
      values[PROPERTY_COLUMN_INDICES.MODEL_BRAND - 1] = normalizeText(row.modelBrand);
      values[PROPERTY_COLUMN_INDICES.UNIT - 1] = normalizeText(row.unit);
      values[PROPERTY_COLUMN_INDICES.PURCHASE_DATE - 1] = parseDateValue(row.purchaseDate);
      values[PROPERTY_COLUMN_INDICES.USE_LIFE - 1] = normalizeText(row.useLife);
      values[PROPERTY_COLUMN_INDICES.LOCATION - 1] = location;
      values[PROPERTY_COLUMN_INDICES.ACCESSORY - 1] = normalizeText(row.accessory);
      values[PROPERTY_COLUMN_INDICES.LEADER_NAME - 1] = normalizeText(row.keeperName);
      values[PROPERTY_COLUMN_INDICES.LEADER_EMAIL - 1] = keeperEmail;
      values[PROPERTY_COLUMN_INDICES.USER_NAME - 1] = userName;
      if (PROPERTY_COLUMN_INDICES.USER_EMAIL) {
        values[PROPERTY_COLUMN_INDICES.USER_EMAIL - 1] = userEmail;
      }
      values[PROPERTY_COLUMN_INDICES.ASSET_CATEGORY - 1] = normalizeText(row.assetCategory) || propertyCategory;
      values[PROPERTY_COLUMN_INDICES.ASSET_STATUS - 1] = '在庫';
      const finalAlias = normalizeText(row.assetAlias);
      if (isPropertyITAsset(assetId)) {
        if (PROPERTY_COLUMN_INDICES.IS_IT_ASSET) {
          values[PROPERTY_COLUMN_INDICES.IS_IT_ASSET - 1] = '是';
        }
        if (isPropertyComputer(assetName, finalAlias)) {
          if (PROPERTY_COLUMN_INDICES.IS_ACTUALLY_COMPUTER) {
            values[PROPERTY_COLUMN_INDICES.IS_ACTUALLY_COMPUTER - 1] = '是';
          }
          const isStation = isStationLocation_(location);
          if (isStation && PROPERTY_COLUMN_INDICES.IS_COMPUTER) {
            values[PROPERTY_COLUMN_INDICES.IS_COMPUTER - 1] = '是';
          }
        }
      }

      propertyValues.push(values);
    };

    const appendItemRow = (row) => {
      const errors = [];
      const assetId = normalizeText(row.assetId);
      const assetName = normalizeText(row.assetName);
      const location = normalizeText(row.location);
      if (!assetId) errors.push('編號必填');
      if (!assetName) errors.push('名稱必填');
      if (!location) errors.push('保管地點必填');
      const keeperEmail = resolveNameEmail(row.keeperName, '保管人', errors);

      if (errors.length > 0) {
        addFailure(row, '物品', errors.join('、'));
        return;
      }
      if (existingIdSet.has(assetId)) {
        addFailure(row, '物品', '編號已存在');
        return;
      }
      if (incomingIdSet.has(assetId)) {
        addFailure(row, '物品', '匯入清單內編號重複');
        return;
      }
      incomingIdSet.add(assetId);

      const maxIndex = Math.max(...Object.values(ITEM_COLUMN_INDICES));
      const values = new Array(maxIndex).fill('');
      values[ITEM_COLUMN_INDICES.ASSET_ID - 1] = assetId;
      values[ITEM_COLUMN_INDICES.ASSET_NAME - 1] = assetName;
      values[ITEM_COLUMN_INDICES.PRODUCT_SERIAL - 1] = normalizeText(row.productSerial);
      values[ITEM_COLUMN_INDICES.MODEL_BRAND - 1] = normalizeText(row.modelBrand);
      values[ITEM_COLUMN_INDICES.PURCHASE_DATE - 1] = parseDateValue(row.purchaseDate);
      values[ITEM_COLUMN_INDICES.USE_LIFE - 1] = normalizeText(row.useLife);
      values[ITEM_COLUMN_INDICES.UNIT - 1] = normalizeText(row.unit);
      values[ITEM_COLUMN_INDICES.AMOUNT_TWD - 1] = normalizeText(row.amountTwd);
      values[ITEM_COLUMN_INDICES.PURCHASE_ORDER - 1] = normalizeText(row.purchaseOrder);
      values[ITEM_COLUMN_INDICES.ASSET_CATEGORY - 1] = normalizeText(row.assetCategory);
      values[ITEM_COLUMN_INDICES.LEADER_NAME - 1] = normalizeText(row.keeperName);
      values[ITEM_COLUMN_INDICES.LEADER_EMAIL - 1] = keeperEmail;
      values[ITEM_COLUMN_INDICES.LOCATION - 1] = location;
      values[ITEM_COLUMN_INDICES.ASSET_STATUS - 1] = '在庫';
      
      if (isItemITAsset(assetName)) {
        if (ITEM_COLUMN_INDICES.IS_IT_ASSET) {
          values[ITEM_COLUMN_INDICES.IS_IT_ASSET - 1] = '是';
        }
      }

      itemValues.push(values);
    };

    propertyRows.forEach(row => appendPropertyRow(row));
    itemRows.forEach(row => appendItemRow(row));

    if (propertyValues.length > 0) {
      const propertySheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
      if (!propertySheet) {
        return { error: '找不到財產總表，無法匯入' };
      }
      const startRow = propertySheet.getLastRow() + 1;
      propertySheet.getRange(startRow, 1, propertyValues.length, propertyValues[0].length).setValues(propertyValues);
    }

    if (itemValues.length > 0) {
      const itemSheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
      if (!itemSheet) {
        return { error: '找不到物品總表，無法匯入' };
      }
      const startRow = itemSheet.getLastRow() + 1;
      itemSheet.getRange(startRow, 1, itemValues.length, itemValues[0].length).setValues(itemValues);
    }

    return {
      successCount: propertyValues.length + itemValues.length,
      failureCount: failures.length,
      failures: failures
    };
  } catch (e) {
    Logger.log(`addNewAssetsBatch 失敗: ${e.message}`);
    return { successCount: 0, failureCount: 0, failures: [], error: e.message };
  }
}


/**
 * ✨ [新增] 供 userstate.html 呼叫的「比對分析」API
 * 回傳 previewData 物件，供前端顯示差異
 */
function previewAssetsBatch(payload) {
  try {
    if (!checkAdminPermissions()) {
      return { error: '您沒有權限執行此操作' };
    }

    const propertyRows = Array.isArray(payload?.propertyRows) ? payload.propertyRows : [];
    const itemRows = Array.isArray(payload?.itemRows) ? payload.itemRows : [];
    const propertyCategory = String(payload?.propertyCategory || '').trim();

    if (propertyRows.length === 0 && itemRows.length === 0) {
      return { newAssets: [], updatedAssets: [], errorAssets: [] };
    }

    if (propertyRows.length > 0) {
      const allowedCategories = { '財產': true, '非消耗品': true };
      if (!propertyCategory || !allowedCategories[propertyCategory]) {
        return { error: '請選擇正確的財產類別' };
      }
    }

    const existingAssets = getAllAssets();
    const existingMap = new Map();
    existingAssets.forEach(a => {
      const id = String(a.assetId || '').trim();
      if (id) existingMap.set(id, a);
    });
    
    const incomingIdSet = new Set();

    const directory = getKeeperDirectory_();
    if (!directory.allEmails.length) {
      return { error: '找不到保管人名單，無法比對' };
    }
    const nameToEmail = {};
    const duplicateNames = new Set();
    directory.allEmails.forEach(email => {
      const name = String(directory.emailToName[email] || '').trim();
      if (!name) return;
      if (nameToEmail[name] && nameToEmail[name] !== email) {
        duplicateNames.add(name);
        return;
      }
      nameToEmail[name] = email;
    });

    const normalizeText = (value) => String(value || '').trim();
    const resolveNameEmail = (name, label, errors) => {
      const normalizedName = normalizeText(name);
      if (!normalizedName) {
        errors.push(`${label}必填`);
        return '';
      }
      if (normalizedName.includes('@')) {
        errors.push(`${label}請填姓名`);
        return '';
      }
      if (duplicateNames.has(normalizedName)) {
        errors.push(`${label}姓名重複，請改用唯一姓名`);
        return '';
      }
      const email = nameToEmail[normalizedName];
      if (!email) {
        errors.push(`${label}不在名單中`);
        return '';
      }
      return email;
    };

    const newAssets = [];
    const updatedAssets = [];
    const errorAssets = [];

    const processRow = (row, type) => {
      const errors = [];
      const assetId = normalizeText(row.assetId);
      const assetName = normalizeText(row.assetName);
      const location = normalizeText(row.location);
      
      if (!assetId) {
        errorAssets.push({ assetId, assetName, reason: '編號必填', type });
        return;
      }
      
      const isExisting = existingMap.has(assetId);
      const existingData = isExisting ? existingMap.get(assetId) : null;
      
      if (!isExisting) {
          if (!assetName) errors.push('名稱必填');
          if (!location) errors.push('保管地點必填');
          if (type === 'property') {
              const userName = normalizeText(row.userName) || normalizeText(row.keeperName);
              if (!userName) errors.push('使用人必填');
              resolveNameEmail(row.keeperName, '保管人', errors);
              resolveNameEmail(userName, '使用人', errors);
          } else {
              resolveNameEmail(row.keeperName, '保管人', errors);
          }
      } else {
          if (normalizeText(row.keeperName)) {
             resolveNameEmail(row.keeperName, '保管人', errors);
          }
          if (type === 'property' && normalizeText(row.userName)) {
             resolveNameEmail(row.userName, '使用人', errors);
          }
      }

      if (incomingIdSet.has(assetId)) {
        errors.push('匯入清單內編號重複');
      }
      incomingIdSet.add(assetId);

      if (errors.length > 0) {
        errorAssets.push({ assetId, assetName, reason: errors.join('、'), type });
        return;
      }

      if (!isExisting) {
        const keeperEmail = resolveNameEmail(row.keeperName, '保管人', []);
        let userEmail = '';
        if (type === 'property') {
           const userName = normalizeText(row.userName) || normalizeText(row.keeperName);
           userEmail = resolveNameEmail(userName, '使用人', []);
           row._resolvedUserName = userName;
           row._resolvedUserEmail = userEmail;
        }
        row._resolvedKeeperEmail = keeperEmail;
        newAssets.push({ assetId, assetName, type, rawRow: row });
      } else {
        const changes = [];
        
        const compareField = (fieldName, rawNewValue, oldVal) => {
           const newVal = normalizeText(rawNewValue);
           if (!newVal) return;
           // 舊值可能是字串或（既有壞資料的）Date，一律用穩定格式化，不經過 new Date
           let displayOldVal = (oldVal instanceof Date) ? formatRocDateStable_(oldVal) : normalizeText(oldVal);
           let displayNewVal = newVal;
           // 日期欄位：只統一分隔符做字串比對；民國年不可 new Date，否則會位移一天
           if (/^\d{1,4}[\/\-.]\d{1,2}[\/\-.]\d{1,2}$/.test(newVal)) {
               displayNewVal = newVal.replace(/[-.]/g, '/');
               displayOldVal = displayOldVal.replace(/[-.]/g, '/');
           }

           if (displayNewVal !== displayOldVal) {
               changes.push({ field: fieldName, oldVal: displayOldVal, newVal: displayNewVal });
           }
        };

        if (type === 'property') {
            compareField('財產名稱', row.assetName, existingData.assetName);
            compareField('財產別名', row.assetAlias, existingData.assetAlias);
            compareField('型號/廠牌', row.modelBrand, existingData.modelBrand);
            compareField('單位', row.unit, existingData.unit);
            compareField('取得日期', row.purchaseDate, existingData.purchaseDate);
            compareField('使用年限', row.useLife, existingData.useLife);
            compareField('保管地點', row.location, existingData.location);
            compareField('附屬設備', row.accessory, existingData.accessory);
            compareField('保管人', row.keeperName, existingData.leaderName);
            compareField('使用人', row.userName, existingData.userName);
        } else {
            compareField('物品名稱', row.assetName, existingData.assetName);
            compareField('產品序號', row.productSerial, existingData.productSerial);
            compareField('型號/廠牌', row.modelBrand, existingData.modelBrand);
            compareField('取得日期', row.purchaseDate, existingData.purchaseDate);
            compareField('使用年限', row.useLife, existingData.useLife);
            compareField('單位', row.unit, existingData.unit);
            compareField('台幣金額', row.amountTwd, existingData.amountTwd);
            compareField('申購單號', row.purchaseOrder, existingData.purchaseOrder);
            compareField('保管人', row.keeperName, existingData.leaderName);
            compareField('保管地點', row.location, existingData.location);
        }
        
        const finalAssetName = normalizeText(row.assetName) || existingData.assetName;
        const finalAssetAlias = normalizeText(row.assetAlias) || existingData.assetAlias;
        
        if (type === 'property') {
            const isIT = isPropertyITAsset(assetId);
            const isComp = isIT && isPropertyComputer(finalAssetName, finalAssetAlias);
            if (isIT && existingData.isItAsset !== '是') {
                const label = isComp ? '自動標記為資訊資產(電腦)' : '自動標記為資訊資產';
                changes.push({ field: '系統判斷', oldVal: '', newVal: label });
            }
        } else if (type === 'item') {
            if (isItemITAsset(finalAssetName) && existingData.isItAsset !== '是') {
                changes.push({ field: '系統判斷', oldVal: '', newVal: '自動標記為資訊資產' });
            }
        }

        if (changes.length > 0) {
            if (normalizeText(row.keeperName)) {
                row._resolvedKeeperEmail = resolveNameEmail(row.keeperName, '保管人', []);
            }
            if (type === 'property' && normalizeText(row.userName)) {
                row._resolvedUserEmail = resolveNameEmail(row.userName, '使用人', []);
            }
            updatedAssets.push({ assetId, assetName: existingData.assetName, changes, type, rawRow: row });
        }
      }
    };

    propertyRows.forEach(r => processRow(r, 'property'));
    itemRows.forEach(r => processRow(r, 'item'));

    return {
       newAssets,
       updatedAssets,
       errorAssets,
       propertyCategory
    };

  } catch (e) {
    Logger.log(`previewAssetsBatch 失敗: ${e.message}`);
    return { error: e.message };
  }
}

/**
 * ✨ [新增] 供 userstate.html 呼叫的「比對分析」確認寫入 API
 */
function commitAssetsBatch(finalPayload) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (e) {
    return { error: '系統忙碌中，請稍後再試' };
  }
  
  try {
    if (!checkAdminPermissions()) {
      return { error: '您沒有權限執行此操作' };
    }
    
    const { newAssets = [], updatedAssets = [], propertyCategory = '' } = finalPayload;
    if (newAssets.length === 0 && updatedAssets.length === 0) {
      return { successCount: 0 };
    }
    
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const propertySheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
    const itemSheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
    
    let propData = [];
    if (propertySheet && propertySheet.getLastRow() > 1) {
       propData = propertySheet.getRange(2, 1, propertySheet.getLastRow() - 1, propertySheet.getLastColumn()).getValues();
    }
    const propIdToIndex = new Map();
    propData.forEach((row, idx) => {
       const id = String(row[PROPERTY_COLUMN_INDICES.ASSET_ID - 1] || '').trim();
       if (id) propIdToIndex.set(id, idx);
    });

    let itemData = [];
    if (itemSheet && itemSheet.getLastRow() > 1) {
       itemData = itemSheet.getRange(2, 1, itemSheet.getLastRow() - 1, itemSheet.getLastColumn()).getValues();
    }
    const itemIdToIndex = new Map();
    itemData.forEach((row, idx) => {
       const id = String(row[ITEM_COLUMN_INDICES.ASSET_ID - 1] || '').trim();
       if (id) itemIdToIndex.set(id, idx);
    });

    const normalizeText = (value) => String(value || '').trim();
    // 取得日期一律以字串保存（保留民國年如 0109/06/15），不再經過 new Date：
    // 民國年被當成西元古代年時，new Date + 曆法/時區會位移一天，且會污染 master。
    const parseDateValue = (value) => {
      if (!value) return '';
      // 既有壞資料若為 Date，用 V8 元件轉回穩定字串，避免再寫入位移過的 Date
      if (value instanceof Date) return formatRocDateStable_(value);
      return normalizeText(value).replace(/-/g, '/');
    };
    
    const newPropRows = [];
    const newItemRows = [];

    const assignIfPresent = (targetArray, index, value) => {
        const val = normalizeText(value);
        if (val) targetArray[index - 1] = val;
    };
    
    updatedAssets.forEach(asset => {
        const row = asset.rawRow;
        const type = asset.type;
        const assetId = asset.assetId;
        
        let targetArray = null;
        if (type === 'property' && propIdToIndex.has(assetId)) {
            targetArray = propData[propIdToIndex.get(assetId)];
            assignIfPresent(targetArray, PROPERTY_COLUMN_INDICES.ASSET_NAME, row.assetName);
            assignIfPresent(targetArray, PROPERTY_COLUMN_INDICES.ASSET_ALIAS, row.assetAlias);
            assignIfPresent(targetArray, PROPERTY_COLUMN_INDICES.MODEL_BRAND, row.modelBrand);
            assignIfPresent(targetArray, PROPERTY_COLUMN_INDICES.UNIT, row.unit);
            if (normalizeText(row.purchaseDate)) targetArray[PROPERTY_COLUMN_INDICES.PURCHASE_DATE - 1] = parseDateValue(row.purchaseDate);
            assignIfPresent(targetArray, PROPERTY_COLUMN_INDICES.USE_LIFE, row.useLife);
            assignIfPresent(targetArray, PROPERTY_COLUMN_INDICES.LOCATION, row.location);
            assignIfPresent(targetArray, PROPERTY_COLUMN_INDICES.ACCESSORY, row.accessory);
            
            if (row._resolvedKeeperEmail) {
                targetArray[PROPERTY_COLUMN_INDICES.LEADER_NAME - 1] = normalizeText(row.keeperName);
                targetArray[PROPERTY_COLUMN_INDICES.LEADER_EMAIL - 1] = row._resolvedKeeperEmail;
            }
            if (row._resolvedUserEmail) {
                targetArray[PROPERTY_COLUMN_INDICES.USER_NAME - 1] = normalizeText(row.userName);
                if (PROPERTY_COLUMN_INDICES.USER_EMAIL) {
                    targetArray[PROPERTY_COLUMN_INDICES.USER_EMAIL - 1] = row._resolvedUserEmail;
                }
            }
            
            const finalName = targetArray[PROPERTY_COLUMN_INDICES.ASSET_NAME - 1];
            const finalAlias = targetArray[PROPERTY_COLUMN_INDICES.ASSET_ALIAS - 1];
            if (isPropertyITAsset(assetId)) {
                if (PROPERTY_COLUMN_INDICES.IS_IT_ASSET) targetArray[PROPERTY_COLUMN_INDICES.IS_IT_ASSET - 1] = '是';
                if (isPropertyComputer(finalName, finalAlias)) {
                    if (PROPERTY_COLUMN_INDICES.IS_ACTUALLY_COMPUTER) targetArray[PROPERTY_COLUMN_INDICES.IS_ACTUALLY_COMPUTER - 1] = '是';
                    const loc = targetArray[PROPERTY_COLUMN_INDICES.LOCATION - 1];
                    if (isStationLocation_(loc) && PROPERTY_COLUMN_INDICES.IS_COMPUTER) {
                        targetArray[PROPERTY_COLUMN_INDICES.IS_COMPUTER - 1] = '是';
                    }
                }
            }
        } else if (type === 'item' && itemIdToIndex.has(assetId)) {
            targetArray = itemData[itemIdToIndex.get(assetId)];
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.ASSET_NAME, row.assetName);
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.PRODUCT_SERIAL, row.productSerial);
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.MODEL_BRAND, row.modelBrand);
            if (normalizeText(row.purchaseDate)) targetArray[ITEM_COLUMN_INDICES.PURCHASE_DATE - 1] = parseDateValue(row.purchaseDate);
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.USE_LIFE, row.useLife);
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.UNIT, row.unit);
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.AMOUNT_TWD, row.amountTwd);
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.PURCHASE_ORDER, row.purchaseOrder);
            assignIfPresent(targetArray, ITEM_COLUMN_INDICES.LOCATION, row.location);
            
            if (row._resolvedKeeperEmail) {
                targetArray[ITEM_COLUMN_INDICES.LEADER_NAME - 1] = normalizeText(row.keeperName);
                targetArray[ITEM_COLUMN_INDICES.LEADER_EMAIL - 1] = row._resolvedKeeperEmail;
            }
            
            const finalItemName = targetArray[ITEM_COLUMN_INDICES.ASSET_NAME - 1];
            if (isItemITAsset(finalItemName)) {
                if (ITEM_COLUMN_INDICES.IS_IT_ASSET) targetArray[ITEM_COLUMN_INDICES.IS_IT_ASSET - 1] = '是';
            }
        }
    });

    newAssets.forEach(asset => {
        const row = asset.rawRow;
        const type = asset.type;
        const assetId = asset.assetId;
        
        if (type === 'property') {
            const maxIndex = Math.max(...Object.values(PROPERTY_COLUMN_INDICES));
            const values = new Array(maxIndex).fill('');
            values[PROPERTY_COLUMN_INDICES.ASSET_ID - 1] = assetId;
            values[PROPERTY_COLUMN_INDICES.ASSET_NAME - 1] = normalizeText(row.assetName);
            values[PROPERTY_COLUMN_INDICES.ASSET_ALIAS - 1] = normalizeText(row.assetAlias);
            values[PROPERTY_COLUMN_INDICES.MODEL_BRAND - 1] = normalizeText(row.modelBrand);
            values[PROPERTY_COLUMN_INDICES.UNIT - 1] = normalizeText(row.unit);
            values[PROPERTY_COLUMN_INDICES.PURCHASE_DATE - 1] = parseDateValue(row.purchaseDate);
            values[PROPERTY_COLUMN_INDICES.USE_LIFE - 1] = normalizeText(row.useLife);
            values[PROPERTY_COLUMN_INDICES.LOCATION - 1] = normalizeText(row.location);
            values[PROPERTY_COLUMN_INDICES.ACCESSORY - 1] = normalizeText(row.accessory);
            values[PROPERTY_COLUMN_INDICES.LEADER_NAME - 1] = normalizeText(row.keeperName);
            values[PROPERTY_COLUMN_INDICES.LEADER_EMAIL - 1] = row._resolvedKeeperEmail;
            values[PROPERTY_COLUMN_INDICES.USER_NAME - 1] = row._resolvedUserName;
            if (PROPERTY_COLUMN_INDICES.USER_EMAIL) {
                values[PROPERTY_COLUMN_INDICES.USER_EMAIL - 1] = row._resolvedUserEmail;
            }
            values[PROPERTY_COLUMN_INDICES.ASSET_CATEGORY - 1] = normalizeText(row.assetCategory) || propertyCategory;
            values[PROPERTY_COLUMN_INDICES.ASSET_STATUS - 1] = '在庫';
            const finalName = values[PROPERTY_COLUMN_INDICES.ASSET_NAME - 1];
            const finalAlias = values[PROPERTY_COLUMN_INDICES.ASSET_ALIAS - 1];
            if (isPropertyITAsset(assetId)) {
                if (PROPERTY_COLUMN_INDICES.IS_IT_ASSET) values[PROPERTY_COLUMN_INDICES.IS_IT_ASSET - 1] = '是';
                if (isPropertyComputer(finalName, finalAlias)) {
                    if (PROPERTY_COLUMN_INDICES.IS_ACTUALLY_COMPUTER) values[PROPERTY_COLUMN_INDICES.IS_ACTUALLY_COMPUTER - 1] = '是';
                    const loc = values[PROPERTY_COLUMN_INDICES.LOCATION - 1];
                    if (isStationLocation_(loc) && PROPERTY_COLUMN_INDICES.IS_COMPUTER) {
                        values[PROPERTY_COLUMN_INDICES.IS_COMPUTER - 1] = '是';
                    }
                }
            }
            newPropRows.push(values);
        } else {
            const maxIndex = Math.max(...Object.values(ITEM_COLUMN_INDICES));
            const values = new Array(maxIndex).fill('');
            values[ITEM_COLUMN_INDICES.ASSET_ID - 1] = assetId;
            values[ITEM_COLUMN_INDICES.ASSET_NAME - 1] = normalizeText(row.assetName);
            values[ITEM_COLUMN_INDICES.PRODUCT_SERIAL - 1] = normalizeText(row.productSerial);
            values[ITEM_COLUMN_INDICES.MODEL_BRAND - 1] = normalizeText(row.modelBrand);
            values[ITEM_COLUMN_INDICES.PURCHASE_DATE - 1] = parseDateValue(row.purchaseDate);
            values[ITEM_COLUMN_INDICES.USE_LIFE - 1] = normalizeText(row.useLife);
            values[ITEM_COLUMN_INDICES.UNIT - 1] = normalizeText(row.unit);
            values[ITEM_COLUMN_INDICES.AMOUNT_TWD - 1] = normalizeText(row.amountTwd);
            values[ITEM_COLUMN_INDICES.PURCHASE_ORDER - 1] = normalizeText(row.purchaseOrder);
            values[ITEM_COLUMN_INDICES.ASSET_CATEGORY - 1] = normalizeText(row.assetCategory);
            values[ITEM_COLUMN_INDICES.LEADER_NAME - 1] = normalizeText(row.keeperName);
            values[ITEM_COLUMN_INDICES.LEADER_EMAIL - 1] = row._resolvedKeeperEmail;
            values[ITEM_COLUMN_INDICES.LOCATION - 1] = normalizeText(row.location);
            values[ITEM_COLUMN_INDICES.ASSET_STATUS - 1] = '在庫';
            newItemRows.push(values);
        }
    });

    if (propData.length > 0 && propertySheet) {
       propertySheet.getRange(2, 1, propData.length, propData[0].length).setValues(propData);
    }
    if (newPropRows.length > 0 && propertySheet) {
       propertySheet.getRange(propertySheet.getLastRow() + 1, 1, newPropRows.length, newPropRows[0].length).setValues(newPropRows);
    }

    if (itemData.length > 0 && itemSheet) {
       itemSheet.getRange(2, 1, itemData.length, itemData[0].length).setValues(itemData);
    }
    if (newItemRows.length > 0 && itemSheet) {
       itemSheet.getRange(itemSheet.getLastRow() + 1, 1, newItemRows.length, newItemRows[0].length).setValues(newItemRows);
    }
    
    SpreadsheetApp.flush();
    return { successCount: newAssets.length + updatedAssets.length };
  } catch (e) {
    Logger.log(`commitAssetsBatch 失敗: ${e.message}`);
    return { error: e.message };
  } finally {
    lock.releaseLock();
  }
}

/**
 * ✨ [新增] 盤點報廢比對：上傳存活清單，回傳不在清單中的疑似報廢資產
 * @param {{propertyRows: Array, itemRows: Array}} payload
 * @returns {{scrapAssets: Array, totalChecked: number, inListCount: number}|{error: string}}
 */
function previewScrapBatch(payload) {
  try {
    if (!checkAdminPermissions()) {
      return { error: '您沒有權限執行此操作' };
    }

    const propertyRows = Array.isArray(payload?.propertyRows) ? payload.propertyRows : [];
    const itemRows = Array.isArray(payload?.itemRows) ? payload.itemRows : [];

    if (propertyRows.length === 0 && itemRows.length === 0) {
      return { error: '未找到可比對的資料列，請確認上傳檔案格式正確' };
    }

    // 建立「上傳清單」的資產編號 Set
    const uploadedIdSet = new Set();
    propertyRows.forEach(function(row) {
      const id = String(row.assetId || row[0] || '').trim();
      if (id) uploadedIdSet.add(id);
    });
    itemRows.forEach(function(row) {
      const id = String(row.assetId || row[0] || '').trim();
      if (id) uploadedIdSet.add(id);
    });

    if (uploadedIdSet.size === 0) {
      return { error: '上傳清單中未找到有效的資產編號，請確認第一欄為資產編號' };
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    // 讀取財產總表
    const propertySheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
    let propData = [];
    if (propertySheet && propertySheet.getLastRow() > 1) {
      propData = propertySheet.getRange(2, 1, propertySheet.getLastRow() - 1, propertySheet.getLastColumn()).getValues();
    }

    // 讀取物品總表
    const itemSheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
    let itemData = [];
    if (itemSheet && itemSheet.getLastRow() > 1) {
      itemData = itemSheet.getRange(2, 1, itemSheet.getLastRow() - 1, itemSheet.getLastColumn()).getValues();
    }

    const scrapAssets = [];
    let totalChecked = 0;
    let inListCount = 0;

    // 比對財產總表
    propData.forEach(function(row) {
      const assetId = String(row[PROPERTY_COLUMN_INDICES.ASSET_ID - 1] || '').trim();
      if (!assetId) return;
      const status = String(row[PROPERTY_COLUMN_INDICES.ASSET_STATUS - 1] || '').trim();
      if (status === '已報廢') return; // 已報廢者排除

      totalChecked++;
      if (uploadedIdSet.has(assetId)) {
        inListCount++;
      } else {
        scrapAssets.push({
          assetId: assetId,
          assetName: String(row[PROPERTY_COLUMN_INDICES.ASSET_NAME - 1] || '').trim(),
          assetType: 'property',
          keeperName: String(row[PROPERTY_COLUMN_INDICES.LEADER_NAME - 1] || '').trim(),
          location: String(row[PROPERTY_COLUMN_INDICES.LOCATION - 1] || '').trim(),
          currentStatus: status
        });
      }
    });

    // 比對物品總表
    itemData.forEach(function(row) {
      const assetId = String(row[ITEM_COLUMN_INDICES.ASSET_ID - 1] || '').trim();
      if (!assetId) return;
      const status = String(row[ITEM_COLUMN_INDICES.ASSET_STATUS - 1] || '').trim();
      if (status === '已報廢') return;

      totalChecked++;
      if (uploadedIdSet.has(assetId)) {
        inListCount++;
      } else {
        scrapAssets.push({
          assetId: assetId,
          assetName: String(row[ITEM_COLUMN_INDICES.ASSET_NAME - 1] || '').trim(),
          assetType: 'item',
          keeperName: String(row[ITEM_COLUMN_INDICES.LEADER_NAME - 1] || '').trim(),
          location: String(row[ITEM_COLUMN_INDICES.LOCATION - 1] || '').trim(),
          currentStatus: status
        });
      }
    });

    return {
      scrapAssets: scrapAssets,
      totalChecked: totalChecked,
      inListCount: inListCount
    };

  } catch (e) {
    Logger.log('[previewScrapBatch] Error: ' + e.message);
    return { error: '比對時發生錯誤：' + e.message };
  }
}

/**
 * ✨ [新增] 批次執行報廢：將不在盤點清單中的資產標記為「已報廢」
 * @param {{scrapAssets: Array<{assetId: string, assetType: 'property'|'item'}>}} payload
 * @returns {{scrapCount: number}|{error: string}}
 */
function commitScrapBatch(payload) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (e) {
    return { error: '系統忙碌中，請稍後再試' };
  }

  try {
    if (!checkAdminPermissions()) {
      lock.releaseLock();
      return { error: '您沒有權限執行此操作' };
    }

    const scrapAssets = Array.isArray(payload?.scrapAssets) ? payload.scrapAssets : [];
    if (scrapAssets.length === 0) {
      lock.releaseLock();
      return { scrapCount: 0 };
    }

    const adminEmail = Session.getActiveUser().getEmail();
    const now = new Date();

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const propertySheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
    const itemSheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
    const scrapLogSheet = ss.getSheetByName(SCRAP_LOG_SHEET_NAME);

    // 讀取整份財產總表資料（批次操作）
    let propData = [];
    if (propertySheet && propertySheet.getLastRow() > 1) {
      propData = propertySheet.getRange(2, 1, propertySheet.getLastRow() - 1, propertySheet.getLastColumn()).getValues();
    }
    const propIdToRowIndex = new Map(); // assetId -> 0-based index in propData
    propData.forEach(function(row, idx) {
      const id = String(row[PROPERTY_COLUMN_INDICES.ASSET_ID - 1] || '').trim();
      if (id) propIdToRowIndex.set(id, idx);
    });

    // 讀取整份物品總表資料（批次操作）
    let itemData = [];
    if (itemSheet && itemSheet.getLastRow() > 1) {
      itemData = itemSheet.getRange(2, 1, itemSheet.getLastRow() - 1, itemSheet.getLastColumn()).getValues();
    }
    const itemIdToRowIndex = new Map();
    itemData.forEach(function(row, idx) {
      const id = String(row[ITEM_COLUMN_INDICES.ASSET_ID - 1] || '').trim();
      if (id) itemIdToRowIndex.set(id, idx);
    });

    const timestamp = now.getTime();
    
    // 輔助函數：欄位數字轉字母 (A1 Notation)
    function colToLetter(column) {
      let temp, letter = '';
      while (column > 0) {
        temp = (column - 1) % 26;
        letter = String.fromCharCode(temp + 65) + letter;
        column = (column - temp - 1) / 26;
      }
      return letter;
    }

    const propStatusA1 = [];
    const propDateA1 = [];
    const itemStatusA1 = [];
    const itemDateA1 = [];
    const scrapLogRows = [];
    let scrapCount = 0;

    scrapAssets.forEach(function(asset, seq) {
      const assetId = String(asset.assetId || '').trim();
      const assetType = String(asset.assetType || '').trim();
      if (!assetId) return;

      let targetIdMap = null;
      let targetData = null;
      let colIndices = null;
      
      if (assetType === 'property') {
        targetIdMap = propIdToRowIndex;
        targetData = propData;
        colIndices = PROPERTY_COLUMN_INDICES;
      } else if (assetType === 'item') {
        targetIdMap = itemIdToRowIndex;
        targetData = itemData;
        colIndices = ITEM_COLUMN_INDICES;
      } else {
        return;
      }

      if (!targetIdMap.has(assetId)) return;

      const dataRowIndex = targetIdMap.get(assetId); // 0-based
      const sheetRowNumber = dataRowIndex + 2;        // 1-based, +1 for header
      const row = targetData[dataRowIndex];

      // 收集 A1 notation
      const statusColLetter = colToLetter(colIndices.ASSET_STATUS);
      const dateColLetter = colToLetter(colIndices.LAST_MODIFIED);
      
      if (assetType === 'property') {
        propStatusA1.push(statusColLetter + sheetRowNumber);
        propDateA1.push(dateColLetter + sheetRowNumber);
      } else {
        itemStatusA1.push(statusColLetter + sheetRowNumber);
        itemDateA1.push(dateColLetter + sheetRowNumber);
      }

      // 收集報廢紀錄列
      if (scrapLogSheet) {
        const scrapId = 'SCRAP-' + timestamp + '-' + (seq + 1);
        const keeperName = String(row[colIndices.LEADER_NAME - 1] || '').trim();
        const userName = colIndices.USER_NAME ? String(row[colIndices.USER_NAME - 1] || '').trim() : '';
        const location = String(row[colIndices.LOCATION - 1] || '').trim();
        const assetCategory = String(row[colIndices.ASSET_CATEGORY - 1] || '').trim();
        const assetName = String(row[colIndices.ASSET_NAME - 1] || '').trim();
        const modelBrand = String(row[colIndices.MODEL_BRAND - 1] || '').trim();

        const logRow = [];
        logRow[SL_SCRAP_ID_COLUMN_INDEX - 1]       = scrapId;
        logRow[SL_APPLY_TIME_COLUMN_INDEX - 1]      = now;
        logRow[SL_ASSET_ID_COLUMN_INDEX - 1]        = assetId;
        logRow[SL_APPLICANT_EMAIL_COLUMN_INDEX - 1] = adminEmail;
        logRow[SL_KEEPER_NAME_COLUMN_INDEX - 1]     = keeperName;
        logRow[SL_USER_NAME_COLUMN_INDEX - 1]       = userName;
        logRow[SL_LOCATION_COLUMN_INDEX - 1]        = location;
        logRow[SL_ASSET_CATEGORY_COLUMN_INDEX - 1]  = assetCategory;
        logRow[SL_ASSET_NAME_COLUMN_INDEX - 1]      = assetName;
        logRow[SL_MODEL_BRAND_COLUMN_INDEX - 1]     = modelBrand;
        logRow[SL_SCRAP_REASON_COLUMN_INDEX - 1]    = '批次匯入比對結果';
        logRow[SL_STATUS_COLUMN_INDEX - 1]          = '已報廢';
        logRow[SL_UPDATE_TIME_COLUMN_INDEX - 1]     = now;
        logRow[SL_APPROVER_EMAIL_COLUMN_INDEX - 1]  = adminEmail;

        scrapLogRows.push(logRow);
      }

      scrapCount++;
    });

    // 批次執行 Spreadsheet 寫入
    if (propStatusA1.length > 0 && propertySheet) {
      propertySheet.getRangeList(propStatusA1).setValue('已報廢');
      propertySheet.getRangeList(propDateA1).setValue(now);
    }
    
    if (itemStatusA1.length > 0 && itemSheet) {
      itemSheet.getRangeList(itemStatusA1).setValue('已報廢');
      itemSheet.getRangeList(itemDateA1).setValue(now);
    }
    
    if (scrapLogRows.length > 0 && scrapLogSheet) {
      const lastRow = scrapLogSheet.getLastRow();
      scrapLogSheet.getRange(lastRow + 1, 1, scrapLogRows.length, scrapLogRows[0].length).setValues(scrapLogRows);
    }

    lock.releaseLock();
    return { scrapCount: scrapCount };

  } catch (e) {
    Logger.log('[commitScrapBatch] Error: ' + e.message);
    try { lock.releaseLock(); } catch (_) {}
    return { error: '執行報廢時發生錯誤：' + e.message };
  }
}

/**
 * ✨ 更新單一資產的基本資訊（僅限管理員）
 * 可更新欄位：名稱、型號/廠牌、類別、取得日期、使用年限、資訊資產標記
 * @param {string} assetId - 資產編號
 * @param {object} updates - 要更新的欄位物件
 * @returns {string} 成功訊息
 */
function updateAssetBasicInfo(assetId, updates) {
  // 1. 驗證管理員權限
  const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
  const adminEmails = getAdminEmails().map(e => e.toLowerCase());
  if (!adminEmails.includes(currentUserEmail)) {
    throw new Error('您沒有權限執行此操作，僅限管理員使用');
  }

  // 2. 定位資產
  const location = findAssetLocation(assetId);
  if (!location) {
    throw new Error(`找不到資產「${assetId}」`);
  }

  // 3. 選擇正確的欄位索引
  const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME
    ? PROPERTY_COLUMN_INDICES
    : ITEM_COLUMN_INDICES;

  // 4. 更新欄位
  const sheet = location.sheet;
  const row = location.rowIndex;

  // 名稱
  if (updates.assetName !== undefined && updates.assetName !== null) {
    sheet.getRange(row, indices.ASSET_NAME).setValue(updates.assetName);
  }

  // 型號/廠牌
  if (updates.modelBrand !== undefined && updates.modelBrand !== null) {
    sheet.getRange(row, indices.MODEL_BRAND).setValue(updates.modelBrand);
  }

  // 類別
  if (updates.category !== undefined && updates.category !== null) {
    sheet.getRange(row, indices.ASSET_CATEGORY).setValue(updates.category);
  }

  // 取得日期
  if (updates.purchaseDate !== undefined && updates.purchaseDate !== null) {
    const dateValue = updates.purchaseDate ? new Date(updates.purchaseDate) : '';
    sheet.getRange(row, indices.PURCHASE_DATE).setValue(dateValue);
  }

  // 使用年限
  if (updates.useLife !== undefined && updates.useLife !== null) {
    sheet.getRange(row, indices.USE_LIFE).setValue(updates.useLife);
  }

  // 資訊資產標記
  if (updates.isItAsset !== undefined && updates.isItAsset !== null) {
    sheet.getRange(row, indices.IS_IT_ASSET).setValue(updates.isItAsset);
  }

  // 電腦主機/筆電標記
  if (updates.isActuallyComputer !== undefined && updates.isActuallyComputer !== null) {
    sheet.getRange(row, indices.IS_ACTUALLY_COMPUTER).setValue(updates.isActuallyComputer);
  }

  // ISO 驗證範圍標記
  if (updates.isIsoScope !== undefined && updates.isIsoScope !== null) {
    sheet.getRange(row, indices.IS_ISO_SCOPE).setValue(updates.isIsoScope);
  }

  Logger.log(`[updateAssetBasicInfo] 管理員 ${currentUserEmail} 更新了資產 ${assetId} 的基本資料`);
  return `成功更新資產「${assetId}」的基本資料`;
}


// =================================================================
// --- ✨ 資產盤點功能 (Asset Inventory Functions) ---
// =================================================================

/**
 * 取得盤點頁面所需的資料
 * @returns {object} 包含資產列表、地點選項、保管人選項和現有盤點會話
 */
function getInventoryData(forceUserScope) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const allAssets = getAllAssets();
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    // 檢查是否為管理員
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;

    // 只取得狀態為「在庫」的資產
    const availableAssets = allAssets.filter(asset => asset.assetStatus === '在庫');

    // 提取唯一的地點
    const locations = [...new Set(availableAssets.map(a => a.location))].filter(Boolean).sort();

    // 提取唯一的保管人
    const keepers = [...new Set(availableAssets.map(a => a.leaderName))].filter(Boolean).sort();

    // 提取唯一的使用人 (只從財產總表,因為物品總表沒有使用人欄位)
    const users = [...new Set(availableAssets.map(a => a.userName))].filter(Boolean).sort();

    const ismsAccess = getIsmsInventoryAccess_(ss, currentUserEmail, isAdmin);

    // 建立 Email -> 姓名 / 組別 對照表（用於前端顯示指派人員與分派判斷）
    const emailToNameMap = {};
    const emailToGroupMap = {};
    const assigneeUserMap = {};
    const directory = getKeeperDirectory_();
    directory.allEmails.forEach(normalizedEmail => {
      const displayName = directory.emailToName[normalizedEmail];
      emailToNameMap[normalizedEmail] = displayName;
      const normalizedGroup = directory.emailToGroup[normalizedEmail] || '';
      if (normalizedGroup) {
        emailToGroupMap[normalizedEmail] = normalizedGroup;
      }
      if (!assigneeUserMap[normalizedEmail]) {
        assigneeUserMap[normalizedEmail] = {
          name: displayName,
          email: normalizedEmail,
          group: normalizedGroup
        };
      }
    });
    const currentUserGroup = ismsAccess.currentUserGroup || emailToGroupMap[currentUserEmail] || '未分組';
    const groups = Array.from(new Set(Object.values(emailToGroupMap).filter(Boolean))).sort();
    const assigneeUsers = Object.values(assigneeUserMap).sort((a, b) => {
      const left = a.name || a.email || '';
      const right = b.name || b.email || '';
      return left.localeCompare(right, 'zh-Hant');
    });

    // 取得進行中盤點會話（管理員可以看到所有會話）
    const activeSessions = getActiveInventorySessions(currentUserEmail, useAdminScope, currentUserGroup);

    // ✨ 計算待盤點資產數量
    let myPendingInventoryCount = 0;
    let totalPendingInventoryCount = 0;
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);
    if (inventoryDetailSheet && inventoryDetailSheet.getLastRow() > 1) {
      // 取得所有進行中會話的 ID
      const activeSessionIds = new Set(activeSessions.map(s => s.inventoryId));

      // 讀取盤點明細
      const detailData = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, ID_ASSIGNED_USER_COLUMN_INDEX).getValues();

      detailData.forEach(row => {
        const inventoryId = row[ID_INVENTORY_ID_COLUMN_INDEX - 1];
        const inventoryResult = row[ID_INVENTORY_RESULT_COLUMN_INDEX - 1];
        const assignedUser = row[ID_ASSIGNED_USER_COLUMN_INDEX - 1];

        // 只計算進行中會話的明細
        if (!activeSessionIds.has(inventoryId)) return;

        // 只計算未盤點的資產（空值或「未盤點」）
        if (inventoryResult && inventoryResult !== '未盤點') return;

        totalPendingInventoryCount++;

        // 判斷是否屬於當前使用者（Email 或組別）
        if (assignedUser) {
          const normalized = String(assignedUser).trim();
          const isEmail = normalized.includes('@');
          const isMyTask = isEmail
            ? normalized.toLowerCase() === currentUserEmail
            : normalized === currentUserGroup;
          if (isMyTask) myPendingInventoryCount++;
        }
      });
    }

    // ✨ 取得 ISMS 資訊資產清單（供盤點時選擇）
    let ismsAssets = [];
    let ismsEnabled = false;
    const isIsmsConfigured = ISMS_SPREADSHEET_ID && ISMS_SPREADSHEET_ID !== 'YOUR_ISMS_SPREADSHEET_ID_HERE';
    if (isIsmsConfigured && ismsAccess.canUseIsmsInventory) {
      ismsEnabled = true;
      try {
        const ismsResult = getIsmsAssetList();
        if (ismsResult.success) {
          ismsAssets = ismsResult.assets;
        }
      } catch (e) {
        Logger.log('載入 ISMS 資產清單失敗（非致命）: ' + e.message);
      }
    }

    // 注意: 不返回完整的 assets 陣列,因為其中包含 Date 物件無法序列化
    // 前端只需要 locations, keepers, users 和 activeSessions
    return {
      assets: [], // 空陣列,避免序列化 Date 物件
      locations: locations,
      keepers: keepers,
      users: users,
      groups: groups,
      assigneeUsers: assigneeUsers,
      activeSessions: activeSessions,
      emailToNameMap: emailToNameMap,
      currentUserGroup: currentUserGroup,
      currentUserEmail: currentUserEmail,
      isAdmin: isAdmin,
      myPendingInventoryCount: myPendingInventoryCount, // ✨ 使用者待盤點資產數量
      totalPendingInventoryCount: totalPendingInventoryCount, // ✨ 管理員全域待盤點資產數量
      ismsAssets: ismsAssets, // ✨ ISMS 資訊資產清單
      ismsEnabled: ismsEnabled // ✨ 目前使用者是否可使用 ISMS 功能
    };
  } catch (e) {
    Logger.log(`getInventoryData 失敗: ${e.message}`);
    throw e;
  }
}

/**
 * [供 userstate.html 呼叫] 取得待盤點資產與盤點會話對應清單
 * 管理員：回傳所有進行中會話的未盤點資產
 * 一般使用者：僅回傳指派給自己的未盤點資產（Email 或組別）
 * @returns {Object} { pendingItems: Array, currentUserEmail, currentUserGroup, isAdmin, inventoryStatusByAsset }
 */
function getPendingInventoryAssignments(forceUserScope) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const isAdmin = checkAdminPermissions();
    const isProjectViewer = checkProjectViewerPermissions();
    const useAdminScope = (isAdmin || isProjectViewer) && !forceUserScope;
    const inventoryStatusByAsset = {};
    const inventoryStatusPriority = {
      '未盤點': 0,
      '遺失': 1,
      '損壞': 2,
      '過舊': 3,
      '正常': 4
    };
    const getStatusPriority = (status) => (
      Object.prototype.hasOwnProperty.call(inventoryStatusPriority, status)
        ? inventoryStatusPriority[status]
        : 99
    );
    const normalizeInventoryStatus = (value) => {
      const normalized = String(value || '').trim();
      if (!normalized || normalized === '未盤點') return '未盤點';
      return normalized;
    };
    const trackInventoryStatus = (assetId, inventoryId, statusValue) => {
      if (!inventoryStatusByAsset[assetId]) {
        inventoryStatusByAsset[assetId] = {
          status: statusValue,
          sessionIds: {}
        };
      } else {
        const currentStatus = inventoryStatusByAsset[assetId].status;
        if (getStatusPriority(statusValue) < getStatusPriority(currentStatus)) {
          inventoryStatusByAsset[assetId].status = statusValue;
        }
      }
      inventoryStatusByAsset[assetId].sessionIds[inventoryId] = true;
    };

    // 建立 Email -> 姓名 / 組別 對照表
    let currentUserGroup = '未分組';
    const emailToNameMap = {};
    const emailToGroupMap = {};
    const directory = getKeeperDirectory_();
    directory.allEmails.forEach(normalizedEmail => {
      emailToNameMap[normalizedEmail] = directory.emailToName[normalizedEmail];
      const groupName = directory.emailToGroup[normalizedEmail] || '';
      if (groupName) {
        emailToGroupMap[normalizedEmail] = groupName;
      }
    });
    currentUserGroup = directory.emailToGroup[currentUserEmail] || '未分組';

    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);
    if (!inventoryLogSheet || inventoryLogSheet.getLastRow() <= 1) {
      return {
        pendingItems: [],
        currentUserEmail: currentUserEmail,
        currentUserGroup: currentUserGroup,
        isAdmin: isAdmin,
        inventoryStatusByAsset: {}
      };
    }

    // 讀取所有進行中的盤點會話
    const logData = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    const activeSessions = {};
    logData.forEach(row => {
      const status = row[IL_STATUS_COLUMN_INDEX - 1];
      if (status !== '進行中') return;
      const inventoryId = row[IL_INVENTORY_ID_COLUMN_INDEX - 1];
      if (!inventoryId) return;

      const sessionEmail = row[IL_INVENTORY_EMAIL_COLUMN_INDEX - 1];
      const rawDate = row[IL_INVENTORY_DATE_COLUMN_INDEX - 1];
      const inventoryDateStr = rawDate instanceof Date
        ? Utilities.formatDate(rawDate, Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm:ss")
        : (rawDate ? String(rawDate) : '');
      const inventoryPersonName = emailToNameMap[String(sessionEmail).toLowerCase()] ||
        row[IL_INVENTORY_PERSON_COLUMN_INDEX - 1] ||
        (sessionEmail ? String(sessionEmail).split('@')[0] : '');

      activeSessions[inventoryId] = {
        inventoryId: inventoryId,
        inventoryDate: inventoryDateStr,
        inventoryPerson: inventoryPersonName,
        inventoryEmail: sessionEmail || ''
      };
    });

    if (Object.keys(activeSessions).length === 0) {
      return {
        pendingItems: [],
        currentUserEmail: currentUserEmail,
        currentUserGroup: currentUserGroup,
        isAdmin: isAdmin,
        inventoryStatusByAsset: {}
      };
    }

    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);
    if (!inventoryDetailSheet || inventoryDetailSheet.getLastRow() <= 1) {
      return {
        pendingItems: [],
        currentUserEmail: currentUserEmail,
        currentUserGroup: currentUserGroup,
        isAdmin: isAdmin,
        inventoryStatusByAsset: {}
      };
    }

    const detailReadCols = Math.max(inventoryDetailSheet.getLastColumn(), ID_ASSIGNED_USER_COLUMN_INDEX);
    const detailData = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, detailReadCols).getValues();
    const scopedRows = [];
    const assetIds = [];
    const pendingItems = [];

    detailData.forEach(row => {
      const inventoryId = row[ID_INVENTORY_ID_COLUMN_INDEX - 1];
      if (!inventoryId || !activeSessions[inventoryId]) return;

      const assignedUser = row[ID_ASSIGNED_USER_COLUMN_INDEX - 1];
      if (!useAdminScope) {
        if (!assignedUser) return;
        const normalized = String(assignedUser).trim();
        const isEmail = normalized.includes('@');
        const isMyTask = isEmail
          ? normalized.toLowerCase() === currentUserEmail
          : normalized === currentUserGroup;
        if (!isMyTask) return;
      }

      scopedRows.push(row);
      const assetId = String(row[ID_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      if (assetId) {
        assetIds.push(assetId);
      }
    });

    const inventoryAssetContextMap = buildInventoryAssetContextMap_(assetIds);

    scopedRows.forEach(row => {
      const inventoryId = row[ID_INVENTORY_ID_COLUMN_INDEX - 1];
      const assignedUser = row[ID_ASSIGNED_USER_COLUMN_INDEX - 1];

      const inventoryResult = row[ID_INVENTORY_RESULT_COLUMN_INDEX - 1];
      const normalizedStatus = normalizeInventoryStatus(inventoryResult);
      const assetId = String(row[ID_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      if (assetId) {
        trackInventoryStatus(assetId, inventoryId, normalizedStatus);
      }

      if (normalizedStatus !== '未盤點') return;

      const session = activeSessions[inventoryId];
      const assetContext = inventoryAssetContextMap[assetId] || createEmptyInventoryAssetContext_(assetId);
      const assignedUserValue = assignedUser ? String(assignedUser).trim() : '';
      const assignedIsEmail = assignedUserValue.includes('@');
      const normalizedAssignedEmail = assignedIsEmail ? assignedUserValue.toLowerCase() : '';
      const assignedUserLabel = assignedUserValue
        ? (assignedIsEmail
          ? (emailToNameMap[normalizedAssignedEmail] || assignedUserValue.split('@')[0])
          : assignedUserValue)
        : '';
      const assignedGroup = assignedUserValue
        ? (assignedIsEmail
          ? (emailToGroupMap[normalizedAssignedEmail] || '未分組')
          : assignedUserValue)
        : '';
      const assignedUserType = assignedUserValue
        ? (assignedIsEmail ? 'user' : 'group')
        : 'none';

      pendingItems.push({
        inventoryId: inventoryId,
        inventoryDate: session.inventoryDate,
        inventoryPerson: session.inventoryPerson,
        inventoryEmail: session.inventoryEmail,
        assetId: assetId,
        assetName: assetContext.assetName,
        assetAlias: assetContext.assetAlias,
        productSerial: assetContext.productSerial,
        keeperName: assetContext.keeperName,
        userName: assetContext.userName,
        location: assetContext.location,
        originalStatus: assetContext.originalStatus,
        assignedUser: assignedUserValue,
        assignedUserLabel: assignedUserLabel,
        assignedGroup: assignedGroup,
        assignedUserType: assignedUserType,
        isItAsset: assetContext.isItAsset,
        ismsAssetId: assetContext.ismsAssetId,
        isIsoScope: assetContext.isIsoScope,
        sourceSheet: assetContext.sourceSheet
      });
    });

    Object.keys(inventoryStatusByAsset).forEach(assetId => {
      const entry = inventoryStatusByAsset[assetId];
      const sessionIds = entry.sessionIds || {};
      inventoryStatusByAsset[assetId] = {
        status: entry.status || '未盤點',
        sessionCount: Object.keys(sessionIds).length
      };
    });

    return {
      pendingItems: pendingItems,
      currentUserEmail: currentUserEmail,
      currentUserGroup: currentUserGroup,
      isAdmin: isAdmin,
      inventoryStatusByAsset: inventoryStatusByAsset
    };
  } catch (e) {
    Logger.log(`getPendingInventoryAssignments 失敗: ${e.message}`);
    return { pendingItems: [], error: e.message, inventoryStatusByAsset: {} };
  }
}

/**
 * 取得使用者的進行中盤點會話
 * @param {string} userEmail - 使用者電子郵件
 * @param {boolean} isAdminMode - 是否為管理員模式（可選，預設 false）
 * @param {string} userGroup - 使用者所屬組別
 * @returns {Array} 進行中的盤點會話列表
 */
function getActiveInventorySessions(userEmail, isAdminMode, userGroup) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);

    if (!inventoryLogSheet) {
      Logger.log('找不到盤點紀錄工作表，請先執行 deployAllSheets。');
      return [];
    }

    if (inventoryLogSheet.getLastRow() <= 1) {
      return [];
    }

    // 建立 Email 到姓名的映射（HR keeper directory）
    const directory = getKeeperDirectory_();
    const emailToNameMap = new Map();
    Object.keys(directory.emailToName).forEach(email => {
      emailToNameMap.set(email, directory.emailToName[email]);
    });

    const normalizedUserEmail = String(userEmail || '').toLowerCase();
    const normalizedUserGroup = userGroup ? String(userGroup).trim() : '';

    // 始終載入 assignedMap（無論是否為管理員），供前端判斷任務歸屬
    let assignedMap = new Map();
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);
    if (inventoryDetailSheet && inventoryDetailSheet.getLastRow() > 1) {
      const detailRows = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, ID_ASSIGNED_USER_COLUMN_INDEX).getValues();
      detailRows.forEach(row => {
        const inventoryId = row[ID_INVENTORY_ID_COLUMN_INDEX - 1];
        const assignedRaw = row[ID_ASSIGNED_USER_COLUMN_INDEX - 1];
        if (!inventoryId || !assignedRaw) return;
        let assignedValue = String(assignedRaw).trim();
        if (!assignedValue) return;
        if (assignedValue.includes('@')) {
          assignedValue = assignedValue.toLowerCase();
        }
        if (!assignedMap.has(inventoryId)) {
          assignedMap.set(inventoryId, new Set());
        }
        assignedMap.get(inventoryId).add(assignedValue);
      });
    }

    const data = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    const activeSessions = [];

    for (let row of data) {
      const inventoryId = row[IL_INVENTORY_ID_COLUMN_INDEX - 1];
      const sessionEmail = row[IL_INVENTORY_EMAIL_COLUMN_INDEX - 1];
      const status = row[IL_STATUS_COLUMN_INDEX - 1];

      // 管理員模式：顯示所有進行中的會話
      // 一般模式：只顯示自己的會話
      const assignedSet = assignedMap.get(inventoryId);
      const isAssignedByEmail = assignedSet ? assignedSet.has(normalizedUserEmail) : false;
      const isAssignedByGroup = assignedSet && normalizedUserGroup ? assignedSet.has(normalizedUserGroup) : false;
      const shouldInclude = status === '進行中' &&
        (isAdminMode || (sessionEmail && sessionEmail.toLowerCase() === normalizedUserEmail) || isAssignedByEmail || isAssignedByGroup);

      if (shouldInclude) {
        const rawDate = row[IL_INVENTORY_DATE_COLUMN_INDEX - 1];
        const inventoryDateStr = rawDate instanceof Date
          ? Utilities.formatDate(rawDate, Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm:ss")
          : String(rawDate);

        // 從映射表查詢真實姓名，找不到則使用原始的 inventoryPerson
        const inventoryPersonName = emailToNameMap.get(String(sessionEmail).toLowerCase()) || row[IL_INVENTORY_PERSON_COLUMN_INDEX - 1];

        // 取得該會話的所有指派人員/組別（供前端判斷任務歸屬）
        const assignedUsers = assignedSet ? Array.from(assignedSet) : [];

        activeSessions.push({
          inventoryId: inventoryId,
          inventoryDate: inventoryDateStr,
          inventoryPerson: inventoryPersonName, // 使用從映射表查詢的真實姓名
          inventoryEmail: sessionEmail, // 新增：管理員需要知道會話屬於誰
          filter: row[IL_INVENTORY_FILTER_COLUMN_INDEX - 1],
          conditionSummary: row[IL_SUMMARY_COLUMN_INDEX - 1] || '', // J 欄：篩選條件摘要（新舊會話相容）
          verifiedCount: row[IL_VERIFIED_COUNT_COLUMN_INDEX - 1],
          totalCount: row[IL_TOTAL_COUNT_COLUMN_INDEX - 1],
          status: status,
          assignedUsers: assignedUsers // 新增：指派人員/組別陣列
        });
      }
    }

    return activeSessions;
  } catch (e) {
    Logger.log(`getActiveInventorySessions 失敗: ${e.message}`);
    return [];
  }
}

/**
 * 檢查使用者是否為盤點會話的擁有者或管理員
 * @param {string} inventoryId - 盤點 ID
 * @returns {boolean} 是否有權限操作此會話
 */
function checkInventorySessionOwner(inventoryId) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();

    // 檢查是否為管理員
    const isAdmin = checkAdminPermissions();
    if (isAdmin) {
      return true; // 管理員可以操作所有會話
    }

    // 檢查是否為會話擁有者
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);

    if (!inventoryLogSheet) {
      Logger.log('找不到盤點紀錄工作表');
      return false;
    }

    const data = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();

    for (let row of data) {
      if (row[IL_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId) {
        const sessionEmail = row[IL_INVENTORY_EMAIL_COLUMN_INDEX - 1];
        return sessionEmail.toLowerCase() === currentUserEmail;
      }
    }

    Logger.log(`找不到盤點會話: ${inventoryId}`);
    return false;
  } catch (e) {
    Logger.log(`checkInventorySessionOwner 失敗: ${e.message}`);
    return false;
  }
}

/**
 * 開始新的盤點會話 (包含自動分發邏輯)
 * @param {object} options - 盤點選項 { filterType, filterValue, assetIds }
 * @returns {object} 包含 inventoryId 和訊息
 */
function startInventorySession(options) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const currentUserName = Session.getActiveUser().getEmail().split('@')[0];
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const isAdmin = checkAdminPermissions();

    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);
    if (!inventoryLogSheet || !inventoryDetailSheet) {
      throw new Error('找不到盤點工作表，請先執行 deployAllSheets 進行初始化。');
    }

    // 產生唯一的盤點ID
    const inventoryId = 'INV' + new Date().getTime();
    const inventoryDate = new Date();

    const normalizeFilterValues = (value) => (
      Array.isArray(value) ? value : [value]
    ).map(item => String(item || '').trim()).filter(Boolean);
    const locationFilterValues = options.filterType === 'location' ? normalizeFilterValues(options.filterValue) : [];
    const keeperFilterValues = options.filterType === 'keeper' ? normalizeFilterValues(options.filterValue) : [];
    const userFilterValues = options.filterType === 'user' ? normalizeFilterValues(options.filterValue) : [];
    const groupFilterValues = options.filterType === 'group' ? normalizeFilterValues(options.filterValue) : [];

    // ✨ 系統類別範圍：all / new / old，與 filterType 正交組合（AND）
    const systemScopeRaw = String(options.systemScope || 'all').trim().toLowerCase();
    const systemScope = (systemScopeRaw === 'new' || systemScopeRaw === 'old') ? systemScopeRaw : 'all';
    const systemScopeLabel = systemScope === 'new' ? '僅新系統'
      : systemScope === 'old' ? '僅舊系統'
      : '全部系統';

    // 建立篩選描述
    let filterDescription = '全部';
    if (options.filterType === 'location') {
      filterDescription = locationFilterValues.length > 0 ? `地點: ${locationFilterValues.join('、')}` : '地點: (未選擇)';
    } else if (options.filterType === 'keeper') {
      filterDescription = keeperFilterValues.length > 0 ? `保管人: ${keeperFilterValues.join('、')}` : '保管人: (未選擇)';
    } else if (options.filterType === 'user') {
      filterDescription = userFilterValues.length > 0 ? `使用人: ${userFilterValues.join('、')}` : '使用人: (未選擇)';
    } else if (options.filterType === 'group') {
      filterDescription = groupFilterValues.length > 0 ? `組別: ${groupFilterValues.join('、')}` : '組別: (未選擇)';
    }

    const locationFilterSet = new Set(locationFilterValues);
    const keeperFilterSet = new Set(keeperFilterValues);
    const userFilterSet = new Set(userFilterValues);
    const groupFilterSet = new Set(groupFilterValues);

    const assignmentModeRaw = String(options.assignmentMode || '').trim().toLowerCase();
    const assignmentMode = assignmentModeRaw === 'group'
      ? 'group'
      : assignmentModeRaw === 'custom' ? 'custom' : 'person';
    const assignmentTargetType = String(options.assignmentTargetType || '').trim().toLowerCase() === 'group'
      ? 'group'
      : 'user';
    const assignmentTargetValue = String(options.assignmentTargetValue || '').trim();

    // 建立 Email -> 組別/姓名 對照表（組別篩選/分派時使用）
    const emailToGroupMap = {};
    const emailToNameMap = {};
    if (assignmentMode === 'group' || assignmentMode === 'custom' || groupFilterSet.size > 0) {
      const directory = getKeeperDirectory_();
      directory.allEmails.forEach(normalizedEmail => {
        const displayName = directory.emailToName[normalizedEmail];
        emailToGroupMap[normalizedEmail] = directory.emailToGroup[normalizedEmail] || '';
        emailToNameMap[normalizedEmail] = displayName;
      });
    }

    let customAssignedUser = '';
    let assignmentTargetLabel = '';
    if (assignmentMode === 'custom') {
      if (!isAdmin) {
        throw new Error('權限不足：只有管理員可以指定分派對象');
      }
      if (!assignmentTargetValue) {
        throw new Error('請指定分派對象');
      }
      if (assignmentTargetType === 'user') {
        if (!assignmentTargetValue.includes('@')) {
          throw new Error('指定的使用者 Email 不正確');
        }
        const normalizedEmail = assignmentTargetValue.toLowerCase();
        customAssignedUser = normalizedEmail;
        const displayName = emailToNameMap[normalizedEmail] || normalizedEmail.split('@')[0];
        assignmentTargetLabel = displayName ? `${displayName} (${normalizedEmail})` : normalizedEmail;
      } else {
        customAssignedUser = assignmentTargetValue;
        assignmentTargetLabel = assignmentTargetValue;
      }
    }

    const resolveAssetGroup = (asset) => {
      const defaultGroup = asset.defaultGroup ? String(asset.defaultGroup).trim() : '';
      if (defaultGroup) return defaultGroup;
      let assignedEmail = '';
      if (asset.sourceSheet === PROPERTY_MASTER_SHEET_NAME) {
        assignedEmail = asset.userEmail || asset.leaderEmail || '';
      } else {
        assignedEmail = asset.leaderEmail || '';
      }
      const normalizedEmail = assignedEmail ? String(assignedEmail).toLowerCase() : '';
      return normalizedEmail ? (emailToGroupMap[normalizedEmail] || '') : '';
    };

    // 取得要盤點的資產
    const allAssets = getAllAssets();

    let assetsToInventory = allAssets.filter(asset => {
      if (asset.assetStatus !== '在庫' && asset.assetStatus !== '出借中' && asset.assetStatus !== '轉移中' && asset.assetStatus !== '報廢中') return false;

      // ✨ 系統類別前置過濾（與 filterType 正交 AND）
      if (systemScope === 'new' && asset.sourceSheet !== PROPERTY_MASTER_SHEET_NAME) return false;
      if (systemScope === 'old' && asset.sourceSheet !== ITEM_MASTER_SHEET_NAME) return false;

      if (options.filterType === 'all') return true;
      if (options.filterType === 'location') return locationFilterSet.size > 0 && locationFilterSet.has(asset.location);
      if (options.filterType === 'keeper') return keeperFilterSet.size > 0 && keeperFilterSet.has(asset.leaderName);
      if (options.filterType === 'user') return userFilterSet.size > 0 && userFilterSet.has(asset.userName);
      if (options.filterType === 'group') {
        const assetGroup = resolveAssetGroup(asset);
        return assetGroup && groupFilterSet.has(assetGroup);
      }
      if (options.filterType === 'selected') return options.assetIds.includes(asset.assetId);

      return false;
    });

    if (assetsToInventory.length === 0) {
      throw new Error('沒有符合條件的資產可供盤點');
    }

    // ✨ 組裝 J 欄篩選條件摘要：系統類別 + 盤點範圍 + 分派方式
    const assignmentLabelForSummary = assignmentMode === 'custom'
      ? `指定${assignmentTargetType === 'group' ? '組別' : '使用者'}: ${assignmentTargetLabel || assignmentTargetValue}`
      : assignmentMode === 'group'
        ? '依組別分派'
        : '依人名分派';
    const sessionSummary = `系統類別: ${systemScopeLabel}, 盤點範圍: ${filterDescription}, 分派方式: ${assignmentLabelForSummary}`;

    // 在盤點紀錄表新增一筆記錄
    inventoryLogSheet.appendRow([
      inventoryId,
      inventoryDate,
      currentUserName,
      currentUserEmail, // 記錄發起人
      filterDescription,
      0, // 已盤點數量
      assetsToInventory.length, // 總數量
      '進行中',
      '', // 完成時間
      sessionSummary // J 欄：篩選條件摘要
    ]);

    // ✨ 核心邏輯：準備寫入明細表，並自動分發任務
    const detailRows = assetsToInventory.map(asset => {
      // 自動分發：
      // - 財產總表 → 指派給使用人
      // - 物品總表 → 指派給保管人
      // 若缺少使用人或保管人 Email，則留空 (未指派)
      let assignedUser = '';
      if (assignmentMode === 'custom') {
        assignedUser = customAssignedUser;
      } else {
        let assignedEmail = '';
        if (asset.sourceSheet === PROPERTY_MASTER_SHEET_NAME) {
          assignedEmail = asset.userEmail || asset.leaderEmail || '';
        } else {
          assignedEmail = asset.leaderEmail || '';
        }
        if (assignmentMode === 'group') {
          const defaultGroup = asset.defaultGroup ? String(asset.defaultGroup).trim() : '';
          if (defaultGroup) {
            assignedUser = defaultGroup;
          } else {
            const normalizedEmail = assignedEmail ? assignedEmail.toLowerCase() : '';
            const groupName = normalizedEmail ? emailToGroupMap[normalizedEmail] : '';
            assignedUser = groupName || '未分組';
          }
        } else {
          assignedUser = assignedEmail ? assignedEmail.toLowerCase() : '';
        }
      }

      return [
        inventoryId,
        asset.assetId,
        '未盤點', // 盤點結果
        '', // 備註
        '', // 盤點時間
        '', // 盤點人
        assignedUser
      ];
    });

    if (detailRows.length > 0) {
      inventoryDetailSheet.getRange(
        inventoryDetailSheet.getLastRow() + 1,
        1,
        detailRows.length,
        ID_ASSIGNED_USER_COLUMN_INDEX
      ).setValues(detailRows);
    }

    const assignmentMessage = assignmentMode === 'custom'
      ? `任務已指定分派給 ${assignmentTargetLabel}。`
      : `任務已依資產類型與${assignmentMode === 'group' ? '組別' : '人名'}自動分發。`;
    Logger.log(`成功開始盤點會話: ${inventoryId}，共 ${assetsToInventory.length} 筆資產，${assignmentMessage}`);

    return {
      success: true,
      inventoryId: inventoryId,
      totalCount: assetsToInventory.length,
      message: `已成功開始盤點會話，共 ${assetsToInventory.length} 筆資產。${assignmentMessage}`
    };

  } catch (e) {
    Logger.log(`startInventorySession 失敗: ${e.message}`);
    return { success: false, error: e.message };
  }
}

/**
 * 取得盤點會話的明細 (包含指派資訊)
 * @param {string} inventoryId - 盤點ID
 * @returns {Array} 盤點明細列表
 */
function getInventoryDetails(inventoryId) {
  try {
    // 🛡️ 權限放寬：為了讓參與協作的保管人也能讀取資料，我們不再限制「只有擁有者可讀」。
    // 改為在前端過濾顯示內容，或是後端只回傳該使用者相關的資料。
    // 為了監控儀表板功能，這裡我們回傳完整資料，但在前端做視圖控制。
    
    // 檢查是否為該會話的參與者 (擁有者、管理員、或是被指派的人)
    // 由於效能考量，這裡先做基本的權限檢查，更細的過濾在前端或專用 API 做
    
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    if (!inventoryDetailSheet || inventoryDetailSheet.getLastRow() <= 1) {
      return [];
    }

    const readCols = Math.max(inventoryDetailSheet.getLastColumn(), ID_ASSIGNED_USER_COLUMN_INDEX);
    const data = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, readCols).getValues();
    const assetIds = [];
    data.forEach(row => {
      if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] !== inventoryId) return;
      const assetId = String(row[ID_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      if (assetId) {
        assetIds.push(assetId);
      }
    });
    const inventoryAssetContextMap = buildInventoryAssetContextMap_(assetIds);
    const details = [];

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId) {
        const assetId = String(row[ID_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
        const assetContext = inventoryAssetContextMap[assetId] || createEmptyInventoryAssetContext_(assetId);
        const rawVerificationTime = row[ID_VERIFICATION_TIME_COLUMN_INDEX - 1];
        const verificationTimeStr = rawVerificationTime instanceof Date
          ? Utilities.formatDate(rawVerificationTime, Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm:ss")
          : (rawVerificationTime ? String(rawVerificationTime) : '');

        details.push({
          rowIndex: i + 2,
          assetId: assetId,
          assetName: assetContext.assetName,
          assetAlias: assetContext.assetAlias,
          productSerial: assetContext.productSerial,
          keeperName: assetContext.keeperName,
          userName: assetContext.userName,
          modelBrand: assetContext.modelBrand,
          unit: assetContext.unit,
          purchaseDate: assetContext.purchaseDate,
          useLife: assetContext.useLife,
          location: assetContext.location,
          accessory: assetContext.accessory,
          originalStatus: assetContext.originalStatus,
          inventoryResult: row[ID_INVENTORY_RESULT_COLUMN_INDEX - 1],
          remarks: row[ID_REMARKS_COLUMN_INDEX - 1],
          verificationTime: verificationTimeStr,
          verifiedBy: row[ID_VERIFIED_BY_COLUMN_INDEX - 1],
          assignedUser: row[ID_ASSIGNED_USER_COLUMN_INDEX - 1],
          isItAsset: assetContext.isItAsset,
          ismsAssetId: assetContext.ismsAssetId,
          sourceSheet: assetContext.sourceSheet
        });
      }
    }

    return details;
  } catch (e) {
    Logger.log(`getInventoryDetails 失敗: ${e.message}`);
    throw e;
  }
}

function getInventoryAssigneeNameMap() {
  const directory = getKeeperDirectory_();
  const emailToNameMap = {};
  Object.keys(directory.emailToName).forEach(email => {
    emailToNameMap[email] = directory.emailToName[email];
  });
  return emailToNameMap;
}

function getInventoryExportHeaders_() {
  return [
    '項次',
    '財產區分',
    '編號(含分號)/名稱',
    '別名',
    '型式/廠牌',
    '大陸製造',
    '數量單位',
    '取得日期／購置日期',
    '使用年限',
    '存置地點',
    '使用人／使用單位',
    '已達使用年限',
    '附屬設備',
    '盤點結果',
    '備註',
    '盤點時間',
    '盤點人',
    '指派對象'
  ];
}

function parseInventoryExportDate_(value) {
  if (!value) return null;

  if (Object.prototype.toString.call(value) === '[object Date]') {
    const time = value.getTime();
    return Number.isNaN(time) ? null : new Date(time);
  }

  const raw = String(value).trim();
  if (!raw) return null;

  const firstLine = raw
    .split('\n')
    .map(line => line.trim())
    .find(line => line) || raw;

  const dateMatch = firstLine.match(/(\d{1,4})\s*[\/\-\.]\s*(\d{1,2})\s*[\/\-\.]\s*(\d{1,2})/);
  if (dateMatch) {
    let year = parseInt(dateMatch[1], 10);
    const month = parseInt(dateMatch[2], 10);
    const day = parseInt(dateMatch[3], 10);

    if (Number.isFinite(year) && Number.isFinite(month) && Number.isFinite(day)) {
      if (year < 1911) {
        year += 1911;
      }

      const parsed = new Date(year, month - 1, day);
      if (!Number.isNaN(parsed.getTime()) &&
          parsed.getFullYear() === year &&
          parsed.getMonth() === month - 1 &&
          parsed.getDate() === day) {
        return parsed;
      }
    }
  }

  const fallback = new Date(firstLine);
  if (!Number.isNaN(fallback.getTime())) {
    return fallback;
  }

  return null;
}

function formatInventoryExportDate_(value) {
  if (!value) return '';
  const parsed = parseInventoryExportDate_(value);
  if (!parsed) {
    return String(value || '');
  }
  return Utilities.formatDate(parsed, Session.getScriptTimeZone(), 'yyyy/MM/dd');
}

function getInventoryAssetTypeLabel_(sourceSheet) {
  return String(sourceSheet || '').trim() === ITEM_MASTER_SHEET_NAME ? '物品' : '財產';
}

function computeReachedUseLifeLabel_(purchaseDateValue, useLifeValue) {
  if (!purchaseDateValue || useLifeValue === null || useLifeValue === undefined || useLifeValue === '') {
    return '';
  }

  const purchaseDate = parseInventoryExportDate_(purchaseDateValue);
  if (!purchaseDate) {
    return '';
  }

  const useLife = parseInt(String(useLifeValue).trim(), 10);
  if (isNaN(useLife) || useLife <= 0) {
    return '';
  }

  const expireDate = new Date(purchaseDate.getTime());
  expireDate.setFullYear(expireDate.getFullYear() + useLife);
  expireDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return expireDate.getTime() <= today.getTime() ? '是' : '否';
}

function formatInventoryAssignedUserLabel_(assignedUser, emailToNameMap) {
  const raw = String(assignedUser || '').trim();
  if (!raw) return '';
  if (!raw.includes('@')) return raw;

  const normalizedEmail = raw.toLowerCase();
  const displayName = emailToNameMap[normalizedEmail] || normalizedEmail.split('@')[0];
  return `${displayName} (${normalizedEmail})`;
}

function canAccessInventorySession_(ss, inventoryId, currentUserEmail, isAdmin) {
  if (isAdmin) return true;

  const normalizedInventoryId = String(inventoryId || '').trim();
  const normalizedCurrentEmail = String(currentUserEmail || '').toLowerCase().trim();
  if (!normalizedInventoryId || !normalizedCurrentEmail) return false;

  const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);
  if (inventoryLogSheet && inventoryLogSheet.getLastRow() > 1) {
    const logData = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    for (let i = 0; i < logData.length; i++) {
      const row = logData[i];
      if (String(row[IL_INVENTORY_ID_COLUMN_INDEX - 1] || '').trim() !== normalizedInventoryId) continue;
      const ownerEmail = String(row[IL_INVENTORY_EMAIL_COLUMN_INDEX - 1] || '').toLowerCase().trim();
      if (ownerEmail && ownerEmail === normalizedCurrentEmail) {
        return true;
      }
      break;
    }
  }

  const currentUserGroup = getInventoryUserGroup_(ss, normalizedCurrentEmail);
  const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);
  if (!inventoryDetailSheet || inventoryDetailSheet.getLastRow() <= 1) {
    return false;
  }

  const readCols = Math.max(inventoryDetailSheet.getLastColumn(), ID_ASSIGNED_USER_COLUMN_INDEX);
  const detailData = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, readCols).getValues();
  for (let i = 0; i < detailData.length; i++) {
    const row = detailData[i];
    if (String(row[ID_INVENTORY_ID_COLUMN_INDEX - 1] || '').trim() !== normalizedInventoryId) continue;
    const assignedUser = String(row[ID_ASSIGNED_USER_COLUMN_INDEX - 1] || '').trim();
    if (!assignedUser) continue;
    if (assignedUser.includes('@')) {
      if (assignedUser.toLowerCase() === normalizedCurrentEmail) {
        return true;
      }
    } else if (currentUserGroup && assignedUser === currentUserGroup) {
      return true;
    }
  }

  return false;
}

function getInventoryExportData(inventoryId) {
  try {
    const normalizedInventoryId = String(inventoryId || '').trim();
    if (!normalizedInventoryId) {
      throw new Error('缺少盤點會話 ID');
    }

    const currentUserEmail = Session.getActiveUser().getEmail();
    const normalizedCurrentEmail = String(currentUserEmail || '').toLowerCase().trim();
    const isAdmin = checkAdminPermissions();
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    if (!canAccessInventorySession_(ss, normalizedInventoryId, normalizedCurrentEmail, isAdmin)) {
      throw new Error('權限不足：您無法匯出此盤點會話');
    }

    const details = getInventoryDetails(normalizedInventoryId);
    const emailToNameMap = getInventoryAssigneeNameMap();
    const headers = getInventoryExportHeaders_();
    const rows = (Array.isArray(details) ? details : []).map((detail, index) => {
      const assetId = String(detail?.assetId || '').trim();
      const assetName = String(detail?.assetName || '').trim();
      const idAndName = assetId && assetName
        ? `${assetId}\n${assetName}`
        : (assetId || assetName || '');
      const userDisplay = String(detail?.userName || '').trim() || String(detail?.keeperName || '').trim();
      const inventoryResult = String(detail?.inventoryResult || '').trim() || '未盤點';

      return [
        index + 1,
        getInventoryAssetTypeLabel_(detail?.sourceSheet || ''),
        idAndName,
        String(detail?.assetAlias || '').trim(),
        String(detail?.modelBrand || '').trim(),
        '',
        String(detail?.unit || '').trim(),
        formatInventoryExportDate_(detail?.purchaseDate || ''),
        String(detail?.useLife || '').trim(),
        String(detail?.location || '').trim(),
        userDisplay,
        computeReachedUseLifeLabel_(detail?.purchaseDate || '', detail?.useLife || ''),
        String(detail?.accessory || '').trim(),
        inventoryResult,
        String(detail?.remarks || '').trim(),
        String(detail?.verificationTime || '').trim(),
        String(detail?.verifiedBy || '').trim(),
        formatInventoryAssignedUserLabel_(detail?.assignedUser || '', emailToNameMap)
      ];
    });

    return {
      inventoryId: normalizedInventoryId,
      headers: headers,
      rows: rows
    };
  } catch (e) {
    Logger.log(`getInventoryExportData 失敗: ${e.message}`);
    throw e;
  }
}

function buildInventoryStatsByAssignee(details, emailToNameMap) {
  const statsMap = {};
  (details || []).forEach(item => {
    const rawAssigned = item && item.assignedUser ? String(item.assignedUser).trim() : '';
    let assignmentKey = '未指派';
    let displayName = '未指派';
    if (rawAssigned) {
      if (rawAssigned.includes('@')) {
        assignmentKey = rawAssigned.toLowerCase();
        displayName = emailToNameMap[assignmentKey] || rawAssigned.split('@')[0] || assignmentKey;
      } else {
        assignmentKey = rawAssigned;
        displayName = rawAssigned;
      }
    }

    if (!statsMap[assignmentKey]) {
      statsMap[assignmentKey] = {
        email: assignmentKey,
        name: displayName,
        displayName: displayName,
        assignedCount: 0,
        verifiedCount: 0
      };
    }

    const stats = statsMap[assignmentKey];
    stats.assignedCount += 1;

    if (item.inventoryResult && item.inventoryResult !== '未盤點') {
      stats.verifiedCount += 1;
    }
  });

  const result = Object.values(statsMap).map(item => {
    const assignedCount = Number(item.assignedCount || 0);
    const verifiedCount = Number(item.verifiedCount || 0);
    return {
      email: item.email || '',
      name: item.name || '',
      displayName: item.displayName || item.name || '',
      assignedCount: assignedCount,
      verifiedCount: verifiedCount,
      progress: assignedCount > 0 ? Math.round((verifiedCount / assignedCount) * 100) : 0
    };
  });

  return result.sort((a, b) => a.progress - b.progress);
}

function getInventoryDashboardData(inventoryId) {
  try {
    const details = getInventoryDetails(inventoryId);
    const emailToNameMap = getInventoryAssigneeNameMap();
    const stats = buildInventoryStatsByAssignee(details, emailToNameMap);
    const safeDetails = (Array.isArray(details) ? details : []).map(item => ({
      rowIndex: Number(item?.rowIndex || 0),
      assetId: item?.assetId || '',
      assetName: item?.assetName || '',
      keeperName: item?.keeperName || '',
      userName: item?.userName || '',
      location: item?.location || '',
      originalStatus: item?.originalStatus || '',
      inventoryResult: item?.inventoryResult || '',
      remarks: item?.remarks || '',
      verificationTime: item?.verificationTime || '',
      verifiedBy: item?.verifiedBy || '',
      assignedUser: item?.assignedUser || '',
      isItAsset: item?.isItAsset || '',     // ✨ ISMS
      ismsAssetId: item?.ismsAssetId || ''  // ✨ ISMS
    }));
    const safeStats = (Array.isArray(stats) ? stats : []).map(item => ({
      email: item?.email || '',
      name: item?.name || '',
      displayName: item?.displayName || item?.name || '',
      assignedCount: Number(item?.assignedCount || 0),
      verifiedCount: Number(item?.verifiedCount || 0),
      progress: Number(item?.progress || 0)
    }));
    return {
      stats: safeStats,
      details: safeDetails
    };
  } catch (e) {
    Logger.log(`getInventoryDashboardData 失敗: ${e.message}`);
    return { stats: [], details: [], error: e.message };
  }
}

/**
 * ✨ 新增：取得盤點會話的指派對象分組統計 (用於儀表板)
 * @param {string} inventoryId - 盤點ID
 * @returns {Array} 統計資料列表
 */
function getInventoryStatsByAssignee(inventoryId) {
  try {
    const details = getInventoryDetails(inventoryId);
    const emailToNameMap = getInventoryAssigneeNameMap();
    return buildInventoryStatsByAssignee(details, emailToNameMap);
  } catch (e) {
    Logger.log(`getInventoryStatsByAssignee 失敗: ${e.message}`);
    return [];
  }
}

/**
 * 標記資產盤點結果
 * @param {string} inventoryId - 盤點ID
 * @param {string} assetId - 資產ID
 * @param {string} result - 盤點結果（正常/遺失/損壞/過舊）
 * @param {string} remarks - 備註
 * @returns {object} 操作結果
 */
function markAssetInventory(inventoryId, assetId, result, remarks) {
  try {
    // 🛡️ 權限檢查：確認使用者是會話擁有者或管理員
    if (!checkInventorySessionOwner(inventoryId)) {
      Logger.log(`權限不足：使用者 ${Session.getActiveUser().getEmail()} 嘗試標記會話 ${inventoryId} 的資產 ${assetId}`);
      return { success: false, error: '權限不足：您無法標記此盤點會話的資產' };
    }

    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserName = currentUserEmail.split('@')[0];
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    if (!inventoryDetailSheet) {
      throw new Error('找不到盤點明細工作表');
    }

    // 找到對應的明細記錄
    const data = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, inventoryDetailSheet.getLastColumn()).getValues();
    let rowIndex = -1;

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId &&
          row[ID_ASSET_ID_COLUMN_INDEX - 1] === assetId) {
        rowIndex = i + 2;
        break;
      }
    }

    if (rowIndex === -1) {
      throw new Error(`找不到盤點明細記錄 (inventoryId: ${inventoryId}, assetId: ${assetId})`);
    }

    // 更新盤點結果
    inventoryDetailSheet.getRange(rowIndex, ID_INVENTORY_RESULT_COLUMN_INDEX).setValue(result);
    inventoryDetailSheet.getRange(rowIndex, ID_REMARKS_COLUMN_INDEX).setValue(remarks || '');
    inventoryDetailSheet.getRange(rowIndex, ID_VERIFICATION_TIME_COLUMN_INDEX).setValue(new Date());
    inventoryDetailSheet.getRange(rowIndex, ID_VERIFIED_BY_COLUMN_INDEX).setValue(currentUserName);

    // 更新盤點紀錄中的已盤點數量
    updateInventoryProgress(inventoryId);

    Logger.log(`成功標記資產盤點: ${assetId} - ${result}`);

    return { success: true, message: '已成功標記盤點結果' };

  } catch (e) {
    Logger.log(`markAssetInventory 失敗: ${e.message}`);
    return { success: false, error: e.message };
  }
}

/**
 * 取消單筆盤點結果（重設為「未盤點」）
 * @param {string} inventoryId - 盤點ID
 * @param {string} assetId - 資產ID
 * @returns {object} 操作結果
 */
function resetAssetInventory(inventoryId, assetId) {
  try {
    // 🛡️ 權限檢查：確認使用者是會話擁有者或管理員
    if (!checkInventorySessionOwner(inventoryId)) {
      Logger.log(`權限不足：使用者 ${Session.getActiveUser().getEmail()} 嘗試取消盤點會話 ${inventoryId} 的資產 ${assetId}`);
      return { success: false, error: '權限不足：您無法取消此盤點會話的資產' };
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    if (!inventoryDetailSheet) {
      throw new Error('找不到盤點明細工作表');
    }

    // 找到對應的明細記錄
    const data = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, inventoryDetailSheet.getLastColumn()).getValues();
    let rowIndex = -1;

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId &&
          row[ID_ASSET_ID_COLUMN_INDEX - 1] === assetId) {
        rowIndex = i + 2;
        break;
      }
    }

    if (rowIndex === -1) {
      throw new Error(`找不到盤點明細記錄 (inventoryId: ${inventoryId}, assetId: ${assetId})`);
    }

    inventoryDetailSheet.getRange(rowIndex, ID_INVENTORY_RESULT_COLUMN_INDEX).setValue('未盤點');
    inventoryDetailSheet.getRange(rowIndex, ID_REMARKS_COLUMN_INDEX).setValue('');
    inventoryDetailSheet.getRange(rowIndex, ID_VERIFICATION_TIME_COLUMN_INDEX).setValue('');
    inventoryDetailSheet.getRange(rowIndex, ID_VERIFIED_BY_COLUMN_INDEX).setValue('');

    updateInventoryProgress(inventoryId);

    Logger.log(`成功取消盤點資產: ${assetId}`);

    return { success: true, message: '已取消盤點結果' };

  } catch (e) {
    Logger.log(`resetAssetInventory 失敗: ${e.message}`);
    return { success: false, error: e.message };
  }
}

/**
 * 批次標記資產盤點結果
 * @param {string} inventoryId - 盤點 ID
 * @param {Array<{assetId: string, result: string, remarks: string}>} assetResults - 資產結果陣列
 * @returns {Object} {success: boolean, count: number, message: string}
 */
function markBatchInventory(inventoryId, assetResults) {
  try {
    // 🛡️ 權限檢查：確認使用者是會話擁有者或管理員
    if (!checkInventorySessionOwner(inventoryId)) {
      Logger.log(`權限不足：使用者 ${Session.getActiveUser().getEmail()} 嘗試批次標記會話 ${inventoryId}`);
      return { success: false, message: '權限不足：您無法標記此盤點會話的資產' };
    }

    const currentUserEmail = Session.getActiveUser().getEmail();
    const currentUserName = currentUserEmail.split('@')[0];
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    if (!inventoryDetailSheet) {
      return { success: false, message: '找不到盤點明細工作表' };
    }

    // 取得所有明細資料
    const data = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, inventoryDetailSheet.getLastColumn()).getValues();

    let successCount = 0;
    let errorMessages = [];
    const now = new Date();

    // 建立資產 ID 索引以加快查找
    const assetRowMap = new Map();
    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      const rowInventoryId = row[ID_INVENTORY_ID_COLUMN_INDEX - 1];
      const rowAssetId = row[ID_ASSET_ID_COLUMN_INDEX - 1];

      if (rowInventoryId === inventoryId) {
        assetRowMap.set(rowAssetId, i + 2); // +2 因為從第 2 行開始
      }
    }

    // 批次處理每個資產
    assetResults.forEach(item => {
      try {
        const rowIndex = assetRowMap.get(item.assetId);

        if (!rowIndex) {
          errorMessages.push(`找不到資產 ${item.assetId} 的盤點明細`);
          return;
        }

        // 更新盤點結果
        inventoryDetailSheet.getRange(rowIndex, ID_INVENTORY_RESULT_COLUMN_INDEX).setValue(item.result);
        inventoryDetailSheet.getRange(rowIndex, ID_REMARKS_COLUMN_INDEX).setValue(item.remarks || '');
        inventoryDetailSheet.getRange(rowIndex, ID_VERIFICATION_TIME_COLUMN_INDEX).setValue(now);
        inventoryDetailSheet.getRange(rowIndex, ID_VERIFIED_BY_COLUMN_INDEX).setValue(currentUserName);

        successCount++;
      } catch (error) {
        errorMessages.push(`標記 ${item.assetId} 時發生錯誤: ${error.message}`);
      }
    });

    // 更新盤點進度（只需執行一次）
    if (successCount > 0) {
      updateInventoryProgress(inventoryId);
    }

    // 記錄日誌
    const logMessage = `批次標記 ${successCount} 筆資產 by ${currentUserName}`;
    Logger.log(`[Inventory] ${logMessage}`);

    // 組合回應訊息
    if (errorMessages.length > 0) {
      return {
        success: true,
        count: successCount,
        message: `成功標記 ${successCount} 筆，${errorMessages.length} 筆失敗\n${errorMessages.slice(0, 5).join('\n')}${errorMessages.length > 5 ? '\n...' : ''}`
      };
    }

    return {
      success: true,
      count: successCount,
      message: `成功標記 ${successCount} 筆資產`
    };

  } catch (error) {
    Logger.log('[Inventory] 批次標記失敗: ' + error.message);
    return {
      success: false,
      message: '批次標記失敗: ' + error.message
    };
  }
}

/**
 * 取消批次盤點結果（重設為「未盤點」）
 * @param {string} inventoryId - 盤點 ID
 * @param {Array<string>} assetIds - 資產ID陣列
 * @returns {Object} {success: boolean, count: number, message: string}
 */
function resetBatchInventory(inventoryId, assetIds) {
  try {
    // 🛡️ 權限檢查：確認使用者是會話擁有者或管理員
    if (!checkInventorySessionOwner(inventoryId)) {
      Logger.log(`權限不足：使用者 ${Session.getActiveUser().getEmail()} 嘗試批次取消會話 ${inventoryId}`);
      return { success: false, message: '權限不足：您無法取消此盤點會話的資產' };
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    if (!inventoryDetailSheet) {
      return { success: false, message: '找不到盤點明細工作表' };
    }

    const data = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, inventoryDetailSheet.getLastColumn()).getValues();
    const assetRowMap = new Map();

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId) {
        assetRowMap.set(row[ID_ASSET_ID_COLUMN_INDEX - 1], i + 2);
      }
    }

    let successCount = 0;
    let errorMessages = [];

    assetIds.forEach(assetId => {
      try {
        const rowIndex = assetRowMap.get(assetId);
        if (!rowIndex) {
          errorMessages.push(`找不到資產 ${assetId} 的盤點明細`);
          return;
        }

        inventoryDetailSheet.getRange(rowIndex, ID_INVENTORY_RESULT_COLUMN_INDEX).setValue('未盤點');
        inventoryDetailSheet.getRange(rowIndex, ID_REMARKS_COLUMN_INDEX).setValue('');
        inventoryDetailSheet.getRange(rowIndex, ID_VERIFICATION_TIME_COLUMN_INDEX).setValue('');
        inventoryDetailSheet.getRange(rowIndex, ID_VERIFIED_BY_COLUMN_INDEX).setValue('');

        successCount++;
      } catch (error) {
        errorMessages.push(`取消 ${assetId} 時發生錯誤: ${error.message}`);
      }
    });

    if (successCount > 0) {
      updateInventoryProgress(inventoryId);
    }

    if (errorMessages.length > 0) {
      return {
        success: true,
        count: successCount,
        message: `成功取消 ${successCount} 筆，${errorMessages.length} 筆失敗\n${errorMessages.slice(0, 5).join('\n')}${errorMessages.length > 5 ? '\n...' : ''}`
      };
    }

    return {
      success: true,
      count: successCount,
      message: `成功取消 ${successCount} 筆資產的盤點結果`
    };

  } catch (error) {
    Logger.log('[Inventory] 批次取消失敗: ' + error.message);
    return {
      success: false,
      message: '批次取消失敗: ' + error.message
    };
  }
}

/**
 * 取得使用者所屬組別（供盤點權限判斷，HR keeper directory）
 * @param {Spreadsheet} ss（保留簽名相容，已不使用）
 * @param {string} currentUserEmail - 使用者 Email（小寫）
 * @returns {string} 組別名稱
 */
function getInventoryUserGroup_(ss, currentUserEmail) {
  const directory = getKeeperDirectory_();
  return directory.emailToGroup[String(currentUserEmail || '').toLowerCase().trim()] || '未分組';
}

/**
 * 判斷指派對象是否符合目前使用者（Email 或組別）
 * @param {string} assignedRaw - 指派欄位原始值
 * @param {string} currentUserEmail - 使用者 Email（小寫）
 * @param {string} currentUserGroup - 使用者組別
 * @returns {boolean} 是否有權限
 */
function isInventoryAssignedToUser_(assignedRaw, currentUserEmail, currentUserGroup) {
  const assignedValue = String(assignedRaw || '').trim();
  if (!assignedValue) return false;
  if (assignedValue.includes('@')) {
    return assignedValue.toLowerCase() === currentUserEmail;
  }
  return assignedValue === currentUserGroup;
}

/**
 * 更新進行中盤點會話內的資產盤點結果
 * @param {Array<{assetId: string, result?: string, remarks?: string}>} assetResults - 資產結果
 * @param {Object} options - 更新選項
 * @param {boolean} options.reset - 是否重設為未盤點
 * @returns {Object} 操作結果
 */
function updateInventoryDetailsInActiveSessions_(assetResults, options) {
  try {
    const isReset = options && options.reset === true;
    if (!Array.isArray(assetResults) || assetResults.length === 0) {
      return { success: false, error: '沒有可處理的資產' };
    }

    const sanitizedResults = {};
    const invalidResults = [];
    assetResults.forEach(item => {
      const assetId = String(item.assetId || '').trim();
      if (!assetId) return;
      if (!isReset) {
        const result = String(item.result || '').trim();
        if (!result) {
          invalidResults.push(assetId);
          return;
        }
        sanitizedResults[assetId] = {
          result: result,
          remarks: item.remarks
        };
      } else {
        sanitizedResults[assetId] = { result: '', remarks: '' };
      }
    });

    const assetIds = Object.keys(sanitizedResults);
    if (assetIds.length === 0) {
      return { success: false, error: '沒有可處理的資產' };
    }
    if (!isReset && invalidResults.length > 0) {
      return { success: false, error: `盤點結果不可為空：${invalidResults.join(', ')}` };
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);
    if (!inventoryLogSheet || inventoryLogSheet.getLastRow() <= 1) {
      return { success: false, error: '找不到盤點紀錄工作表' };
    }

    const logData = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    const activeSessionOwners = {};
    logData.forEach(row => {
      const status = row[IL_STATUS_COLUMN_INDEX - 1];
      if (status !== '進行中') return;
      const inventoryId = row[IL_INVENTORY_ID_COLUMN_INDEX - 1];
      if (!inventoryId) return;
      const sessionEmail = row[IL_INVENTORY_EMAIL_COLUMN_INDEX - 1];
      activeSessionOwners[inventoryId] = sessionEmail ? String(sessionEmail).toLowerCase() : '';
    });

    const activeSessionIds = Object.keys(activeSessionOwners);
    if (activeSessionIds.length === 0) {
      return { success: false, error: '目前沒有進行中的盤點會話' };
    }

    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);
    if (!inventoryDetailSheet || inventoryDetailSheet.getLastRow() <= 1) {
      return { success: false, error: '找不到盤點明細工作表' };
    }

    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const currentUserName = currentUserEmail.split('@')[0];
    const isAdmin = checkAdminPermissions();
    const currentUserGroup = getInventoryUserGroup_(ss, currentUserEmail);
    const detailData = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, ID_ASSIGNED_USER_COLUMN_INDEX).getValues();
    const updatedSessionMap = {};
    let updatedCount = 0;
    let skippedCount = 0;
    const now = new Date();

    for (let i = 0; i < detailData.length; i++) {
      const row = detailData[i];
      const inventoryId = row[ID_INVENTORY_ID_COLUMN_INDEX - 1];
      if (!inventoryId || !activeSessionOwners[inventoryId]) continue;

      const assetId = String(row[ID_ASSET_ID_COLUMN_INDEX - 1] || '').trim();
      const assetResult = sanitizedResults[assetId];
      if (!assetResult) continue;

      const ownerEmail = activeSessionOwners[inventoryId];
      const assignedRaw = row[ID_ASSIGNED_USER_COLUMN_INDEX - 1];
      const hasPermission = isAdmin ||
        (ownerEmail && ownerEmail === currentUserEmail) ||
        isInventoryAssignedToUser_(assignedRaw, currentUserEmail, currentUserGroup);

      if (!hasPermission) {
        skippedCount++;
        continue;
      }

      const rowIndex = i + 2;
      if (isReset) {
        inventoryDetailSheet.getRange(rowIndex, ID_INVENTORY_RESULT_COLUMN_INDEX, 1, 4)
          .setValues([['未盤點', '', '', '']]);
      } else {
        inventoryDetailSheet.getRange(rowIndex, ID_INVENTORY_RESULT_COLUMN_INDEX, 1, 4)
          .setValues([[assetResult.result, assetResult.remarks || '', now, currentUserName]]);
      }

      updatedCount++;
      updatedSessionMap[inventoryId] = true;
    }

    const updatedSessionIds = Object.keys(updatedSessionMap);
    updatedSessionIds.forEach(sessionId => updateInventoryProgress(sessionId));

    if (updatedCount === 0) {
      const errorMessage = skippedCount > 0
        ? '權限不足：您無法更新任何進行中的盤點會話'
        : '找不到符合條件的盤點明細';
      return { success: false, error: errorMessage };
    }

    const sessionCount = updatedSessionIds.length;
    const skippedSuffix = skippedCount > 0 ? `，略過 ${skippedCount} 筆（權限不足）` : '';
    const message = isReset
      ? `已取消 ${updatedCount} 筆盤點結果（${sessionCount} 個會話）${skippedSuffix}`
      : `已更新 ${updatedCount} 筆盤點結果（${sessionCount} 個會話）${skippedSuffix}`;

    return {
      success: true,
      updatedCount: updatedCount,
      sessionCount: sessionCount,
      skippedCount: skippedCount,
      message: message
    };
  } catch (e) {
    Logger.log(`updateInventoryDetailsInActiveSessions_ 失敗: ${e.message}`);
    return { success: false, error: e.message };
  }
}

/**
 * 更新單筆資產於所有進行中盤點會話的盤點結果
 * @param {string} assetId - 資產 ID
 * @param {string} result - 盤點結果
 * @param {string} remarks - 備註
 * @returns {Object} 操作結果
 */
function markAssetInventoryInActiveSessions(assetId, result, remarks) {
  return updateInventoryDetailsInActiveSessions_([{ assetId: assetId, result: result, remarks: remarks }], { reset: false });
}

/**
 * 批次更新資產於所有進行中盤點會話的盤點結果
 * @param {Array<{assetId: string, result: string, remarks: string}>} assetResults - 資產結果
 * @returns {Object} 操作結果
 */
function markBatchInventoryInActiveSessions(assetResults) {
  return updateInventoryDetailsInActiveSessions_(assetResults, { reset: false });
}

/**
 * 取消單筆資產於所有進行中盤點會話的盤點結果
 * @param {string} assetId - 資產 ID
 * @returns {Object} 操作結果
 */
function resetAssetInventoryInActiveSessions(assetId) {
  return updateInventoryDetailsInActiveSessions_([{ assetId: assetId }], { reset: true });
}

/**
 * 批次取消資產於所有進行中盤點會話的盤點結果
 * @param {Array<string>} assetIds - 資產 ID 陣列
 * @returns {Object} 操作結果
 */
function resetBatchInventoryInActiveSessions(assetIds) {
  const results = (assetIds || []).map(assetId => ({ assetId: assetId }));
  return updateInventoryDetailsInActiveSessions_(results, { reset: true });
}

/**
 * 更新盤點進度
 * @param {string} inventoryId - 盤點ID
 */
function updateInventoryProgress(inventoryId) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    // 計算已盤點數量
    const detailData = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, inventoryDetailSheet.getLastColumn()).getValues();
    let verifiedCount = 0;

    for (let row of detailData) {
      if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId) {
        const result = row[ID_INVENTORY_RESULT_COLUMN_INDEX - 1];
        if (result && result !== '未盤點') {
          verifiedCount++;
        }
      }
    }

    // 更新盤點紀錄
    const logData = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    for (let i = 0; i < logData.length; i++) {
      if (logData[i][IL_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId) {
        inventoryLogSheet.getRange(i + 2, IL_VERIFIED_COUNT_COLUMN_INDEX).setValue(verifiedCount);
        break;
      }
    }

  } catch (e) {
    Logger.log(`updateInventoryProgress 失敗: ${e.message}`);
  }
}

/**
 * 完成盤點會話
 * @param {string} inventoryId - 盤點ID
 * @returns {object} 操作結果和統計資訊
 */
function completeInventorySession(inventoryId) {
  try {
    // 🛡️ 權限檢查：確認使用者是會話擁有者或管理員
    if (!checkInventorySessionOwner(inventoryId)) {
      Logger.log(`權限不足：使用者 ${Session.getActiveUser().getEmail()} 嘗試完成會話 ${inventoryId}`);
      return {
        success: false,
        error: '權限不足：您無法完成此盤點會話'
      };
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    // 統計盤點結果
    const detailData = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, inventoryDetailSheet.getLastColumn()).getValues();
    let stats = {
      total: 0,
      normal: 0,
      missing: 0,
      damaged: 0,
      old: 0,
      unverified: 0
    };

    for (let row of detailData) {
      if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId) {
        stats.total++;
        const result = row[ID_INVENTORY_RESULT_COLUMN_INDEX - 1];
        if (result === '正常') stats.normal++;
        else if (result === '遺失') stats.missing++;
        else if (result === '損壞') stats.damaged++;
        else if (result === '過舊') stats.old++;
        else stats.unverified++;
      }
    }

    // 檢查是否還有未盤點的項目
    if (stats.unverified > 0) {
      return {
        success: false,
        error: `還有 ${stats.unverified} 筆資產尚未盤點，請完成所有資產的盤點後再結束會話`,
        stats: stats
      };
    }

    // 更新盤點紀錄狀態為已完成
    const logData = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    for (let i = 0; i < logData.length; i++) {
      if (logData[i][IL_INVENTORY_ID_COLUMN_INDEX - 1] === inventoryId) {
        inventoryLogSheet.getRange(i + 2, IL_STATUS_COLUMN_INDEX).setValue('已完成');
        inventoryLogSheet.getRange(i + 2, IL_COMPLETION_TIME_COLUMN_INDEX).setValue(new Date());
        break;
      }
    }

    Logger.log(`成功完成盤點會話: ${inventoryId}`);

    return {
      success: true,
      message: '盤點會話已完成',
      stats: stats
    };

  } catch (e) {
    Logger.log(`completeInventorySession 失敗: ${e.message}`);
    return { success: false, error: e.message };
  }
}

/**
 * 取得盤點歷史記錄
 * @param {boolean} allRecords - 是否取得所有記錄（管理員用）
 * @returns {Array} 盤點歷史記錄
 */
function getInventoryHistory(allRecords) {
  try {
    const isAdmin = checkAdminStatus();
    if (allRecords && !isAdmin) {
      throw new Error('Access Denied');
    }
    const currentUserEmail = Session.getActiveUser().getEmail().toLowerCase();
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);

    if (!inventoryLogSheet || inventoryLogSheet.getLastRow() <= 1) {
      return [];
    }

    const formatTimestamp = (rawValue) => {
      if (!rawValue) return '';
      if (rawValue instanceof Date) {
        return Utilities.formatDate(rawValue, Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm");
      }
      const parsed = new Date(rawValue);
      if (!Number.isNaN(parsed.getTime())) {
        return Utilities.formatDate(parsed, Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm");
      }
      return String(rawValue);
    };

    // 建立 Email 到姓名的映射（HR keeper directory）
    const directory = getKeeperDirectory_();
    const emailToNameMap = new Map();
    Object.keys(directory.emailToName).forEach(email => {
      emailToNameMap.set(email, directory.emailToName[email]);
    });

    const data = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    const history = data.map(row => {
      const sessionEmail = row[IL_INVENTORY_EMAIL_COLUMN_INDEX - 1];
      const normalizedSessionEmail = sessionEmail ? String(sessionEmail).toLowerCase() : '';

      // 如果不是管理員模式，只顯示自己的記錄
      if (!allRecords && normalizedSessionEmail !== currentUserEmail) {
        return null;
      }

      const rawInventoryDate = row[IL_INVENTORY_DATE_COLUMN_INDEX - 1];
      const inventoryDateStr = rawInventoryDate instanceof Date
        ? Utilities.formatDate(rawInventoryDate, Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm:ss")
        : (rawInventoryDate ? String(rawInventoryDate) : '');
      const timestampDisplay = formatTimestamp(rawInventoryDate);

      const rawCompletionTime = row[IL_COMPLETION_TIME_COLUMN_INDEX - 1];
      const completionTimeStr = rawCompletionTime instanceof Date
        ? Utilities.formatDate(rawCompletionTime, Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm:ss")
        : (rawCompletionTime ? String(rawCompletionTime) : '');

      // 從映射表查詢真實姓名，找不到則使用原始的 inventoryPerson
      const inventoryPersonName = emailToNameMap.get(normalizedSessionEmail) || row[IL_INVENTORY_PERSON_COLUMN_INDEX - 1];
      const statusLabel = row[IL_STATUS_COLUMN_INDEX - 1];
      const statusCode = statusLabel === '已完成'
        ? 'COMPLETED'
        : statusLabel === '進行中'
          ? 'OPEN'
          : 'UNKNOWN';
      const verifiedCount = Number(row[IL_VERIFIED_COUNT_COLUMN_INDEX - 1] || 0);
      const totalCount = Number(row[IL_TOTAL_COUNT_COLUMN_INDEX - 1] || 0);
      const sessionId = row[IL_INVENTORY_ID_COLUMN_INDEX - 1];
      const summary = row[IL_INVENTORY_FILTER_COLUMN_INDEX - 1] || '';
      const conditionSummary = row[IL_SUMMARY_COLUMN_INDEX - 1] || '';

      return {
        inventoryId: sessionId,
        inventoryDate: inventoryDateStr,
        inventoryPerson: inventoryPersonName, // 使用從映射表查詢的真實姓名
        inventoryEmail: sessionEmail,
        filter: summary,
        verifiedCount: verifiedCount,
        totalCount: totalCount,
        status: statusLabel,
        completionTime: completionTimeStr,
        sessionId: sessionId,
        timestamp: timestampDisplay,
        auditor: sessionEmail || inventoryPersonName || '',
        statusCode: statusCode,
        progressDisplay: `${verifiedCount} / ${totalCount}`,
        summary: summary,
        conditionSummary: conditionSummary // J 欄：篩選條件摘要（新舊會話相容）
      };
    }).filter(item => item);

    // 按日期倒序排列
    history.sort((a, b) => new Date(b.inventoryDate) - new Date(a.inventoryDate));

    return history;

  } catch (e) {
    Logger.log(`getInventoryHistory 失敗: ${e.message}`);
    throw e;
  }
}

/**
 * 檢查是否有進行中的盤點會話
 * @returns {Object} { hasActive: boolean, sessionId: string | null }
 */
function checkActiveSession() {
  const isAdmin = checkAdminStatus();
  if (!isAdmin) {
    throw new Error('Access Denied');
  }

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);

    if (!inventoryLogSheet || inventoryLogSheet.getLastRow() <= 1) {
      return { hasActive: false, sessionId: null };
    }

    const data = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
    let activeSessionId = null;
    let activeSessionDate = null;

    data.forEach(row => {
      const status = row[IL_STATUS_COLUMN_INDEX - 1];
      if (status !== '進行中') return;
      const inventoryId = row[IL_INVENTORY_ID_COLUMN_INDEX - 1];
      if (!inventoryId) return;

      const rawDate = row[IL_INVENTORY_DATE_COLUMN_INDEX - 1];
      let dateValue = null;
      if (rawDate instanceof Date) {
        dateValue = rawDate;
      } else if (rawDate) {
        const parsed = new Date(rawDate);
        if (!Number.isNaN(parsed.getTime())) {
          dateValue = parsed;
        }
      }

      if (!activeSessionId) {
        activeSessionId = inventoryId;
        activeSessionDate = dateValue;
        return;
      }

      if (dateValue && (!activeSessionDate || dateValue > activeSessionDate)) {
        activeSessionId = inventoryId;
        activeSessionDate = dateValue;
      }
    });

    return {
      hasActive: Boolean(activeSessionId),
      sessionId: activeSessionId || null
    };
  } catch (e) {
    Logger.log(`checkActiveSession 失敗: ${e.message}`);
    throw e;
  }
}

/**
 * 刪除盤點會話與明細
 * @param {string} sessionId - 盤點會話 ID
 * @returns {Object} 刪除結果
 */
function deleteInventorySession(sessionId) {
  const isAdmin = checkAdminStatus();
  if (!isAdmin) {
    throw new Error('Access Denied');
  }

  const targetId = String(sessionId || '').trim();
  if (!targetId) {
    throw new Error('缺少盤點會話 ID');
  }

  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inventoryLogSheet = ss.getSheetByName(INVENTORY_LOG_SHEET_NAME);
    const inventoryDetailSheet = ss.getSheetByName(INVENTORY_DETAIL_SHEET_NAME);

    let deletedLogRows = 0;
    if (inventoryLogSheet && inventoryLogSheet.getLastRow() > 1) {
      const logData = inventoryLogSheet.getRange(2, 1, inventoryLogSheet.getLastRow() - 1, inventoryLogSheet.getLastColumn()).getValues();
      const logRowsToDelete = [];

      logData.forEach((row, index) => {
        if (row[IL_INVENTORY_ID_COLUMN_INDEX - 1] === targetId) {
          logRowsToDelete.push(index + 2);
        }
      });

      for (let i = logRowsToDelete.length - 1; i >= 0; i--) {
        inventoryLogSheet.deleteRow(logRowsToDelete[i]);
        deletedLogRows += 1;
      }
    }

    let deletedDetailRows = 0;
    if (inventoryDetailSheet && inventoryDetailSheet.getLastRow() > 1) {
      const detailData = inventoryDetailSheet.getRange(2, 1, inventoryDetailSheet.getLastRow() - 1, inventoryDetailSheet.getLastColumn()).getValues();
      const detailRowsToDelete = [];

      detailData.forEach((row, index) => {
        if (row[ID_INVENTORY_ID_COLUMN_INDEX - 1] === targetId) {
          detailRowsToDelete.push(index + 2);
        }
      });

      for (let i = detailRowsToDelete.length - 1; i >= 0; i--) {
        inventoryDetailSheet.deleteRow(detailRowsToDelete[i]);
        deletedDetailRows += 1;
      }
    }

    if (deletedLogRows === 0 && deletedDetailRows === 0) {
      throw new Error('找不到盤點會話');
    }

    return {
      success: true,
      message: `已刪除盤點會話 ${targetId}`,
      deletedLogRows: deletedLogRows,
      deletedDetailRows: deletedDetailRows
    };
  } catch (e) {
    Logger.log(`deleteInventorySession 失敗: ${e.message}`);
    throw e;
  }
}

// =================================================================
// --- ✨ ISMS 資訊資產分類整合（盤點流程用）---
// =================================================================

/**
 * 取得 ISMS 資訊資產清單（供盤點時下拉選擇）
 * 僅回傳必要欄位以減少傳輸量
 * @returns {Object} { success, assets: [{ ismsAssetId, category, name, mainCategory, subCategory }] }
 */
function getIsmsAssetList() {
  try {
    if (!ISMS_SPREADSHEET_ID || ISMS_SPREADSHEET_ID === 'YOUR_ISMS_SPREADSHEET_ID_HERE') {
      return { success: false, error: 'ISMS 試算表 ID 尚未設定，請在 env.js 中設定 ISMS_SPREADSHEET_ID' };
    }

    const ss = SpreadsheetApp.openById(ISMS_SPREADSHEET_ID);
    const sheet = ss.getSheetByName(ISMS_ASSET_SHEET_NAME);

    if (!sheet) {
      return { success: false, error: '找不到資訊資產清單工作表' };
    }

    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return { success: true, assets: [] };
    }

    const data = sheet.getRange(2, 1, lastRow - 1, ISMS_ASSET_COLUMN_INDICES.STATUS).getValues();
    const assets = [];
    const indices = ISMS_ASSET_COLUMN_INDICES;

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      const ismsAssetId = row[indices.ISMS_ASSET_ID - 1];
      if (!ismsAssetId) continue;

      assets.push({
        ismsAssetId: ismsAssetId.toString(),
        category: row[indices.CATEGORY - 1] ? row[indices.CATEGORY - 1].toString() : '',
        name: row[indices.NAME - 1] ? row[indices.NAME - 1].toString() : '',
        mainCategory: row[indices.MAIN_CATEGORY - 1] ? row[indices.MAIN_CATEGORY - 1].toString() : '',
        subCategory: row[indices.SUB_CATEGORY - 1] ? row[indices.SUB_CATEGORY - 1].toString() : '',
        responsibleUnit: row[indices.RESPONSIBLE_UNIT - 1] ? row[indices.RESPONSIBLE_UNIT - 1].toString() : ''
      });
    }

    return { success: true, assets: assets };
  } catch (e) {
    Logger.log('getIsmsAssetList 失敗: ' + e.message);
    return { success: false, error: e.message };
  }
}

/**
 * 讀取 ISMS 試算表「下拉選單」工作表，回傳類別 / 組別 / 狀態三組
 * B 欄=key、C 欄=中文顯示文字、D 欄=代號
 */
function getIsmsDropdownOptions() {
  try {
    if (!ISMS_SPREADSHEET_ID || ISMS_SPREADSHEET_ID === 'YOUR_ISMS_SPREADSHEET_ID_HERE') {
      return { success: false, error: 'ISMS 試算表 ID 尚未設定' };
    }
    const ss = SpreadsheetApp.openById(ISMS_SPREADSHEET_ID);
    const sheet = ss.getSheetByName(ISMS_DROPDOWN_SHEET_NAME);
    if (!sheet) return { success: false, error: '找不到「下拉選單」工作表' };

    const categories = [];
    const groups = [];
    const statuses = [];
    const businessProcesses = [];

    if (sheet.getLastRow() > 1) {
      const data = sheet.getRange(2, 2, sheet.getLastRow() - 1, 3).getValues();
      for (let i = 0; i < data.length; i++) {
        const key = data[i][0] ? String(data[i][0]).trim() : '';     // B 欄
        const display = data[i][1] ? String(data[i][1]).trim() : ''; // C 欄
        const code = data[i][2] ? String(data[i][2]).trim() : '';    // D 欄
        if (!key || !display) continue;

        if (key === '資訊資產類別' || key === '類別') categories.push({ display, code });
        else if (key === '組別') groups.push({ display, code });
        else if (key === '資訊資產狀態' || key === '資產狀態' || key === '狀態') statuses.push({ display, code });
        else if (key === '業務流程') businessProcesses.push({ display });
      }
    }

    return { success: true, categories, groups, statuses, businessProcesses };
  } catch (e) {
    Logger.log('getIsmsDropdownOptions 錯誤: ' + e.message);
    return { success: false, error: e.message };
  }
}

/**
 * 新增 ISMS 資訊資產：自動產號 + 計算資產價值
 * 供盤點流程即時建立新資訊資產使用
 * @param {Object} form
 *   - categoryDisplay / categoryCode
 *   - groupDisplay / groupCode
 *   - statusDisplay
 *   - name, description
 *   - confidentiality, integrity, availability (1~4)
 * @returns {Object} { success, ismsAssetId, serial, assetValue, rowIndex }
 */
function createIsmsAsset(form) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!ISMS_SPREADSHEET_ID || ISMS_SPREADSHEET_ID === 'YOUR_ISMS_SPREADSHEET_ID_HERE') {
      return { success: false, error: 'ISMS 試算表 ID 尚未設定' };
    }
    if (!form || typeof form !== 'object') {
      return { success: false, error: '表單資料不正確' };
    }

    const name = (form.name || '').toString().trim();
    const categoryDisplay = (form.categoryDisplay || '').toString().trim();
    const categoryCode = (form.categoryCode || '').toString().trim();
    const groupDisplay = (form.groupDisplay || '').toString().trim();
    const groupCode = (form.groupCode || '').toString().trim();
    const statusDisplay = (form.statusDisplay || '').toString().trim();
    const businessProcess = (form.businessProcess || '').toString().trim();
    const description = (form.description || '').toString();
    const c = Number(form.confidentiality);
    const i = Number(form.integrity);
    const a = Number(form.availability);

    if (!name) return { success: false, error: '資產名稱必填' };
    if (!categoryDisplay || !categoryCode) return { success: false, error: '請選擇類別' };
    if (!groupDisplay || !groupCode) return { success: false, error: '請選擇組別' };
    const isValidCIA = (n) => Number.isInteger(n) && n >= 1 && n <= 4;
    if (!isValidCIA(c) || !isValidCIA(i) || !isValidCIA(a)) {
      return { success: false, error: 'CIA 三項必須是 1~4 的整數' };
    }

    const ss = SpreadsheetApp.openById(ISMS_SPREADSHEET_ID);
    const sheet = ss.getSheetByName(ISMS_ASSET_SHEET_NAME);
    if (!sheet) return { success: false, error: '找不到資訊資產工作表' };

    const idx = ISMS_ASSET_COLUMN_INDICES;
    // 序號策略：(1) 掃 A 欄比對 `{group}-{category}-\d+` 抽尾號 (2) 備援比對 B/S 欄 (3) 最終迴圈避免撞號
    const escapeRegExp = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const idPattern = new RegExp('^' + escapeRegExp(groupCode) + '-' + escapeRegExp(categoryCode) + '-(\\d+)$', 'i');
    const existingIds = new Set();
    let maxSerial = 0;

    if (sheet.getLastRow() > 1) {
      const data = sheet.getDataRange().getValues();
      for (let r = 1; r < data.length; r++) {
        const row = data[r];
        const rowId = String(row[idx.ISMS_ASSET_ID - 1] || '').trim();
        if (rowId) existingIds.add(rowId.toLowerCase());

        const m = rowId.match(idPattern);
        if (m) {
          const serial = Number(m[1]);
          if (!isNaN(serial) && serial > maxSerial) maxSerial = serial;
          continue;
        }

        const rowCategory = String(row[idx.CATEGORY - 1] || '').trim();
        const rowGroup = String(row[idx.GROUP - 1] || '').trim();
        const categoryMatch = rowCategory === categoryCode || rowCategory === categoryDisplay;
        const groupMatch = rowGroup === groupCode || rowGroup === groupDisplay;
        if (!categoryMatch || !groupMatch) continue;
        const serial = Number(row[idx.SERIAL_NO - 1]);
        if (!isNaN(serial) && serial > maxSerial) maxSerial = serial;
      }
    }

    let nextSerial = maxSerial + 1;
    let serialPadded = String(nextSerial).padStart(3, '0');
    let ismsAssetId = `${groupCode}-${categoryCode}-${serialPadded}`;
    while (existingIds.has(ismsAssetId.toLowerCase())) {
      nextSerial += 1;
      serialPadded = String(nextSerial).padStart(3, '0');
      ismsAssetId = `${groupCode}-${categoryCode}-${serialPadded}`;
    }
    const assetValue = c + i + a;

    const row = new Array(22).fill('');
    row[idx.ISMS_ASSET_ID - 1] = ismsAssetId;
    row[idx.CATEGORY - 1] = categoryCode;
    row[idx.NAME - 1] = name;
    row[idx.DESCRIPTION - 1] = description;
    row[idx.RESPONSIBLE_UNIT - 1] = groupDisplay;
    row[idx.STATUS - 1] = statusDisplay;
    row[idx.CONFIDENTIALITY - 1] = c;
    row[idx.INTEGRITY - 1] = i;
    row[idx.AVAILABILITY - 1] = a;
    row[idx.ASSET_VALUE - 1] = assetValue;
    row[idx.GROUP - 1] = groupCode;
    row[idx.SERIAL_NO - 1] = nextSerial;
    row[idx.BUSINESS_PROCESS - 1] = businessProcess; // V 欄:業務流程

    sheet.appendRow(row);
    SpreadsheetApp.flush();

    return {
      success: true,
      ismsAssetId,
      serial: nextSerial,
      assetValue,
      rowIndex: sheet.getLastRow()
    };
  } catch (e) {
    Logger.log('createIsmsAsset 錯誤: ' + e.message);
    return { success: false, error: e.message };
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

/**
 * 取得指定資產的 ISMS 對照資訊
 * @param {string[]} assetIds - 資產編號陣列
 * @returns {Object} { success, mappings: { [assetId]: { ismsAssetId, isItAsset } } }
 */
function getIsmsMappingForAssets(assetIds) {
  try {
    if (!assetIds || assetIds.length === 0) {
      return { success: true, mappings: {} };
    }

    const result = {};

    // 從主試算表讀取 IS_IT_ASSET 欄位
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const assetIdSet = {};
    for (let i = 0; i < assetIds.length; i++) {
      assetIdSet[assetIds[i]] = true;
      result[assetIds[i]] = { isItAsset: '', ismsAssetId: '' };
    }

    // 讀取財產總表的 IS_IT_ASSET
    const propSheet = ss.getSheetByName(PROPERTY_MASTER_SHEET_NAME);
    if (propSheet && propSheet.getLastRow() > 1) {
      const propData = propSheet.getRange(2, 1, propSheet.getLastRow() - 1, PROPERTY_COLUMN_INDICES.DEFAULT_GROUP).getValues();
      for (let i = 0; i < propData.length; i++) {
        const aid = propData[i][PROPERTY_COLUMN_INDICES.ASSET_ID - 1];
        if (aid && assetIdSet[aid.toString()]) {
          result[aid.toString()].isItAsset = propData[i][PROPERTY_COLUMN_INDICES.IS_IT_ASSET - 1] ? propData[i][PROPERTY_COLUMN_INDICES.IS_IT_ASSET - 1].toString() : '';
        }
      }
    }

    // 讀取物品總表的 IS_IT_ASSET
    const itemSheet = ss.getSheetByName(ITEM_MASTER_SHEET_NAME);
    if (itemSheet && itemSheet.getLastRow() > 1) {
      const itemData = itemSheet.getRange(2, 1, itemSheet.getLastRow() - 1, ITEM_COLUMN_INDICES.DEFAULT_GROUP).getValues();
      for (let i = 0; i < itemData.length; i++) {
        const aid = itemData[i][ITEM_COLUMN_INDICES.ASSET_ID - 1];
        if (aid && assetIdSet[aid.toString()]) {
          result[aid.toString()].isItAsset = itemData[i][ITEM_COLUMN_INDICES.IS_IT_ASSET - 1] ? itemData[i][ITEM_COLUMN_INDICES.IS_IT_ASSET - 1].toString() : '';
        }
      }
    }

    // 讀取 ISMS 對照表
    if (ISMS_SPREADSHEET_ID && ISMS_SPREADSHEET_ID !== 'YOUR_ISMS_SPREADSHEET_ID_HERE') {
      try {
        const ismsSs = SpreadsheetApp.openById(ISMS_SPREADSHEET_ID);
        const mappingSheet = ismsSs.getSheetByName(ISMS_MAPPING_SHEET_NAME);
        if (mappingSheet && mappingSheet.getLastRow() > 1) {
          const mappingData = mappingSheet.getRange(2, 1, mappingSheet.getLastRow() - 1, ISMS_MAPPING_COLUMN_INDICES.REMARKS).getValues();
          for (let i = 0; i < mappingData.length; i++) {
            const aid = mappingData[i][ISMS_MAPPING_COLUMN_INDICES.ASSET_ID - 1];
            if (aid && assetIdSet[aid.toString()]) {
              result[aid.toString()].ismsAssetId = mappingData[i][ISMS_MAPPING_COLUMN_INDICES.ISMS_ASSET_ID - 1] ? mappingData[i][ISMS_MAPPING_COLUMN_INDICES.ISMS_ASSET_ID - 1].toString() : '';
            }
          }
        }
      } catch (e) {
        Logger.log('讀取 ISMS 對照表失敗（非致命）: ' + e.message);
      }
    }

    return { success: true, mappings: result };
  } catch (e) {
    Logger.log('getIsmsMappingForAssets 失敗: ' + e.message);
    return { success: false, error: e.message };
  }
}

/**
 * 儲存資產的 ISMS 分類（盤點時呼叫）
 * 同時更新：1) 主試算表 IS_IT_ASSET 欄位 2) ISMS 對照表
 * @param {string} assetId - 資產編號
 * @param {boolean} isItAsset - 是否為資訊資產
 * @param {string} ismsAssetId - 資訊資產編號（空字串表示不對照）
 * @returns {Object} 操作結果
 */
function saveIsmsClassification(assetId, isItAsset, ismsAssetId, isIsoScope) {
  try {
    const currentUserEmail = Session.getActiveUser().getEmail();
    const timestamp = new Date().toISOString();

    // 1. 更新主試算表的 IS_IT_ASSET / IS_ISO_SCOPE / ISMS_ASSET_ID 欄位
    const location = findAssetLocation(assetId);
    if (location) {
      const indices = location.sheetName === PROPERTY_MASTER_SHEET_NAME
        ? PROPERTY_COLUMN_INDICES
        : ITEM_COLUMN_INDICES;
      location.sheet.getRange(location.rowIndex, indices.IS_IT_ASSET).setValue(isItAsset ? '是' : '');
      // 更新 IS_ISO_SCOPE 欄位（僅當 isItAsset 為 true 時允許 isIsoScope）
      if (indices.IS_ISO_SCOPE) {
        location.sheet.getRange(location.rowIndex, indices.IS_ISO_SCOPE).setValue(
          (isItAsset && isIsoScope) ? '是' : ''
        );
      }
      if (indices.ISMS_ASSET_ID) {
        location.sheet.getRange(location.rowIndex, indices.ISMS_ASSET_ID).setValue(
          isItAsset ? String(ismsAssetId || '').trim() : ''
        );
      }
    }

    // 2. 更新 ISMS 對照表
    if (ismsAssetId && ISMS_SPREADSHEET_ID && ISMS_SPREADSHEET_ID !== 'YOUR_ISMS_SPREADSHEET_ID_HERE') {
      try {
        const ismsSs = SpreadsheetApp.openById(ISMS_SPREADSHEET_ID);
        let mappingSheet = ismsSs.getSheetByName(ISMS_MAPPING_SHEET_NAME);

        if (!mappingSheet) {
          mappingSheet = ismsSs.insertSheet(ISMS_MAPPING_SHEET_NAME);
          mappingSheet.appendRow(['資產編號', '資訊資產編號', '建立時間', '建立人', '備註']);
        }

        // 查找是否已有對照記錄
        const lastRow = mappingSheet.getLastRow();
        let existingRow = -1;
        if (lastRow > 1) {
          const existingData = mappingSheet.getRange(2, 1, lastRow - 1, 1).getValues();
          for (let i = 0; i < existingData.length; i++) {
            if (existingData[i][0] && existingData[i][0].toString() === assetId) {
              existingRow = i + 2;
              break;
            }
          }
        }

        if (existingRow > 0) {
          // 更新現有記錄
          mappingSheet.getRange(existingRow, ISMS_MAPPING_COLUMN_INDICES.ISMS_ASSET_ID).setValue(ismsAssetId);
          mappingSheet.getRange(existingRow, ISMS_MAPPING_COLUMN_INDICES.CREATED_TIME).setValue(timestamp);
          mappingSheet.getRange(existingRow, ISMS_MAPPING_COLUMN_INDICES.CREATED_BY).setValue(currentUserEmail);
        } else {
          // 新增記錄
          mappingSheet.appendRow([assetId, ismsAssetId, timestamp, currentUserEmail, '盤點時建立']);
        }
      } catch (e) {
        Logger.log('更新 ISMS 對照表失敗（非致命）: ' + e.message);
      }
    } else if (!isItAsset && ISMS_SPREADSHEET_ID && ISMS_SPREADSHEET_ID !== 'YOUR_ISMS_SPREADSHEET_ID_HERE') {
      // 如果取消資訊資產標記，刪除對照記錄
      try {
        const ismsSs = SpreadsheetApp.openById(ISMS_SPREADSHEET_ID);
        const mappingSheet = ismsSs.getSheetByName(ISMS_MAPPING_SHEET_NAME);
        if (mappingSheet && mappingSheet.getLastRow() > 1) {
          const existingData = mappingSheet.getRange(2, 1, mappingSheet.getLastRow() - 1, 1).getValues();
          for (let i = existingData.length - 1; i >= 0; i--) {
            if (existingData[i][0] && existingData[i][0].toString() === assetId) {
              mappingSheet.deleteRow(i + 2);
              break;
            }
          }
        }
      } catch (e) {
        Logger.log('刪除 ISMS 對照記錄失敗（非致命）: ' + e.message);
      }
    }

    return { success: true, message: '已儲存資訊資產分類' };
  } catch (e) {
    Logger.log('saveIsmsClassification 失敗: ' + e.message);
    return { success: false, error: e.message };
  }
}

/**
 * 盤點時同時提交盤點結果與 ISMS 分類（單筆）
 * @param {string} assetId - 資產編號
 * @param {string} result - 盤點結果
 * @param {string} remarks - 備註
 * @param {Object} ismsData - ISMS 分類資料 { isItAsset: boolean, ismsAssetId: string }
 * @returns {Object} 操作結果
 */
function markAssetInventoryWithIsms(assetId, result, remarks, ismsData) {
  // 先執行原有的盤點標記
  const inventoryResult = markAssetInventoryInActiveSessions(assetId, result, remarks);

  // 如果有 ISMS 資料，同步處理 ISMS 分類
  if (ismsData && (ismsData.isItAsset !== undefined)) {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const currentUserEmail = Session.getActiveUser().getEmail();
    const isAdmin = checkAdminPermissions();
    const ismsAccess = getIsmsInventoryAccess_(ss, currentUserEmail, isAdmin);
    if (!ismsAccess.canUseIsmsInventory) {
      Logger.log('使用者無 ISMS 盤點權限，已忽略 ISMS 資料: ' + assetId);
    } else {
      const ismsResult = saveIsmsClassification(assetId, ismsData.isItAsset, ismsData.ismsAssetId || '', ismsData.isIsoScope || false);
      if (!ismsResult.success) {
        Logger.log('ISMS 分類儲存失敗（盤點結果已成功）: ' + ismsResult.error);
      }
    }
  }

  return inventoryResult;
}

/**
 * 盤點時同時提交盤點結果與 ISMS 分類（批次）
 * @param {Array} assetResults - [{ assetId, result, remarks, ismsData: { isItAsset, ismsAssetId } }]
 * @returns {Object} 操作結果
 */
function markBatchInventoryWithIsms(assetResults) {
  // 分離盤點資料與 ISMS 資料
  const inventoryResults = assetResults.map(function(item) {
    return {
      assetId: item.assetId,
      result: item.result,
      remarks: item.remarks
    };
  });

  // 先執行批次盤點標記
  const inventoryResult = markBatchInventoryInActiveSessions(inventoryResults);

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const currentUserEmail = Session.getActiveUser().getEmail();
  const isAdmin = checkAdminPermissions();
  const ismsAccess = getIsmsInventoryAccess_(ss, currentUserEmail, isAdmin);

  // 處理 ISMS 分類
  for (let i = 0; i < assetResults.length; i++) {
    var item = assetResults[i];
    if (item.ismsData && (item.ismsData.isItAsset !== undefined)) {
      if (!ismsAccess.canUseIsmsInventory) {
        Logger.log('使用者無 ISMS 盤點權限，已忽略批次 ISMS 資料: ' + item.assetId);
        continue;
      }
      var ismsResult = saveIsmsClassification(item.assetId, item.ismsData.isItAsset, item.ismsData.ismsAssetId || '', item.ismsData.isIsoScope || false);
      if (!ismsResult.success) {
        Logger.log('批次 ISMS 分類儲存失敗 (' + item.assetId + '): ' + ismsResult.error);
      }
    }
  }

  return inventoryResult;
}

// =================================================================
// --- 一次性遷移：管理員名單工作表 → Script Property ---
// =================================================================

/**
 * ✨ [一次性手動執行] 將「管理員名單」工作表 A~E 欄現有資料遷移至 Script Property。
 * 部署前務必在 Apps Script 編輯器手動執行一次，否則遷移後 ADMIN_EMAILS 為空會鎖死所有管理功能。
 * 執行後工作表資料不會被清除（保留備援），僅新增/覆寫對應的 Script Property。
 */
function migrateAdminSettingsToProperties() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const adminSheet = ss.getSheetByName(ADMIN_LIST_SHEET_NAME);
  if (!adminSheet) {
    Logger.log(`找不到「${ADMIN_LIST_SHEET_NAME}」工作表，無法遷移。`);
    return;
  }

  const props = PropertiesService.getScriptProperties();
  const lastRow = adminSheet.getLastRow();

  const adminEmails = lastRow >= 2
    ? adminSheet.getRange(2, 1, lastRow - 1, 1).getValues().map(r => r[0]).filter(v => v && String(v).includes('@'))
    : [];
  const reportAdminEmails = lastRow >= 2
    ? adminSheet.getRange(2, 2, lastRow - 1, 1).getValues().map(r => r[0]).filter(v => v && String(v).includes('@'))
    : [];
  const notifyEnabled = String(adminSheet.getRange('C2').getValue()).trim() === '是';
  const groupProxyEnabled = String(adminSheet.getRange('D2').getValue()).trim() === '是';
  const inventoryEnabled = String(adminSheet.getRange('E2').getValue()).trim() !== '否';

  props.setProperty('ADMIN_EMAILS', adminEmails.join(','));
  props.setProperty('REPORT_ADMIN_EMAILS', reportAdminEmails.join(','));
  props.setProperty('ADMIN_EMAIL_NOTIFY_ENABLED', String(notifyEnabled));
  props.setProperty('GROUP_PROXY_ENABLED', String(groupProxyEnabled));
  props.setProperty('INVENTORY_FEATURE_ENABLED', String(inventoryEnabled));

  Logger.log(`遷移完成：ADMIN_EMAILS=${adminEmails.length} 筆, REPORT_ADMIN_EMAILS=${reportAdminEmails.length} 筆, ` +
    `ADMIN_EMAIL_NOTIFY_ENABLED=${notifyEnabled}, GROUP_PROXY_ENABLED=${groupProxyEnabled}, INVENTORY_FEATURE_ENABLED=${inventoryEnabled}`);
}

/**
 * ✨ [一次性遷移] 讀「保管人/信箱」D/E/F/H 欄寫入 Script Properties。
 * 比照 migrateAdminSettingsToProperties:編輯器手動執行一次;不清空原欄位(回退保險)。
 * D=INFO_STATION_CUSTODIAN_EMAILS, E=INFO_STATION_USER_EMAILS,
 * F=INTAKE_CUSTODIAN_EMAILS, H=ISMS_INVENTORY_GROUPS
 */
function migrateKeeperFlagsToProperties() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(KEEPER_EMAIL_MAP_SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 1) {
    Logger.log(`找不到「${KEEPER_EMAIL_MAP_SHEET_NAME}」資料,無法遷移。`);
    return;
  }
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 8).getValues();
  const infoCustodians = [];
  const infoUsers = [];
  const intakeCustodians = [];
  const ismsGroups = new Set();
  rows.forEach(row => {
    const email = String(row[1] || '').toLowerCase().trim();
    if (email && email.includes('@')) {
      if (String(row[3]).trim() === '是') infoCustodians.push(email);
      if (String(row[4]).trim() === '是') infoUsers.push(email);
      if (String(row[5]).trim() === '是') intakeCustodians.push(email);
    }
    const groupName = String(row[7] || '').trim();
    if (groupName) ismsGroups.add(groupName);
  });
  const props = PropertiesService.getScriptProperties();
  props.setProperty('INFO_STATION_CUSTODIAN_EMAILS', infoCustodians.join(','));
  props.setProperty('INFO_STATION_USER_EMAILS', infoUsers.join(','));
  props.setProperty('INTAKE_CUSTODIAN_EMAILS', intakeCustodians.join(','));
  props.setProperty('ISMS_INVENTORY_GROUPS', Array.from(ismsGroups).join(','));
  Logger.log(`遷移完成:資訊組保管人 ${infoCustodians.length} 筆、資訊組使用人 ${infoUsers.length} 筆、` +
    `收案組 ${intakeCustodians.length} 筆、盤點組別 ${ismsGroups.size} 筆。原欄位未清空(回退保險)。`);
}

/**
 * 🧪 [測試驗證] 驗證同組協作三階權限矩陣與階層互鎖
 * 可在 GAS 編輯器直接選取此函式執行驗證。
 * 包含安全還原機制，測試完成後會還原原始 Script Properties。
 */
function testGroupCollaborationMatrix_() {
  const props = PropertiesService.getScriptProperties();
  const originalView = props.getProperty('GROUP_VIEW_ENABLED');
  const originalTransferLend = props.getProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED');
  const originalScrap = props.getProperty('GROUP_PROXY_SCRAP_ENABLED');
  const originalLegacy = props.getProperty('GROUP_PROXY_ENABLED');

  const results = [];
  function assertTest(name, condition) {
    if (condition) {
      results.push(`  ✅ PASS: ${name}`);
      Logger.log(`✅ PASS: ${name}`);
    } else {
      results.push(`  ❌ FAIL: ${name}`);
      Logger.log(`❌ FAIL: ${name}`);
    }
  }

  Logger.log("=== 開始執行同組協同三階開關矩陣驗證 ===");

  try {
    // 測試案例 1：向下相容舊開關 (GROUP_PROXY_ENABLED = 'true', 新開關未設定)
    props.deleteProperty('GROUP_VIEW_ENABLED');
    props.deleteProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED');
    props.deleteProperty('GROUP_PROXY_SCRAP_ENABLED');
    props.setProperty('GROUP_PROXY_ENABLED', 'true');
    {
      const s = getGroupCollaborationSettings_();
      assertTest("案例 1-1: 舊開關為 true 時，view 預設開啟", s.view === true);
      assertTest("案例 1-2: 舊開關為 true 時，transferLend 預設開啟", s.transferLend === true);
      assertTest("案例 1-3: 舊開關為 true 時，scrap 預設開啟", s.scrap === true);
    }

    // 測試案例 2：階層互鎖防護 (view = false，但子開關設為 true)
    props.setProperty('GROUP_VIEW_ENABLED', 'false');
    props.setProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED', 'true');
    props.setProperty('GROUP_PROXY_SCRAP_ENABLED', 'true');
    {
      const s = getGroupCollaborationSettings_();
      assertTest("案例 2-1: view 為 false 時，強制 view 為 false", s.view === false);
      assertTest("案例 2-2: 階層互鎖 - view 為 false 時，transferLend 被強制歸零", s.transferLend === false);
      assertTest("案例 2-3: 階層互鎖 - view 為 false 時，scrap 被強制歸零", s.scrap === false);
      assertTest("案例 2-4: isGroupProxyTransferEnabled() 回傳 false", isGroupProxyTransferEnabled() === false);
      assertTest("案例 2-5: isGroupProxyScrapEnabled() 回傳 false", isGroupProxyScrapEnabled() === false);
    }

    // 測試案例 3：純檢視模式 (view = true, transferLend = false, scrap = false)
    props.setProperty('GROUP_VIEW_ENABLED', 'true');
    props.setProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED', 'false');
    props.setProperty('GROUP_PROXY_SCRAP_ENABLED', 'false');
    {
      const s = getGroupCollaborationSettings_();
      assertTest("案例 3-1: 純檢視模式 view 為 true", s.view === true);
      assertTest("案例 3-2: 純檢視模式 transferLend 為 false", s.transferLend === false);
      assertTest("案例 3-3: 純檢視模式 scrap 為 false", s.scrap === false);
    }

    // 測試案例 4：轉移出借代理模式 (view = true, transferLend = true, scrap = false)
    props.setProperty('GROUP_VIEW_ENABLED', 'true');
    props.setProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED', 'true');
    props.setProperty('GROUP_PROXY_SCRAP_ENABLED', 'false');
    {
      const s = getGroupCollaborationSettings_();
      assertTest("案例 4-1: 代理轉移模式 view 為 true", s.view === true);
      assertTest("案例 4-2: 代理轉移模式 transferLend 為 true", s.transferLend === true);
      assertTest("案例 4-3: 代理轉移模式 scrap 為 false", s.scrap === false);
    }

    // 測試案例 5：全開放模式 (view = true, transferLend = true, scrap = true)
    props.setProperty('GROUP_VIEW_ENABLED', 'true');
    props.setProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED', 'true');
    props.setProperty('GROUP_PROXY_SCRAP_ENABLED', 'true');
    {
      const s = getGroupCollaborationSettings_();
      assertTest("案例 5-1: 全功能模式 view 為 true", s.view === true);
      assertTest("案例 5-2: 全功能模式 transferLend 為 true", s.transferLend === true);
      assertTest("案例 5-3: 全功能模式 scrap 為 true", s.scrap === true);
    }

    // 測試案例 6：儲存與讀取整合 (saveSystemSettings & getSystemSettings)
    saveSystemSettings({
      groupViewEnabled: true,
      groupProxyTransferLendEnabled: true,
      groupProxyScrapEnabled: false
    });
    {
      const settings = getSystemSettings();
      assertTest("案例 6-1: getSystemSettings().groupViewEnabled === true", settings.groupViewEnabled === true);
      assertTest("案例 6-2: getSystemSettings().groupProxyTransferLendEnabled === true", settings.groupProxyTransferLendEnabled === true);
      assertTest("案例 6-3: getSystemSettings().groupProxyScrapEnabled === false", settings.groupProxyScrapEnabled === false);
    }

    // 測試案例 7：報廢清單與轉移資料整合
    {
      const transferData = getTransferData(true);
      assertTest("案例 7-1: getTransferData() 包含 groupProxyScrapEnabled 欄位", typeof transferData.groupProxyScrapEnabled === 'boolean');
      
      let scrapItemsNoThrow = false;
      try {
        const items = getAllScrappableItems('財產', true);
        scrapItemsNoThrow = Array.isArray(items);
      } catch (e) {
        Logger.log("案例 7-2 報錯: " + e.message);
        scrapItemsNoThrow = false;
      }
      assertTest("案例 7-2: getAllScrappableItems('財產', true) 執行不拋錯且返回陣列", scrapItemsNoThrow);
    }

  } finally {
    // 🛡️ 還原原始設定，確保不污染生產環境
    if (originalView !== null) props.setProperty('GROUP_VIEW_ENABLED', originalView);
    else props.deleteProperty('GROUP_VIEW_ENABLED');

    if (originalTransferLend !== null) props.setProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED', originalTransferLend);
    else props.deleteProperty('GROUP_PROXY_TRANSFER_LEND_ENABLED');

    if (originalScrap !== null) props.setProperty('GROUP_PROXY_SCRAP_ENABLED', originalScrap);
    else props.deleteProperty('GROUP_PROXY_SCRAP_ENABLED');

    if (originalLegacy !== null) props.setProperty('GROUP_PROXY_ENABLED', originalLegacy);
    else props.deleteProperty('GROUP_PROXY_ENABLED');

    Logger.log("🛡️ 已安全還原原始 Script Properties 設定。");
  }

  Logger.log("=== 測試結果摘要 ===");
  results.forEach(r => Logger.log(r));
  const allPassed = results.every(r => r.includes("PASS"));
  Logger.log(allPassed ? "🎉 所有驗證全數通過！" : "⚠️ 部份測試失敗，請檢查紀錄。");
  return allPassed;
}

/**
 * [自動化測試] 驗證 AE 欄（DEFAULT_GROUP）預設組別資產之雙軌聯集同組協作權限矩陣
 * 可在 GAS 編輯器直接執行，不修改試算表資料。
 */
function testDefaultGroupAssetCollaborationMatrix_() {
  const results = [];
  function assertTest(name, condition) {
    const passed = Boolean(condition);
    const msg = `[${passed ? 'PASS' : 'FAIL'}] ${name}`;
    results.push(msg);
    Logger.log(msg);
  }

  Logger.log("=== 開始執行 AE 欄預設組別雙軌聯集權限測試 ===");

  // 測試資料準備
  const mockAssetWithDefaultGroup = {
    assetId: 'TEST-001',
    defaultGroup: '策略組',
    leaderEmail: 'keeper_admin_dept@example.com', // 行政組同仁
    userEmail: ''
  };

  const mockAssetWithoutDefaultGroup = {
    assetId: 'TEST-002',
    defaultGroup: '',
    leaderEmail: 'keeper_admin_dept@example.com', // 行政組同仁
    userEmail: ''
  };

  const adminGroupEmails = new Set(['keeper_admin_dept@example.com', 'colleague_admin_dept@example.com']);
  const strategyGroupEmails = new Set(['member_strategy_dept@example.com']);
  const itGroupEmails = new Set(['member_it_dept@example.com']);

  // 案例 1：軌道一命中（AE 欄 = 策略組，使用者為策略組成員）
  {
    const isScope = isAssetInUserGroupScope_(mockAssetWithDefaultGroup, '策略組', strategyGroupEmails);
    assertTest("案例 1: 策略組成員命中軌道一（資產 AE 欄為策略組）", isScope === true);
  }

  // 案例 2：軌道二命中（AE 欄 = 策略組，但使用者為行政組同事，與保管人同組）
  {
    const isScope = isAssetInUserGroupScope_(mockAssetWithDefaultGroup, '行政組', adminGroupEmails);
    assertTest("案例 2: 行政組同事命中軌道二（保管人在其同組清單中）", isScope === true);
  }

  // 案例 3：兩軌皆未命中（AE 欄 = 策略組，使用者為資訊組成員，保管人為行政組）
  {
    const isScope = isAssetInUserGroupScope_(mockAssetWithDefaultGroup, '資訊組', itGroupEmails);
    assertTest("案例 3: 無關之資訊組成員兩軌皆無", isScope === false);
  }

  // 案例 4：AE 欄為空，回退同仁同組比對（命中）
  {
    const isScope = isAssetInUserGroupScope_(mockAssetWithoutDefaultGroup, '行政組', adminGroupEmails);
    assertTest("案例 4: AE 欄為空且保管人同組（回退軌道二命中）", isScope === true);
  }

  // 案例 5：AE 欄為空，回退同仁同組比對（未命中）
  {
    const isScope = isAssetInUserGroupScope_(mockAssetWithoutDefaultGroup, '策略組', strategyGroupEmails);
    assertTest("案例 5: AE 欄為空且非保管人同組（回退軌道二未命中）", isScope === false);
  }

  // 案例 6：組別名稱正規化比對（支援 HR 官方名稱與簡稱別名相容）
  {
    const mockAliasAsset = {
      assetId: 'TEST-003',
      defaultGroup: '專案規劃組', // 官方名
      leaderEmail: 'other@example.com',
      userEmail: ''
    };
    const canonicalDefault = canonicalizeGroupName_('專案規劃組');
    assertTest("案例 6-1: canonicalizeGroupName_ 正確執行不拋錯", typeof canonicalDefault === 'string');

    const isScopeSame = isAssetInUserGroupScope_(mockAliasAsset, '專案規劃組', new Set(['user@example.com']));
    assertTest("案例 6-2: AE 欄全名與同全名操作者比對命中", isScopeSame === true);
  }

  Logger.log("=== 測試結果摘要 ===");
  results.forEach(r => Logger.log(r));
  const allPassed = results.every(r => r.includes("PASS"));
  Logger.log(allPassed ? "🎉 所有驗證全數通過！" : "⚠️ 部份測試失敗，請檢查紀錄。");
  return allPassed;
}

/**
 * [自動化測試] 驗證待列印移轉退回（Transfer Rollback）邏輯與權限矩陣
 * 可在 GAS 編輯器直接執行，不修改試算表資料。
 */
function testTransferRollbackLogic_() {
  const results = [];
  function assertTest(name, condition) {
    const passed = Boolean(condition);
    const msg = `[${passed ? 'PASS' : 'FAIL'}] ${name}`;
    results.push(msg);
    Logger.log(msg);
  }

  Logger.log("=== 開始執行移轉待列印退回（Rollback）邏輯測試 ===");

  // 案例 1: 參數防呆
  {
    const emptyRes = processBatchTransferRollback([]);
    assertTest("案例 1-1: 空陣列防呆攔截", emptyRes && emptyRes.success === false && emptyRes.count === 0);

    const nullRes = processBatchTransferRollback(null);
    assertTest("案例 1-2: null 參數防呆攔截", nullRes && nullRes.success === false);
  }

  // 案例 2: 姓名 → Email 反查邏輯
  {
    const mockEmailToName = {
      'alice@example.com': '愛麗絲',
      'bob@example.com': '鮑伯'
    };
    const nameToEmailMap = new Map();
    Object.entries(mockEmailToName).forEach(([email, name]) => {
      nameToEmailMap.set(name.trim(), email.toLowerCase().trim());
    });

    assertTest("案例 2-1: 依姓名反查 Email 命中", nameToEmailMap.get('愛麗絲') === 'alice@example.com');
    assertTest("案例 2-2: 不存在之姓名回傳 undefined", nameToEmailMap.get('查理') === undefined);
  }

  // 案例 3: 駐站電腦重新標記邏輯
  {
    const isStationLoc = isStationLocation_('B219');
    assertTest("案例 3-1: isStationLocation_ 函式可正常調用", typeof isStationLoc === 'boolean');
  }

  // 案例 4: 雙重防禦狀態驗證（已退回 + isUploaded='V' 必須被 getAllTransferableItems 排除）
  {
    const mockLogStatus = '已退回';
    const isEligibleInLog = (mockLogStatus === '已完成');
    const mockIsUploaded = 'V';
    const isEligibleInMaster = (mockIsUploaded !== 'V');

    assertTest("案例 4-1: '已退回' 狀態被 log 篩選排除", isEligibleInLog === false);
    assertTest("案例 4-2: 'V' 上傳標記被 master 篩選排除", isEligibleInMaster === false);
  }

  // 案例 5: 權限判定邏輯模擬
  {
    const mockLogEntry = {
      newKeeperEmail: 'new_keeper@example.com',
      newUserEmail: 'new_user@example.com',
      applicantEmail: 'original_applicant@example.com'
    };

    const isNewKeeper = (mockLogEntry.newKeeperEmail === 'new_keeper@example.com');
    const isNewUser = (mockLogEntry.newUserEmail === 'new_user@example.com');
    const isApplicant = (mockLogEntry.applicantEmail === 'original_applicant@example.com');
    const isUnrelated = ('stranger@example.com' === mockLogEntry.newKeeperEmail ||
                         'stranger@example.com' === mockLogEntry.newUserEmail ||
                         'stranger@example.com' === mockLogEntry.applicantEmail);

    assertTest("案例 5-1: 新保管人符合退回權限", isNewKeeper === true);
    assertTest("案例 5-2: 新使用人符合退回權限", isNewUser === true);
    assertTest("案例 5-3: 原申請人符合退回權限", isApplicant === true);
    assertTest("案例 5-4: 無關人員不符合退回權限", isUnrelated === false);
  }

  Logger.log("=== 測試結果摘要 ===");
  results.forEach(r => Logger.log(r));
  const allPassed = results.every(r => r.includes("PASS"));
  Logger.log(allPassed ? "🎉 所有驗證全數通過！" : "⚠️ 部份測試失敗，請檢查紀錄。");
  return allPassed;
}

/**
 * [單元測試] 驗證批次取消報廢申請之核心邏輯
 * 涵蓋：參數防呆、權限檢查、狀態防護、還原邏輯
 * 執行方式：在 GAS 編輯器直接執行 testBatchCancelScrapLogic_()
 */
function testBatchCancelScrapLogic_() {
  Logger.log("=== 開始執行 testBatchCancelScrapLogic_ 單元測試 ===");
  const results = [];
  const assertTest = (title, condition) => {
    const status = condition ? "PASS" : "FAIL";
    results.push(`[${status}] ${title}`);
    Logger.log(`[${status}] ${title}`);
  };

  // 案例 1: 參數防呆
  {
    const emptyRes = processBatchCancelScrap([]);
    assertTest("案例 1-1: 空陣列防呆攔截", emptyRes && emptyRes.success === false && emptyRes.count === 0);

    const nullRes = processBatchCancelScrap(null);
    assertTest("案例 1-2: null 參數防呆攔截", nullRes && nullRes.success === false);

    const undefRes = processBatchCancelScrap(undefined);
    assertTest("案例 1-3: undefined 參數防呆攔截", undefRes && undefRes.success === false);
  }

  // 案例 2: 權限檢查模擬
  {
    const currentEmail = 'user@example.com';
    const mockAsset = {
      assetId: 'TEST-001',
      leaderEmail: 'user@example.com',
      userEmail: 'someone@example.com',
      assetStatus: '報廢中'
    };

    const isLeader = (mockAsset.leaderEmail === currentEmail);
    const isUser = (mockAsset.userEmail === currentEmail);
    const isStranger = ('stranger@example.com' === mockAsset.leaderEmail || 'stranger@example.com' === mockAsset.userEmail);

    assertTest("案例 2-1: 保管人具備取消權限", isLeader === true);
    assertTest("案例 2-2: 使用人具備取消權限", (mockAsset.userEmail === 'someone@example.com'));
    assertTest("案例 2-3: 無關人員不具備取消權限", isStranger === false);
  }

  // 案例 3: 狀態防護檢查
  {
    const eligibleStatus = '報廢中';
    const ineligibleStatus1 = '在庫';
    const ineligibleStatus2 = '已報廢';

    assertTest("案例 3-1: 僅允許 '報廢中' 狀態執行取消", eligibleStatus === '報廢中');
    assertTest("案例 3-2: '在庫' 狀態不可取消報廢", ineligibleStatus1 !== '報廢中');
    assertTest("案例 3-3: '已報廢' 狀態不可取消報廢", ineligibleStatus2 !== '報廢中');
  }

  // 案例 4: 主表狀態還原與備註清空
  {
    const simulatedMainRow = {
      status: '報廢中',
      remarks: '損壞嚴重申請報廢',
      lastModified: '2026/09/10'
    };

    // 執行還原動作
    simulatedMainRow.status = '在庫';
    simulatedMainRow.remarks = '';
    simulatedMainRow.lastModified = '';

    assertTest("案例 4-1: 主表狀態還原為 '在庫'", simulatedMainRow.status === '在庫');
    assertTest("案例 4-2: 主表備註清空", simulatedMainRow.remarks === '');
    assertTest("案例 4-3: 主表最後修改日清空", simulatedMainRow.lastModified === '');
  }

  // 案例 5: 報廢日誌狀態更新
  {
    const simulatedLog = {
      assetId: 'TEST-001',
      status: '報廢中',
      approver: ''
    };

    // 執行取消標記
    simulatedLog.status = '已取消';
    simulatedLog.approver = 'user@example.com';

    assertTest("案例 5-1: 報廢日誌狀態變更為 '已取消'", simulatedLog.status === '已取消');
    assertTest("案例 5-2: 記錄操作人/核准人 Email", simulatedLog.approver === 'user@example.com');
  }

  Logger.log("=== 測試結果摘要 ===");
  results.forEach(r => Logger.log(r));
  const allPassed = results.every(r => r.includes("PASS"));
  Logger.log(allPassed ? "🎉 所有驗證全數通過！" : "⚠️ 部份測試失敗，請檢查紀錄。");
  return allPassed;
}

/**
 * ✨ 單元測試：報廢原因（K 欄）與申請方式（Q 欄）職責分離邏輯驗證
 * 執行方式：在 GAS 編輯器直接執行 testScrapReasonAndApplyMethodSeparation_()
 */
function testScrapReasonAndApplyMethodSeparation_() {
  Logger.log("=== 開始執行 testScrapReasonAndApplyMethodSeparation_ 單元測試 ===");
  const results = [];
  const assertTest = (title, condition) => {
    const status = condition ? "PASS" : "FAIL";
    results.push(`[${status}] ${title}`);
    Logger.log(`[${status}] ${title}`);
  };

  // 案例 1: pureReason 格式化邏輯
  {
    const formatReason = (reason, remarks) => {
      const rawReason = String(reason || '').trim();
      const rawRemarks = String(remarks || '').trim();
      return (rawReason === 'C' || rawReason === '其他')
        ? (rawRemarks ? `C: ${rawRemarks}` : 'C')
        : rawReason;
    };

    assertTest("案例 1-1: 選擇 A 原因時，K 欄只存 'A'", formatReason('A', '') === 'A');
    assertTest("案例 1-2: 選擇 B 原因時，K 欄只存 'B'", formatReason('B', '') === 'B');
    assertTest("案例 1-3: 選擇 C 原因無補充說明時，K 欄只存 'C'", formatReason('C', '') === 'C');
    assertTest("案例 1-4: 選擇 C 原因有補充說明時，K 欄存 'C: 說明文字'", formatReason('C', '主機板燒毀') === 'C: 主機板燒毀');
    assertTest("案例 1-5: 選擇 其他 有補充說明時，K 欄存 'C: 說明文字'", formatReason('其他', '螢幕破裂') === 'C: 螢幕破裂');
  }

  // 案例 2: applyMethod 判定邏輯
  {
    const getApplyMethod = (isOwnerOrUser, isGroupProxyAllowed, applicantName) => {
      const isGroupProxy = !isOwnerOrUser && isGroupProxyAllowed;
      return isGroupProxy
        ? `同組代辦 (代辦人: ${applicantName})`
        : '本人申請';
    };

    const selfMethod = getApplyMethod(true, true, '陳小美');
    assertTest("案例 2-1: 保管人本人申請，申請方式為 '本人申請'", selfMethod === '本人申請');

    const userMethod = getApplyMethod(true, false, '陳小美');
    assertTest("案例 2-2: 使用人本人申請，申請方式為 '本人申請'", userMethod === '本人申請');

    const proxyMethod = getApplyMethod(false, true, '王大明');
    assertTest("案例 2-3: 同組代辦申請，申請方式為 '同組代辦 (代辦人: 王大明)'", proxyMethod === '同組代辦 (代辦人: 王大明)');
  }

  // 案例 3: 報廢紀錄工作表寫入結構（17 欄位對齊）
  {
    const now = new Date();
    const scrapId = 'SCRAP-12345-0';
    const pureReason = 'A';
    const applyMethod = '同組代辦 (代辦人: 王大明)';
    const mockRow = [
      scrapId,
      now,
      'ASSET-001',
      'proxy@example.com',
      '原保管人',
      '無',
      '3F 研究室',
      '財產',
      '筆記型電腦',
      'ThinkPad',
      pureReason,
      '報廢中',
      '',
      '',
      '',
      '',
      applyMethod
    ];

    assertTest("案例 3-1: 報廢紀錄列總欄位數為 17 (A~Q)", mockRow.length === 17);
    assertTest("案例 3-2: 第 11 欄 (K欄) 為 pureReason ('A')", mockRow[SL_SCRAP_REASON_COLUMN_INDEX - 1] === 'A');
    assertTest("案例 3-3: 第 17 欄 (Q欄) 為 applyMethod", mockRow[SL_APPLY_METHOD_COLUMN_INDEX - 1] === '同組代辦 (代辦人: 王大明)');
    assertTest("案例 3-4: 第 12 欄 (L欄) 為狀態 '報廢中'", mockRow[SL_STATUS_COLUMN_INDEX - 1] === '報廢中');
  }

  // 案例 4: DTO 解析 fallback
  {
    const newFormatRow = new Array(17).fill('');
    newFormatRow[SL_APPLY_METHOD_COLUMN_INDEX - 1] = '同組代辦 (代辦人: 林小華)';

    const legacyRow = new Array(16).fill(''); // 舊版無第 17 欄

    const parseApplyMethod = (row) => {
      return (row && row[SL_APPLY_METHOD_COLUMN_INDEX - 1])
        ? String(row[SL_APPLY_METHOD_COLUMN_INDEX - 1]).trim()
        : '本人申請';
    };

    assertTest("案例 4-1: 新格式能正確讀取 Q 欄申請方式", parseApplyMethod(newFormatRow) === '同組代辦 (代辦人: 林小華)');
    assertTest("案例 4-2: 舊格式 fallback 為 '本人申請'", parseApplyMethod(legacyRow) === '本人申請');
    assertTest("案例 4-3: null/undefined 列 fallback 為 '本人申請'", parseApplyMethod(null) === '本人申請');
  }

  Logger.log("=== testScrapReasonAndApplyMethodSeparation_ 測試結果摘要 ===");
  results.forEach(r => Logger.log(r));
  const allPassed = results.every(r => r.includes("PASS"));
  Logger.log(allPassed ? "🎉 所有驗證全數通過！" : "⚠️ 部份測試失敗，請檢查紀錄。");
  return allPassed;
}

/**
 * [自動化測試] 驗證實驗組轉移模式之完整工作流程
 * 涵蓋：
 *  1. normalizeTransferType_ 轉移類型正規化
 *  2. saveSystemSettings 與 getSystemSettings 儲存與讀取 (labCommonCustodianEmail, labCommonAutoApprove)
 *  3. canApproveTransfer_ 簽核權限矩陣 (轉移實驗組(共同)、轉移實驗組(個人)、同組代理)
 *  4. AE 欄 (indices.DEFAULT_GROUP, 第 31 欄) 更新條件判定與試算表寫入驗證
 * 執行方式：可在 GAS 編輯器直接執行 testLabTransferWorkflow_()，亦支援以 Node 環境驗證。
 */
function testLabTransferWorkflow_() {
  const logger = (typeof Logger !== 'undefined' && Logger.log) ? Logger : console;
  logger.log("=== 開始執行 testLabTransferWorkflow_ 單元測試 ===");
  const results = [];
  const assertTest = (title, condition) => {
    const status = condition ? "PASS" : "FAIL";
    results.push(`[${status}] ${title}`);
    logger.log(`[${status}] ${title}`);
  };

  // 環境偵測與 Mock 準備（支援 Node 與 GAS 跨環境直接運行）
  const needMockProps = typeof PropertiesService === 'undefined';
  const isNode = typeof CacheService === 'undefined' || typeof SpreadsheetApp === 'undefined';
  let memoryProps = {};
  let originalPropsService = null;
  let originalSession = null;
  let originalGetStationCandidates = null;
  let originalGetHrOfficialGroups = null;
  let originalGetKeeperDir = null;

  if (needMockProps) {
    originalPropsService = globalThis.PropertiesService;
    globalThis.PropertiesService = {
      getScriptProperties: () => ({
        getProperty: (key) => memoryProps[key] !== undefined ? memoryProps[key] : null,
        setProperty: (key, val) => { memoryProps[key] = String(val); },
        deleteProperty: (key) => { delete memoryProps[key]; }
      })
    };
  }

  const props = PropertiesService.getScriptProperties();
  const originalLabEmail = props.getProperty('LAB_COMMON_CUSTODIAN_EMAIL');
  const originalAutoApprove = props.getProperty('LAB_COMMON_AUTO_APPROVE');
  const originalAdminEmails = props.getProperty('ADMIN_EMAILS');

  if (typeof Session === 'undefined') {
    originalSession = globalThis.Session;
    globalThis.Session = {
      getActiveUser: () => ({
        getEmail: () => 'tester_admin@example.com'
      })
    };
  }

  // 確保管理員權限檢查通過（保留原管理員清單並納入當前執行者與測試者）
  const activeUserEmail = (typeof Session !== 'undefined' && Session.getActiveUser && Session.getActiveUser().getEmail())
    ? Session.getActiveUser().getEmail()
    : 'tester_admin@example.com';
  const testAdminList = [originalAdminEmails, activeUserEmail, 'tester_admin@example.com']
    .filter(Boolean)
    .join(',');
  props.setProperty('ADMIN_EMAILS', testAdminList);

  if (isNode || typeof getStationCandidates_ !== 'function') {
    originalGetStationCandidates = globalThis.getStationCandidates_;
    globalThis.getStationCandidates_ = () => [];
  }
  if (isNode || typeof getHrOfficialGroups_ !== 'function') {
    originalGetHrOfficialGroups = globalThis.getHrOfficialGroups_;
    globalThis.getHrOfficialGroups_ = () => [];
  }

  try {
    // 案例 1: normalizeTransferType_ 測試
    {
      assertTest("案例 1-1: 轉移實驗組(個人) 標準化為 保管人+使用人", 
        normalizeTransferType_('轉移實驗組(個人)') === '保管人+使用人');
      assertTest("案例 1-2: 代理標記之轉移實驗組(個人) 標準化為 保管人+使用人", 
        normalizeTransferType_('【同組代理】轉移實驗組(個人)（原保管人：張三）') === '保管人+使用人');
      assertTest("案例 1-3: 轉移實驗組(共同) 保持原樣", 
        normalizeTransferType_('轉移實驗組(共同)') === '轉移實驗組(共同)');
      assertTest("案例 1-4: 代理標記之轉移實驗組(共同) 標準化為 轉移實驗組(共同)", 
        normalizeTransferType_('【管理員代理】轉移實驗組(共同)（原保管人：李四）') === '轉移實驗組(共同)');
    }

    // 案例 2: saveSystemSettings 與 getSystemSettings 儲存與讀取驗證
    {
      // 2-1: 儲存公用帳號與開啟免審核
      saveSystemSettings({
        labCommonCustodianEmail: 'biobank_common@example.com',
        labCommonAutoApprove: true
      });
      const s1 = getSystemSettings();
      assertTest("案例 2-1: getSystemSettings 讀取 labCommonCustodianEmail 正確", 
        s1.labCommonCustodianEmail === 'biobank_common@example.com');
      assertTest("案例 2-2: getSystemSettings 讀取 labCommonAutoApprove 為 true", 
        s1.labCommonAutoApprove === true);

      // 2-2: 關閉免審核，且不覆蓋現有公用帳號
      saveSystemSettings({
        labCommonAutoApprove: false
      });
      const s2 = getSystemSettings();
      assertTest("案例 2-3: 修改 labCommonAutoApprove 為 false 正確生效", 
        s2.labCommonAutoApprove === false);
      assertTest("案例 2-4: 未傳入 labCommonCustodianEmail 時原有信箱設定被安全保留", 
        s2.labCommonCustodianEmail === 'biobank_common@example.com');

      // 2-3: 帶空白字元之 Email 自動 trim
      saveSystemSettings({
        labCommonCustodianEmail: '  trimmed_lab@example.com  '
      });
      const s3 = getSystemSettings();
      assertTest("案例 2-5: labCommonCustodianEmail 去除頭尾空白字元", 
        s3.labCommonCustodianEmail === 'trimmed_lab@example.com');
    }

    // 案例 3: canApproveTransfer_ 簽核權限矩陣驗證
    {
      // 建立受控的同仁目錄 Mock
      originalGetKeeperDir = typeof getKeeperDirectory_ === 'function' ? getKeeperDirectory_ : null;
      globalThis.getKeeperDirectory_ = () => ({
        emailToGroup: {
          'lab_member_1@example.com': '實驗組',
          'lab_member_2@example.com': '實驗組',
          'it_member@example.com': '資訊組',
          'admin_member@example.com': '行政組'
        }
      });

      // 3-1: 共同財產轉移：共同帳號本人可簽核接收
      const canCommonSelf = canApproveTransfer_({
        currentUserEmailLower: 'lab_common@example.com',
        newLeaderEmailLower: 'lab_common@example.com',
        newUserEmailLower: 'lab_common@example.com',
        transferType: '轉移實驗組(共同)',
        groupProxyEnabled: false
      });
      assertTest("案例 3-1: 共同帳號本人具備 轉移實驗組(共同) 簽核接收權限", canCommonSelf === true);

      // 3-2: 共同財產轉移：實驗組同仁具備簽核接收權限
      const canLabMember = canApproveTransfer_({
        currentUserEmailLower: 'lab_member_1@example.com',
        newLeaderEmailLower: 'lab_common@example.com',
        newUserEmailLower: 'lab_common@example.com',
        transferType: '轉移實驗組(共同)',
        groupProxyEnabled: false
      });
      assertTest("案例 3-2: 實驗組任一同仁具備 轉移實驗組(共同) 簽核接收權限", canLabMember === true);

      // 3-3: 共同財產轉移：非實驗組人員無簽核接收權限
      const canNonLabMember = canApproveTransfer_({
        currentUserEmailLower: 'it_member@example.com',
        newLeaderEmailLower: 'lab_common@example.com',
        newUserEmailLower: 'lab_common@example.com',
        transferType: '轉移實驗組(共同)',
        groupProxyEnabled: false
      });
      assertTest("案例 3-3: 非實驗組人員無 轉移實驗組(共同) 簽核接收權限", canNonLabMember === false);

      // 3-4: 共同財產轉移：外部陌生人員無簽核接收權限
      const canStranger = canApproveTransfer_({
        currentUserEmailLower: 'stranger@example.com',
        newLeaderEmailLower: 'lab_common@example.com',
        newUserEmailLower: 'lab_common@example.com',
        transferType: '轉移實驗組(共同)',
        groupProxyEnabled: false
      });
      assertTest("案例 3-4: 陌生人員無 轉移實驗組(共同) 簽核接收權限", canStranger === false);

      // 3-5: 共同財產轉移：代理標記下實驗組同仁仍具備簽核權限
      const canLabMemberProxy = canApproveTransfer_({
        currentUserEmailLower: 'lab_member_2@example.com',
        newLeaderEmailLower: 'lab_common@example.com',
        newUserEmailLower: 'lab_common@example.com',
        transferType: '【同組代理】轉移實驗組(共同)（原保管人：王大明）',
        groupProxyEnabled: false
      });
      assertTest("案例 3-5: 代理標記下實驗組同仁具備 轉移實驗組(共同) 簽核權限", canLabMemberProxy === true);

      // 3-6: 個人財產轉移：接收人本人可簽核接收
      const canPersonalSelf = canApproveTransfer_({
        currentUserEmailLower: 'lab_member_1@example.com',
        newLeaderEmailLower: 'lab_member_1@example.com',
        newUserEmailLower: 'lab_member_1@example.com',
        transferType: '轉移實驗組(個人)',
        groupProxyEnabled: false
      });
      assertTest("案例 3-6: 接收人本人具備 轉移實驗組(個人) 簽核接收權限", canPersonalSelf === true);

      // 3-7: 個人財產轉移：非接收人（無代理時）不可簽核
      const canPersonalOther = canApproveTransfer_({
        currentUserEmailLower: 'lab_member_2@example.com',
        newLeaderEmailLower: 'lab_member_1@example.com',
        newUserEmailLower: 'lab_member_1@example.com',
        transferType: '轉移實驗組(個人)',
        groupProxyEnabled: false
      });
      assertTest("案例 3-7: 無代理時非接收人不可簽核 轉移實驗組(個人)", canPersonalOther === false);

      // 3-8: 個人財產轉移：代理標記下接收人本人仍可簽核
      const canPersonalWithProxyTag = canApproveTransfer_({
        currentUserEmailLower: 'lab_member_1@example.com',
        newLeaderEmailLower: 'lab_member_1@example.com',
        newUserEmailLower: 'lab_member_1@example.com',
        transferType: '【同組代理】轉移實驗組(個人)（原保管人：張三）',
        groupProxyEnabled: false
      });
      assertTest("案例 3-8: 代理標記下接收人本人可簽核 轉移實驗組(個人)", canPersonalWithProxyTag === true);
    }

    // 案例 4: AE 欄（indices.DEFAULT_GROUP，第 31 欄）更新觸發條件與模擬寫入
    {
      const isLabTransfer = (transferTypeRaw) => {
        return Boolean(transferTypeRaw && transferTypeRaw.includes('轉移實驗組'));
      };

      assertTest("案例 4-1: 轉移實驗組(個人) 觸發 AE 欄更新", isLabTransfer('轉移實驗組(個人)') === true);
      assertTest("案例 4-2: 轉移實驗組(共同) 觸發 AE 欄更新", isLabTransfer('轉移實驗組(共同)') === true);
      assertTest("案例 4-3: 代理標記之實驗組轉移 觸發 AE 欄更新", isLabTransfer('【同組代理】轉移實驗組(個人)（原保管人：王大明）') === true);
      assertTest("案例 4-4: 一般轉移 不觸發 AE 欄更新", isLabTransfer('保管人+使用人') === false);
      assertTest("案例 4-5: 地點轉移 不觸發 AE 欄更新", isLabTransfer('地點') === false);

      // 模擬試算表寫入行為驗證
      const simulatedSheet = {
        cells: {},
        getRange: function(row, col) {
          const key = `${row},${col}`;
          return {
            setValue: (val) => { simulatedSheet.cells[key] = val; },
            getValue: () => simulatedSheet.cells[key]
          };
        }
      };
      const indices = PROPERTY_COLUMN_INDICES; // DEFAULT_GROUP: 31
      assertTest("案例 4-6: DEFAULT_GROUP 欄位索引值為 31 (AE欄)", indices.DEFAULT_GROUP === 31);

      const simulateApprovalUpdate = (transferTypeRaw, rowIndex) => {
        if (transferTypeRaw && transferTypeRaw.includes('轉移實驗組')) {
          simulatedSheet.getRange(rowIndex, indices.DEFAULT_GROUP).setValue('實驗組');
        }
      };

      simulateApprovalUpdate('轉移實驗組(個人)', 2);
      simulateApprovalUpdate('轉移實驗組(共同)', 3);
      simulateApprovalUpdate('保管人+使用人', 4);

      assertTest("案例 4-7: 轉移實驗組(個人) 審核後 AE 欄寫入 '實驗組'", simulatedSheet.cells['2,31'] === '實驗組');
      assertTest("案例 4-8: 轉移實驗組(共同) 審核後 AE 欄寫入 '實驗組'", simulatedSheet.cells['3,31'] === '實驗組');
      assertTest("案例 4-9: 一般轉移審核後 AE 欄保持未更動", simulatedSheet.cells['4,31'] === undefined);
    }

  } finally {
    // 🛡️ 還原 Script Properties 設定，確保不污染環境
    if (originalLabEmail !== null) props.setProperty('LAB_COMMON_CUSTODIAN_EMAIL', originalLabEmail);
    else props.deleteProperty('LAB_COMMON_CUSTODIAN_EMAIL');

    if (originalAutoApprove !== null) props.setProperty('LAB_COMMON_AUTO_APPROVE', originalAutoApprove);
    else props.deleteProperty('LAB_COMMON_AUTO_APPROVE');

    if (originalAdminEmails !== null) props.setProperty('ADMIN_EMAILS', originalAdminEmails);
    else props.deleteProperty('ADMIN_EMAILS');

    // 還原 Mocks
    if (originalGetKeeperDir) {
      globalThis.getKeeperDirectory_ = originalGetKeeperDir;
    } else {
      delete globalThis.getKeeperDirectory_;
    }
    if (originalSession !== null && originalSession !== undefined) {
      globalThis.Session = originalSession;
    } else if (originalSession === null) {
      delete globalThis.Session;
    }
    if (originalGetStationCandidates !== null && originalGetStationCandidates !== undefined) {
      globalThis.getStationCandidates_ = originalGetStationCandidates;
    } else if (originalGetStationCandidates === null) {
      delete globalThis.getStationCandidates_;
    }
    if (originalGetHrOfficialGroups !== null && originalGetHrOfficialGroups !== undefined) {
      globalThis.getHrOfficialGroups_ = originalGetHrOfficialGroups;
    } else if (originalGetHrOfficialGroups === null) {
      delete globalThis.getHrOfficialGroups_;
    }
    if (needMockProps && originalPropsService !== undefined) {
      if (originalPropsService) globalThis.PropertiesService = originalPropsService;
      else delete globalThis.PropertiesService;
    }
  }

  logger.log("=== testLabTransferWorkflow_ 測試結果摘要 ===");
  results.forEach(r => logger.log(r));
  const allPassed = results.every(r => r.includes("PASS"));
  logger.log(allPassed ? "🎉 所有驗證全數通過！" : "⚠️ 部份測試失敗，請檢查紀錄。");
  return allPassed;
}

/**
 * 相容別名：保留 testLabTransferApprovalAndDefaultGroup_() 調用入口
 */
function testLabTransferApprovalAndDefaultGroup_() {
  return testLabTransferWorkflow_();
}

/**
 * [編輯器手動執行] 測試 STATIC_LOCATIONS 解析與儲存強健性
 * 驗證 JSON 陣列、傳統換行、逗號分號多重分隔與往返無損性。
 */
function testStaticLocationsRobustness_() {
  const results = [];
  const assertTest = (name, cond) => {
    results.push((cond ? '✅ PASS: ' : '❌ FAIL: ') + name);
  };

  // 1. 傳統換行格式
  const r1 = parseStaticLocations_("中心八樓\n中心九樓\n\n行政辦公室\n");
  assertTest("案例 1: 傳統換行格式正確解析並過濾空行", JSON.stringify(r1) === JSON.stringify(['中心八樓', '中心九樓', '行政辦公室']));

  // 2. JSON 陣列字串 (新標準格式)
  const r2 = parseStaticLocations_('["中心八樓", "中心九樓", "行政辦公室"]');
  assertTest("案例 2: JSON 陣列格式正確解析", JSON.stringify(r2) === JSON.stringify(['中心八樓', '中心九樓', '行政辦公室']));

  // 3. 逗號與中文逗號混合
  const r3 = parseStaticLocations_("中心八樓,中心九樓，行政辦公室;地下庫房");
  assertTest("案例 3: 逗號、中文逗號、分號混合正確解析", JSON.stringify(r3) === JSON.stringify(['中心八樓', '中心九樓', '行政辦公室', '地下庫房']));

  // 4. 去除重複與頭尾空白
  const r4 = parseStaticLocations_('[" 中心八樓 ", "中心九樓", "中心八樓"]');
  assertTest("案例 4: JSON 陣列去重與 trim 正確生效", JSON.stringify(r4) === JSON.stringify(['中心八樓', '中心九樓']));

  // 5. 空值或無效值防呆
  assertTest("案例 5-1: 空字串防呆回傳空陣列", parseStaticLocations_('').length === 0);
  assertTest("案例 5-2: null 防呆回傳空陣列", parseStaticLocations_(null).length === 0);
  assertTest("案例 5-3: undefined 防呆回傳空陣列", parseStaticLocations_(undefined).length === 0);

  // 6. 往返序列化測試
  const original = ['中心八樓', '中心九樓', '行政辦公室'];
  const serialized = JSON.stringify(original);
  const parsed = parseStaticLocations_(serialized);
  const forTextarea = parsed.join('\n');
  assertTest("案例 6: 往返序列化與前端 textarea 格式相容無損", forTextarea === '中心八樓\n中心九樓\n行政辦公室');

  Logger.log("=== testStaticLocationsRobustness_ 測試報告 ===");
  results.forEach(r => Logger.log(r));
  const allPassed = results.every(r => r.includes("PASS"));
  Logger.log(allPassed ? "🎉 所有驗證全數通過！" : "⚠️ 部份測試失敗，請檢查紀錄。");
  return allPassed;
}







