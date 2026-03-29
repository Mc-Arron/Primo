import { renderHeader } from '../components/header.js';
import { icons } from '../components/icons.js';
import { requireAuth } from '../services/auth.js';
import { addPaper, updatePaper } from '../services/papers.js';
import { runAnalysis, PROCESSING_STEPS } from '../services/analysis.js';
import { formatFileSize } from '../utils/format.js';
import { showToast } from '../components/toast.js';
import { navigate } from '../router.js';

export function render() {
  if (!requireAuth()) return '';

  return `
    ${renderHeader()}
    <div class="upload-page">
      <div class="upload-page__inner">
        <h1 class="upload-page__title">Upload Research Paper</h1>
        <p class="upload-page__subtitle">Upload your paper for AI-powered bias detection analysis. We accept PDF files up to 50MB.</p>

        <div class="upload-page__dropzone">
          <div class="dropzone" id="dropzone">
            <div class="dropzone__icon">${icons.upload}</div>
            <p class="dropzone__text">Drag & drop your PDF here</p>
            <p class="dropzone__hint">or click to browse files</p>
            <input type="file" id="file-input" accept=".pdf" style="display:none">
          </div>
          <div id="file-info" style="display:none"></div>
        </div>

        <div class="upload-meta" id="meta-form" style="display:none">
          <h3 class="upload-meta__title">Paper Details</h3>
          <form id="upload-form">
            <div class="form-group">
              <label class="form-label" for="title">Paper Title</label>
              <input class="form-input" type="text" id="title" name="title" placeholder="Enter the paper title" required>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="authors">Authors</label>
                <input class="form-input" type="text" id="authors" name="authors" placeholder="Smith J, Chen L, et al.">
              </div>
              <div class="form-group">
                <label class="form-label" for="journal">Journal</label>
                <input class="form-input" type="text" id="journal" name="journal" placeholder="Nature Medicine">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="year">Publication Year</label>
                <input class="form-input" type="number" id="year" name="year" placeholder="2025" min="1990" max="2026">
              </div>
              <div class="form-group">
                <label class="form-label" for="area">Research Area</label>
                <select class="form-select" id="area" name="area">
                  <option value="oncology">Oncology</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="neurology">Neurology</option>
                  <option value="immunology">Immunology</option>
                  <option value="pharmacology">Pharmacology</option>
                  <option value="endocrinology">Endocrinology</option>
                  <option value="infectious_disease">Infectious Disease</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div class="upload-actions">
              <a href="#/dashboard" class="btn btn--ghost">Cancel</a>
              <button type="submit" class="btn btn--primary" id="submit-btn" disabled>Run Bias Analysis</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Processing overlay -->
    <div class="processing-overlay" id="processing-overlay" style="display:none">
      <div class="processing-card">
        <div class="processing-card__icon">${icons.brain}</div>
        <h3 class="processing-card__title">Analyzing Your Paper</h3>
        <p class="processing-card__step" id="processing-step">Initializing...</p>
        <div class="progress processing-card__progress">
          <div class="progress__bar" id="progress-bar" style="width:0%"></div>
        </div>
        <div class="processing-card__percent" id="progress-percent">0%</div>
      </div>
    </div>
  `;
}

export function mount() {
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');
  const fileInfo = document.getElementById('file-info');
  const metaForm = document.getElementById('meta-form');
  const uploadForm = document.getElementById('upload-form');
  const submitBtn = document.getElementById('submit-btn');
  let selectedFile = null;

  function showFile(file) {
    selectedFile = file;
    fileInfo.style.display = 'block';
    fileInfo.innerHTML = `
      <div class="upload-file-info">
        <div class="upload-file-info__icon">${icons.file}</div>
        <div>
          <div class="upload-file-info__name">${file.name}</div>
          <div class="upload-file-info__size">${formatFileSize(file.size)}</div>
        </div>
        <button class="upload-file-info__remove" id="remove-file">&times;</button>
      </div>
    `;
    metaForm.style.display = 'block';
    submitBtn.disabled = false;

    // Auto-fill title from filename
    const titleInput = document.getElementById('title');
    if (!titleInput.value) {
      titleInput.value = file.name.replace(/\.pdf$/i, '').replace(/[-_]/g, ' ');
    }

    document.getElementById('remove-file').addEventListener('click', () => {
      selectedFile = null;
      fileInfo.style.display = 'none';
      metaForm.style.display = 'none';
      submitBtn.disabled = true;
      dropzone.classList.remove('dropzone--active');
    });
  }

  dropzone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    if (e.target.files[0]) showFile(e.target.files[0]);
  });

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dropzone--active');
  });
  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dropzone--active');
  });
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dropzone--active');
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      showFile(file);
    } else {
      showToast('Please upload a PDF file.', 'error');
    }
  });

  uploadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const paper = addPaper({
      title: uploadForm.title.value,
      authors: uploadForm.authors.value,
      journal: uploadForm.journal.value,
      year: uploadForm.year.value,
      area: uploadForm.area.value,
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
    });

    // Show processing overlay
    const overlay = document.getElementById('processing-overlay');
    const stepEl = document.getElementById('processing-step');
    const barEl = document.getElementById('progress-bar');
    const percentEl = document.getElementById('progress-percent');
    overlay.style.display = 'flex';

    let currentStep = 0;
    let currentProgress = 0;

    function runStep() {
      if (currentStep >= PROCESSING_STEPS.length) {
        // Analysis complete
        const result = runAnalysis(paper);
        updatePaper(paper.id, { status: 'complete', analysisResult: result });
        showToast('Bias analysis complete!', 'success');
        navigate('/report/' + paper.id);
        return;
      }

      const step = PROCESSING_STEPS[currentStep];
      stepEl.textContent = step.label;

      const targetProgress = step.target;
      const increment = (targetProgress - currentProgress) / (step.duration / 50);

      const interval = setInterval(() => {
        currentProgress = Math.min(currentProgress + increment, targetProgress);
        barEl.style.width = currentProgress + '%';
        percentEl.textContent = Math.round(currentProgress) + '%';

        if (currentProgress >= targetProgress) {
          clearInterval(interval);
          currentStep++;
          setTimeout(runStep, 200);
        }
      }, 50);
    }

    runStep();
  });
}
