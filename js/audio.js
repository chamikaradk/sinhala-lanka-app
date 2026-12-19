// Audio & Pronunciation Engine
// 1. Uses a native Sinhala voice (si-LK / si) if installed on the device.
// 2. Otherwise speaks a tuned phonetic approximation via the browser's speechSynthesis
//    (preferring an en-IN voice for South Asian vowel/consonant cadence, or any default voice),
//    while still animating the syllable-by-syllable guide.

let audioCtx = null;
let activeTimerIds = [];
let speakDelayTimer = null;

function getAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playSoftBeat(isLong = false) {
  const ctx = getAudioCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(isLong ? 440 : 520, ctx.currentTime);
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (isLong ? 0.24 : 0.14));

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + (isLong ? 0.26 : 0.16));
}

export function stopPlayback() {
  activeTimerIds.forEach((id) => clearTimeout(id));
  activeTimerIds = [];
  if (speakDelayTimer) {
    clearTimeout(speakDelayTimer);
    speakDelayTimer = null;
  }
  if ('speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore browser quirks
    }
  }
}

export function findSinhalaVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return (
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('si')) ||
    voices.find((v) => v.name && v.name.toLowerCase().includes('sinhala')) ||
    null
  );
}

function findBestFallbackVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  return (
    voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-gb')) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
    voices[0]
  );
}

const SINGLE_LETTER_HINTS = {
  'අ': 'uh',
  'ආ': 'aa',
  'ඇ': 'ae',
  'ඈ': 'ae',
  'ඉ': 'ee',
  'ඊ': 'ee',
  'උ': 'oo',
  'ඌ': 'oo',
  'එ': 'eh',
  'ඒ': 'ay',
  'ඔ': 'oh',
  'ඕ': 'oh',
  'ක': 'kah',
  'ග': 'gah',
  'ජ': 'jah',
  'ට': 'tah',
  'ඩ': 'dah',
  'ණ': 'nah',
  'ත': 'thah',
  'ද': 'dhah',
  'න': 'nah',
  'ප': 'pah',
  'බ': 'bah',
  'ම': 'mah',
  'ය': 'yah',
  'ර': 'rah',
  'ල': 'lah',
  'ව': 'wah',
  'ස': 'sah',
  'සී': 'see',
  'හ': 'hah',
  'ළ': 'lah'
};

/**
 * Converts our romanized Sinhala phonetics (with macrons/hyphens) into a clean string
 * that English/Indian-English TTS voices pronounce closely to natural Sinhala.
 */
export function phoneticToTts(phonetic, rawSinhala = '') {
  if (!phonetic && rawSinhala && SINGLE_LETTER_HINTS[rawSinhala.trim()]) {
    return SINGLE_LETTER_HINTS[rawSinhala.trim()];
  }
  const src = (phonetic || '').trim();
  if (!src) return rawSinhala;

  // Handle single vowel/syllable tokens like "a", "ā", "i", "ī", "u", "e", "o"
  const lowerExact = src.toLowerCase();
  if (lowerExact === 'a') return 'uh';
  if (lowerExact === 'ā') return 'aa';
  if (lowerExact === 'i' || lowerExact === 'ī') return 'ee';
  if (lowerExact === 'u' || lowerExact === 'ū') return 'oo';
  if (lowerExact === 'e') return 'eh';
  if (lowerExact === 'ē') return 'ay';
  if (lowerExact === 'o' || lowerExact === 'ō') return 'oh';
  if (lowerExact === 'æ' || lowerExact === 'ǣ') return 'ae';

  // Transform word-by-word and syllable-by-syllable
  return src
    .replace(/[?!.]/g, '')
    .split(/\s+/)
    .map((word) =>
      word
        .split('-')
        .map((syl) => {
          let s = syl.toLowerCase();
          // Specific common Sinhala syllable adjustments for English TTS
          if (s === 'i') return 'ee';
          if (s === 'a') return 'ah';
          if (s === 'e') return 'eh';
          if (s === 'o') return 'oh';
          if (s === 'u') return 'oo';
          if (s === 'ko') return 'koh';
          if (s === 'ho') return 'hoh';
          if (s === 'ma') return 'mah';
          if (s === 'da') return 'dah';
          if (s === 'ra') return 'rah';
          if (s === 'ga') return 'gah';
          if (s === 'ha') return 'hah';
          if (s === 'na') return 'nah';
          if (s === 'pa') return 'pah';
          if (s === 'ba') return 'bah';
          if (s === 'la') return 'lah';
          if (s === 'ka') return 'kah';
          if (s === 'sa') return 'sah';
          if (s === 'ya') return 'yah';
          if (s === 'wa') return 'wah';

          s = s
            .replace(/ā/g, 'aa')
            .replace(/ǣ/g, 'ae')
            .replace(/æ/g, 'ae')
            .replace(/ī/g, 'ee')
            .replace(/ū/g, 'oo')
            .replace(/ē/g, 'ay')
            .replace(/ō/g, 'oh')
            .replace(/([bcdfghjklmnpqrstvwxyz])a$/g, '$1ah')
            .replace(/([bcdfghjklmnpqrstvwxyz])i$/g, '$1ee')
            .replace(/([bcdfghjklmnpqrstvwxyz])u$/g, '$1oo')
            .replace(/([bcdfghjklmnpqrstvwxyz])o$/g, '$1oh');
          return s;
        })
        .join(' ')
    )
    .join(', ');
}

