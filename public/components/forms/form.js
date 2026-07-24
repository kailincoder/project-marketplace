import { escapeHtml } from '../../shared/utils/html.js?v=1';

export function renderField(label, name, type = 'text', placeholder = '', value = '') {
  return `
    <label class="field-group">
      <span class="field-label">${label}</span>
      <input class="input" name="${name}" type="${type}" placeholder="${placeholder}" value="${escapeHtml(value)}" />
    </label>
  `;
}

export function renderTextarea(label, name, placeholder = '', value = '') {
  return `
    <label class="field-group">
      <span class="field-label">${label}</span>
      <textarea class="textarea" name="${name}" placeholder="${placeholder}">${escapeHtml(value)}</textarea>
    </label>
  `;
}

export function renderNotice(message, type = 'success', className = 'notice') {
  return `<div class="${className} ${type === 'error' ? 'is-error' : ''}">${escapeHtml(message)}</div>`;
}