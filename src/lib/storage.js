/**
 * Storage 模組
 * 封裝 Chrome Storage API，提供型別安全的存取介面
 */

import { StorageKey, Defaults, OpenMode } from './constants.js';

/**
 * 取得開啟模式設定
 * @returns {Promise<string>} 開啟模式
 */
export async function getOpenMode() {
  const result = await chrome.storage.sync.get({
    [StorageKey.OPEN_MODE]: Defaults.OPEN_MODE,
  });
  return result[StorageKey.OPEN_MODE];
}

/**
 * 儲存開啟模式設定
 * @param {string} mode - 開啟模式
 * @returns {Promise<void>}
 */
export async function setOpenMode(mode) {
  if (!isValidOpenMode(mode)) {
    throw new Error(`Invalid open mode: ${mode}`);
  }
  await chrome.storage.sync.set({
    [StorageKey.OPEN_MODE]: mode,
  });
}

/**
 * 驗證開啟模式是否有效
 * @param {string} mode - 開啟模式
 * @returns {boolean} 是否有效
 */
export function isValidOpenMode(mode) {
  return Object.values(OpenMode).includes(mode);
}

/**
 * 儲存最後搜尋的關鍵字（供 Side Panel 使用）
 * @param {string} query - 搜尋關鍵字
 * @returns {Promise<void>}
 */
export async function setLastQuery(query) {
  await chrome.storage.local.set({
    [StorageKey.LAST_QUERY]: query,
  });
}

/**
 * 取得最後搜尋的關鍵字
 * @returns {Promise<string>} 搜尋關鍵字
 */
export async function getLastQuery() {
  const result = await chrome.storage.local.get(StorageKey.LAST_QUERY);
  return result[StorageKey.LAST_QUERY] ?? '';
}

/**
 * 監聽 Storage 變更
 * @param {function} callback - 變更時的回呼函數
 * @returns {function} 取消監聯的函數
 */
export function onStorageChange(callback) {
  const listener = (changes, areaName) => {
    if (areaName !== 'sync') return;
    if (StorageKey.OPEN_MODE in changes) {
      callback(changes[StorageKey.OPEN_MODE].newValue);
    }
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}

/**
 * 監聽 lastQuery 變更（供 Side Panel 使用）
 * @param {function} callback - 變更時的回呼函數
 * @returns {function} 取消監聽的函數
 */
export function onQueryChange(callback) {
  const listener = (changes, areaName) => {
    if (areaName !== 'local') return;
    if (StorageKey.LAST_QUERY in changes) {
      callback(changes[StorageKey.LAST_QUERY].newValue);
    }
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}
