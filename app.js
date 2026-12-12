import { weeks, weekById, statsSummary } from './data/index.js';

const STORAGE_KEY = 'epi_study_hub_v1';

// ============================================================================
// State & Persistence
// ============================================================================

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        flashcards: parsed.flashcards || {},
        mcqs: parsed.mcqs || {},
        shortAnswers: parsed.shortAnswers || {},
        calculations: parsed.calculations || {},
        mockHistory: parsed.mockHistory || [],
      };
    }
  } catch {}
  return { flashcards: {}, mcqs: {}, shortAnswers: {}, calculations: {}, mockHistory: [] };
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {}
  updateSidebarStats();
}

const appState = {
  route: 'dashboard', // 'dashboard' | 'formulas' | 'bank' | 'mock-exam' | 'week6'..'week12'
  lectureTab: 'notes', // 'notes' | 'flashcards' | 'mcqs' | 'short-answers' | 'calculations'
  formulaFilter: 'all',
  bankWeeks: new Set(weeks.map((w) => w.id)),
  bankMode: 'flashcards', // 'flashcards' | 'mcqs' | 'short-answers' | 'calculations'
  bankWeakOnly: false,
  fcSession: {
    key: '',
    filter: 'all', // 'all' | 'unseen' | 'review' | 'mastered'
    index: 0,
    flipped: false,
    order: [],
  },
  mockExam: {
    phase: 'setup', // 'setup' | 'running' | 'review'
    selectedWeeks: new Set(weeks.map((w) => w.id)),
    mcqCount: 20,
    saCount: 4,
    calcCount: 3,
    minutes: 45,
    remainingSec: 0,
    timerId: null,
    items: { mcqs: [], shortAnswers: [], calculations: [] },
    answers: { mcqs: {}, shortAnswers: {}, saSelf: {}, calculations: {} },
  },
};

// ============================================================================
// Utilities & Math Rendering
// ============================================================================

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function stripHtml(str) {
  return String(str).replace(/<[^>]*>/g, '');
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderMathIn(el) {
  if (!el) return;
  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
      strict: false,
    });
  } else {
    window.addEventListener(
      'load',
      () => {
        if (typeof window.renderMathInElement === 'function') {
          window.renderMathInElement(el, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false },
            ],
            throwOnError: false,
            strict: false,
          });
        }
      },
      { once: true }
    );
  }
}

function computeWeekProgress(week) {
  const fcMastered = week.flashcards.filter((c) => progress.flashcards[c.id] === 'mastered').length;
  const fcReview = week.flashcards.filter((c) => progress.flashcards[c.id] === 'again' || progress.flashcards[c.id] === 'review').length;
  const mcqCorrect = week.mcqs.filter((q) => progress.mcqs[q.id]?.correct).length;
  const mcqAttempted = week.mcqs.filter((q) => progress.mcqs[q.id] !== undefined).length;
  const saStrong = week.shortAnswers.filter((s) => progress.shortAnswers[s.id]?.rating === 'strong').length;
  const calcDone = week.calculations.filter((c) => progress.calculations[c.id]?.solved).length;

  const totalUnits = week.flashcards.length + week.mcqs.length + week.shortAnswers.length + week.calculations.length;
  const doneUnits = fcMastered + mcqCorrect + saStrong + calcDone;
  const pct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;

  return {
    fcMastered,
    fcReview,
    fcTotal: week.flashcards.length,
    mcqCorrect,
    mcqAttempted,
    mcqTotal: week.mcqs.length,
    saStrong,
    saTotal: week.shortAnswers.length,
    calcDone,
    calcTotal: week.calculations.length,
    pct,
  };
}

function computeOverallReadiness() {
  let done = 0;
  let total = 0;
  for (const w of weeks) {
    const p = computeWeekProgress(w);
    done += p.fcMastered + p.mcqCorrect + p.saStrong + p.calcDone;
    total += p.fcTotal + p.mcqTotal + p.saTotal + p.calcTotal;
  }
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

// ============================================================================
// Dark Mode Toggle (modern-web-guidance: dark-mode-toggle)
// ============================================================================

const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

function getSystemScheme() {
  return darkMedia.matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const v = localStorage.getItem('color-scheme');
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

function applyScheme(value) {
  // value: 'light' | 'dark' | null (system)
  if (colorSchemeMeta) {
    colorSchemeMeta.content = value ?? 'light dark';
  }
  syncThemeSettingsUI();
}

function setThemePreference(pref) {
  try {
    if (pref === 'light' || pref === 'dark') {
      localStorage.setItem('color-scheme', pref);
    } else {
      localStorage.removeItem('color-scheme');
    }
  } catch {}
  applyScheme(pref === 'light' || pref === 'dark' ? pref : null);
}

// Two-state comfort toggle per dark-mode-toggle guide:
// Only diverges at storage time; reverts to system when target matches system.
function toggleComfortTheme() {
  const stored = getStoredScheme();
  const rendered = stored ?? getSystemScheme();
  const target = rendered === 'dark' ? 'light' : 'dark';
  if (target === getSystemScheme()) {
    setThemePreference('system');
  } else {
    setThemePreference(target);
  }
}

function syncThemeSettingsUI() {
  const stored = getStoredScheme();
  const value = stored ?? 'system';
  const sysLabel = document.getElementById('system-theme-label');
  if (sysLabel) {
    sysLabel.textContent = `System (${getSystemScheme()})`;
  }
  for (const radio of document.querySelectorAll('input[name="theme-pref"]')) {
    radio.checked = radio.value === value;
  }
}

// Cross-tab sync; never retroactively clear stored preference on system change
window.addEventListener('storage', (e) => {
  if (e.key === 'color-scheme') {
    applyScheme(getStoredScheme());
  }
});

darkMedia.addEventListener('change', () => {
  syncThemeSettingsUI();
});

// ============================================================================
// Dialog Helpers & Light-Dismiss Fallback (modern-web-guidance: dialog)
// ============================================================================

function initDialogs() {
  const dialogs = document.querySelectorAll('dialog.modal-dialog');
  for (const dialog of dialogs) {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      if (dialog.id === 'pdf-dialog') {
        const iframe = document.getElementById('pdf-iframe');
        if (iframe) iframe.src = 'about:blank';
      }
    });
  }

  // Fallback for browsers without native closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }
}

async function openPdfModal(week) {
  const dialog = document.getElementById('pdf-dialog');
  const title = document.getElementById('pdf-dialog-title');
  const sub = document.getElementById('pdf-dialog-sub');
  const link = document.getElementById('pdf-open-tab');
  const wrap = document.querySelector('#pdf-dialog .pdf-frame-wrap');

  title.textContent = `${week.weekLabel}: ${week.title}`;
  sub.textContent = `${week.pdfName} · ${week.lecturer} (${week.date})`;
  link.href = week.pdfUrl;
  link.hidden = false;
  wrap.innerHTML = `<iframe id="pdf-iframe" title="Original lecture slides PDF"></iframe>`;
  dialog.showModal();

  try {
    const res = await fetch(week.pdfUrl, { method: 'HEAD' });
    if (res.ok) {
      document.getElementById('pdf-iframe').src = week.pdfUrl;
      return;
    }
  } catch {}

  link.hidden = true;
  wrap.innerHTML = `
    <div style="padding:2rem;max-width:560px;margin:2rem auto;text-align:center;">
      <h2 style="margin:0 0 0.5rem;font-size:1.1rem;">Original Lecture PDF Available Locally</h2>
      <p class="muted" style="font-size:0.9rem;margin:0;">
        To respect course copyright, the original slide PDF (<code>${escapeHtml(week.pdfName)}</code>) is not hosted on GitHub.
        Run <code>node server.mjs</code> or double-click <code>start_study_hub.bat</code> locally to view the embedded slides directly here.
      </p>
    </div>
  `;
}

// ============================================================================
// Sidebar & Navigation
// ============================================================================

function buildLectureNav() {
  const list = document.getElementById('lecture-nav-list');
  list.innerHTML = weeks
    .map((w) => {
      const p = computeWeekProgress(w);
      return `
        <button type="button" class="nav-link" data-route="${w.id}">
          <span class="nav-week-pill">${w.weekLabel.replace('Week ', 'W')}</span>
          <span class="nav-week-label">${escapeHtml(w.shortTitle)}</span>
          <span class="nav-week-pct" data-week-pct="${w.id}">${p.pct}%</span>
        </button>
      `;
    })
    .join('');
}

function updateSidebarStats() {
  const overall = computeOverallReadiness();
  const pctEl = document.getElementById('sidebar-readiness-pct');
  const barEl = document.getElementById('sidebar-readiness-bar');
  if (pctEl) pctEl.textContent = `${overall.pct}%`;
  if (barEl) barEl.style.width = `${overall.pct}%`;

  for (const w of weeks) {
    const pct = computeWeekProgress(w).pct;
    const el = document.querySelector(`[data-week-pct="${w.id}"]`);
    if (el) el.textContent = `${pct}%`;
    const badge = document.querySelector(`[data-week-mastery="${w.id}"]`);
    if (badge) badge.textContent = `${pct}% Mastered`;
  }
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('sidebar-scrim');
  const btn = document.getElementById('mobile-menu-btn');
  sidebar.classList.remove('open');
  scrim.hidden = true;
  btn.setAttribute('aria-expanded', 'false');
}

