# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案概述

基於 Google Apps Script (GAS) 的資產管理系統。主應用程式是位於根目錄的 Web App,另外有四個彼此獨立的子專案(`computer-report/`, `dashboard-app/`, `itasset-warning/`, `isms-connect-asset/`),每個子專案都是一個獨立的 GAS script(各自有 `appsscript.json`、`env.js`、`code.js`,並各自 `clasp push`)。

## 開發指令

```bash
clasp login          # 首次登入 Google 帳號
clasp pull           # 從 GAS 拉取最新程式碼
clasp push           # 推送本地修改到 GAS
clasp deploy         # 建立新部署版本
clasp open           # 瀏覽器開啟 Apps Script 編輯器
```

主專案與每個子專案各有自己的 `.clasp.json`,請 `cd` 到對應目錄再執行 `clasp push`。

### 初始化工作表
首次部署或新增欄位時,在 Apps Script 編輯器執行:
```javascript
deployAllSheets()   // deploy.js:位於檔案尾端,建立/補齊所有必要工作表表頭
```

### 無自動化測試
需手動驗證:Apps Script 編輯器直接呼叫後端函式 → 部署 Web App 跑完整流程 → 檢查試算表寫入結果 → 分別用一般使用者與管理員測權限。

## 架構重點

### 1. 雙總表 + V3 資料抽象層

資料分成 **財產總表** (`PROPERTY_MASTER_SHEET_NAME`) 與 **物品總表** (`ITEM_MASTER_SHEET_NAME`) 兩張 sheet,欄位布局不同。所有查詢都必須透過 `code.js` 頂端的統一資料層,**不要直接讀 raw row**:

- `PROPERTY_COLUMN_INDICES` / `ITEM_COLUMN_INDICES`:以物件表示欄位索引(1-based),新增/移動欄位時**只改這裡**。
- `mapRowToAssetObject(row, indices, sourceSheet)`:把 row 轉成標準化 asset object。
- `getAllAssets()`:合併兩張總表,回傳統一陣列。
- `findAssetLocation(assetId)`:定位某筆資產所在的 sheet/row。

這是「V3 物件化架構」,舊的 `MASTER_*` 常數已棄用,加新功能請沿用 V3 模式。

### 2. Web App 入口:單頁應用

`doGet(e)` 預設回傳 `userstate_alpine.html`(Alpine.js SPA,2026-07-05 回歸切換後的正式版);`?ui=legacy` 走封存於 `slow_loading_version/userstate.html` 的舊版 React 頁(觀察期回退用,確認穩定後可整個目錄移除)。歷史上的 `?page=apply/review/lending/scrap/inventory/...` 已整併進單頁應用,轉移、出借、歸還、報廢、盤點、ISMS 分類皆為內嵌的 modal / bottom sheet。新增功能時請以 SPA 心態修改 Alpine partial(`alpine_store.html`/`alpine_views.html`/`alpine_modals_*.html` 等)+ `code.js`,不要再新增獨立頁面,也不要修改 `slow_loading_version/` 內的封存檔案。

前端由多個 `alpine_*.html` partial 組成,狀態核心在 `alpine_store.html`(`Alpine.store('app')`),視圖元件在 `alpine_views.html`,各功能 modal 依 P3-P6 拆分於 `alpine_modals_*.html` / `alpine_inventory*.html`。`code.js` 的 `include()` 只解析一層 scriptlet(`createHtmlOutputFromFile` 非遞迴),所有 `<?!= include() ?>` 必須集中寫在 `userstate_alpine.html`(第一層),不可在被 include 的 partial 內再巢狀 include;提升到第一層的 modal/script include 也必須包在有 `x-data` 的容器內,否則 Alpine 不會初始化該子樹。詳見 `example/debug_report_nested_include_fix.md`。

另外還有一組從試算表選單觸發的 modal 函式:`openPortal` / `openApplyPage` / `openUpdatePage` / `openReviewDashboard` (`code.js:586-648`),這些是 Sheet UI,與 Web App 入口分離。

### 3. 全域存取控制

**所有 Web App 請求都會先經過白名單檢查** (`doGet` 前段 + `getAllowedEmails`,`code.js:664`):

- 白名單 = 「保管人/信箱」工作表的 Email 欄 ∪ 「管理員名單」工作表
- 使用 `CacheService` 快取 10 分鐘(cacheKey: `system_access_allowlist`)
- 不在名單內會回傳 `createAccessDeniedPage()`
- 改名單後若沒立即生效,要等快取過期或清除 script cache

後端敏感函式另外會透過 `checkAdminPermissions()` / `isAdmin()` 做二次檢查 — 新增管理用 API 時**務必補上這個檢查**,避免 IDOR。

### 4. 同組代理轉移

`isGroupProxyTransferEnabled()` 是功能旗標。啟用時,非管理員使用者會看到「同組成員」的資產(以 `getGroupMemberEmails()` 擴展範圍),而不是只看到自己名下的。多個查詢函式都接受 `forceUserScope` 參數來覆寫這個行為(例如 `getUserStateData`、`getTransferData`、`getPendingApprovals`、`getLentOutAssets`、`getAllScrappableItems` 等),新增 list 類 API 時請沿用同一個慣例。

### 5. ISMS 資訊資產對照

系統會把內部資產編號與 ISMS 系統的資訊資產編號做對照,儲存於「資產對照表」工作表。相關函式:`getIsmsAssetList`、`getIsmsMappingForAssets`、`saveIsmsClassification`、`markAssetInventoryWithIsms`。ISMS 試算表 ID 設定在 `env.js` 的 `ISMS_SPREADSHEET_ID`。盤點流程會同時寫回 ISMS 相關欄位 — 修改盤點邏輯時要留意 `markBatch*` 系列的 ISMS 分支。

### 6. 關鍵工作流程

- **轉移**:`processBatchTransferApplication` → 寫入「轉移申請紀錄」→ `processBatchApproval` / `processBatchRejection` 審核 → 更新總表的保管人/使用人/地點,並產生 Google Docs 轉移單 (`createTransferDoc`)。轉移類型分「地點/保管人/使用人」,由 `AL_TRANSFER_TYPE_COLUMN_INDEX` 記錄。
- **出借/歸還**:`processBatchLending` / `processBatchReturn`,可產出外部出借申請單 (`createLendingDoc`,分組列印靠 `getExternalLendingPrintGroups`)。
- **報廢**:`processBatchScrapping` → 狀態 `在庫 → 報廢中 → 已報廢`;可透過 `restoreFromScrap` 還原;產生 Docs 用 `createScrapDoc` / `createScrapDocByDateRange`。
- **盤點**:`startInventorySession` → `markBatchInventory` / `resetBatchInventory`(寫入「盤點明細」)→ `updateInventoryProgress` → `completeInventorySession`。active session 的寫入有一組 `*InActiveSessions` helper,**修改明細時請走這些 helper**,不要只更新單一 session。
- **批次匯入**:詳細檔案格式見 `batchimport.md`;入口在「新增資產」modal(`alpine_modals_asset.html`)→ `addNewAssetsBatch()`。

### 7. 子專案

各子專案是獨立 GAS script,**不共用常數**。`computer-report` 只讀取 `PROPERTY_COLUMN_INDICES` 的子集,因此在主專案新增欄位時,不需要同步到它,但**移動現有欄位時要同步更新**每個子專案的索引物件。

## GAS 特殊限制

### 序列化
GAS 無法序列化 `Date`, `Map`, `Set`。後端函式回傳前必須轉換:
```javascript
return {
  timestamp: new Date().toISOString(),  // ✅
  items: Array.from(mySet)              // ✅
};
```

### 時區
`appsscript.json` 設為 `Asia/Taipei`;寫入時間戳時若用 `new Date()` 直接存到 sheet 會走此時區,但跨函式傳遞請都用 ISO string。

### 存取模式
`"access": "DOMAIN"` — Web App 限網域內使用者。搭配第 3 點的白名單做雙重防護。

## 編碼風格

- 2 空格縮排(JS/HTML)
- 函式/變數 `camelCase`,常數 `SCREAMING_SNAKE_CASE`
- 註解用繁體中文,保持簡潔
- 工作表名稱、欄位索引集中在檔案頂部
- 避免 `innerHTML`(XSS),用 `textContent` 或樣板

## 部署流程

1. 修改本地程式碼
2. 對應目錄 `clasp push`
3. Apps Script 編輯器手動測試
4. `clasp deploy` 建新版本
5. 更新 Web App 部署設定(必要時)

