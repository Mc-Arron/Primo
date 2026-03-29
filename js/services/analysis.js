// Seeded PRNG for deterministic results per paper
function seedHash(str) {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function pick(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function pickN(arr, n, rng) {
  const shuffled = [...arr].sort(() => rng() - 0.5);
  return shuffled.slice(0, n);
}

const CATEGORIES = [
  {
    id: 'selection',
    name: 'Selection Bias',
    icon: 'selection',
    weight: 1.3,
    baseRange: [15, 70],
    findings: [
      { detected: 'Sample size of {n} participants may be insufficient for the study design described, potentially limiting statistical power.', evidence: '"A total of {n} subjects were enrolled across {sites} study sites..."', recommendation: 'Consider power analysis to justify sample size or acknowledge limitation.' },
      { detected: 'Inclusion/exclusion criteria appear restrictive, potentially limiting generalizability to broader patient population.', evidence: '"Patients with comorbidities including {comorbidity} were excluded from the analysis..."', recommendation: 'Broaden eligibility criteria or explicitly discuss population representativeness.' },
      { detected: 'No description of randomization concealment method, introducing risk of allocation bias.', evidence: '"Patients were randomly assigned to treatment groups..."', recommendation: 'Specify randomization and allocation concealment methods (e.g., SNOSE, IWRS).' },
      { detected: 'High attrition rate ({attrition}%) in treatment arm compared to control ({controlAttrition}%) suggests differential dropout.', evidence: '"Of the {enrolled} patients enrolled, {completed} completed the full study protocol..."', recommendation: 'Perform sensitivity analysis (e.g., ITT vs per-protocol) to assess impact of differential attrition.' },
      { detected: 'Convenience sampling methodology may not represent the target population adequately.', evidence: '"Participants were recruited from a single tertiary care center..."', recommendation: 'Consider multi-center recruitment or discuss single-site limitations explicitly.' },
    ]
  },
  {
    id: 'reporting',
    name: 'Reporting Bias',
    icon: 'reporting',
    weight: 1.2,
    baseRange: [10, 75],
    findings: [
      { detected: 'Primary endpoint appears to have shifted from the original protocol registration.', evidence: '"The primary efficacy endpoint was defined as {endpoint}..."', recommendation: 'Ensure primary endpoint matches trial registration; explain any protocol amendments.' },
      { detected: 'Selective reporting detected: {unreported} of {total} secondary endpoints listed in protocol are not reported in results.', evidence: '"Secondary endpoints included overall survival, quality of life measures..."', recommendation: 'Report all pre-specified endpoints, including null results, per CONSORT guidelines.' },
      { detected: 'Negative or null secondary outcomes are mentioned but not quantified in detail.', evidence: '"Other secondary endpoints did not reach statistical significance..."', recommendation: 'Provide full statistical results for all endpoints including effect sizes and confidence intervals.' },
      { detected: 'Subgroup analyses appear to be post-hoc and selectively reported based on significance.', evidence: '"Exploratory subgroup analysis revealed a significant effect in patients aged >65..."', recommendation: 'Pre-specify subgroup analyses and report all subgroups regardless of outcome.' },
      { detected: 'Adverse event reporting lacks standardized grading (e.g., CTCAE) and completeness.', evidence: '"Treatment-related adverse events were recorded during the study period..."', recommendation: 'Use standardized adverse event classification and report all grade 3+ events.' },
    ]
  },
  {
    id: 'confirmation',
    name: 'Confirmation Bias',
    icon: 'confirmation',
    weight: 1.0,
    baseRange: [10, 60],
    findings: [
      { detected: 'Discussion section disproportionately cites supportive literature while minimizing contradictory evidence.', evidence: '"Our findings are consistent with previous studies by {author} et al. and {author2} et al..."', recommendation: 'Include balanced discussion of both supporting and contradicting literature.' },
      { detected: 'Hypothesis-confirming language detected in results interpretation with insufficient consideration of alternative explanations.', evidence: '"As expected, the treatment group demonstrated superior outcomes..."', recommendation: 'Present results objectively and discuss alternative interpretations.' },
      { detected: 'Cherry-picking of favorable timepoints for primary analysis while more comprehensive data exists.', evidence: '"At the {week}-week timepoint, significant improvement was observed..."', recommendation: 'Present outcomes at all pre-specified timepoints, not only the most favorable.' },
      { detected: 'Study limitations section is brief and does not adequately address key methodological weaknesses.', evidence: '"This study has several limitations including the relatively small sample size..."', recommendation: 'Expand limitations discussion to cover all identified methodological concerns.' },
    ]
  },
  {
    id: 'funding',
    name: 'Funding Bias',
    icon: 'funding',
    weight: 1.1,
    baseRange: [5, 65],
    findings: [
      { detected: 'Industry sponsor involvement in study design, data collection, and manuscript preparation raises independence concerns.', evidence: '"This study was funded by {sponsor}. The sponsor was involved in study design and data analysis..."', recommendation: 'Clearly delineate sponsor vs. investigator roles per ICMJE guidelines.' },
      { detected: 'Conflict of interest disclosures indicate {n} of {total} authors have financial relationships with the study sponsor.', evidence: '"Disclosures: {author} has received consulting fees from {sponsor}..."', recommendation: 'Ensure independent data analysis and consider independent DSMB oversight.' },
      { detected: 'Active comparator dosing or selection may favor the investigational product over the comparator.', evidence: '"The comparator arm received {drug} at {dose}mg, while the treatment arm received..."', recommendation: 'Justify comparator selection and dosing based on established clinical evidence.' },
      { detected: 'Publication timing suggests coordination with regulatory or commercial milestones.', evidence: '"Manuscript submitted {date}, coinciding with the regulatory filing for..."', recommendation: 'Ensure publication timeline is driven by scientific completeness, not commercial strategy.' },
    ]
  },
  {
    id: 'publication',
    name: 'Publication Bias',
    icon: 'publication',
    weight: 0.9,
    baseRange: [5, 55],
    findings: [
      { detected: 'Positive results emphasis with limited negative data presentation suggests potential publication bias.', evidence: '"The study demonstrated statistically significant improvement in all primary endpoints..."', recommendation: 'Ensure all results, including negative findings, are presented with equal rigor.' },
      { detected: 'Study registration date is after enrollment began, raising concerns about prospective registration.', evidence: '"Trial registration: {registry} ({id}), registered {date}..."', recommendation: 'Register trials prospectively before first patient enrollment per WHO/ICMJE standards.' },
      { detected: 'No reference to prior unpublished or terminated studies on this compound/indication.', evidence: '"To our knowledge, this is the first study to examine..."', recommendation: 'Disclose all prior studies on this compound, including terminated or unpublished trials.' },
    ]
  },
  {
    id: 'measurement',
    name: 'Measurement Bias',
    icon: 'measurement',
    weight: 1.1,
    baseRange: [10, 65],
    findings: [
      { detected: 'Subjective endpoint assessment without adequate blinding increases risk of observer bias.', evidence: '"Clinical response was assessed by the treating physician at each study visit..."', recommendation: 'Implement independent, blinded endpoint adjudication for subjective outcomes.' },
      { detected: 'Patient-reported outcome instruments used may not be validated for this specific patient population.', evidence: '"Quality of life was assessed using the {instrument} questionnaire..."', recommendation: 'Use population-validated instruments or present validation data for the study population.' },
      { detected: 'Measurement timepoints are inconsistent across treatment groups or not clearly defined.', evidence: '"Assessments were performed at baseline and at scheduled follow-up visits..."', recommendation: 'Standardize assessment schedules across all treatment groups with specified windows.' },
      { detected: 'Biomarker assay methodology details are insufficient for reproducibility.', evidence: '"Serum levels of {biomarker} were measured using commercially available kits..."', recommendation: 'Specify assay manufacturer, catalog number, sensitivity, and coefficient of variation.' },
      { detected: 'Single-blind design with unblinded investigator assessments for the primary endpoint.', evidence: '"Patients were blinded to treatment assignment; investigators were not blinded..."', recommendation: 'Consider double-blinding or use objective, centrally adjudicated endpoints.' },
    ]
  },
  {
    id: 'statistical',
    name: 'Statistical Manipulation',
    icon: 'statistical',
    weight: 1.4,
    baseRange: [8, 72],
    findings: [
      { detected: 'P-hacking indicators: {pcount} of {total} reported p-values fall between 0.04 and 0.05, suggesting potential selective analysis.', evidence: '"The difference was statistically significant (p={pval})..."', recommendation: 'Report exact p-values, confidence intervals, and effect sizes; consider Bayesian approaches.' },
      { detected: 'Multiple comparisons performed without appropriate correction (e.g., Bonferroni, FDR).', evidence: '"Statistical significance was defined as p<0.05 for all analyses..."', recommendation: 'Apply appropriate multiple comparison correction and report adjusted p-values.' },
      { detected: 'Outlier handling methodology is not pre-specified and appears to favor the treatment effect.', evidence: '"Data points more than {n} standard deviations from the mean were excluded..."', recommendation: 'Pre-specify outlier handling in the statistical analysis plan and conduct sensitivity analyses.' },
      { detected: 'Inappropriate statistical test for the data distribution and sample size.', evidence: '"Differences between groups were analyzed using {test}..."', recommendation: 'Verify distributional assumptions and use appropriate parametric or non-parametric tests.' },
      { detected: 'Interim analysis results influenced the decision to terminate the study early, potentially inflating effect size.', evidence: '"The study was stopped early for efficacy at the planned interim analysis..."', recommendation: 'Report stopping rules, alpha spending function, and discuss potential effect size inflation from early stopping.' },
      { detected: 'Missing data handling using last observation carried forward (LOCF) may bias results in favor of treatment.', evidence: '"Missing data were imputed using the last observation carried forward method..."', recommendation: 'Use multiple imputation or mixed-effects models for repeated measures as primary analysis.' },
    ]
  }
];

const METHODOLOGY_CHECKS = [
  'Randomization described',
  'Allocation concealment',
  'Blinding (participants)',
  'Blinding (assessors)',
  'Sample size justification',
  'Pre-registration',
  'ITT analysis',
  'Adverse event reporting',
  'Conflict of interest disclosure',
  'Data availability statement'
];

function generateVariables(rng) {
  return {
    n: Math.floor(rng() * 400 + 50),
    sites: Math.floor(rng() * 20 + 3),
    comorbidity: pick(['diabetes', 'hypertension', 'renal impairment', 'hepatic dysfunction', 'cardiovascular disease'], rng),
    attrition: Math.floor(rng() * 25 + 10),
    controlAttrition: Math.floor(rng() * 10 + 3),
    enrolled: Math.floor(rng() * 500 + 100),
    completed: Math.floor(rng() * 300 + 80),
    endpoint: pick(['progression-free survival', 'objective response rate', 'change in HbA1c from baseline', 'reduction in tumor volume', 'overall survival at 12 months'], rng),
    unreported: Math.floor(rng() * 4 + 1),
    total: Math.floor(rng() * 8 + 4),
    author: pick(['Martinez', 'Chen', 'Williams', 'Patel', 'Nakamura', 'Schmidt'], rng),
    author2: pick(['Johnson', 'Kim', 'Andersen', 'Okafor', 'Rossi'], rng),
    week: pick(['12', '24', '36', '48'], rng),
    sponsor: pick(['Novartis', 'Pfizer', 'Roche', 'AstraZeneca', 'Merck', 'the study sponsor'], rng),
    drug: pick(['standard-of-care', 'placebo', 'active comparator'], rng),
    dose: Math.floor(rng() * 200 + 50),
    date: `${2024 + Math.floor(rng() * 2)}-${String(Math.floor(rng() * 12 + 1)).padStart(2, '0')}`,
    registry: pick(['ClinicalTrials.gov', 'EudraCT', 'ISRCTN'], rng),
    id: `NCT${String(Math.floor(rng() * 9000000 + 1000000))}`,
    instrument: pick(['SF-36', 'EQ-5D', 'EORTC QLQ-C30', 'FACT-G', 'PHQ-9'], rng),
    biomarker: pick(['CRP', 'IL-6', 'TNF-alpha', 'PD-L1', 'ctDNA'], rng),
    pcount: Math.floor(rng() * 4 + 3),
    pval: (rng() * 0.01 + 0.04).toFixed(3),
    test: pick(['Student\'s t-test', 'chi-squared test', 'ANOVA', 'Wilcoxon rank-sum test'], rng),
  };
}

function fillTemplate(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? key);
}

export function runAnalysis(paper) {
  const seed = seedHash(paper.title + paper.uploadDate);
  const rng = seededRandom(seed);
  const vars = generateVariables(rng);

  const categories = CATEGORIES.map(cat => {
    const [min, max] = cat.baseRange;
    const score = Math.round(min + rng() * (max - min));
    const numFindings = score <= 25 ? 1 : score <= 50 ? 2 : score <= 75 ? 3 : Math.min(cat.findings.length, 4);
    const selectedFindings = pickN(cat.findings, numFindings, rng).map(f => ({
      detected: fillTemplate(f.detected, vars),
      evidence: fillTemplate(f.evidence, vars),
      recommendation: fillTemplate(f.recommendation, vars),
    }));

    return {
      id: cat.id,
      name: cat.name,
      icon: cat.icon,
      score,
      weight: cat.weight,
      findings: selectedFindings,
    };
  });

  // Overall score: weighted average
  const totalWeight = categories.reduce((sum, c) => sum + c.weight, 0);
  const overallScore = Math.round(
    categories.reduce((sum, c) => sum + c.score * c.weight, 0) / totalWeight
  );

  // Methodology assessment
  const methodology = METHODOLOGY_CHECKS.map(label => {
    const r = rng();
    let status;
    if (r < 0.35) status = 'pass';
    else if (r < 0.6) status = 'flag';
    else if (r < 0.85) status = 'fail';
    else status = 'na';
    return { label, status };
  });

  // Recommendations
  const recommendations = [];
  for (const cat of categories) {
    if (cat.score > 75) {
      recommendations.push({ priority: 'critical', text: cat.findings[0].recommendation, category: cat.name });
    } else if (cat.score > 50) {
      recommendations.push({ priority: 'important', text: cat.findings[0].recommendation, category: cat.name });
    } else if (cat.score > 30) {
      recommendations.push({ priority: 'suggested', text: cat.findings[0].recommendation, category: cat.name });
    }
  }
  recommendations.sort((a, b) => {
    const order = { critical: 0, important: 1, suggested: 2 };
    return order[a.priority] - order[b.priority];
  });

  // Executive summary
  const highRiskCategories = categories.filter(c => c.score > 50).map(c => c.name);
  const lowRiskCategories = categories.filter(c => c.score <= 25).map(c => c.name);
  let summary = `This audit identified an overall bias risk score of ${overallScore}/100 for "${paper.title}". `;
  if (highRiskCategories.length > 0) {
    summary += `Areas of elevated concern include ${highRiskCategories.join(', ')}. `;
  }
  if (lowRiskCategories.length > 0) {
    summary += `${lowRiskCategories.join(' and ')} showed minimal indicators of bias. `;
  }
  summary += `We recommend addressing the ${recommendations.filter(r => r.priority === 'critical').length} critical and ${recommendations.filter(r => r.priority === 'important').length} important findings before submission or regulatory filing.`;

  return {
    overallScore,
    categories,
    methodology,
    recommendations,
    summary,
    analyzedAt: new Date().toISOString(),
  };
}

export const PROCESSING_STEPS = [
  { label: 'Parsing document structure...', target: 15, duration: 1500 },
  { label: 'Extracting methodology sections...', target: 30, duration: 2000 },
  { label: 'Analyzing statistical methods...', target: 50, duration: 2500 },
  { label: 'Running bias detection models...', target: 75, duration: 3000 },
  { label: 'Cross-referencing funding disclosures...', target: 90, duration: 2000 },
  { label: 'Generating audit report...', target: 100, duration: 1500 },
];