function navigate(route, opts = {}) {
  appState.route = route;
  if (opts.tab) {
    appState.lectureTab = opts.tab;
  }
  closeMobileSidebar();

  for (const btn of document.querySelectorAll('.nav-link[data-route]')) {
    if (btn.dataset.route === route) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  }

  const crumb = document.getElementById('topbar-breadcrumb');
  if (route === 'dashboard') crumb.textContent = 'Dashboard · Weeks 6–12 Overview';
  else if (route === 'formulas') crumb.textContent = 'Formula & Decision Cheat Sheet';
  else if (route === 'bank') crumb.textContent = 'All-Weeks Question Bank';
  else if (route === 'mock-exam') crumb.textContent = 'Timed Mock Exam';
  else if (weekById[route]) crumb.textContent = `${weekById[route].weekLabel} · ${weekById[route].title}`;

  renderMain();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ============================================================================
// Dashboard View
// ============================================================================

function renderDashboard(container) {
  const overall = computeOverallReadiness();
  let fcMastered = 0;
  let mcqCorrect = 0;
  let mcqAttempted = 0;
  let saStrong = 0;
  let calcDone = 0;

  const weekStats = weeks.map((w) => {
    const s = computeWeekProgress(w);
    fcMastered += s.fcMastered;
    mcqCorrect += s.mcqCorrect;
    mcqAttempted += s.mcqAttempted;
    saStrong += s.saStrong;
    calcDone += s.calcDone;
    return { week: w, stats: s };
  });

  const sortedByWeakest = [...weekStats].sort((a, b) => a.stats.pct - b.stats.pct);
  const focusWeek = sortedByWeakest[0]?.week || weeks[0];

  container.innerHTML = `
    <div class="page-hero">
      <div class="hero-bar">
        <div>
          <div class="page-eyebrow">Final Exam Preparation · 7 Core Lecture PDFs</div>
          <h1 class="page-title">Advanced Epidemiology Study Hub</h1>
          <p class="page-lead">
            Comprehensive active-recall workspace covering Weeks 6–12 (Interaction, Stratification &amp; Adjustment I–II, PAF, Quality Assurance &amp; Control, Communicating Results, and Public Health Policy). All research papers excluded; 100% aligned with lecture slides.
          </p>
        </div>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" data-go="${focusWeek.id}">Study ${focusWeek.weekLabel} →</button>
          <button type="button" class="btn btn-secondary" data-go="mock-exam">Start Mock Exam</button>
        </div>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Overall Readiness</div>
        <div class="kpi-value">${overall.pct}%</div>
        <div class="kpi-sub">${overall.done} / ${overall.total} items mastered</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Flashcards</div>
        <div class="kpi-value">${fcMastered} / ${statsSummary.totalFlashcards}</div>
        <div class="kpi-sub">Active-recall cards mastered</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">MCQ Accuracy</div>
        <div class="kpi-value">${mcqAttempted ? Math.round((mcqCorrect / mcqAttempted) * 100) : 0}%</div>
        <div class="kpi-sub">${mcqCorrect} correct (${mcqAttempted}/${statsSummary.totalMcqs} tried)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Short Answers</div>
        <div class="kpi-value">${saStrong} / ${statsSummary.totalShortAnswers}</div>
        <div class="kpi-sub">Self-rated strong on rubric</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Calc Drills</div>
        <div class="kpi-value">${calcDone} / ${statsSummary.totalCalculations}</div>
        <div class="kpi-sub">Step-by-step drills solved</div>
      </div>
    </div>

    <div class="section-heading">
      <span>Lectures (Weeks 6–12)</span>
      <span class="muted" style="font-size:0.82rem;font-weight:500;">Click any week for Notes, Flashcards, MCQs, Short Answers, Calculations &amp; PDF</span>
    </div>

    <div class="week-grid">
      ${weekStats
        .map(({ week: w, stats: s }) => `
          <article class="week-card">
            <div class="week-card-head">
              <span class="badge badge-accent">${w.weekLabel}</span>
              <span class="badge ${s.pct >= 75 ? 'badge-success' : s.pct >= 30 ? 'badge-warning' : ''}">${s.pct}% Ready</span>
            </div>
            <div>
              <h2 class="week-card-title">${escapeHtml(w.title)}</h2>
              <div class="week-card-meta">${escapeHtml(w.lecturer)} · ${escapeHtml(w.date)} · ${escapeHtml(w.pdfName)}</div>
            </div>
            <div class="progress-track" aria-hidden="true">
              <div class="progress-fill" style="width:${s.pct}%"></div>
            </div>
            <div class="week-card-stats">
              <span class="badge">${s.fcMastered}/${s.fcTotal} Flashcards</span>
              <span class="badge">${s.mcqCorrect}/${s.mcqTotal} MCQs</span>
              <span class="badge">${s.saStrong}/${s.saTotal} Short Ans</span>
              <span class="badge">${s.calcDone}/${s.calcTotal} Calcs</span>
            </div>
            <div class="week-card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-go="${w.id}" data-tab="notes">Open Module</button>
              <button type="button" class="btn btn-secondary btn-sm" data-go="${w.id}" data-tab="flashcards">Flashcards</button>
              <button type="button" class="btn btn-ghost btn-sm" data-open-pdf="${w.id}">PDF</button>
            </div>
          </article>
        `)
        .join('')}
    </div>

    ${
      progress.mockHistory.length
        ? `
      <div class="card">
        <h2 class="section-heading" style="margin-block-end:0.6rem;">Recent Mock Exam Attempts</h2>
        <div class="table-wrapper" tabindex="0" role="region" aria-label="Mock exam history">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>MCQ Score</th>
                <th>Calc Score</th>
                <th>Short Answer Self-Check</th>
                <th>Weakest Week</th>
              </tr>
            </thead>
            <tbody>
              ${progress.mockHistory
                .slice(-5)
                .reverse()
                .map(
                  (h) => `
                <tr>
                  <th>${escapeHtml(h.date)}</th>
                  <td data-label="MCQ Score">${h.mcqCorrect}/${h.mcqTotal} (${h.mcqPct}%)</td>
                  <td data-label="Calc Score">${h.calcCorrect}/${h.calcTotal}</td>
                  <td data-label="Short Answer">${h.saStrong}/${h.saTotal} strong</td>
                  <td data-label="Weakest Week">${escapeHtml(h.weakestWeek)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `
        : ''
    }
  `;

  container.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.go, { tab: btn.dataset.tab || 'notes' }));
  });
  container.querySelectorAll('[data-open-pdf]').forEach((btn) => {
    btn.addEventListener('click', () => openPdfModal(weekById[btn.dataset.openPdf]));
  });
}

// ============================================================================
// Shared Component Renderers (Tables, Flashcards, MCQs, Short Answers, Calcs)
// ============================================================================

function renderNoteBulletHtml(bullet) {
  if (typeof bullet === 'string') {
    return `<li>${bullet}</li>`;
  }
  return `
    <li>
      <div>${bullet.text}</div>
      <details class="note-disclosure">
        <summary>${escapeHtml(bullet.detailLabel || 'Show detailed explanation')}</summary>
        <div class="note-disclosure-body">${bullet.detail}</div>
      </details>
    </li>
  `;
}

function renderResponsiveTableHtml(table, idPrefix) {
  const captionId = `${idPrefix}-cap`;
  return `
    <div tabindex="0" role="region" aria-labelledby="${captionId}" class="table-wrapper">
      <table class="data-table">
        <caption id="${captionId}">${escapeHtml(table.caption)}</caption>
        <thead>
          <tr>
            ${table.headers.map((h) => `<th scope="col">${h}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${table.rows
            .map(
              (row) => `
            <tr>
              <th scope="row">${row[0]}</th>
              ${row
                .slice(1)
                .map((cell, idx) => `<td data-label="${escapeHtml(stripHtml(table.headers[idx + 1]))}">${cell}</td>`)
                .join('')}
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function mountFlashcardsWidget(mountEl, cards, sessionKey) {
  if (appState.fcSession.key !== sessionKey) {
    appState.fcSession = {
      key: sessionKey,
      filter: 'all',
      index: 0,
      flipped: false,
      order: cards.map((c) => c.id),
    };
  }

  const cardById = Object.fromEntries(cards.map((c) => [c.id, c]));

  function getFilteredIds() {
    const validIds = appState.fcSession.order.filter((id) => cardById[id]);
    const f = appState.fcSession.filter;
    if (f === 'all') return validIds;
    if (f === 'unseen') return validIds.filter((id) => !progress.flashcards[id]);
    if (f === 'review') return validIds.filter((id) => progress.flashcards[id] === 'again' || progress.flashcards[id] === 'review');
    if (f === 'mastered') return validIds.filter((id) => progress.flashcards[id] === 'mastered');
    return validIds;
  }

  function draw() {
    const ids = getFilteredIds();
    const counts = {
      all: cards.length,
      unseen: cards.filter((c) => !progress.flashcards[c.id]).length,
      review: cards.filter((c) => progress.flashcards[c.id] === 'again' || progress.flashcards[c.id] === 'review').length,
      mastered: cards.filter((c) => progress.flashcards[c.id] === 'mastered').length,
    };

    if (appState.fcSession.index >= ids.length) appState.fcSession.index = Math.max(0, ids.length - 1);
    const currentCard = ids.length ? cardById[ids[appState.fcSession.index]] : null;
    const status = currentCard ? progress.flashcards[currentCard.id] || 'unseen' : null;

    mountEl.innerHTML = `
      <div class="toolbar">
        <div class="filter-pills" role="group" aria-label="Filter flashcards by status">
          ${[
            ['all', `All (${counts.all})`],
            ['unseen', `Unseen (${counts.unseen})`],
            ['review', `Need Review (${counts.review})`],
            ['mastered', `Mastered (${counts.mastered})`],
          ]
            .map(
              ([val, label]) => `
            <button type="button" class="pill-btn" data-fc-filter="${val}" aria-pressed="${appState.fcSession.filter === val}">
              ${label}
            </button>
          `
            )
            .join('')}
        </div>
        <div style="display:flex;gap:0.45rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="fc-shuffle-btn">Shuffle Deck</button>
        </div>
      </div>

      ${
        !currentCard
          ? `<div class="card"><p class="muted" style="margin:0;">No flashcards match this filter. Try switching back to <strong>All</strong>.</p></div>`
          : `
        <div class="flashcard-stage">
          <div class="flashcard-box" id="fc-card-box" tabindex="0" role="button" aria-label="Flashcard. Press Space or click to flip.">
            <div class="flashcard-meta">
              <span>${currentCard.weekLabel ? `${currentCard.weekLabel} · ` : ''}Card ${appState.fcSession.index + 1} of ${ids.length} · ${escapeHtml(currentCard.slide)}</span>
              <span class="badge ${status === 'mastered' ? 'badge-success' : status === 'again' ? 'badge-danger' : status === 'review' ? 'badge-warning' : ''}">
                ${appState.fcSession.flipped ? 'Answer' : 'Question'} · ${status === 'unseen' ? 'Unseen' : status === 'again' ? 'Again' : status === 'review' ? 'Review' : 'Mastered'}
              </span>
            </div>

            <div class="flashcard-content ${appState.fcSession.flipped ? '' : 'front-text'}">
              ${appState.fcSession.flipped ? currentCard.back : currentCard.front}
            </div>

            <div class="flashcard-hint">
              <span>Click card or press <kbd>Space</kbd> to ${appState.fcSession.flipped ? 'show question' : 'reveal answer'}</span>
              <span>Keys: <kbd>←</kbd> <kbd>→</kbd> navigate · <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> rate</span>
            </div>
          </div>

          <div class="flashcard-controls">
            <div style="display:flex;gap:0.45rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="fc-prev-btn" ${appState.fcSession.index === 0 ? 'disabled' : ''}>← Prev</button>
              <button type="button" class="btn btn-primary btn-sm" id="fc-flip-btn">${appState.fcSession.flipped ? 'Show Front' : 'Reveal Answer'}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="fc-next-btn" ${appState.fcSession.index >= ids.length - 1 ? 'disabled' : ''}>Next →</button>
            </div>

            <div class="rating-group" role="group" aria-label="Rate recall confidence">
              <button type="button" class="rate-btn again ${status === 'again' ? 'active' : ''}" data-fc-rate="again">1 · Again</button>
              <button type="button" class="rate-btn review ${status === 'review' ? 'active' : ''}" data-fc-rate="review">2 · Review Soon</button>
              <button type="button" class="rate-btn mastered ${status === 'mastered' ? 'active' : ''}" data-fc-rate="mastered">3 · Mastered</button>
            </div>
          </div>
        </div>
      `
      }
    `;

    renderMathIn(mountEl);

    mountEl.querySelectorAll('[data-fc-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.fcSession.filter = btn.dataset.fcFilter;
        appState.fcSession.index = 0;
        appState.fcSession.flipped = false;
        draw();
      });
    });

    mountEl.querySelector('#fc-shuffle-btn')?.addEventListener('click', () => {
      appState.fcSession.order = shuffleArray(cards.map((c) => c.id));
      appState.fcSession.index = 0;
      appState.fcSession.flipped = false;
      draw();
    });

    const toggleFlip = () => {
      appState.fcSession.flipped = !appState.fcSession.flipped;
      draw();
    };
    mountEl.querySelector('#fc-card-box')?.addEventListener('click', toggleFlip);
    mountEl.querySelector('#fc-flip-btn')?.addEventListener('click', toggleFlip);

    mountEl.querySelector('#fc-prev-btn')?.addEventListener('click', () => {
      if (appState.fcSession.index > 0) {
        appState.fcSession.index--;
        appState.fcSession.flipped = false;
        draw();
      }
    });

    mountEl.querySelector('#fc-next-btn')?.addEventListener('click', () => {
      if (appState.fcSession.index < ids.length - 1) {
        appState.fcSession.index++;
        appState.fcSession.flipped = false;
        draw();
      }
    });

    mountEl.querySelectorAll('[data-fc-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!currentCard) return;
        progress.flashcards[currentCard.id] = btn.dataset.fcRate;
        saveProgress();
        const nextIds = getFilteredIds();
        if (appState.fcSession.index < nextIds.length - 1) {
          appState.fcSession.index++;
        }
        appState.fcSession.flipped = false;
        draw();
      });
    });
  }

  draw();
}

