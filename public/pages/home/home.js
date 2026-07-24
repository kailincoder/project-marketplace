import { renderAuthHero } from '../../components/hero/hero.js';
import { renderButton } from '../../components/buttons/button.js';

export function renderHomePage() {
  return `
    <div class="auth-grid">
      <div class="auth-layout">
        ${renderAuthHero()}
        <section class="panel auth-card">
          <div class="page-header">
            <span class="eyebrow">Welcome</span>
            <h1>Home</h1>
            <p class="page-subtitle">Start here, then move into login.</p>
          </div>
          ${renderButton('Go to login', { variant: 'primary', block: true })}
        </section>
      </div>
    </div>
  `;
}