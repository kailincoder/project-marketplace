export function renderAuthHero() {
  return `
    <section class="panel hero-copy">
      <div class="brand-mark"><span class="brand-dot"></span> Project Marketplace</div>
      <div class="hero-details">
        <span class="eyebrow">Light workspace</span>
        <h1>Sign in once, then keep projects and yarn organized in one calm place.</h1>
        <p>Built as a thin shell with reusable cards, simple navigation, and room for future drawing or capture tools.</p>
      </div>
      <div class="hero-points">
        <div class="detail-card">
          <strong>Login and register</strong>
          <span class="muted">Simple auth box with a clean handoff into the app shell.</span>
        </div>
        <div class="detail-card">
          <strong>Sidebar dashboard</strong>
          <span class="muted">Switch between projects and yarn repo views without leaving the layout.</span>
        </div>
        <div class="detail-card">
          <strong>Future drawing ready</strong>
          <span class="muted">Keep the interface light so sketch, camera, or capture steps can slot in later.</span>
        </div>
      </div>
    </section>
  `;
}