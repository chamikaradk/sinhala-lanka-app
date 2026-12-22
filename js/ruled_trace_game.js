// Trace on Ruled Paper — Technically Correct Sinhala Letter Writing Game
// Complete 60-letter සිංහල වර්ණමාලාව (18 Vowels + 42 Consonants & Modifiers)
// Based on the National Education Commission (Sri Lanka) 5-Rule Sinhala Writing Guide (රේඛා 5 පොත)

import { KAHAVANU_ICON_HTML } from './abroad_data.js?v=55';
import {
  startPenScratch,
  updatePenScratch,
  stopPenScratch,
  playPaperClearSound,
  playSandSuccessChime
} from './audio.js?v=68';
import { RULED_TRACE_LETTERS } from './ruled_trace_data.js?v=3';

export { RULED_TRACE_LETTERS };

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==================== HTML SHELL RENDERER ====================

export function renderRuledTraceGameShell(state, activeTier) {
  const idx = (state.ruledTraceIndex || 0) % RULED_TRACE_LETTERS.length;
  const cur = RULED_TRACE_LETTERS[idx];
  const mastered = Array.isArray(state.ruledTraceMastered) ? state.ruledTraceMastered : [];
  const isMastered = mastered.includes(cur.id);
  const tierCoins =
    activeTier === '5-10'
      ? state.kidsCoins || 0
      : activeTier === '17+'
      ? state.academyCoins || 0
      : state.explorerCoins || 0;

  const vowelCount = RULED_TRACE_LETTERS.filter((x) => x.group === 'vowel').length;
  const consonantCount = RULED_TRACE_LETTERS.filter((x) => x.group === 'consonant').length;

  const renderGroupPills = (groupKey) =>
    RULED_TRACE_LETTERS.map((item, i) => ({ item, i }))
      .filter(({ item }) => item.group === groupKey)
      .map(({ item, i }) => {
        const done = mastered.includes(item.id);
        return `
          <button
            class="rtrace-letter-pill ${i === idx ? 'active' : ''} ${done ? 'mastered' : ''}"
            data-rtrace-idx="${i}"
            type="button"
            title="${escapeHtml(item.name)} (${escapeHtml(item.phonetic)})"
          >
            <span class="sinhala-text">${item.letter}</span>
            ${done ? '<span class="rtrace-check" aria-hidden="true">✓</span>' : ''}
          </button>
        `;
      })
      .join('');

  return `
    <div class="rtrace-shell">
      <div class="rtrace-header-card">
        <div class="rtrace-header-top">
          <div>
            <div class="rtrace-kicker">📘 සිංහල වර්ණමාලාව • Official 5-Line Sinhala Handwriting Method</div>
            <h3 class="rtrace-title">Trace on Ruled Paper</h3>
          </div>
          <div class="rtrace-badges">
            <span class="rtrace-stat-pill">✍️ <strong>${mastered.length}/${RULED_TRACE_LETTERS.length}</strong> mastered</span>
            <span class="rtrace-stat-pill">${KAHAVANU_ICON_HTML} <strong>${tierCoins}</strong></span>
          </div>
        </div>

        <div class="rtrace-group-row">
          <span class="rtrace-group-label">ස්වර • Vowels (${vowelCount})</span>
          <div class="rtrace-letter-strip" role="group" aria-label="Select a Sinhala vowel">
            ${renderGroupPills('vowel')}
          </div>
        </div>

        <div class="rtrace-group-row" style="margin-top:10px">
          <span class="rtrace-group-label">ව්‍යඤ්ජන • Consonants (${consonantCount})</span>
          <div class="rtrace-letter-strip" role="group" aria-label="Select a Sinhala consonant">
            ${renderGroupPills('consonant')}
          </div>
        </div>
      </div>

      <div class="rtrace-stage-card">
        <div class="rtrace-info-bar">
          <div class="rtrace-letter-meta">
            <div class="rtrace-big-glyph sinhala-text">${cur.letter}</div>
            <div>
              <div class="rtrace-letter-name">
                <strong>${escapeHtml(cur.name)}</strong>
                <span class="rtrace-phonetic">“${escapeHtml(cur.phonetic)}”</span>
                <span class="rtrace-rule-tag">${escapeHtml(cur.ruleRange)}</span>
                ${isMastered ? '<span class="rtrace-done-tag">✓ Mastered</span>' : ''}
              </div>
              <div class="rtrace-example">${escapeHtml(cur.example)}</div>
              <div class="rtrace-tip">${escapeHtml(cur.tip)}</div>
            </div>
          </div>

          <div class="rtrace-controls">
            <button class="action-chip rtrace-demo-btn" id="btn-rtrace-replay" type="button">
              ▶ Replay Animation
            </button>
            <button
              class="action-chip"
              data-speak-glyph="${escapeHtml(cur.letter)}"
              data-speak-phonetic="${escapeHtml(cur.phonetic)}"
              type="button"
            >
              🔊 Hear Letter
            </button>
            <button class="action-chip" id="btn-rtrace-helpers" type="button">
              📏 Helper Lines: On
            </button>
            <button class="action-chip" id="btn-rtrace-numbers" type="button">
              🔢 Numbers: On
            </button>
          </div>
        </div>

        <div class="rtrace-phase-banner watching" id="rtrace-phase-banner">
          <span class="rtrace-phase-dot"></span>
          <span id="rtrace-phase-text">👀 Watch closely — the fountain pen is showing you the exact stroke order!</span>
          <button class="rtrace-skip-demo-btn" id="btn-rtrace-start-now" type="button">Trace Now →</button>
        </div>

        <div class="rtrace-canvas-wrap">
          <canvas
            id="rtrace-canvas"
            width="760"
            height="430"
            aria-label="5-line ruled paper tracing canvas for ${escapeHtml(cur.letter)}"
          ></canvas>
        </div>

        <div class="rtrace-progress-row">
          <div class="rtrace-progress-track">
            <div class="rtrace-progress-fill" id="rtrace-progress-fill" style="width:0%"></div>
          </div>
          <span class="rtrace-progress-label" id="rtrace-progress-label">0% traced</span>
        </div>

        <div class="rtrace-actions">
          <button class="btn btn-outline" id="btn-rtrace-clear" type="button">↺ Clear &amp; Retry</button>
          <button class="btn btn-outline" id="btn-rtrace-speed" type="button">🐢 Slow Demo: Off</button>
          <button class="btn btn-primary" id="btn-rtrace-next" type="button">Next Letter →</button>
        </div>

        <div id="rtrace-feedback" class="sand-feedback hidden" role="status" aria-live="polite"></div>

        <div id="rtrace-result-modal" class="rtrace-result-modal hidden" role="dialog" aria-modal="true" aria-labelledby="rtrace-modal-title">
          <div class="rtrace-result-card">
            <button class="rtrace-result-close" id="btn-rtrace-modal-close" type="button" aria-label="Close">×</button>
            <div class="rtrace-result-stars" id="rtrace-modal-stars">⭐⭐⭐</div>
            <div class="rtrace-result-glyph sinhala-text" id="rtrace-modal-glyph">${cur.letter}</div>
            <h3 class="rtrace-result-title" id="rtrace-modal-title">Master Calligrapher!</h3>
            <div class="rtrace-result-score-pill" id="rtrace-modal-score">95% Accuracy</div>
            <p class="rtrace-result-msg" id="rtrace-modal-msg"></p>
            <div class="rtrace-result-reward hidden" id="rtrace-modal-reward"></div>
            <div class="rtrace-result-actions">
              <button class="btn btn-outline" id="btn-rtrace-modal-retry" type="button">↺ Trace Again</button>
              <button class="btn btn-primary" id="btn-rtrace-modal-next" type="button">Next Letter →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== INTERACTIVE MULTI-STROKE CANVAS ENGINE ====================

export function initRuledTraceGame({ state, onLetterMastered, onSelectIndex }) {
  const canvas = document.getElementById('rtrace-canvas');
  if (!canvas) return () => {};
  const isPhone = window.innerWidth <= 600;
  const isTablet = !isPhone && window.innerWidth <= 1024;
  const isTouchDevice =
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
    navigator.maxTouchPoints > 0 ||
    window.innerWidth <= 1024;

  // Phone: vertically elongated rectangle; Tablet: square; Desktop: wide ruled sheet
  canvas.width = isPhone ? 440 : isTablet ? 640 : 760;
  canvas.height = isPhone ? 600 : isTablet ? 640 : 430;
  const ctx = canvas.getContext('2d');

  const W = canvas.width;
  const H = canvas.height;
  const marginX = isPhone ? 38 : isTablet ? 52 : 64;

  const idx = (state.ruledTraceIndex || 0) % RULED_TRACE_LETTERS.length;
  const letterObj = RULED_TRACE_LETTERS[idx];
  const rawStrokes = letterObj.buildStrokes();

  // Compute letter horizontal extent in unit coordinates so we maximize letter size cleanly on every screen
  let minUX = Infinity, maxUX = -Infinity;
  rawStrokes.forEach((st) => {
    st.forEach(([ux]) => {
      if (ux < minUX) minUX = ux;
      if (ux > maxUX) maxUX = ux;
    });
  });
  const spanUX = Math.max(2.6, maxUX - minUX);
  const midUX = (minUX + maxUX) / 2;

  const padTop = isPhone ? 24 : isTablet ? 28 : 34;
  const padBottom = isPhone ? 24 : isTablet ? 28 : 34;
  const usableH = H - padTop - padBottom;
  const usableW = W - marginX - (isPhone ? 28 : 44);
  const unitPx = Math.min(usableH / 8, usableW / (spanUX + 0.55));
  const originY = (H - unitPx * 8) / 2;
  const originX = marginX + (W - marginX - 16) / 2 - midUX * unitPx;

  const toCanvas = (ux, uy) => [originX + ux * unitPx, originY + uy * unitPx];
  const strokesPx = rawStrokes.map((st) => st.map(([ux, uy]) => toCanvas(ux, uy)));
  const totalPtsAll = strokesPx.reduce((sum, st) => sum + st.length, 0);

  const waypointsPx = letterObj.waypoints.map((wp) => {
    const [cx, cy] = toCanvas(wp.x, wp.y);
    return { n: wp.n, x: cx, y: cy };
  });

  // UI elements
  const phaseBanner = document.getElementById('rtrace-phase-banner');
  const phaseText = document.getElementById('rtrace-phase-text');
  const startNowBtn = document.getElementById('btn-rtrace-start-now');
  const replayBtn = document.getElementById('btn-rtrace-replay');
  const clearBtn = document.getElementById('btn-rtrace-clear');
  const speedBtn = document.getElementById('btn-rtrace-speed');
  const nextBtn = document.getElementById('btn-rtrace-next');
  const helpersBtn = document.getElementById('btn-rtrace-helpers');
  const numbersBtn = document.getElementById('btn-rtrace-numbers');
  const progressFill = document.getElementById('rtrace-progress-fill');
  const progressLabel = document.getElementById('rtrace-progress-label');
  const feedbackEl = document.getElementById('rtrace-feedback');
  const resultModal = document.getElementById('rtrace-result-modal');
  const modalStars = document.getElementById('rtrace-modal-stars');
  const modalGlyph = document.getElementById('rtrace-modal-glyph');
  const modalTitle = document.getElementById('rtrace-modal-title');
  const modalScore = document.getElementById('rtrace-modal-score');
  const modalMsg = document.getElementById('rtrace-modal-msg');
  const modalReward = document.getElementById('rtrace-modal-reward');
  const modalCloseBtn = document.getElementById('btn-rtrace-modal-close');
  const modalRetryBtn = document.getElementById('btn-rtrace-modal-retry');
  const modalNextBtn = document.getElementById('btn-rtrace-modal-next');

  let mode = 'demo'; // 'demo' | 'trace' | 'complete'
  let showHelpers = true;
  let showNumbers = true;
  let slowDemo = false;
  let demoProgress = 0; // 0..1 across all strokes
  let demoPauseFrames = 0;
  let pulsePhase = 0;

  let isDrawing = false;
  let activePointerId = null;
  let userStrokes = [];
  let currentUserStroke = null;
  let activeStrokeIdx = 0;
  let highestIdx = 0;
  let totalSamples = 0;
  let onTrackSamples = 0;
  let onTrackDistSum = 0;
  let offTrackHintTimer = 0;
  let lastPointerPos = null;
  let rafId = null;
  let destroyed = false;

  // Strict calligraphy rules: tight corridor + strict sequential checkpoints
  const HIT_RADIUS = Math.max(16, unitPx * 0.38);
  const LOOKAHEAD = 5;

  function hideResultModal() {
    if (resultModal) resultModal.classList.add('hidden');
  }

  function updatePhaseUi() {
    if (!phaseBanner || !phaseText) return;
    phaseBanner.classList.remove('watching', 'tracing', 'done');
    if (mode === 'demo') {
      phaseBanner.classList.add('watching');
      phaseText.textContent = `👀 Watch closely — see how ${letterObj.letter} is written from ① to the end!`;
      if (startNowBtn) startNowBtn.style.display = '';
    } else if (mode === 'trace') {
      phaseBanner.classList.add('tracing');
      const multiNote = strokesPx.length > 1 ? ` (Stroke ${activeStrokeIdx + 1} of ${strokesPx.length})` : '';
      phaseText.textContent = `✍️ Your turn!${multiNote} Place your pen on the glowing green dot and follow the path.`;
      if (startNowBtn) startNowBtn.style.display = 'none';
    } else {
      phaseBanner.classList.add('done');
      phaseText.textContent = `🎉 Wonderful! You traced ${letterObj.letter} in the exact official stroke order!`;
      if (startNowBtn) startNowBtn.style.display = 'none';
    }
  }

  function updateProgressUi() {
    let completedPts = 0;
    for (let s = 0; s < activeStrokeIdx; s++) completedPts += strokesPx[s].length;
    if (activeStrokeIdx < strokesPx.length) completedPts += highestIdx;
    const pct = mode === 'complete' ? 100 : Math.min(99, Math.round((completedPts / Math.max(1, totalPtsAll - 1)) * 100));
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressLabel) progressLabel.textContent = `${pct}% traced`;
  }

  function startDemo() {
    mode = 'demo';
    demoProgress = 0;
    demoPauseFrames = 0;
    userStrokes = [];
    currentUserStroke = null;
    activeStrokeIdx = 0;
    highestIdx = 0;
    totalSamples = 0;
    onTrackSamples = 0;
    onTrackDistSum = 0;
    offTrackHintTimer = 0;
    if (feedbackEl) feedbackEl.classList.add('hidden');
    hideResultModal();
    updatePhaseUi();
    updateProgressUi();
  }

  function startTracingMode() {
    mode = 'trace';
    userStrokes = [];
    currentUserStroke = null;
    activeStrokeIdx = 0;
    highestIdx = 0;
    totalSamples = 0;
    onTrackSamples = 0;
    onTrackDistSum = 0;
    offTrackHintTimer = 0;
    if (feedbackEl) feedbackEl.classList.add('hidden');
    hideResultModal();
    updatePhaseUi();
    updateProgressUi();
  }

  function drawPaperBackground() {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#fffdf7');
    grad.addColorStop(1, '#faf4e6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(220, 68, 68, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(marginX, 0);
    ctx.lineTo(marginX, H);
    ctx.stroke();

    const y3 = originY + 3 * unitPx;
    const y4 = originY + 6 * unitPx;
    ctx.fillStyle = 'rgba(37, 99, 235, 0.035)';
    ctx.fillRect(marginX + 1, y3, W - marginX - 14, y4 - y3);

    const lines = [
      { u: 0, label: '1', main: true, color: '#dc2626' },
      { u: 1, label: '1.1', main: false, color: '#60a5fa' },
      { u: 2, label: '2', main: true, color: '#2563eb' },
      { u: 3, label: '3', main: true, color: '#2563eb' },
      { u: 4, label: '3.1', main: false, color: '#60a5fa' },
      { u: 5, label: '3.2', main: false, color: '#60a5fa' },
      { u: 6, label: '4', main: true, color: '#2563eb' },
      { u: 7, label: '4.1', main: false, color: '#60a5fa' },
      { u: 8, label: '5', main: true, color: '#dc2626' }
    ];

    lines.forEach((ln) => {
      if (!ln.main && !showHelpers) return;
      const y = originY + ln.u * unitPx;
      ctx.save();
      ctx.beginPath();
      if (!ln.main) {
        ctx.setLineDash([6, 6]);
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.1;
      } else {
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = 0.85;
      }
      ctx.strokeStyle = ln.color;
      ctx.moveTo(marginX - 6, y);
      ctx.lineTo(W - 22, y);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.font = ln.main ? '700 13px "Plus Jakarta Sans", sans-serif' : '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = ln.main ? ln.color : '#64748b';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(ln.label, marginX - 14, y);
      ctx.restore();
    });
  }

  function strokePolyline(points, count, color, width, alpha = 1, dashed = false) {
    if (count < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (dashed) ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < count; i++) {
      ctx.lineTo(points[i][0], points[i][1]);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawDirectionalArrow(pts, idxOnPath, color, customSize = null) {
    if (idxOnPath < 2 || idxOnPath >= pts.length - 1) return;
    const pPrev = pts[idxOnPath - 2];
    const pCurr = pts[idxOnPath];
    const angle = Math.atan2(pCurr[1] - pPrev[1], pCurr[0] - pPrev[0]);
    const size = customSize || (isTouchDevice ? 13.5 : 10);
    ctx.save();
    ctx.translate(pCurr[0], pCurr[1]);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(size, 0);
    ctx.lineTo(-size * 0.72, -size * 0.62);
    ctx.lineTo(-size * 0.38, 0);
    ctx.lineTo(-size * 0.72, size * 0.62);
    ctx.closePath();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawFountainPenTip(x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
    glow.addColorStop(0, 'rgba(15, 118, 110, 0.45)');
    glow.addColorStop(1, 'rgba(15, 118, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(-Math.PI / 4 + Math.sin(angle) * 0.08);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, -5);
    ctx.lineTo(17, 0);
    ctx.lineTo(14, 5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#0f5132';
    ctx.beginPath();
    ctx.roundRect(14, -6, 42, 12, 4);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(18, -6, 4, 12);
    ctx.restore();
  }

  function drawWaypoints() {
    if (!showNumbers) return;
    waypointsPx.forEach((wp, i) => {
      const isStart = i === 0;
      ctx.save();
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, isStart ? 11 : 9, 0, Math.PI * 2);
      ctx.fillStyle = isStart ? '#059669' : 'rgba(255, 255, 255, 0.92)';
      ctx.fill();
      ctx.lineWidth = isStart ? 2 : 1.4;
      ctx.strokeStyle = isStart ? '#064e3b' : '#475569';
      ctx.stroke();

      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = isStart ? '#ffffff' : '#1e293b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(wp.n), wp.x, wp.y + 0.5);
      ctx.restore();
    });
  }

  function renderFrame() {
    if (destroyed) return;
    pulsePhase += 0.07;

    drawPaperBackground();

    strokesPx.forEach((st) => {
      strokePolyline(st, st.length, '#94a3b8', 14, mode === 'demo' ? 0.2 : 0.22, false);
      strokePolyline(st, st.length, '#64748b', 2, mode === 'demo' ? 0.35 : 0.32, true);
    });

    if (mode === 'demo') {
      const speed = slowDemo ? 0.0028 : 0.0056;
      if (demoProgress < 1) {
        demoProgress = Math.min(1, demoProgress + speed);
      } else {
        demoPauseFrames++;
        if (demoPauseFrames > 55) startTracingMode();
      }

      let remaining = Math.max(2, Math.floor(demoProgress * totalPtsAll));
      let tipPt = strokesPx[0][0];
      let tipAngle = 0;

      for (let s = 0; s < strokesPx.length; s++) {
        const st = strokesPx[s];
        if (remaining <= 0) break;
        const count = Math.min(st.length, remaining);
        strokePolyline(st, count, '#0f766e', 10, 0.92, false);
        strokePolyline(st, count, '#f59e0b', 2.2, 0.65, false);

        const stepArrow = Math.max(22, Math.floor(st.length / 6));
        for (let a = stepArrow; a < count - 4; a += stepArrow) {
          drawDirectionalArrow(st, a, '#0f5132');
        }

        const tipIdx = Math.min(st.length - 1, Math.max(0, count - 1));
        const prevIdx = Math.max(0, tipIdx - 2);
        tipPt = st[tipIdx];
        tipAngle = Math.atan2(tipPt[1] - st[prevIdx][1], tipPt[0] - st[prevIdx][0]);
        remaining -= st.length;
      }

      drawWaypoints();
      drawFountainPenTip(tipPt[0], tipPt[1], tipAngle);
    } else {
      for (let s = 0; s < activeStrokeIdx; s++) {
        strokePolyline(strokesPx[s], strokesPx[s].length, '#10b981', 12, 0.28, false);
      }
      if (activeStrokeIdx < strokesPx.length && highestIdx > 1) {
        strokePolyline(strokesPx[activeStrokeIdx], highestIdx + 1, '#10b981', 12, 0.28, false);
      }

      userStrokes.forEach((stroke) => {
        if (stroke.length < 2) return;
        ctx.save();
        ctx.strokeStyle = '#1d4ed8';
        ctx.lineWidth = 8.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(29, 78, 216, 0.22)';
        ctx.shadowBlur = 3;
        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        for (let i = 1; i < stroke.length; i++) {
          ctx.lineTo(stroke[i].x, stroke[i].y);
        }
        ctx.stroke();
        ctx.restore();
      });

      drawWaypoints();

      if (mode === 'trace' && activeStrokeIdx < strokesPx.length) {
        const curSt = strokesPx[activeStrokeIdx];
        const targetIdx = Math.min(curSt.length - 1, highestIdx);
        const [tx, ty] = curSt[targetIdx];

        // Highlight upcoming curve ribbon ahead of finger so direction stays clearly visible on touch devices
        const aheadEnd = Math.min(curSt.length - 1, targetIdx + (isTouchDevice ? 34 : 18));
        if (aheadEnd > targetIdx + 2) {
          const seg = curSt.slice(targetIdx, aheadEnd + 1);
          strokePolyline(seg, seg.length, '#10b981', isTouchDevice ? 11 : 8, 0.34, false);
          strokePolyline(seg, seg.length, '#f59e0b', 2.4, 0.75, false);
        }

        const pulseR = (isTouchDevice ? 22 : 14) + Math.sin(pulsePhase) * 4.5;

        ctx.save();
        ctx.beginPath();
        ctx.arc(tx, ty, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = offTrackHintTimer > 0 ? 'rgba(239, 68, 68, 0.28)' : 'rgba(16, 185, 129, 0.28)';
        ctx.fill();
        if (isTouchDevice) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = offTrackHintTimer > 0 ? 'rgba(239, 68, 68, 0.85)' : 'rgba(5, 150, 105, 0.85)';
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(tx, ty, isTouchDevice ? 8.5 : 7.5, 0, Math.PI * 2);
        ctx.fillStyle = offTrackHintTimer > 0 ? '#ef4444' : '#059669';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
        ctx.restore();

        // Draw 2 high-contrast directional arrows ahead so one always stays visible past a fingertip
        const arrow1 = Math.min(curSt.length - 1, targetIdx + (isTouchDevice ? 10 : 6));
        if (arrow1 > targetIdx + 2) drawDirectionalArrow(curSt, arrow1, '#059669');
        const arrow2 = Math.min(curSt.length - 1, targetIdx + (isTouchDevice ? 24 : 15));
        if (arrow2 > arrow1 + 5) drawDirectionalArrow(curSt, arrow2, '#047857');

        if (offTrackHintTimer > 0) {
          offTrackHintTimer--;
          ctx.save();
          ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = '#b91c1c';
          ctx.textAlign = 'center';
          ctx.fillText('Follow the pulsing dot in order!', W / 2, H - 14);
          ctx.restore();
        }
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (W / rect.width),
      y: (e.clientY - rect.top) * (H / rect.height)
    };
  }

  function evaluatePoint(pt) {
    if (activeStrokeIdx >= strokesPx.length) return;
    const curSt = strokesPx[activeStrokeIdx];
    totalSamples++;
    const minSearch = Math.max(0, highestIdx - 5);
    const maxSearch = Math.min(curSt.length - 1, highestIdx + LOOKAHEAD);
    let bestDist = Infinity;
    let bestIdx = highestIdx;

    for (let i = minSearch; i <= maxSearch; i++) {
      const d = Math.hypot(pt.x - curSt[i][0], pt.y - curSt[i][1]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }

    if (bestDist <= HIT_RADIUS) {
      onTrackSamples++;
      onTrackDistSum += bestDist;
      if (bestIdx > highestIdx) {
        highestIdx = bestIdx;
        updateProgressUi();
      }
      if (highestIdx >= curSt.length - 2 && mode === 'trace') {
        if (activeStrokeIdx < strokesPx.length - 1) {
          activeStrokeIdx++;
          highestIdx = 0;
          isDrawing = false;
          currentUserStroke = null;
          stopPenScratch();
          updatePhaseUi();
          updateProgressUi();
        } else {
          finishLetter();
        }
      }
    } else {
      let nearAny = false;
      for (let i = 0; i <= highestIdx; i += 3) {
        if (Math.hypot(pt.x - curSt[i][0], pt.y - curSt[i][1]) <= HIT_RADIUS) {
          nearAny = true;
          break;
        }
      }
      if (!nearAny) offTrackHintTimer = 45;
    }
  }

  function finishLetter() {
    isDrawing = false;
    stopPenScratch();

    // True strict score: 75% on-track sample ratio + 25% centerline precision
    const onTrackRatio = totalSamples > 0 ? onTrackSamples / totalSamples : 0;
    const avgDist = onTrackSamples > 0 ? onTrackDistSum / onTrackSamples : HIT_RADIUS;
    const precisionRatio = Math.max(0, 1 - avgDist / (HIT_RADIUS * 1.15));
    const accuracy = Math.min(100, Math.max(0, Math.round((onTrackRatio * 0.75 + precisionRatio * 0.25) * 100)));

    if (accuracy < 65) {
      mode = 'trace';
      if (feedbackEl) {
        feedbackEl.className = 'sand-feedback err';
        feedbackEl.innerHTML = `<strong>Almost there (${accuracy}% accuracy)!</strong> Stay closer to the dotted line — you need at least <strong>65% accuracy</strong> to master <span class="sinhala-text" style="font-size:18px">${letterObj.letter}</span>.`;
      }
      if (resultModal) {
        if (modalStars) modalStars.textContent = '🎯';
        if (modalGlyph) modalGlyph.textContent = letterObj.letter;
        if (modalTitle) modalTitle.textContent = 'Almost There — Try Closer to the Line!';
        if (modalScore) {
          modalScore.textContent = `${accuracy}% Accuracy (Need 65%+)`;
          modalScore.classList.add('retry');
        }
        if (modalMsg) {
          modalMsg.textContent = `You reached the end of ${letterObj.name}, but your pen drifted off the guide line a bit too much. Tap Trace Again and follow the line tightly!`;
        }
        if (modalReward) modalReward.classList.add('hidden');
        if (modalNextBtn) modalNextBtn.style.display = 'none';
        resultModal.classList.remove('hidden');
      }
      return;
    }

    mode = 'complete';
    activeStrokeIdx = strokesPx.length;
    highestIdx = 0;
    updateProgressUi();
    updatePhaseUi();
    playSandSuccessChime();

    let stars = '⭐';
    let praiseTitle = 'Good Effort!';
    let praiseMsg = `You wrote ${letterObj.name} in the right stroke order! Try once more to hug the ruled line even closer for 3 stars.`;
    if (accuracy >= 90) {
      stars = '⭐⭐⭐';
      praiseTitle = 'Master Calligrapher!';
      praiseMsg = `Superb pen control! Your ${letterObj.name} followed the 5 ruled lines with textbook Sri Lankan precision.`;
    } else if (accuracy >= 78) {
      stars = '⭐⭐';
      praiseTitle = 'Great Handwriting!';
      praiseMsg = `Clean, steady curves on ${letterObj.name}! Just a tiny bit tighter on the turns for a 3-star score.`;
    }

    const newlyMastered = onLetterMastered ? onLetterMastered(letterObj, accuracy) : false;

    if (feedbackEl) {
      feedbackEl.className = 'sand-feedback ok';
      feedbackEl.innerHTML = `
        <strong>${stars} ${praiseTitle} You wrote <span class="sinhala-text" style="font-size:20px">${letterObj.letter}</span> (${escapeHtml(letterObj.name)}) with ${accuracy}% accuracy!</strong>
        ${newlyMastered ? `<span style="margin-left:6px">+15 ${KAHAVANU_ICON_HTML} Gold Coins earned!</span>` : '<span style="margin-left:6px">Great practice! Try the next letter or replay.</span>'}
      `;
    }

    if (resultModal) {
      if (modalStars) modalStars.textContent = stars;
      if (modalGlyph) modalGlyph.textContent = letterObj.letter;
      if (modalTitle) modalTitle.textContent = praiseTitle;
      if (modalScore) {
        modalScore.textContent = `${accuracy}% Accuracy`;
        modalScore.classList.remove('retry');
      }
      if (modalMsg) modalMsg.textContent = praiseMsg;
      if (modalReward) {
        if (newlyMastered) {
          modalReward.innerHTML = `+15 ${KAHAVANU_ICON_HTML} Gold Coins Earned!`;
          modalReward.classList.remove('hidden');
        } else {
          modalReward.classList.add('hidden');
        }
      }
      if (modalNextBtn) modalNextBtn.style.display = '';
      resultModal.classList.remove('hidden');
    }
  }

  function onPointerDown(e) {
    if (mode === 'demo') startTracingMode();
    if (mode !== 'trace') return;
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    activePointerId = e.pointerId;
    isDrawing = true;
    const pt = getCanvasCoords(e);
    currentUserStroke = [pt];
    userStrokes.push(currentUserStroke);
    lastPointerPos = pt;
    evaluatePoint(pt);
    if (state.paperSoundOn !== false) startPenScratch();
  }

  function onPointerMove(e) {
    if (!isDrawing || e.pointerId !== activePointerId || mode !== 'trace') return;
    e.preventDefault();
    const pt = getCanvasCoords(e);
    const prevPos = lastPointerPos;
    if (prevPos) {
      const dist = Math.hypot(pt.x - prevPos.x, pt.y - prevPos.y);
      if (dist < 2.5) return;
      if (state.paperSoundOn !== false) updatePenScratch(Math.min(1, dist / 24));
      if (currentUserStroke) currentUserStroke.push(pt);
      lastPointerPos = pt;
      // Step along fast pointer segments so smooth curve tracing works while skipping checkpoints is blocked
      const steps = Math.max(1, Math.ceil(dist / 7));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        evaluatePoint({
          x: prevPos.x + (pt.x - prevPos.x) * t,
          y: prevPos.y + (pt.y - prevPos.y) * t
        });
        if (mode !== 'trace' || !isDrawing) break;
      }
      return;
    }
    if (currentUserStroke) currentUserStroke.push(pt);
    lastPointerPos = pt;
    evaluatePoint(pt);
  }

  function onPointerUp(e) {
    if (e.pointerId !== activePointerId) return;
    isDrawing = false;
    activePointerId = null;
    currentUserStroke = null;
    lastPointerPos = null;
    stopPenScratch();
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  const handleReplay = () => startDemo();
  const handleStartNow = () => startTracingMode();
  const handleClear = () => {
    playPaperClearSound();
    startTracingMode();
  };
  const handleSpeed = () => {
    slowDemo = !slowDemo;
    if (speedBtn) speedBtn.textContent = slowDemo ? '🐢 Slow Demo: On' : '🐢 Slow Demo: Off';
    if (mode === 'demo') demoProgress = 0;
  };
  const handleHelpers = () => {
    showHelpers = !showHelpers;
    if (helpersBtn) helpersBtn.textContent = showHelpers ? '📏 Helper Lines: On' : '📏 Helper Lines: Off';
  };
  const handleNumbers = () => {
    showNumbers = !showNumbers;
    if (numbersBtn) numbersBtn.textContent = showNumbers ? '🔢 Numbers: On' : '🔢 Numbers: Off';
  };
  const handleNext = () => {
    hideResultModal();
    const nextIdx = (idx + 1) % RULED_TRACE_LETTERS.length;
    if (onSelectIndex) onSelectIndex(nextIdx);
  };
  const handleModalBackdrop = (e) => {
    if (e.target === resultModal) hideResultModal();
  };

  if (replayBtn) replayBtn.addEventListener('click', handleReplay);
  if (startNowBtn) startNowBtn.addEventListener('click', handleStartNow);
  if (clearBtn) clearBtn.addEventListener('click', handleClear);
  if (speedBtn) speedBtn.addEventListener('click', handleSpeed);
  if (helpersBtn) helpersBtn.addEventListener('click', handleHelpers);
  if (numbersBtn) numbersBtn.addEventListener('click', handleNumbers);
  if (nextBtn) nextBtn.addEventListener('click', handleNext);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', hideResultModal);
  if (modalRetryBtn) modalRetryBtn.addEventListener('click', handleClear);
  if (modalNextBtn) modalNextBtn.addEventListener('click', handleNext);
  if (resultModal) resultModal.addEventListener('click', handleModalBackdrop);

  startDemo();
  rafId = requestAnimationFrame(renderFrame);

  return () => {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    stopPenScratch();
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
    if (replayBtn) replayBtn.removeEventListener('click', handleReplay);
    if (startNowBtn) startNowBtn.removeEventListener('click', handleStartNow);
    if (clearBtn) clearBtn.removeEventListener('click', handleClear);
    if (speedBtn) speedBtn.removeEventListener('click', handleSpeed);
    if (helpersBtn) helpersBtn.removeEventListener('click', handleHelpers);
    if (numbersBtn) numbersBtn.removeEventListener('click', handleNumbers);
    if (nextBtn) nextBtn.removeEventListener('click', handleNext);
    if (modalCloseBtn) modalCloseBtn.removeEventListener('click', hideResultModal);
    if (modalRetryBtn) modalRetryBtn.removeEventListener('click', handleClear);
    if (modalNextBtn) modalNextBtn.removeEventListener('click', handleNext);
    if (resultModal) resultModal.removeEventListener('click', handleModalBackdrop);
  };
}
