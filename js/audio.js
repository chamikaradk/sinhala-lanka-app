// Audio & Pronunciation Engine (Google Sinhala TTS Edition)
// 3-tier natural Sinhala pronunciation pipeline:
//   1. Optional Live Google Gemini TTS (gemini-3.8-flash-lite-tts / gemini-3.8-flash-tts)
//      if the learner enables it with their own free Google AI Studio key (stored locally).
//   2. Bundled Google Sinhala Audio Pack (audio/manifest.json -> audio/si/*.mp3),
//      pre-generated from Google's native Sinhala (si) TTS engine — works 100% free &
//      reliably on GitHub Pages, iOS, Android, and desktop with zero API keys or CORS issues.
//   3. Google-prioritized Web Speech fallback (prefers Google සිංහල / si-LK, then Google
//      en-IN / en-GB phonetic guide) for any custom/uncached strings.

const TTS_SETTINGS_KEY = 'ayubowan_tts_settings_v1';

let audioCtx = null;
let activeTimerIds = [];
let speakDelayTimer = null;
let activeAudioEl = null;
let playbackToken = 0;

let manifestData = null;
let manifestPromise = null;
const geminiBlobCache = new Map();

export const GEMINI_TTS_MODELS = [
  { id: 'gemini-3.8-flash-lite-tts', label: 'Gemini 3.8 Flash Lite TTS (Fast, Free Tier — Recommended)' },
  { id: 'gemini-3.8-flash-tts', label: 'Gemini 3.8 Flash TTS (Expressive)' },
  { id: 'gemini-2.5-flash-preview-tts', label: 'Gemini 2.5 Flash Preview TTS (Compat)' }
];

export const GEMINI_TTS_VOICES = [
  { id: 'Aoede', label: 'Aoede (Warm & Clear)' },
  { id: 'Kore', label: 'Kore (Firm & Natural)' },
  { id: 'Leda', label: 'Leda (Gentle & Friendly)' },
  { id: 'Puck', label: 'Puck (Upbeat & Lively)' },
  { id: 'Zephyr', label: 'Zephyr (Bright & Calm)' }
];

export function normalizeAudioKey(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[?!.,。]+$/g, '')
    .trim();
}

