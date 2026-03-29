import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';
import { icons } from '../components/icons.js';
import { requireAuth } from '../services/auth.js';
import { getPaper } from '../services/papers.js';
import { formatDate, getSeverity, getSeverityLabel } from '../utils/format.js';
import { showToast } from '../components/toast.js';

function scoreColor(score) {
  if (score <= 25) return 'var(--color-success)';
  if (score <= 50) return 'var(--color-warning)';
  if (score <= 75) return 'var(--color-danger)';
  return 'var(--color-critical)';
}

function renderScoreRing(score, size = 160) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = scoreColor(score);

  return `
    <div class="score-ring" style="width:${size}px;height:${size}px">
      <svg class="score-ring__svg" width="${size}" height="${size}">
        <circle class="score-ring__bg" cx="${size/2}" cy="${size/2}" r="${radius}" stroke-width="10"/>
        <circle class="score-ring__fill" cx="${size/2}" cy="${size/2}" r="${radius}" stroke-width="10"
          stroke="${color}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/>
      </svg>
      <span class="score-ring__value">${score}</span>
    </div>
  `;
}

function renderCategoryMeter(score) {
  const severity = getSeverity(score);
  return `
    <div class="meter" style="flex:1">
      <div class="meter__fill meter__fill--${severity}" style="width:${score}%"></div>
    </div>
  `;
}

const categoryBgColors = {
  selection: 'var(--color-teal-bg)',
  reporting: 'rgba(99, 102, 241, 0.1)',
  confirmation: 'rgba(16, 185, 129, 0.1)',
  funding: 'rgba(245, 158, 11, 0.1)',
  publication: 'rgba(168, 85, 247, 0.1)',
  measurement: 'rgba(236, 72, 153, 0.1)',
  statistical: 'rgba(239, 68, 68, 0.1)',
};

