/**
 * 應用程式常數定義
 * 集中管理所有字串與設定值，避免魔術字串
 */

/** 右鍵選單 ID */
export const MenuId = Object.freeze({
  NEW_TAB: 'search-new-tab',
  CURRENT_TAB: 'search-current-tab',
  SIDE_PANEL: 'search-side-panel',
  SINGLE: 'search-single',
});

/** 開啟模式 */
export const OpenMode = Object.freeze({
  ALL: 'all',
  NEW_TAB: 'newTab',
  CURRENT_TAB: 'currentTab',
  SIDE_PANEL: 'sidePanel',
});

/** Storage Key */
export const StorageKey = Object.freeze({
  OPEN_MODE: 'openMode',
  LAST_QUERY: 'lastQuery',
});

/** 預設設定 */
export const Defaults = Object.freeze({
  OPEN_MODE: OpenMode.ALL,
});

/** 選單顯示文字 */
export const MenuTitle = Object.freeze({
  NEW_TAB: '在新分頁搜尋圖片「%s」',
  CURRENT_TAB: '在此頁面搜尋圖片「%s」',
  SIDE_PANEL: '在側邊欄搜尋圖片「%s」',
});

/** Google 圖片搜尋 URL 模板 */
export const GOOGLE_IMAGE_SEARCH_URL = 'https://www.google.com/search?tbm=isch&q=';