function mountMcqWidget(mountEl, questions, opts = {}) {
  let onlyMissed = false;

  function draw() {
    const list = onlyMissed ? questions.filter((q) => progress.mcqs[q.id] && !progress.mcqs[q.id].correct) : questions;
    const correctCount = questions.filter((q) => progress.mcqs[q.id]?.correct).length;
    const attemptedCount = questions.filter((q) => progress.mcqs[q.id] !== undefined).length;

    mountEl.innerHTML = `
      <div class="toolbar">
        <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
          <span class="badge badge-accent">Score: ${correctCount} / ${questions.length}</span>
          <span class="badge">Attempted: ${attemptedCount} / ${questions.length}</span>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button type="button" class="pill-btn" id="mcq-missed-toggle" aria-pressed="${onlyMissed}">Missed Only</button>
          <button type="button" class="btn btn-secondary btn-sm" id="mcq-reset-btn">Reset These MCQs</button>
        </div>
      </div>

      ${
        list.length === 0
          ? `<div class="card"><p class="muted" style="margin:0;">No missed MCQs in this set—great job!</p></div>`
          : `
        <div class="question-list">
          ${list
            .map((q, idx) => {
              const saved = progress.mcqs[q.id];
              const letters = ['A', 'B', 'C', 'D'];
              return `
                <article class="q-card" data-mcq-id="${q.id}">
                  <div class="q-header">
                    <span class="q-num">${q.weekLabel ? `${q.weekLabel} · ` : ''}Question ${idx + 1}</span>
                    <span class="badge">${escapeHtml(q.slide)}</span>
                  </div>
                  <p class="q-stem">${q.question}</p>
                  <div class="mcq-options">
                    ${q.options
                      .map((opt, oi) => {
                        let cls = 'mcq-option';
                        if (saved !== undefined) {
                          if (oi === q.answer) cls += ' correct';
                          else if (oi === saved.selected) cls += ' incorrect';
                        }
                        return `
                          <button type="button" class="${cls}" data-choose="${oi}" ${saved !== undefined ? 'disabled' : ''}>
                            <span class="mcq-letter">${letters[oi]}</span>
                            <span>${opt}</span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                  ${
                    saved !== undefined
                      ? `
                    <div class="explanation-box ${saved.correct ? 'correct' : 'incorrect'}">
                      <strong>${saved.correct ? 'Correct!' : `Incorrect — Correct Answer: ${letters[q.answer]}.`}</strong>
                      ${q.explanation}
                    </div>
                  `
                      : ''
                  }
                </article>
              `;
            })
            .join('')}
        </div>
      `
      }
    `;

    renderMathIn(mountEl);

    mountEl.querySelector('#mcq-missed-toggle')?.addEventListener('click', () => {
      onlyMissed = !onlyMissed;
      draw();
    });

    mountEl.querySelector('#mcq-reset-btn')?.addEventListener('click', () => {
      for (const q of questions) delete progress.mcqs[q.id];
      saveProgress();
      onlyMissed = false;
      draw();
    });

    mountEl.querySelectorAll('[data-mcq-id]').forEach((card) => {
      const qid = card.dataset.mcqId;
      const q = questions.find((item) => item.id === qid);
      card.querySelectorAll('[data-choose]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.dataset.choose);
          progress.mcqs[qid] = { selected: chosen, correct: chosen === q.answer };
          saveProgress();
          draw();
        });
      });
    });
  }

  draw();
}

function mountShortAnswersWidget(mountEl, items) {
  const revealed = new Set();

  function draw() {
    const strongCount = items.filter((s) => progress.shortAnswers[s.id]?.rating === 'strong').length;
    mountEl.innerHTML = `
      <div class="toolbar">
        <span class="badge badge-accent">Self-Rated Strong: ${strongCount} / ${items.length}</span>
        <span class="muted" style="font-size:0.82rem;">Draft your answer first, then reveal the model answer &amp; check off rubric points.</span>
      </div>

      <div class="question-list">
        ${items
          .map((item, idx) => {
            const saved = progress.shortAnswers[item.id] || { draft: '', checks: [], rating: '' };
            const isOpen = revealed.has(item.id);
            return `
              <article class="q-card" data-sa-id="${item.id}">
                <div class="q-header">
                  <span class="q-num">${item.weekLabel ? `${item.weekLabel} · ` : ''}Short Answer ${idx + 1}</span>
                  <div style="display:flex;gap:0.4rem;align-items:center;">
                    ${saved.rating ? `<span class="badge ${saved.rating === 'strong' ? 'badge-success' : saved.rating === 'partial' ? 'badge-warning' : 'badge-danger'}">${saved.rating.replace('_', ' ')}</span>` : ''}
                    <span class="badge">${escapeHtml(item.slide)}</span>
                  </div>
                </div>
                <p class="q-stem">${item.question}</p>
                <label class="sr-only" for="sa-input-${item.id}">Your written answer</label>
                <textarea class="sa-textarea" id="sa-input-${item.id}" placeholder="Type your structured exam response here (saved automatically)…">${escapeHtml(saved.draft || '')}</textarea>
                <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:space-between;">
                  <button type="button" class="btn btn-primary btn-sm" data-sa-toggle="${item.id}">
                    ${isOpen ? 'Hide Model Answer & Rubric' : 'Reveal Model Answer & Rubric'}
                  </button>
                  <div class="rating-group">
                    <button type="button" class="rate-btn again ${saved.rating === 'needs_work' ? 'active' : ''}" data-sa-rate="needs_work">Needs Work</button>
                    <button type="button" class="rate-btn review ${saved.rating === 'partial' ? 'active' : ''}" data-sa-rate="partial">Partial</button>
                    <button type="button" class="rate-btn mastered ${saved.rating === 'strong' ? 'active' : ''}" data-sa-rate="strong">Strong</button>
                  </div>
                </div>
                ${
                  isOpen
                    ? `
                  <div class="model-answer-box">
                    <div>
                      <div class="nav-group-label" style="padding:0 0 0.35rem;">Model Exam Answer</div>
                      <div style="font-size:0.9rem;white-space:pre-line;">${item.modelAnswer}</div>
                    </div>
                    <div>
                      <div class="nav-group-label" style="padding:0 0 0.35rem;">Grading Rubric Checklist (tick points you included)</div>
                      <ul class="rubric-list">
                        ${item.rubric
                          .map(
                            (pt, ri) => `
                          <li class="rubric-item">
                            <input type="checkbox" id="rub-${item.id}-${ri}" data-rubric-idx="${ri}" ${saved.checks?.includes(ri) ? 'checked' : ''}>
                            <label for="rub-${item.id}-${ri}">${pt}</label>
                          </li>
                        `
                          )
                          .join('')}
                      </ul>
                    </div>
                  </div>
                `
                    : ''
                }
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    renderMathIn(mountEl);

    mountEl.querySelectorAll('[data-sa-id]').forEach((card) => {
      const id = card.dataset.saId;
      const ensureEntry = () => {
        if (!progress.shortAnswers[id]) progress.shortAnswers[id] = { draft: '', checks: [], rating: '' };
        return progress.shortAnswers[id];
      };

      card.querySelector('textarea')?.addEventListener('input', (e) => {
        ensureEntry().draft = e.target.value;
        saveProgress();
      });

      card.querySelector('[data-sa-toggle]')?.addEventListener('click', () => {
        if (revealed.has(id)) revealed.delete(id);
        else revealed.add(id);
        draw();
      });

      card.querySelectorAll('[data-sa-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ensureEntry().rating = btn.dataset.saRate;
          saveProgress();
          draw();
        });
      });

      card.querySelectorAll('[data-rubric-idx]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const idx = Number(cb.dataset.rubricIdx);
          const entry = ensureEntry();
          const set = new Set(entry.checks || []);
          if (cb.checked) set.add(idx);
          else set.delete(idx);
          entry.checks = [...set];
          saveProgress();
        });
      });
    });
  }

  draw();
}

function mountCalculationsWidget(mountEl, drills) {
  const openSteps = new Set();

  function draw() {
    const solvedCount = drills.filter((d) => progress.calculations[d.id]?.solved).length;
    mountEl.innerHTML = `
      <div class="toolbar">
        <span class="badge badge-accent">Solved: ${solvedCount} / ${drills.length}</span>
        <span class="muted" style="font-size:0.82rem;">Enter your numeric result to verify (tolerance-aware) or reveal full step-by-step derivation.</span>
      </div>

      <div class="question-list">
        ${drills
          .map((d, idx) => {
            const saved = progress.calculations[d.id] || {};
            const showSol = openSteps.has(d.id) || (saved.solved && !saved.hideSteps);
            return `
              <article class="q-card" data-calc-id="${d.id}">
                <div class="q-header">
                  <span class="q-num">${d.weekLabel ? `${d.weekLabel} · ` : ''}Drill ${idx + 1}: ${escapeHtml(d.title)}</span>
                  <div style="display:flex;gap:0.4rem;">
                    ${saved.solved ? '<span class="badge badge-success">Solved</span>' : ''}
                    <span class="badge">${escapeHtml(d.slide)}</span>
                  </div>
                </div>
                <p class="q-stem" style="font-weight:500;">${d.prompt}</p>
                <div class="calc-input-row">
                  <label class="sr-only" for="calc-in-${d.id}">Numeric answer</label>
                  <input type="number" step="any" class="calc-input" id="calc-in-${d.id}" placeholder="Enter number…" value="${saved.lastInput ?? ''}">
                  <span class="muted" style="font-size:0.84rem;">${escapeHtml(d.unit)}</span>
                  <button type="button" class="btn btn-primary btn-sm" data-calc-check="${d.id}">Check Answer</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-calc-steps="${d.id}">
                    ${showSol ? 'Hide Steps' : 'Show Step-by-Step'}
                  </button>
                </div>
                ${
                  saved.feedback
                    ? `<div class="explanation-box ${saved.solved ? 'correct' : 'incorrect'}">${saved.feedback}</div>`
                    : ''
                }
                ${
                  showSol
                    ? `
                  <div class="model-answer-box">
                    <div class="nav-group-label" style="padding:0;">Step-by-Step Solution (Expected: ${d.expectedNumeric} ${escapeHtml(d.unit)})</div>
                    <ol class="calc-steps">
                      ${d.steps.map((s) => `<li>${s}</li>`).join('')}
                    </ol>
                  </div>
                `
                    : ''
                }
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    renderMathIn(mountEl);

    mountEl.querySelectorAll('[data-calc-id]').forEach((card) => {
      const id = card.dataset.calcId;
      const drill = drills.find((item) => item.id === id);

      card.querySelector('[data-calc-check]')?.addEventListener('click', () => {
        const valStr = card.querySelector('.calc-input').value.trim();
        const num = Number(valStr);
        if (valStr === '' || Number.isNaN(num)) {
          progress.calculations[id] = { ...(progress.calculations[id] || {}), feedback: 'Please enter a valid number first.' };
          draw();
          return;
        }
        const ok = Math.abs(num - drill.expectedNumeric) <= drill.tolerance;
        progress.calculations[id] = {
          lastInput: valStr,
          solved: ok || progress.calculations[id]?.solved || false,
          feedback: ok
            ? `Correct! Your answer (${num}) matches the expected value (${drill.expectedNumeric} ${drill.unit}).`
            : `Not quite (${num}). Double-check your setup or click "Show Step-by-Step" to review the derivation.`,
        };
        if (ok) openSteps.add(id);
        saveProgress();
        draw();
      });

      card.querySelector('[data-calc-steps]')?.addEventListener('click', () => {
        const entry = progress.calculations[id] || {};
        const currentlyShown = openSteps.has(id) || (entry.solved && !entry.hideSteps);
        if (currentlyShown) {
          openSteps.delete(id);
          if (entry.solved) entry.hideSteps = true;
        } else {
          openSteps.add(id);
          if (entry.solved) entry.hideSteps = false;
        }
        progress.calculations[id] = entry;
        draw();
      });
    });
  }

  draw();
}

// ============================================================================
// Lecture View (with Accessible Tabs per modern-web-guidance: tabs)
// ============================================================================

function renderLecture(container, week) {
  const stats = computeWeekProgress(week);
  const tabs = [
    { id: 'notes', label: 'Study Notes', count: week.sections.length },
    { id: 'flashcards', label: 'Flashcards', count: week.flashcards.length },
    { id: 'mcqs', label: 'MCQs', count: week.mcqs.length },
    { id: 'short-answers', label: 'Short Answer', count: week.shortAnswers.length },
    { id: 'calculations', label: 'Calculations', count: week.calculations.length },
  ];

  const activeTab = tabs.some((t) => t.id === appState.lectureTab) ? appState.lectureTab : 'notes';

  container.innerHTML = `
    <div class="page-hero">
      <div class="hero-bar">
        <div>
          <div class="page-eyebrow">${week.weekLabel} · ${escapeHtml(week.lecturer)} · ${escapeHtml(week.date)}</div>
          <h1 class="page-title">${escapeHtml(week.title)}</h1>
          <p class="page-lead">${week.overview}</p>
        </div>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" id="lecture-open-pdf-btn">View Original PDF</button>
          <span class="badge badge-accent" data-week-mastery="${week.id}" style="padding:0.45rem 0.75rem;">${stats.pct}% Mastered</span>
        </div>
      </div>
    </div>

    <div class="tabs-container">
      <div class="tablist" role="tablist" focusgroup="tablist nomemory" aria-label="${escapeHtml(week.weekLabel)} study sections">
        ${tabs
          .map(
            (t) => `
          <button type="button"
            role="tab"
            id="tab-${t.id}"
            data-tab-id="${t.id}"
            aria-selected="${t.id === activeTab ? 'true' : 'false'}"
            ${t.id === activeTab ? 'focusgroupstart' : ''}>
            <span>${t.label}</span>
            <span class="tab-count">${t.count}</span>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="tabpanels-stack">
        <div role="tabpanel" id="panel-notes" aria-labelledby="tab-notes" ${activeTab === 'notes' ? 'tabindex="0"' : 'hidden="until-found"'}>
          <div class="tabpanel-body">
            <section class="objectives-box">
              <h2>Exam Learning Objectives</h2>
              <ul>
                ${week.learningObjectives.map((obj) => `<li>${obj}</li>`).join('')}
              </ul>
            </section>

            ${week.sections
              .map(
                (sec, idx) => `
              <section class="card note-section">
                <h2>${escapeHtml(sec.heading)}</h2>
                ${sec.bullets ? `<ul class="note-list">${sec.bullets.map(renderNoteBulletHtml).join('')}</ul>` : ''}
                ${sec.table ? renderResponsiveTableHtml(sec.table, `${week.id}-tbl-${idx}`) : ''}
              </section>
            `
              )
              .join('')}

            <section class="card note-section">
              <h2>Key Formulas (${week.weekLabel})</h2>
              <div class="formula-grid">
                ${week.formulas
                  .map(
                    (f) => `
                  <div class="formula-card">
                    <div class="formula-name">${escapeHtml(f.name)}</div>
                    <div class="formula-math">$$${f.latex}$$</div>
                    <p class="formula-note">${f.note}</p>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </section>
          </div>
        </div>

        <div role="tabpanel" id="panel-flashcards" aria-labelledby="tab-flashcards" ${activeTab === 'flashcards' ? 'tabindex="0"' : 'hidden="until-found"'}>
          <div class="tabpanel-body" id="lecture-fc-mount"></div>
        </div>

        <div role="tabpanel" id="panel-mcqs" aria-labelledby="tab-mcqs" ${activeTab === 'mcqs' ? 'tabindex="0"' : 'hidden="until-found"'}>
          <div class="tabpanel-body" id="lecture-mcq-mount"></div>
        </div>

        <div role="tabpanel" id="panel-short-answers" aria-labelledby="tab-short-answers" ${activeTab === 'short-answers' ? 'tabindex="0"' : 'hidden="until-found"'}>
          <div class="tabpanel-body" id="lecture-sa-mount"></div>
        </div>

        <div role="tabpanel" id="panel-calculations" aria-labelledby="tab-calculations" ${activeTab === 'calculations' ? 'tabindex="0"' : 'hidden="until-found"'}>
          <div class="tabpanel-body" id="lecture-calc-mount"></div>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#lecture-open-pdf-btn')?.addEventListener('click', () => openPdfModal(week));

  mountFlashcardsWidget(container.querySelector('#lecture-fc-mount'), week.flashcards, `week-${week.id}`);
  mountMcqWidget(container.querySelector('#lecture-mcq-mount'), week.mcqs);
  mountShortAnswersWidget(container.querySelector('#lecture-sa-mount'), week.shortAnswers);
  mountCalculationsWidget(container.querySelector('#lecture-calc-mount'), week.calculations);
  renderMathIn(container.querySelector('#panel-notes'));

  // Accessible tab wiring: selection follows focus + beforematch sync for hidden="until-found"
  const tabBtns = [...container.querySelectorAll('.tablist [role="tab"]')];
  const panels = [...container.querySelectorAll('.tabpanels-stack > [role="tabpanel"]')];

  function selectTab(tabId, { focusTab = false } = {}) {
    appState.lectureTab = tabId;
    for (const btn of tabBtns) {
      const selected = btn.dataset.tabId === tabId;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      btn.toggleAttribute('focusgroupstart', selected);
      btn.tabIndex = selected ? 0 : -1;
      if (selected) {
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (focusTab) btn.focus();
      }
    }
    for (const panel of panels) {
      const match = panel.id === `panel-${tabId}`;
      if (match) {
        panel.removeAttribute('hidden');
        panel.tabIndex = 0;
      } else {
        panel.hidden = 'until-found';
        panel.removeAttribute('tabindex');
      }
    }
  }

  tabBtns.forEach((btn, idx) => {
    btn.tabIndex = btn.dataset.tabId === activeTab ? 0 : -1;
    btn.addEventListener('click', () => selectTab(btn.dataset.tabId));
    // Fallback arrow-key navigation when native focusgroup is unavailable
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectTab(tabBtns[(idx + 1) % tabBtns.length].dataset.tabId, { focusTab: true });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length].dataset.tabId, { focusTab: true });
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectTab(tabBtns[0].dataset.tabId, { focusTab: true });
      } else if (e.key === 'End') {
        e.preventDefault();
        selectTab(tabBtns[tabBtns.length - 1].dataset.tabId, { focusTab: true });
      }
    });
  });

  // Sync tab if browser find-in-page matches inside a hidden="until-found" panel
  panels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const tabId = panel.id.replace('panel-', '');
      selectTab(tabId);
    });
  });
}

// ============================================================================
// Formula & Decision Cheat Sheet
// ============================================================================

function renderFormulas(container) {
  const filteredWeeks = appState.formulaFilter === 'all' ? weeks : weeks.filter((w) => w.id === appState.formulaFilter);

  container.innerHTML = `
    <div class="page-hero">
      <div class="page-eyebrow">Quick Exam Reference · ${statsSummary.totalFormulas} Core Equations</div>
      <h1 class="page-title">Formula &amp; Decision Cheat Sheet</h1>
      <p class="page-lead">All essential epidemiologic formulas, model equations, and high-yield decision rules from Weeks 6–12 in one scannable sheet.</p>
    </div>

    <div class="toolbar" style="margin-block-end:1.25rem;">
      <div class="filter-pills" role="group" aria-label="Filter formulas by week">
        <button type="button" class="pill-btn" data-f-week="all" aria-pressed="${appState.formulaFilter === 'all'}">All Weeks</button>
        ${weeks
          .map(
            (w) => `
          <button type="button" class="pill-btn" data-f-week="${w.id}" aria-pressed="${appState.formulaFilter === w.id}">
            ${w.weekLabel}: ${escapeHtml(w.shortTitle)}
          </button>
        `
          )
          .join('')}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      ${filteredWeeks
        .map(
          (w) => `
        <section>
          <div class="section-heading">
            <span>${w.weekLabel}: ${escapeHtml(w.title)}</span>
            <button type="button" class="btn btn-ghost btn-sm" data-go-week="${w.id}">Open Lecture →</button>
          </div>
          <div class="formula-grid">
            ${w.formulas
              .map(
                (f) => `
              <div class="formula-card">
                <div class="formula-name">
                  <span>${escapeHtml(f.name)}</span>
                  <span class="badge">${w.weekLabel}</span>
                </div>
                <div class="formula-math">$$${f.latex}$$</div>
                <p class="formula-note">${f.note}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
        )
        .join('')}
    </div>
  `;

  renderMathIn(container);

  container.querySelectorAll('[data-f-week]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.formulaFilter = btn.dataset.fWeek;
      renderFormulas(container);
    });
  });

  container.querySelectorAll('[data-go-week]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.goWeek, { tab: 'notes' }));
  });
}

