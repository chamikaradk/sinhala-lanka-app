// Immersive Graphical Word Games for Ayubowan Sinhala Studio
// - Ages 5-10: River Raft Word Catch (animated HTML5 Canvas)
// - Ages 11-16: Island Expedition Map (interactive illustrated Sri Lanka SVG map + scenic landmark panoramas)
// - Ages 11-16: Ceylon Express Word Trail (parallax-scrolling animated blue hill-country train)

import {
  KIDS_RIVER_WORDS,
  EXPLORER_MAP_LANDMARKS,
  CEYLON_TRAIN_STOPS,
  KIDS_SVG_ART,
  KAHAVANU_ICON_HTML,
  SOV_BUILDER_DECKS
} from './abroad_data.js?v=55';
import {
  playGameCatchTone,
  playGameBumpTone,
  playTrainWhistle,
  playDiscoveryChime,
  playSandSuccessChime
} from './audio.js?v=68';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==================== SCENIC LANDMARK SVG PANORAMAS (11-16 EXPLORATION) ====================

export function renderLandmarkPanoramaSvg(theme) {
  if (theme === 'sigiriya') {
    return `<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" class="exp-panorama-svg">
      <defs>
        <linearGradient id="sigSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="65%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient>
      </defs>
      <rect width="420" height="150" fill="url(#sigSky)"/>
      <circle cx="348" cy="34" r="18" fill="#fde047" opacity="0.9"/>
      <ellipse cx="95" cy="34" rx="34" ry="11" fill="#fff" opacity="0.82"/>
      <ellipse cx="265" cy="26" rx="28" ry="9" fill="#fff" opacity="0.72"/>
      <path d="M0 116 Q75 88 155 108 T315 102 T420 112 L420 150 L0 150 Z" fill="#15803d"/>
      <path d="M150 118 L166 44 L254 40 L272 118 Z" fill="#9a3412"/>
      <path d="M166 44 L254 40 L248 56 L172 58 Z" fill="#c2410c"/>
      <rect x="180" y="32" width="60" height="10" rx="2" fill="#fdba74"/>
      <path d="M174 118 Q210 92 246 118" fill="#7c2d12" opacity="0.5"/>
      <path d="M0 128 Q90 112 185 126 T355 120 T420 128 L420 150 L0 150 Z" fill="#166534"/>
      <rect x="182" y="132" width="56" height="9" rx="4" fill="#38bdf8" opacity="0.75"/>
    </svg>`;
  }
  if (theme === 'stupa') {
    return `<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" class="exp-panorama-svg">
      <defs>
        <linearGradient id="stupaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#fef9c3"/></linearGradient>
      </defs>
      <rect width="420" height="150" fill="url(#stupaSky)"/>
      <circle cx="80" cy="34" r="17" fill="#fde047"/>
      <path d="M0 112 Q110 98 220 108 T420 104 L420 150 L0 150 Z" fill="#16a34a"/>
      <rect x="135" y="106" width="150" height="12" rx="3" fill="#e2e8f0"/>
      <path d="M150 106 C150 42 270 42 270 106 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="200" y="38" width="20" height="10" fill="#f59e0b"/>
      <polygon points="203,38 217,38 210,12" fill="#fbbf24"/>
      <ellipse cx="210" cy="134" rx="130" ry="14" fill="#38bdf8" opacity="0.55"/>
      <circle cx="155" cy="133" r="6" fill="#f472b6"/><circle cx="268" cy="136" r="5" fill="#ec4899"/>
    </svg>`;
  }
  if (theme === 'kandy') {
    return `<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" class="exp-panorama-svg">
      <defs>
        <linearGradient id="kanSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4338ca"/><stop offset="65%" stop-color="#a855f7"/><stop offset="100%" stop-color="#fdba74"/></linearGradient>
      </defs>
      <rect width="420" height="150" fill="url(#kanSky)"/>
      <path d="M0 98 Q85 52 175 88 T340 72 T420 94 L420 150 L0 150 Z" fill="#1e3a2f"/>
      <polygon points="155,102 210,56 265,102" fill="#f59e0b"/>
      <polygon points="172,78 210,46 248,78" fill="#fbbf24"/>
      <rect x="166" y="100" width="88" height="22" fill="#fef3c7"/>
      <rect x="0" y="120" width="420" height="30" fill="#1d4ed8" opacity="0.65"/>
      <path d="M40 132 Q120 127 200 132 T360 132" stroke="#fde68a" stroke-width="2" fill="none" opacity="0.7"/>
      <circle cx="345" cy="30" r="13" fill="#fef08a"/>
    </svg>`;
  }
  if (theme === 'ella') {
    return `<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" class="exp-panorama-svg">
      <defs>
        <linearGradient id="ellaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#dcfce7"/></linearGradient>
      </defs>
      <rect width="420" height="150" fill="url(#ellaSky)"/>
      <path d="M0 105 Q95 40 210 86 T420 68 L420 150 L0 150 Z" fill="#15803d"/>
      <path d="M0 120 Q120 82 240 112 T420 96 L420 150 L0 150 Z" fill="#16a34a"/>
      <rect x="60" y="88" width="300" height="14" fill="#d6d3d1"/>
      <rect x="76" y="100" width="22" height="50" fill="#a8a29e"/>
      <rect x="132" y="100" width="22" height="50" fill="#a8a29e"/>
      <rect x="188" y="100" width="22" height="50" fill="#a8a29e"/>
      <rect x="244" y="100" width="22" height="50" fill="#a8a29e"/>
      <rect x="300" y="100" width="22" height="50" fill="#a8a29e"/>
      <rect x="128" y="72" width="160" height="16" rx="4" fill="#1d4ed8"/>
      <rect x="140" y="76" width="18" height="7" rx="1" fill="#fde047"/>
      <rect x="166" y="76" width="18" height="7" rx="1" fill="#fde047"/>
      <rect x="192" y="76" width="18" height="7" rx="1" fill="#fde047"/>
      <rect x="218" y="76" width="18" height="7" rx="1" fill="#fde047"/>
      <rect x="244" y="76" width="18" height="7" rx="1" fill="#fde047"/>
    </svg>`;
  }
  if (theme === 'yala') {
    return `<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" class="exp-panorama-svg">
      <defs>
        <linearGradient id="yalaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="65%" stop-color="#fde047"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient>
      </defs>
      <rect width="420" height="150" fill="url(#yalaSky)"/>
      <circle cx="210" cy="76" r="28" fill="#fff7ed" opacity="0.9"/>
      <path d="M0 112 Q120 96 240 108 T420 102 L420 150 L0 150 Z" fill="#854d0e"/>
      <path d="M18 118 Q80 86 150 118 Z" fill="#57534e"/>
      <ellipse cx="290" cy="132" rx="95" ry="12" fill="#38bdf8" opacity="0.65"/>
      <circle cx="95" cy="96" r="10" fill="#d97706"/>
      <ellipse cx="78" cy="103" rx="16" ry="9" fill="#d97706"/>
      <circle cx="88" cy="94" r="2" fill="#1c1917"/>
    </svg>`;
  }
  // Galle Fort coast
  return `<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" class="exp-panorama-svg">
    <defs>
      <linearGradient id="galleSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="70%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#fed7aa"/></linearGradient>
    </defs>
    <rect width="420" height="150" fill="url(#galleSky)"/>
    <circle cx="92" cy="40" r="18" fill="#fef08a"/>
    <rect x="0" y="96" width="420" height="54" fill="#0369a1"/>
    <path d="M0 114 Q45 106 90 114 T180 114 T270 114 T360 114 T420 114" stroke="#bae6fd" stroke-width="2.5" fill="none" opacity="0.7"/>
    <path d="M180 150 L180 102 L420 102 L420 150 Z" fill="#d6c5a3"/>
    <rect x="292" y="34" width="22" height="70" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <polygon points="288,34 318,34 303,20" fill="#dc2626"/>
    <circle cx="303" cy="29" r="4" fill="#fde047"/>
    <path d="M72 110 L108 110 L96 122 L80 122 Z" fill="#92400e"/>
    <polygon points="90,110 90,82 112,106" fill="#fff"/>
  </svg>`;
}

// ==================== GAME 1 (AGES 5-10): RIVER RAFT WORD CATCH ====================

