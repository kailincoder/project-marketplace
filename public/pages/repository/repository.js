import { renderButton, renderChip } from '../../components/buttons/button.js';
import { renderBadge, renderMetricCard, renderYarnCard, renderEmptyState } from '../../components/cards/card.js';
import { renderDashboardHeader } from '../../components/header/header.js';
import { labelFromValue } from '../../shared/utils/html.js';

export function renderRepositoryPage(state) {
  const items = state.yarnItems.filter((item) => {
    const matchesSearch = !state.yarnSearch || `${item.name} ${item.note} ${item.type} ${item.color}`.toLowerCase().includes(state.yarnSearch.toLowerCase());
    const matchesFilter = state.yarnFilter === 'all' || item.weight === state.yarnFilter || item.color === state.yarnFilter || item.type === state.yarnFilter;
    return matchesSearch && matchesFilter;
  });

  const visibleItems = items.length
    ? items.map((item) => renderYarnCard({
      ...item,
      weightLabel: labelFromValue(item.weight),
      colorLabel: labelFromValue(item.color),
      typeLabel: labelFromValue(item.type)
    }, `
      ${renderButton('Add note', { variant: 'secondary' })}
      ${renderButton('Attach to project', { variant: 'ghost' })}
    `)).join('')
    : renderEmptyState('No yarn matches the current filters. Clear the chips or search again.');

  return `
    <div class="page-grid">
      ${renderDashboardHeader(state, 'Yarn repository', 'Browse yarn inventory cards with compact filters and a clean layout ready for capture tools.')}

      <section class="surface">
        <div class="repo-toolbar">
          <label class="field-group">
            <span class="field-label">Search yarn</span>
            <input class="input" name="yarn-search" value="${state.yarnSearch}" placeholder="Search by color, type, or note" />
          </label>

          <div class="filter-row" aria-label="Yarn filters">
            ${renderChip('All', { active: state.yarnFilter === 'all', value: 'all' })}
            ${renderChip('Worsted', { active: state.yarnFilter === 'worsted', value: 'worsted' })}
            ${renderChip('DK', { active: state.yarnFilter === 'dk', value: 'dk' })}
            ${renderChip('Fingering', { active: state.yarnFilter === 'fingering', value: 'fingering' })}
          </div>
        </div>
      </section>

      <section class="dashboard-grid">
        ${renderMetricCard('Visible yarns', String(items.length), 'Filtered locally so the layout stays fast and lightweight.')}
        ${renderMetricCard('Capture state', 'Deferred', 'The shell leaves room for camera or drawing integration later.')}
        ${renderMetricCard('Repository focus', 'Yarn', 'Only inventory and project attachments in this release.')}
      </section>

      <section class="repository-grid">${visibleItems}</section>

      <section class="surface">
        <div class="section-header">
          <h2 class="section-title">Capture notes</h2>
          <p class="section-body">Keep the first pass light. These panels can later host camera, ruler, or quick entry flows.</p>
        </div>
        <div class="card-grid">
          <article class="capture-card">
            <strong>Camera distance</strong>
            <p class="section-body">Use a framed shot for later scale estimation.</p>
          </article>
          <article class="capture-card">
            <strong>Ruler check</strong>
            <p class="section-body">Small verification pass for dimensions and confidence.</p>
          </article>
          <article class="capture-card">
            <strong>Quick capture</strong>
            <p class="section-body">Fast intake path for manual cleanup later.</p>
          </article>
        </div>
      </section>
    </div>
  `;
}