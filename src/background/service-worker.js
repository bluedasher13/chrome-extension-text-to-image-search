/**
 * Service Worker - Google Image Search Extension
 */

// ============================================
// Constants
// ============================================

const MenuId = {
  NEW_TAB: 'search-new-tab',
  CURRENT_TAB: 'search-current-tab',
  SIDE_PANEL: 'search-side-panel',
  SINGLE: 'search-single',
};

const OpenMode = {
  ALL: 'all',
  NEW_TAB: 'newTab',
  CURRENT_TAB: 'currentTab',
  SIDE_PANEL: 'sidePanel',
};

const StorageKey = {
  OPEN_MODE: 'openMode',
  LAST_QUERY: 'lastQuery',
};

const MenuTitle = {
  NEW_TAB: '在新分頁搜尋圖片「%s」',
  CURRENT_TAB: '在此頁面搜尋圖片「%s」',
  SIDE_PANEL: '在側邊欄搜尋圖片「%s」',
};

const GOOGLE_IMAGE_SEARCH_URL = 'https://www.google.com/search?tbm=isch&q=';
const DEFAULT_OPEN_MODE = OpenMode.ALL;

// ============================================
// Storage Functions
// ============================================

async function getOpenMode() {
  const result = await chrome.storage.sync.get({
    [StorageKey.OPEN_MODE]: DEFAULT_OPEN_MODE,
  });
  return result[StorageKey.OPEN_MODE];
}

function setLastQuery(query) {
  // 不用 await，讓 sidePanel.open() 可以同步執行
  chrome.storage.local.set({ [StorageKey.LAST_QUERY]: query });
}

// ============================================
// URL Builder
// ============================================

function buildSearchUrl(query) {
  const trimmed = (query ?? '').trim();
  if (!trimmed) return '';
  return `${GOOGLE_IMAGE_SEARCH_URL}${encodeURIComponent(trimmed)}`;
}

function isValidQuery(query) {
  return typeof query === 'string' && query.trim().length > 0;
}

// ============================================
// Context Menu
// ============================================

async function createMenuItems(openMode) {
  await chrome.contextMenus.removeAll();

  if (openMode === OpenMode.ALL) {
    chrome.contextMenus.create({
      id: MenuId.NEW_TAB,
      title: MenuTitle.NEW_TAB,
      contexts: ['selection'],
    });
    chrome.contextMenus.create({
      id: MenuId.SIDE_PANEL,
      title: MenuTitle.SIDE_PANEL,
      contexts: ['selection'],
    });
    chrome.contextMenus.create({
      id: MenuId.CURRENT_TAB,
      title: MenuTitle.CURRENT_TAB,
      contexts: ['selection'],
    });
  } else {
    const titleMap = {
      [OpenMode.NEW_TAB]: MenuTitle.NEW_TAB,
      [OpenMode.CURRENT_TAB]: MenuTitle.CURRENT_TAB,
      [OpenMode.SIDE_PANEL]: MenuTitle.SIDE_PANEL,
    };
    chrome.contextMenus.create({
      id: MenuId.SINGLE,
      title: titleMap[openMode],
      contexts: ['selection'],
    });
  }
}

function resolveOpenAction(menuItemId, currentOpenMode) {
  if (menuItemId === MenuId.NEW_TAB) return 'newTab';
  if (menuItemId === MenuId.CURRENT_TAB) return 'currentTab';
  if (menuItemId === MenuId.SIDE_PANEL) return 'sidePanel';
  return currentOpenMode;
}

// ============================================
// Event Handlers
// ============================================

async function initContextMenu() {
  try {
    const openMode = await getOpenMode();
    await createMenuItems(openMode);
    console.log('[Image Search] Context menu initialized, mode:', openMode);
  } catch (error) {
    console.error('[Image Search] Failed to init context menu:', error);
  }
}

// 快取 openMode，避免在 click handler 中使用 await
let cachedOpenMode = DEFAULT_OPEN_MODE;

async function updateCachedOpenMode() {
  cachedOpenMode = await getOpenMode();
}

function handleMenuClick(info, tab) {
  const query = info.selectionText;

  if (!isValidQuery(query)) {
    return;
  }

  const action = resolveOpenAction(info.menuItemId, cachedOpenMode);

  console.log('[Image Search] Action:', action, 'Query:', query);

  switch (action) {
    case 'newTab':
      chrome.tabs.create({ url: buildSearchUrl(query) });
      break;

    case 'currentTab':
      chrome.tabs.update(tab.id, { url: buildSearchUrl(query) });
      break;

    case 'sidePanel':
      // 重要：必須同步呼叫 sidePanel.open()，不能在 await 之後
      setLastQuery(query);
      chrome.sidePanel.open({ windowId: tab.windowId });
      break;
  }
}

// ============================================
// Event Registration
// ============================================

chrome.runtime.onInstalled.addListener(() => {
  console.log('[Image Search] Extension installed/updated');
  initContextMenu();
  updateCachedOpenMode();
});

// Service Worker 啟動時初始化
initContextMenu();
updateCachedOpenMode();

// 設定變更時重建選單並更新快取
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync' && StorageKey.OPEN_MODE in changes) {
    console.log('[Image Search] Settings changed');
    initContextMenu();
    updateCachedOpenMode();
  }
});

// 選單點擊 - 使用同步 handler
chrome.contextMenus.onClicked.addListener(handleMenuClick);

console.log('[Image Search] Service worker loaded');
