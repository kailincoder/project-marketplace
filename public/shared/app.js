import { state } from './state.js';
import { api } from './utils/api.js';
import { formDataToObject } from './utils/html.js';
import { renderLoginPage } from '../pages/login/login.js';
import { renderDashboardShell } from '../pages/dashboard/dashboard.js';
import { renderProjectsPage } from '../pages/projects/projects.js';
import { renderRepositoryPage } from '../pages/repository/repository.js';
import { renderCapturePage } from '../pages/capture/capture.js';

const appRoot = document.getElementById('app');

function reportError(error) {
  const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  const stack = error instanceof Error && error.stack ? error.stack : message;

  if (typeof window !== 'undefined') {
    window.__frontendError = stack;
  }

  if (appRoot) {
    appRoot.innerHTML = `
      <div class="app-shell">
        <section class="surface">
          <span class="eyebrow">Frontend error</span>
          <h1>Module render failed</h1>
          <pre class="helper-copy" style="white-space: pre-wrap; margin: 0;">${stack}</pre>
        </section>
      </div>
    `;
  }
}

function setNotice(message, type = 'success') {
  state.notice = message;
  state.noticeType = type;
  render();
}

function clearNotice() {
  state.notice = '';
  state.noticeType = 'success';
}

function renderCurrentPage() {
  if (state.page === 'projects') {
    return renderProjectsPage(state);
  }

  if (state.page === 'repository') {
    return renderRepositoryPage(state);
  }

  return renderCapturePage(state);
}

function captureFocus() {
  const active = document.activeElement;
  if (!appRoot || !active || !appRoot.contains(active)) {
    return null;
  }

  if (active.tagName !== 'INPUT' && active.tagName !== 'TEXTAREA') {
    return null;
  }

  const name = active.getAttribute('name');
  if (!name) {
    return null;
  }

  return { name, selectionStart: active.selectionStart, selectionEnd: active.selectionEnd };
}

function restoreFocus(snapshot) {
  if (!snapshot) {
    return;
  }

  const el = appRoot.querySelector(`[name="${snapshot.name}"]`);
  if (!el) {
    return;
  }

  el.focus();
  if (typeof el.setSelectionRange === 'function') {
    try {
      el.setSelectionRange(snapshot.selectionStart, snapshot.selectionEnd);
    } catch (error) {
      // Some input types (e.g. number) don't support selection ranges.
    }
  }
}

function render() {
  try {
    if (!appRoot) {
      return;
    }

    const focusSnapshot = captureFocus();

    appRoot.innerHTML = state.user
      ? renderDashboardShell(state, renderCurrentPage())
      : renderLoginPage(state);

    bindEvents();
    restoreFocus(focusSnapshot);
  } catch (error) {
    reportError(error);
  }
}

function bindEvents() {
  const authForm = document.getElementById('auth-form');
  if (authForm) {
    authForm.addEventListener('submit', handleAuthSubmit);
  }

  const projectForm = document.getElementById('project-form');
  if (projectForm) {
    projectForm.addEventListener('submit', handleProjectSubmit);
  }

  document.querySelectorAll('[data-action="set-auth-mode"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.authMode = button.dataset.value || 'login';
      clearNotice();
      render();
    });
  });

  document.querySelectorAll('[data-action="navigate"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.page = button.dataset.value || 'projects';
      clearNotice();
      render();
    });
  });

  document.querySelectorAll('[data-action="logout"]').forEach((button) => {
    button.addEventListener('click', handleLogout);
  });

  document.querySelectorAll('[data-action="filter"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.yarnFilter = button.dataset.value || 'all';
      render();
    });
  });

  const search = document.querySelector('input[name="yarn-search"]');
  if (search) {
    search.addEventListener('input', (event) => {
      state.yarnSearch = event.target.value;
      render();
    });
  }
}

async function checkAuth() {
  try {
    const response = await api('/api/auth/me', { method: 'GET' });
    if (!response.ok) {
      state.user = null;
      render();
      return;
    }

    state.user = await response.json();
    state.page = 'projects';
    clearNotice();
    await loadProjects();
    render();
  } catch (error) {
    state.user = null;
    render();
  }
}

async function loadProjects() {
  state.loadingProjects = true;
  try {
    const response = await api('/api/projects', { method: 'GET' });
    if (!response.ok) {
      state.projects = [];
      return;
    }

    state.projects = await response.json();
  } catch (error) {
    state.projects = [];
  } finally {
    state.loadingProjects = false;
  }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  clearNotice();

  const payload = formDataToObject(event.target);
  const endpoint = state.authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
  const response = await api(endpoint, {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  if (!response.ok) {
    setNotice(result.error || 'Authentication failed', 'error');
    return;
  }

  state.user = result;
  state.page = 'projects';
  await loadProjects();
  setNotice(`Signed in as ${result.username}`);
}

async function handleLogout() {
  await api('/api/auth/logout', { method: 'POST' });
  state.user = null;
  state.page = 'projects';
  state.notice = '';
  render();
}

async function handleProjectSubmit(event) {
  event.preventDefault();
  clearNotice();

  const payload = formDataToObject(event.target);
  const response = await api('/api/projects', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  if (!response.ok) {
    setNotice(result.error || 'Project could not be saved', 'error');
    return;
  }

  event.target.reset();
  await loadProjects();
  setNotice(`Project saved: ${result.name}`);
}

render();
checkAuth();