### 2026-12-09 轉移、報廢全域功能開關（設定頁階層式開關；2026-12-10 出借移出範圍）
- 需求：管理員要能暫停受理轉移、報廢申請（如盤點凍結、維護），並與既有同組代理開關形成階層。2026-12-10 起出借不受開關影響（原「轉移、出借功能」改為「轉移功能」）。
- 規則：
  1. Script Property `TRANSFER_FEATURE_ENABLED`「轉移功能」、`SCRAP_FEATURE_ENABLED`「報廢功能」，`!== 'false'` 為開（預設開；讀取失敗視為開）。原鍵 `TRANSFER_LEND_FEATURE_ENABLED` 已改名、不做相容讀取（若曾在正式環境設過舊鍵，需改設新鍵）。設定頁「一般設定」最上方兩個開關；前端經 `getUserStateCore`／bundle 的 `transferFeatureEnabled`／`scrapFeatureEnabled` 取得，儲存後 `applyFeatureSwitches` 即時套用。
  2. 關閉時所有人（含管理員、承辦窗口）不能送出新申請：`feature_switch.js` 的 `assertFeatureEnabled_('transfer'|'scrap')` 位於 `processBatchTransferApplication`／`processBatchScrapping` 的 try 第一行，經既有 catch 回傳「申請失敗：…」「申請報廢失敗：…」＋「…功能目前已暫停，請聯絡管理員」；`returnDetail` 時 `ok:false`（進階清單算失敗、留在清單）。不擋：出借（`processBatchLending`）、接收／審核、拒絕、取消、退回轉移、歸還、列印並更新狀態、還原報廢、盤點、ISMS、管理員編輯、`commitScrapBatch`。`?ui=legacy` 不改，靠後端擋。
  3. 階層：「同組代理轉移、出借」只依賴「同組資產可見」（轉移功能暫停時同組代理出借仍可用，子開關開啟時顯示琥珀提示「轉移功能暫停中，目前僅同組代理出借可用」）；「同組代理報廢」需「同組資產可見」＋「報廢功能」，缺上層即灰掉並列出缺哪個（`groupProxyMissingParents`／`groupProxyBlockedHint`），**保留存值**；關閉「同組資產可見」仍清除子開關（既有行為）。**刻意不併入 `getGroupCollaborationSettings_()`**（注意其回傳欄位 `transferLend` 是同組代理轉移出借，與功能開關無關）：送出入口已整個被擋，同組代理送出自然失效；併入會讓同組代理無法收尾在途流程。
  4. 前端（純函式 `featureOffReason`／`featureBannerText` 在 `alpine_store.html` 的 `<feature-switch-logic>` 區段，掛 `AppShared`；flags = `{ transfer, scrap }`，`featureOffReason('LEND')` 恆為空）：store `featureFlags`／`featureOffReason(actionType)`／`featureBannerText`／`blockIfFeatureOff`；`handleOpenTransferModal`／`handleOpenScrapModal`、`commitActionSelection`、`openQueueActionModal`、`handleBatchTransfer`／`handleBatchScrap` 以 toast 擋下（管理員不例外）；列表桌面／卡片轉移、報廢鈕 `:disabled`＋title＋具名 CSS `.feature-off-disabled`（功能關閉說明優先於列印鎖定說明），出借鈕只看列印鎖定；動作面板 `canTransfer/canScrap` 先看功能開關，title 用 `transferBlockReason`／`lendBlockReason`（= 列印鎖定說明）／`scrapBlockReason`；批次工具列與位置有誤清單的轉移、報廢鈕停用；勾選框不變；頁首橫幅 `.feature-off-banner`（所有人可見，固定文字「目前暫停受理轉移申請」／「…報廢申請」／「…轉移及報廢申請」）。
- 驗證：`node scripts/test_feature_switch.mjs`（48 項：helper、轉移／報廢入口以 stub 執行（管理員也擋、未讀資料、另一開關不受影響）、出借兩開關皆關仍照常、只擋兩入口、設定讀寫、前端純函式、store 各入口（出借入口不擋）、設定元件階層與保留存值、markup）、`node scripts/test_feature_switch_browser.mjs`（無頭 Chrome 真實 Alpine 18 項：橫幅、轉移鈕停用與 title、出借與報廢照常、與列印鎖定並存、一般使用者橫幅、設定頁排序／同組代理轉移出借不灰掉與提示／同組報廢灰掉保留存值／儲存送出與即時套用）。既有 `test_transfer_print_lock*.mjs`、`test_transfer_no_change.mjs` 同步載入 `feature_switch.js` 與新 store 成員。規格：`docs/superpowers/specs/2026-12-09-transfer-scrap-feature-switch-design.md`。
- 連帶修復：設定頁 HR 分頁「組別名稱轉換表 → 進階：編輯原始 JSON」自 2026-07-18（`9683cba`）起失效。原 textarea `@input="try { … } catch(e){}"`，Alpine 把事件運算式放在 `__self.result = …` 右側求值，`try` 陳述式造成語法錯誤，每次輸入只報錯、`parsedHrGroupNameMap` 不變；儲存送出的是上方逐列輸入框的值，JSON 修改被靜默丟棄。讀不到 HR 組織架構時畫面指引的 JSON 備援、刪除舊鍵、新增非官方組別對照因此都無法使用。改為草稿 `hrGroupMapJsonDraft`（`x-model`）＋失焦 `@change="applyHrGroupMapJson()"`（須為一般物件、值皆為文字；失敗保留草稿與原表並顯示 `.hr-map-json-error`），`<details @toggle>` 展開時以 `refreshHrGroupMapJsonDraft()` 與上方列同步、收合捨棄錯誤草稿；`save()` 有錯誤時擋下並提示。後端未改。通則：Alpine 事件運算式內勿寫 `try`／`if` 以外的陳述式，改呼叫元件方法。驗證：`node scripts/test_hr_group_map_json_browser.mjs`（10 項；把舊 textarea 放回會重現「修改後對照表不變、儲存送出舊表」）。

### 2026-11-27 轉移單未列印時鎖定轉移／出借／報廢
- 需求：轉移完成後、列印轉移申請單前即可再轉移；A→B→C 時待列印清單只剩 B→C，上傳與審核的管理員對不上實際異動。
- 規則：
  1. 開關：Script Property `TRANSFER_PRINT_LOCK_ENABLED`（`'true'` 才開，預設關；`isTransferPrintLockEnabled_()`），設定頁「一般設定」開關「轉移單未列印時鎖定轉移／出借／報廢」（「待列印卡片可見」下方）；前端經 `getUserStateCore`／bundle 的 `transferPrintLockEnabled` 取得，儲存後 `applyTransferPrintLockEnabled` 即時套用。
  2. 鎖定（`isAssetPrintPending_`）：總表 Q 欄（接收時間）去空白後有值 且 R 欄去空白後 ≠ `V`（只認大寫，與待列印清單相同）。解鎖只認 R = V（列印後「更新狀態」或「退回轉移」）；「僅列印不更新狀態」仍鎖。所有轉移模式一致，管理員不例外。
  3. 擋轉移、出借、報廢；不擋盤點、ISMS、管理員編輯、退回轉移、歸還、檢視。出借、報廢不寫 Q／R 欄，不影響判斷。
  4. 後端 `processBatchTransferApplication`／`processBatchLending`／`processBatchScrapping`：權限檢查後、在庫判斷前逐筆略過被鎖者，訊息附「（尚未列印轉移申請單，已略過 N 筆：編號…）」（最多 20 筆）；整批皆被鎖 → 申請失敗，說明依 `canPrintSelf`（`isAdmin || isPrintTodoUserVisible_()`）為「請先至『待列印轉移申請單』列印並更新狀態」或「請聯絡資料更新承辦窗口列印後再操作」。全部未處理且有任一被鎖時一律以鎖定訊息開頭，並附各原因略過筆數（被鎖、無實際變更（轉移）、「（注意：N 筆財產因權限不足已跳過）」，`formatUnauthorizedSkipNote_`）。管理員匯入報廢（`commitScrapBatch`）屬管理員編輯，不擋。
  5. 出借、報廢也接受 `returnDetail`，回傳 `{ ok, message, createdIds, skippedNoChangeIds: [], skippedPrintLockedIds }`；進階批次清單（`submitAdvancedCart` 的 `runGroups`）三類皆帶 `returnDetail` 走 `classifyTransferSubmitResult`（`<cart-submit-result>` 區段），分類器多回 `printLockedIds`（`failedIds` 中屬 `skippedPrintLockedIds` 者），被鎖者算失敗並留在清單，結束 toast 附「N 筆尚未列印轉移申請單，已留在清單」。出借、報廢原本「有回應即成功」，現改依 `createdIds` 判定。
  6. 前端：`getUserStateData` 每筆帶 `printPending`（不論開關）；`$store.app.isPrintLocked(asset)` = `transferPrintLockEnabled` ∧ `printPending === true`，`printLockReason(asset)` 依 `isAdmin || printTodoUserVisible` 選措辭（與後端一致，管理員在使用者視角也顯示「請先列印」）（純函式 `isPrintLockedAsset`／`printLockReason` 在 `alpine_store.html` 的 `<print-lock-logic>` 區段，掛 `AppShared`）。被鎖財產：列表桌面與行動版卡片的轉移／出借／報廢鈕 `:disabled`＋title 說明＋具名 CSS `.print-lock-disabled`；動作面板（`actionPanel` 的 `canTransfer/canLend/canScrap` getter、新 getter `printLockReason`）停用並以 title 說明；`handleOpen*Modal`／`commitActionSelection`／`openQueueActionModal` 以 toast 擋下（放在 `isAdmin` 例外之外）；勾選框隱藏（`rows.isSelectable`、`selectableAssets`、`handleSelectAll` 全選排除；進階模式勾選框是開啟動作面板，仍保留）；`getSelectedAssetsForAction` 排除並於 toast 附「（其中 N 筆尚未列印轉移申請單）」；狀態旁顯示「待列印」標籤（具名 CSS `.print-lock-badge`，僅鎖定時）；不加篩選。列印並更新狀態後 `refreshCardData` 以 `getUserStateData` 整批替換資產，`printPending` 隨之更新。`?ui=legacy` 不改，靠後端擋。
