/* Saved patterns, stage preference, clipboard and file download. */

const SAVED_KEY = 'shape-forge:saved:v1';
const STAGE_KEY = 'shape-forge:stage:v1';

export function loadSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((s) => typeof s === 'string') : [];
  } catch (e) {
    return [];
  }
}

export function persistSaved(list) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  } catch (e) {
    /* private mode or a full quota — the shelf just won't survive a reload */
  }
}

export function loadStage() {
  try {
    const v = localStorage.getItem(STAGE_KEY);
    return v === 'light' || v === 'transparent' ? v : 'dark';
  } catch (e) {
    return 'dark';
  }
}

export function persistStage(stage) {
  try {
    localStorage.setItem(STAGE_KEY, stage);
  } catch (e) {
    /* ignored */
  }
}

export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    /* fall through to the textarea route */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

export function downloadSVG(filename, markup) {
  const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
