import { renderAuthHero } from '../../components/hero/hero.js';
import { renderButton } from '../../components/buttons/button.js';
import { renderField, renderNotice } from '../../components/forms/form.js';

export function renderLoginPage(state) {
  const isLogin = state.authMode === 'login';

  return `
    <div class="auth-grid">
      <div class="auth-layout">
        ${renderAuthHero()}

        <section class="panel auth-card">
          <div class="tab-row" role="tablist" aria-label="Authentication mode">
            ${renderButton('Login', { variant: 'secondary', active: isLogin, action: 'set-auth-mode', value: 'login' })}
            ${renderButton('Register', { variant: 'secondary', active: !isLogin, action: 'set-auth-mode', value: 'register' })}
          </div>

          <div class="page-header">
            <span class="eyebrow">${isLogin ? 'Welcome back' : 'Create account'}</span>
            <h1>${isLogin ? 'Login' : 'Register'}</h1>
            <p class="page-subtitle">Use a username and password. The dashboard opens after the session is created.</p>
          </div>

          <form class="auth-form" id="auth-form">
            ${renderField('Username', 'username', 'text', 'kailin')}
            ${renderField('Password', 'password', 'password', 'Your password')}
            ${renderButton(isLogin ? 'Login to dashboard' : 'Create account', { variant: 'primary', type: 'submit', block: true })}
            ${renderNotice(state.notice, state.noticeType, 'auth-status')}
          </form>
        </section>
      </div>
    </div>
  `;
}