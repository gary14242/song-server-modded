# 常用指令與工具

本頁整理了在松服遊玩時最常使用的指令、列車廣播設定方式，以及玩家常見問題的快速排解步驟。

## FTB Teams 組隊指令

想與朋友共享 FTB Quests 任務進度與協作？在遊戲內輸入或點擊物品欄左上角的隊伍圖示操作：

| 指令 | 說明 |
|---|---|
| `/ftbteams party create` | 建立新隊伍 |
| `/ftbteams party invite <玩家ID>` | 邀請好友加入隊伍 |
| `/ftbteams party join <隊伍名稱>` | 接受邀請並加入隊伍 |
| `/ftbteams party leave` | 離開目前隊伍 |
| `/ftbteams party info` | 查看目前隊伍成員與資訊 |

## Create: Station Voices 報站設定指南

### 一般玩家使用方式
1. 在物品欄或 JEI 搜尋 `Create: Station Voices`，取得並放置 `Configurable Train Announcer`、`Train-Mounted Announcer`、`Redstone Announcer` 或 `Speaker`。
2. 右鍵開啟介面，輸入廣播文字、挑選預載語音（中文 `huayan`、日文 `hi_fi_captain`、英文 `lessac`／`ryan`／`alba`）並調整音量。
3. 在文字中輸入 `[s:2]` 可插入 2 秒停頓，讓中／日／英切換或前後奏更自然。
4. 切換到 **Effects** 分頁按下 **Jingle**，使用松服修改版搜尋框輸入關鍵字（例如 `YAM`、`002`、`春`）快速選取進站音樂。

### 管理員／語音管理指令（需 OP 權限）

```bash
# 開啟 Piper 語音模型下載器（首次使用請允許連網）
/create_station_voices piper_models

# 管理與查看 Jingle 清單
/create_station_voices jingles

# 放置自訂 .ogg / .wav / .mp3 至 config/create_station_voices/jingles/ 後重新載入
/create_station_voices reload_jingles
```

## Ticket Machine 票務機設定

- **調整票價**：機台擁有者**空手潛行右鍵**點擊 Ticket Machine 開啟價格設定頁面。
- **指定貨幣**：點擊物品欄中的硬幣（預設為 `numismatics:spur` 銅齒）設定收費幣別。
- **松鐵標準參考票價**：單程票 `4 Spur`、一日券 `10 Spur`、七日週遊券 `50 Spur`。

## 常見問題排解（FAQ）

### Q1：連不上伺服器，顯示連線逾時（Timed Out）？
松服採用**浮動 IP**，當主機重啟或網路重新撥號時位址可能會變更。請先前往本網站首頁的「如何加入」區塊，或到 Discord 公告頻道確認最新 IP。

### Q2：更新整合包後進遊戲聽不到新版列車報站？
請確認客戶端已更新至最新整合包版本（目前為 **v2.19**），並確認 `mods/` 內為 `create_station_voices-1.2.0-songfu.1.jar`。使用 Packwiz 自動同步的玩家只需重新啟動實例即可自動更新。

### Q3：模組物品顯示英文或部分方塊材質怪怪的？
前往 `選項 → 語言` 確認選擇 **繁體中文（台灣）**，並到 `選項 → 資源包` 確認 `SongfuM_zh_tw_Localization.zip` 與 `Yuushya` 資源包皆已啟用。

### Q4：可以自己加裝 OptiFine 或 Embeddium 嗎？
**請勿安裝**！本整合包已內建針對 Sable／Veil／Create Aeronautics 測試相容的 `Sodium 0.8.12` + `ModernFix` + `ImmediatelyFast` + `EntityCulling`，額外裝入其他渲染模組會導致崩潰。
