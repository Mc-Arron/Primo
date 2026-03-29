import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';
import { icons } from '../components/icons.js';
import { isAuthenticated } from '../services/auth.js';

export function render() {
  const ctaLink = isAuthenticated() ? '#/dashboard' : '#/signup';

  return `
    ${renderHeader(true)}
    <main>
      <!-- Hero -->
      <section class="hero">
        <div class="hero__inner">
          <div class="hero__content">
            <div class="hero__badge">AI-Powered Research Integrity</div>
            <h1 class="hero__title">
              Detect Bias in<br><span>Research Papers</span><br>Before Publication
            </h1>
            <p class="hero__subtitle">
              Primo uses advanced AI to audit pharmaceutical research, preclinical studies, and clinical trial publications for 7 types of bias — in minutes, not weeks.
            </p>
            <div class="hero__actions">
              <a href="${ctaLink}" class="btn btn--primary btn--lg">Start Free Audit</a>
              <a href="#/pricing" class="btn btn--outline-white btn--lg">View Pricing</a>
            </div>
          </div>
          <div class="hero__visual">
            <svg class="hero__illustration" viewBox="0 0 480 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="40" y="60" width="280" height="320" rx="16" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
              <rect x="70" y="100" width="180" height="12" rx="6" fill="rgba(255,255,255,0.2)"/>
              <rect x="70" y="130" width="220" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
              <rect x="70" y="148" width="200" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
              <rect x="70" y="166" width="160" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
              <rect x="70" y="200" width="220" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
              <rect x="70" y="218" width="190" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
              <!-- Scan line -->
              <rect x="40" y="180" width="280" height="3" fill="rgba(0,180,216,0.6)" rx="1.5">
                <animate attributeName="y" values="60;380;60" dur="4s" repeatCount="indefinite"/>
              </rect>
              <!-- Analysis panel -->
              <rect x="260" y="120" width="200" height="240" rx="12" fill="rgba(0,180,216,0.12)" stroke="rgba(0,180,216,0.3)" stroke-width="1.5"/>
              <circle cx="360" cy="200" r="50" fill="none" stroke="rgba(0,180,216,0.3)" stroke-width="8"/>
              <circle cx="360" cy="200" r="50" fill="none" stroke="#00B4D8" stroke-width="8" stroke-dasharray="220" stroke-dashoffset="80" stroke-linecap="round">
                <animate attributeName="stroke-dashoffset" values="200;80;200" dur="3s" repeatCount="indefinite"/>
              </circle>
              <text x="360" y="206" text-anchor="middle" fill="white" font-size="24" font-weight="bold">64</text>
              <rect x="285" y="280" width="150" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
              <rect x="285" y="280" width="95" height="6" rx="3" fill="#F59E0B"/>
              <rect x="285" y="296" width="150" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
              <rect x="285" y="296" width="45" height="6" rx="3" fill="#10B981"/>
              <rect x="285" y="312" width="150" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
              <rect x="285" y="312" width="120" height="6" rx="3" fill="#EF4444"/>
              <rect x="285" y="328" width="150" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
              <rect x="285" y="328" width="70" height="6" rx="3" fill="#00B4D8"/>
            </svg>
          </div>
        </div>
      </section>

      <!-- Social Proof -->
      <section class="social-proof">
        <div class="social-proof__inner">
          <p class="social-proof__text">Trusted by 200+ research institutions worldwide</p>
          <div class="social-proof__logos">
            <span class="social-proof__logo">Mayo Clinic</span>
            <span class="social-proof__logo">Johns Hopkins</span>
            <span class="social-proof__logo">Karolinska</span>
            <span class="social-proof__logo">NIH</span>
            <span class="social-proof__logo">Pasteur Institute</span>
            <span class="social-proof__logo">Max Planck</span>
          </div>
        </div>
      </section>

      <!-- Problem Stats -->
      <section class="stats">
        <div class="stats__inner">
          <div class="stats__header">
            <h2 class="stats__title">The Research Integrity Crisis</h2>
            <p class="stats__subtitle">Bias in research publications wastes billions in resources and endangers patient safety. Primo helps you catch it early.</p>
          </div>
          <div class="stats__grid">
            <div class="stat-card">
              <div class="stat-card__value">$28B</div>
              <div class="stat-card__label">Annual cost of irreproducible preclinical research in the US alone</div>
            </div>
            <div class="stat-card">
              <div class="stat-card__value">83%</div>
              <div class="stat-card__label">Of retracted papers had detectable bias markers that AI could identify</div>
            </div>
            <div class="stat-card">
              <div class="stat-card__value">40+ hrs</div>
              <div class="stat-card__label">Average time for manual bias review — Primo does it in under 2 minutes</div>
            </div>
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section class="how-it-works">
        <div class="how-it-works__inner">
          <div class="how-it-works__header">
            <h2 class="how-it-works__title">How It Works</h2>
            <p class="how-it-works__subtitle">Three simple steps to audit-ready research</p>
          </div>
          <div class="how-it-works__steps">
            <div class="step-card">
              <div class="step-card__number">1</div>
              <div class="step-card__icon">${icons.upload}</div>
              <h3 class="step-card__title">Upload Your Paper</h3>
              <p class="step-card__desc">Drag and drop your research paper in PDF format. We support manuscripts, preprints, and published articles.</p>
            </div>
            <div class="step-card">
              <div class="step-card__number">2</div>
              <div class="step-card__icon">${icons.brain}</div>
              <h3 class="step-card__title">AI Bias Analysis</h3>
              <p class="step-card__desc">Our models analyze 7 categories of bias including selection, reporting, confirmation, funding, publication, measurement, and statistical manipulation.</p>
            </div>
            <div class="step-card">
              <div class="step-card__number">3</div>
              <div class="step-card__icon">${icons.file}</div>
              <h3 class="step-card__title">Receive Your Report</h3>
              <p class="step-card__desc">Get a detailed audit report with severity scores, evidence excerpts, and actionable recommendations for each bias category.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Bias Categories -->
      <section class="bias-categories">
        <div class="bias-categories__inner">
          <div class="bias-categories__header">
            <h2 class="bias-categories__title">7 Bias Categories Analyzed</h2>
            <p class="bias-categories__subtitle">Comprehensive coverage of the most impactful forms of research bias in pharmaceutical and preclinical studies.</p>
          </div>
          <div class="bias-grid">
            <div class="bias-card">
              <div class="bias-card__icon">${icons.selection}</div>
              <h3 class="bias-card__title">Selection Bias</h3>
              <p class="bias-card__desc">Detects issues with sample selection, randomization, allocation concealment, and population representativeness.</p>
            </div>
            <div class="bias-card">
              <div class="bias-card__icon">${icons.reporting}</div>
              <h3 class="bias-card__title">Reporting Bias</h3>
              <p class="bias-card__desc">Identifies selective outcome reporting, endpoint switching, and omission of negative or inconvenient results.</p>
            </div>
            <div class="bias-card">
              <div class="bias-card__icon">${icons.confirmation}</div>
              <h3 class="bias-card__title">Confirmation Bias</h3>
              <p class="bias-card__desc">Flags hypothesis-confirming language, one-sided literature reviews, and dismissal of contradictory data.</p>
            </div>
            <div class="bias-card">
              <div class="bias-card__icon">${icons.funding}</div>
              <h3 class="bias-card__title">Funding Bias</h3>
              <p class="bias-card__desc">Analyzes sponsor influence on study design, COI disclosures, and comparator selection favoring industry products.</p>
            </div>
            <div class="bias-card">
              <div class="bias-card__icon">${icons.publication}</div>
              <h3 class="bias-card__title">Publication Bias</h3>
              <p class="bias-card__desc">Detects positive-result emphasis, registration timing issues, and suppression of prior negative studies.</p>
            </div>
            <div class="bias-card">
              <div class="bias-card__icon">${icons.measurement}</div>
              <h3 class="bias-card__title">Measurement Bias</h3>
              <p class="bias-card__desc">Evaluates instrument validation, blinding adequacy, endpoint objectivity, and assessment consistency.</p>
            </div>
            <div class="bias-card">
              <div class="bias-card__icon">${icons.statistical}</div>
              <h3 class="bias-card__title">Statistical Manipulation</h3>
              <p class="bias-card__desc">Identifies p-hacking, inappropriate tests, missing corrections for multiple comparisons, and outlier mishandling.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="testimonials">
        <div class="testimonials__inner">
          <div class="testimonials__header">
            <h2 class="testimonials__title">What Researchers Say</h2>
          </div>
          <div class="testimonials__grid">
            <div class="testimonial-card card--elevated">
              <p class="testimonial-card__quote">"Primo caught a subtle selection bias in our Phase III manuscript that three internal reviewers missed. It saved us from a potentially embarrassing post-publication correction."</p>
              <div class="testimonial-card__author">
                <div class="testimonial-card__avatar">SM</div>
                <div>
                  <div class="testimonial-card__name">Dr. Sarah Mitchell</div>
                  <div class="testimonial-card__role">VP of Clinical Research, Meridian Therapeutics</div>
                </div>
              </div>
            </div>
            <div class="testimonial-card card--elevated">
              <p class="testimonial-card__quote">"We integrated Primo into our publication review workflow. Our rejection rate dropped 35% and reviewer feedback on methodological rigor has been overwhelmingly positive."</p>
              <div class="testimonial-card__author">
                <div class="testimonial-card__avatar">JK</div>
                <div>
                  <div class="testimonial-card__name">Dr. James Kowalski</div>
                  <div class="testimonial-card__role">Director, Preclinical Research, BioNova Labs</div>
                </div>
              </div>
            </div>
            <div class="testimonial-card card--elevated">
              <p class="testimonial-card__quote">"As a journal editor, I recommend Primo to all submitting authors. The statistical manipulation detection alone is worth the investment — it flags p-hacking patterns that manual review rarely catches."</p>
              <div class="testimonial-card__author">
                <div class="testimonial-card__avatar">AL</div>
                <div>
                  <div class="testimonial-card__name">Prof. Ana Lucia Ferreira</div>
                  <div class="testimonial-card__role">Editor-in-Chief, Journal of Translational Medicine</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta">
        <div class="cta__inner">
          <h2 class="cta__title">Start Detecting Bias Today</h2>
          <p class="cta__subtitle">Upload your first paper free. No credit card required.</p>
          <div class="cta__actions">
            <a href="${ctaLink}" class="btn btn--primary btn--lg">Start Free Audit</a>
            <a href="#/pricing" class="btn btn--outline-white btn--lg">Compare Plans</a>
          </div>
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
}

export function mount() {
  // No special bindings needed for landing page
}
