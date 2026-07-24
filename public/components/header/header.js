import { renderButton } from '../buttons/button.js';
import { renderBadge } from '../cards/card.js';
import { escapeHtml } from '../../shared/utils/html.js?v=1';

export function renderSidebar(state) {
  const pages = [
    { id: 'projects', label: 'Projects' },
    { id: 'repository', label: 'Yarn repo' },
    { id: 'capture', label: 'Capture' }
  ];

  return `
    <aside class="panel sidebar">
      <div class="sidebar-section">
        <div class="brand-mark"><span class="brand-dot"></span> Project Marketplace</div>
        <div class="sidebar-meta">
          <div class="sidebar-title">Dashboard</div>
          <div class="sidebar-note">Signed in as ${escapeHtml(state.user.username)}</div>
        </div>
      </div>

      <nav class="nav-stack" aria-label="Dashboard sections">
        ${pages.map((page) => renderButton(page.label, {
          variant: 'secondary',
          active: state.page === page.id,
          action: 'navigate',
          value: page.id,
          block: true
        })).join('')}
      </nav>

      <div class="sidebar-section">
        <div class="sidebar-note">Reusable shell for project planning now, capture and drawing later.</div>
        ${renderButton('Logout', { variant: 'ghost', action: 'logout', block: true })}
      </div>
    </aside>
  `;
}

export function renderTopbar(state) {
  const labels = {
    projects: 'Projects page',
    repository: 'Yarn repo page',
    capture: 'Capture page'
  };

  return `
    <header class="panel topbar">
      <div class="topbar-copy">
        <span class="eyebrow">Workspace shell</span>
        <strong>${labels[state.page] || 'Workspace'}</strong>
      </div>
      <div class="toolbar">
        ${renderBadge('Light UI')}
        ${renderBadge('Shadcn-style primitives', 'dim')}
      </div>
    </header>
  `;
}

export function renderDashboardHeader(state, title, copy) {
  return `
    <section class="page-header">
      <span class="eyebrow">Dashboard</span>
      <h1>${title}</h1>
      <p class="page-subtitle">${copy}</p>
    </section>
  `;
}