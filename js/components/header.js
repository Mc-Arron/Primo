import { getState } from '../state.js';
import { navigate } from '../router.js';
import { icons } from './icons.js';

export function renderHeader(transparent = false) {
  const user = getState('user');
  return `
    <header class="site-header ${transparent ? 'site-header--transparent' : ''}">
      <div class="header__inner">
        <a href="#/" class="header__logo">
          ${icons.logo}
          <span class="header__logo-text">Primo</span>
        </a>
        <nav class="header__nav">
          ${user ? `
            <a href="#/dashboard" class="header__nav-link">Dashboard</a>
            <a href="#/upload" class="header__nav-link">Upload Paper</a>
            <a href="#/pricing" class="header__nav-link">Pricing</a>
          ` : `
            <a href="#/" class="header__nav-link">Home</a>
            <a href="#/pricing" class="header__nav-link">Pricing</a>
          `}
        </nav>
        <div class="header__actions">
          ${user ? `
            <span class="header__nav-link" style="cursor:default">${user.name}</span>
            <button class="btn btn--ghost btn--sm" id="logout-btn">Log out</button>
          ` : `
            <a href="#/login" class="btn btn--ghost btn--sm">Log in</a>
            <a href="#/signup" class="btn btn--primary btn--sm">Start Free Trial</a>
          `}
        </div>
        <button class="header__menu-btn" id="mobile-menu-btn" aria-label="Menu">
          ${icons.menu}
        </button>
      </div>
    </header>
  `;
}

export function bindHeader() {
  // Logout handled via event delegation in app.js
}
