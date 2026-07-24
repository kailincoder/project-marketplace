export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formDataToObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

export function labelFromValue(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}