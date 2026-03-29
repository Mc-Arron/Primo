import { icons } from './icons.js';

export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer__inner">
        <div class="footer__grid">
          <div>
            <a href="#/" class="header__logo" style="margin-bottom:var(--space-4);display:inline-flex">
              ${icons.logoWhite}
              <span class="header__logo-text" style="color:var(--color-white)">Primo</span>
            </a>
            <p class="footer__brand-desc">
              AI-powered bias detection for pharmaceutical research, preclinical studies, and clinical trial publications. Ensuring scientific integrity at scale.
            </p>
          </div>
          <div>
            <h4 class="footer__heading">Product</h4>
            <ul class="footer__links">
              <li><a href="#/pricing" class="footer__link">Pricing</a></li>
              <li><a href="#/" class="footer__link">How It Works</a></li>
              <li><a href="#/" class="footer__link">API Documentation</a></li>
              <li><a href="#/" class="footer__link">Integrations</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer__heading">Resources</h4>
            <ul class="footer__links">
              <li><a href="#/" class="footer__link">Blog</a></li>
              <li><a href="#/" class="footer__link">Case Studies</a></li>
              <li><a href="#/" class="footer__link">Research Papers</a></li>
              <li><a href="#/" class="footer__link">Bias Detection Guide</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer__heading">Company</h4>
            <ul class="footer__links">
              <li><a href="#/" class="footer__link">About Us</a></li>
              <li><a href="#/" class="footer__link">Careers</a></li>
              <li><a href="#/" class="footer__link">Contact</a></li>
              <li><a href="#/" class="footer__link">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>&copy; 2026 Primo. All rights reserved.</span>
          <span>SOC 2 Type II Certified &middot; GDPR Compliant &middot; HIPAA Ready</span>
        </div>
      </div>
    </footer>
  `;
}