- 連帶（Q 欄語意調整，讓審核中／拒絕／取消後清單與鎖定一致）：需接收的轉移申請時不再清空 Q、R、S；改於 `processBatchApproval` 審核通過時寫 Q 並清空 R、S；`processBatchRejection` 不再清空 Q。純地點轉移與實驗組自動接收維持送出時清空 R。原本審核中與拒絕／取消後 R 空白，上一筆已列印的已完成紀錄會重複出現在待列印清單。
- 工具：GAS 編輯器執行 `previewPrintLockOrphans()`（需管理員，只列不改），列出「被鎖但不在待列印清單」（Q 有值、R≠V 但無已完成且有審核時間的紀錄，如手填 Q、舊資料）與「在清單但不會鎖」（有已完成紀錄、R≠V 但 Q 空白，如過去被拒絕／取消；部署前送出、仍轉移中者審核後自然一致）。
- 上線：`clasp push` → 執行 `previewPrintLockOrphans()` 由管理員補 V 或重新列印 → 承辦窗口清一輪待列印清單 → 設定頁開啟開關（一開，清單上的財產立即鎖定）→ 一般使用者與管理員各驗：轉移後鎖定 → 列印並更新狀態 → 解鎖。
- 驗證：`node scripts/test_transfer_print_lock.mjs`（39 項：純函式、附註、訊息、開關、不一致比對、前端 F1–F10：鎖定判斷與措辭、分類器 `printLockedIds`、進階清單三類帶 `returnDetail`、各入口以實際 store 成員執行（管理員不例外、盤點不擋）、開關即時套用、`refreshCardData` 替換資產、markup 繫結）、`node scripts/test_transfer_print_lock_transfer.mjs`（21 項）、`node scripts/test_transfer_print_lock_lend_scrap.mjs`（25 項）、`node scripts/test_transfer_print_lock_state.mjs`（15 項）、`node scripts/test_transfer_print_lock_orphans.mjs`（5 項）、`node scripts/test_transfer_print_lock_browser.mjs`（13 項，無頭 Chrome 真實 Alpine，以 repo 實際 `assetTable` 元件與 markup：桌面／卡片按鈕停用與 title、管理員點擊無效、一般使用者措辭、無勾選框、全選排除、標籤與具名 CSS、開關關閉恢復與再開立即鎖定、未鎖列不受影響、無 Alpine 警告；無 Chrome 時略過）。`scripts/test_transfer_no_change.mjs` 的分類器與繫結斷言同步更新（30 項）。規格：`docs/superpowers/specs/2026-11-27-transfer-print-lock-design.md`。檔案：`transfer_print_lock.js`、`code.js`、`alpine_store.html`、`alpine_views.html`、`alpine_inventory_script.html`、`alpine_inventory_modals.html`、`alpine_model_setting.html`、`operation_manual_srcdoc.html`、`scripts/test_transfer_print_lock*.mjs`。

### 2026-11-27 轉移財產彈窗：一般轉移移到最下方且不預選，駐站選項改名
- 需求：「一般轉移」原本是預設選項且排第一，但使用頻率最低；因為預選，一打開就看到「變更地點／保管人／使用人」三個勾選，容易混淆誤觸。
- 規則（單筆 `quickTransferModal`、批次 `batchTransferModal` 一致）：
  1. 選項順序：資訊組轉出 → 轉移給實驗組 → 中心轉給駐站、駐站轉給駐站 → 駐站回送中心資訊組 → 駐站回送中心收案組 → 一般轉移（附灰色說明「（自選變更地點／保管人／使用人，較少使用）」）。三個勾選本來就只在 `transferMode === 'normal'` 時顯示，未改。
  2. `transferMode` 預設 `''`（不預選），未選時顯示灰色「請先選擇轉移模式」；送出時 `handleSubmit` 先擋「請選擇轉移模式」。
  3. 任何一次切換模式（`init` 的 `$watch('transferMode')` → `resetModeFields`）都清空所有模式欄位：三個勾選、新地點／保管人／使用人、資訊組轉出接收人、實驗組接收人與類型（回到個人）、駐管與駐站地點。新地點原本與資訊組轉出、實驗組共用，切換後不再沿用。
  4. 「中心轉給駐站」選項文字改為「中心轉給駐站、駐站轉給駐站」，確認摘要改為「中心／駐站轉駐站｜…」；內部代碼 `station`、紀錄轉移類型「駐站轉移」與後端不動（後端本就不限制來源，駐站轉駐站已可用；同一駐管的兩站間轉移依既有規則為純地點轉移、直接完成）。
- 驗證：`node scripts/test_transfer_mode_options.mjs`（26 項：執行兩元件實際程式碼，預設不選、未選送出提示、切換清空、摘要、無 Object.prototype 撞名、markup 順序／文字）；`node scripts/test_transfer_mode_options_browser.mjs`（無頭 Chrome 真實 Alpine 20 項：兩彈窗的選項順序、文字、灰色說明與提示、未選送出、只有一般轉移顯示勾選、切換後勾選已清空、無 Alpine 警告）。檔案：`alpine_modals_single.html`、`alpine_modals_batch.html`、`scripts/test_transfer_mode_options*.mjs`。

### 2026-11-27 設定「待列印卡片可見」開關＋列印後狀態更新補權限檢查
- 需求：資料更新承辦窗口忙不過來，需讓一般使用者自行列印報廢／轉移申請單；2026-10-19 隱藏的卡片與連動改由開關控制，關閉時與改版前相同。
- 規則：Script Property `PRINT_TODO_USER_VISIBLE`（`'true'` 才開，預設關；`isPrintTodoUserVisible_()`），設定頁「一般設定」開關「待列印卡片可見」。前端經 `getUserStateCore`／bundle 的 `printTodoUserVisible` 取得（一般使用者讀不到 `getSystemSettings`），store getter `canSeePrintTodo` = `isAdminView || printTodoUserVisible`，套用於 `isTodoCardVisible`（兩張待列印卡與紅色待辦總數）與 `showSuccessPrompt` 的 `requiresPrint`；後端純地點轉移與報廢申請訊息以 `isAdmin || isPrintTodoUserVisible_()` 選「請列印…申請單」字樣。管理員使用者視角依開關。儲存後 `applyPrintTodoUserVisible` 即時套用。
- 權限補強（不論開關）：`processUploadConfirmation`（列印轉移單後設已上傳 V）與 `processScrapConfirmation`（報廢中 → 已報廢）原本無任何權限檢查（任何白名單使用者可改他人財產），改以 `buildPrintConfirmScope_` 限管理員全部、一般使用者限本人保管／使用或同組代理範圍（轉移看 `isGroupProxyTransferEnabled`、報廢看 `isGroupProxyScrapEnabled`），略過者訊息附「（N 筆因權限不足已略過）」。轉移的上傳確認另認「最新一筆已完成紀錄的新保管人／使用人」（`buildLatestCompletedTransferEmails_`，與待列印清單、`createTransferDoc` 同依據），避免總表保管人被改後列印者無法確認。`getScrapDriveFiles`（列出報廢輸出資料夾全部文件）原無權限檢查，改限管理員，報廢彈窗「已生成文件」分頁亦僅 `$store.app.isAdmin` 顯示。
- 連帶：報廢彈窗「列印已報廢資產」分頁僅 `$store.app.isAdmin` 顯示（`createScrapDocByDateRange` 本就限管理員）；操作手冊兩卡說明改為「預設僅管理員／承辦窗口可見，可於設定開放給一般使用者」。
- 驗證：`node scripts/test_print_todo_user_visible.mjs`（22 項：開關 helper、接線、兩函式以 stub 執行的管理員／本人／同組開關／轉移紀錄依據情境、報廢文件清單限管理員）、`node scripts/test_todo_card_visibility.mjs`（16 項，新增開關開關、使用者視角、缺值、成功提示、即時套用、markup）。規格：`docs/superpowers/specs/2026-11-27-print-todo-user-visible-design.md`。

### 2026-11-27 轉移申請：所有模式略過「無實際變更」的財產；進階批次清單正確區分成功／略過／失敗
- 症狀：歷程中出現保管人、使用人、地點前後完全相同的「駐站回送收案組」紀錄。收案組模式自動帶入設定的收案保管人與收案地點，財產已在收案組時再送一次就寫出空轉紀錄（無需接收 → 直接已完成、清空已上傳欄 → 進入待列印清單）。
- 根因：`processBatchTransferApplication` 只有一般轉移在「無變更」時略過；駐站／資訊組回送／收案組回送／資訊組轉出／實驗組轉移直接固定類型不比對。另比對 Email 未轉小寫去空白、物品總表（無使用人欄）在固定模式恆判使用人變更。
- 規則（`transfer_no_change.js` 的 `detectTransferChanges_`，所有模式共用）：Email 不分大小寫、去空白，地點與姓名去空白；物品總表使用人一律不算變更。三項皆無變更 → 不寫紀錄、不動總表，結果訊息附「（無實際變更，已略過 N 筆：編號…）」（最多列 20 筆）；整批皆無變更 → 「申請失敗：所有勾選的財產都沒有實際變更…」。例外：實驗組共同財產開啟自動接收且 AE 不是實驗組時仍處理（補 AE）。既有空轉紀錄不清理。
- 進階批次清單（`alpine_store.html` 的 `submitAdvancedCart`，轉移類）：送出帶 `returnDetail: true`，後端改回傳 `{ ok, message, createdIds, skippedNoChangeIds }`（單筆／批次彈窗不帶，仍回傳字串）；`classifyTransferSubmitResult`（`<cart-submit-result>` 區段）分成 成功（紀錄已寫入）／略過（移出清單，提示「無實際變更已略過 N 筆（編號）」，toast 改警告色）／失敗（權限不足、非在庫、查無、整批失敗，留在清單）。連帶修正：後端以「申請失敗：」字串回傳時清單原本算成功並移除，現改算失敗。出借、報廢分組維持「有回應即成功」（未查證其失敗回傳格式）。
- 驗證：`node scripts/test_transfer_no_change.mjs`（30 項：純函式、以 stub 執行實際 `processBatchTransferApplication` 的收案組／駐站／一般／物品／實驗組 AE／returnDetail 情境、清單結果分類、繫結；對改版前 code.js 執行會失敗）。檔案：`transfer_no_change.js`、`code.js`、`alpine_store.html`、`scripts/test_transfer_no_change.mjs`。

