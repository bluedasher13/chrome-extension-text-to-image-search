/**
 * URL 建構模組
 * 負責產生搜尋 URL，純函數設計
 */

import { GOOGLE_IMAGE_SEARCH_URL } from './constants.js';

/**
 * 建構 Google 圖片搜尋 URL
 * @param {string} query - 搜尋關鍵字
 * @returns {string} 完整的搜尋 URL
 */
export function buildSearchUrl(query) {
  const trimmed = (query ?? '').trim();
  if (!trimmed) {
    return '';
  }
  return `${GOOGLE_IMAGE_SEARCH_URL}${encodeURIComponent(trimmed)}`;
}

/**
 * 驗證搜尋關鍵字是否有效
 * @param {string} query - 搜尋關鍵字
 * @returns {boolean} 是否為有效關鍵字
 */
export function isValidQuery(query) {
  return typeof query === 'string' && query.trim().length > 0;
}
