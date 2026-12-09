/**
 * 轉移／出借、報廢全域功能開關（spec 2026-12-09-transfer-scrap-feature-switch）
 * 關閉時所有人（含管理員）不能送出新申請；在途流程（接收、歸還、退回、取消、列印）不受影響。
 * scripts/test_feature_switch.mjs 直接載入測試。
 */

/** 讀 Script Property：未設定或非 'false' 皆為開啟；讀取失敗視為開啟（不因設定讀取異常擋住業務） */
function readFeatureSwitch_(key) {
  try {
    return PropertiesService.getScriptProperties().getProperty(key) !== 'false';
  } catch (e) {
    Logger.log('readFeatureSwitch_ 讀取失敗（' + key + '）：' + e.message);
    return true;
  }
}

/** 「轉移、出借功能」開關 */
function isTransferLendFeatureEnabled_() {
  return readFeatureSwitch_('TRANSFER_LEND_FEATURE_ENABLED');
}

/** 「報廢功能」開關 */
function isScrapFeatureEnabled_() {
  return readFeatureSwitch_('SCRAP_FEATURE_ENABLED');
}

/** 送出入口的關閉訊息（經各入口 catch 加上「申請失敗：」等前綴） */
function featureOffMessage_(kind) {
  return kind === 'scrap'
    ? '報廢功能目前已暫停，請聯絡管理員'
    : '轉移、出借功能目前已暫停，請聯絡管理員';
}

/** 送出入口檢查：功能關閉時 throw（管理員不例外） */
function assertFeatureEnabled_(kind) {
  const enabled = kind === 'scrap' ? isScrapFeatureEnabled_() : isTransferLendFeatureEnabled_();
  if (!enabled) throw new Error(featureOffMessage_(kind));
}
