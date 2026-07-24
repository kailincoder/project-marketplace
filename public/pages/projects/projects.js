import { renderButton } from '../../components/buttons/button.js';
import { renderBadge, renderMetricCard, renderProjectCard, renderEmptyState } from '../../components/cards/card.js';
import { renderField, renderTextarea, renderNotice } from '../../components/forms/form.js';
import { renderDashboardHeader } from '../../components/header/header.js';

export function renderProjectsPage(state) {
  const cards = state.projects.length
    ? state.projects.map(renderProjectCard).join('')
    : renderEmptyState('No projects yet. Add one using the form to keep the flow simple and lightweight.');

  return `
    <div class="page-grid">
      ${renderDashboardHeader(state, 'Projects', 'Track project ideas, keep a quick status view, and save small notes without heavy UI.')}

      <section class="dashboard-grid">
        ${renderMetricCard('Visible projects', String(state.projects.length), 'Pulled from the current session-backed API.')}
        ${renderMetricCard('Shell mode', 'Ready', 'The same sidebar will later support more pages.')}
        ${renderMetricCard('Future slot', 'Open', 'Keep this space free for drawing or capture tools.')}
      </section>

      <section class="dashboard-grid">
        <div class="card-span-8 surface">
          <div class="section-header">
            <h2 class="section-title">Project list</h2>
            <p class="section-body">A quiet card grid with enough structure for future thumbnails, attachments, and progress states.</p>
          </div>
          <div class="card-grid">${cards}</div>
        </div>

        <aside class="card-span-4 surface">
          <div class="section-header">
            <h2 class="section-title">Create project</h2>
            <p class="section-body">Minimal form, no clutter.</p>
          </div>
          <form class="stack-form" id="project-form">
            ${renderField('Name', 'name', 'text', 'Weekend scarf')}
            ${renderTextarea('Description', 'description', 'Short project note')}
            ${renderButton('Save project', { variant: 'primary', type: 'submit', block: true })}
          </form>
          ${renderNotice(state.notice, state.noticeType)}
        </aside>
      </section>

      <section class="surface">
        <div class="section-header">
          <h2 class="section-title">Recent projects</h2>
          <p class="section-body">The list updates from the API and stays intentionally light for future design work.</p>
        </div>
        <div class="stacked-list">${cards}</div>
      </section>
    </div>
  `;
}