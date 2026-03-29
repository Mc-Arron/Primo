import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';
import { icons } from '../components/icons.js';
import { isAuthenticated } from '../services/auth.js';

const plans = [
  {
    name: 'Starter',
    desc: 'For individual researchers and small labs getting started with bias detection.',
    monthly: 199,
    annual: 159,
    featured: false,
    cta: 'Start Free Trial',
    features: [
      { text: '10 papers per month', included: true },
      { text: '3 bias categories (Selection, Reporting, Statistical)', included: true },
      { text: 'Summary reports', included: true },
      { text: '1 user seat', included: true },
      { text: 'Email support', included: true },
      { text: 'Full 7-category analysis', included: false },
      { text: 'Batch upload', included: false },
      { text: 'API access', included: false },
    ]
  },
  {
    name: 'Professional',
    desc: 'For research teams and labs requiring comprehensive bias detection across all categories.',
    monthly: 599,
    annual: 479,
    featured: true,
    cta: 'Start Free Trial',
    features: [
      { text: '50 papers per month', included: true },
      { text: 'All 7 bias categories', included: true },
      { text: 'Full detailed reports', included: true },
      { text: 'Up to 5 user seats', included: true },
      { text: 'Priority support', included: true },
      { text: 'Batch upload', included: true },
      { text: 'Advanced analytics dashboard', included: true },
      { text: 'API access', included: false },
    ]
  },
  {
    name: 'Enterprise',
    desc: 'For pharmaceutical companies, CROs, and large research institutions needing full-scale solutions.',
    monthly: null,
    annual: null,
    featured: false,
    cta: 'Contact Sales',
    features: [
      { text: 'Unlimited papers', included: true },
      { text: 'All 7 categories + custom models', included: true },
      { text: 'Full reports + compliance exports', included: true },
      { text: 'Unlimited user seats', included: true },
      { text: 'Dedicated Customer Success Manager', included: true },
      { text: 'Batch upload + API access', included: true },
      { text: 'SSO / SAML integration', included: true },
      { text: 'Audit trail & GxP compliance', included: true },
    ]
  }
];

const faqs = [
  { q: 'How does the free trial work?', a: 'You get 14 days of full Professional-tier access with no credit card required. Upload up to 10 papers during the trial. At the end, choose a plan or your account will downgrade to a limited free tier.' },
  { q: 'Can Primo detect bias in non-English papers?', a: 'Currently, Primo supports papers in English, Spanish, French, German, and Portuguese. We are actively expanding language support and plan to add Mandarin and Japanese in Q3 2026.' },
  { q: 'How accurate is the AI bias detection?', a: 'Our models have been validated against 10,000+ expert-reviewed papers with 94% agreement on bias classification. We continuously improve our models with feedback from peer reviewers and biostatisticians.' },
  { q: 'Is my research data secure?', a: 'Absolutely. We are SOC 2 Type II certified, GDPR compliant, and HIPAA-ready. All papers are encrypted at rest and in transit. We never share your data with third parties or use it for model training without explicit consent.' },
  { q: 'Can I integrate Primo into our existing workflow?', a: 'Yes. Professional and Enterprise plans include API access. We also offer direct integrations with manuscript management systems like ScholarOne, Editorial Manager, and Open Journal Systems.' },
  { q: 'Do you offer academic discounts?', a: 'Yes! We offer 40% discounts for accredited academic institutions and non-profit research organizations. Contact our sales team with your institutional email for verification.' },
];

export function render() {
  const ctaLink = isAuthenticated() ? '#/dashboard' : '#/signup';

  return `
    ${renderHeader()}
    <div class="pricing-page">
      <div class="pricing-page__inner">
        <div class="pricing-page__header">
          <h1 class="pricing-page__title">Simple, Transparent Pricing</h1>
          <p class="pricing-page__subtitle">Choose the plan that fits your research workflow. All plans include a 14-day free trial.</p>
          <div class="pricing-toggle">
            <span class="pricing-toggle__label pricing-toggle__label--active" id="toggle-monthly">Monthly</span>
            <div class="toggle" id="pricing-toggle">
              <div class="toggle__track" id="toggle-track">
                <div class="toggle__thumb"></div>
              </div>
            </div>
            <span class="pricing-toggle__label" id="toggle-annual">Annual</span>
            <span class="pricing-toggle__save">Save 20%</span>
          </div>
        </div>

        <div class="pricing-grid" id="pricing-grid">
          ${plans.map(plan => `
            <div class="pricing-card ${plan.featured ? 'pricing-card--featured' : ''}">
              ${plan.featured ? '<div class="pricing-card__popular">Most Popular</div>' : ''}
              <h3 class="pricing-card__name">${plan.name}</h3>
              <p class="pricing-card__desc">${plan.desc}</p>
              <div class="pricing-card__price">
                ${plan.monthly
                  ? `<span class="pricing-card__amount" data-monthly="${plan.monthly}" data-annual="${plan.annual}">$${plan.monthly}</span>
                     <span class="pricing-card__period">/month</span>`
                  : '<span class="pricing-card__amount">Custom</span>'
                }
              </div>
              <a href="${plan.cta === 'Contact Sales' ? 'mailto:sales@primo-research.com?subject=Enterprise%20Inquiry' : ctaLink}"
                 class="btn ${plan.featured ? 'btn--primary' : 'btn--outline'} pricing-card__cta">
                ${plan.cta}
              </a>
              <ul class="pricing-card__features">
                ${plan.features.map(f => `
                  <li class="pricing-feature">
                    <span class="pricing-feature__icon ${f.included ? 'pricing-feature__icon--check' : 'pricing-feature__icon--x'}">
                      ${f.included ? icons.check : icons.x}
                    </span>
                    <span${!f.included ? ' style="color:var(--color-gray-400)"' : ''}>${f.text}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

        <!-- FAQ -->
        <div class="pricing-faq">
          <h2 class="pricing-faq__title">Frequently Asked Questions</h2>
          ${faqs.map((faq, i) => `
            <div class="pricing-faq__item">
              <button class="pricing-faq__question" data-faq="${i}">
                ${faq.q}
                <span style="flex-shrink:0">${icons.chevronDown}</span>
              </button>
              <div class="pricing-faq__answer" id="faq-${i}">${faq.a}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
    ${renderFooter()}
  `;
}

export function mount() {
  let isAnnual = false;
  const track = document.getElementById('toggle-track');
  const monthlyLabel = document.getElementById('toggle-monthly');
  const annualLabel = document.getElementById('toggle-annual');

  document.getElementById('pricing-toggle')?.addEventListener('click', () => {
    isAnnual = !isAnnual;
    track.classList.toggle('toggle__track--active', isAnnual);
    monthlyLabel.classList.toggle('pricing-toggle__label--active', !isAnnual);
    annualLabel.classList.toggle('pricing-toggle__label--active', isAnnual);

    document.querySelectorAll('.pricing-card__amount[data-monthly]').forEach(el => {
      const price = isAnnual ? el.dataset.annual : el.dataset.monthly;
      el.textContent = '$' + price;
    });
  });

  // FAQ toggles
  document.querySelectorAll('[data-faq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.faq;
      const answer = document.getElementById('faq-' + id);
      answer.classList.toggle('pricing-faq__answer--open');
    });
  });
}
