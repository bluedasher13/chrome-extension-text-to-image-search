# Google Image Search Extension

右鍵選取文字，快速搜尋 Google 圖片。

## 功能

- 🔍 右鍵選單快速搜尋
- 📑 新分頁開啟結果
- 📌 側邊欄預覽（使用 Bing 圖片）
- ⚙️ 可自訂開啟方式

## 安裝

1. 開啟 Chrome，前往 `chrome://extensions/`
2. 開啟右上角「開發者模式」
3. 點擊「載入未封裝項目」
4. 選擇此專案資料夾

## 使用

1. 在任何網頁選取文字
2. 右鍵點擊
3. 選擇搜尋方式：
   - **在新分頁搜尋圖片** - 開新分頁顯示 Google 圖片
   - **在側邊欄搜尋圖片** - 側邊欄顯示 Bing 圖片
   - **在此頁面搜尋圖片** - 當前頁面跳轉

## 設定

右鍵點擊擴充元件圖示 → 選項，可設定開啟方式：

- **顯示所有選項**：同時顯示三種開啟方式
- **只在新分頁開啟**：只顯示新分頁選項
- **只在側邊欄開啟**：只顯示側邊欄選項
- **只在當前頁面開啟**：只顯示當前頁面選項

## 關於側邊欄

由於 Google 禁止網頁被嵌入 iframe，側邊欄改用 Bing 圖片搜尋。
如需使用 Google，可點擊側邊欄右上角的「↗」按鈕在新分頁開啟。

## 專案結構

```
google-image-search/
├── manifest.json              # 擴充元件設定
├── src/
│   ├── background/
│   │   └── service-worker.js  # Service Worker 入口
│   ├── sidepanel/
│   │   ├── index.html         # 側邊欄頁面
│   │   ├── main.js            # 側邊欄邏輯
│   │   └── style.css          # 側邊欄樣式
│   ├── options/
│   │   ├── index.html         # 設定頁面
│   │   ├── main.js            # 設定邏輯
│   │   └── style.css          # 設定樣式
│   └── lib/
│       ├── constants.js       # 常數定義
│       ├── storage.js         # Storage API 封裝
│       ├── context-menu.js    # 右鍵選單模組
│       └── url-builder.js     # URL 建構模組
├── tests/
│   └── index.html             # 單元測試
├── icons/                     # 擴充元件圖示
└── README.md
```

## 開發

### 測試

開啟 `tests/index.html` 執行單元測試（30 個測試案例）。

### 架構設計原則

- **單一職責**：每個模組只做一件事
- **純函數優先**：便於測試，無副作用
- **依賴注入**：方便 mock 測試
- **常數抽離**：避免魔術字串

## License

MIT