/**
 * Plays spoken pronunciation for a Sinhala item.
 * @param {object} opts
 * @param {string} opts.sinhala - Sinhala Unicode text
 * @param {string} [opts.phonetic] - Romanized phonetic string for fallback voice
 * @param {string[]} [opts.syllables] - Phonetic syllable chunks for visual rhythm
 * @param {boolean} [opts.slow] - Slow learning pace
 * @param {(index: number|null) => void} [opts.onSyllable] - Callback highlighting syllable index
 * @param {(mode: 'native'|'phonetic'|'tone') => void} [opts.onDone] - Completion callback
 */
export function speakSinhala({ sinhala, phonetic = '', syllables = [], slow = false, onSyllable, onDone }) {
  const wasActive =
    'speechSynthesis' in window &&
    (window.speechSynthesis.speaking || window.speechSynthesis.pending);

  stopPlayback();

  const siVoice = findSinhalaVoice();
  const hasSpeechApi = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const stepMs = slow ? 440 : 270;

  if (syllables.length > 0 && typeof onSyllable === 'function') {
    syllables.forEach((syl, idx) => {
      const t = setTimeout(() => {
        onSyllable(idx);
        if (!hasSpeechApi) {
          playSoftBeat(/[āǣīūēō]/.test(syl));
        }
      }, idx * stepMs);
      activeTimerIds.push(t);
    });

    const endTimer = setTimeout(() => {
      onSyllable(null);
    }, syllables.length * stepMs + 220);
    activeTimerIds.push(endTimer);
  }

  if (!hasSpeechApi) {
    playSoftBeat(false);
    if (typeof onDone === 'function') {
      const t = setTimeout(() => onDone('tone'), 260);
      activeTimerIds.push(t);
    }
    return 'tone';
  }

  const doSpeak = () => {
    try {
      const textToSpeak = siVoice ? sinhala : phoneticToTts(phonetic, sinhala);
      const utter = new SpeechSynthesisUtterance(textToSpeak);

      if (siVoice) {
        utter.voice = siVoice;
        utter.lang = siVoice.lang || 'si-LK';
      } else {
        const fbVoice = findBestFallbackVoice();
        if (fbVoice) {
          utter.voice = fbVoice;
          utter.lang = fbVoice.lang;
        }
      }

      utter.rate = slow ? 0.65 : 0.88;
      utter.pitch = 1.02;
      utter.volume = 1.0;

      utter.onend = () => {
        if (typeof onSyllable === 'function') onSyllable(null);
        if (typeof onDone === 'function') onDone(siVoice ? 'native' : 'phonetic');
      };
      utter.onerror = () => {
        if (typeof onSyllable === 'function') onSyllable(null);
        playSoftBeat(false);
        if (typeof onDone === 'function') onDone('tone');
      };

      window.speechSynthesis.speak(utter);
    } catch {
      playSoftBeat(false);
      if (typeof onDone === 'function') onDone('tone');
    }
  };

  // Chrome/Safari often drop utterances if speak() is called synchronously right after cancel()
  if (wasActive) {
    speakDelayTimer = setTimeout(doSpeak, 60);
  } else {
    doSpeak();
  }

  return siVoice ? 'native' : 'phonetic';
}

// ==================== SAND TRAY (වැලිපිල්ල) NATURAL GRANULAR SOUND ENGINE ====================