export function render() {
  if (!requireAuth()) return '';

  const hash = window.location.hash;
  const id = hash.split('/').pop();
  const paper = getPaper(id);

  if (!paper || !paper.analysisResult) {
    return `
      ${renderHeader()}
      <div class="report-page">
        <div class="report-page__inner">
          <div class="empty-state card" style="margin-top:var(--space-8)">
            <div class="empty-state__icon">${icons.file}</div>
            <h3 class="empty-state__title">Report not found</h3>
            <p class="empty-state__desc">This paper may still be processing or doesn't exist.</p>
            <a href="#/dashboard" class="btn btn--primary">Back to Dashboard</a>
          </div>
        </div>
      </div>
    `;
  }

  const r = paper.analysisResult;
  const severity = getSeverity(r.overallScore);

  return `
    ${renderHeader()}
    <div class="report-page">
      <div class="report-page__inner">
        <!-- Header -->
        <div class="report-header">
          <div>
            <a href="#/dashboard" class="report-header__back">${icons.arrowLeft} Back to Dashboard</a>
            <h1 class="report-header__title">${paper.title}</h1>
            <div class="report-header__meta">
              <span>${paper.authors || 'Unknown authors'}</span>
              <span>&middot;</span>
              <span>${paper.journal || 'Unpublished'}</span>
              <span>&middot;</span>
              <span>Analyzed ${formatDate(r.analyzedAt)}</span>
            </div>
            <span class="badge badge--${severity}" style="font-size:var(--font-size-sm);padding:var(--space-2) var(--space-4)">
              ${getSeverityLabel(r.overallScore)}
            </span>
          </div>
          <div class="report-header__actions no-print">
            <button class="btn btn--outline btn--sm" id="print-btn">${icons.download} Download PDF</button>
            <button class="btn btn--ghost btn--sm" id="share-btn">${icons.share} Share</button>
          </div>
        </div>

        <!-- Executive Summary -->
        <div class="report-summary">
          <h2 class="report-summary__title">${icons.file} Executive Summary</h2>
          <p class="report-summary__text">${r.summary}</p>
        </div>

        <!-- Score Overview -->
        <div class="report-score-overview">
          <div class="report-score-card">
            ${renderScoreRing(r.overallScore)}
            <div class="report-score-card__label">Overall Bias Risk Score</div>
            <div class="report-score-card__severity">
              <span class="badge badge--${severity}">${getSeverityLabel(r.overallScore)}</span>
            </div>
          </div>
          <div class="report-categories">
            <h3 class="report-categories__title">Bias Category Breakdown</h3>
            ${r.categories.map(cat => `
              <div class="report-category" data-category="${cat.id}">
                <button class="report-category__header" data-toggle="${cat.id}">
                  <div class="report-category__icon" style="background:${categoryBgColors[cat.id] || 'var(--color-gray-100)'}">
                    ${icons[cat.icon] || ''}
                  </div>
                  <div class="report-category__info">
                    <div class="report-category__name">${cat.name}</div>
                    <div class="report-category__meter">
                      ${renderCategoryMeter(cat.score)}
                      <span class="report-category__score" style="color:${scoreColor(cat.score)}">${cat.score}</span>
                      <span class="report-category__badge">
                        <span class="badge badge--${getSeverity(cat.score)}">${getSeverityLabel(cat.score)}</span>
                      </span>
                    </div>
                  </div>
                  <span class="report-category__chevron">${icons.chevronDown}</span>
                </button>
                <div class="report-category__details" id="details-${cat.id}">
                  ${cat.findings.map(f => `
                    <div class="report-finding">
                      <div class="report-finding__label">Finding</div>
                      <div class="report-finding__text">${f.detected}</div>
                      <div class="report-finding__evidence">${f.evidence}</div>
                    </div>
                    <div class="report-finding" style="background:var(--color-teal-bg)">
                      <div class="report-finding__label">Recommendation</div>
                      <div class="report-finding__text">${f.recommendation}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Methodology Assessment -->
        <div class="report-methodology">
          <h2 class="report-methodology__title">Methodology Assessment</h2>
          ${r.methodology.map(m => `
            <div class="methodology-item">
              <span class="methodology-item__label">${m.label}</span>
              <span class="methodology-item__status methodology-item__status--${m.status}">
                ${m.status === 'pass' ? 'PASS' : m.status === 'flag' ? 'FLAG' : m.status === 'fail' ? 'FAIL' : 'N/A'}
              </span>
            </div>
          `).join('')}
        </div>

        <!-- Recommendations -->
        <div class="report-recommendations">
          <h2 class="report-recommendations__title">Prioritized Recommendations</h2>
          ${r.recommendations.map(rec => `
            <div class="recommendation recommendation--${rec.priority}">
              <span class="recommendation__priority">${rec.priority}</span>
              <span class="recommendation__text"><strong>${rec.category}:</strong> ${rec.text}</span>
            </div>
          `).join('')}
          ${r.recommendations.length === 0 ? '<p style="color:var(--color-gray-500);font-size:var(--font-size-sm)">No significant issues detected. Well done!</p>' : ''}
        </div>
      </div>
    </div>
    ${renderFooter()}
  `;
}

export function mount() {
  // Accordion toggle
  document.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggle;
      const details = document.getElementById('details-' + id);
      const isOpen = details.classList.contains('report-category__details--open');
      // Close all
      document.querySelectorAll('.report-category__details').forEach(d => d.classList.remove('report-category__details--open'));
      document.querySelectorAll('.report-category__header').forEach(h => h.classList.remove('report-category__header--open'));
      // Toggle current
      if (!isOpen) {
        details.classList.add('report-category__details--open');
        btn.classList.add('report-category__header--open');
      }
    });
  });

  // Print
  document.getElementById('print-btn')?.addEventListener('click', () => window.print());

  // Share
  document.getElementById('share-btn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      showToast('Report link copied to clipboard!', 'success');
    }).catch(() => {
      showToast('Copy this URL to share: ' + window.location.href, 'info');
    });
  });
}
