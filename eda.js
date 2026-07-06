// ─── EDA.JS — Titanic Interactive Dashboard ───────────────────────────────
// Builds all charts, tables, and interactive elements using data from data.js

// ── CHART.JS GLOBAL DEFAULTS ─────────────────────────────────────────────
Chart.defaults.color = '#9a8878';
Chart.defaults.borderColor = 'rgba(44,36,24,0.08)';
Chart.defaults.font.family = "'Plus Jakarta Sans', 'Inter', sans-serif";

// ── COLOUR PALETTES ────────────────────────────────────────────────────────
const PALETTE = {
  primary:  ['#c2410c','#ea580c','#fb923c','#fed7aa'],
  cool:     ['#0f766e','#14b8a6','#2dd4bf','#99f6e4'],
  warm:     ['#b45309','#f59e0b','#fbbf24','#fde68a'],
  survived: 'rgba(15,118,110,0.82)',
  perished: 'rgba(194,65,12,0.82)',
  survivedBorder: '#0f766e',
  perishedBorder: '#c2410c',
};

const CHART_COLORS = [
  '#c2410c','#0f766e','#b45309','#be123c',
  '#4d7c0f','#a16207','#7c3aed','#0e7490'
];

// Common chart options
function baseOptions(extra = {}) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#9a8878', font: { size: 12 }, padding: 16 }
      },
      tooltip: {
        backgroundColor: '#ffffff',
        borderColor: 'rgba(44,36,24,0.15)',
        borderWidth: 1.5,
        titleColor: '#2c2418',
        bodyColor: '#5a4a38',
        padding: 12,
        cornerRadius: 10,
        boxShadow: '0 4px 12px rgba(44,36,24,0.12)',
      }
    },
    ...extra
  };
}

// ── PARTICLES ─────────────────────────────────────────────────────────────
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${20 + Math.random() * 60}%;
      width: ${4 + Math.random() * 8}px;
      height: ${4 + Math.random() * 8}px;
      animation-duration: ${6 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 10}s;
      background: ${['rgba(194,65,12,0.25)','rgba(15,118,110,0.2)','rgba(180,83,9,0.2)','rgba(77,124,15,0.15)'][Math.floor(Math.random()*4)]};
    `;
    container.appendChild(p);
  }
}

// ── FADE-IN OBSERVER ───────────────────────────────────────────────────────
function setupScrollAnimations() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.glass-card, .insight-card, .section-header, .survival-banner')
    .forEach(el => { el.classList.add('fade-in'); observer.observe(el); });
}

// ── SURVIVAL BAR ────────────────────────────────────────────────────────────
function animateSurvivalBar() {
  setTimeout(() => {
    const bar = document.getElementById('survBar');
    if (bar) bar.style.width = TITANIC.survivalRate + '%';
  }, 800);
}

// ── OVERVIEW TABLE ──────────────────────────────────────────────────────────
function buildOverviewTable() {
  const tbody = document.getElementById('overviewTbody');
  if (!tbody) return;
  TITANIC.columns.forEach(col => {
    const missingPct = ((col.missing / TITANIC.total) * 100).toFixed(1);
    let pillClass = 'pill-ok';
    if (col.missing > 500) pillClass = 'pill-danger';
    else if (col.missing > 0) pillClass = 'pill-warn';

    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td><span class="mono" style="color:var(--primary)">${col.name}</span></td>
        <td><span class="pill pill-info">${col.dtype}</span></td>
        <td class="mono">${col.nonNull}</td>
        <td>
          ${col.missing > 0
            ? `<span class="pill ${pillClass}">${col.missing}</span>`
            : '<span style="color:var(--accent-teal)">✓ 0</span>'}
        </td>
        <td class="mono">${missingPct}%</td>
        <td class="mono">${col.uniqueVals.toLocaleString()}</td>
        <td style="color:var(--text-muted);font-size:0.82rem">${col.action}</td>
      </tr>
    `);
  });
}