let sandBedBuffer = null;
let sandGrainBuffer = null;
let sandNodes = null;
let sandIdleTimer = null;
let lastGrainTime = 0;

function ensureSandNoiseBuffer(ctx) {
  if (sandBedBuffer && sandBedBuffer.sampleRate === ctx.sampleRate) {
    return sandBedBuffer;
  }
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Warm pink/brown-leaning soft sand-bed shifting noise (no harsh digital hiss)
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < length; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + w * 0.029;
    b1 = 0.985 * b1 + w * 0.032;
    b2 = 0.950 * b2 + w * 0.048;
    const pink = (b0 + b1 + b2 + w * 0.08) * 1.9;
    data[i] = Math.max(-1, Math.min(1, pink));
  }
  sandBedBuffer = buffer;
  return buffer;
}

function ensureSandGrainBuffer(ctx) {
  if (sandGrainBuffer && sandGrainBuffer.sampleRate === ctx.sampleRate) {
    return sandGrainBuffer;
  }
  // Sparse crisp micro-impulses simulating dry quartz grains slipping against each other
  const length = Math.floor(ctx.sampleRate * 0.6);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let prev = 0;
  for (let i = 0; i < length; i++) {
    const isHit = Math.random() < 0.09;
    const impulse = isHit ? (Math.random() * 2 - 1) * (0.45 + Math.random() * 0.55) : (Math.random() * 2 - 1) * 0.08;
    // Slight differentiation emphasizes crisp dry grain edges
    const val = impulse - prev * 0.45;
    prev = impulse;
    data[i] = Math.max(-1, Math.min(1, val));
  }
  sandGrainBuffer = buffer;
  return buffer;
}

function triggerSandGrainBurst(ctx, normSpeed) {
  const now = ctx.currentTime;
  if (now - lastGrainTime < 0.022) return;
  lastGrainTime = now;

  // Fire 2 staggered tiny granular sand-crunch micro-bursts for organic beach-sand grit
  const burstCount = normSpeed > 0.45 ? 3 : 2;
  const grainBuf = ensureSandGrainBuffer(ctx);

  for (let i = 0; i < burstCount; i++) {
    const startAt = now + i * (0.008 + Math.random() * 0.012);
    const dur = 0.018 + Math.random() * 0.024;
    const src = ctx.createBufferSource();
    src.buffer = grainBuf;
    src.playbackRate.setValueAtTime(0.85 + Math.random() * 0.45, startAt);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    // Natural dry silica grain resonance cluster (2.6–5.6 kHz)
    bp.frequency.setValueAtTime(2600 + Math.random() * 2600 + normSpeed * 600, startAt);
    bp.Q.setValueAtTime(1.6 + Math.random() * 1.4, startAt);

    const g = ctx.createGain();
    const peak = (0.032 + normSpeed * 0.07) * (0.75 + Math.random() * 0.4);
    g.gain.setValueAtTime(0.0001, startAt);
    g.gain.linearRampToValueAtTime(peak, startAt + dur * 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);

    src.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);

    const offset = Math.random() * Math.max(0.05, grainBuf.duration - dur - 0.02);
    src.start(startAt, offset, dur + 0.01);
  }
}

export function startSandScratch() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (sandNodes) return;

  // Warm low-mid shifting sand-bed layer (feels like pushing sand over wood)
  const src = ctx.createBufferSource();
  src.buffer = ensureSandNoiseBuffer(ctx);
  src.loop = true;

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(1400, ctx.currentTime);

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(720, ctx.currentTime);
  bp.Q.setValueAtTime(0.85, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);

  src.connect(lp);
  lp.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  src.start();

  sandNodes = { src, lp, bp, gain };
}

export function updateSandScratch(speedPxPerFrame = 4) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (!sandNodes) startSandScratch();
  if (!sandNodes) return;

  const now = ctx.currentTime;
  const norm = Math.max(0, Math.min(1, speedPxPerFrame / 16));
  // Warm shifting sand body underneath
  const targetGain = norm > 0.03 ? 0.04 + norm * 0.14 : 0.0001;
  const targetFreq = 580 + norm * 520;

  sandNodes.gain.gain.setTargetAtTime(targetGain, now, 0.03);
  sandNodes.bp.frequency.setTargetAtTime(targetFreq, now, 0.035);

  // Layer discrete dry quartz grain collisions driven by real finger movement
  if (norm > 0.04) {
    triggerSandGrainBurst(ctx, norm);
  }

  clearTimeout(sandIdleTimer);
  sandIdleTimer = setTimeout(() => {
    if (sandNodes && audioCtx) {
      sandNodes.gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.035);
    }
  }, 85);
}

