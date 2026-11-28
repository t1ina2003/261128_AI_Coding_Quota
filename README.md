# AI Coding Quota v1.2
個人 iOS Scriptable 工具。非官方 Codex 整合，僅在授權允許時使用。Claude/Gemini 尚未自動授權。

## 安裝
建立名為 AI-Coding-Quota-Updater 的 Scriptable script，貼上同名 JS。執行後確認安裝。需要 GitHub main 分支已上傳及可公開讀取，且 Scriptable 使用 iCloud Drive。若無 iCloud，直接貼上 AI-Coding-Quota.js。原有 Script 名稱應為 AI-Coding-Quota。

## Debug
主選單選 Debug Console（強制查詢），可複製白名單欄位報告。報告包含 HTTP 狀態、額度、重置及快取時間，不含 Token、帳號 ID 或完整 API 回應。對照官方用量頁面。0% 代表 API 回傳 0，不一定是錯誤。

## 更新及回復
執行 Updater，確認來源及程式碼後安裝；上一版本備份在 .bak。更新不改動 v1.1 Keychain 或 JSON 快取。無簽章驗證，請勿信任不明版本。iOS 不保證 Widget 30 分鐘刷新。

## 測試狀態
僅語法檢查，未實機驗證或登入測試。legacy 保留原版。