// ── MISSING VALUES CHART ────────────────────────────────────────────────────
function buildMissingChart() {
  const ctx = document.getElementById('missingChart');
  if (!ctx) return;
  const withMissing = TITANIC.columns.filter(c => c.missing > 0);
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: withMissing.map(c => c.name),
      datasets: [{
        label: 'Missing Values',
        data: withMissing.map(c => c.missing),
        backgroundColor: withMissing.map(c =>
          c.missing > 500 ? 'rgba(194,65,12,0.75)' :
          c.missing > 100 ? 'rgba(180,83,9,0.65)' :
          'rgba(15,118,110,0.65)'),
        borderColor: withMissing.map(c =>
          c.missing > 500 ? '#c2410c' :
          c.missing > 100 ? '#b45309' :
          '#0f766e'),
        borderWidth: 1.5,
        borderRadius: 8,
      }]
    },
    options: baseOptions({
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(44,36,24,0.06)' }, ticks: { color: '#9a8878' } },
        y: { grid: { display: false }, ticks: { color: '#5a4a38', font: { weight: '600' } } }
      }
    })
  });
}

// ── CLEANING STEPS ──────────────────────────────────────────────────────────
function buildCleaningSteps() {
  const container = document.getElementById('cleaningSteps');
  if (!container) return;
  const steps = [
    { icon: '🔍', cls: 'fill', title: 'Shape & Types Check', desc: '891 rows, 12 columns. Identified PassengerId as index, Survived as target, and mixed dtypes (int64, float64, object).' },
    { icon: '📊', cls: 'fill', title: 'Duplicate Detection', desc: 'Zero duplicate rows found in the training dataset. Data integrity confirmed.' },
    { icon: '🩹', cls: 'fill', title: 'Age Imputation', desc: '177 missing Age values (19.9%) were imputed using median age per Pclass group — preserving class-based age patterns.' },
    { icon: '✂️', cls: 'drop', title: 'Cabin Column → HasCabin', desc: 'Cabin had 77.1% missing. Instead of dropping, created binary HasCabin flag (1=known cabin, 0=unknown).' },
    { icon: '📍', cls: 'fill', title: 'Embarked Imputation', desc: '2 missing Embarked values filled with mode (S = Southampton), the most common port (72.5%).' },
    { icon: '✂️', cls: 'drop', title: 'Dropped Ticket & Name', desc: 'Ticket had 681 unique values (low signal). Name was used only to extract Title feature, then dropped.' },
    { icon: '🏷', cls: 'encode', title: 'Label Encoding', desc: 'Sex encoded: male→0, female→1. Embarked one-hot encoded: S→[1,0,0], C→[0,1,0], Q→[0,0,1].' },
    { icon: '⚙️', cls: 'feat', title: 'Feature Engineering', desc: 'Created FamilySize = SibSp + Parch + 1. Extracted Title from Name. Created IsAlone binary flag.' },
    { icon: '📦', cls: 'feat', title: 'Age Binning', desc: 'Created AgeBand categorical feature with 5 bands for cleaner correlation analysis with survival.' },
    { icon: '📈', cls: 'feat', title: 'Fare Log-Transform', desc: 'Log-transformed Fare to handle heavy right-skew and outliers (max £512 vs median £14.45).' },
  ];
  steps.forEach(s => {
    container.insertAdjacentHTML('beforeend', `
      <div class="step-item">
        <div class="step-icon ${s.cls}">${s.icon}</div>
        <div class="step-body">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      </div>
    `);
  });
}

