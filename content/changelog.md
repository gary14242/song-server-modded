# 版本更新日誌

本頁記錄 **松服M** 的完整版本演進。最上方為**最新版本重點速覽**，讓玩家能快速掌握下載點、升級步驟與核心新玩法；歷史版本（`v2.18.2` ～ `v2.4`）則依時期整理為可展開的摺疊卡片，方便隨時查閱或用右上角 `Ctrl + K` 搜尋。

---

## 最新版本：v2.19（目前營運版本）

> [!IMPORTANT]
> **升級與下載方式（自 `v2.18.3` 直接升級至 `v2.19`）**
> - **手動下載整合包**：[Google 雲端硬碟下載 v2.19](https://drive.google.com/file/d/11URByvTbjJHeS6RZYUjL-_G1Dg-fNMet/view?usp=sharing)（解壓縮後直接覆蓋遊戲目錄，**更新前請先備份**）。
> - **自動同步更新**：使用 PrismLauncher 搭配 Packwiz 可自動同步最新檔案，詳見 [整合包安裝與連線教學](../install/)。
> - **隨附文件**：完整技術細節可參閱整合包內的 `README.txt`、`更新公告.md` 與 `完整任務樹.md`。

### 30 秒看懂 v2.19 核心亮點

| 更新重點 | 本次改動摘要 |
|---|---|
| **效能大幅提升** | 新增 `Sodium 0.8.12`、`ModernFix`、`ImmediatelyFast`、`EntityCulling` 四支用戶端效能模組 |
| **FTB Quests 任務書上線** | 共 **20 章、284 任務、637 條件、568 獎勵**（每題至少 2 項獎勵），涵蓋完整主線與 7 個選修路線 |
| **列車語音與擬真音效** | 加入松服改版 `Create: Station Voices`（月台／車上／紅石播音＋10 段 Jingle）與 `VVVF-Simulator` 電車馬達聲 |
| **數位倉儲登場** | 新增 `Refined Storage 2.0.9`，正式邁入數位化自動合成與倉儲時代 |
| **完整繁體中文化** | 內建 `SongfuM_zh_tw_Localization.zip`（137 命名空間、61,036 字串），涵蓋物品、Ponder、GUI 與提示 |

### 新增／更新模組
- **效能優化**：`Sodium 0.8.12`、`ModernFix 5.28.0`、`ImmediatelyFast 1.6.15`、`EntityCulling 1.12.3`
- **列車音效與廣播**：`Create: Station Voices 1.2.0-songfu.1`、`VVVF-Simulator 1.2.1` + `Library 1.0.6`
- **儲存系統**：`Refined Storage 2.0.9`
- **任務系統**：`FTB Quests 2101.1.42`、`FTB Library 2101.1.41`、`FTB Teams 2101.1.12`

### 任務書系統（FTB Quests）
- 總計收錄 **20 章、284 任務、637 條件、568 獎勵**（每個任務至少提供 2 個獎勵），完整章節索引請見 [完整任務書總覽](../quests/)。
- **主線流程**：工程師報到 → Create 動力 → 黃銅與精密 → 自動化 → CEE → 新能源 → Refined Storage → 重工業與石油 → Mekanism → MineColonies → 食物與食品工業 → 松服經濟 → 總工程師畢業考。
- **CEE 電力工程擴充**：擴充至 **35 個任務**，涵蓋電學基礎、接線、發電機、量測、變壓器、輸電、儲能、保護至 FE 轉換的逐步教學。
- **選修章節**：Ore Excavation、交通建設、建築與裝飾（含五月雨）、Superb Warfare、Mekanism 核能、Botania（32 任務）。
- **其他整合**：交通建設整合、Extra Delight 食品、松服經濟、Sakura 簽到、Spice of Life Onion 飲食多樣性，以及 Ticket Machine／Spur 票價調整。

### 列車語音與 Jingle
- **Create: Station Voices**：提供月台、車上與紅石觸發播音功能；內建 **3 首原創 Jingle** 與 **7 段獲授權的台灣、日本、香港鐵道音效**。
- **VVVF-Simulator**：提供即時模擬的電車馬達聲。

### 繁體中文化
- **SongfuM_zh_tw_Localization.zip**：收錄 **137 個命名空間、61,036 個字串**，涵蓋新模組、物品、方塊、Ponder、GUI 與提示（預設已啟用）。

---

## 前一重大版本：v2.18.3

> [!NOTE]
> `v2.18.3` 是導入 **NeoForge `21.1.268`**、**Create `6.0.10`**、**五月雨／Yuushya 日系街景** 與 **KubeJS 化工配方** 的重要版本；若你直接安裝最新的 `v2.19` 完整整合包，已自動包含以下所有內容。

- **完整客戶端備份連結**：[Google 雲端硬碟下載 v2.18.3](https://drive.google.com/file/d/1067MWoP5lQy4gbveRzl1HraXU6_BpvY3/view?usp=sharing)（內含 `mods`、`config`、`kubejs`、`resourcepacks`）。
- **NeoForge 更新**：由 `21.1.233` 升級至 `21.1.268`（已測試）。

### 新增模組（含 v2.18 累計）
- **Create: Trains & Additions**：Create 列車站務系統，支援路線名稱、站名看板、到站廣播、車票、閘門、發車看板與即時路線圖。
- **CRNDisplayNext 0.3.0-alpha**：Create Railways Navigator 顯示擴充，新增日文／簡體中文 LED 字型、月台與車門方向顯示、延誤訊息等。
- **Samidare（五月雨）**：現代日本街景、商店、公寓、車站，以及新幹線 0 系與 N700S（已開啟銅錠換五月雨幣，生存模式可購買方塊）。
- **Yuushya Townscape & Modelling 2.4.1**：日本都市建築與大量建材（生存可用藍圖在切石機取得），搭配方塊移動／旋轉／縮放／合併工具；附 `Fusion 1.3.18`（用戶端連接材質）與 Yuushya 主資源包 `0.20.0`＋選配 `Foliage Addon 0.11.0`（使用時請置於主包上方）。
- **Station Builder**：一鍵建造多個月台、軌道、雨棚、安全線、PIDS 與站體。
- **Create Realism**：更真實的列車駕駛體驗（速度監督、ETCS、煞車曲線等）。
- **Create: Simurail**：Create Aeronautics 物理轉向架、車鉤、貫通門與軌道切換（實驗性功能）。
- **新增依賴／函式庫**：`WorldOfCreation: Currency 0.7.0`、`DragonLib 3.0.28`、`MezzConfig 0.7.4`。

### 模組更新與移除
- **模組更新**：累計更新 50 餘個模組與相容性項目，包含 Create 系列（`6.0.10`）、Create: Numismatics、Immersive 系列、Jade、KubeJS、Xaero 系列、Forgematica 等；**Create Railways Navigator** 更新至 `0.10.1-beta`。
- **移除模組**：無（舊版模組皆已由新版取代）。

### 配方與經濟調整（KubeJS）
- **精製鹽**：使用 Create 碾磨石灰岩取得新增的「石灰岩粉」；石灰岩粉 ＋ Mekanism 鹽水加熱攪拌，可精製成 Extra Delight 的鹽並有機率獲得骨粉。
- **汽油裂解氫氣**（新增兩條路線）：
  - **Mekanism PRC**：`50 mB 汽油 + 50 mB 蒸氣 → 250 mB 氫氣`（硫磺粉催化）。
  - **Create: Diesel Generators Bulk Fermenter**：`1000 mB 汽油 → 4 個煤炭粉 + 6000 mB 液態氫`（需超級加熱）。
- **汽油蒸氣燃料**：汽油蒸氣現可放入 Mekanism 燃氣發電機燃燒。
- **五月雨幣兌換**：換算基準為 `1 綠寶石 = 1 銅齒 Spur (1s) = 8 枚五月雨幣`；工作台支援 `8 枚五月雨幣 ↔ 1 銅齒` 雙向兌換。

---

## 歷史版本紀錄（v2.18.2 ～ v2.4）

點擊下方各時期卡片即可展開完整歷史改動紀錄：

<details>
<summary>v2.18.2 — NeoForge 21.1.268、列車站務、五月雨與 Yuushya 導入</summary>

### v2.18.2

#### 重要通知
- **NeoForge 更新**：更新至 NeoForge `21.1.268`（自 `21.1.233` 升級，已測試）。

#### 新增模組
- **Create: Trains & Additions**：Create 列車站務系統（路線名稱、站名看板、到站廣播、車票、閘門、發車看板、即時路線圖）。
- **CRNDisplayNext 0.3.0-alpha**：Create Railways Navigator 顯示擴充（日文／簡體中文 LED 字型、月台與車門方向顯示、延誤訊息等）。
- **Samidare（五月雨）**：現代日本街景、商店、公寓、車站，以及新幹線 0 系與 N700S（伺服器已開啟銅錠換五月雨幣）。
- **Yuushya Townscape**：日本都市建築與大量建材（生存可用藍圖於切石機取得）。
- **Station Builder**：一鍵建造多個月台、軌道、雨棚、安全線、PIDS 與站體。
- **Create Realism**：更真實的列車駕駛（速度監督、ETCS、煞車曲線等）。
- **Create: Simurail**：Create Aeronautics 物理轉向架、車鉤、貫通門與軌道切換（實驗性功能）。
- **新增依賴／函式庫**：`WorldOfCreation: Currency 0.7.0`、`DragonLib 3.0.28`、`MezzConfig 0.7.4`。

#### 模組更新與其他調整
- 累計更新超過 50 個模組，包含 Create 系列（Create `6.0.10`）、Create: Numismatics、Immersive 系列、Jade、KubeJS、Xaero 系列、Forgematica 等；**Create Railways Navigator** 更新至 `0.10.1-beta`（建議直接替換整個 `mods` 資料夾）。
- **Samidare 五月雨幣兌換**：換算基準為 `1 綠寶石 = 1 銅齒 Spur (1s) = 8 枚五月雨幣`。

</details>

<details>
<summary>v2.17 系列（v2.17 ～ v2.17.2）— 效能優化模組與 WaterMedia 電視異常修復</summary>

### v2.17.2
- **模組包下載**：[Google 雲端硬碟](https://drive.google.com/file/d/1Hxf7CxDQVet5wGe83Rm2UdW_9fpdnKe3/view?usp=drive_link)
- **版本調整**：因部分模組版本異常，已重新調整（建議清除舊檔並覆蓋更新）。
- **新增與更新**：新增多項效能優化模組；全面更新近一個月內的模組版本。

### v2.17.1
- **問題修復**：修復電視模組（WaterMedia 相關）造成的異常問題。
- **新增與更新**：新增多項效能優化模組；全面更新近一個月內的模組版本，請清掉舊資料夾後覆蓋。

### v2.17
- **新增模組**：新增多項效能優化模組，以改善遊戲流暢度。
- **模組更新**：全面更新近一個月內的模組版本，請清掉舊資料夾後覆蓋。

</details>

<details>
<summary>v2.16 — NeoForge .233 升級、大量模組與配方資料夾更新</summary>

### v2.16
- **重要通知**：本次需更新兩個檔案包（[連結一](https://drive.google.com/file/d/1EGf0ZfEP_r7zwEGPOxaZzwItNtppyFz6/view?usp=sharing)、[連結二](https://drive.google.com/file/d/1MPhwFr0jeaq8iI-hauY58sAR2U-ue3FZ/view?usp=sharing)），請分別覆蓋至對應資料夾；NeoForge 請更新至 `.233` 版本。
- **模組更新**：大量模組更新，建議直接刪除舊模組後重裝。
- **配方調整**：更新配方資料夾。

</details>

<details>
<summary>v2.15 系列（v2.15 ～ v2.15.4）— Create 航空器、Waterframes 影音與雲端硬碟下載</summary>

### v2.15.4
- **更新檔案下載**：[Google 雲端硬碟](https://drive.google.com/file/d/1PXL8dIHTidP82maEHYbCvJupvUfWTeRX/view?usp=drive_link)
- **模組更新**：**WaterMedia YT 插件** 已降回正常運作的版本。

### v2.15.3
- **新增模組**：**WaterMedia YouTube 與 Bilibili 支援插件**（個人端選裝小模組，不更新亦可正常遊玩）。

### v2.15.2
- **移除模組**：**LazyDFU** 因與航空學模組的「思索 (Ponder)」功能衝突而移除。
- **模組更新與調整**：**WaterMedia** 確認為單人端限定前置模組，已從伺服器移除並降版處理（解決版本過新造成的問題）。

### v2.15
- **重要通知**：因模組包超過 500MB 無法透過 Discord 上傳，改由 [Google 雲端硬碟](https://drive.google.com/file/d/1a2DJE90pTzl3JFz3CP92ULMVMdRqTSjv/view?usp=sharing) 下載；NeoForge 更新至約 `21.1.218` 版，建議直接替換整個 `mods` 資料夾。
- **新增模組**：
  - **PatPat**：可以摸摸寵物與動物的可愛模組。
  - **Waterframes**：可以用來播放電影。
  - **More Girder**：增加更多種類的橫樑裝飾。
  - **Diagonal 系列**：可製作斜向的窗戶、牆壁與柵欄。
  - **Create 航空器與相關周邊模組**：可以建造飛機與火箭。
- **移除模組**：**Roadweaver**（因伺服器多為已開發區域，自動連接村莊道路較無實際作用）。
- **模組更新**：更新多個模組（建議全數替換）。

</details>

<details>
<summary>v2.14 系列（v2.14 ～ v2.14.1）— 植物魔法 Botania、Real Filing、Kaleidoscope 大更新</summary>

### v2.14.1
- **移除模組**：**Coaster (雲霄飛車)** 因發現與「思索 (Ponder)」功能衝突，暫時移除（建議刪除 `mods` 資料夾重裝）。

### v2.14
- **安裝提醒**：本次為大更新且有移除模組，請務必將舊模組**全砍全裝**。
- **新增模組**：沉浸仙人相關模組、**Real Filing**（美化版抽屜模組）、**植物魔法 (Botania)**、**雲霄飛車 (Coaster)**、**Kaleidoscope 相關模組**。
- **移除模組**：`bitterballen`、`friedfood`。
- **新增資源包**：新增不影響個人端的資源包，包含新車與斜向鐵軌等外觀內容。
- **模組更新**：大量模組更新，請重新安裝完整模組包。

</details>

<details>
<summary>v2.10 ～ v2.13 — 電力學、S&R 鐵路、卓越前線、建築輔助與音樂模組</summary>

### v2.13
- **新增模組**：**Train Light**（增加車燈，也可作為室內燈使用）。
- **模組更新**：更新多個模組，請直接覆蓋更新。

### v2.12
- **新增模組**：
  - **Waifu**：萬物皆可娘化模組。
  - **Effortless**：建築輔助模組，可更快速建造特定形狀。
  - **Etched**：音樂模組，支援 Soundcloud 或 MP3（有需要可將音檔提供給服主協助放入）。
- **模組更新**：更新多個模組，請使用最新模組包進行更新。

### v2.11
- **新增模組**：**電力學**（Create 新電力模組）、**S&R (Steam 'n' Rails)**（Create 新鐵路系統模組）。
- **移除模組**：**Create: New Age**（考量有機率導致火災燒家，為確保安全而移除）。
- **模組更新**：更新多個模組。

### v2.10
- **新增模組**：**卓越前線及其前置模組**（戰爭相關模組）。
- **配方調整**：更新配方（感謝 Gary 協助調整與更新）。
- **模組更新**：更新多個模組。

</details>

<details>
<summary>v2.9 系列（v2.9 ～ v2.9.4）— NeoForge 21.1.218、MineColonies、IE 石油與櫻花簽到</summary>

### v2.9.4
- **新增模組**：**櫻花簽**（新的簽到系統；初期在貨幣與銀行系統建置完成前僅能領取原版物資）。
- **插件更新**：更新 **FlashTeens** 的礦車插件包。

### v2.9.3
- **新增模組**：**TrafficCraft**（補加先前遺漏的模組）。

### v2.9.2
- **配方調整**：修正先前被覆蓋掉的燃燒配方（沿用原模組包即可，無須重新下載）。

### v2.9
- **重要通知**：NeoForge 更新至 `21.1.218`，請記得覆蓋更新檔案。
- **新增模組**：`EMI Ores`、`IE Petroleum`、`IE compatibility`、`small ship`、`create:thread train`、`Minecolonies`。
- **模組與腳本**：更新多個模組；**KubeJS 腳本更新**（感謝 Gary 協助調整）。

</details>

<details>
<summary>v2.4 ～ v2.8 — 早期系統奠基（KubeJS、動力加載器、EMI、燃料平衡與 8G RAM）</summary>

### v2.8
- **新增模組**：實用物件、礦石開掘、動力加載器、**KubeJS**。
- **移除模組**：**Chicken Chunks (chunk loader)**（為避免濫用而移除，改用需要輸入動力的 **Create 動力加載器**取代）。

### v2.7
- **新增模組**：**EMI 及其附屬模組**（基於 JEI 延伸的配方查詢模組，彌補介面與配方表缺漏）。
- **問題修復**：確認燃料燃燒時間配方生效，並修復數值異常（生質柴油先前誤設為單次消耗 9600mB；汽油修正為一桶可燃燒 4 分鐘）。

### v2.6
- **新增模組**：**Find Me**（方便在箱子與容器中搜尋物品）。

### v2.5.1
- **模組設定**：調整 **Fancy Discord** 部分模組設定。

### v2.5
- **新增模組**：**JAOPCA**（讓各模組間的礦物能夠通用處理）。
- **伺服器調整**：將伺服器記憶體（RAM）擴充至 `8G`，提升運作穩定度。

### v2.4.1
- **移除模組**：**REI**（移除先前遺漏未拔除的模組）。

### v2.4
- **新增模組**：**Create: New Age**（增加 Create 發電方式，後於 v2.11 移出）。
- **配方調整**：
  - **Create**：烈焰神蛋糕超級加熱時間調整為 **8 分鐘**。
  - **CCA 模組**：生質燃油（Create 版）超級加熱調整為 **8 分鐘**；生質燃料（IE 及 CDG 版）為 **6 分鐘**；CDG 汽油為 **4 分鐘**（若覺得時間太短可使用 CDG 瓦斯爐）。
- **問題修復**：修復伺服器自動鎖定飛行模式的問題，重新開放飛行模式權限。

</details>

---

## 站長維護提示

> [!TIP]
> 未來發佈新版本（例如 `v2.20`）時，只需直接點右上角「在 GitHub 編輯此頁」：
> 1. 將舊版「最新版本」移入下方的 `<details><summary>...</summary> ... </details>` 歷史摺疊區塊。
> 2. 在最上方貼上新版本的**下載連結、核心亮點表格與更新明細**即可，網站會自動部署且維持清爽易讀！