### 2026-11-27 財產轉移歷程分頁：狀態改以「最新一筆」判定並顯示各狀態筆數
- 需求：原本狀態是財產層級優先序（待接收 > 待列印／已列印依總表已上傳欄 > 無有效轉移），看不出列印過幾筆、最新一筆是否被退回。
- 規則（只改前端 `TransferTimelineLogic`，後端不動）：
  1. 單筆顯示狀態：已完成且 R 欄有文件連結 → 已列印，否則待列印；其餘照 H 欄（待接收／已退回／已取消）。**不再參考總表已上傳欄**。
  2. 最新一筆：申請時間最新者，同時間取工作表較下方；無申請時間者不比較，全無時間時取最後一筆（`latestIndex`）。
  3. 狀態欄：每種出現的狀態一個「狀態＋筆數」標籤（如 `＊待列印1 已列印2`、`＊已退回1 已列印2`），最新一筆的狀態加全形「＊」、排第一並加粗，其餘依 待接收 → 待列印 → 已列印 → 已退回 → 已取消；已退回改淡紅（`.tl-badge--returned`），已取消維持灰色。時間軸每筆標籤用同一套文字，最新一筆加「＊」。
  4. 篩選鈕：全部／待接收／待列印／已列印／已退回／已取消，依最新狀態篩選、計數以財產為單位；移除「無有效轉移」。狀態表頭排序依上述順序，同狀態不論升降冪皆依最近申請時間新到舊。
- 已接受：只列印未更新狀態時 R 欄已有連結，本分頁顯示已列印但財產仍在待列印清單；列印只寫入當時最新一筆的 R 欄，被後續轉移蓋過或 R 欄新增前的舊紀錄會算待列印（「已列印 N」可能少算）。
- 驗證：`node scripts/test_transfer_timeline.mjs`（59 項）、`node scripts/test_transfer_timeline_browser.mjs`（30 項）。檔案：`alpine_modals_print.html`、`scripts/test_transfer_timeline*.mjs`。

### 2026-11-27 列印轉移申請單彈窗新增「財產轉移歷程」分頁
- 需求：待列印清單只看最新一筆、查看歷史紀錄只看文件層級，管理員無法一目瞭然單一財產從第一筆到最新一筆的保管人／使用人／地點變化與申請人。
- 規則：
  1. 列出「轉移申請紀錄」中**任何**有紀錄的財產（不分狀態），沿用上方財產／非消耗品切換；總表查無的財產編號不列，只寫後端執行記錄。
  2. 範圍：管理員看全部；一般使用者或 `forceUserScope`（使用者視角）只看**總表目前**保管人／使用人為本人，或同組代理轉移開啟時符合雙軌範圍（`isAssetInUserGroupScope_`）的財產。一般使用者目前沒有開啟此彈窗的入口（2026-10-19 起待列印卡片僅管理員視角），後端範圍為縱深防護。
  3. 清單：財產編號／名稱／目前保管人／使用人／地點／轉移筆數／狀態／最近申請時間；狀態判定已改版，見上一條「狀態改以最新一筆判定」；預設最近申請時間新到舊（無時間置後），表頭三態排序；每頁 50 筆；搜尋涵蓋財產欄位與歷程中所有保管人、使用人、地點、申請人、審核者。
  4. 點列展開時間軸（可同時展開多筆，由舊到新）：第幾筆、申請時間、審核時間、狀態、代理標籤、轉移類型（去前綴與括號）、申請人與審核者（HR 姓名，查無用 Email 前綴）、保管人／使用人／地點「舊 → 新」（有變動加粗標色；物品無使用人時隱藏）、文件連結。待接收新值虛線框＋「尚未接收」；已取消／已退回灰色刪除線，已退回加註「已還原為原值」。與上一筆**已完成**紀錄的新值不同（兩邊皆有值）時標黃色「與上一筆不連續（欄位）」；已取消／已退回不判斷也不作為比對基準。
- 實作：後端新檔 `transfer_timeline.js`（`buildTransferTimelines_` 純函式分組＋`getTransferTimelines(assetCategory, forceUserScope)`，時間轉字串）；前端 `alpine_modals_print.html` 新增 `TransferTimelineLogic`（`<transfer-timeline-logic>` 區段，狀態／不連續／搜尋排序／分頁／typeCore 純函式）、`transferPrintModal` 的 `tl*` 狀態與方法（切到分頁才載入，依類別快取，載入失敗不自動重試，「重新整理」強制重載）、分頁 markup 與具名 CSS（`.tl-*`，避開凍結 Tailwind）。`transferringModal.transferTypeCore` 改委派 `TransferTimelineLogic.typeCore`。
- 不在範圍：匯出 Excel、一般使用者入口、舊版頁面。
- 驗證：`node scripts/test_transfer_timeline.mjs`（49 項：後端分組／排序／時間字串／姓名／代理標籤／範圍四情境、前端狀態／不連續／搜尋／排序／分頁／標籤、markup 繫結）；`node scripts/test_transfer_timeline_browser.mjs`（凍結 Tailwind class 檢查＋無頭 Chrome 真實 Alpine 24 項：延遲載入、分頁、多筆展開、不連續、刪除線、虛線框、篩選、搜尋、排序、類別快取、重新整理、無 Alpine 警告；測試頁關閉 transition，因無頭模式不產生畫格）。檔案：`transfer_timeline.js`、`alpine_modals_print.html`、`scripts/test_transfer_timeline*.mjs`、`scripts/test_transfer_applicant_label.mjs`。

### 2026-11-26 轉移申請紀錄「轉移類型」（O 欄）代理紀錄加註申請人
- 需求：同組代理轉移的 O 欄只寫原保管人，申請操作人員只在 Q 欄留 Email，看不出是誰代為申請。
- 規則（`transfer_applicant_label.js`，申請寫入與回填共用）：`【同組代理】`／`【管理員代理】` 紀錄在同一組括號內補申請人，例如 `【同組代理】保管人+地點（原保管人：王小明，申請人：李大華）`；姓名取 HR `emailToName`，查不到用 Email 前綴；一般轉移不加。`normalizeTransferType_` 原本就移除整組括號，權限與實驗組判斷不受影響。
- 實作：`code.js` 的 `processBatchTransferApplication` 組出代理標記後呼叫 `appendApplicantToTransferType_`。舊紀錄回填：GAS 編輯器執行 `previewTransferApplicantBackfill()` 預覽、`applyTransferApplicantBackfill()` 寫入（皆需管理員；條件為代理紀錄、Q 欄有 Email、尚未含「申請人：」，不分狀態，可重複執行；Q 欄空白者列為無法回填；只寫 O 欄、寫入前比對當下值、ScriptLock）。
- 連帶修正：「轉移中資產 - 追蹤與取消」彈窗（`transferringModal`，位於 `alpine_modals_print.html`）的類型標籤先去掉 `【…】` 前綴與全形括號再判斷（2026-11-27 起共用 `TransferTimelineLogic.typeCore`），修正「原保管人」使純地點代理轉移被標成「保管人」。舊版 `userstate_alpine.html` 同病未修。
- 驗證：`node scripts/test_transfer_applicant_label.mjs`（32 項：姓名來源、格式、`normalizeTransferType_`、轉移中彈窗標籤、回填規劃、寫入點）。檔案：`transfer_applicant_label.js`、`code.js`、`alpine_modals_print.html`、`scripts/test_transfer_applicant_label.mjs`。

### 2026-11-13 批次匯入（財產）欄位名稱別名：存置地點／保管人(名稱)／使用人(名稱) 免精確比對
- 需求：來源檔的表頭常是「存置地點(名稱)」「保管人(名稱)」「使用人(名稱)」，原本 `buildHeaderMap` 只做 `trim()` 精確比對 → 必填欄對不上整份檔案 `throw` 中止；更糟的是選填的「使用人(名稱)」被當成不認識的欄位**靜默忽略**，每列自動回退成保管人，資料默默寫錯、沒有任何警告。
- 規則（只改前端，後端 `previewAssetsBatch`/`addNewAssetsBatch` 收到的仍是固定 key 的資料列）：
  1. 別名表在 `alpine_modals_asset.html` 的 `buildHeaderMap` 內（`PROPERTY_ALIASES`），只含三個欄位：保管地點 ← 存置地點、保管地點(名稱)、存置地點(名稱)；保管人 ← 保管人(名稱)、保管人(姓名)；使用人 ← 使用人(名稱)、使用人(姓名)。擴充只加一行。
  2. 別名查找前先正規化（NFKC 全形轉半形 + 去空白）再**精確**比對，不做模糊比對，所以 `保管人Email`、`保管人(代號)`、`存置地點(代碼)` 等姊妹欄位不會被誤對應。標準名仍只做 `trim()`，其他欄位不放寬。
  3. 標準名優先、不看位置；只有標準名不存在時別名才補位，同欄位多個別名取最左。
  4. **物品（`ITEM_ALIASES`）暫時留空，不套用別名**（使用者決定）；日後要開放只需在該表加項目。
  5. 必填欄仍缺時照舊 `throw`，訊息改為 `財產總表缺少必填欄位: 保管地點(也可使用:存置地點、…);檔案內的欄位:…`（`describeMissingHeaders`，欄位最多列 15 個）。
  6. 套用別名時 `parse*Rows`／`parseBatchFile` 回傳 `aliasNotes`，畫面在匯入預覽上方顯示一行不阻擋提示（`headerAliasNotes` + `headerAliasText`；刻意**不**放進 `previewData`，因為它會原封送到 `commitAssetsBatch`）。不列「未使用的欄位」（來源檔本來就有一堆姊妹欄位，會變雜訊）。