// ── STATS TABLE ─────────────────────────────────────────────────────────────
function buildStatsTable() {
  const tbody = document.getElementById('statsTbody');
  if (!tbody) return;
  TITANIC.stats.forEach(s => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td><span class="mono" style="color:var(--primary)">${s.name}</span></td>
        <td class="mono">${s.count}</td>
        <td class="mono">${s.mean.toFixed(3)}</td>
        <td class="mono">${s.std.toFixed(3)}</td>
        <td class="mono">${s.min}</td>
        <td class="mono">${s.q25}</td>
        <td class="mono" style="color:var(--accent-teal);font-weight:700">${s.median}</td>
        <td class="mono">${s.q75}</td>
        <td class="mono">${s.max}</td>
      </tr>
    `);
  });
}

// ── DISTRIBUTION CHARTS ──────────────────────────────────────────────────────
function buildDistributionCharts() {
  // Pclass
  new Chart(document.getElementById('pclassChart'), {
    type: 'doughnut',
    data: {
      labels: TITANIC.pclassDist.labels,
      datasets: [{ data: TITANIC.pclassDist.counts, backgroundColor: ['#c2410c','#0f766e','#b45309'], borderColor: 'transparent', hoverOffset: 12 }]
    },
    options: baseOptions({ cutout: '65%' })
  });

  // Sex
  new Chart(document.getElementById('sexChart'), {
    type: 'doughnut',
    data: {
      labels: TITANIC.sexDist.labels,
      datasets: [{ data: TITANIC.sexDist.counts, backgroundColor: ['#4d7c0f','#be123c'], borderColor: 'transparent', hoverOffset: 12 }]
    },
    options: baseOptions({ cutout: '65%' })
  });

  // Embarked
  new Chart(document.getElementById('embarkedChart'), {
    type: 'pie',
    data: {
      labels: TITANIC.embarkedDist.labels,
      datasets: [{ data: TITANIC.embarkedDist.counts, backgroundColor: ['#c2410c','#0f766e','#b45309','#c4b8a8'], borderColor: 'transparent', hoverOffset: 12 }]
    },
    options: baseOptions()
  });

  // Age distribution
  new Chart(document.getElementById('ageDistChart'), {
    type: 'bar',
    data: {
      labels: TITANIC.ageDist.labels,
      datasets: [{
        label: 'Passengers',
        data: TITANIC.ageDist.counts,
        backgroundColor: TITANIC.ageDist.counts.map((_, i) => `hsl(${20 + i*8}, 72%, ${42 + i*2}%)`),
        borderRadius: 8, borderSkipped: false
      }]
    },
    options: baseOptions({
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#9a8878' } },
        y: { grid: { color: 'rgba(44,36,24,0.07)' }, ticks: { color: '#9a8878' } }
      }
    })
  });

  // Fare distribution
  new Chart(document.getElementById('fareDistChart'), {
    type: 'bar',
    data: {
      labels: TITANIC.fareDist.labels,
      datasets: [{
        label: 'Passengers',
        data: TITANIC.fareDist.counts,
        backgroundColor: TITANIC.fareDist.counts.map((_, i) => `hsl(${165 + i*8}, 62%, ${35 + i*4}%)`),
        borderRadius: 8, borderSkipped: false
      }]
    },
    options: baseOptions({
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#9a8878' } },
        y: { grid: { color: 'rgba(44,36,24,0.07)' }, ticks: { color: '#9a8878' } }
      }
    })
  });

  // Family size
  new Chart(document.getElementById('familySizeChart'), {
    type: 'bar',
    data: {
      labels: TITANIC.familySizeDist.labels,
      datasets: [{
        label: 'Passengers',
        data: TITANIC.familySizeDist.counts,
        backgroundColor: TITANIC.familySizeDist.counts.map((_, i) => CHART_COLORS[i % CHART_COLORS.length] + 'cc'),
        borderRadius: 8, borderSkipped: false
      }]
    },
    options: baseOptions({
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#9a8878' } },
        y: { grid: { color: 'rgba(44,36,24,0.07)' }, ticks: { color: '#9a8878' } }
      }
    })
  });
}

// ── SURVIVAL CHARTS ────────────────────────────────────────────────────────
function buildSurvivalCharts() {
  function survChart(canvasId, d) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: d.labels,
        datasets: [
          { label: 'Survived', data: d.survived, backgroundColor: PALETTE.survived, borderRadius: 6, borderSkipped: false, stack: 'stack' },
          { label: 'Perished', data: d.perished, backgroundColor: PALETTE.perished, borderRadius: 6, borderSkipped: false, stack: 'stack' }
        ]
      },
      options: baseOptions({
        scales: {
          x: { stacked: true, grid: { display: false }, ticks: { color: '#9a8878' } },
          y: { stacked: true, grid: { color: 'rgba(44,36,24,0.07)' }, ticks: { color: '#9a8878' } }
        }
      })
    });
  }

  survChart('survByPclassChart', TITANIC.survByPclass);
  survChart('survBySexChart',    TITANIC.survBySex);
  survChart('survByAgeChart',    TITANIC.survByAge);
  survChart('survByEmbarkChart', TITANIC.survByEmbark);
  survChart('survByFareChart',   TITANIC.survByFare);
  survChart('survByFamilyChart', TITANIC.survByFamily);
}

// ── DEMOGRAPHICS CHARTS ────────────────────────────────────────────────────
function buildDemographicsCharts() {
  // Age by Pclass
  new Chart(document.getElementById('ageByPclassChart'), {
    type: 'bar',
    data: {
      labels: TITANIC.ageByPclass.labels,
      datasets: [
        { label: 'Mean Age', data: TITANIC.ageByPclass.means, backgroundColor: 'rgba(194,65,12,0.72)', borderRadius: 8, borderSkipped: false },
        { label: 'Median Age', data: TITANIC.ageByPclass.medians, backgroundColor: 'rgba(15,118,110,0.72)', borderRadius: 8, borderSkipped: false }
      ]
    },
    options: baseOptions({
      scales: {
        x: { grid: { display: false }, ticks: { color: '#9a8878' } },
        y: { grid: { color: 'rgba(44,36,24,0.07)' }, ticks: { color: '#9a8878' } }
      }
    })
  });

  // Fare by Pclass
  new Chart(document.getElementById('fareByPclassChart'), {
    type: 'bar',
    data: {
      labels: TITANIC.fareByPclass.labels,
      datasets: [
        { label: 'Mean Fare (£)', data: TITANIC.fareByPclass.means, backgroundColor: 'rgba(180,83,9,0.72)', borderRadius: 8, borderSkipped: false },
        { label: 'Median Fare (£)', data: TITANIC.fareByPclass.medians, backgroundColor: 'rgba(77,124,15,0.72)', borderRadius: 8, borderSkipped: false }
      ]
    },
    options: baseOptions({
      scales: {
        x: { grid: { display: false }, ticks: { color: '#9a8878' } },
        y: { grid: { color: 'rgba(44,36,24,0.07)' }, ticks: { color: '#9a8878' } }
      }
    })
  });

  // Sex x Class x Survival
  new Chart(document.getElementById('sexClassSurvChart'), {
    type: 'bar',
    data: {
      labels: TITANIC.sexClassSurv.labels,
      datasets: [
        { label: 'Survived', data: TITANIC.sexClassSurv.survived, backgroundColor: PALETTE.survived, borderRadius: 6, borderSkipped: false, stack: 'stack' },
        { label: 'Perished', data: TITANIC.sexClassSurv.perished, backgroundColor: PALETTE.perished, borderRadius: 6, borderSkipped: false, stack: 'stack' }
      ]
    },
    options: baseOptions({
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { color: '#9a8878' } },
        y: { stacked: true, grid: { color: 'rgba(44,36,24,0.07)' }, ticks: { color: '#9a8878' } }
      }
    })
  });
}

// ── CORRELATION MATRIX ──────────────────────────────────────────────────────
function buildCorrMatrix() {
  const container = document.getElementById('corrMatrix');
  if (!container) return;

  const features = TITANIC.corrFeatures;
  const matrix   = TITANIC.corrMatrix;
  const n        = features.length;

  function corrColor(val) {
    const abs = Math.abs(val);
    if (val >= 0) {
      return `rgba(15,118,110,${0.1 + abs * 0.65})`;
    } else {
      return `rgba(194,65,12,${0.1 + abs * 0.65})`;
    }
  }

  function textColor(val) {
    const abs = Math.abs(val);
    if (abs > 0.4) return '#2c2418';
    return '#9a8878';
  }

  let html = `<div class="corr-matrix" style="grid-template-columns: 100px repeat(${n}, 70px)">`;

  // Header row
  html += `<div class="corr-cell" style="background:transparent"></div>`;
  features.forEach(f => {
    html += `<div class="corr-cell corr-header-label" title="${f}">${f.length > 8 ? f.slice(0, 8) + '…' : f}</div>`;
  });

  // Data rows
  matrix.forEach((row, i) => {
    html += `<div class="corr-cell corr-label">${features[i].length > 10 ? features[i].slice(0, 10) + '…' : features[i]}</div>`;
    row.forEach((val, j) => {
      const bg  = corrColor(val);
      const txt = textColor(val);
      const diag = i === j;
      html += `
        <div class="corr-cell"
             style="background:${diag ? 'rgba(194,65,12,0.25)' : bg}; color:${diag ? '#2c2418' : txt}; font-weight:${diag ? '800' : '600'};"
             title="${features[i]} × ${features[j]}: ${val.toFixed(3)}">
          ${val.toFixed(2)}
        </div>`;
    });
  });

  html += '</div>';
  container.innerHTML = html;

  // Legend
  container.insertAdjacentHTML('afterend', `
    <div style="display:flex;align-items:center;gap:1rem;margin-top:1rem;font-size:0.78rem;color:var(--text-muted);flex-wrap:wrap;">
      <span style="display:flex;align-items:center;gap:0.4rem"><span style="width:14px;height:14px;border-radius:3px;background:rgba(194,65,12,0.6);display:inline-block"></span> Negative correlation</span>
      <span style="display:flex;align-items:center;gap:0.4rem"><span style="width:14px;height:14px;border-radius:3px;background:rgba(15,118,110,0.6);display:inline-block"></span> Positive correlation</span>
      <span style="display:flex;align-items:center;gap:0.4rem"><span style="width:14px;height:14px;border-radius:3px;background:rgba(194,65,12,0.25);display:inline-block"></span> Self (diagonal)</span>
    </div>
  `);
}

// ── CORRELATION BAR CHART ────────────────────────────────────────────────────
function buildCorrBarChart() {
  const ctx = document.getElementById('corrBarChart');
  if (!ctx) return;
  const d = TITANIC.featureCorr;
  const colors = d.values.map(v => v >= 0 ? 'rgba(15,118,110,0.72)' : 'rgba(194,65,12,0.72)');
  const borders = d.values.map(v => v >= 0 ? '#0f766e' : '#c2410c');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [{
        label: 'Correlation with Survival',
        data: d.values,
        backgroundColor: colors,
        borderColor: borders,
        borderWidth: 1.5,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: baseOptions({
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` r = ${ctx.raw.toFixed(3)}`
          }
        }
      },
      scales: {
        x: {
          min: -0.6, max: 0.65,
          grid: { color: 'rgba(44,36,24,0.07)' },
          ticks: { color: '#9a8878' }
        },
        y: { grid: { display: false }, ticks: { color: '#5a4a38', font: { weight: '700' } } }
      }
    })
  });
}

// ── INSIGHTS ──────────────────────────────────────────────────────────────────
function buildInsights() {
  const container = document.getElementById('insightsGrid');
  if (!container) return;
  TITANIC.insights.forEach(ins => {
    container.insertAdjacentHTML('beforeend', `
      <div class="insight-card">
        <div class="insight-emoji">${ins.emoji}</div>
        <div class="insight-body">
          <h4>${ins.title}</h4>
          <p>${ins.body}</p>
          <span class="insight-tag" style="background:${ins.tagColor};color:${ins.tagTextColor}">
            ${ins.tag}
          </span>
        </div>
      </div>
    `);
  });
}

// ── INIT ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  buildOverviewTable();
  buildMissingChart();
  buildCleaningSteps();
  buildStatsTable();
  buildDistributionCharts();
  buildSurvivalCharts();
  buildDemographicsCharts();
  buildCorrMatrix();
  buildCorrBarChart();
  buildInsights();
  animateSurvivalBar();
  setupScrollAnimations();

  // Active nav link highlighting
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? '#c2410c' : '';
          link.style.background = link.getAttribute('href') === `#${id}` ? 'rgba(194,65,12,0.08)' : '';
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
});