// ============================================================================
// All-Weeks Question Bank
// ============================================================================

function renderQuestionBank(container) {
  const activeWeeks = weeks.filter((w) => appState.bankWeeks.has(w.id));
  const tag = (items, w) => items.map((x) => ({ ...x, weekLabel: w.weekLabel, weekId: w.id }));

  let allFc = activeWeeks.flatMap((w) => tag(w.flashcards, w));
  let allMcq = activeWeeks.flatMap((w) => tag(w.mcqs, w));
  let allSa = activeWeeks.flatMap((w) => tag(w.shortAnswers, w));
  let allCalc = activeWeeks.flatMap((w) => tag(w.calculations, w));

  if (appState.bankWeakOnly) {
    allFc = allFc.filter((c) => progress.flashcards[c.id] !== 'mastered');
    allMcq = allMcq.filter((q) => !progress.mcqs[q.id]?.correct);
    allSa = allSa.filter((s) => progress.shortAnswers[s.id]?.rating !== 'strong');
    allCalc = allCalc.filter((c) => !progress.calculations[c.id]?.solved);
  }

  container.innerHTML = `
    <div class="page-hero">
      <div class="page-eyebrow">Cross-Topic Practice · Cumulative Final Review</div>
      <h1 class="page-title">All-Weeks Question Bank</h1>
      <p class="page-lead">Mix and filter questions across any combination of Weeks 6–12, or focus exclusively on weak/unmastered items.</p>
    </div>

    <div class="card" style="margin-block-end:1.25rem;">
      <div class="nav-group-label" style="padding:0 0 0.45rem;">Included Lectures</div>
      <div class="week-check-grid">
        ${weeks
          .map(
            (w) => `
          <label class="week-check-chip">
            <input type="checkbox" data-bank-week="${w.id}" ${appState.bankWeeks.has(w.id) ? 'checked' : ''}>
            <span>${w.weekLabel}: ${escapeHtml(w.shortTitle)}</span>
          </label>
        `
          )
          .join('')}
      </div>
      <div class="toolbar">
        <div class="filter-pills" role="group" aria-label="Question type">
          ${[
            ['flashcards', `Flashcards (${allFc.length})`],
            ['mcqs', `MCQs (${allMcq.length})`],
            ['short-answers', `Short Answer (${allSa.length})`],
            ['calculations', `Calculations (${allCalc.length})`],
          ]
            .map(
              ([m, lbl]) => `
            <button type="button" class="pill-btn" data-bank-mode="${m}" aria-pressed="${appState.bankMode === m}">${lbl}</button>
          `
            )
            .join('')}
        </div>
        <button type="button" class="pill-btn" id="bank-weak-btn" aria-pressed="${appState.bankWeakOnly}">
          ${appState.bankWeakOnly ? '✓ Weak / Unmastered Only' : 'Show Weak / Unmastered Only'}
        </button>
      </div>
    </div>

    <div id="bank-mount" class="tabpanel-body"></div>
  `;

  container.querySelectorAll('[data-bank-week]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) appState.bankWeeks.add(cb.dataset.bankWeek);
      else if (appState.bankWeeks.size > 1) appState.bankWeeks.delete(cb.dataset.bankWeek);
      else cb.checked = true;
      renderQuestionBank(container);
    });
  });

  container.querySelectorAll('[data-bank-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.bankMode = btn.dataset.bankMode;
      renderQuestionBank(container);
    });
  });

  container.querySelector('#bank-weak-btn')?.addEventListener('click', () => {
    appState.bankWeakOnly = !appState.bankWeakOnly;
    renderQuestionBank(container);
  });

  const mount = container.querySelector('#bank-mount');
  const key = `bank-${[...appState.bankWeeks].sort().join(',')}-${appState.bankWeakOnly}`;
  if (appState.bankMode === 'flashcards') mountFlashcardsWidget(mount, allFc, key);
  else if (appState.bankMode === 'mcqs') mountMcqWidget(mount, allMcq);
  else if (appState.bankMode === 'short-answers') mountShortAnswersWidget(mount, allSa);
  else mountCalculationsWidget(mount, allCalc);
}