- 連帶：`parseBatchFile` 同時供「批次報廢比對」（`handleScrapPreview`）使用，該流程的財產檔也能用別名。說明視窗的欄位表新增「也接受」欄；`batchimport.md` 補別名並修正過時描述（「欄位順序需與匯出格式一致」，實際已順序不限；表頭寫「保管人（姓名）」但程式只認「保管人」）；說明視窗同步修掉「工作表名稱必須為財產總表/物品總表」（實際也接受「財產/物品」）。
- 用詞：新增根目錄 `GLOSSARY.md`，定義「保管地點」為標準名稱（`_Avoid_`：存置地點）；工作表表頭不改。程式其他處（轉移、存置地點設定）沿用的「存置地點」字樣未動。
- 驗證：`node scripts/test_import_header_alias.mjs`（66 項，擷取 `alpine_modals_asset.html` 實際解析程式碼：標準名行為不變、三組別名、全形括號與空白、標準名優先、姊妹欄位不誤對應、物品與其他欄位維持精確、缺欄訊息、`parseBatchFile` Excel／CSV 彙整、markup 繫結）。檔案：`alpine_modals_asset.html`、`batchimport.md`、`GLOSSARY.md`、`scripts/test_import_header_alias.mjs`。

### 2026-11-06 「報廢中資訊」彈窗新增「取消報廢申請」（使用者選錯財產時就地撤回）
- 需求：使用者申請報廢時選錯財產，打開「報廢中資訊」彈窗（`statusDetailModal`）核對編號後，希望直接在彈窗取消，讓資產恢復「在庫」。原本只有列表每列的「取消」鈕，彈窗頁尾只有「關閉」。
- 做法（後端零改動，沿用 `cancelTransferOrScrap`：狀態還原、清備註／最後修改日、報廢紀錄標「已取消」，權限仍由後端再驗一次）：
  1. `alpine_store.html`：取消權限抽成共用的 `getCancelContext()` + `canCancelAsset(asset, ctx)`（管理員／保管人或使用人／同組代理，報廢與轉移出借各看各的開關；「僅限盤點」資產不可）。列表 `rows` 改走共用判斷（每頁只建一次 ctx），與改版前逐項等價。
  2. 彈窗 state 只存精簡資產欄位（無保管人 Email），故 `handleOpenStatusDetail` 開啟時以完整資產先算 `canCancel` 放進 state，背景更新重建 state 時保留。
  3. `alpine_views.html`：`statusDetailModal` 新增 `canCancelScrap`（僅 type=scrap、狀態仍為報廢中、有權限）、`startCancel/abortCancel/submitCancel`。頁尾左「取消報廢申請」、右「關閉」；按下後頁尾換成彈窗內嵌確認列（再列財產編號與名稱、「恢復為在庫、報廢原因一併清除」，游標預設落在「返回」），確定後按鈕禁用並顯示「取消中...」、列表該列鎖定；成功 → 關彈窗、列表該筆立即變回「在庫」、成功提示；失敗 → 錯誤顯示在確認列、彈窗不關、可重試。回應時若彈窗已換成別筆，不誤關。樣式用具名 CSS（`.status-detail-cancel-*`，凍結 Tailwind 未收錄 `bg-rose-600`/`text-rose-800`/`disabled:`）。
  4. 聚焦：`x-show` 以 `requestAnimationFrame` 延後顯示，`$nextTick` 時確認列仍隱藏，需再排 rAF 才能 `focus()`（同 searchSelect 的教訓）。
- 範圍外：轉移中／出借中彈窗不加（本次只做報廢）；列表既有「取消」鈕維持原生確認框。
- 已接受的邊界：列印報廢申請單後若管理員在確認框選「取消」（僅列印、不更新狀態）或狀態更新失敗，資產仍為「報廢中」且已有文件連結／列印時間，此時使用者仍可取消（與列表取消鈕一致，不另外攔阻），已印出的紙本由承辦窗口自行作廢。正常流程列印確認後資產即為「已報廢」，不會出現取消鈕。
- 驗證：`node scripts/test_cancel_scrap_detail.mjs`（10 組：共用判斷與改版前列表邏輯全排列組合等價、開啟帶入 canCancel、取消流程成功／失敗／重試／重複點擊／彈窗已換成別筆）；`node scripts/test_cancel_scrap_detail_browser.mjs`（無頭 Chrome + 真實 Alpine，15 項：markup 繫結、版面左右、確認列、聚焦、禁用／鎖定、失敗訊息、成功關閉、無權限與轉移彈窗不顯示；無 Chrome 時略過）。檔案：`alpine_store.html`、`alpine_views.html`、`operation_manual_srcdoc.html`。

### 2026-10-19 一般使用者隱藏「待列印報廢／轉移申請單」待辦卡片與計數
- 需求：實務上申請後由資料更新承辦窗口或管理員列印，一般使用者不需自行列印；兩張待列印卡與其計入的紅色待辦數字造成誤解。
- 規則：兩張卡（`scrapPending`、`transferPending`）只在 `isAdminView` 顯示；承辦窗口因 `checkAdminPermissions()` 已含 `DATA_UPDATE_EMAILS` 而自動包含；組別窗口比照一般使用者；管理員切到使用者視角時同樣隱藏。
- 實作：`alpine_store.html` 新增 `isTodoCardVisible(cardId)`，`sidebarPendingTotal` 改為迭代 `cardCounts` 的 key（即卡片 id）只加總可見卡片；`alpine_views.html` 的 `dashboardCards` 保留 7 張定義，側邊欄改迴圈 `visibleCards`。`cardCounts`、就緒判斷與列印彈窗皆未變動（待列印資料仍照常載入）。
- 連帶：成功提示的「前往列印申請單」按鈕由 `showSuccessPrompt` 集中把關（`requiresPrint` 僅 `isAdminView` 時為真）；`code.js` 結果訊息（純地點轉移、報廢申請）非管理員改為「轉移／報廢申請單將由資料更新承辦窗口統一列印。」，管理員維持「請列印…申請單」（前端以此字樣判斷 `requiresPrint`，新字樣刻意不含「請列印」「需列印」）；`operation_manual_srcdoc.html` 標註兩張卡僅管理員／承辦窗口可見並修正錯字「待列印報轉移申請單」。後端僅改訊息文字，權限與資料未變。
- 已接受的副作用：一般使用者失去列印彈窗內的「退回轉移」（接收後唯一入口，改由承辦窗口／管理員代為退回）與「批次取消報廢」（資產列仍可逐筆取消）。後端權限未收緊。
- 驗證：`node scripts/test_todo_card_visibility.mjs`（9 項）。規格：`docs/superpowers/specs/2026-10-19-hide-print-todo-cards-design.md`。
- 2026-11-27 起可由設定「待列印卡片可見」開關恢復上述三處（見該日條目）。

### 2026-10-02 轉移彈窗下拉選單改為可搜尋單選下拉（比照主頁篩選區）
- 需求：單筆／批次轉移彈窗的下拉選單只能捲動挑選；希望與主頁篩選區下拉一樣，點開後搜尋框就在下拉面板內，輸入關鍵字即時看到篩選結果。
- 實作：新增共用 Alpine 元件 `searchSelect`（`alpine_store.html` E2 節，`x-modelable="value"` + 外部 `x-model`，選項為字串或 `[值, 顯示名稱]`），取代 20 個原生 `<select>`（新地點 ×4 模式、新保管人、新使用人、資訊組轉出接收人員、實驗組接收人員、駐管、駐站地點）。按鈕顯示已選名稱；點開浮出面板，頂部搜尋框自動聚焦，即時篩選（`AppShared.filterSelectOptions`：不分大小寫、包含即符合、人員比對姓名與 Email），查無顯示「查無符合「xxx」的選項」；最上列「請選擇…」可清除；選定／Esc／點外部收起並清空搜尋；面板以 `position: fixed` 依按鈕位置浮動（見下方修復）。只能點選清單項目（搜尋文字不會成為送出值）；注音組字期間不篩選、組字中 Enter 不選取（gas-house-patterns #4），Enter 選第一筆符合項。駐管／駐站連動改由 `@search-select-change` 事件觸發原 handler。凍結 Tailwind 未收錄 `border-blue-500`/`ring-blue-500`/`focus:ring-1`/`max-h-60`/`hover:border-slate-400`（主頁篩選下拉亦使用前者，屬既有缺漏），本元件改用已收錄的 `border-blue-400 ring-1 ring-blue-200`、`focus:ring-2`、`hover:bg-slate-50`。出借、報廢彈窗不在範圍內。
- 上線前修復（實測回報：選項點了沒反應、整個彈窗卡死連取消都按不了；展開撐大彈窗出現捲軸、財產資訊被往上擠出看不到）：
  1. 卡死根因：元件方法取名 `valueOf`，與 `Object.prototype.valueOf` 撞名；Alpine 以 scope proxy 求值，`valueOf(item)` 實際呼叫到 proxy 自身的 `valueOf` 回傳物件 → `:key` 警告「x-for key cannot be an object」、`pick(valueOf(item))` 把 proxy 寫進 `x-model` → `RangeError: Maximum call stack size exceeded`，之後整個 Alpine 子樹不再回應。修法：改名 `optValue`。通則：Alpine 元件方法／屬性勿用 `Object.prototype` 既有名稱（`valueOf`/`toString`/`hasOwnProperty`/`constructor` 等）。
  2. 撐大根因：主頁篩選下拉同為 `absolute` 面板但不在捲動容器內；轉移彈窗的面板位於內容區 `overflow-y-auto` 內 → 面板高度計入捲動高度（出現捲軸），加上 `scrollIntoView` 把內容區捲到底、財產資訊被擠出可視範圍。修法：面板改 `position: fixed`（`:style="panelStyle"`，`positionPanel()` 依按鈕 `getBoundingClientRect()` 計算 top/left/width，z-index 3000），移除 `scrollIntoView`；下方放不下（依選項數估算高度）且上方較寬時以 `bottom` 貼齊按鈕向上展開，清單高度上限 `listMax` 依可用空間縮小（120–288px）；彈窗捲動（capture）／視窗縮放時重新定位（不收起，避免手機鍵盤彈出就關閉）。彈窗遮罩 `backdrop-blur-sm` 會成為 fixed 子孫的 containing block，但遮罩為 `fixed inset-0`，座標與 viewport 相同。
  3. 附帶修正：`x-show` 以 `requestAnimationFrame` 延後顯示，原本在 `$nextTick`（setTimeout）聚焦時面板仍隱藏 → 搜尋框從未自動聚焦；改於 `$nextTick` 後再排 rAF 聚焦並 `preventScroll`。
