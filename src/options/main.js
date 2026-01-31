/**
 * Options Page 邏輯
 * 處理設定頁面的 UI 互動
 */

// ============================================
// Constants
// ============================================

const STORAGE_KEY_OPEN_MODE = 'openMode';
const DEFAULT_OPEN_MODE = 'all';

// ============================================
// Storage Functions
// ============================================

async function getOpenMode() {
  const result = await chrome.storage.sync.get({
    [STORAGE_KEY_OPEN_MODE]: DEFAULT_OPEN_MODE,
  });
  return result[STORAGE_KEY_OPEN_MODE];
}

async function setOpenMode(mode) {
  await chrome.storage.sync.set({
    [STORAGE_KEY_OPEN_MODE]: mode,
  });
}

// ============================================
// DOM Elements
// ============================================

const elements = {
  get radioInputs() {
    return document.querySelectorAll('input[name="openMode"]');
  },
  get saveBtn() {
    return document.getElementById('save-btn');
  },
  get status() {
    return document.getElementById('status');
  },
};

// ============================================
// Functions
// ============================================

async function loadSettings() {
  const openMode = await getOpenMode();
  const radio = document.querySelector(`input[name="openMode"][value="${openMode}"]`);
  if (radio) {
    radio.checked = true;
  }
}

function getSelectedMode() {
  const checked = document.querySelector('input[name="openMode"]:checked');
  return checked?.value ?? DEFAULT_OPEN_MODE;
}

function showStatus(message, duration = 1500) {
  const status = elements.status;
  status.textContent = message;
  status.classList.add('visible');

  setTimeout(() => {
    status.classList.remove('visible');
  }, duration);
}

async function saveSettings() {
  try {
    const mode = getSelectedMode();
    await setOpenMode(mode);
    showStatus('✓ 設定已儲存');
  } catch (error) {
    console.error('Failed to save settings:', error);
    showStatus('✗ 儲存失敗', 2000);
  }
}

// ============================================
// Initialization
// ============================================

async function init() {
  await loadSettings();
  elements.saveBtn.addEventListener('click', saveSettings);
}

document.addEventListener('DOMContentLoaded', init);