// ============================================================================
// Timed Mock Exam
// ============================================================================

function stopMockTimer() {
  if (appState.mockExam.timerId) {
    clearInterval(appState.mockExam.timerId);
    appState.mockExam.timerId = null;
  }
}

function formatClock(totalSec) {
  const m = Math.floor(Math.max(0, totalSec) / 60);
  const s = Math.max(0, totalSec) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function startMockExam() {
  const m = appState.mockExam;
  const poolWeeks = weeks.filter((w) => m.selectedWeeks.has(w.id));
  const tag = (items, w) => items.map((x) => ({ ...x, weekLabel: w.weekLabel, weekId: w.id }));

  const mcqPool = shuffleArray(poolWeeks.flatMap((w) => tag(w.mcqs, w)));
  const saPool = shuffleArray(poolWeeks.flatMap((w) => tag(w.shortAnswers, w)));
  const calcPool = shuffleArray(poolWeeks.flatMap((w) => tag(w.calculations, w)));

  m.items = {
    mcqs: mcqPool.slice(0, m.mcqCount),
    shortAnswers: saPool.slice(0, m.saCount),
    calculations: calcPool.slice(0, m.calcCount),
  };
  m.answers = { mcqs: {}, shortAnswers: {}, saSelf: {}, calculations: {} };
  m.remainingSec = m.minutes * 60;
  m.phase = 'running';

  stopMockTimer();
  m.timerId = setInterval(() => {
    m.remainingSec--;
    const pill = document.getElementById('mock-timer-pill');
    if (pill) {
      pill.textContent = formatClock(m.remainingSec);
      pill.classList.toggle('urgent', m.remainingSec <= 300);
    }
    if (m.remainingSec <= 0) {
      submitMockExam();
    }
  }, 1000);

  renderMain();
}

function submitMockExam() {
  stopMockTimer();
  const m = appState.mockExam;
  m.phase = 'review';

  // Record snapshot to history
  const mcqCorrect = m.items.mcqs.filter((q) => m.answers.mcqs[q.id] === q.answer).length;
  const calcCorrect = m.items.calculations.filter((c) => {
    const val = Number(m.answers.calculations[c.id]);
    return m.answers.calculations[c.id] !== undefined && m.answers.calculations[c.id] !== '' && !Number.isNaN(val) && Math.abs(val - c.expectedNumeric) <= c.tolerance;
  }).length;

  // Per-week performance for MCQ + Calc
  const byWeek = {};
  for (const q of m.items.mcqs) {
    byWeek[q.weekId] = byWeek[q.weekId] || { label: q.weekLabel, ok: 0, total: 0 };
    byWeek[q.weekId].total++;
    if (m.answers.mcqs[q.id] === q.answer) byWeek[q.weekId].ok++;
  }
  for (const c of m.items.calculations) {
    byWeek[c.weekId] = byWeek[c.weekId] || { label: c.weekLabel, ok: 0, total: 0 };
    byWeek[c.weekId].total++;
    const val = Number(m.answers.calculations[c.id]);
    if (m.answers.calculations[c.id] !== undefined && m.answers.calculations[c.id] !== '' && !Number.isNaN(val) && Math.abs(val - c.expectedNumeric) <= c.tolerance) {
      byWeek[c.weekId].ok++;
    }
  }
  const ranked = Object.values(byWeek).sort((a, b) => a.ok / a.total - b.ok / b.total);
  const weakest = ranked[0] ? `${ranked[0].label} (${Math.round((ranked[0].ok / ranked[0].total) * 100)}%)` : '—';

  progress.mockHistory.push({
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    mcqCorrect,
    mcqTotal: m.items.mcqs.length,
    mcqPct: m.items.mcqs.length ? Math.round((mcqCorrect / m.items.mcqs.length) * 100) : 0,
    calcCorrect,
    calcTotal: m.items.calculations.length,
    saStrong: 0,
    saTotal: m.items.shortAnswers.length,
    weakestWeek: weakest,
  });
  saveProgress();
  renderMain();
}

function renderMockExam(container) {
  const m = appState.mockExam;

  if (m.phase === 'setup') {
    container.innerHTML = `
      <div class="page-hero">
        <div class="page-eyebrow">Exam Simulation · Timed &amp; Graded</div>
        <h1 class="page-title">Timed Mock Final Exam</h1>
        <p class="page-lead">Configure a mixed final exam drawing randomly across Weeks 6–12. Answers remain hidden until submission, followed by automatic grading and a weak-topic diagnostic.</p>
      </div>

      <div class="card">
        <div class="nav-group-label" style="padding:0 0 0.45rem;">Select Weeks to Include</div>
        <div class="week-check-grid">
          ${weeks
            .map(
              (w) => `
            <label class="week-check-chip">
              <input type="checkbox" data-mock-week="${w.id}" ${m.selectedWeeks.has(w.id) ? 'checked' : ''}>
              <span>${w.weekLabel}: ${escapeHtml(w.shortTitle)}</span>
            </label>
          `
            )
            .join('')}
        </div>

        <div class="exam-config-grid">
          <div class="form-field">
            <label for="mock-mcq-cnt">Multiple Choice Questions</label>
            <select id="mock-mcq-cnt">
              ${[10, 15, 20, 30, 40].map((n) => `<option value="${n}" ${m.mcqCount === n ? 'selected' : ''}>${n} MCQs</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="mock-sa-cnt">Short Answer Questions</label>
            <select id="mock-sa-cnt">
              ${[0, 3, 4, 6, 8].map((n) => `<option value="${n}" ${m.saCount === n ? 'selected' : ''}>${n} Short Answers</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="mock-calc-cnt">Calculation Drills</label>
            <select id="mock-calc-cnt">
              ${[0, 2, 3, 5, 7].map((n) => `<option value="${n}" ${m.calcCount === n ? 'selected' : ''}>${n} Calculations</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="mock-minutes">Time Limit</label>
            <select id="mock-minutes">
              ${[20, 30, 45, 60, 90].map((n) => `<option value="${n}" ${m.minutes === n ? 'selected' : ''}>${n} minutes</option>`).join('')}
            </select>
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="start-mock-btn">Start Timed Mock Exam →</button>
      </div>
    `;

    container.querySelectorAll('[data-mock-week]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) m.selectedWeeks.add(cb.dataset.mockWeek);
        else if (m.selectedWeeks.size > 1) m.selectedWeeks.delete(cb.dataset.mockWeek);
        else cb.checked = true;
      });
    });
    container.querySelector('#mock-mcq-cnt').addEventListener('change', (e) => (m.mcqCount = Number(e.target.value)));
    container.querySelector('#mock-sa-cnt').addEventListener('change', (e) => (m.saCount = Number(e.target.value)));
    container.querySelector('#mock-calc-cnt').addEventListener('change', (e) => (m.calcCount = Number(e.target.value)));
    container.querySelector('#mock-minutes').addEventListener('change', (e) => (m.minutes = Number(e.target.value)));
    container.querySelector('#start-mock-btn').addEventListener('click', startMockExam);
    return;
  }

  if (m.phase === 'running') {
    const letters = ['A', 'B', 'C', 'D'];
    const answeredMcq = Object.keys(m.answers.mcqs).length;
    container.innerHTML = `
      <div class="exam-banner">
        <div>
          <strong>Mock Exam in Progress</strong>
          <div class="muted" style="font-size:0.8rem;">MCQs answered: ${answeredMcq}/${m.items.mcqs.length} · Short Answers: ${m.items.shortAnswers.length} · Calcs: ${m.items.calculations.length}</div>
        </div>
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span class="timer-pill ${m.remainingSec <= 300 ? 'urgent' : ''}" id="mock-timer-pill">${formatClock(m.remainingSec)}</span>
          <button type="button" class="btn btn-primary btn-sm" id="submit-mock-btn">Submit Exam</button>
          <button type="button" class="btn btn-ghost btn-sm" id="cancel-mock-btn">Cancel</button>
        </div>
      </div>

      <div class="question-list">
        ${m.items.mcqs
          .map(
            (q, idx) => `
          <article class="q-card">
            <div class="q-header">
              <span class="q-num">Part I · MCQ ${idx + 1} of ${m.items.mcqs.length}</span>
              <span class="badge">${q.weekLabel}</span>
            </div>
            <p class="q-stem">${q.question}</p>
            <div class="mcq-options">
              ${q.options
                .map(
                  (opt, oi) => `
                <button type="button" class="mcq-option ${m.answers.mcqs[q.id] === oi ? 'selected' : ''}" data-mock-mcq="${q.id}" data-opt="${oi}">
                  <span class="mcq-letter">${letters[oi]}</span>
                  <span>${opt}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </article>
        `
          )
          .join('')}

        ${m.items.calculations
          .map(
            (c, idx) => `
          <article class="q-card">
            <div class="q-header">
              <span class="q-num">Part II · Calculation ${idx + 1}: ${escapeHtml(c.title)}</span>
              <span class="badge">${c.weekLabel}</span>
            </div>
            <p class="q-stem" style="font-weight:500;">${c.prompt}</p>
            <div class="calc-input-row">
              <input type="number" step="any" class="calc-input" data-mock-calc="${c.id}" value="${escapeHtml(m.answers.calculations[c.id] ?? '')}" placeholder="Numeric answer…">
              <span class="muted" style="font-size:0.84rem;">${escapeHtml(c.unit)}</span>
            </div>
          </article>
        `
          )
          .join('')}

        ${m.items.shortAnswers
          .map(
            (s, idx) => `
          <article class="q-card">
            <div class="q-header">
              <span class="q-num">Part III · Short Answer ${idx + 1}</span>
              <span class="badge">${s.weekLabel}</span>
            </div>
            <p class="q-stem">${s.question}</p>
            <textarea class="sa-textarea" data-mock-sa="${s.id}" placeholder="Write your exam answer…">${escapeHtml(m.answers.shortAnswers[s.id] ?? '')}</textarea>
          </article>
        `
          )
          .join('')}
      </div>
    `;

    renderMathIn(container);

    container.querySelectorAll('[data-mock-mcq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        m.answers.mcqs[btn.dataset.mockMcq] = Number(btn.dataset.opt);
        renderMockExam(container);
      });
    });
    container.querySelectorAll('[data-mock-calc]').forEach((inp) => {
      inp.addEventListener('input', () => {
        m.answers.calculations[inp.dataset.mockCalc] = inp.value;
      });
    });
    container.querySelectorAll('[data-mock-sa]').forEach((ta) => {
      ta.addEventListener('input', () => {
        m.answers.shortAnswers[ta.dataset.mockSa] = ta.value;
      });
    });
    container.querySelector('#submit-mock-btn').addEventListener('click', submitMockExam);
    container.querySelector('#cancel-mock-btn').addEventListener('click', () => {
      stopMockTimer();
      m.phase = 'setup';
      renderMain();
    });
    return;
  }

  // Review phase
  const letters = ['A', 'B', 'C', 'D'];
  const mcqCorrect = m.items.mcqs.filter((q) => m.answers.mcqs[q.id] === q.answer).length;
  const calcResults = m.items.calculations.map((c) => {
    const raw = m.answers.calculations[c.id];
    const num = Number(raw);
    const ok = raw !== undefined && raw !== '' && !Number.isNaN(num) && Math.abs(num - c.expectedNumeric) <= c.tolerance;
    return { c, raw, ok };
  });
  const calcCorrect = calcResults.filter((r) => r.ok).length;

  const byWeek = {};
  for (const q of m.items.mcqs) {
    byWeek[q.weekId] = byWeek[q.weekId] || { id: q.weekId, label: q.weekLabel, ok: 0, total: 0 };
    byWeek[q.weekId].total++;
    if (m.answers.mcqs[q.id] === q.answer) byWeek[q.weekId].ok++;
  }
  for (const { c, ok } of calcResults) {
    byWeek[c.weekId] = byWeek[c.weekId] || { id: c.weekId, label: c.weekLabel, ok: 0, total: 0 };
    byWeek[c.weekId].total++;
    if (ok) byWeek[c.weekId].ok++;
  }

  container.innerHTML = `
    <div class="page-hero">
      <div class="hero-bar">
        <div>
          <div class="page-eyebrow">Mock Exam Complete · Diagnostic Breakdown</div>
          <h1 class="page-title">Results &amp; Answer Review</h1>
        </div>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" id="new-mock-btn">Take Another Mock Exam</button>
          <button type="button" class="btn btn-secondary" data-go-dash>Back to Dashboard</button>
        </div>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">MCQ Score</div>
        <div class="kpi-value">${mcqCorrect} / ${m.items.mcqs.length}</div>
        <div class="kpi-sub">${m.items.mcqs.length ? Math.round((mcqCorrect / m.items.mcqs.length) * 100) : 0}% accuracy</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Calculations</div>
        <div class="kpi-value">${calcCorrect} / ${m.items.calculations.length}</div>
        <div class="kpi-sub">Auto-checked numeric tolerance</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Short Answers</div>
        <div class="kpi-value">${Object.values(m.answers.saSelf).filter((v) => v === 'strong').length} / ${m.items.shortAnswers.length}</div>
        <div class="kpi-sub">Self-rated strong below</div>
      </div>
    </div>

    <div class="card" style="margin-block-end:1.5rem;">
      <h2 class="section-heading">Performance by Week (Weakest First)</h2>
      <div class="week-card-stats">
        ${Object.values(byWeek)
          .sort((a, b) => a.ok / a.total - b.ok / b.total)
          .map((row) => {
            const pct = Math.round((row.ok / row.total) * 100);
            return `
              <button type="button" class="pill-btn" data-review-week="${row.id}">
                ${row.label}: ${row.ok}/${row.total} (${pct}%) → Review
              </button>
            `;
          })
          .join('')}
      </div>
    </div>

    <div class="question-list">
      ${m.items.mcqs
        .map((q, idx) => {
          const chosen = m.answers.mcqs[q.id];
          const ok = chosen === q.answer;
          return `
            <article class="q-card">
              <div class="q-header">
                <span class="q-num">MCQ ${idx + 1} · ${q.weekLabel} (${escapeHtml(q.slide)})</span>
                <span class="badge ${ok ? 'badge-success' : 'badge-danger'}">${ok ? 'Correct' : 'Missed'}</span>
              </div>
              <p class="q-stem">${q.question}</p>
              <div class="mcq-options">
                ${q.options
                  .map((opt, oi) => {
                    let cls = 'mcq-option';
                    if (oi === q.answer) cls += ' correct';
                    else if (oi === chosen) cls += ' incorrect';
                    return `<button type="button" class="${cls}" disabled><span class="mcq-letter">${letters[oi]}</span><span>${opt}</span></button>`;
                  })
                  .join('')}
              </div>
              <div class="explanation-box ${ok ? 'correct' : 'incorrect'}">
                <strong>Answer: ${letters[q.answer]}.</strong> ${q.explanation}
              </div>
            </article>
          `;
        })
        .join('')}

      ${calcResults
        .map(
          ({ c, raw, ok }, idx) => `
        <article class="q-card">
          <div class="q-header">
            <span class="q-num">Calculation ${idx + 1} · ${c.weekLabel}: ${escapeHtml(c.title)}</span>
            <span class="badge ${ok ? 'badge-success' : 'badge-danger'}">${ok ? 'Correct' : 'Review'}</span>
          </div>
          <p class="q-stem" style="font-weight:500;">${c.prompt}</p>
          <p style="font-size:0.88rem;">Your answer: <strong>${raw !== undefined && raw !== '' ? escapeHtml(raw) : '(blank)'}</strong> · Expected: <strong>${c.expectedNumeric} ${escapeHtml(c.unit)}</strong></p>
          <div class="model-answer-box">
            <ol class="calc-steps">${c.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
          </div>
        </article>
      `
        )
        .join('')}

      ${m.items.shortAnswers
        .map((s, idx) => {
          const rating = m.answers.saSelf[s.id] || '';
          return `
            <article class="q-card">
              <div class="q-header">
                <span class="q-num">Short Answer ${idx + 1} · ${s.weekLabel} (${escapeHtml(s.slide)})</span>
                <div class="rating-group">
                  <button type="button" class="rate-btn again ${rating === 'needs_work' ? 'active' : ''}" data-mock-sa-rate="${s.id}" data-val="needs_work">Needs Work</button>
                  <button type="button" class="rate-btn review ${rating === 'partial' ? 'active' : ''}" data-mock-sa-rate="${s.id}" data-val="partial">Partial</button>
                  <button type="button" class="rate-btn mastered ${rating === 'strong' ? 'active' : ''}" data-mock-sa-rate="${s.id}" data-val="strong">Strong</button>
                </div>
              </div>
              <p class="q-stem">${s.question}</p>
              <div class="card" style="background:var(--bg);margin-block-end:0.75rem;font-size:0.88rem;">
                <strong>Your response:</strong> ${escapeHtml(m.answers.shortAnswers[s.id] || '(No response entered)')}
              </div>
              <div class="model-answer-box">
                <div><strong>Model Answer:</strong> ${s.modelAnswer}</div>
                <ul class="rubric-list">${s.rubric.map((r) => `<li class="rubric-item">✓ ${r}</li>`).join('')}</ul>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  renderMathIn(container);

  container.querySelector('#new-mock-btn').addEventListener('click', () => {
    m.phase = 'setup';
    renderMain();
  });
  container.querySelector('[data-go-dash]').addEventListener('click', () => navigate('dashboard'));
  container.querySelectorAll('[data-review-week]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.reviewWeek, { tab: 'notes' }));
  });
  container.querySelectorAll('[data-mock-sa-rate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      m.answers.saSelf[btn.dataset.mockSaRate] = btn.dataset.val;
      if (progress.mockHistory.length) {
        progress.mockHistory[progress.mockHistory.length - 1].saStrong = Object.values(m.answers.saSelf).filter((v) => v === 'strong').length;
        saveProgress();
      }
      renderMockExam(container);
    });
  });
}

