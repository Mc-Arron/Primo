import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';
import { icons } from '../components/icons.js';
import { requireAuth } from '../services/auth.js';
import { getPapers, deletePaper, getStats } from '../services/papers.js';
import { formatDate } from '../utils/format.js';
import { getSeverity, getSeverityLabel } from '../utils/format.js';
import { showToast } from '../components/toast.js';
import { getState } from '../state.js';

export function render() {
  if (!requireAuth()) return '';
  const user = getState('user');
  const papers = getPapers();
  const stats = getStats();

  return `
    ${renderHeader()}
    <div class="dashboard">
      <div class="dashboard__inner">
        <div class="dashboard__header">
          <div>
            <h1 class="dashboard__welcome">Welcome, ${user.name}</h1>
            <p class="dashboard__welcome-sub">Here's your research bias audit overview</p>
          </div>
          <a href="#/upload" class="btn btn--primary">
            ${icons.upload} Upload New Paper
          </a>
        </div>

        <!-- Stats -->
        <div class="dashboard__stats">
          <div class="dashboard__stat-card">
            <div class="dashboard__stat-icon dashboard__stat-icon--papers">${icons.papers}</div>
            <div class="dashboard__stat-value">${stats.totalPapers}</div>
            <div class="dashboard__stat-label">Total Papers</div>
          </div>
          <div class="dashboard__stat-card">
            <div class="dashboard__stat-icon dashboard__stat-icon--audits">${icons.audits}</div>
            <div class="dashboard__stat-value">${stats.auditsCompleted}</div>
            <div class="dashboard__stat-label">Audits Completed</div>
          </div>
          <div class="dashboard__stat-card">
            <div class="dashboard__stat-icon dashboard__stat-icon--score">${icons.score}</div>
            <div class="dashboard__stat-value">${stats.averageScore}<span style="font-size:var(--font-size-lg)">/100</span></div>
            <div class="dashboard__stat-label">Average Bias Score</div>
          </div>
          <div class="dashboard__stat-card">
            <div class="dashboard__stat-icon dashboard__stat-icon--flagged">${icons.flagged}</div>
            <div class="dashboard__stat-value">${stats.flaggedPapers}</div>
            <div class="dashboard__stat-label">Papers Flagged (Critical)</div>
          </div>
        </div>

        <!-- Papers Table -->
        <div class="dashboard__section-header">
          <h2 class="dashboard__section-title">Your Papers</h2>
        </div>

        ${papers.length === 0 ? `
          <div class="empty-state card">
            <div class="empty-state__icon">${icons.file}</div>
            <h3 class="empty-state__title">No papers uploaded yet</h3>
            <p class="empty-state__desc">Upload your first research paper to receive an AI-powered bias detection audit.</p>
            <a href="#/upload" class="btn btn--primary">Upload Your First Paper</a>
          </div>
        ` : `
          <div class="table-container">
            <table class="table">
              <thead>
                <tr>
                  <th>Paper Title</th>
                  <th>Upload Date</th>
                  <th>Status</th>
                  <th>Bias Score</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${papers.map(p => {
                  const score = p.analysisResult?.overallScore;
                  const severity = score != null ? getSeverity(score) : null;
                  return `
                    <tr>
                      <td>
                        <div class="paper-row__title">${p.title}</div>
                        <div class="paper-row__meta">${p.authors || 'Unknown authors'} &middot; ${p.area || 'General'}</div>
                      </td>
                      <td>${formatDate(p.uploadDate)}</td>
                      <td>
                        ${p.status === 'complete'
                          ? '<span class="badge badge--low">Complete</span>'
                          : p.status === 'processing'
                          ? '<span class="badge badge--processing">Processing</span>'
                          : '<span class="badge badge--high">Failed</span>'
                        }
                      </td>
                      <td>
                        ${score != null
                          ? `<span class="badge badge--${severity}">${score}/100 &middot; ${getSeverityLabel(score)}</span>`
                          : '<span style="color:var(--color-gray-400)">—</span>'
                        }
                      </td>
                      <td>
                        <div class="paper-row__actions">
                          ${p.status === 'complete'
                            ? `<a href="#/report/${p.id}" class="btn btn--ghost btn--sm">${icons.eye} View</a>`
                            : ''
                          }
                          <button class="btn btn--ghost btn--sm delete-paper-btn" data-id="${p.id}">${icons.trash}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
    ${renderFooter()}
  `;
}

export function mount() {
  document.querySelectorAll('.delete-paper-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (confirm('Delete this paper and its audit report?')) {
        deletePaper(id);
        showToast('Paper deleted.', 'info');
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
    });
  });
}
