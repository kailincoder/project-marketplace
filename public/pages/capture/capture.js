import { renderDashboardHeader } from '../../components/header/header.js';

export function renderCapturePage(state) {
  return `
    <div class="page-grid">
      ${renderDashboardHeader(state, 'Capture', 'Placeholder space for the phone-first wizard, camera-distance flow, and ruler-based capture.')}

      <section class="surface">
        <div class="card-grid">
          <article class="capture-card">
            <strong>Guided camera</strong>
            <p class="section-body">Frame the yarn first, then confirm only the smallest set of fields.</p>
          </article>
          <article class="capture-card">
            <strong>Ruler scale</strong>
            <p class="section-body">Capture a quick reference so measurement can stay manual in v1.</p>
          </article>
          <article class="capture-card">
            <strong>Quick capture</strong>
            <p class="section-body">Fast intake path for placeholder entries and future drawing hooks.</p>
          </article>
        </div>
      </section>
    </div>
  `;
}