export function renderRiverRaftShell(wordObj, caughtCount, combo, wordsSolved) {
  return `
    <div class="river-game-shell">
      <div class="river-hud">
        <div class="river-word-prompt">
          <div class="river-art-mini">${KIDS_SVG_ART[wordObj.art] || wordObj.emoji}</div>
          <div>
            <div class="river-prompt-kicker">Catch the floating Sinhala letters in order!</div>
            <div class="river-prompt-title">
              <strong>${escapeHtml(wordObj.meaning)}</strong>
              <span class="river-prompt-ph">(${escapeHtml(wordObj.phonetic)})</span>
            </div>
            <div class="river-slots" id="river-letter-slots">
              ${wordObj.letters
                .map(
                  (ltr, idx) => `
                <span class="river-slot ${idx < caughtCount ? 'caught' : idx === caughtCount ? 'next' : ''}">
                  <span class="sinhala-text">${idx < caughtCount ? ltr : '?'}</span>
                </span>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="river-hud-right">
          <button
            class="action-chip"
            data-speak-glyph="${escapeHtml(wordObj.word)}"
            data-speak-phonetic="${escapeHtml(wordObj.phonetic)}"
            type="button"
          >
            🔊 Hear Word
          </button>
          <div class="river-stat-chip" id="river-score-chip">
            🔥 Streak: <strong>${combo}</strong> • 🏆 <strong>${wordsSolved}</strong> words
          </div>
        </div>
      </div>

      <div class="river-canvas-frame">
        <canvas id="river-raft-canvas" width="720" height="390" aria-label="River Raft Word Catch interactive game"></canvas>
        <div class="river-controls-hint">
          Drag mouse/finger, use ◀ ▶ arrows, or <strong>tap any floating lotus letter</strong> to steer your Sri Lankan canoe!
        </div>
      </div>

      <div id="river-feedback" class="sand-feedback hidden" role="status" aria-live="polite"></div>
    </div>
  `;
}

export function initRiverRaftGame({ state, rankIconUrl, onWordSolved, onSpeakWord }) {
  const canvas = document.getElementById('river-raft-canvas');
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  let wordIdx = state.riverWordIndex || 0;
  let caughtCount = 0;
  let combo = 0;
  let wordsSolved = 0;
  let boatX = W / 2;
  let targetBoatX = W / 2;
  const boatY = H - 62;
  let t = 0;
  let spawnTimer = 0;
  let bubbles = [];
  let ripples = [];
  let sparkles = [];
  let keys = { left: false, right: false };
  let celebratePause = 0;
  let rafId = null;

  // Load current rank creature image to ride in the canoe!
  const mascotImg = new Image();
  let mascotLoaded = false;
  if (rankIconUrl) {
    mascotImg.onload = () => {
      mascotLoaded = true;
    };
    mascotImg.src = rankIconUrl;
  }

  function currentWord() {
    return KIDS_RIVER_WORDS[wordIdx % KIDS_RIVER_WORDS.length];
  }

  function updateHud() {
    const w = currentWord();
    const slotsEl = document.getElementById('river-letter-slots');
    if (slotsEl) {
      slotsEl.innerHTML = w.letters
        .map(
          (ltr, idx) => `
        <span class="river-slot ${idx < caughtCount ? 'caught' : idx === caughtCount ? 'next' : ''}">
          <span class="sinhala-text">${idx < caughtCount ? ltr : '?'}</span>
        </span>
      `
        )
        .join('');
    }
    const titleEl = document.querySelector('.river-prompt-title');
    if (titleEl) {
      titleEl.innerHTML = `<strong>${escapeHtml(w.meaning)}</strong> <span class="river-prompt-ph">(${escapeHtml(w.phonetic)})</span>`;
    }
    const artEl = document.querySelector('.river-art-mini');
    if (artEl) artEl.innerHTML = KIDS_SVG_ART[w.art] || w.emoji;

    const hearBtn = document.querySelector('.river-hud-right [data-speak-glyph]');
    if (hearBtn) {
      hearBtn.dataset.speakGlyph = w.word;
      hearBtn.dataset.speakPhonetic = w.phonetic;
    }

    const scoreChip = document.getElementById('river-score-chip');
    if (scoreChip) {
      scoreChip.innerHTML = `🔥 Streak: <strong>${combo}</strong> • 🏆 <strong>${wordsSolved}</strong> words`;
    }
  }

  function showRiverFeedback(kind, html) {
    const el = document.getElementById('river-feedback');
    if (!el) return;
    el.className = `sand-feedback ${kind}`;
    el.innerHTML = html;
  }

  function spawnBubble(forceNeeded = false) {
    const w = currentWord();
    const neededLetter = w.letters[caughtCount] || w.letters[0];
    const hasNeededOnScreen = bubbles.some((b) => b.letter === neededLetter && b.y < H - 100);
    const shouldBeNeeded = forceNeeded || !hasNeededOnScreen || Math.random() < 0.48;

    let letter = neededLetter;
    if (!shouldBeNeeded) {
      const pool = [...w.distractors, ...w.letters.filter((l) => l !== neededLetter)];
      letter = pool[Math.floor(Math.random() * pool.length)] || w.distractors[0];
    }

    // Keep bubbles comfortably inside the river channel (between banks 95..625)
    const laneX = 120 + Math.random() * (W - 240);
    bubbles.push({
      x: laneX,
      baseX: laneX,
      y: -36,
      vy: 1.15 + Math.random() * 0.55,
      wobblePhase: Math.random() * Math.PI * 2,
      r: 30,
      letter,
      isNeeded: letter === neededLetter
    });
  }

  function spawnSplash(x, y, color, count = 16) {
    ripples.push({ x, y, r: 10, maxR: 54, life: 1 });
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 1.6 + Math.random() * 3.8;
      sparkles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        r: 2.5 + Math.random() * 2.8,
        life: 1,
        color
      });
    }
  }

  function catchBubble(b) {
    const w = currentWord();
    const needed = w.letters[caughtCount];
    if (b.letter === needed) {
      caughtCount += 1;
      combo += 1;
      playGameCatchTone(combo);
      spawnSplash(b.x, b.y, '#fde047', 18);

      if (caughtCount >= w.letters.length) {
        wordsSolved += 1;
        celebratePause = 75;
        bubbles = [];
        playSandSuccessChime();
        spawnSplash(boatX, boatY - 12, '#fde047', 34);
        spawnSplash(boatX - 40, boatY - 24, '#f472b6', 18);
        spawnSplash(boatX + 40, boatY - 24, '#34d399', 18);
        showRiverFeedback(
          'ok',
          `<strong>Niyamai! +15 ${KAHAVANU_ICON_HTML} Gold Coins!</strong> You caught <span class="sinhala-text" style="font-size:20px;font-weight:700">${escapeHtml(w.word)}</span> (${escapeHtml(w.phonetic)} — ${escapeHtml(w.meaning)})!`
        );
        if (typeof onWordSolved === 'function') onWordSolved(w);
        if (typeof onSpeakWord === 'function') onSpeakWord(w);
        updateHud();
      } else {
        showRiverFeedback(
          'ok',
          `<strong>Nice catch!</strong> You caught <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(b.letter)}</span> — now catch <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(w.letters[caughtCount])}</span>!`
        );
        updateHud();
      }
    } else {
      combo = 0;
      playGameBumpTone();
      spawnSplash(b.x, b.y, '#fca5a5', 10);
      showRiverFeedback(
        'err',
        `<strong>Oops!</strong> That was <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(b.letter)}</span> — look for the glowing lotus with <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(needed)}</span> next!`
      );
      updateHud();
    }
  }

  function drawPalmTree(x, y, flip = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    const sway = Math.sin(t * 0.03 + y) * 3;
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.quadraticCurveTo(6, 4, 14 + sway * 0.4, -18);
    ctx.stroke();

    ctx.translate(14 + sway * 0.4, -18);
    const fronds = [-2.4, -1.6, -0.7, 0.2, 1.1];
    fronds.forEach((a, i) => {
      ctx.save();
      ctx.rotate(a + sway * 0.015);
      ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#22c55e';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(18, -10, 34, 2);
      ctx.quadraticCurveTo(16, 4, 0, 0);
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  function drawScene() {
    // 1. River water gradient
    const riverGrad = ctx.createLinearGradient(0, 0, 0, H);
    riverGrad.addColorStop(0, '#0284c7');
    riverGrad.addColorStop(0.45, '#0d9488');
    riverGrad.addColorStop(1, '#0f766e');
    ctx.fillStyle = riverGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Animated shimmering river currents
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 14; i++) {
      const y = ((i * 34 + t * 1.4) % (H + 40)) - 20;
      const x = 105 + ((i * 97) % (W - 240));
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 22, y + 6, x + 44, y);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Lush tropical riverbanks on left & right
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(84, 0);
    ctx.quadraticCurveTo(96, H * 0.35, 76, H * 0.65);
    ctx.quadraticCurveTo(92, H * 0.85, 78, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(W, 0);
    ctx.lineTo(W - 84, 0);
    ctx.quadraticCurveTo(W - 96, H * 0.3, W - 76, H * 0.6);
    ctx.quadraticCurveTo(W - 94, H * 0.85, W - 78, H);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Warm sandy bank edge
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(82, 0);
    ctx.quadraticCurveTo(94, H * 0.35, 74, H * 0.65);
    ctx.quadraticCurveTo(90, H * 0.85, 76, H);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(W - 82, 0);
    ctx.quadraticCurveTo(W - 94, H * 0.3, W - 74, H * 0.6);
    ctx.quadraticCurveTo(W - 92, H * 0.85, W - 76, H);
    ctx.stroke();

    // Decorative palms & bank lotus flowers
    drawPalmTree(26, 62, 1);
    drawPalmTree(22, 210, 1);
    drawPalmTree(24, 345, 1);
    drawPalmTree(W - 26, 85, -1);
    drawPalmTree(W - 22, 240, -1);
    drawPalmTree(W - 24, 355, -1);

    // 4. Water ripples
    for (const rp of ripples) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${rp.life * 0.6})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Floating Lotus-Leaf Letter Bubbles
    const needed = currentWord().letters[caughtCount];
    for (const b of bubbles) {
      const isTarget = b.letter === needed;
      ctx.save();
      ctx.translate(b.x, b.y);

      // Lotus leaf pad beneath bubble
      ctx.fillStyle = isTarget ? '#22c55e' : '#16a34a';
      ctx.beginPath();
      ctx.arc(0, 3, b.r + 3, 0.2, Math.PI * 2 - 0.15);
      ctx.lineTo(0, 3);
      ctx.closePath();
      ctx.fill();

      // Golden glow ring for the next letter (gentle visual cue for kids 5-10!)
      if (isTarget) {
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.65 + Math.sin(t * 0.14) * 0.3})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, b.r + 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Luminous lotus petal bubble
      const bGrad = ctx.createRadialGradient(-8, -8, 4, 0, 0, b.r);
      bGrad.addColorStop(0, '#ffffff');
      bGrad.addColorStop(0.7, isTarget ? '#fef3c7' : '#e0f2fe');
      bGrad.addColorStop(1, isTarget ? '#f59e0b' : '#38bdf8');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(0, 0, b.r - 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isTarget ? '#d97706' : '#0284c7';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Bold Sinhala letter
      ctx.fillStyle = '#1c1917';
      ctx.font = '700 28px "Noto Sans Sinhala", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.letter, 0, 2);
      ctx.restore();
    }

    // 6. Sri Lankan Wooden Outrigger Canoe (ඔරුව) with Rank Mascot
    ctx.save();
    const bob = Math.sin(t * 0.08) * 3;
    ctx.translate(boatX, boatY + bob);

    // Canoe wake
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-24, 18);
    ctx.quadraticCurveTo(0, 34, 24, 18);
    ctx.stroke();

    // Outrigger arm & float (classic Sri Lankan Oruwa!)
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.lineTo(54, 6);
    ctx.moveTo(22, 10);
    ctx.lineTo(52, 14);
    ctx.stroke();
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.roundRect(48, -6, 12, 34, 6);
    ctx.fill();

    // Main wooden canoe hull
    ctx.fillStyle = '#9a3412';
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-36, -6);
    ctx.quadraticCurveTo(0, -24, 36, -6);
    ctx.quadraticCurveTo(30, 20, 0, 22);
    ctx.quadraticCurveTo(-30, 20, -36, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Decorative saffron stripe
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-24, -2, 48, 5);

    // Rank mascot peeking out of the canoe
    if (mascotLoaded) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, -14, 19, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.clip();
      ctx.drawImage(mascotImg, -18, -32, 36, 36);
      ctx.restore();
    } else {
      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🦎', 0, -8);
    }
    ctx.restore();

    // 7. Celebration sparkles
    for (const sp of sparkles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, sp.life);
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function step() {
    t += 1;

    if (keys.left) targetBoatX -= 6.5;
    if (keys.right) targetBoatX += 6.5;
    targetBoatX = Math.max(115, Math.min(W - 115, targetBoatX));
    boatX += (targetBoatX - boatX) * 0.2;

    if (celebratePause > 0) {
      celebratePause -= 1;
      if (celebratePause === 0) {
        wordIdx = (wordIdx + 1) % KIDS_RIVER_WORDS.length;
        state.riverWordIndex = wordIdx;
        caughtCount = 0;
        updateHud();
        spawnBubble(true);
      }
    } else {
      spawnTimer += 1;
      if (spawnTimer >= 64 && bubbles.length < 5) {
        spawnTimer = 0;
        spawnBubble(false);
      }

      const remaining = [];
      for (const b of bubbles) {
        b.y += b.vy;
        b.x = b.baseX + Math.sin(t * 0.04 + b.wobblePhase) * 18;

        // Check canoe collision
        const dx = b.x - boatX;
        const dy = b.y - (boatY - 8);
        if (Math.hypot(dx, dy) < b.r + 28) {
          catchBubble(b);
          if (celebratePause > 0) break;
          continue;
        }
        if (b.y < H + 40) remaining.push(b);
      }
      if (celebratePause === 0) bubbles = remaining;
    }

    ripples = ripples.filter((rp) => {
      rp.r += 1.8;
      rp.life -= 0.035;
      return rp.life > 0;
    });

    sparkles = sparkles.filter((sp) => {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.1;
      sp.life -= 0.028;
      return sp.life > 0;
    });

    drawScene();
    rafId = requestAnimationFrame(step);
  }

  function pointerToCanvas(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * W) / rect.width,
      y: ((e.clientY - rect.top) * H) / rect.height
    };
  }

  function onPointerMove(e) {
    const pt = pointerToCanvas(e);
    targetBoatX = Math.max(115, Math.min(W - 115, pt.x));
  }

  function onPointerDown(e) {
    const pt = pointerToCanvas(e);
    targetBoatX = Math.max(115, Math.min(W - 115, pt.x));
    // Also let kids tap directly on a floating lotus letter to scoop it cleanly!
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      if (Math.hypot(pt.x - b.x, pt.y - b.y) <= b.r + 14) {
        bubbles.splice(i, 1);
        targetBoatX = b.x;
        catchBubble(b);
        return;
      }
    }
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowLeft') keys.left = true;
    if (e.key === 'ArrowRight') keys.right = true;
  }

  function onKeyUp(e) {
    if (e.key === 'ArrowLeft') keys.left = false;
    if (e.key === 'ArrowRight') keys.right = false;
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  spawnBubble(true);
  setTimeout(() => {
    if (rafId) spawnBubble(false);
  }, 550);
  rafId = requestAnimationFrame(step);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}

// ==================== GAME 2 (AGES 11-16): ISLAND EXPEDITION MAP ====================

export function renderIslandExpeditionView(state, expSession) {
  const activeLandmark =
    EXPLORER_MAP_LANDMARKS.find((l) => l.id === state.explorerLandmarkId) || EXPLORER_MAP_LANDMARKS[0];
  const discList = activeLandmark.discoveries;
  const discIdx = (expSession.discIndex || 0) % discList.length;
  const activeDisc = discList[discIdx];

  const totalDiscoveries = EXPLORER_MAP_LANDMARKS.reduce((s, l) => s + l.discoveries.length, 0);
  const foundCount = state.explorerDiscoveredIds.length;
  const isAlreadyFound = state.explorerDiscoveredIds.includes(activeDisc.id);

  // Build shuffled tile bank for active discovery
  if (expSession.tileBankForId !== activeDisc.id) {
    expSession.tileBankForId = activeDisc.id;
    expSession.tileBank = [...activeDisc.tiles, ...activeDisc.distractors].sort(() => Math.random() - 0.5);
    expSession.chosenIndices = [];
    expSession.checked = null;
  }

  const chosenWord = expSession.chosenIndices.map((i) => expSession.tileBank[i]).join('');

  return `
    <div class="explorer-map-layout">
      <div class="explorer-map-panel">
        <div class="explorer-map-top">
          <div>
            <span class="exp-badge">🗺️ Interactive Sri Lanka Expedition</span>
            <h3>Explore 6 Iconic Regions &amp; Decode Local Words</h3>
          </div>
          <div class="exp-progress-pill">
            🧭 ${foundCount}/${totalDiscoveries} Words Discovered
          </div>
        </div>

        <div class="srilanka-map-wrap">
          <svg viewBox="0 0 760 470" xmlns="http://www.w3.org/2000/svg" class="srilanka-map-svg" role="img" aria-label="Interactive exploration map of Sri Lanka">
            <defs>
              <linearGradient id="oceanBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#0c4a6e"/>
                <stop offset="50%" stop-color="#0369a1"/>
                <stop offset="100%" stop-color="#0f766e"/>
              </linearGradient>
              <linearGradient id="islandLand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#4ade80"/>
                <stop offset="48%" stop-color="#16a34a"/>
                <stop offset="100%" stop-color="#15803d"/>
              </linearGradient>
              <filter id="landShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#082f49" flood-opacity="0.45"/>
              </filter>
            </defs>

            <!-- Indian Ocean Backdrop -->
            <rect width="760" height="470" rx="18" fill="url(#oceanBg)"/>

            <!-- Decorative Ocean Waves & Longitude Grid -->
            <g stroke="rgba(186, 230, 253, 0.14)" stroke-width="1.2" fill="none">
              <path d="M24 92 Q80 82 136 92 T248 92"/>
              <path d="M540 120 Q600 110 660 120 T740 120"/>
              <path d="M40 360 Q105 348 170 360 T270 360"/>
              <path d="M555 390 Q625 378 695 390"/>
              <circle cx="380" cy="245" r="215" stroke-dasharray="4 8"/>
            </g>

            <!-- Vintage Compass Rose -->
            <g transform="translate(96, 86)">
              <circle r="36" fill="rgba(12, 74, 110, 0.55)" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="3 3"/>
              <polygon points="0,-28 6,-6 0,-10 -6,-6" fill="#f59e0b"/>
              <polygon points="0,28 6,6 0,10 -6,6" fill="#fef3c7"/>
              <polygon points="28,0 6,6 10,0 6,-6" fill="#fef3c7"/>
              <polygon points="-28,0 -6,6 -10,0 -6,-6" fill="#fef3c7"/>
              <text x="0" y="-39" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">N</text>
            </g>

            <!-- Ocean Labels -->
            <text x="115" y="255" fill="rgba(224,242,254,0.52)" font-size="13" font-weight="700" letter-spacing="3">INDIAN OCEAN</text>
            <text x="558" y="210" fill="rgba(224,242,254,0.48)" font-size="12" font-weight="700" letter-spacing="2">BAY OF BENGAL</text>

            <!-- Teardrop Sri Lanka Island Silhouette -->
            <path
              d="M358 34
                 C374 44, 388 72, 412 108
                 C442 152, 476 202, 496 254
                 C512 298, 514 352, 482 390
                 C450 426, 396 446, 344 434
                 C294 422, 268 378, 266 322
                 C264 268, 280 218, 294 166
                 C306 118, 326 68, 344 44
                 Z"
              fill="url(#islandLand)"
              stroke="#fef08a"
              stroke-width="3.5"
              filter="url(#landShadow)"
            />

            <!-- Central Hill Country Relief & Mahaweli River -->
            <ellipse cx="395" cy="296" rx="58" ry="48" fill="#166534" opacity="0.45"/>
            <path d="M380 310 Q405 262 436 226 T458 172" stroke="#38bdf8" stroke-width="3" fill="none" opacity="0.65"/>

            <!-- Golden Dotted Expedition Trail connecting all 6 landmarks -->
            <path
              d="M356 162 L392 215 L378 276 L432 320 L468 368 L344 416"
              stroke="#fde047"
              stroke-width="3"
              stroke-dasharray="7 6"
              fill="none"
              opacity="0.85"
            />

            <!-- Interactive Landmark Pins -->
            ${EXPLORER_MAP_LANDMARKS.map((lm) => {
              const isSelected = lm.id === activeLandmark.id;
              const lmDone = lm.discoveries.filter((d) => state.explorerDiscoveredIds.includes(d.id)).length;
              const allDone = lmDone === lm.discoveries.length;
              const labelOnLeft = lm.mapX < 385;
              const labelX = labelOnLeft ? lm.mapX - 28 : lm.mapX + 28;
              const anchor = labelOnLeft ? 'end' : 'start';

              return `
                <g class="map-pin-group ${isSelected ? 'selected' : ''} ${allDone ? 'completed' : ''}" data-exp-select-landmark="${lm.id}" role="button" tabindex="0" aria-label="Explore ${escapeHtml(lm.name)}">
                  ${
                    isSelected
                      ? `<circle cx="${lm.mapX}" cy="${lm.mapY}" r="26" fill="rgba(253, 224, 71, 0.34)" class="pin-pulse"/>`
                      : ''
                  }
                  <circle
                    cx="${lm.mapX}"
                    cy="${lm.mapY}"
                    r="${isSelected ? 19 : 16}"
                    fill="${allDone ? '#16a34a' : isSelected ? '#f59e0b' : '#ffffff'}"
                    stroke="${isSelected ? '#ffffff' : '#0f5132'}"
                    stroke-width="3"
                  />
                  <text x="${lm.mapX}" y="${lm.mapY + 6}" text-anchor="middle" font-size="16">${lm.icon}</text>
                  <rect
                    x="${labelOnLeft ? labelX - 134 : labelX - 4}"
                    y="${lm.mapY - 15}"
                    width="138"
                    height="30"
                    rx="10"
                    fill="${isSelected ? '#fef3c7' : 'rgba(15, 23, 42, 0.78)'}"
                    stroke="${isSelected ? '#f59e0b' : 'rgba(255,255,255,0.22)'}"
                    stroke-width="1.2"
                  />
                  <text x="${labelOnLeft ? labelX - 10 : labelX + 6}" y="${lm.mapY - 1}" text-anchor="${anchor}" fill="${isSelected ? '#78350f' : '#ffffff'}" font-size="11.5" font-weight="700">
                    ${escapeHtml(lm.name)}
                  </text>
                  <text x="${labelOnLeft ? labelX - 10 : labelX + 6}" y="${lm.mapY + 11}" text-anchor="${anchor}" fill="${isSelected ? '#0f5132' : '#fde68a'}" font-size="10" font-weight="600">
                    ${lmDone}/${lm.discoveries.length} ${allDone ? '✓ Explored' : 'words'}
                  </text>
                </g>
              `;
            }).join('')}
          </svg>
        </div>

        <div class="exp-region-pills">
          ${EXPLORER_MAP_LANDMARKS.map((lm) => {
            const lmDone = lm.discoveries.filter((d) => state.explorerDiscoveredIds.includes(d.id)).length;
            return `
              <button
                class="exp-region-btn ${lm.id === activeLandmark.id ? 'active' : ''} ${lmDone === lm.discoveries.length ? 'done' : ''}"
                data-exp-select-landmark="${lm.id}"
                type="button"
              >
                <span>${lm.icon} ${escapeHtml(lm.name)}</span>
                <small>${lmDone}/${lm.discoveries.length}</small>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Scenic Expedition Field Journal -->
      <div class="explorer-journal-card">
        <div class="exp-panorama-frame">
          ${renderLandmarkPanoramaSvg(activeLandmark.sceneTheme)}
          <div class="exp-panorama-overlay">
            <span class="exp-region-kicker">${escapeHtml(activeLandmark.region)}</span>
            <h4>${activeLandmark.icon} ${escapeHtml(activeLandmark.name)} <span class="sinhala-text">(${escapeHtml(activeLandmark.sinhalaName)})</span></h4>
          </div>
        </div>

        <p class="exp-journal-intro">${escapeHtml(activeLandmark.intro)}</p>

        <div class="exp-disc-tabs">
          ${discList
            .map((d, idx) => {
              const done = state.explorerDiscoveredIds.includes(d.id);
              return `
                <button
                  class="exp-disc-tab ${idx === discIdx ? 'active' : ''} ${done ? 'done' : ''}"
                  data-exp-disc-idx="${idx}"
                  type="button"
                >
                  Clue ${idx + 1} ${done ? '✓' : ''}
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="exp-clue-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="unit-level">Field Discovery • ${escapeHtml(activeDisc.english)}</span>
            <button
              class="action-chip"
              data-speak-glyph="${escapeHtml(activeDisc.word)}"
              data-speak-phonetic="${escapeHtml(activeDisc.phonetic)}"
              type="button"
            >
              🔊 Hear Word (${escapeHtml(activeDisc.phonetic)})
            </button>
          </div>
          <p class="exp-clue-text">${escapeHtml(activeDisc.clue)}</p>

          <div class="builder-dropzone exp-dropzone">
            ${
              expSession.chosenIndices.length === 0
                ? `<span style="color:var(--ink-soft);font-size:13.5px">Tap the Sinhala syllable tiles below to build <strong>${escapeHtml(activeDisc.english)}</strong> (${escapeHtml(activeDisc.phonetic)})</span>`
                : expSession.chosenIndices
                    .map(
                      (tileIdx, pos) => `
                  <button class="letter-tile-big exp-tile" data-exp-tile-remove="${pos}" type="button">
                    ${escapeHtml(expSession.tileBank[tileIdx])}
                  </button>
                `
                    )
                    .join('')
            }
          </div>

          <div class="tile-bank" style="justify-content:center">
            ${expSession.tileBank
              .map((tile, idx) => {
                const used = expSession.chosenIndices.includes(idx);
                return `
                  <button class="letter-tile-big exp-tile" data-exp-tile-add="${idx}" ${used ? 'disabled' : ''} type="button">
                    ${escapeHtml(tile)}
                  </button>
                `;
              })
              .join('')}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px">
            <button class="btn btn-outline" data-exp-clear="1" type="button">Clear</button>
            <button
              class="btn btn-warm"
              data-exp-check="1"
              ${expSession.chosenIndices.length !== activeDisc.tiles.length ? 'disabled' : ''}
              type="button"
            >
              ${isAlreadyFound ? 'Check Again ✨' : `Unlock Discovery (+20 ${KAHAVANU_ICON_HTML})`}
            </button>
          </div>

          ${
            expSession.checked !== null
              ? `
            <div class="feedback-banner ${expSession.checked ? 'ok' : 'err'}" style="margin-top:14px">
              ${
                expSession.checked
                  ? `<strong>🧭 Discovered! ${isAlreadyFound ? '' : `+20 ${KAHAVANU_ICON_HTML} Gold Coins!`}</strong> <span class="sinhala-text" style="font-size:19px;font-weight:700">${escapeHtml(chosenWord)}</span> (${escapeHtml(activeDisc.phonetic)}) = <strong>${escapeHtml(activeDisc.english)}</strong>.<div style="margin-top:6px;font-size:13px">✨ <em>Sri Lanka Field Note:</em> ${escapeHtml(activeDisc.fact)}</div>`
                  : `<strong>Not quite!</strong> Listen to <em>${escapeHtml(activeDisc.phonetic)}</em> and assemble <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(activeDisc.word)}</span>.`
              }
            </div>
            ${
              expSession.checked
                ? `<div style="margin-top:10px;text-align:right">
                    <button class="btn btn-primary" data-exp-next-clue="1" type="button">Next Discovery →</button>
                  </div>`
                : ''
            }
          `
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

// ==================== GAME 3 (AGES 11-16): CEYLON EXPRESS TRAIN TRAIL ====================

export function renderCeylonTrainView(state, trainSession) {
  const stopIdx = state.trainStopIndex % CEYLON_TRAIN_STOPS.length;
  const stop = CEYLON_TRAIN_STOPS[stopIdx];
  const solvedCount = state.trainSolvedIds.length;
  const isSolved = state.trainSolvedIds.includes(stop.id);

  if (trainSession.tileBankForId !== stop.id) {
    trainSession.tileBankForId = stop.id;
    trainSession.tileBank = [...stop.tiles, ...stop.distractors].sort(() => Math.random() - 0.5);
    trainSession.chosenIndices = [];
    trainSession.checked = null;
  }

  return `
    <div class="train-game-shell">
      <div class="train-passport-strip" aria-label="Ceylon Express stops">
        ${CEYLON_TRAIN_STOPS.map((st, idx) => {
          const active = idx === stopIdx;
          const done = state.trainSolvedIds.includes(st.id);
          return `
            <button
              class="train-stop-pill ${active ? 'active' : ''} ${done ? 'done' : ''}"
              data-train-stop="${idx}"
              type="button"
              title="${escapeHtml(st.station)} — ${escapeHtml(st.english)}"
            >
              <span>${idx + 1}. ${escapeHtml(st.station.split(' ')[0])}</span>
              ${done ? ' ✓' : ''}
            </button>
          `;
        }).join('')}
      </div>

      <div class="train-viewport-frame">
        <canvas id="ceylon-train-canvas" width="720" height="280" aria-label="Ceylon Express animated hill-country train scenery"></canvas>
        <div class="train-station-overlay">
          <span class="train-station-badge">🚂 Stop ${stopIdx + 1}/${CEYLON_TRAIN_STOPS.length} • ${escapeHtml(stop.station)} (<span class="sinhala-text">${escapeHtml(stop.sinhalaStation)}</span>)</span>
          <span class="train-passport-count">🎫 ${solvedCount}/${CEYLON_TRAIN_STOPS.length} Stops Stamped</span>
        </div>
      </div>

      <div class="train-puzzle-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <span class="unit-level">Window Sightseeing Clue • ${escapeHtml(stop.english)}</span>
            <p class="train-clue-text">${escapeHtml(stop.clue)}</p>
          </div>
          <button
            class="action-chip"
            data-speak-glyph="${escapeHtml(stop.word)}"
            data-speak-phonetic="${escapeHtml(stop.phonetic)}"
            type="button"
          >
            🔊 Hear Clue (${escapeHtml(stop.phonetic)})
          </button>
        </div>

        <div class="builder-dropzone exp-dropzone">
          ${
            trainSession.chosenIndices.length === 0
              ? `<span style="color:var(--ink-soft);font-size:13.5px">Tap the Sinhala syllable carriages below to spell <strong>${escapeHtml(stop.english)}</strong> (${escapeHtml(stop.phonetic)})</span>`
              : trainSession.chosenIndices
                  .map(
                    (tileIdx, pos) => `
                <button class="letter-tile-big train-carriage-tile" data-train-tile-remove="${pos}" type="button">
                  ${escapeHtml(trainSession.tileBank[tileIdx])}
                </button>
              `
                  )
                  .join('')
          }
        </div>

        <div class="tile-bank" style="justify-content:center">
          ${trainSession.tileBank
            .map((tile, idx) => {
              const used = trainSession.chosenIndices.includes(idx);
              return `
                <button class="letter-tile-big train-carriage-tile" data-train-tile-add="${idx}" ${used ? 'disabled' : ''} type="button">
                  ${escapeHtml(tile)}
                </button>
              `;
            })
            .join('')}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px">
          <button class="btn btn-outline" data-train-clear="1" type="button">Clear</button>
          <button
            class="btn btn-warm"
            data-train-check="1"
            ${trainSession.chosenIndices.length !== stop.tiles.length ? 'disabled' : ''}
            type="button"
          >
            ${isSolved ? 'Check Again 🚂' : `Blow Whistle & Depart (+20 ${KAHAVANU_ICON_HTML})`}
          </button>
        </div>

        ${
          trainSession.checked !== null
            ? `
          <div class="feedback-banner ${trainSession.checked ? 'ok' : 'err'}" style="margin-top:14px">
            ${
              trainSession.checked
                ? `<strong>🚂 All Aboard! ${isSolved ? '' : `+20 ${KAHAVANU_ICON_HTML} Gold Coins!`}</strong> <span class="sinhala-text" style="font-size:20px;font-weight:700">${escapeHtml(stop.word)}</span> (${escapeHtml(stop.phonetic)}) means <strong>${escapeHtml(stop.english)}</strong>!<div style="margin-top:6px;font-size:13px">🗺️ <em>Sri Lanka Note:</em> ${escapeHtml(stop.fact)}</div>`
                : `<strong>Almost!</strong> Listen to <em>${escapeHtml(stop.phonetic)}</em> and build <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(stop.word)}</span>.`
            }
          </div>
          ${
            trainSession.checked
              ? `<div style="margin-top:12px;text-align:right">
                  <button class="btn btn-primary" data-train-next-stop="1" type="button">Roll to Next Station →</button>
                </div>`
              : ''
          }
        `
            : ''
        }
      </div>
    </div>
  `;
}

export function initCeylonTrainCanvas(scenery = 'bridge', boostSpeed = false) {
  const canvas = document.getElementById('ceylon-train-canvas');
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  let scrollX = 0;
  let speed = boostSpeed ? 4.4 : 1.55;
  let t = 0;
  let steamPuffs = [];
  let rafId = null;

  const themes = {
    gardens: { skyTop: '#38bdf8', skyBot: '#dcfce7', hillFar: '#166534', hillNear: '#16a34a', sun: '#fde047' },
    waterfall: { skyTop: '#0ea5e9', skyBot: '#bae6fd', hillFar: '#0f766e', hillNear: '#15803d', sun: '#fef08a' },
    spice: { skyTop: '#0284c7', skyBot: '#fef3c7', hillFar: '#14532d', hillNear: '#16a34a', sun: '#fbbf24' },
    mist: { skyTop: '#64748b', skyBot: '#e2e8f0', hillFar: '#334155', hillNear: '#1e6b4f', sun: '#f8fafc' },
    clouds: { skyTop: '#3b82f6', skyBot: '#eff6ff', hillFar: '#1e3a8a', hillNear: '#0f766e', sun: '#fef08a' },
    bridge: { skyTop: '#0284c7', skyBot: '#d1fae5', hillFar: '#065f46', hillNear: '#15803d', sun: '#fde047' },
    ocean: { skyTop: '#0369a1', skyBot: '#a5f3fc', hillFar: '#0e7490', hillNear: '#0284c7', sun: '#fde68a' },
    sunset: { skyTop: '#7c2d12', skyBot: '#fdba74', hillFar: '#9a3412', hillNear: '#14532d', sun: '#fef08a' }
  };
  const pal = themes[scenery] || themes.bridge;

  function drawFrame() {
    t += 1;
    scrollX += speed;
    if (boostSpeed && speed > 1.8) speed *= 0.992;

    // 1. Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, pal.skyTop);
    sky.addColorStop(0.75, pal.skyBot);
    sky.addColorStop(1, pal.skyBot);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Sun
    ctx.fillStyle = pal.sun;
    ctx.beginPath();
    ctx.arc(W - 95, 62, 26, 0, Math.PI * 2);
    ctx.fill();

    // Drifting clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 210 - scrollX * 0.25) % (W + 140) + (W + 140)) % (W + 140) - 70;
      const cy = 44 + (i % 2) * 26;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 38, 13, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 22, cy - 6, 24, 11, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Parallax Distant Mountains
    ctx.fillStyle = pal.hillFar;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W + 40; x += 20) {
      const mh = 115 + Math.sin((x + scrollX * 0.35) * 0.012) * 34 + Math.cos((x + scrollX * 0.35) * 0.028) * 14;
      ctx.lineTo(x, mh);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Animated waterfall stream on waterfall stop!
    if (scenery === 'waterfall') {
      const wx = ((480 - scrollX * 0.45) % (W + 120) + (W + 120)) % (W + 120) - 40;
      ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.fillRect(wx, 108, 18, 92);
      ctx.fillStyle = '#ffffff';
      for (let k = 0; k < 5; k++) {
        const wy = 110 + ((t * 3 + k * 20) % 85);
        ctx.fillRect(wx + 3 + (k % 2) * 6, wy, 4, 10);
      }
    }

    // 3. Parallax Tea Hills / Ocean Horizon
    ctx.fillStyle = pal.hillNear;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W + 40; x += 20) {
      const th =
        scenery === 'ocean'
          ? 162 + Math.sin((x + scrollX * 0.8) * 0.05) * 4
          : 150 + Math.sin((x + scrollX * 0.65) * 0.018) * 22;
      ctx.lineTo(x, th);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Mist drift for highland mist / clouds stops
    if (scenery === 'mist' || scenery === 'clouds') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
      for (let i = 0; i < 4; i++) {
        const mx = ((i * 230 - scrollX * 0.5) % (W + 200) + (W + 200)) % (W + 200) - 100;
        ctx.beginPath();
        ctx.ellipse(mx, 148 + (i % 2) * 18, 90, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Iconic Sri Lankan Stone Viaduct (Nine Arch style) & Railway Track
    const trackY = H - 56;
    ctx.fillStyle = '#78716c';
    ctx.fillRect(0, trackY, W, 14);
    ctx.fillStyle = '#a8a29e';
    const archSpan = 92;
    const archOffset = -(scrollX * 1.4 % archSpan);
    for (let ax = archOffset - archSpan; ax < W + archSpan; ax += archSpan) {
      ctx.fillRect(ax, trackY + 14, 24, 46);
      ctx.beginPath();
      ctx.arc(ax + 58, trackY + 34, 34, Math.PI, 0);
      ctx.lineTo(ax + 92, trackY + 14);
      ctx.lineTo(ax + 24, trackY + 14);
      ctx.closePath();
      ctx.fill();
    }

    // Rail steel & sleepers
    ctx.fillStyle = '#44403c';
    ctx.fillRect(0, trackY - 3, W, 4);

    // 5. Steam Puffs from the Blue Ceylon Express
    if (t % 7 === 0) {
      steamPuffs.push({
        x: 472,
        y: trackY - 64,
        vx: -1.4 - Math.random() * 0.7,
        vy: -0.9 - Math.random() * 0.6,
        r: 7 + Math.random() * 5,
        life: 1
      });
    }
    steamPuffs = steamPuffs.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.r += 0.35;
      p.life -= 0.022;
      if (p.life > 0) {
        ctx.save();
        ctx.globalAlpha = p.life * 0.72;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      }
      return false;
    });

    // 6. Sri Lanka's Famous Blue Hill-Country Express Train (2 Coaches + Locomotive)
    const bounce = Math.sin(t * 0.32) * 1.2;
    const baseY = trackY - 54 + bounce;

    // Rear Coach + Middle Coach
    for (const cx of [146, 286]) {
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.roundRect(cx, baseY, 128, 44, 6);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(cx, baseY + 26, 128, 6);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(cx, baseY + 32, 128, 3);
      // Warm lit windows
      ctx.fillStyle = '#fef08a';
      for (let wx = cx + 10; wx < cx + 112; wx += 22) {
        ctx.fillRect(wx, baseY + 8, 15, 13);
      }
      // Coupler
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(cx + 128, baseY + 30, 12, 5);
    }

    // Blue-and-Gold Express Locomotive
    const lx = 426;
    ctx.fillStyle = '#1e40af';
    ctx.beginPath();
    ctx.roundRect(lx, baseY - 4, 114, 48, 8);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(lx, baseY + 28, 114, 7);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(lx + 104, baseY + 10, 10, 26);
    // Cab window & headlamp
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(lx + 76, baseY + 5, 22, 16);
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(lx + 114, baseY + 24, 5, 0, Math.PI * 2);
    ctx.fill();
    // Smokestack
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(lx + 42, baseY - 14, 14, 12);

    // Spinning train wheels
    for (const wx of [168, 200, 248, 308, 340, 388, 448, 482, 516]) {
      ctx.save();
      ctx.translate(wx, trackY - 6);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      const a = scrollX * 0.14;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 6, Math.sin(a) * 6);
      ctx.lineTo(-Math.cos(a) * 6, -Math.sin(a) * 6);
      ctx.stroke();
      ctx.restore();
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  rafId = requestAnimationFrame(drawFrame);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  };
}

// ==================== ALL-AGES INTERACTIVE SOV SENTENCE BUILDER ====================

function shuffleTokens(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function renderSovSentenceBuilderView(state, sovSession, activeTier) {
  const tier = SOV_BUILDER_DECKS[activeTier] ? activeTier : '5-10';
  const deck = SOV_BUILDER_DECKS[tier];
  const idx = (sovSession.indexByTier[tier] || 0) % deck.length;
  const item = deck[idx];
  const solvedIds = state.sovSolvedIds || [];
  const tierSolvedCount = deck.filter((d) => solvedIds.includes(d.id)).length;
  const isSolved = solvedIds.includes(item.id);

  // Build stable shuffled word bank per sentence
  if (sovSession.bankForId !== item.id) {
    const allTokens = [
      ...item.tokens.map((t, i) => ({ ...t, tokenKey: `t${i}`, isTarget: true })),
      ...(item.distractors || []).map((t, i) => ({ ...t, tokenKey: `d${i}`, isTarget: false }))
    ];
    sovSession.bank = shuffleTokens(allTokens);
    sovSession.bankForId = item.id;
    sovSession.slots = [null, null, null];
    sovSession.checked = null;
    sovSession.feedbackType = null;
  }

  const slots = sovSession.slots; // [bankIdx | null, bankIdx | null, bankIdx | null]
  const usedSet = new Set(slots.filter((v) => v !== null));
  const allFilled = slots.every((v) => v !== null);
  const demoSov = sovSession.demoMode === 'sov';
  const showGuide = sovSession.showGuide !== false;
  const showHints =
    typeof sovSession.roleHints === 'boolean' ? sovSession.roleHints : tier === '5-10';

  const slotMeta = [
    { idx: 0, role: 'S', label: '1. Subject (S)', sub: 'Who does it?', cls: 'role-s' },
    { idx: 1, role: 'O', label: '2. Object (O)', sub: 'What / Who?', cls: 'role-o' },
    { idx: 2, role: 'V', label: '3. Verb (V)', sub: 'Action LAST!', cls: 'role-v' }
  ];

  const tierTitle =
    tier === '5-10'
      ? 'Ages 5–10 • Simple Everyday Sentences'
      : tier === '11-16'
      ? 'Ages 11–16 • Island Exploration Sentences'
      : 'Ages 17+ • Cultural & Fluent Expressions';

  return `
    <div class="sov-builder-wrap">
      <!-- 1. Interactive Visual SVO -> SOV Explainer -->
      <section class="sov-explainer-card ${showGuide ? '' : 'is-collapsed'}" aria-label="Learn Sinhala SOV sentence pattern">
        <div class="sov-explainer-head">
          <div>
            <div class="sov-kicker">🧠 Grammar Secret • English SVO vs. Sinhala SOV</div>
            <h3>Why Sinhala Puts the Action Word Last!</h3>
          </div>
          <button class="ghost-btn-sm" data-sov-toggle-guide="1" type="button">
            ${showGuide ? 'Hide Guide ▲' : 'Show SOV Guide ▼'}
          </button>
        </div>

        ${
          showGuide
            ? `
          <p class="sov-explainer-desc">
            In <strong>English (SVO)</strong>, the action sits in the middle: <em>"I <strong>eat</strong> mango."</em>
            In <strong>Sinhala (SOV)</strong>, the action <strong>always moves to the very end</strong>: <em>"I mango <strong>eat</strong>"</em> (<span class="sinhala-text">මම අඹ කනවා</span>)!
          </p>

          <div class="sov-flip-stage ${demoSov ? 'mode-sov' : 'mode-svo'}">
            <div class="sov-flip-toolbar">
              <span class="sov-mode-pill ${!demoSov ? 'active' : ''}">🇬🇧 English: S → V → O</span>
              <button class="btn btn-warm btn-compact" data-sov-flip-demo="1" type="button">
                ⇄ ${demoSov ? 'Flip Back to English SVO' : 'Flip to Sinhala SOV!'}
              </button>
              <span class="sov-mode-pill ${demoSov ? 'active' : ''}">🇱🇰 Sinhala: S → O → V</span>
            </div>

            <div class="sov-demo-track" aria-live="polite">
              <div class="sov-demo-block role-s" style="order:1">
                <span class="sov-role-tag">Subject (S)</span>
                <strong class="sinhala-text">${demoSov ? 'මම' : 'I'}</strong>
                <small>${demoSov ? 'Ma-ma • I' : 'Who does it'}</small>
              </div>
              <span class="sov-demo-arrow" style="order:2" aria-hidden="true">→</span>
              <div class="sov-demo-block role-v" style="order:${demoSov ? 5 : 3}">
                <span class="sov-role-tag">Verb (V)</span>
                <strong class="sinhala-text">${demoSov ? 'කනවා' : 'eat'}</strong>
                <small>${demoSov ? 'ka-na-wā • Action LAST!' : 'Action in middle'}</small>
              </div>
              <span class="sov-demo-arrow" style="order:4" aria-hidden="true">→</span>
              <div class="sov-demo-block role-o" style="order:${demoSov ? 3 : 5}">
                <span class="sov-role-tag">Object (O)</span>
                <strong class="sinhala-text">${demoSov ? 'අඹ' : 'mango'}</strong>
                <small>${demoSov ? 'am-ba • Object moves middle!' : 'Object at end'}</small>
              </div>
            </div>

            <div class="sov-demo-foot">
              <span>${
                demoSov
                  ? '🇱🇰 <strong>Sinhala SOV:</strong> <span class="sinhala-text">මම අඹ කනවා</span> (Literally: <em>"I mango eat"</em>)'
                  : '🇬🇧 <strong>English SVO:</strong> <em>"I eat mango"</em> — tap <strong>Flip to Sinhala SOV!</strong> to watch Object &amp; Verb swap!'
              }</span>
              <button
                class="action-chip"
                data-speak-glyph="මම අඹ කනවා"
                data-speak-phonetic="Ma-ma am-ba ka-na-wā"
                type="button"
              >
                🔊 Hear Example
              </button>
            </div>
          </div>
        `
            : ''
        }
      </section>

      <!-- 2. Interactive One-at-a-Time Sentence Workshop -->
      <section class="sov-workshop-card" aria-label="Build the Sinhala sentence">
        <div class="sov-workshop-top">
          <div>
            <span class="unit-level">${escapeHtml(tierTitle)}</span>
            <div class="sov-progress-dots" role="tablist" aria-label="Select sentence">
              ${deck
                .map((d, i) => {
                  const done = solvedIds.includes(d.id);
                  const active = i === idx;
                  return `
                    <button
                      class="sov-dot-btn ${active ? 'active' : ''} ${done ? 'done' : ''}"
                      data-sov-jump="${i}"
                      type="button"
                      title="Sentence ${i + 1}: ${escapeHtml(d.english)}"
                    >
                      ${done ? '✓' : i + 1}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="sov-top-controls">
            <span class="sov-score-pill">${tierSolvedCount}/${deck.length} Built</span>
            <button
              class="ghost-btn-sm ${showHints ? 'sand-toggle-on' : ''}"
              data-sov-toggle-hints="1"
              type="button"
            >
              ${showHints ? '🎨 Color Hints: On' : '🎨 Color Hints: Off'}
            </button>
          </div>
        </div>

        <!-- English Sentence Prompt -->
        <div class="sov-prompt-banner">
          <div class="sov-scene-badge" aria-hidden="true">${item.scene}</div>
          <div class="sov-prompt-copy">
            <div class="sov-prompt-kicker">Build this sentence in Sinhala (S → O → V):</div>
            <div class="sov-prompt-english">“${escapeHtml(item.english)}”</div>
            ${
              showHints
                ? `
              <div class="sov-svo-breakdown">
                <span class="sov-chip role-s">S: ${escapeHtml(item.enSVO.s)}</span>
                <span class="sov-chip role-v">V: ${escapeHtml(item.enSVO.v)}</span>
                <span class="sov-chip role-o">O: ${escapeHtml(item.enSVO.o)}</span>
                <span class="sov-arrow-note">→ Rearrange to <strong>S + O + V</strong>!</span>
              </div>
            `
                : ''
            }
          </div>
          <button
            class="action-chip"
            data-speak-glyph="${escapeHtml(item.sinhalaFull)}"
            data-speak-phonetic="${escapeHtml(item.phoneticFull)}"
            type="button"
            title="Listen to the Sinhala sentence"
          >
            🔊 Hear Hint
          </button>
        </div>

        <!-- 3 Color-Coded SOV Drop Slots -->
        <div class="sov-slots-rail" aria-label="Sinhala S-O-V sentence slots">
          ${slotMeta
            .map((meta, sIdx) => {
              const bankIdx = slots[sIdx];
              const tok = bankIdx !== null ? sovSession.bank[bankIdx] : null;
              const isCorrectSlot =
                sovSession.checked === true ||
                (sovSession.checked === false && tok && tok.role === meta.role && tok.isTarget);
              const isWrongSlot = sovSession.checked === false && tok && !isCorrectSlot;
              return `
                <div
                  class="sov-drop-slot ${meta.cls} ${tok ? 'filled' : 'empty'} ${isCorrectSlot && sovSession.checked !== null ? 'slot-ok' : ''} ${isWrongSlot ? 'slot-err' : ''}"
                  data-sov-slot="${sIdx}"
                >
                  <div class="sov-slot-head">
                    <strong>${meta.label}</strong>
                    <span>${meta.sub}</span>
                  </div>
                  ${
                    tok
                      ? `
                    <button
                      class="sov-placed-card ${showHints ? `hint-${tok.role.toLowerCase()}` : ''}"
                      data-sov-remove-slot="${sIdx}"
                      draggable="true"
                      data-sov-drag-from-slot="${sIdx}"
                      type="button"
                      title="Tap to remove or drag to another slot"
                    >
                      <span class="sov-tok-emoji">${tok.emoji}</span>
                      <span class="sov-tok-si sinhala-text">${escapeHtml(tok.si)}</span>
                      <span class="sov-tok-ph">${escapeHtml(tok.ph)}</span>
                      <span class="sov-tok-en">${escapeHtml(tok.en)}</span>
                    </button>
                  `
                      : `<div class="sov-slot-placeholder">Tap or drag word here</div>`
                  }
                </div>
                ${sIdx < 2 ? '<div class="sov-rail-arrow" aria-hidden="true">→</div>' : ''}
              `;
            })
            .join('')}
        </div>

        <!-- Shuffled Interactive Word Bank -->
        <div class="sov-bank-section">
          <div class="sov-bank-caption">Tap a word block (or drag it into a slot above):</div>
          <div class="sov-word-bank">
            ${sovSession.bank
              .map((tok, bIdx) => {
                const used = usedSet.has(bIdx);
                return `
                  <button
                    class="sov-bank-tile ${used ? 'used' : ''} ${showHints ? `hint-${tok.role.toLowerCase()}` : ''}"
                    data-sov-pick-bank="${bIdx}"
                    draggable="${used ? 'false' : 'true'}"
                    data-sov-drag-bank="${bIdx}"
                    ${used ? 'disabled' : ''}
                    type="button"
                  >
                    <span class="sov-tile-top">
                      <span class="sov-tok-emoji">${tok.emoji}</span>
                      ${showHints ? `<span class="sov-mini-role role-${tok.role.toLowerCase()}">${tok.role}</span>` : ''}
                    </span>
                    <span class="sov-tok-si sinhala-text">${escapeHtml(tok.si)}</span>
                    <span class="sov-tok-ph">${escapeHtml(tok.ph)}</span>
                    <span class="sov-tok-en">${escapeHtml(tok.en)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="sov-actions-row">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-outline" data-sov-clear="1" type="button">↩️ Clear</button>
            ${
              slots[1] !== null && slots[2] !== null && sovSession.checked !== true
                ? `<button class="btn btn-outline" data-sov-swap-ov="1" type="button">⇄ Swap O &amp; V</button>`
                : ''
            }
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button
              class="btn btn-warm"
              data-sov-check="1"
              ${!allFilled ? 'disabled' : ''}
              type="button"
            >
              ${isSolved ? '✨ Check Again' : `✨ Check Sentence (+15 ${KAHAVANU_ICON_HTML})`}
            </button>
            <button class="btn btn-primary" data-sov-next="1" type="button">
              Next Sentence →
            </button>
          </div>
        </div>

        <!-- Smart SOV Feedback -->
        ${
          sovSession.checked !== null
            ? `
          <div class="feedback-banner ${sovSession.checked ? 'ok' : 'err'}" style="margin-top:14px">
            ${
              sovSession.checked
                ? `
              <div class="sov-win-banner">
                <div>
                  <strong>🎉 Niyamai! ${isSolved && !sovSession.justEarned ? 'Sentence Mastered!' : `+15 ${KAHAVANU_ICON_HTML} Gold Coins!`}</strong>
                  <div class="sov-win-sentence">
                    <span class="sinhala-text">${escapeHtml(item.sinhalaFull)}</span>
                    <span>(${escapeHtml(item.phoneticFull)})</span>
                  </div>
                  <div class="sov-win-compare">
                    <span>🇬🇧 SVO: <em>${escapeHtml(item.english)}</em></span>
                    <span>•</span>
                    <span>🇱🇰 SOV: <em>${escapeHtml(item.enSVO.s)} + ${escapeHtml(item.enSVO.o)} + <strong>${escapeHtml(item.enSVO.v)}</strong></em></span>
                  </div>
                  <div class="sov-win-tip">💡 ${escapeHtml(item.tip)}</div>
                </div>
                <button
                  class="action-chip"
                  data-speak-glyph="${escapeHtml(item.sinhalaFull)}"
                  data-speak-phonetic="${escapeHtml(item.phoneticFull)}"
                  type="button"
                >
                  🔊 Hear It
                </button>
              </div>
            `
                : sovSession.feedbackType === 'svo-order'
                ? `
              <strong>Almost! That’s English SVO order!</strong> You picked the right words, but put the verb in the middle. In Sinhala, move the action word (<span class="sinhala-text" style="font-weight:700">${escapeHtml(item.tokens[2].si)}</span>) to <strong>Slot 3 (Verb)</strong>! Tap <em>⇄ Swap O &amp; V</em> and try again!
            `
                : `
              <strong>Not quite yet!</strong> Check the highlighted slot(s) above — remember: <strong>Slot 1 = Who (S)</strong>, <strong>Slot 2 = What (O)</strong>, <strong>Slot 3 = Action Verb (V)</strong>. 💡 <em>${escapeHtml(item.tip)}</em>
            `
            }
          </div>
        `
            : ''
        }
      </section>
    </div>
  `;
}

export function initSovSentenceBuilderDnD({ onDropBankToSlot, onSwapSlots }) {
  const wrap = document.querySelector('.sov-builder-wrap');
  if (!wrap) return () => {};

  let dragPayload = null;

  const onDragStart = (e) => {
    const bankEl = e.target.closest('[data-sov-drag-bank]');
    const slotEl = e.target.closest('[data-sov-drag-from-slot]');
    if (bankEl) {
      dragPayload = { type: 'bank', index: Number(bankEl.dataset.sovDragBank) };
      e.dataTransfer?.setData('text/plain', `bank:${dragPayload.index}`);
    } else if (slotEl) {
      dragPayload = { type: 'slot', index: Number(slotEl.dataset.sovDragFromSlot) };
      e.dataTransfer?.setData('text/plain', `slot:${dragPayload.index}`);
    }
  };

  const onDragOver = (e) => {
    const slot = e.target.closest('[data-sov-slot]');
    if (!slot) return;
    e.preventDefault();
    slot.classList.add('drag-over');
  };

  const onDragLeave = (e) => {
    const slot = e.target.closest('[data-sov-slot]');
    if (slot) slot.classList.remove('drag-over');
  };

  const onDrop = (e) => {
    const slot = e.target.closest('[data-sov-slot]');
    if (!slot) return;
    e.preventDefault();
    slot.classList.remove('drag-over');
    const targetSlot = Number(slot.dataset.sovSlot);
    if (!dragPayload) return;
    const p = dragPayload;
    dragPayload = null;
    if (p.type === 'bank') {
      onDropBankToSlot(p.index, targetSlot);
    } else if (p.type === 'slot' && p.index !== targetSlot) {
      onSwapSlots(p.index, targetSlot);
    }
  };

  wrap.addEventListener('dragstart', onDragStart);
  wrap.addEventListener('dragover', onDragOver);
  wrap.addEventListener('dragleave', onDragLeave);
  wrap.addEventListener('drop', onDrop);

  return () => {
    wrap.removeEventListener('dragstart', onDragStart);
    wrap.removeEventListener('dragover', onDragOver);
    wrap.removeEventListener('dragleave', onDragLeave);
    wrap.removeEventListener('drop', onDrop);
  };
}

export { playTrainWhistle, playDiscoveryChime };
