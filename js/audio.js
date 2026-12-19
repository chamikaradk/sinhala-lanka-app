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

// ==================== SAND TRAY (වැලිපිල්ල) SOUND ENGINE ====================

let sandNoiseBuffer = null;
let sandNodes = null;
let sandIdleTimer = null;

function ensureSandNoiseBuffer(ctx) {
  if (sandNoiseBuffer && sandNoiseBuffer.sampleRate === ctx.sampleRate) {
    return sandNoiseBuffer;
  }
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    // Blend fine high-frequency grit with subtle grain clusters
    const grain = Math.random() < 0.035 ? (Math.random() * 2 - 1) * 1.45 : 0;
    last = last * 0.35 + white * 0.65;
    data[i] = Math.max(-1, Math.min(1, last * 0.72 + grain * 0.28));
  }
  sandNoiseBuffer = buffer;
  return buffer;
}

export function startSandScratch() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (sandNodes) return;

  const src = ctx.createBufferSource();
  src.buffer = ensureSandNoiseBuffer(ctx);
  src.loop = true;

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(850, ctx.currentTime);

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(2200, ctx.currentTime);
  bp.Q.setValueAtTime(1.3, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);

  src.connect(hp);
  hp.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  src.start();

  sandNodes = { src, hp, bp, gain };
}

export function updateSandScratch(speedPxPerFrame = 4) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (!sandNodes) startSandScratch();
  if (!sandNodes) return;

  const now = ctx.currentTime;
  const norm = Math.max(0, Math.min(1, speedPxPerFrame / 18));
  const targetGain = norm > 0.03 ? 0.045 + norm * 0.2 : 0.0001;
  const targetFreq = 1650 + norm * 1750;

  sandNodes.gain.gain.setTargetAtTime(targetGain, now, 0.025);
  sandNodes.bp.frequency.setTargetAtTime(targetFreq, now, 0.03);

  clearTimeout(sandIdleTimer);
  sandIdleTimer = setTimeout(() => {
    if (sandNodes && audioCtx) {
      sandNodes.gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.035);
    }
  }, 90);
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
  const src = ctx.createBufferSource();
  src.buffer = ensureSandNoiseBuffer(ctx);
  src.loop = true;

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.setValueAtTime(1.1, now);
  bp.frequency.setValueAtTime(1100, now);
  bp.frequency.exponentialRampToValueAtTime(2600, now + 0.22);
  bp.frequency.exponentialRampToValueAtTime(900, now + 0.48);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.14);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

  src.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.52);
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