- 驗證：`node scripts/test_select_filter.mjs`（篩選 11 項 + 元件 38 項，皆擷取 `alpine_store.html` 實際程式碼）；`node scripts/test_search_select_browser.mjs`（無頭 Chrome + 真實 Alpine 3.15.12，以 repo 實際元件與 markup 組成仿轉移彈窗頁，20 項：無 Alpine 警告、點選寫回 x-model、取消仍可按、展開不捲動不撐高、面板未被裁切、向下／向上展開貼齊按鈕、自動聚焦；無 Chrome 或無法下載 Alpine 時略過；無頭模式不產生畫格，測試頁以 16ms 計時器模擬 rAF）。對原版程式碼執行可分別重現兩個 bug。檔案：`alpine_store.html`、`alpine_modals_single.html`、`alpine_modals_batch.html`。

### 2026-10-02 轉出實驗組時移除 AE（預設組別）與退回還原
- 需求：AE＝實驗組 的資產轉給組外後 AE 殘留，造成實驗組仍具資產歸屬軌權限（可代為轉移／出借／報廢）、首頁組別顯示錯誤、盤點誤分派與通知誤寄；退回轉移也不還原 AE。
- 規則（`lab_default_group.js`，申請預測／審核寫入／退回還原／清理共用）：類型含「轉移實驗組」→ 實驗組；目前 AE 為實驗組且新保管人與（財產總表）實際新使用人皆非實驗組成員 → 清空；其餘不變。實驗組成員 = HR 實驗組 ∪ 公用帳號（`LAB_COMMON_CUSTODIAN_EMAIL` ∪ 轉移紀錄中「轉移實驗組(共同)」歷任新保管人）。公用帳號為 CEO 主職的同仁帳號，HR 判定為執行長，故必須明確納入。
- 防護：HR 名錄人數低於 5 或無人屬實驗組（組別對照失效）時，成員判定一律視為成員，審核／退回不移除 AE、清理工具直接中止；成員判定建立失敗時同樣視為成員並記錄（`makeLazyLabMemberChecker_`）。
- 實作：
  1. `code.js`：新增 `AL_OLD_AE_COLUMN_INDEX = 19`（S 欄「原預設組別(AE)」，空白寫「（空白）」；`ensureAppLogOldAeColumn_` 自動補欄位與表頭；`deploy.js` 的 `APPLICATION_LOG_HEADERS` 同步補第 19 欄）；`processBatchTransferApplication` 記錄原 AE 並以新規則預測新方 AE；`processBatchApproval` 以 `computePostTransferAe_` 寫入（僅值改變時），部署前送出、S 欄為空的申請於審核時先回填審核前 AE；`processBatchTransferRollback` 以 `computeRollbackAe_` 還原（S 欄仍為空的舊紀錄：實驗組類型依還原者判斷、還原保管人未知則不動，其他類型不動）。
  2. `group_notify.js`：`resolvePostTransferAe_` 改委派 `computePostTransferAe_`。
  3. 清理工具：GAS 編輯器執行 `previewLabAeCleanup()` 預覽、`applyLabAeCleanup()` 只清「保管人與（財產總表）使用人皆 HR 在職且非實驗組」者，「轉移中」「已報廢」略過，寫入前以最新整列重新判定並核對所在總表；「需人工確認」不自動修改；兩者皆需管理員。
- 驗證：`node scripts/test_lab_default_group.mjs`（47 項 + 整合）、`node scripts/test_group_notify.mjs`；GAS 編輯器執行 `runLabDefaultGroupTests()`。
- 未處理（後續）：「執行長」組其他成員對共同財產的同組權限（人員保管軌）；更換公用帳號時舊帳號資產移轉；一般轉移是否自動加 AE。

### 2026-10-02 組別窗口通知：駐站（GRP-CO-*）歸併至收案組（GRP-CO）
- 需求：組別窗口候選清單與通知分流把每個駐站（`GRP-CO-*`、`GRP-CO-EX-*`、`GRP-CO-protable-*`）當成獨立組別，需逐站設窗口；希望 `GRP-*-*` 一律視為其上層 `GRP-*`（實務上只有駐站，上層 `GRP-CO` = 收案組）。
- 範圍：**只影響通知分流**；同組協作權限（`getGroupMemberEmails`）、組別顯示、「保管人/信箱」同步表與子專案仍用 HR 主職原組別（`emailToGroup`）。
- 實作：
  1. `group_notify.js`：`rollupNotifyGroupCode_`（`GRP-` 開頭取前兩段）、`buildNotifyGroupOverrides_`（稀疏表，只存與 `emailToGroup` 不同者；歸併後代碼不在組織架構樹時不歸併）、`notifyGroupOf_`（優先 `emailToNotifyGroup`，缺欄位回退 `emailToGroup`）、`listNotifyGroups_`；`resolveNotifyGroup_` 在 AE 空白時改用 `notifyGroupOf_`，設定頁候選組別改用 `listNotifyGroups_`。
  2. `hr_directory.js`：`buildKeeperDirectoryFromHr_` 新增 `emailToNotifyGroup`（建立失敗只 log，不影響名錄）；`KEEPER_DIRECTORY_CACHE_KEY` 升為 `keeper_directory_v3`。HR 讀取失敗走工作表備援時無代碼可歸併，行為同前。
- 驗證：`node scripts/test_group_notify.mjs` 新增 `testNotifyGroupRollup_`（24 項）與候選清單整合案例，`runGroupNotifyTests()` 共 115 項。
- 注意：若先前已替個別駐站設定窗口，該設定不再生效但仍留在候選清單，請於設定頁清空。

### 2026-10-01 新增「只通知組別窗口」通知分流（轉移申請／審核完成／同組代辦報廢）
- 需求：組別人數多時，組內同仁各自收到轉移、審核、代辦報廢通知，組別負責人無法統一掌握；希望開關開啟後改寄該組窗口。
- 規則：AE 欄優先（新方用 `resolvePostTransferAe_`、審核完成用審核後重讀的 AE），空白則依收件人 HR 組別；該組無窗口照舊寄本人；同一窗口彙整一封；窗口為操作者本人不寄；`USER_EMAIL_NOTIFY_ENABLED` 關閉時窗口也不寄。審核權限、承辦信、純地點轉移、位置有誤通知、出借皆未變動。
- 實作：
  1. `group_notify.js`：組別判定、`createMailCollector_` 收集器（`add()`/`flush()`，逐封 try/catch）、窗口彙整信、設定頁候選組別；設定存 Script Properties `GROUP_CONTACT_NOTIFY_ONLY`、`GROUP_NOTIFY_CONTACTS`（單行 JSON）。
  2. `notify_templates.js`：11 個個人信件範本抽成純函式，開關關閉時與改版前逐字相同（黃金字串測試把關）。
  3. `code.js`：`processBatchTransferApplication`、`processBatchApproval`、`processBatchScrapping` 改 `collector.add()` + `flush()`，結果訊息附「（通知已依設定改寄：X組窗口）」；`processBatchApproval` 迴圈中途拋錯時於 catch 仍送出已排入的通知（維持舊版逐筆即時寄出的語意）；`getSystemSettings`/`saveSystemSettings` 新增欄位（窗口 Email 先驗證後寫入）。
  4. `alpine_model_setting.html`：「通知與信箱」分頁新增「組別窗口通知」卡片（開關「只通知組別窗口」＋逐組窗口清單）；清單用具名 scoped CSS（凍結 Tailwind 未收錄 `max-h-[300px]`/`w-1/2` 等）。