// ============================================================================
// Global Search Index & Modal (Ctrl+K)
// ============================================================================

const searchIndex = [];
for (const w of weeks) {
  for (const sec of w.sections) {
    const bulletTexts = (sec.bullets || []).map((b) => (typeof b === 'string' ? b : `${b.text} ${b.detail || ''}`));
    const body = [
      ...bulletTexts,
      ...(sec.table ? [sec.table.caption, ...sec.table.rows.flat()] : []),
    ]
      .map(stripHtml)
      .join(' ');
    searchIndex.push({
      type: 'Study Note',
      weekId: w.id,
      weekLabel: w.weekLabel,
      tab: 'notes',
      title: sec.heading,
      text: body,
    });
  }
  for (const f of w.formulas) {
    searchIndex.push({
      type: 'Formula',
      weekId: w.id,
      weekLabel: w.weekLabel,
      tab: 'notes',
      title: f.name,
      text: `${f.latex} ${f.note}`,
    });
  }
  for (const c of w.flashcards) {
    searchIndex.push({
      type: 'Flashcard',
      weekId: w.id,
      weekLabel: w.weekLabel,
      tab: 'flashcards',
      title: stripHtml(c.front),
      text: stripHtml(c.back),
    });
  }
  for (const q of w.mcqs) {
    searchIndex.push({
      type: 'MCQ',
      weekId: w.id,
      weekLabel: w.weekLabel,
      tab: 'mcqs',
      title: stripHtml(q.question),
      text: `${q.options.join(' ')} ${stripHtml(q.explanation)}`,
    });
  }
  for (const s of w.shortAnswers) {
    searchIndex.push({
      type: 'Short Answer',
      weekId: w.id,
      weekLabel: w.weekLabel,
      tab: 'short-answers',
      title: stripHtml(s.question),
      text: stripHtml(s.modelAnswer),
    });
  }
  for (const d of w.calculations) {
    searchIndex.push({
      type: 'Calculation',
      weekId: w.id,
      weekLabel: w.weekLabel,
      tab: 'calculations',
      title: d.title,
      text: stripHtml(d.prompt),
    });
  }
}

