/**
 * 右鍵選單模組
 * 負責建立和管理 Context Menu
 */

import { MenuId, MenuTitle, OpenMode } from './constants.js';

/**
 * 根據開啟模式建立選單項目
 * @param {string} openMode - 開啟模式
 * @returns {Promise<void>}
 */
export async function createMenuItems(openMode) {
  await chrome.contextMenus.removeAll();

  if (openMode === OpenMode.ALL) {
    createMenuItem(MenuId.NEW_TAB, MenuTitle.NEW_TAB);
    createMenuItem(MenuId.SIDE_PANEL, MenuTitle.SIDE_PANEL);
    createMenuItem(MenuId.CURRENT_TAB, MenuTitle.CURRENT_TAB);
  } else {
    const titleMap = {
      [OpenMode.NEW_TAB]: MenuTitle.NEW_TAB,
      [OpenMode.CURRENT_TAB]: MenuTitle.CURRENT_TAB,
      [OpenMode.SIDE_PANEL]: MenuTitle.SIDE_PANEL,
    };
    createMenuItem(MenuId.SINGLE, titleMap[openMode]);
  }
}

/**
 * 建立單一選單項目
 * @param {string} id - 選單 ID
 * @param {string} title - 顯示文字
 */
function createMenuItem(id, title) {
  chrome.contextMenus.create({
    id,
    title,
    contexts: ['selection'],
  });
}

/**
 * 解析點擊的選單項目對應的開啟方式
 * @param {string} menuItemId - 被點擊的選單 ID
 * @param {string} openMode - 目前的開啟模式設定
 * @returns {'newTab' | 'currentTab' | 'sidePanel'} 開啟方式
 */
export function resolveOpenAction(menuItemId, openMode) {
  const menuIdToAction = {
    [MenuId.NEW_TAB]: 'newTab',
    [MenuId.CURRENT_TAB]: 'currentTab',
    [MenuId.SIDE_PANEL]: 'sidePanel',
  };

  if (menuItemId in menuIdToAction) {
    return menuIdToAction[menuItemId];
  }

  // 單一選項模式，根據設定決定
  return openMode;
}

/**
 * 取得所有選單 ID 清單
 * @returns {string[]} 選單 ID 陣列
 */
export function getAllMenuIds() {
  return Object.values(MenuId);
}
