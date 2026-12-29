# 松服官方網站（SongServer M）

本專案為「**松服（SongServer M）**」的 GitHub Pages 官方網站，參考 [nagiasu.xyz](https://www.nagiasu.xyz/) 的版面與三欄式百科架構，並以 `#4A7586` 藍綠灰作為主題色系打造。

網站採用 **零編譯（Zero-Build）純靜態架構**，所有設定與分頁內容皆分離為清楚的 **JSON 設定檔** 與 **Markdown 文件**，日後只需在 GitHub 網頁版直接編輯並 Commit，約 30 秒內就會自動部署更新，無須在本機安裝任何開發工具！

---

## 檔案結構一覽

```text
song-server-modded/
├── config/
│   └── site.json          # ⭐ 全站核心設定（浮動 IP、版本、Discord 連結、導覽列、側邊欄、首頁卡片）
├── content/               # ⭐ 所有文件分頁的 Markdown 原始檔（改這裡就會即時反映到網站！）
│   ├── newbie.md          # 新手指南
│   ├── install.md         # 整合包安裝與連線教學
│   ├── rules.md           # 伺服器遊玩規則
│   ├── features.md        # 伺服器特色系統
│   ├── quests.md          # 完整任務書總覽
│   ├── commands.md        # 常用指令與工具
│   └── changelog.md       # 版本更新日誌
├── assets/
│   ├── css/site.css       # 主題配色（#4A7586）與全站樣式
│   ├── js/markdown.js     # 內建 Markdown 轉換引擎（支援表格、程式碼複製、GitHub 提示框）
│   ├── js/site.js         # 全站互動邏輯（浮動 IP 複製、側邊欄、右側目錄、全站搜尋、燈箱）
│   └── img/               # 首頁主視覺與畫廊圖片（直接覆蓋同名檔案即可換圖）
├── index.html             # 首頁
├── newbie/ ... changelog/ # 各分頁固定網址入口
└── 404.html               # 404 頁面
```

---

## 日常維護超簡單指南

### 1. 更新浮動 IP 或 Discord 連結
開啟 [`config/site.json`](config/site.json)，找到以下欄位修改即可：

```json
"site": {
  "discordUrl": "https://discord.gg/你的Discord邀請碼"
},
"server": {
  "ip": "123.45.67.89:25565",
  "ipCopyable": true,
  "ipUpdatedAt": "2026-12-29 20:00"
}
```
- 當 `ipCopyable` 設為 `true` 時，玩家點擊首頁的 IP 區塊即可**一鍵複製**。
- 若暫時不公開 IP，改回 `false` 並於 `ip` 填入提示文字（例如「請至 Discord 公告區查詢最新 IP」），按鈕會自動改為導向 Discord。

### 2. 修改規則、特色、任務書或發佈更新日誌
直接編輯 `content/` 資料夾內對應的 `.md` 檔案（或在網站頁面的右上角直接點 **「在 GitHub 編輯此頁」**）：
- 支援標準 Markdown 標題（`##`、`###` 會自動出現在右側 **本頁目錄**）、表格、程式碼區塊與圖片。
- 支援 GitHub 風格提示框：`> [!NOTE]`、`> [!TIP]`、`> [!IMPORTANT]`、`> [!WARNING]`、`> [!CAUTION]`。
- 修改後全站搜尋（`Ctrl + K`）會自動索引最新內容！

### 3. 更換首頁背景或松服風景截圖
將你的遊戲截圖重新命名並覆蓋 `assets/img/` 內的檔案即可：
- `hero-banner.jpg`：首頁全螢幕主視覺背景
- `about-showcase.jpg`：關於松服右側展示圖
- `gallery-station.jpg`、`gallery-factory.jpg`、`gallery-town.jpg`：首頁畫廊三張展示圖（亦可在 `config/site.json` 的 `gallery` 陣列自由增減圖片與說明文字）

### 4. 新增一個新的分頁
1. 在 `content/` 建立新的 Markdown 檔案，例如 `content/events.md`。
2. 複製任意分頁資料夾（例如 `rules/`）重新命名為 `events/`，打開 `events/index.html` 把第一行的 `data-page="rules"` 改成 `data-page="events"` 並更新 `<title>`。
3. 在 `config/site.json` 的 `pages` 區塊登記 `events`，並把連結加入 `sidebar`（與需要的 `nav` / `guideCards`）即可完成！

---

## 本機預覽

若想在本機先預覽修改效果，只需在專案目錄執行任一簡易靜態伺服器：

```bash
python3 -m http.server 8080
```

然後用瀏覽器開啟 `http://localhost:8080` 即可。
