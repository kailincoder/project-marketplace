import { escapeHtml } from '../../shared/utils/html.js?v=1';

export function renderBadge(label, tone = 'default') {
  return `<span class="badge ${tone === 'dim' ? 'dim' : ''}">${label}</span>`;
}

export function renderMetricCard(label, value, copy) {
  return `
    <article class="metric-card card-span-4">
      <span class="stat-label">${label}</span>
      <div class="metric-value">${value}</div>
      <p class="helper-copy">${copy}</p>
    </article>
  `;
}

export function renderProjectCard(project) {
  return `
    <article class="project-card">
      <div class="project-preview">
        <strong>${escapeHtml(project.name)}</strong>
      </div>
      <div class="card-meta">
        ${renderBadge('Project')}
        ${renderBadge('Saved', 'dim')}
      </div>
      <p class="section-body">${escapeHtml(project.description)}</p>
    </article>
  `;
}

export function renderYarnCard(item, controls = '') {
  return `
    <article class="yarn-card">
      <div class="card-row">
        <h3 class="section-title section-title-small">${escapeHtml(item.name)}</h3>
        ${renderBadge(item.weightLabel, 'dim')}
      </div>
      <div class="card-meta">
        ${renderBadge(item.colorLabel)}
        ${renderBadge(item.typeLabel, 'dim')}
      </div>
      <p class="section-body">${escapeHtml(item.note)}</p>
      <div class="card-row">
        ${controls}
      </div>
    </article>
  `;
}

export function renderEmptyState(message) {
  return `<div class="empty-card empty-state">${message}</div>`;
}