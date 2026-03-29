import { getState, setState } from '../state.js';
import { generateId } from '../utils/format.js';

export function getPapers() {
  return getState('papers') || [];
}

export function getPaper(id) {
  return getPapers().find(p => p.id === id);
}

export function addPaper(paper) {
  const papers = getPapers();
  const newPaper = {
    id: generateId(),
    ...paper,
    uploadDate: new Date().toISOString(),
    status: 'processing'
  };
  papers.unshift(newPaper);
  setState('papers', papers);
  return newPaper;
}

export function updatePaper(id, updates) {
  const papers = getPapers();
  const index = papers.findIndex(p => p.id === id);
  if (index !== -1) {
    papers[index] = { ...papers[index], ...updates };
    setState('papers', papers);
    return papers[index];
  }
  return null;
}

export function deletePaper(id) {
  const papers = getPapers().filter(p => p.id !== id);
  setState('papers', papers);
}

export function getStats() {
  const papers = getPapers();
  const completed = papers.filter(p => p.status === 'complete');
  const scores = completed.map(p => p.analysisResult?.overallScore ?? 0);
  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const flagged = completed.filter(p => (p.analysisResult?.overallScore ?? 0) > 75).length;

  return {
    totalPapers: papers.length,
    auditsCompleted: completed.length,
    averageScore: avgScore,
    flaggedPapers: flagged
  };
}
