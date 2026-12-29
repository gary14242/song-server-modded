# 版本更新日誌

這裡記錄了松服M 的所有版本更新、模組增減、任務書擴充與系統平衡調整。

> [!TIP]
> **站長維護提示**：每次發佈新版本時，只需在 GitHub 開啟 `content/changelog.md`，把新版本區塊貼在「最新版本」最上方並 Commit，網站就會自動更新並產生右側目錄連結！

## v2.19 正式版（2026-12-22）

本次由 **2.18.3 直接升級至 2.19 正式版**，是松服M 的大型內容與體驗更新：全面引入 FTB Quests 20 章任務書、松服修改版列車語音報站、VVVF 電車音效、Refined Storage 數位儲存、四支用戶端效能優化模組與完整繁體中文化。

### 新增與更新模組
- **用戶端效能優化**：
  - `Sodium 0.8.12`（相容 Sable／Veil／Create Aeronautics，請勿另裝 Embeddium／OptiFine）
  - `ModernFix 5.28.0`
  - `ImmediatelyFast 1.6.15`
  - `EntityCulling 1.12.3`
- **鐵道語音與音效**：
  - `Create: Station Voices 1.2.0-songfu.1`（松服修改版，支援可搜尋、可捲動的 Jingle 清單；內建 3 首原創 Jingle 與 7 段授權台／日／港鐵道音效）
  - `Create: VVVF-Simulator 1.2.1` + `VVVF Simulator Library 1.0.6`
- **數位儲存與任務系統**：
  - `Refined Storage 2.0.9`
  - `FTB Quests 2101.1.42` + `FTB Library 2101.1.41` + `FTB Teams 2101.1.12`

### FTB Quests 任務書正式上線
- 共計 **20 章、284 任務、637 條件、568 獎勵**，每個任務皆含至少 2 項獎勵。
- **完整主線**：工程師報到 → Create 動力 → 黃銅與精密 → 自動化 → CEE 電力工程（擴充至 35 課完整電學教學）→ 新能源 → Refined Storage → 重工業與石油 → Mekanism → MineColonies → 食物與食品工業 → 松服經濟 → 總工程師畢業考。
- **豐富選修**：自動礦業、交通建設 I & II、建築與裝飾（含五月雨）、Superb Warfare 軍工、Mekanism 核能、Botania 植物魔法（32 任務）。

### 經濟、簽到與票務平衡調整
- **央行匯率**：確立綠寶石與 Numismatics 機械幣雙向 100% 無損換匯（`1 綠寶石 = 1 Spur`，`1 綠寶石磚 = 9s`）。
- **松鐵票價**：`Ticket Machine` 預設改以 `numismatics:spur` 計價（單程 `4s`、一日券 `10s`、七日券 `50s`）。
- **Sakura Sign-In 簽到平衡**：移除高通膨隨機幣池，改為每日穩定發放 `1 枚銀齒 Sprocket (16s)` 交通補助，並將節假日獎勵改為多日領取區間制。
- **飲食多樣性**：調整 `Spice of Life: Onion` 與 Extra Delight 食品工業回饋。

### 繁體中文化資源包
- 新增 `SongfuM_zh_tw_Localization.zip`，涵蓋 **137 個命名空間、61,036 筆繁體中文字串**，包含物品、方塊、Ponder 教學、GUI 與提示訊息。

### Packwiz 自動同步上線
- 同步建立 GitHub 整合包儲存庫 [gary14242/song-server-M](https://github.com/gary14242/song-server-M)，玩家可直接於 PrismLauncher 透過 `packwiz-installer-bootstrap` 自動同步更新。

---

## v2.18.3（歷史版本）

- 2.19 大改版前之穩定營運版本，已完成 Create 基礎鐵道網路、柏瑞央行與早期玩家聚落建設。

---

## 未來版本記錄範本（維護用）

> [!NOTE]
> 日後發佈新版本時，可複製以下結構貼到本頁最上方：
>
> - **標題**：`## v2.20（YYYY-MM-DD）`
> - **段落**：`### 新增內容`、`### 調整與修復`、`### 已知問題與升級注意`
