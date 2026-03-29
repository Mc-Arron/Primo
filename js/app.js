import { registerRoute, initRouter } from './router.js';
import { getState } from './state.js';
import { logout } from './services/auth.js';

const app = document.getElementById('app');

async function loadPage(modulePath) {
  const module = await import(modulePath);
  app.innerHTML = module.render();
  if (module.mount) module.mount();
}

// Register routes
registerRoute('/', () => loadPage('./pages/landing.js'));
registerRoute('/login', () => loadPage('./pages/login.js'));
registerRoute('/signup', () => loadPage('./pages/signup.js'));
registerRoute('/pricing', () => loadPage('./pages/pricing.js'));
registerRoute('/dashboard', () => loadPage('./pages/dashboard.js'));
registerRoute('/upload', () => loadPage('./pages/upload.js'));
registerRoute('/report/:id', () => loadPage('./pages/report.js'));

// Global logout handler (event delegation)
document.addEventListener('click', (e) => {
  if (e.target.id === 'logout-btn' || e.target.closest('#logout-btn')) {
    e.preventDefault();
    logout();
    window.location.hash = '#/';
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
});

// Start router
initRouter();