- 驗證：`node scripts/test_group_notify.mjs`（路由 59／範本 27／設定 5 + 整合/效能）、`node scripts/verify_group_notify_ui_classes.mjs`；GAS 編輯器執行公開入口 `runGroupNotifyTests()`（`_` 結尾的套件為私有函式，不會出現在執行選單）。
- 已知限制：轉出實驗組尚未移除 AE，實驗組資產轉給組外同仁後通知仍寄實驗組窗口；待另開 spec 修改 `resolvePostTransferAe_` 與 `code.js` 審核 AE 寫入。（已於 2026-10-02 處理，見「轉出實驗組時移除 AE」條目）
- 附帶發現（未修）：HR 分頁「組別名稱轉換表」清單使用的 `max-h-[300px]`、`w-1/2`、`divide-slate-200`、`hover:bg-white`、`mx-3` 未收錄於凍結 Tailwind。

### 2026-09-15 效能嚴重退化修復：消除資產迴圈內 PropertiesService RPC 呼叫（userStateMs 129.6s → 82.9s → <10ms）
- 症狀：部署 AE 欄雙軌聯集同組協作後，首載進度條嚴重停滯（約 135 秒，`userStateMs: 129629`）；前次優化後仍達 85 秒（`userStateMs: 82970`）。
- 根因剖析：
  1. 第一次由 129.6s 降至 82.9s（省下 46.6s），是因為迴圈外預先正規化了操作者組別，減少了 1 次呼叫。
  2. 但仍有 82.9s 的原因在於：`hr_directory.js` 記憶化可能未同步至線上，或 `isms-connect-asset/code.js` 內的未記憶化同名函式 `getHrGroupNameMap_` 覆蓋了主專案函式，導致 `code.js` 逐筆比對 AE 欄 `defaultGroup` 時，每次呼叫 `canonicalizeGroupName_` 依然發動 4,630 次跨網路 `PropertiesService` RPC（每次約 18ms，剛好等於 82.9 秒！）。
  3. 此外，在 `getUserStateData` 的 `.map()` 中，對於管理員（Admin）或本人名下（Owner）資產，動作權限（canTransfer 等）本就為 true，卻仍無差別逐筆呼叫 `isAssetInUserGroupScope_`。
- 修法（縱深防禦 Defense-in-Depth）：
  1. **本體自我記憶化**：在 `code.js` 增加 `CANONICAL_GROUP_NAME_MAP_MEMO_` 與 `CANONICAL_GROUP_CACHE_`，`code.js` 不再依賴外部檔案是否記憶化，內部請求只執行最多 1 次對照表載入，且組別別名只轉換 1 次即快取。
  2. **跨專案函式記憶化**：在 `isms-connect-asset/code.js` 的 `getHrGroupNameMap_` 同步加入 `HR_GROUP_NAME_MAP_MEMO_`，杜絕全域覆寫。
  3. **權限判定短路優化（Short-Circuit）**：在 `getUserStateData` 的 `.map()` 中，Admin 或 Owner 權限恆真時，完全跳過 `isAssetInUserGroupScope_` 的執行。
  4. 驗證：4,630 筆資產在本地模擬測試中，PropertiesService RPC 呼叫由 4,630 次降為 0~1 次，全表計算時間降至 6~7ms。檔案：`code.js`、`hr_directory.js`、`isms-connect-asset/code.js`。

### 2026-09-18 報廢原因（K 欄）與申請方式（Q 欄）職責分離及待報廢列印新增「申請方式」欄位
- 需求：目前報廢申請非本人申請（同組代辦）時，報廢原因欄會夾帶非原因的代辦雜訊。希望「報廢紀錄」K 欄純粹保留選擇的 ABC 代碼（選 C 則為 C 或 C: 補充說明），代辦與本人資訊移至 Q 欄「申請方式」；主檔總表備註同步純化；待報廢列印彈窗（`ScrapPrintModal`）新增「申請方式」欄位並支援排序與即時搜尋。
- 實作：
  1. 欄位與定義：在 `code.js` 新增常數 `SL_APPLY_METHOD_COLUMN_INDEX = 17`；在 `deploy.js` 之 `SCRAP_LOG_HEADERS` 新增第 17 欄 `'申請方式'`。
  2. 後端核心：重構 `processBatchScrapping`，計算純原因 `pureReason`（A/B/C:xxx）與申請方式 `applyMethod`（'本人申請' 或 '同組代辦 (代辦人: XXX)'）；主檔總表備註欄寫入 `pureReason`；報廢紀錄 K 欄寫入 `pureReason`，Q 欄寫入 `applyMethod`；自動檢測並修補 Q1 表頭。
  3. API 與 DTO：在 `getAllScrappableItems`、`getScrappedAssetsByDateRange`、`getHistoricalScrappedAssets` 中索引報廢紀錄 Q 欄並映射至 DTO 的 `applyMethod`（舊資料 fallback 為 '本人申請'）。
  4. 前端呈現：在 `alpine_modals_print.html` 的待報廢資產表格與依日期預覽表格新增「申請方式」欄位，表頭支援點擊三態排序，即時搜尋納入 `applyMethod`。
  5. 驗證：新增單元測試 `testScrapReasonAndApplyMethodSeparation_()`，15 項案例全數通過。檔案：`code.js`、`deploy.js`、`alpine_modals_print.html`。

### 2026-09-18 待列印報廢申請單（ScrapPrintModal）新增批次取消報廢、8 欄位排序與關鍵字即時搜尋
- 需求：使用者希望在「列印報廢申請單」待報廢分頁中，可透過勾選取消報廢申請還原在庫，並具備與移轉待列印相同的欄位排序（升降冪）與關鍵字即時搜尋。
- 排版與實作：在 `code.js` 實作 `processBatchCancelScrap(assetIds)` 批次 API，嚴格驗證權限後還原主表為「在庫」、清空備註/最後修改日、更新 `ScrapLog` 為「已取消」；於 `alpine_modals_print.html` 工具列採緊湊並列排版、8 欄表頭三態排序（升 🔼 ➔ 降 🔽 ➔ 取消）、全選連動 `filteredAssets`、底部新增「取消選取的報廢」按鈕與二次確認；Scoped CSS 保障預建凍結樣式相容；新增單元測試 `testBatchCancelScrapLogic_()`。檔案：`code.js`、`alpine_modals_print.html`。

### 2026-09-18 待列印移轉申請單（TransferPrintModal）新增 12 欄位排序與關鍵字即時搜尋
- 需求：使用者希望在「列印轉移申請單」待列印分頁中，具備與「出借歸還作業」相同的欄位排序（升降冪）與關鍵字即時搜尋。
- 排版與實作：採「選項 A（緊湊並列）」排版，左側為財產類別單選，右側並列搜尋框與筆數統計；12 個欄位表頭點擊支援三態排序（升 🔼 ➔ 降 🔽 ➔ 取消）；全選連動當前過濾清單 `filteredAssets`；定義具名 scoped CSS（`.transfer-sortable-th`、`.transfer-search-*`）杜絕預建凍結 Tailwind 缺漏問題。檔案：`alpine_modals_print.html`。

### 2026-09-17 待列印移轉申請單（TransferPrintModal）支援「退回轉移」機制
- 需求：使用者在移轉完成（已接收或純地點轉移完成）進入待列印清單後，若在列印前發現移轉錯誤需要退回，無法在系統內直接撤銷復原。
- 根因：資產已接收時主表已覆寫為新保管人與新地點；原僅在未接收階段（轉移中）可取消，進入待列印清單後無 rollback 機制。
- 修法：在 `code.js` 新增 `processBatchTransferRollback(assetIds)` 後端 API，從 `轉移申請紀錄` 讀取原保管人、原使用人、原地點與 Email 並還原主表，重新計算 `IS_COMPUTER`，將 `IS_UPLOADED` 設為 `'V'`，並將申請日誌改為「已退回」；在 `alpine_modals_print.html` 新增 `.btn-rollback-transfer` scoped CSS、`isRollingBack` 狀態、`handleRollbackTransfer` 及底部操作按鈕；新增單元測試 `testTransferRollbackLogic_()`。檔案：`code.js`、`alpine_modals_print.html`。

### 2026-09-24 STATIC_LOCATIONS 原生介面儲存抹除換行修復與儲存格式升級
- 症狀：在 GAS 原生「專案設定 > 指令碼屬性」介面新增/修改其他變數並儲存後，原本在 Web App 換行的靜態存置地點變成無分隔單行，導致前端轉移/出借下拉選單黏成單一項目。
- 根因：GAS 官方編輯器的屬性設定為全量提交機制，且各屬性欄位使用單行 `<input type="text">`；HTML 規範下瀏覽器會強制將換行符號（`\n`）抹除或剔除，導致送回 Google 伺服器的 `STATIC_LOCATIONS` 失去 `\n`，後端 `.split(/\n+/)` 拆分失效。
- 修法：在 `hr_directory.js` 提煉防禦型解析函式 `parseStaticLocations_`，向下相容 JSON 陣列、舊版換行、逗號與分號；在 `code.js` 的 `saveSystemSettings` 將資料改存為合法單行 JSON 陣列字串（`JSON.stringify(staticList)`），免疫 GAS 原生單行 input 抹除問題；在 `getSystemSettings` 自動轉回換行字串維持前端 `<textarea>` 編輯體驗；`alpine_model_setting.html` 預覽亦支援多重分隔符；加入單元測試 `testStaticLocationsRobustness_()`。檔案：`hr_directory.js`、`code.js`、`alpine_model_setting.html`。

