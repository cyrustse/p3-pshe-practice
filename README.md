# 🌏 小三人文樂園（Hong Kong EDB P3 Humanities / PSHE Practice）

🌐 **立即線上試玩**：https://cyrustse.github.io/p3-pshe-practice/

專為香港小學三年級學生設計的人文與公民教育互動探險網站，緊貼香港教育局小學人文課程重點，結合情景抉擇 RPG、香港三色回收實驗與社區小地圖探索，免登入即開即用。

## ✨ 核心特色

### 🗺️ 5 大人文探險島（30 關互動挑戰）
1. **🤝 小小公民 RPG**：生活情景抉擇遊戲（港鐵讓座、拾金不昧、排隊守秩序、愛護公物），即時呈現不同選擇的故事後果。
2. **♻️ 環保回收站**：香港藍（廢紙）、黃（金屬）、啡（塑膠）三色回收箱分類 ＋ 乾淨回收與 4R 減廢。
3. **🥗 健康小衛士**：健康飲食金字塔食物分類 ＋ 個人衛生與情緒管理。
4. **🏮 中華傳統節日**：農曆新年、端午節、中秋節、重陽節習俗配對 ＋ 傳統美德。
5. **🏙️ 認識香港社區**：社區設施與社區幫手配對 ＋ 香港地標、公共交通與 999 緊急求助知識。

### 🏙️ 香港探索角 & 遊戲化
- **香港社區小地圖**：點擊港鐵站、消防局、公共圖書館、醫院、郊野公園、郵政局，聆聽廣東話趣味知識。
- **每日好習慣打卡板**：記錄每天實踐的良好公民習慣。
- 星星 ⭐、連對 Combo 🔥、5 大人文徽章牆 🏅、錯題重溫、Web Audio 音效及廣東話讀題。

## 📁 檔案結構

- `index.html` — 探險地圖、互動關卡、香港探索角與徽章牆
- `styles.css` — 溫暖社區風格響應式設計
- `app.js` — RPG 情景、分類遊戲、社區探索與本地進度儲存
- `stages-data.js` — 5 大人文本土探險島（30 個互動挑戰）、地標與好習慣資料
- `audio-engine.js` — Web Audio 音效與廣東話語音讀題

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌐 複製到自己的 GitHub 並發佈專屬網站（GitHub Pages 教學）

如果你想擁有自己的專屬網址，或者想按小朋友的進度自行修改題目，可以免費把這個網站發佈到你自己的 GitHub Pages：

### 方法一：一鍵 Fork（最簡單，不需安裝任何軟件）
1. 登入你的 GitHub 帳號，點擊本頁右上角的 **「Fork」** 按鈕，把專案複製到你的帳號下。
2. 進入你帳號下的 `p3-pshe-practice` 專案頁面，點擊上方 **「Settings」** → 左側選單 **「Pages」**。
3. 在 **Build and deployment → Branch** 下拉選單選擇 `main` 及 `/ (root)`，然後按 **「Save」**。
4. 等待約 1–2 分鐘，你的專屬互動網站便會上線：
   `https://<你的GitHub用戶名>.github.io/p3-pshe-practice/`
5. 之後隨時可以直接在 GitHub 網頁編輯 `stages-data.js` 新增或修改題目，儲存後約 1 分鐘自動更新！

### 方法二：使用 Git Clone 複製到你的新 Repo
```bash
# 1. 下載本專案到電腦
git clone https://github.com/cyrustse/p3-pshe-practice.git
cd p3-pshe-practice

# 2. 先在你的 GitHub 帳號建立一個空白新 repo（名稱例如 p3-pshe-practice）
# 3. 將遠端位址改為你自己的 repo 並推送
git remote set-url origin https://github.com/<你的GitHub用戶名>/p3-pshe-practice.git
git push -u origin main
```
推送完成後，同樣前往該 repo 的 **Settings → Pages**，將 Branch 設為 `main`（`/ (root)`）並按 **Save**，等待 1–2 分鐘即可在線上遊玩！

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