function safeMathSnippet(text, maxLen = 180) {
  let s = text.slice(0, maxLen);
  const dollarCount = (s.match(/\$/g) || []).length;
  if (dollarCount % 2 === 1) {
    s = s.slice(0, s.lastIndexOf('$')).trimEnd();
  }
  return text.length > maxLen ? `${s}…` : s;
}

function renderSearchResults(query) {
  const box = document.getElementById('search-results');
  const q = query.trim().toLowerCase();
  if (!q) {
    box.innerHTML = `<p class="muted" style="font-size:0.86rem;margin:0.3rem 0;">Type any topic — e.g., <em>RERI</em>, <em>Mantel-Haenszel</em>, <em>Mendelian</em>, <em>Levin</em>, <em>Bland-Altman</em>, <em>SMOG</em>, <em>Rothman</em>, <em>funnel plot</em>.</p>`;
    return;
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const hits = searchIndex
    .filter((entry) => {
      const hay = `${entry.weekLabel} ${entry.type} ${entry.title} ${entry.text}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    })
    .slice(0, 25);

  if (!hits.length) {
    box.innerHTML = `<p class="muted" style="font-size:0.86rem;">No matches found for "${escapeHtml(query)}".</p>`;
    return;
  }

  box.innerHTML = hits
    .map(
      (h, idx) => `
    <button type="button" class="search-hit" data-hit-idx="${idx}">
      <span class="search-hit-meta">${h.weekLabel} · ${h.type}</span>
      <span class="search-hit-title">${escapeHtml(h.title)}</span>
      <span class="search-hit-snippet">${escapeHtml(safeMathSnippet(h.text, 180))}</span>
    </button>
  `
    )
    .join('');

  box.querySelectorAll('[data-hit-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hit = hits[Number(btn.dataset.hitIdx)];
      document.getElementById('search-dialog').close();
      navigate(hit.weekId, { tab: hit.tab });
    });
  });

  renderMathIn(box);
}

// ============================================================================
// Main Render Router & Keyboard Shortcuts
// ============================================================================

function renderMain() {
  const main = document.getElementById('main-content');
  if (appState.route === 'dashboard') {
    renderDashboard(main);
  } else if (appState.route === 'formulas') {
    renderFormulas(main);
  } else if (appState.route === 'bank') {
    renderQuestionBank(main);
  } else if (appState.route === 'mock-exam') {
    renderMockExam(main);
  } else if (weekById[appState.route]) {
    renderLecture(main, weekById[appState.route]);
  }
  updateSidebarStats();
}

function init() {
  buildLectureNav();
  initDialogs();
  syncThemeSettingsUI();

  // Sidebar navigation delegation
  document.getElementById('sidebar').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-link[data-route]');
    if (btn) navigate(btn.dataset.route);
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('sidebar-scrim');
  menuBtn.addEventListener('click', () => {
    const willOpen = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', willOpen);
    scrim.hidden = !willOpen;
    menuBtn.setAttribute('aria-expanded', String(willOpen));
  });
  scrim.addEventListener('click', closeMobileSidebar);

  // Theme controls
  document.getElementById('theme-toggle-btn').addEventListener('click', toggleComfortTheme);
  for (const radio of document.querySelectorAll('input[name="theme-pref"]')) {
    radio.addEventListener('change', (e) => setThemePreference(e.target.value));
  }

  // Search modal
  const searchDialog = document.getElementById('search-dialog');
  const searchInput = document.getElementById('search-input');
  document.getElementById('open-search-btn').addEventListener('click', () => {
    searchDialog.showModal();
    renderSearchResults(searchInput.value);
    searchInput.select();
  });
  searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));

  // Settings modal
  const settingsDialog = document.getElementById('settings-dialog');
  document.getElementById('open-settings-btn').addEventListener('click', () => {
    syncThemeSettingsUI();
    document.getElementById('settings-status-msg').textContent = '';
    settingsDialog.showModal();
  });

  document.getElementById('export-progress-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'advanced-epi-study-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    document.getElementById('settings-status-msg').textContent = 'Progress JSON downloaded.';
  });

  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    if (!window.confirm('Reset all saved flashcard ratings, MCQ history, short-answer drafts, and mock exam records?')) return;
    progress = { flashcards: {}, mcqs: {}, shortAnswers: {}, calculations: {}, mockHistory: [] };
    saveProgress();
    document.getElementById('settings-status-msg').textContent = 'All study progress has been reset.';
    renderMain();
  });

  // Global keyboard shortcuts (Ctrl+K search; Flashcard shortcuts when viewing flashcards)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (!searchDialog.open) {
        searchDialog.showModal();
        renderSearchResults(searchInput.value);
        searchInput.select();
      }
      return;
    }

    // Ignore flashcard shortcuts while typing in inputs/textareas or modals
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.querySelector('dialog[open]')) return;

    const fcBox = document.getElementById('fc-card-box');
    if (fcBox && fcBox.offsetParent !== null) {
      if (e.code === 'Space') {
        e.preventDefault();
        document.getElementById('fc-flip-btn')?.click();
      } else if (e.key === 'ArrowRight') {
        document.getElementById('fc-next-btn')?.click();
      } else if (e.key === 'ArrowLeft') {
        document.getElementById('fc-prev-btn')?.click();
      } else if (e.key === '1') {
        document.querySelector('[data-fc-rate="again"]')?.click();
      } else if (e.key === '2') {
        document.querySelector('[data-fc-rate="review"]')?.click();
      } else if (e.key === '3') {
        document.querySelector('[data-fc-rate="mastered"]')?.click();
      }
    }
  });

  navigate('dashboard');
}

init();
