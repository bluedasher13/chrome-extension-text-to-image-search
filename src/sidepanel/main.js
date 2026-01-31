/**
 * Side Panel 邏輯
 * 處理側邊欄的搜尋和顯示
 */

// ============================================
// Constants
// ============================================

const BING_IMAGE_SEARCH_URL = 'https://www.bing.com/images/search?q=';
const GOOGLE_IMAGE_SEARCH_URL = 'https://www.google.com/search?tbm=isch&q=';
const STORAGE_KEY_LAST_QUERY = 'lastQuery';

// ============================================
// Storage Functions
// ============================================

async function getLastQuery() {
  const result = await chrome.storage.local.get(STORAGE_KEY_LAST_QUERY);
  return result[STORAGE_KEY_LAST_QUERY] ?? '';
}

function onQueryChange(callback) {
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && STORAGE_KEY_LAST_QUERY in changes) {
      callback(changes[STORAGE_KEY_LAST_QUERY].newValue);
    }
  });
}

// ============================================
// DOM Elements
// ============================================

const elements = {
  get searchInput() {
    return document.getElementById('search-input');
  },
  get searchBtn() {
    return document.getElementById('search-btn');
  },
  get openTabBtn() {
    return document.getElementById('open-tab-btn');
  },
  get resultFrame() {
    return document.getElementById('result-frame');
  },
  get placeholder() {
    return document.getElementById('placeholder');
  },
};

// ============================================
// State
// ============================================

let currentQuery = '';

// ============================================
// Functions
// ============================================

function performSearch(query) {
  const trimmed = (query ?? '').trim();
  if (!trimmed) return;

  currentQuery = trimmed;
  elements.searchInput.value = trimmed;

  const bingUrl = `${BING_IMAGE_SEARCH_URL}${encodeURIComponent(trimmed)}`;
  elements.resultFrame.src = bingUrl;
  elements.resultFrame.classList.add('visible');
  elements.placeholder.classList.add('hidden');
}

function openInNewTab() {
  const query = currentQuery || elements.searchInput.value.trim();
  if (!query) return;

  const googleUrl = `${GOOGLE_IMAGE_SEARCH_URL}${encodeURIComponent(query)}`;
  chrome.tabs.create({ url: googleUrl });
}

function handleSearch() {
  performSearch(elements.searchInput.value);
}

function handleKeydown(event) {
  if (event.key === 'Enter') {
    handleSearch();
  }
}

// ============================================
// Initialization
// ============================================

async function init() {
  // 綁定事件
  elements.searchBtn.addEventListener('click', handleSearch);
  elements.searchInput.addEventListener('keydown', handleKeydown);
  elements.openTabBtn.addEventListener('click', openInNewTab);

  // 載入上次的搜尋關鍵字
  const lastQuery = await getLastQuery();
  if (lastQuery) {
    performSearch(lastQuery);
  }

  // 監聽新的搜尋請求
  onQueryChange((newQuery) => {
    if (newQuery) {
      performSearch(newQuery);
    }
  });

  elements.searchInput.focus();
}

document.addEventListener('DOMContentLoaded', init);
