import { renderSidebar, renderTopbar } from '../../components/header/header.js';

export function renderDashboardShell(state, content) {
  return `
    <div class="app-shell dashboard-layout">
      ${renderSidebar(state)}
      <div class="main-content">
        ${renderTopbar(state)}
        ${content}
      </div>
    </div>
  `;
}