export function stopSandScratch() {
  clearTimeout(sandIdleTimer);
  if (!sandNodes) return;
  const nodes = sandNodes;
  sandNodes = null;
  try {
    const ctx = audioCtx;
    if (ctx) {
      nodes.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.02);
    }
    setTimeout(() => {
      try {
        nodes.src.stop();
        nodes.src.disconnect();
        nodes.gain.disconnect();
      } catch {
        // Ignore already-stopped source
      }
    }, 80);
  } catch {
    // Ignore cleanup errors
  }
}

export function playSandSmoothSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Layer 1: Warm wooden-bar sweeping through sand bed
  const src = ctx.createBufferSource();
  src.buffer = ensureSandNoiseBuffer(ctx);
  src.loop = true;

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.setValueAtTime(0.95, now);
  bp.frequency.setValueAtTime(620, now);
  bp.frequency.exponentialRampToValueAtTime(1150, now + 0.2);
  bp.frequency.exponentialRampToValueAtTime(520, now + 0.48);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.16, now + 0.14);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

  src.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.52);

  // Layer 2: Soft cascading dry-grain shush across the board
  const grit = ctx.createBufferSource();
  grit.buffer = ensureSandGrainBuffer(ctx);
  grit.loop = true;
  const gBp = ctx.createBiquadFilter();
  gBp.type = 'bandpass';
  gBp.frequency.setValueAtTime(3400, now);
  gBp.Q.setValueAtTime(1.2, now);
  const gGain = ctx.createGain();
  gGain.gain.setValueAtTime(0.001, now);
  gGain.gain.exponentialRampToValueAtTime(0.075, now + 0.16);
  gGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
  grit.connect(gBp);
  gBp.connect(gGain);
  gGain.connect(ctx.destination);
  grit.start(now);
  grit.stop(now + 0.48);
}

export function playSandSuccessChime() {
  const ctx = getAudioCtx();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  const now = ctx.currentTime;

  notes.forEach((freq, idx) => {
    const t = now + idx * 0.095;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.36);
  });
}

// ==================== INK PEN ON RULED PAPER SOUND ENGINE ====================

let penNodes = null;
let penIdleTimer = null;

export function startPenScratch() {
  const ctx = getAudioCtx();
  if (!ctx || penNodes) return;

  const src = ctx.createBufferSource();
  src.buffer = ensureSandNoiseBuffer(ctx);
  src.loop = true;

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(2400, ctx.currentTime);

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(4200, ctx.currentTime);
  bp.Q.setValueAtTime(2.2, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);

  src.connect(hp);
  hp.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  src.start();

  penNodes = { src, hp, bp, gain };
}

export function updatePenScratch(speedPxPerFrame = 4) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (!penNodes) startPenScratch();
  if (!penNodes) return;

  const now = ctx.currentTime;
  const norm = Math.max(0, Math.min(1, speedPxPerFrame / 20));
  const targetGain = norm > 0.03 ? 0.022 + norm * 0.085 : 0.0001;
  const targetFreq = 3400 + norm * 2200;

  penNodes.gain.gain.setTargetAtTime(targetGain, now, 0.02);
  penNodes.bp.frequency.setTargetAtTime(targetFreq, now, 0.025);

  clearTimeout(penIdleTimer);
  penIdleTimer = setTimeout(() => {
    if (penNodes && audioCtx) {
      penNodes.gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.03);
    }
  }, 80);
}

export function stopPenScratch() {
  clearTimeout(penIdleTimer);
  if (!penNodes) return;
  const nodes = penNodes;
  penNodes = null;
  try {
    if (audioCtx) {
      nodes.gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.018);
    }
    setTimeout(() => {
      try {
        nodes.src.stop();
        nodes.src.disconnect();
        nodes.gain.disconnect();
      } catch {
        // Ignore already-stopped source
      }
    }, 70);
  } catch {
    // Ignore cleanup errors
  }
}

