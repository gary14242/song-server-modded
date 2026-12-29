# 整合包安裝與連線教學

松服M 目前運行於 **Minecraft 1.21.1 / NeoForge 21.1.268**（需搭配 **Java 21**），並提供 **Packwiz 自動同步** 與 **手動覆蓋壓縮包** 兩種安裝方式。

> [!IMPORTANT]
> **浮動 IP 提醒**：松服採用浮動 IP，連線位址會依主機重啟而不定期變動。若發現原本儲存的伺服器位址無法連線，請回到本網站首頁的「如何加入」區塊，或至 **Discord 公告區** 取得最新 IP。

## 環境需求

| 項目 | 建議規格 |
|---|---|
| 遊戲版本 | Minecraft `1.21.1` |
| 模組載入器 | NeoForge `21.1.268` |
| Java 版本 | Java `21`（建議 Adoptium Temurin 21） |
| 建議記憶體配置 | `6 GB ～ 8 GB`（不建議超過 10 GB） |
| 帳號驗證 | 正版 Minecraft Java 帳號 |

## 方法一：PrismLauncher + Packwiz 自動同步（推薦）

使用 Packwiz 可以在每次啟動遊戲前**自動檢查並同步**最新的模組、設定檔、KubeJS 腳本與繁體中文化，未來更新版本不必再手動解壓縮。

1. 下載並安裝 [PrismLauncher](https://prismlauncher.org/)。
2. 新增一個實例：選擇 **Minecraft 1.21.1** 並安裝 **NeoForge 21.1.268**（確認 Java 為 Java 21）。
3. 前往 [packwiz-installer-bootstrap Releases](https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest) 下載 `packwiz-installer-bootstrap.jar`，放入該實例的 `.minecraft` 資料夾中。
4. 在該實例點右鍵 → **編輯（Edit）→ 設定（Settings）→ 自訂命令（Custom commands）**，勾選啟用後，在 **啟動前命令（Pre-launch command）** 填入以下指令：

```bash
"$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/gary14242/song-server-M/main/pack.toml
```

5. 啟動實例，等待自動下載完成即可進入遊戲！

## 方法二：手動覆蓋整合包（3 步驟）

若你偏好手動下載完整整合包壓縮檔（目前最新為 `v2.19`，可至 [Google 雲端硬碟下載](https://drive.google.com/file/d/11URByvTbjJHeS6RZYUjL-_G1Dg-fNMet/view?usp=sharing)），只需依照以下 3 步安裝或更新（**更新前請先備份存檔**）：

1. 在 PrismLauncher 對「松服M」實例按右鍵 → **Folder → Minecraft folder**（通常路徑為 `...\PrismLauncher\instances\松服M\minecraft`）。
2. 將 `松服M-2.19.zip` 解壓縮到這個 `minecraft` 資料夾中，若出現重複檔案提示請選擇 **「覆蓋」**。
3. 直接啟動「松服M」即可。

> [!WARNING]
> - 請**不要**把 `.zip` 壓縮檔直接丟進 `mods` 資料夾，也不要手動逐一搬移檔案；正確解壓後應該直接在 `minecraft` 根目錄看到 `mods`、`config`、`kubejs`、`resourcepacks`。
> - 整合包內的「`不用安裝_說明與備份`」資料夾是給幹部與作者參考用的備份與原始碼，玩家**不需要**安裝。
> - 本整合包已內建配合 Sable／Veil／Create Aeronautics 調校的 `Sodium 0.8.12`，請**勿**額外安裝 Embeddium 或 OptiFine。

## 首次啟動檢查項目

### 1. 語言與繁體中文化資源包
進遊戲後若發現模組文字仍為英文或材質異常，請前往 `選項 → 資源包`，確認以下項目已移至右側啟用清單：
- `SongfuM_zh_tw_Localization.zip`（松服自製繁體中文化，含 137 個命名空間、61,036 筆字串）
- `Yuushya` 系列資源包

並於 `選項 → 語言` 選擇 **繁體中文（台灣）**。

### 2. Create: Station Voices 語音模型
首次使用列車語音報站（TTS）下載額外語音模型時，系統會詢問是否允許連網（`allowNetworkUsage`），依遊戲內提示選擇允許即可。

### 3. 關於 Yuushya 檢查畫面
若啟動時看到「Yuushya - Mod and Resource Pack Checking」提示缺少 `Connected Texture Mod`，這是檢查器未將 `Fusion` 列入清單的誤報。本包已內附 `Fusion` 與關閉提示設定，若仍出現該畫面，勾選 `Do not show this screen again` 後按 `Proceed` 即可。

## 浮動 IP 連線步驟

1. 前往本網站首頁「如何加入」或 Discord 公告頻道，複製**目前最新的伺服器 IP**。
2. 啟動松服M → 點擊「多人遊戲」→「新增伺服器」或「編輯既有伺服器」。
3. 貼上最新位址並儲存，即可連線進入松服。