### 2026-09-15 AE 欄（DEFAULT_GROUP）預設組別資產雙軌聯集同組協作權限
- 症狀：資產 AE 欄標記「X 組」，但保管人登記為「Y 組同仁」時，X 組成員進到系統被完全過濾隱形，且無權轉移、出借或報廢。
- 根因：同組協作判斷僅比對登入者同組成員 Email 清單與保管人/使用人 Email（Peer-to-Peer），未將 AE 欄（`DEFAULT_GROUP`）納入同組範圍；且後端 API（轉移、出借、歸還、報廢）校驗時亦未支援。
- 修法：在 `code.js` 提煉 `canonicalizeGroupName_` 與 `isAssetInUserGroupScope_` 雙軌聯集 Helper（資產歸屬軌 $\lor$ 人員保管軌）；重構 `getUserStateData`、`getAssetsForCurrentUser`、`processBatchTransferApplication`、`processBatchLending`、`processBatchReturn`、`processBatchScrapping`、`cancelTransferOrScrap`；轉移時維持 AE 欄不變；新增自動化單元測試 `testDefaultGroupAssetCollaborationMatrix_()`。檔案：`code.js`。

### 2026-09-08 同組報廢待列印清單與抽屜計數支援同組成員申請
- 症狀：同組報廢功能開啟後，同組成員在待列印報廢單彈窗 (`ScrapPrintModal`) 只能看到自己的報廢申請，無法看到同組同仁的報廢申請；且抽屜卡片報廢計數未納入同組申請。
- 根因：`getAllScrappableItems` (`code.js:5106`) 誤宣告為 `groupViewEnabled`，而篩選邏輯引用未宣告變數 `groupProxyEnabled`（值為 undefined），導致同組成員判定 `isGroupMember` 永遠為 falsy；且 `getTransferData` 未在僅開啟報廢代理時載入組員清單；前端 `alpine_store.html` 之 `cardCounts.scrapPending` 僅檢查舊開關 `groupProxyEnabled`。
- 修法：在 `code.js` 宣告 `groupProxyScrapEnabled = !useAdminScope && isGroupProxyScrapEnabled()` 並修正 `getAllScrappableItems` 篩選判定；於 `getTransferData` 加入 `groupProxyScrapEnabled`；於 `alpine_store.html` 之 `cardCounts.scrapPending` 支援 `groupProxyScrapEnabled`；於 `testGroupCollaborationMatrix_` 加入測試案例 7。檔案：`code.js`、`alpine_store.html`。

### 2026-09-08 文件生成「無法插入空白文字元素」修復 (createTransferDoc/createScrapDoc/createLendingDoc)
- 症狀：管理員列印非消耗品時拋出 `Error：產生轉移記錄文件時發生錯誤：填充數據時發生錯誤（第1筆）：無法插入空白文字元素。`
- 根因：非消耗品（物品總表）或部分欄位（型號廠牌、備註、保管人地點）值為空字串 `""` 或 null；GAS DocumentApp 的 `asParagraph().setText("")` 或 `cell.setText("")` 試圖插入長度為 0 的 Text 節點，違反 Google Docs DOM 規範被系統拒絕。另 `createTransferDoc` 使用 `appendTableRow()` 會將資料行加到簽名欄下方。
- 修法：在 `code.js` 增加 `safeDocText_`（空值自動 fallback 為單一空白 `' '`，視覺透明且長度 ≥ 1）；於 `createTransferDoc`、`createScrapDoc`、`createLendingDoc` 的儲存格文字設定處套用；將 `createTransferDoc` 改為 `insertTableRow(insertPosition)`。
- 通則已沉澱：`~/.agents/skills-bullpen/gas-google-docs-table-generation/` 問題 11。檔案：`code.js`。

### 2026-07-22 客製化顯示欄位(桌面表格)三個 bug 修復
- 症狀：①顯示欄位下拉被其他元件遮蓋 ②設定鈕未與搜尋框同排 ③欄位全勾選但表格欄位不顯示。
- 根因 A(版面 ①②)：新 UI 用了預建 `css_tailwind.html` **未收錄**的 utility(`z-[60]`/`top-full`/`w-48`/`col-span-2`/`lg:w-auto`)，凍結 Tailwind 下無聲失效。修法：下拉改具名 class `.column-dropdown-menu`(定位+z-index)，按鈕沿用既有 `.filter-toolbar-action`。
- 根因 B(不顯示 ③)：`visibleColumns` 定義在 `filterSection` 元件，但表格 `<th>/<td>` 的 `x-show` 落在 sibling 元件 `assetTable`，Alpine scope 隔離 → 讀到 undefined → `undefined.includes()` 拋錯被當 falsy → 整欄隱藏。修法：狀態提升到 `Alpine.store('app').visibleColumns`，checkbox 與表格都改讀 `$store.app.visibleColumns`。
- 通則已沉澱：PLAYBOOK §4-11/12、`gas-fullstack` skill。檔案：`alpine_views.html`、`alpine_store.html`。

### 2026-07-23 匯入比對(previewAssetsBatch)三個 bug 修復
- 症狀：①用自家匯出檔匯入顯示「未找到可匯入的資料列」②取得日期每次來回 +1 天(0109/06/15→…16→…17)③保管人比對每筆都顯示假差異「(空)→黃阿明」。
- 根因 ①(工作表名不符)：匯出把工作表命名「財產/物品」(`alpine_store.html:1819/1825`)，匯入卻只認「財產總表/物品總表」(`alpine_modals_asset.html:339`)。修法：匯入端 `Sheets['財產總表'] || Sheets['財產']` 相容兩種名稱。
- 根因 ②(民國年當西元)：`new Date("0109/06/15")` 把民國109當西元109年，落到儒略曆/LMT 區間 → `Utilities.formatDate`(Java)與 V8 差 1 天；寫入端 `parseDateValue`(`code.js:7188`)更把 Date(109) 固化進 Sheet。修法(民國字串端到端)：新增 `formatRocDateStable_`(Date 用 V8 `getFullYear` 取回、字串原樣)、`parseDateValue` 改存字串、`compareField` 改字串比對、匯出 `formatCell` 改走 helper。
- 根因 ③(跨層欄位名)：`compareField('保管人', …, existingData.keeperName)` 但 V3 asset 物件保管人欄位其實叫 `leaderName`(`code.js:249`) → 讀 undefined → 假差異。修法：改讀 `existingData.leaderName`(兩處 `:7094/:7105`)。
- 未修(待決)：`addNewAssetsBatch` 的孿生 `parseDateValue`(`code.js:6755`)同病；既有 Date(109) 壞資料主表顯示可能仍位移(顯示層未動)。
- 通則已沉澱：PLAYBOOK §4-13/14、`gas-serialization-knowledge` Pattern 3、`gas-fullstack` 前後端欄位契約。檔案：`code.js`、`alpine_modals_asset.html`、`alpine_store.html`。

### 2026-07-24 待辦徽章在窄螢幕上緣被裁切
- 症狀：「待辦事項」按鈕右上角的紅色數字徽章「7」上緣被切掉一截，只在窄螢幕(<768px)出現、桌機正常。前一次提交 `90310c8` 加 `z-index: 50` 想修但無效。
- 根因(overflow 軸向連動裁切)：`.hero-action-row`(`alpine_views.html:667`)為讓按鈕列在小螢幕可水平捲動而設 `overflow-x: auto`；CSS 規範規定 overflow-x 為非 `visible` 值時，原本 `visible` 的 `overflow-y` 會被強制計算成 `auto` → 該列同時變垂直裁切框。徽章 `.sidebar-badge`(`userstate_alpine.html:328`)`top: -6px` 浮出按鈕上緣，該列無 padding-top → 那 6px 落在 padding box 外被裁切。裁切不受堆疊順序影響，故 `z-index` 無效；桌機版 `@media (min-width:768px)` 改回 `overflow-x: visible`(`alpine_views.html:696`)故正常。
- 修法：`.hero-action-row` 加 `padding-top: 8px`(容納徽章 6px 溢出 + 餘裕)，桌機媒體查詢一併 `padding-top: 0` 維持零位移；保留水平捲動與角落浮出視覺。`z-index: 50` 保留(對徽章向右探入相鄰按鈕的水平方向仍有防護、且無害)。
- 通則已沉澱：`gas-fullstack` CSS/佈局節「overflow-x:auto 逼 overflow-y 變 auto → 浮出元素被裁」。檔案：`alpine_views.html`。

### 2026-07-29 新增 B219 硬體標籤篩選功能 (connect.html)
- 症狀：使用者希望在盤點系統 (`connect.html`) 也能像首頁一樣，快速篩選出 B219 且需要貼機密標籤的硬體資產。但實作後發現無法篩選出任何項目。
- 根因：`connect.html` 的過濾邏輯原先比對的是實體資產的 `location`，但對於未對照的虛擬 ISMS 資產，其 `location` 被寫死為 `'-'`，導致 `loc === 'B219'` 永遠不成立；另外 `getAssetsWithMappingStatus` 也未回傳 `confidentiality` 屬性。
- 修法：
  1. `code.js`：在回傳的資產與虛擬資產物件中加入 `confidentiality` 與 `ismsLocation`。
  2. `connect.html`：於駐站篩選框後方新增 `<select id="filterLabel">`。
  3. `connect.html`：將 `label` 加入 `filterState`，並在 `matchesFilters` 中改為比對 `ismsLocation`，確認其為 B219/園區B219 且 category 為 HW 且 confidentiality 為 4(藍) 或 3(綠)。