export function playPaperClearSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = ensureSandNoiseBuffer(ctx);
  src.loop = true;

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.setValueAtTime(1.8, now);
  bp.frequency.setValueAtTime(2200, now);
  bp.frequency.exponentialRampToValueAtTime(4800, now + 0.16);
  bp.frequency.exponentialRampToValueAtTime(1800, now + 0.32);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.09, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

  src.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.36);
}

// ==================== IMMERSIVE GAME SOUND EFFECTS ====================

export function playGameCatchTone(combo = 1) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const baseFreq = 480 + Math.min(combo, 6) * 55;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.14);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.24);
}

export function playGameBumpTone() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(125, now + 0.16);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

export function playTrainWhistle() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Classic warm dual-tone Ceylon train horn
  for (const freq of [523.25, 659.25]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.setValueAtTime(freq * 1.015, now + 0.15);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.34);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.56);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.58);
  }
}

export function playDiscoveryChime() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const notes = [440, 554.37, 659.25, 880];
  const now = ctx.currentTime;
  notes.forEach((freq, idx) => {
    const t = now + idx * 0.085;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.34);
  });
}

// ==================== BADGE UNLOCK CHEERING & CELEBRATION FANFARE ====================

export function playBadgeUnlockCheer() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Shared white noise buffer for crowd cheer & organic applause claps
  const noiseLen = Math.floor(ctx.sampleRate * 1.9);
  const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const data = noiseBuf.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  // 1. Cheering crowd swell ("Yay! / Hooray!") via formant-shaped rising bandpass voices
  const cheerVoices = [
    { start: 0.02, dur: 1.45, f0: 680, f1: 1220, q: 4.5, peak: 0.14 },
    { start: 0.08, dur: 1.38, f0: 1120, f1: 1850, q: 5.0, peak: 0.11 },
    { start: 0.14, dur: 1.32, f0: 1650, f1: 2450, q: 5.5, peak: 0.075 },
    { start: 0.24, dur: 1.15, f0: 840, f1: 1480, q: 4.0, peak: 0.095 }
  ];

  cheerVoices.forEach((v) => {
    const t0 = now + v.start;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(v.f0, t0);
    bp.frequency.exponentialRampToValueAtTime(v.f1, t0 + v.dur * 0.45);
    bp.frequency.exponentialRampToValueAtTime(v.f0 * 1.15, t0 + v.dur);
    bp.Q.setValueAtTime(v.q, t0);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(v.peak, t0 + 0.18);
    g.gain.setValueAtTime(v.peak * 0.92, t0 + v.dur * 0.52);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + v.dur);

    src.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    src.start(t0, Math.random() * 0.25, v.dur + 0.05);
  });

  // 2. Joyful staggered applause claps across 1.65 seconds
  const clapCount = 26;
  for (let i = 0; i < clapCount; i++) {
    const progress = i / clapCount;
    const t0 = now + 0.06 + progress * 1.48 + (Math.random() - 0.5) * 0.05;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1250 + Math.random() * 1450, t0);
    bp.Q.setValueAtTime(2.0 + Math.random() * 1.4, t0);

    const env = ctx.createGain();
    const fade = Math.sin(Math.min(1, progress) * Math.PI);
    const vol = (0.04 + fade * 0.07) * (0.75 + Math.random() * 0.45);
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(vol, t0 + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.048 + Math.random() * 0.025);

    src.connect(bp);
    bp.connect(env);
    env.connect(ctx.destination);
    src.start(t0, Math.random() * 0.5, 0.09);
  }

  // 3. Bright celebratory victory fanfare + golden sparkle bells
  const fanfare = [
    { f: 523.25, t: 0.0, d: 0.16, type: 'triangle', vol: 0.15 },
    { f: 659.25, t: 0.11, d: 0.16, type: 'triangle', vol: 0.15 },
    { f: 783.99, t: 0.22, d: 0.18, type: 'triangle', vol: 0.16 },
    { f: 1046.5, t: 0.34, d: 0.52, type: 'triangle', vol: 0.18 },
    { f: 1318.5, t: 0.48, d: 0.45, type: 'sine', vol: 0.11 },
    { f: 1567.98, t: 0.60, d: 0.52, type: 'sine', vol: 0.10 },
    { f: 2093.0, t: 0.74, d: 0.62, type: 'sine', vol: 0.085 }
  ];

  fanfare.forEach((n) => {
    const t0 = now + n.t;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = n.type;
    osc.frequency.setValueAtTime(n.f, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(n.vol, t0 + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.d);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + n.d + 0.03);
  });
}