function cleanApiKey(raw) {
  return String(raw || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .replace(/^['"`]+|['"`]+$/g, '')
    .trim();
}

export function getGeminiTtsSettings() {
  try {
    const raw = localStorage.getItem(TTS_SETTINGS_KEY);
    if (!raw) {
      return {
        enabled: false,
        apiKey: '',
        model: 'gemini-3.8-flash-lite-tts',
        voice: 'Aoede'
      };
    }
    const parsed = JSON.parse(raw);
    return {
      enabled: Boolean(parsed.enabled),
      apiKey: cleanApiKey(parsed.apiKey),
      model: String(parsed.model || 'gemini-3.8-flash-lite-tts'),
      voice: String(parsed.voice || 'Aoede')
    };
  } catch {
    return {
      enabled: false,
      apiKey: '',
      model: 'gemini-3.8-flash-lite-tts',
      voice: 'Aoede'
    };
  }
}

export function saveGeminiTtsSettings(next) {
  const merged = {
    ...getGeminiTtsSettings(),
    ...next
  };
  merged.apiKey = cleanApiKey(merged.apiKey);
  try {
    localStorage.setItem(TTS_SETTINGS_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota issues
  }
  return merged;
}

export function loadAudioManifest() {
  if (manifestData) return Promise.resolve(manifestData);
  if (!manifestPromise) {
    manifestPromise = fetch('audio/manifest.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.clips) {
          manifestData = data;
          return data;
        }
        return null;
      })
      .catch(() => null);
  }
  return manifestPromise;
}

// Preload manifest quietly on startup so first tap plays with zero delay
loadAudioManifest();

export function getAudioEngineInfo() {
  const gem = getGeminiTtsSettings();
  const hasGem = Boolean(gem.enabled && gem.apiKey);
  return {
    manifestLoaded: Boolean(manifestData),
    packEngine: manifestData?.engine || 'neural',
    packModel: manifestData?.model || 'Neural AI Sinhala (si-LK)',
    packVoice: manifestData?.voice || 'si-LK-ThiliniNeural',
    clipCount: manifestData?.count || 0,
    geminiClipCount: manifestData?.geminiCount || 0,
    neuralClipCount: manifestData?.neuralCount || 0,
    geminiActive: hasGem,
    geminiModel: gem.model,
    geminiVoice: gem.voice
  };
}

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

function clearSyllableTimers() {
  activeTimerIds.forEach((id) => clearTimeout(id));
  activeTimerIds = [];
}

function scheduleSyllableHighlights(syllables, onSyllable, totalMs, playBeats = false) {
  clearSyllableTimers();
  if (!syllables || !syllables.length || typeof onSyllable !== 'function') return;

  const stepMs = Math.max(150, Math.round(totalMs / syllables.length));
  syllables.forEach((syl, idx) => {
    const t = setTimeout(() => {
      onSyllable(idx);
      if (playBeats) {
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

export function stopPlayback() {
  playbackToken += 1;
  clearSyllableTimers();
  if (speakDelayTimer) {
    clearTimeout(speakDelayTimer);
    speakDelayTimer = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // Ignore audio element cleanup errors
    }
    activeAudioEl = null;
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
  const siVoices = voices.filter(
    (v) =>
      (v.lang && v.lang.toLowerCase().startsWith('si')) ||
      (v.name && v.name.toLowerCase().includes('sinhala'))
  );
  if (!siVoices.length) return null;
  // Prefer Google's Sinhala voice when multiple voices exist
  return (
    siVoices.find((v) => v.name && v.name.toLowerCase().includes('google')) ||
    siVoices[0]
  );
}

function findBestFallbackVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  return (
    voices.find((v) => v.name && v.name.toLowerCase().includes('google') && v.lang && v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.name && v.name.toLowerCase().includes('google') && v.lang && v.lang.toLowerCase().startsWith('en-gb')) ||
    voices.find((v) => v.name && v.name.toLowerCase().includes('google') && v.lang && v.lang.toLowerCase().startsWith('en')) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-gb')) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
    voices[0]
  );
}

function cleanGeminiPcm16(pcmBytes, sampleRate = 24000) {
  // Ensure even byte length (16-bit signed little-endian mono PCM)
  const evenLen = pcmBytes.byteLength & ~1;
  if (evenLen < 64) return pcmBytes.subarray(0, evenLen);

  const n = evenLen >> 1;
  const view = new DataView(pcmBytes.buffer, pcmBytes.byteOffset, evenLen);
  const samples = new Float32Array(n);

  // 1. Decode to [-1, 1] and remove any DC offset
  let mean = 0;
  for (let i = 0; i < n; i++) {
    const v = view.getInt16(i * 2, true) / 32768;
    samples[i] = v;
    mean += v;
  }
  mean /= n;
  for (let i = 0; i < n; i++) samples[i] -= mean;

  // 2. Analyze 10ms frames for RMS, Peak, and Zero-Crossing Rate (ZCR)
  const frameSize = Math.max(64, Math.round(sampleRate * 0.01));
  const numFrames = Math.ceil(n / frameSize);
  const rms = new Float32Array(numFrames);
  const peak = new Float32Array(numFrames);
  const zcr = new Float32Array(numFrames);

  for (let f = 0; f < numFrames; f++) {
    const start = f * frameSize;
    const end = Math.min(n, start + frameSize);
    const len = end - start;
    let sumSq = 0;
    let pk = 0;
    let crossings = 0;
    let prev = samples[start];
    for (let i = start; i < end; i++) {
      const s = samples[i];
      const abs = s < 0 ? -s : s;
      if (abs > pk) pk = abs;
      sumSq += s * s;
      if ((s >= 0 && prev < 0) || (s < 0 && prev >= 0)) crossings++;
      prev = s;
    }
    rms[f] = Math.sqrt(sumSq / Math.max(1, len));
    peak[f] = pk;
    zcr[f] = crossings / Math.max(1, len);
  }

  // 3. Detect & chop Gemini TTS's signature ~170-220ms full-scale clipping static blast at clip end
  //    (rms 0.22-0.65, peak 0.88-1.00, zcr 0.18-0.55)
  let validFrames = numFrames;
  const tailWindow = Math.min(numFrames, 42); // last 420ms
  const tailStart = numFrames - tailWindow;
  const isBlastFrame = (f) =>
    (peak[f] >= 0.85 && rms[f] >= 0.2 && zcr[f] >= 0.16) ||
    (peak[f] >= 0.95 && rms[f] >= 0.3);

  let blastCount = 0;
  let firstBlastFrame = -1;
  for (let f = tailStart; f < numFrames; f++) {
    if (isBlastFrame(f)) {
      blastCount++;
      if (firstBlastFrame === -1) firstBlastFrame = f;
    }
  }

  if (blastCount >= 3 && firstBlastFrame > 4) {
    // Walk back across any ramp-up static frames right before the blast into the quiet post-speech trough
    let cut = firstBlastFrame;
    while (cut > 4 && (peak[cut - 1] >= 0.72 || (zcr[cut - 1] >= 0.17 && rms[cut - 1] > 0.012))) {
      cut--;
    }
    // Keep a tiny 10ms safety margin before the blast edge
    validFrames = Math.max(4, cut - 1);
  }

  // 4. Compute true speech maxRms ONLY over the blast-free region
  let maxRms = 0;
  for (let f = 0; f < validFrames; f++) {
    if (rms[f] > maxRms) maxRms = rms[f];
  }
  if (maxRms < 0.004) {
    return pcmBytes.subarray(0, Math.min(evenLen, validFrames * frameSize * 2));
  }

  const speechThresh = Math.max(0.018, maxRms * 0.09);
  const isSpeech = new Uint8Array(validFrames);
  for (let f = 0; f < validFrames; f++) {
    const looksLikeStatic = zcr[f] > 0.36 && rms[f] < maxRms * 0.35;
    isSpeech[f] = rms[f] >= speechThresh && !looksLikeStatic ? 1 : 0;
  }

  let firstFrame = 0;
  for (let f = 0; f < validFrames; f++) {
    if (isSpeech[f]) {
      firstFrame = f;
      break;
    }
  }

  let lastFrame = validFrames - 1;
  while (lastFrame > firstFrame && !isSpeech[lastFrame]) {
    lastFrame--;
  }

  // 5. Slice cleanly with 20ms lead-in, up to 45ms natural release (never crossing validFrames!),
  //    smooth 35ms cosine fade-out to exact digital 0, and 35ms clean silence tail
  const leadSamples = Math.round(sampleRate * 0.02);
  const tailSamples = Math.round(sampleRate * 0.045);
  const fadeInSamples = Math.round(sampleRate * 0.01);
  const fadeOutSamples = Math.round(sampleRate * 0.038);
  const padZeroSamples = Math.round(sampleRate * 0.035);

  const hardLimitSample = Math.min(n, validFrames * frameSize);
  const sliceStart = Math.max(0, firstFrame * frameSize - leadSamples);
  const sliceEnd = Math.min(hardLimitSample, (lastFrame + 1) * frameSize + tailSamples);
  const bodyLen = Math.max(1, sliceEnd - sliceStart);
  const outLen = bodyLen + padZeroSamples;
  const outBytes = new Uint8Array(outLen * 2);
  const outView = new DataView(outBytes.buffer);

  let lpPrev = 0;
  for (let i = 0; i < bodyLen; i++) {
    let s = samples[sliceStart + i];
    if (i < fadeInSamples) {
      const t = i / fadeInSamples;
      s *= 0.5 * (1 - Math.cos(Math.PI * t));
    }
    const rem = bodyLen - 1 - i;
    if (rem < fadeOutSamples) {
      const t = rem / fadeOutSamples;
      const env = 0.5 * (1 - Math.cos(Math.PI * t));
      lpPrev = lpPrev * 0.6 + s * 0.4;
      s = lpPrev * env;
    } else {
      lpPrev = s;
    }
    const clamped = Math.max(-1, Math.min(1, s));
    outView.setInt16(i * 2, Math.round(clamped * 32767), true);
  }

  return outBytes;
}

function pcm16ToWavBlob(pcmBytes, sampleRate = 24000) {
  const cleanedPcm = cleanGeminiPcm16(pcmBytes, sampleRate);
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = cleanedPcm.byteLength;
  const buf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buf);

  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);
  new Uint8Array(buf, 44).set(cleanedPcm);

  return new Blob([buf], { type: 'audio/wav' });
}

async function postGeminiTts(modelId, apiKey, speakText, voiceName, includeLanguageCode = true) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent`;
  const speechConfig = {
    voiceConfig: {
      prebuiltVoiceConfig: {
        voiceName: voiceName || 'Aoede'
      }
    }
  };
  if (includeLanguageCode) {
    speechConfig.languageCode = 'si-LK';
  }

  // Send ONLY the exact Sinhala text so the TTS reciter speaks it cleanly without reading any English prompt
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: speakText }]
        }
      ],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig
      }
    })
  });

  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      if (errJson?.error?.message) detail = `${res.status}: ${errJson.error.message}`;
    } catch {
      // Ignore parse error
    }
    const err = new Error(detail);
    err.status = res.status;
    err.isInvalidKey = /api key not valid|api_key_invalid|permission denied|unauthenticated/i.test(detail);
    throw err;
  }

  return res.json();
}

async function requestSingleGeminiModel(modelId, speakText, settings) {
  const apiKey = cleanApiKey(settings.apiKey);
  if (!apiKey) {
    throw new Error('API key is empty. Paste your AQ... or AIza... key from Google AI Studio.');
  }
  if (!(apiKey.startsWith('AQ.') || apiKey.startsWith('AIza')) || apiKey.length < 25) {
    throw new Error(
      `That doesn’t look like a Google AI Studio key (expected "AQ...." or "AIza..."; yours starts with "${apiKey.slice(0, 6)}" and is ${apiKey.length} chars). Click 👁 Show to check what was pasted.`
    );
  }

  let data;
  try {
    data = await postGeminiTts(modelId, apiKey, speakText, settings.voice, true);
  } catch (err) {
    // If an older preview TTS model rejects speechConfig.languageCode with 400, retry cleanly without it
    if (err.status === 400 && !err.isInvalidKey && /languageCode|speechConfig/i.test(err.message)) {
      data = await postGeminiTts(modelId, apiKey, speakText, settings.voice, false);
    } else {
      throw err;
    }
  }
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const inline = parts.find((p) => p && p.inlineData)?.inlineData;
  if (!inline || !inline.data) {
    throw new Error('No audio returned by Gemini TTS');
  }

  const bin = atob(inline.data);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

  const mime = String(inline.mimeType || '').toLowerCase();
  const rateMatch = mime.match(/rate=(\d+)/);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
  const isRiffWav =
    bytes.byteLength > 44 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46;

  let blob;
  if (isRiffWav) {
    // Strip 44-byte WAV header, clean trailing static, and re-wrap cleanly
    const wavRate = new DataView(bytes.buffer, bytes.byteOffset, 44).getUint32(24, true) || sampleRate;
    blob = pcm16ToWavBlob(bytes.subarray(44), wavRate);
  } else if (mime.includes('audio/mpeg') || mime.includes('audio/mp3') || mime.includes('audio/ogg')) {
    blob = new Blob([bytes], { type: mime.split(';')[0] });
  } else {
    blob = pcm16ToWavBlob(bytes, sampleRate);
  }

  return { objUrl: URL.createObjectURL(blob), usedModel: modelId };
}

async function fetchGeminiTtsUrl(text, settings) {
  const key = `v4|${settings.model}|${settings.voice}|${normalizeAudioKey(text)}`;
  if (geminiBlobCache.has(key)) {
    return { objUrl: geminiBlobCache.get(key), usedModel: settings.model, cached: true };
  }

  const speakText = String(text || '').replace(/\s*\/\s*/g, ', ').trim();
  const candidates = [
    settings.model,
    ...GEMINI_TTS_MODELS.map((m) => m.id).filter((id) => id !== settings.model)
  ];

  let lastErr = null;
  for (const modelId of candidates) {
    try {
      const result = await requestSingleGeminiModel(modelId, speakText, settings);
      geminiBlobCache.set(key, result.objUrl);
      return { ...result, cached: false };
    } catch (err) {
      lastErr = err;
      // Stop immediately on invalid API key or auth/quota errors; only try alternate model IDs on 404/model errors
      if (err.isInvalidKey || (err.status !== 404 && err.status !== 400)) break;
    }
  }
  throw lastErr || new Error('Gemini TTS request failed');
}

function buildClipUrl(manifest, rel) {
  const tag = encodeURIComponent(manifest?.generatedAt || manifest?.engine || '1');
  return `audio/${rel}?t=${tag}`;
}

export async function testPlayPackClip(text, slow = false) {
  stopPlayback();
  const myToken = playbackToken;
  const normKey = normalizeAudioKey(text);
  const manifest = await loadAudioManifest();
  const rel = manifest?.clips?.[normKey];
  if (!rel) throw new Error('Clip not found in bundled Google Sinhala pack');
  await playAudioUrl(buildClipUrl(manifest, rel), { slow, syllables: [], onSyllable: null, token: myToken });
  return { engine: manifest?.clipEngines?.[normKey] || manifest?.engine || 'gtts', clip: rel };
}

export async function testPlayGeminiTts(text, settings, slow = false) {
  if (!settings?.apiKey) {
    throw new Error('Paste a free Google AI Studio API key first to test Gemini TTS.');
  }
  stopPlayback();
  const myToken = playbackToken;
  const { objUrl, usedModel, cached } = await fetchGeminiTtsUrl(text, settings);
  if (myToken !== playbackToken) return { cancelled: true };
  await playAudioUrl(objUrl, { slow, syllables: [], onSyllable: null, token: myToken });
  return { engine: 'gemini', usedModel, cached };
}

function playAudioUrl(url, { slow, syllables, onSyllable, token }) {
  return new Promise((resolve, reject) => {
    if (token !== playbackToken) {
      resolve('cancelled');
      return;
    }

    const audio = new Audio(url);
    audio.preload = 'auto';
    audio.playbackRate = slow ? 0.74 : 1.0;
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;
    activeAudioEl = audio;

    let startedSyllables = false;
    const kickSyllables = () => {
      if (startedSyllables || token !== playbackToken) return;
      startedSyllables = true;
      if (syllables && syllables.length > 0 && typeof onSyllable === 'function') {
        const durSec = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (syllables.length * (slow ? 0.42 : 0.27));
        const effectiveMs = Math.max(450, (durSec / audio.playbackRate) * 1000);
        scheduleSyllableHighlights(syllables, onSyllable, effectiveMs, false);
      }
    };

    audio.addEventListener('loadedmetadata', kickSyllables, { once: true });
    audio.addEventListener('playing', kickSyllables, { once: true });

    audio.onended = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      clearSyllableTimers();
      if (typeof onSyllable === 'function') onSyllable(null);
      resolve('ended');
    };

    audio.onerror = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      clearSyllableTimers();
      reject(new Error('Audio element failed to load'));
    };

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch((err) => {
        if (activeAudioEl === audio) activeAudioEl = null;
        clearSyllableTimers();
        reject(err);
      });
    }
  });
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

  const lowerExact = src.toLowerCase();
  if (lowerExact === 'a') return 'uh';
  if (lowerExact === 'ā') return 'aa';
  if (lowerExact === 'i' || lowerExact === 'ī') return 'ee';
  if (lowerExact === 'u' || lowerExact === 'ū') return 'oo';
  if (lowerExact === 'e') return 'eh';
  if (lowerExact === 'ē') return 'ay';
  if (lowerExact === 'o' || lowerExact === 'ō') return 'oh';
  if (lowerExact === 'æ' || lowerExact === 'ǣ') return 'ae';

  return src
    .replace(/[?!.]/g, '')
    .split(/\s+/)
    .map((word) =>
      word
        .split('-')
        .map((syl) => {
          let s = syl.toLowerCase();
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

function speakViaWebSpeech({ sinhala, phonetic, syllables, slow, wasActive, onSyllable, onDone, token }) {
  const siVoice = findSinhalaVoice();
  const hasSpeechApi = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const stepMs = slow ? 440 : 270;

  if (syllables.length > 0 && typeof onSyllable === 'function') {
    scheduleSyllableHighlights(syllables, onSyllable, syllables.length * stepMs, !hasSpeechApi);
  }

  if (!hasSpeechApi) {
    playSoftBeat(false);
    if (typeof onDone === 'function') {
      const t = setTimeout(() => onDone('tone'), 260);
      activeTimerIds.push(t);
    }
    return;
  }

  const doSpeak = () => {
    if (token !== playbackToken) return;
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

  if (wasActive) {
    speakDelayTimer = setTimeout(doSpeak, 60);
  } else {
    doSpeak();
  }
}

/**
 * Plays natural Google Sinhala pronunciation for any Sinhala text.
 * Pipeline: Optional live Gemini TTS -> Bundled Google Sinhala MP3 pack -> Google-prioritized Web Speech.
 */
export function speakSinhala({ sinhala, phonetic = '', syllables = [], slow = false, onSyllable, onDone }) {
  const wasActive =
    'speechSynthesis' in window &&
    (window.speechSynthesis.speaking || window.speechSynthesis.pending);

  stopPlayback();
  const myToken = playbackToken;
  const normKey = normalizeAudioKey(sinhala);
  const gem = getGeminiTtsSettings();

  (async () => {
    // 1. Optional live Google Gemini TTS (user's own free AI Studio key)
    if (gem.enabled && gem.apiKey && normKey) {
      try {
        const { objUrl } = await fetchGeminiTtsUrl(normKey, gem);
        if (myToken !== playbackToken) return;
        const status = await playAudioUrl(objUrl, { slow, syllables, onSyllable, token: myToken });
        if (status === 'ended' && typeof onDone === 'function') onDone('gemini');
        return;
      } catch {
        // Gracefully fall through to bundled Google Sinhala MP3 pack
      }
    }

    // 2. Bundled Google Sinhala Audio Pack (works offline / GitHub Pages / all phones)
    if (normKey) {
      const manifest = await loadAudioManifest();
      if (myToken !== playbackToken) return;
      const rel = manifest?.clips?.[normKey];
      if (rel) {
        try {
          const status = await playAudioUrl(buildClipUrl(manifest, rel), {
            slow,
            syllables,
            onSyllable,
            token: myToken
          });
          if (status === 'ended' && typeof onDone === 'function') onDone('google-pack');
          return;
        } catch {
          // Fall through to Web Speech fallback if audio playback fails
        }
      }
    }

    // 3. Google-prioritized Web Speech fallback
    if (myToken !== playbackToken) return;
    speakViaWebSpeech({
      sinhala,
      phonetic,
      syllables,
      slow,
      wasActive,
      onSyllable,
      onDone,
      token: myToken
    });
  })();

  if (gem.enabled && gem.apiKey) return 'gemini';
  if (manifestData?.clips?.[normKey]) return 'google-pack';
  return findSinhalaVoice() ? 'native' : 'phonetic';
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

// ==================== SPIN WHEEL TACTILE SOUNDS ====================

export function playWheelTick() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(980, now);
  osc.frequency.exponentialRampToValueAtTime(340, now + 0.028);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.11, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.036);
}

export function playWheelLandChime() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [587.33, 739.99, 880, 1174.66].forEach((freq, i) => {
    const t = now + i * 0.065;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.13, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  });
}
