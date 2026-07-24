import { escapeHtml } from '../../shared/utils/html.js?v=1';

export function renderButton(label, options = {}) {
  const classes = ['button'];
  classes.push(options.variant ? `button-${options.variant}` : 'button-secondary');

  if (options.active) {
    classes.push('active');
  }

  if (options.block) {
    classes.push('button-block');
  }

  const attrs = [
    `type="${options.type || 'button'}"`,
    `class="${classes.join(' ')}"`
  ];

  if (options.action) {
    attrs.push(`data-action="${options.action}"`);
  }

  if (options.value !== undefined) {
    attrs.push(`data-value="${escapeHtml(options.value)}"`);
  }

  if (options.name) {
    attrs.push(`name="${escapeHtml(options.name)}"`);
  }

  return `<button ${attrs.join(' ')}>${label}</button>`;
}

export function renderChip(label, options = {}) {
  const classes = ['chip'];
  if (options.active) {
    classes.push('active');
  }

  return `<button type="button" class="${classes.join(' ')}" data-action="${options.action || 'filter'}" data-value="${escapeHtml(options.value || label)}">${label}</button>`;
}