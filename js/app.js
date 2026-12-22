import {
  TRACKS,
  UNITS,
  SENTENCE_CHALLENGES,
  SCENARIOS,
  VOWELS,
  CONSONANTS,
  PILLAM,
  CULTURE_GUIDES
} from './data.js?v=22';
import {
  AGE_GROUPS,
  KAHAVANU_ICON_HTML,
  KIDS_RANK_ICON_BASE,
  KIDS_RANKS,
  EXPLORER_RANK_ICON_BASE,
  EXPLORER_RANKS,
  KIDS_SVG_ART,
  KIDS_HISTORY_CHAPTERS,
  KIDS_WORD_PUZZLES,
  SAND_TRAY_LETTERS,
  INK_PEN_COLORS,
  RULED_PAPER_WORDS,
  KIDS_RIVER_WORDS,
  EXPLORER_MAP_LANDMARKS,
  CEYLON_TRAIN_STOPS,
  SOV_BUILDER_DECKS,
  PADMINI_VIDEO_LIBRARY
} from './abroad_data.js?v=55';
import {
  renderRiverRaftShell,
  initRiverRaftGame,
  renderIslandExpeditionView,
  renderCeylonTrainView,
  initCeylonTrainCanvas,
  renderSovSentenceBuilderView,
  initSovSentenceBuilderDnD,
  playTrainWhistle,
  playDiscoveryChime
} from './games.js?v=68';
import {
  renderRuledTraceGameShell,
  initRuledTraceGame,
  RULED_TRACE_LETTERS
} from './ruled_trace_game.js?v=13';
import {
  speakSinhala,
  findSinhalaVoice,
  stopPlayback,
  loadAudioManifest,
  getAudioEngineInfo,
  getGeminiTtsSettings,
  saveGeminiTtsSettings,
  testPlayPackClip,
  testPlayGeminiTts,
  GEMINI_TTS_MODELS,
  GEMINI_TTS_VOICES,
  startSandScratch,
  updateSandScratch,
  stopSandScratch,
  playSandSmoothSound,
  playSandSuccessChime,
  startPenScratch,
  updatePenScratch,
  stopPenScratch,
  playPaperClearSound,
  playBadgeUnlockCheer,
  playWheelTick,
  playWheelLandChime
} from './audio.js?v=68';

const STORAGE_KEY = 'ayubowan_sinhala_v2';

const defaultState = {
  track: 'diaspora', // diaspora | visitor
  ageGroup: '5-10', // '5-10' | '11-16' | '17+'
  view: 'welcome', // welcome | learn | lesson | kids-chapter | sand-tray | ruled-paper | practice | script | phrasebook | videos | culture
  activeUnitId: null,
  activeChapterId: KIDS_HISTORY_CHAPTERS[0].id,
  showScript: true,
  showPhonetics: true,
  xp: 0,
  shells: 0,
  kidsCoins: 0,
  explorerCoins: 0,
  academyCoins: 0,
  masteredIds: [],
  kidsCollectedIds: [],
  sandTracedLetters: [],
  sandLetterIndex: 0,
  sandShowGuide: true,
  sandSoundOn: true,
  paperTracedWords: [],
  paperWordIndex: 0,
  paperPenColorId: 'blue',
  paperColorMatch: false,
  paperShowGuide: true,
  paperSoundOn: true,
  savedIds: ['v8', 'v14'],
  quizMode: 'mcq', // visitor: mcq | flashcards | builder | roleplay
  kidsGameMode: 'river-catch', // kids 5-10: river-catch | picture-match | word-spell | sentence-builder | color-trace
  explorerGameMode: 'island-expedition', // 11-16 & 17+: island-expedition | ceylon-train | district-puzzle | sentence-builder
  riverWordIndex: 0,
  explorerLandmarkId: EXPLORER_MAP_LANDMARKS[0].id,
  explorerDiscoveredIds: [],
  trainStopIndex: 0,
  trainSolvedIds: [],
  sovSolvedIds: [],
  ruledTraceIndex: 0,
  ruledTraceMastered: [],
  districtPuzzlePlaced: 0,
  scriptTab: 'trace-letters',
  selectedConsonant: 'ක',
  selectedPillamId: 'inherent',
  traceLetter: 'අ',
  traceColor: '#0f5132',
  phraseFilter: 'all',
  phraseSearch: '',
  videoFilterAge: 'all',
  customVideos: {} // { [videoId]: url }
};

let state = loadState();
let ttsNoticeShown = false;

let session = {
  // Visitor practice session
  mcqIndex: 0,
  mcqAnswered: null,
  mcqOptions: [],
  flashIndex: 0,
  flashFlipped: false,
  builderIndex: 0,
  builderChosen: [],
  builderChecked: null,
  builderShowHint: false,
  scenarioIndex: 0,
  scenarioPicked: null,
  // Kids 5-10 games session
  kidMatchIndex: 0,
  kidMatchOptions: [],
  kidMatchPicked: null,
  kidSpellIndex: 0,
  kidSpellTiles: [],
  kidSpellChosen: [],
  kidSpellChecked: null,
  // 11-16 Explorer games session
  expDiscIndex: 0,
  expTileBankForId: null,
  expTileBank: [],
  expChosenIndices: [],
  expChecked: null,
  trainTileBankForId: null,
  trainTileBank: [],
  trainChosenIndices: [],
  trainChecked: null,
  trainBoost: false,
  // All-ages SOV Sentence Builder session
  sov: {
    indexByTier: { '5-10': 0, '11-16': 0, '17+': 0 },
    bankForId: null,
    bank: [],
    slots: [null, null, null],
    checked: null,
    feedbackType: null,
    justEarned: false,
    demoMode: 'svo',
    showGuide: true,
    roleHints: null
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    const merged = { ...defaultState, ...parsed };
    merged.paperColorMatch = typeof parsed.paperColorMatchV2 === 'boolean' ? parsed.paperColorMatchV2 : false;
    if (!merged.paperColorMatch) merged.paperPenColorId = 'blue';
    merged.sandShowGuide = true;
    if (typeof parsed.shells !== 'number' && typeof parsed.stars === 'number') {
      merged.shells = parsed.stars;
    }
    // Migrate legacy shared coins cleanly into section-specific buckets
    if (typeof parsed.kidsCoins !== 'number' || typeof parsed.explorerCoins !== 'number') {
      const expDisc = Array.isArray(parsed.explorerDiscoveredIds) ? parsed.explorerDiscoveredIds.length : 0;
      const expTrain = Array.isArray(parsed.trainSolvedIds) ? parsed.trainSolvedIds.length : 0;
      merged.explorerCoins = (expDisc + expTrain) * 20;
      merged.academyCoins = 0;
      merged.kidsCoins = Math.max(0, (Number(merged.shells) || 0) - merged.explorerCoins);
    } else {
      merged.kidsCoins = Math.max(0, Number(parsed.kidsCoins) || 0);
      merged.explorerCoins = Math.max(0, Number(parsed.explorerCoins) || 0);
      merged.academyCoins = Math.max(0, Number(parsed.academyCoins) || 0);
    }
    merged.shells = merged.kidsCoins + merged.explorerCoins + merged.academyCoins;
    return merged;
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        track: state.track,
        ageGroup: state.ageGroup,
        showScript: state.showScript,
        showPhonetics: state.showPhonetics,
        xp: state.xp,
        shells: state.shells,
        kidsCoins: state.kidsCoins,
        explorerCoins: state.explorerCoins,
        academyCoins: state.academyCoins,
        masteredIds: state.masteredIds,
        kidsCollectedIds: state.kidsCollectedIds,
        sandTracedLetters: state.sandTracedLetters,
        paperTracedWords: state.paperTracedWords,
        paperColorMatchV2: state.paperColorMatch,
        explorerDiscoveredIds: state.explorerDiscoveredIds,
        trainSolvedIds: state.trainSolvedIds,
        sovSolvedIds: state.sovSolvedIds,
        districtPuzzlePlaced: state.districtPuzzlePlaced,
        savedIds: state.savedIds,
        customVideos: state.customVideos
      })
    );
  } catch {
    // Ignore storage quota issues
  }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getAllVisitorItems() {
  return UNITS.filter((u) => u.track === 'visitor').flatMap((u) =>
    u.items.map((item) => ({ ...item, unitId: u.id, unitTitle: u.title, track: u.track }))
  );
}

function getAllKidsCards() {
  return KIDS_HISTORY_CHAPTERS.flatMap((ch) =>
    ch.cards.map((c) => ({ ...c, chapterId: ch.id, chapterTitle: ch.title }))
  );
}

function getActiveCoinSection() {
  if (state.track === 'visitor') return 'visitor';
  if (state.ageGroup === '11-16') return '11-16';
  if (state.ageGroup === '17+') return '17+';
  return '5-10';
}

function getSectionCoins(section = getActiveCoinSection()) {
  if (section === '5-10') return state.kidsCoins;
  if (section === '11-16') return state.explorerCoins;
  if (section === '17+' || section === 'visitor') return state.academyCoins;
  return state.shells;
}

function openBadgeUnlockModal({ section, rank, nextRank, totalRanks, sectionCoins }) {
  const modal = document.getElementById('badge-unlock-modal');
  const body = document.getElementById('badge-unlock-body');
  const confettiLayer = document.getElementById('badge-confetti-layer');
  if (!modal || !body) return;

  const isExplorer = section === '11-16';
  const sectionLabel = isExplorer
    ? 'Ages 11–16 • Young Explorers'
    : 'Ages 5–10 • Little Cubs';
  const iconUrl = isExplorer ? getExplorerRankIconUrl(rank) : getRankIconUrl(rank);
  const remaining = nextRank ? Math.max(0, nextRank.minShells - sectionCoins) : 0;

  body.innerHTML = `
    <div class="badge-unlock-pill">${escapeHtml(sectionLabel)}</div>
    <div class="badge-unlock-stage">
      <div class="badge-unlock-glow" aria-hidden="true"></div>
      <div class="badge-unlock-emblem ${isExplorer ? 'is-explorer' : ''}">
        <img src="${iconUrl}" alt="${escapeHtml(rank.title)}" />
      </div>
    </div>
    <div class="badge-unlock-kicker">🎉 New Badge Unlocked!</div>
    <h2 id="badge-unlock-title">Rank ${rank.level}: ${escapeHtml(rank.title)}</h2>
    <p class="badge-unlock-greeting">
      <span class="sinhala-text">සුබ පැතුම්!</span> (Suba Pæthum — Congratulations!)
    </p>
    <p class="badge-unlock-desc">
      You reached <strong>${sectionCoins} ${KAHAVANU_ICON_HTML} Gold Coins</strong> in <strong>${escapeHtml(sectionLabel)}</strong> and unlocked badge <strong>${rank.level} of ${totalRanks}</strong>!
    </p>
    <div class="badge-unlock-next">
      ${
        nextRank
          ? `Next badge: <strong>Rank ${nextRank.level} ${escapeHtml(nextRank.title)}</strong> (${remaining} more Gold Coins in this section)`
          : `👑 You unlocked the highest badge in ${escapeHtml(sectionLabel)}!`
      }
    </div>
    <div class="badge-unlock-actions">
      <button class="btn btn-warm" id="btn-badge-continue" type="button">Awesome! Keep Exploring →</button>
      <button class="btn btn-outline" id="btn-badge-replay-cheer" type="button">🔊 Replay Cheer</button>
    </div>
  `;

  if (confettiLayer) {
    const colors = ['#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4', '#facc15', '#ec4899'];
    let pieces = '';
    for (let i = 0; i < 36; i++) {
      const left = Math.round(Math.random() * 98);
      const delay = (Math.random() * 0.55).toFixed(2);
      const dur = (1.7 + Math.random() * 1.4).toFixed(2);
      const rot = Math.round(Math.random() * 360);
      const col = colors[i % colors.length];
      const w = 7 + (i % 4) * 2;
      const h = i % 3 === 0 ? w : Math.round(w * 1.6);
      pieces += `<span class="confetti-piece" style="left:${left}%;width:${w}px;height:${h}px;background:${col};animation-delay:${delay}s;animation-duration:${dur}s;--rot:${rot}deg"></span>`;
    }
    confettiLayer.innerHTML = pieces;
  }

  // Dismiss any active toast so it doesn't overlap the celebration popup
  const toastEl = document.getElementById('toast');
  if (toastEl) toastEl.classList.add('hidden');
  clearTimeout(showToast._timer);

  modal.classList.remove('hidden');
  playBadgeUnlockCheer();
}

function awardXp(amount, shellsAmount = 0, section = null) {
  const targetSection = section || getActiveCoinSection();
  const prevRank =
    targetSection === '11-16'
      ? getExplorerRank(state.explorerCoins).current
      : targetSection === '5-10'
      ? getKidsRank(state.kidsCoins).current
      : null;

  state.xp += amount;
  if (shellsAmount > 0) {
    if (targetSection === '5-10') {
      state.kidsCoins += shellsAmount;
    } else if (targetSection === '11-16') {
      state.explorerCoins += shellsAmount;
    } else {
      state.academyCoins += shellsAmount;
    }
    state.shells = state.kidsCoins + state.explorerCoins + state.academyCoins;
  }

  saveState();
  updateTopbarStats();

  if (shellsAmount > 0 && prevRank) {
    const rankInfo =
      targetSection === '11-16'
        ? getExplorerRank(state.explorerCoins)
        : getKidsRank(state.kidsCoins);
    const nextRankObj = rankInfo.current;
    if (nextRankObj.level > prevRank.level) {
      const totalRanks = targetSection === '11-16' ? explorerRanksList.length : kidsRanksList.length;
      const sectionCoins = targetSection === '11-16' ? state.explorerCoins : state.kidsCoins;
      setTimeout(() => {
        openBadgeUnlockModal({
          section: targetSection,
          rank: nextRankObj,
          nextRank: rankInfo.next,
          totalRanks,
          sectionCoins
        });
      }, 360);
    }
  }
}

let kidsRanksList = KIDS_RANKS.map((r) => ({ ...r }));
let explorerRanksList = EXPLORER_RANKS.map((r) => ({ ...r }));

function getRankIconUrl(rank) {
  return `${KIDS_RANK_ICON_BASE}${encodeURIComponent(rank.icon)}`;
}

function getExplorerRankIconUrl(rank) {
  return `${EXPLORER_RANK_ICON_BASE}${encodeURIComponent(rank.icon)}`;
}

async function syncKidsRanksFromJson() {
  try {
    const res = await fetch(`${KIDS_RANK_ICON_BASE}ranks.json`);
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data) && data.length) {
      kidsRanksList = data.map((r) => ({
        level: Number(r.rank),
        id: String(r.name || r.rank).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: String(r.name),
        minShells: Number(r.minXP ?? r.minShells ?? 0),
        icon: String(r.icon)
      }));
      render();
    }
  } catch {
    // Fall back cleanly to built-in KIDS_RANKS list
  }
}

async function syncExplorerRanksFromJson() {
  try {
    const res = await fetch(`${EXPLORER_RANK_ICON_BASE}ranks.json`);
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data) && data.length) {
      explorerRanksList = data.map((r) => ({
        level: Number(r.rank),
        id: String(r.name || r.rank).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: String(r.name),
        minShells: Number(r.minXP ?? r.minShells ?? 0),
        icon: String(r.icon)
      }));
      render();
    }
  } catch {
    // Fall back cleanly to built-in EXPLORER_RANKS list
  }
}

function getKidsRank(shells) {
  let current = kidsRanksList[0];
  for (const r of kidsRanksList) {
    if (shells >= r.minShells) current = r;
  }
  const next = kidsRanksList.find((r) => r.level === current.level + 1) || null;
  return { current, next };
}

function getExplorerRank(shells) {
  let current = explorerRanksList[0];
  for (const r of explorerRanksList) {
    if (shells >= r.minShells) current = r;
  }
  const next = explorerRanksList.find((r) => r.level === current.level + 1) || null;
  return { current, next };
}

function handleListenText({ sinhala, phonetic = '', syllables = [], slow = false, containerEl = null }) {
  const sylEls = containerEl ? containerEl.querySelectorAll('.syl-chip') : [];
  const mode = speakSinhala({
    sinhala,
    phonetic,
    syllables,
    slow,
    onSyllable: (idx) => {
      sylEls.forEach((chip, i) => {
        chip.classList.toggle('active-syl', i === idx);
      });
    }
  });
  if (mode === 'phonetic' && !ttsNoticeShown) {
    const info = getAudioEngineInfo();
    if (!info.manifestLoaded && !info.geminiActive && !findSinhalaVoice()) {
      ttsNoticeShown = true;
      showToast('Using phonetic fallback while Google Sinhala audio loads');
    }
  }
}

// ==================== WELCOME HOME PAGE ====================

function renderWelcomeHome() {
  return `
    <section class="welcome-hero" aria-label="Welcome to Ayubowan">
      <div class="welcome-hero-copy">
        <div class="welcome-pill">
          <span class="sinhala-text">ආයුබෝවන්!</span>
          <span class="welcome-pill-sep">•</span>
          <span>Ā-yu-bō-wan — “May You Live Long”</span>
          <button
            class="welcome-pill-audio"
            data-speak-glyph="ආයුබෝවන්"
            data-speak-phonetic="Ā-yu-bō-wan"
            type="button"
            aria-label="Hear Ayubowan pronunciation"
            title="Hear “ආයුබෝවන්”"
          >
            🔊
          </button>
        </div>
        <h1>Welcome to Ayubowan Sinhala Studio</h1>
        <p class="welcome-note">
          Discover the warmth, rhythm, and beauty of Sinhala — Sri Lanka's native language.
          Whether you are learning Sinhala from your very first letter, deepening your heritage fluency,
          or preparing for a marvelous journey across the island, Ayubowan is your online home to listen,
          read, trace, and speak Sinhalese with confidence.
        </p>
        <div class="welcome-quick-actions">
          <button class="btn btn-warm" data-enter-track="diaspora" type="button">
            Start as a Learner →
          </button>
          <button class="btn btn-outline-light" data-enter-track="visitor" type="button">
            Explore Visitor Track →
          </button>
        </div>
      </div>
    </section>

    <section class="home-section" aria-label="What is inside Ayubowan">
      <div class="section-head">
        <div>
          <h2>Inside Ayubowan Sinhala Studio</h2>
          <p>Everything you need to listen, write, play, and connect with Sinhala language and Sri Lankan culture in one studio.</p>
        </div>
      </div>

      <div class="home-summary-grid studio-showcase-grid">
        <button class="summary-card studio-accent-script" data-open-script-lab="trace-letters" type="button">
          <div class="summary-card-top">
            <div class="summary-icon" aria-hidden="true">අ</div>
            <span class="summary-pill">Ruled Paper • Pillam • Sand Tray</span>
          </div>
          <h3>Sinhala Script Lab &amp; Letter Writing</h3>
          <p>Trace all 60 Sinhala vowels &amp; consonants on 5-line ruled paper or beach sand, combine consonants with <em>Pillam</em> vowel signs, and write words with fountain ink pens.</p>
          <span class="summary-link">Open Script Lab →</span>
        </button>

        <button class="summary-card studio-accent-play" data-nav="practice" type="button">
          <div class="summary-card-top">
            <div class="summary-icon" aria-hidden="true">🎮</div>
            <span class="summary-pill">Play &amp; Recall</span>
          </div>
          <h3>Games &amp; Interactive Practice</h3>
          <p>Build lasting memory with picture matching, Sinhala word puzzles, SOV sentence building, and real street roleplays.</p>
          <span class="summary-link">Play &amp; Practice →</span>
        </button>

        <button class="summary-card studio-accent-ranks" data-enter-track="diaspora" type="button">
          <div class="summary-card-top">
            <div class="summary-icon summary-icon-duo" aria-hidden="true">
              <img src="${KIDS_RANK_ICON_BASE}01-little-gecko.png" alt="" />
              <img src="${KIDS_RANK_ICON_BASE}10-royal-lion.png" alt="" />
            </div>
            <span class="summary-pill">10 Ranks • ${KAHAVANU_ICON_HTML} Gold Coins</span>
          </div>
          <h3>Complete Quests and Earn Gold Coins</h3>
          <p>Collect traditional Sri Lankan gold coins across island quests and writing boards to climb from <em>Little Gecko</em> to <em>Royal Lion</em>.</p>
          <span class="summary-link">View Quests &amp; Ranks →</span>
        </button>

        <button class="summary-card studio-accent-culture" data-nav="culture" type="button">
          <div class="summary-card-top">
            <div class="summary-icon" aria-hidden="true">🪷</div>
            <span class="summary-pill">Island Heritage</span>
          </div>
          <h3>Grammar Infused with History</h3>
          <p>Explore ancient Sri Lankan kingdoms, respectful kinship etiquette, numbers, and 60-second spoken Sinhala patterns.</p>
          <span class="summary-link">Explore Culture →</span>
        </button>
      </div>
    </section>

    <section class="home-section" aria-label="Choose your track">
      <div class="section-head">
        <div>
          <h2>Choose Your Learning Track</h2>
          <p>Pick the path tailored to your goals — you can switch between tracks anytime.</p>
        </div>
      </div>

      <div class="home-tracks-grid">
        <button class="home-track-card track-learner ${state.track === 'diaspora' ? 'is-selected' : ''}" data-enter-track="diaspora" type="button">
          <div class="home-track-top">
            <span class="home-track-icon" aria-hidden="true">🪷</span>
            <span class="home-track-tag">Native Language &amp; Heritage</span>
          </div>
          <div class="home-track-heading">
            <h3>Learner</h3>
            <span class="home-track-si sinhala-text">සිංහල ඉගෙන ගමු</span>
          </div>
          <p class="home-track-lead">
            Learn Sinhala — Sri Lanka's native language, thoughtfully structured by age and mastery level.
          </p>
          <div class="track-feature-chips">
            <span>🏖️ වැලිපිල්ල Sand Board</span>
            <span>✒️ 5-Color Ink Paper</span>
            <span>${KAHAVANU_ICON_HTML} 10 Animal Ranks</span>
            <span>🎬 Video Library</span>
          </div>
          <ul class="home-track-highlights">
            <li><strong>Ages 5–10:</strong> Beach sand letter tracing, ink pen words, picture games &amp; Gold Coin rewards</li>
            <li><strong>Ages 11–16:</strong> Step-up your Sinhala with heritage mastery &amp; island chronicles</li>
            <li><strong>Ages 17+ / Advanced:</strong> Teacher Padmini's Video Library for fluent reading &amp; culture</li>
          </ul>
          <div class="home-track-cta">
            <span>Enter Learner Track</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </div>
        </button>

        <button class="home-track-card track-visitor ${state.track === 'visitor' ? 'is-selected' : ''}" data-enter-track="visitor" type="button">
          <div class="home-track-top">
            <span class="home-track-icon" aria-hidden="true">🌴</span>
            <span class="home-track-tag">Travel &amp; Everyday Speech</span>
          </div>
          <div class="home-track-heading">
            <h3>Visitor</h3>
            <span class="home-track-si sinhala-text">සංචාරය කරන ඔබට</span>
          </div>
          <p class="home-track-lead">
            Speak and navigate Sri Lanka naturally — from tuk-tuk rides and markets to rice &amp; curry dining.
          </p>
          <div class="track-feature-chips visitor-chips">
            <span>🔊 Normal &amp; Slow Audio</span>
            <span>📖 Pocket Phrasebook</span>
            <span>🧩 SOV Builder</span>
            <span>🎭 Street Roleplay</span>
          </div>
          <ul class="home-track-highlights">
            <li><strong>Essential Units:</strong> Polite greetings, food spice levels, transport &amp; warm local etiquette</li>
            <li><strong>Audio &amp; Pocket Phrasebook:</strong> Syllable-by-syllable playback plus your saved favorites</li>
            <li><strong>Interactive Practice:</strong> Quick quizzes, flashcards, sentence builder &amp; real-life roleplay</li>
          </ul>
          <div class="home-track-cta">
            <span>Enter Visitor Track</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </div>
        </button>
      </div>
    </section>
  `;
}

// ==================== SHARED AGE SELECTOR ====================

function renderAgeSelectorSection() {
  return `
    <section aria-label="Select age group">
      <div class="section-head" style="margin-bottom:12px">
        <div>
          <h2>Choose Your Age Group</h2>
          <p>Younger learners get colorful picture games &amp; history quests; older &amp; advanced learners unlock Teacher Padmini's video library.</p>
        </div>
      </div>
      <div class="age-grid">
        ${AGE_GROUPS.map(
          (ag) => `
          <button class="age-card ${state.ageGroup === ag.id ? 'active' : ''}" data-pick-age="${ag.id}" type="button">
            <div class="age-card-head">
              <span class="age-label">${escapeHtml(ag.label)}</span>
              <span class="age-pill">${escapeHtml(ag.badge)}</span>
            </div>
            <div class="age-si">${escapeHtml(ag.sinhalaTitle)}</div>
            <p class="age-sub">${escapeHtml(ag.subtitle)}</p>
          </button>
        `
        ).join('')}
      </div>
    </section>
  `;
}

// ==================== ABROAD: AGES 5-10 GAMIFIED HOME & CHAPTERS ====================

function renderKidsHome() {
  const kidsCoins = state.kidsCoins;
  const { current: rank, next: nextRank } = getKidsRank(kidsCoins);
  const allCards = getAllKidsCards();
  const rankPct = nextRank
    ? Math.min(100, Math.round(((kidsCoins - rank.minShells) / (nextRank.minShells - rank.minShells)) * 100))
    : 100;

  return `
    ${renderAgeSelectorSection()}

    <section class="kids-hero">
      <div>
        <span class="hero-badge">Ages 5–10 • Little Cubs (පැටව්)</span>
        <h1>Explore Sri Lanka’s Language &amp; History!</h1>
        <p style="margin:0 0 16px;color:rgba(255,255,255,0.92)">
          Collect Gold Coins by matching colorful Sri Lankan pictures, spelling Sinhala words, and unlocking heritage ranks &amp; stickers — no boring phrase drills!
        </p>
        <div class="hero-actions">
          <button class="btn btn-warm" data-open-chapter="${KIDS_HISTORY_CHAPTERS[0].id}" type="button">
            Start Island Quest 🚀
          </button>
          <button class="btn btn-outline-light" data-nav="practice" type="button">
            Play Word Games 🎮
          </button>
        </div>
      </div>

      <div class="kids-rank-box">
        <div class="kids-stars-row">
          <span class="rank-emblem-icon">
            <img src="${getRankIconUrl(rank)}" alt="${escapeHtml(rank.title)}" />
          </span>
          <div>
            <div class="rank-level-kicker">Rank ${rank.level} of ${kidsRanksList.length}</div>
            <div class="rank-title-text">${escapeHtml(rank.title)}</div>
          </div>
        </div>

        <div class="shells-counter-row">
          <span class="shell-inline-icon">${KAHAVANU_ICON_HTML}</span>
          <span>${kidsCoins} Gold Coins • ${state.kidsCollectedIds.length}/${allCards.length} Picture Words</span>
        </div>

        <div class="rank-progress-wrap">
          <div class="rank-progress-meta">
            <span>${
              nextRank
                ? `Next: Rank ${nextRank.level} ${escapeHtml(nextRank.title)}`
                : 'Max Rank Achieved! 👑'
            }</span>
            <span>${
              nextRank ? `${nextRank.minShells - kidsCoins} more Gold Coins` : `${kidsCoins} Gold Coins`
            }</span>
          </div>
          <div class="rank-progress-bar">
            <div class="rank-progress-fill" style="width:${rankPct}%"></div>
          </div>
        </div>

        <div class="shelf-caption">Rank Badges (${rank.level}/${kidsRanksList.length} Unlocked):</div>
        <div class="rank-badges-grid">
          ${kidsRanksList.map((r) => {
            const unlocked = kidsCoins >= r.minShells;
            const isCurrent = r.level === rank.level;
            return `
              <div
                class="rank-mini-badge ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}"
                title="Rank ${r.level}: ${escapeHtml(r.title)} (${unlocked ? 'Earned!' : `Earn ${r.minShells} Gold Coins to unlock`})"
              >
                <img src="${getRankIconUrl(r)}" alt="${escapeHtml(r.title)}" loading="lazy" />
              </div>
            `;
          }).join('')}
        </div>

        <div class="shelf-caption">Heritage Sticker Shelf:</div>
        <div class="sticker-shelf">
          ${KIDS_HISTORY_CHAPTERS.map((ch) => {
            const chDone = ch.cards.every((c) => state.kidsCollectedIds.includes(c.id));
            return `
              <div class="sticker-badge ${chDone ? 'unlocked' : 'locked'}" title="${escapeHtml(ch.stickerReward.name)}${chDone ? ' (Unlocked!)' : ' (Complete chapter to unlock)'}">
                ${KIDS_SVG_ART[ch.stickerReward.art]}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <section>
      <div class="section-head">
        <div>
          <h2>Learn Sinhala alphabet, Sri Lanka's native language</h2>
          <p>Each story chapter teaches real Sinhala letters and colorful Sri Lankan words tied to the island's history.</p>
        </div>
      </div>

      <div class="welipilla-promo-card">
        <div class="welipilla-promo-copy">
          <div class="welipilla-promo-badges">
            <span class="welipilla-reward-pill">+10 ${KAHAVANU_ICON_HTML} Sand • +15 ${KAHAVANU_ICON_HTML} Ink Paper</span>
          </div>
          <h3>
            Trace Letters on Sand Board or Paper
          </h3>
          <p>
            Practice writing Sinhala letters just like Sri Lankan children have for generations — carve curved letters into warm sifted sand with tactile visual &amp; sound effects!
          </p>
          <div class="welipilla-promo-footer">
            <span class="welipilla-progress-note">
              ${state.sandTracedLetters.length}/${SAND_TRAY_LETTERS.length} sand letters • ${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length} ink words
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-warm" data-open-sand-tray="1" type="button">
                Open Sand Tray
              </button>
              <button class="btn btn-outline" data-open-ruled-paper="1" type="button">
                Open Ruled Paper Words
              </button>
              <button class="btn btn-primary" data-open-script-lab="trace-letters" type="button">
                Open Full Script Lab ✍️
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="units-grid">
        ${KIDS_HISTORY_CHAPTERS.map((ch) => {
          const collected = ch.cards.filter((c) => state.kidsCollectedIds.includes(c.id)).length;
          const pct = Math.round((collected / ch.cards.length) * 100);
          return `
            <div class="unit-card">
              <div class="unit-top">
                <div class="unit-icon">${ch.icon}</div>
                <span class="unit-level">${collected}/${ch.cards.length} Gold Coins</span>
              </div>
              <div>
                <h3 class="unit-title">${escapeHtml(ch.title)}</h3>
                <div class="unit-si-sub">${escapeHtml(ch.sinhalaTitle)}</div>
              </div>
              <p class="unit-desc">${escapeHtml(ch.historyStory.slice(0, 115))}…</p>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
              <div class="unit-footer">
                <span>Sticker: ${escapeHtml(ch.stickerReward.name)}</span>
                <button class="btn btn-primary" style="padding:7px 14px;font-size:13px" data-open-chapter="${ch.id}" type="button">
                  Explore
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderKidsChapterView() {
  const ch = KIDS_HISTORY_CHAPTERS.find((c) => c.id === state.activeChapterId) || KIDS_HISTORY_CHAPTERS[0];
  const collected = ch.cards.filter((c) => state.kidsCollectedIds.includes(c.id)).length;

  return `
    <div class="lesson-header">
      <div>
        <button class="back-btn" data-nav="learn" type="button">← Back to Island Quests</button>
        <h2 style="font-family:var(--font-serif);margin:10px 0 2px;font-size:28px">
          ${ch.icon} ${escapeHtml(ch.title)}
        </h2>
        <div style="color:var(--ink-muted);font-size:14px">
          <span class="sinhala-text" style="color:var(--emerald);font-weight:700">${escapeHtml(ch.sinhalaTitle)}</span>
          • ${collected}/${ch.cards.length} Gold Coins collected
        </div>
      </div>
      <button class="btn btn-warm" data-nav="practice" type="button">
        Play Mini-Games 🎮
      </button>
    </div>

    <div class="history-story-card">
      <span class="unit-level">History Story Bite</span>
      <h3>Once Upon a Time in Sri Lanka…</h3>
      <p class="history-story-text">${escapeHtml(ch.historyStory)}</p>
      <div class="history-fun-fact">
        <strong>✨ Fun Fact:</strong> ${escapeHtml(ch.funFact)}
      </div>
    </div>

    <div class="kids-word-grid">
      ${ch.cards
        .map((card) => {
          const isCollected = state.kidsCollectedIds.includes(card.id);
          return `
            <article class="kids-word-card ${isCollected ? 'collected' : ''}" data-kid-card="${card.id}">
              <div class="kids-card-top">
                <div class="big-letter-badge" title="Letter sound: ${escapeHtml(card.letterSound)}">${card.letter}</div>
                <button class="action-chip" data-kid-hear="${card.id}" type="button">🔊 Hear</button>
              </div>
              <div class="svg-art-box">${KIDS_SVG_ART[card.art] || ''}</div>
              ${state.showScript ? `<div class="kids-word-si">${escapeHtml(card.word)}</div>` : ''}
              ${state.showPhonetics ? `<div class="kids-word-ph">${escapeHtml(card.phonetic)}</div>` : ''}
              <div class="kids-word-en">${escapeHtml(card.meaning)}</div>
              <div class="kids-history-chip">${escapeHtml(card.historyLink)}</div>
              <button class="btn ${isCollected ? 'btn-outline' : 'btn-primary'}" style="width:100%" data-kid-collect="${card.id}" type="button">
                ${isCollected ? `${KAHAVANU_ICON_HTML} Gold Coins Collected!` : `Collect Gold Coins (+5 ${KAHAVANU_ICON_HTML})`}
              </button>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

// ==================== ABROAD: වැලිපිල්ල (SAND TRAY LETTER TRACING) ====================

let sandTrayCleanup = null;
let sandAdvanceTimer = null;

let _sandCrabSprites = null;
function getSandCrabSprites() {
  if (!_sandCrabSprites) {
    const urls = [
      'UI objects/crab-red.png?v=1',
      'UI objects/crab-teal.png?v=1',
      'UI objects/crab-gold.png?v=1'
    ];
    _sandCrabSprites = urls.map((u) => {
      const img = new Image();
      img.src = u;
      return img;
    });
  }
  return _sandCrabSprites;
}

let _sandStylusSprite = null;
function getSandStylusSprite() {
  if (!_sandStylusSprite) {
    const img = new Image();
    img.src = 'UI objects/sand-stylus.png?v=2';
    _sandStylusSprite = img;
  }
  return _sandStylusSprite;
}

function playCrabPanicSqueak() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ac = new AudioCtx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1180, ac.currentTime + 0.09);
    osc.frequency.exponentialRampToValueAtTime(740, ac.currentTime + 0.17);
    gain.gain.setValueAtTime(0.14, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.19);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 0.2);
    osc.onended = () => ac.close().catch(() => {});
  } catch {
    // ignore audio errors
  }
}

function stopSandTrayEngine() {
  if (sandAdvanceTimer) {
    clearTimeout(sandAdvanceTimer);
    sandAdvanceTimer = null;
  }
  if (typeof sandTrayCleanup === 'function') {
    sandTrayCleanup();
    sandTrayCleanup = null;
  }
  stopSandScratch();
  stopPenScratch();
}

function renderSandTrayView() {
  const item = SAND_TRAY_LETTERS[state.sandLetterIndex % SAND_TRAY_LETTERS.length];
  const isMastered = state.sandTracedLetters.includes(item.letter);
  const allSandDone = state.sandTracedLetters.length >= SAND_TRAY_LETTERS.length;

  return `
    <div class="lesson-header">
      <div>
        <button class="back-btn" data-nav="learn" type="button">← Back to Learn Sinhala</button>
        <h2 style="font-family:var(--font-serif);margin:10px 0 2px;font-size:28px">
          Traditional Sand Tray
        </h2>
        <div style="color:var(--ink-muted);font-size:14px">
          In old times, Sri Lankan kids traced letters on a sand tray called "Walipilla" (<span class="sinhala-text">වැලිපිල්ල</span>). Let's trace Sinhala letters on our digital sand tray — earn <strong>+10 ${KAHAVANU_ICON_HTML} Gold Coins</strong> for every accurate letter! • <span id="sand-mastered-count">${state.sandTracedLetters.length}/${SAND_TRAY_LETTERS.length}</span> mastered
        </div>
      </div>
      <div class="sand-header-right">
        <div class="sand-shells-pill">
          <span class="shell-inline-icon">${KAHAVANU_ICON_HTML}</span>
          <span>${getSectionCoins()} Gold Coins</span>
        </div>
        <button class="btn btn-outline sand-skip-btn" data-open-ruled-paper="1" type="button">
          Skip Sand Board → Ruled Paper ✒️
        </button>
      </div>
    </div>

    ${
      allSandDone
        ? `
      <div class="sand-complete-banner">
        <div>
          <strong>🎉 All ${SAND_TRAY_LETTERS.length} වැලිපිල්ල letters completed!</strong>
          <span>You’re ready to write Sinhala words with a fountain ink pen on ruled paper!</span>
        </div>
        <button class="btn btn-primary" data-open-ruled-paper="1" type="button">
          Advance to Ruled Paper ✒️ →
        </button>
      </div>
    `
        : ''
    }

    <div class="sand-alphabet-groups" role="listbox" aria-label="Choose a Sinhala letter to trace">
      <div class="sand-group-block">
        <div class="sand-group-label">Vowels (<span class="sinhala-text">ස්වර</span>) • 12</div>
        <div class="sand-letter-strip">
          ${SAND_TRAY_LETTERS.map((entry, idx) => {
            if (entry.group !== 'vowel') return '';
            const active = idx === state.sandLetterIndex % SAND_TRAY_LETTERS.length;
            const done = state.sandTracedLetters.includes(entry.letter);
            return `
              <button
                class="sand-letter-btn ${active ? 'active' : ''} ${done ? 'done' : ''}"
                data-sand-letter="${idx}"
                type="button"
                title="${escapeHtml(entry.letter)} (${escapeHtml(entry.sound)}) — ${escapeHtml(entry.example)}"
              >
                <span class="sinhala-text">${entry.letter}</span>
                ${done ? '<span class="sand-done-dot" aria-label="Mastered">✓</span>' : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="sand-group-block">
        <div class="sand-group-label">Consonants (<span class="sinhala-text">ව්‍යංජන</span>) • 19</div>
        <div class="sand-letter-strip">
          ${SAND_TRAY_LETTERS.map((entry, idx) => {
            if (entry.group !== 'consonant') return '';
            const active = idx === state.sandLetterIndex % SAND_TRAY_LETTERS.length;
            const done = state.sandTracedLetters.includes(entry.letter);
            return `
              <button
                class="sand-letter-btn ${active ? 'active' : ''} ${done ? 'done' : ''}"
                data-sand-letter="${idx}"
                type="button"
                title="${escapeHtml(entry.letter)} (${escapeHtml(entry.sound)}) — ${escapeHtml(entry.example)}"
              >
                <span class="sinhala-text">${entry.letter}</span>
                ${done ? '<span class="sand-done-dot" aria-label="Mastered">✓</span>' : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="sand-stage-card">
      <div class="sand-prompt-bar">
        <div class="sand-prompt-left">
          <div class="sand-active-glyph sinhala-text">${item.letter}</div>
          <div>
            <div class="sand-prompt-title">
              Trace <strong>"${escapeHtml(item.sound)}"</strong>
              ${isMastered ? `<span class="sand-mastered-tag">${KAHAVANU_ICON_HTML} Mastered</span>` : ''}
            </div>
            <div class="sand-prompt-example">Example: <span class="sinhala-text">${escapeHtml(item.example)}</span></div>
            <div class="sand-technique-tip">💡 ${escapeHtml(item.techniqueTip)}</div>
          </div>
        </div>
        <div class="sand-prompt-controls">
          <button class="action-chip rtrace-demo-btn" id="btn-sand-replay" type="button">
            ▶ Replay Demo
          </button>
          <button
            class="action-chip"
            data-speak-glyph="${item.letter}"
            data-speak-phonetic="${escapeHtml(item.sound)}"
            type="button"
          >
            🔊 Hear Letter
          </button>
          <button
            class="ghost-btn-sm ${state.sandSoundOn ? 'sand-toggle-on' : ''}"
            data-sand-toggle-sound="1"
            type="button"
          >
            ${state.sandSoundOn ? '🔊 Sand Sound: On' : '🔇 Sand Sound: Off'}
          </button>
        </div>
      </div>

      <div class="welipilla-board-wrap">
        <div class="welipilla-wood-frame">
          <div class="welipilla-plaque">
            <span class="sinhala-text">වැලිපිල්ල</span>
            <span>Wælipilla Sand Board</span>
          </div>
          <div class="welipilla-canvas-bed">
            <canvas id="sand-tray-canvas" width="560" height="504" aria-label="Sand tray canvas for tracing ${escapeHtml(item.letter)}"></canvas>
          </div>
          <div class="welipilla-hint-strip">
            Use your finger or mouse to carve <strong>${item.letter}</strong> into the sand, then tap <strong>Check My Tracing</strong>!
          </div>
        </div>
      </div>

      <div class="sand-actions-row">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-outline" id="btn-sand-retry" type="button">
            ↺ Try Again
          </button>
          <button class="btn btn-outline" id="btn-sand-smooth" type="button">
            Smooth Sand
          </button>
        </div>
        <div class="sand-actions-right">
          <button class="btn btn-warm" id="btn-sand-check" type="button">
            ✨ Check My Tracing (+10 ${KAHAVANU_ICON_HTML})
          </button>
          <button class="btn btn-primary" data-sand-next="1" type="button">
            Next Letter →
          </button>
        </div>
      </div>

      <div id="sand-feedback" class="sand-feedback hidden" role="status" aria-live="polite"></div>
    </div>
  `;
}

let welipillaSandBedImg = null;
function getWelipillaSandBedImg() {
  if (!welipillaSandBedImg) {
    welipillaSandBedImg = new Image();
    welipillaSandBedImg.src = 'UI%20objects/welipilla-sand-bed-sq.jpg';
  }
  return welipillaSandBedImg;
}

function initSandTrayCanvas() {
  stopSandTrayEngine();

  const canvas = document.getElementById('sand-tray-canvas');
  if (!canvas) return;
  const isPhone = window.innerWidth <= 600;
  const isTouchDevice =
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
    navigator.maxTouchPoints > 0 ||
    window.innerWidth <= 1024;
  // Vertically elongated rectangle on phones so the Sinhala letter can be huge & easy to trace
  canvas.width = isPhone ? 440 : 560;
  canvas.height = isPhone ? 600 : 504;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const item = SAND_TRAY_LETTERS[state.sandLetterIndex % SAND_TRAY_LETTERS.length];

  // Offscreen buffers
  const baseSand = document.createElement('canvas');
  baseSand.width = W;
  baseSand.height = H;
  const baseCtx = baseSand.getContext('2d');

  const surface = document.createElement('canvas');
  surface.width = W;
  surface.height = H;
  const surfCtx = surface.getContext('2d');

  const guideMask = document.createElement('canvas');
  guideMask.width = W;
  guideMask.height = H;
  const guideCtx = guideMask.getContext('2d', { willReadFrequently: true });

  const corridorMask = document.createElement('canvas');
  corridorMask.width = W;
  corridorMask.height = H;
  const corridorCtx = corridorMask.getContext('2d', { willReadFrequently: true });

  const userStroke = document.createElement('canvas');
  userStroke.width = W;
  userStroke.height = H;
  const strokeCtx = userStroke.getContext('2d', { willReadFrequently: true });

  const centerStroke = document.createElement('canvas');
  centerStroke.width = W;
  centerStroke.height = H;
  const centerCtx = centerStroke.getContext('2d', { willReadFrequently: true });

  const crumbsLayer = document.createElement('canvas');
  crumbsLayer.width = W;
  crumbsLayer.height = H;
  const crumbsCtx = crumbsLayer.getContext('2d');

  let sandUserStrokes = [];
  let activeSandUserStroke = null;

  let glyphLayout = {
    fontSpec: '700 320px "Noto Sans Sinhala", "Sinhala Sangam MN", sans-serif',
    drawX: W / 2,
    drawY: H / 2,
    bounds: { minX: 0, maxX: W, minY: 0, maxY: H }
  };

  // Compute optimal large font size & true visual center so every Sinhala letter fills ~74% of the tray cleanly
  function computeGlyphLayout() {
    const probeSize = 300;
    const fontFamily = '"Noto Sans Sinhala", "Sinhala Sangam MN", sans-serif';
    guideCtx.save();
    guideCtx.font = `700 ${probeSize}px ${fontFamily}`;
    const m = guideCtx.measureText(item.letter);
    guideCtx.restore();

    const asc = m.actualBoundingBoxAscent || probeSize * 0.62;
    const desc = m.actualBoundingBoxDescent || probeSize * 0.14;
    const left = m.actualBoundingBoxLeft ?? m.width / 2;
    const right = m.actualBoundingBoxRight ?? m.width / 2;
    const rawH = Math.max(1, asc + desc);
    const rawW = Math.max(1, left + right);

    const maxH = H * 0.68;
    const maxW = W * 0.70;
    const scale = Math.min(maxH / rawH, maxW / rawW);
    const finalSize = Math.round(Math.max(200, Math.min(430, probeSize * scale)));

    guideCtx.save();
    guideCtx.font = `700 ${finalSize}px ${fontFamily}`;
    const fm = guideCtx.measureText(item.letter);
    guideCtx.restore();

    const fAsc = fm.actualBoundingBoxAscent || finalSize * 0.62;
    const fDesc = fm.actualBoundingBoxDescent || finalSize * 0.14;
    const fLeft = fm.actualBoundingBoxLeft ?? fm.width / 2;
    const fRight = fm.actualBoundingBoxRight ?? fm.width / 2;
    const inkW = fLeft + fRight;
    const inkH = fAsc + fDesc;

    const drawX = W / 2 + (fLeft - inkW / 2);
    const drawY = H / 2 + (fAsc - inkH / 2);

    glyphLayout = {
      fontSpec: `700 ${finalSize}px ${fontFamily}`,
      drawX,
      drawY,
      bounds: {
        minX: Math.max(0, Math.floor(W / 2 - inkW / 2)),
        maxX: Math.min(W, Math.ceil(W / 2 + inkW / 2)),
        minY: Math.max(0, Math.floor(H / 2 - inkH / 2)),
        maxY: Math.min(H, Math.ceil(H / 2 + inkH / 2))
      }
    };
  }

  // 1. Render photorealistic Sri Lankan coastal beach sand board (Nano Banana texture + recessed rim lighting)
  let sandPhotoLoaded = false;

  function drawRecessedTrayRim() {
    // Realistic inner-wall shadow where the sand meets the deep teak frame
    const topSh = baseCtx.createLinearGradient(0, 0, 0, 22);
    topSh.addColorStop(0, 'rgba(48, 28, 10, 0.42)');
    topSh.addColorStop(1, 'rgba(48, 28, 10, 0)');
    baseCtx.fillStyle = topSh;
    baseCtx.fillRect(0, 0, W, 22);

    const leftSh = baseCtx.createLinearGradient(0, 0, 22, 0);
    leftSh.addColorStop(0, 'rgba(48, 28, 10, 0.34)');
    leftSh.addColorStop(1, 'rgba(48, 28, 10, 0)');
    baseCtx.fillStyle = leftSh;
    baseCtx.fillRect(0, 0, 22, H);

    const botSh = baseCtx.createLinearGradient(0, H - 16, 0, H);
    botSh.addColorStop(0, 'rgba(48, 28, 10, 0)');
    botSh.addColorStop(1, 'rgba(48, 28, 10, 0.24)');
    baseCtx.fillStyle = botSh;
    baseCtx.fillRect(0, H - 16, W, 16);

    const rightSh = baseCtx.createLinearGradient(W - 16, 0, W, 0);
    rightSh.addColorStop(0, 'rgba(48, 28, 10, 0)');
    rightSh.addColorStop(1, 'rgba(48, 28, 10, 0.22)');
    baseCtx.fillStyle = rightSh;
    baseCtx.fillRect(W - 16, 0, 16, H);
  }

  function buildBaseSand() {
    const sandPhoto = getWelipillaSandBedImg();
    if (sandPhoto.complete && sandPhoto.naturalWidth > 0) {
      sandPhotoLoaded = true;
      baseCtx.save();
      baseCtx.imageSmoothingEnabled = true;
      baseCtx.imageSmoothingQuality = 'high';
      const imgW = sandPhoto.naturalWidth;
      const imgH = sandPhoto.naturalHeight;
      const imgRatio = imgW / imgH;
      const canRatio = W / H;
      let sx = 0, sy = 0, sw = imgW, sh = imgH;
      if (imgRatio > canRatio) {
        sw = imgH * canRatio;
        sx = (imgW - sw) / 2;
      } else {
        sh = imgW / canRatio;
        sy = (imgH - sh) / 2;
      }
      baseCtx.drawImage(sandPhoto, sx, sy, sw, sh, 0, 0, W, H);
      baseCtx.restore();
      drawRecessedTrayRim();
      return;
    }

    // Immediate warm coastal sand fallback while photo streams in
    const grad = baseCtx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#ebd8b6');
    grad.addColorStop(0.5, '#e0c69c');
    grad.addColorStop(1, '#d3b483');
    baseCtx.fillStyle = grad;
    baseCtx.fillRect(0, 0, W, H);
    drawRecessedTrayRim();
  }

  const guideEmboss = document.createElement('canvas');
  guideEmboss.width = W;
  guideEmboss.height = H;
  const embossCtx = guideEmboss.getContext('2d');

  function buildLetterMasks() {
    computeGlyphLayout();
    guideCtx.clearRect(0, 0, W, H);
    corridorCtx.clearRect(0, 0, W, H);
    embossCtx.clearRect(0, 0, W, H);

    // Exact target letter trail mask
    guideCtx.font = glyphLayout.fontSpec;
    guideCtx.textAlign = 'left';
    guideCtx.textBaseline = 'alphabetic';
    guideCtx.fillStyle = '#000';
    guideCtx.fillText(item.letter, glyphLayout.drawX, glyphLayout.drawY);

    // Precompute clean outer-only bevel rim (no internal font seam lines, zero interior fill)
    const rimTmp = document.createElement('canvas');
    rimTmp.width = W;
    rimTmp.height = H;
    const rt = rimTmp.getContext('2d');

    // Sunlit lower-right rim: shifted silhouette minus unshifted silhouette
    rt.clearRect(0, 0, W, H);
    rt.drawImage(guideMask, 2, 2);
    rt.globalCompositeOperation = 'source-in';
    rt.fillStyle = 'rgba(255, 250, 232, 0.52)';
    rt.fillRect(0, 0, W, H);
    rt.globalCompositeOperation = 'destination-out';
    rt.drawImage(guideMask, 0, 0);
    embossCtx.drawImage(rimTmp, 0, 0);

    // Upper-left recessed inner shadow: unshifted silhouette minus shifted (+1.8, +1.8) silhouette
    rt.globalCompositeOperation = 'source-over';
    rt.clearRect(0, 0, W, H);
    rt.drawImage(guideMask, 0, 0);
    rt.globalCompositeOperation = 'source-in';
    rt.fillStyle = 'rgba(88, 58, 22, 0.36)';
    rt.fillRect(0, 0, W, H);
    rt.globalCompositeOperation = 'destination-out';
    rt.drawImage(guideMask, 1.8, 1.8);
    embossCtx.drawImage(rimTmp, 0, 0);

    // Balanced kid-friendly trail corridor (~14px forgiveness around glyph edges)
    corridorCtx.font = glyphLayout.fontSpec;
    corridorCtx.textAlign = 'left';
    corridorCtx.textBaseline = 'alphabetic';
    corridorCtx.lineJoin = 'round';
    corridorCtx.lineWidth = 28;
    corridorCtx.strokeStyle = '#000';
    corridorCtx.fillStyle = '#000';
    corridorCtx.strokeText(item.letter, glyphLayout.drawX, glyphLayout.drawY);
    corridorCtx.fillText(item.letter, glyphLayout.drawX, glyphLayout.drawY);
  }

  function resetSurfaceImmediate() {
    surfCtx.clearRect(0, 0, W, H);
    surfCtx.drawImage(baseSand, 0, 0);
    crumbsCtx.clearRect(0, 0, W, H);
    sandUserStrokes = [];
    activeSandUserStroke = null;
    strokeCtx.clearRect(0, 0, W, H);
    centerCtx.clearRect(0, 0, W, H);
    hasTraced = false;
    rewardedThisTrace = false;
    sandActiveStrokeIdx = 0;
    sandHighestIdx = 0;
    sandOffTrackTimer = 0;
    sandVictoryCrabs = [];
  }

  // Build exact guided stroke paths from RULED_TRACE_LETTERS for all 31 kids sand tray letters
  const traceDef = RULED_TRACE_LETTERS.find((r) => r.letter === item.letter) || null;
  let sandStrokesPx = [];
  let sandWaypointsPx = [];
  let sandTotalPtsAll = 0;
  let sandMode = traceDef ? 'demo' : 'trace'; // 'demo' | 'trace' | 'complete'
  let sandDemoProgress = 0;
  let sandDemoPauseFrames = 0;
  let sandPulsePhase = 0;
  let sandActiveStrokeIdx = 0;
  let sandHighestIdx = 0;
  let sandOffTrackTimer = 0;
  let sandVictoryCrabs = []; // array of celebration crabs that crawl in from the sides and eat sand!

  if (traceDef) {
    const rawStrokes = traceDef.buildStrokes();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    rawStrokes.forEach((st) => {
      st.forEach(([x, y]) => {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      });
    });
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    // Maximize letter size inside the board (extra large on portrait phones!)
    const maxWFrac = isPhone ? 0.84 : 0.72;
    const maxHFrac = isPhone ? 0.80 : 0.72;
    const scale = Math.min((W * maxWFrac) / spanX, (H * maxHFrac) / spanY);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const mapPt = (ux, uy) => [W / 2 + (ux - midX) * scale, H / 2 + (uy - midY) * scale];
    sandStrokesPx = rawStrokes.map((st) => st.map(([ux, uy]) => mapPt(ux, uy)));
    sandTotalPtsAll = sandStrokesPx.reduce((s, st) => s + st.length, 0);
    sandWaypointsPx = (traceDef.waypoints || []).map((wp) => {
      const [cx, cy] = mapPt(wp.x, wp.y);
      return { n: wp.n, x: cx, y: cy };
    });
  }

  let drawing = false;
  let lastPt = null;
  let hasTraced = false;
  let rewardedThisTrace = false;
  let particles = [];
  let sweepProgress = -1; // 0..1 when wooden smoother animates
  let rafId = null;

  buildBaseSand();
  buildLetterMasks();
  resetSurfaceImmediate();

  // If the photorealistic sand bed finishes loading asynchronously, refresh the tray cleanly
  if (!sandPhotoLoaded) {
    const sandPhoto = getWelipillaSandBedImg();
    const onSandPhotoReady = () => {
      if (!document.getElementById('sand-tray-canvas')) return;
      buildBaseSand();
      if (!hasTraced) {
        resetSurfaceImmediate();
      }
      drawFrame();
    };
    sandPhoto.addEventListener('load', onSandPhotoReady, { once: true });
  }

  function strokeSandGuidePolyline(pts, count, color, width, alpha, dashed) {
    if (count < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (dashed) ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < count; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
    ctx.restore();
  }

  function drawSandArrow(pts, idxOnPath, color, customSize = null) {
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
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawSandStylus(x, y, angle) {
    const stylusImg = getSandStylusSprite();
    ctx.save();
    ctx.translate(x, y);

    // Warm contact glow where the wooden tip carves into the sand
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
    glow.addColorStop(0, 'rgba(245, 158, 11, 0.52)');
    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();

    const tilt = Math.sin(angle) * 0.07;
    if (stylusImg && stylusImg.complete && stylusImg.naturalWidth > 0) {
      const drawH = 126;
      const drawW = drawH * (stylusImg.naturalWidth / stylusImg.naturalHeight);
      const tipOffX = -drawW * 0.025;
      const tipOffY = -drawH * 0.972;

      ctx.rotate(tilt);
      // Soft realistic cast shadow on the sand beneath the stick
      ctx.save();
      ctx.shadowColor = 'rgba(72, 42, 14, 0.42)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 8;
      ctx.shadowOffsetY = 12;
      ctx.drawImage(stylusImg, tipOffX, tipOffY, drawW, drawH);
      ctx.restore();
    } else {
      ctx.rotate(-Math.PI / 4 + tilt);
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(14, -5);
      ctx.lineTo(54, -6);
      ctx.lineTo(54, 6);
      ctx.lineTo(14, 5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Spawn 5 vibrant 3D crabs from random directions/edges for each letter!
  function spawnVictoryCrabs() {
    getSandCrabSprites();
    sandVictoryCrabs = [];
    const allPts = sandStrokesPx.flat();
    for (let i = 0; i < 5; i++) {
      // Pick a random edge (0=left, 1=right, 2=top, 3=bottom) and random coordinate along that edge
      const side = Math.floor(Math.random() * 4);
      let sx = -52;
      let sy = H * 0.5;
      if (side === 0) {
        sx = -52;
        sy = 50 + Math.random() * (H - 100);
      } else if (side === 1) {
        sx = W + 52;
        sy = 50 + Math.random() * (H - 100);
      } else if (side === 2) {
        sx = 50 + Math.random() * (W - 100);
        sy = -52;
      } else {
        sx = 50 + Math.random() * (W - 100);
        sy = H + 52;
      }

      let tx = 70 + Math.random() * (W - 140);
      let ty = 70 + Math.random() * (H - 140);
      if (allPts.length > 10) {
        const pick = allPts[Math.floor(Math.random() * allPts.length)];
        const outAng = Math.atan2(sy - pick[1], sx - pick[0]) + (Math.random() - 0.5) * 0.7;
        tx = Math.max(58, Math.min(W - 58, pick[0] + Math.cos(outAng) * (34 + Math.random() * 20)));
        ty = Math.max(64, Math.min(H - 58, pick[1] + Math.sin(outAng) * (34 + Math.random() * 20)));
      }
      sandVictoryCrabs.push({
        x: sx,
        y: sy,
        tx,
        ty,
        fx: sx,
        fy: sy,
        speed: 2.2 + Math.random() * 1.1,
        size: 60 + Math.floor(Math.random() * 14),
        spriteIdx: Math.floor(Math.random() * 3),
        phaseOffset: Math.random() * Math.PI * 2,
        eating: false,
        panicked: false,
        panicFreezeFrames: 0,
        panicJump: 0,
        escaped: false
      });
    }
  }

  // Render vibrant 3D Pixar-style crab sprite with lively crawling waddle, sand-eating pellets, and panic escape!
  function drawCelebrationCrab(crab, phase) {
    const sprites = getSandCrabSprites();
    const img = sprites[crab.spriteIdx % sprites.length];
    const sz = crab.size;

    ctx.save();
    ctx.translate(crab.x, crab.y);

    let bobY = 0;
    let tilt = 0;
    let sx = 1;
    let sy = 1;
    if (crab.panicked) {
      bobY = -Math.abs(Math.sin(phase * 6.5)) * 10 - crab.panicJump;
      tilt = Math.sin(phase * 9.0) * 0.26;
      sx = 1.06;
      sy = 0.94;
    } else if (crab.eating) {
      const chomp = (Math.sin(phase * 2.8) + 1) / 2;
      bobY = -chomp * 2.2;
      tilt = Math.sin(phase * 1.9) * 0.08;
      sx = 1 + chomp * 0.05;
      sy = 1 - chomp * 0.05;
    } else {
      bobY = -Math.abs(Math.sin(phase * 3.0)) * 5;
      tilt = Math.sin(phase * 3.2) * 0.14;
    }

    ctx.fillStyle = 'rgba(64, 36, 12, 0.26)';
    ctx.beginPath();
    ctx.ellipse(0, sz * 0.34, sz * 0.38, sz * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bobY);
    ctx.rotate(tilt);
    ctx.scale(sx, sy);

    if (img && img.complete && img.naturalWidth > 0) {
      const aspect = img.naturalHeight / img.naturalWidth;
      const drawW = sz;
      const drawH = sz * aspect;
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, 0, sz * 0.32, 0, Math.PI * 2);
      ctx.fill();
    }

    // Animated golden sand pellets scooped up toward the crab's mouth while eating!
    if (crab.eating && !crab.panicked) {
      [-1, 1].forEach((side) => {
        const eatT = (Math.sin(phase * 2.3 + (side === 1 ? Math.PI : 0)) + 1) / 2;
        if (eatT > 0.18 && eatT < 0.92) {
          const px = side * (sz * 0.28 * (1 - eatT * 0.85));
          const py = sz * 0.26 - eatT * (sz * 0.22);
          ctx.fillStyle = '#f3d192';
          ctx.strokeStyle = '#926226';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(px, py, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      });
    }

    // Startled "❗" panic bubble above head when clicked!
    if (crab.panicked) {
      ctx.rotate(-tilt);
      ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('❗', 0, -sz * 0.48);
    }

    ctx.restore();
  }

  function drawFrame() {
    sandPulsePhase += 0.085;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(surface, 0, 0);

    // Guided vector trail & extra-slow kid-friendly animated demo with arrow guides
    if (sandStrokesPx.length > 0) {
      if (sandMode !== 'complete') {
        sandStrokesPx.forEach((st) => {
          strokeSandGuidePolyline(st, st.length, '#6b441a', 18, 0.16, false);
          strokeSandGuidePolyline(st, st.length, '#5c3812', 2.2, 0.42, true);
        });
      }

      if (sandMode === 'demo') {
        if (sandDemoProgress < 1) {
          sandDemoProgress = Math.min(1, sandDemoProgress + 0.0015);
        } else {
          sandDemoPauseFrames++;
          if (sandDemoPauseFrames > 60) {
            sandMode = 'trace';
          }
        }
        let rem = Math.max(2, Math.floor(sandDemoProgress * sandTotalPtsAll));
        let tipPt = sandStrokesPx[0][0];
        let tipAngle = 0;
        for (let s = 0; s < sandStrokesPx.length; s++) {
          const st = sandStrokesPx[s];
          if (rem <= 0) break;
          const cnt = Math.min(st.length, rem);
          strokeSandGuidePolyline(st, cnt, '#ea580c', 11, 0.78, false);
          strokeSandGuidePolyline(st, cnt, '#fde047', 2.4, 0.82, false);
          const stepArr = Math.max(24, Math.floor(st.length / 5));
          for (let a = stepArr; a < cnt - 4; a += stepArr) drawSandArrow(st, a, '#c2410c');
          const tipIdx = Math.min(st.length - 1, Math.max(0, cnt - 1));
          const prevIdx = Math.max(0, tipIdx - 2);
          tipPt = st[tipIdx];
          tipAngle = Math.atan2(tipPt[1] - st[prevIdx][1], tipPt[0] - st[prevIdx][0]);
          rem -= st.length;
        }
        drawSandStylus(tipPt[0], tipPt[1], tipAngle);
      } else if (sandMode === 'trace' && sandActiveStrokeIdx < sandStrokesPx.length) {
        const curSt = sandStrokesPx[sandActiveStrokeIdx];
        const tIdx = Math.min(curSt.length - 1, sandHighestIdx);
        const [tx, ty] = curSt[tIdx];

        // Highlight upcoming curve ribbon ahead of finger so direction stays clearly visible on touch devices
        const aheadEnd = Math.min(curSt.length - 1, tIdx + (isTouchDevice ? 34 : 18));
        if (aheadEnd > tIdx + 2) {
          const seg = curSt.slice(tIdx, aheadEnd + 1);
          strokeSandGuidePolyline(seg, seg.length, '#f97316', isTouchDevice ? 11 : 8, 0.36, false);
          strokeSandGuidePolyline(seg, seg.length, '#fde047', 2.4, 0.75, false);
        }

        const pulseR = (isTouchDevice ? 22 : 15) + Math.sin(sandPulsePhase) * 4.5;
        ctx.save();
        ctx.beginPath();
        ctx.arc(tx, ty, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = sandOffTrackTimer > 0 ? 'rgba(239, 68, 68, 0.36)' : 'rgba(249, 115, 22, 0.36)';
        ctx.fill();
        if (isTouchDevice) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = sandOffTrackTimer > 0 ? 'rgba(239, 68, 68, 0.85)' : 'rgba(234, 88, 12, 0.85)';
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(tx, ty, isTouchDevice ? 8.5 : 7.5, 0, Math.PI * 2);
        ctx.fillStyle = sandOffTrackTimer > 0 ? '#ef4444' : '#ea580c';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
        ctx.restore();

        // Draw 2 high-contrast arrows ahead: near tip + extended ahead so one always peeks out past a fingertip
        const arr1 = Math.min(curSt.length - 1, tIdx + (isTouchDevice ? 10 : 6));
        if (arr1 > tIdx + 2) drawSandArrow(curSt, arr1, '#ea580c');
        const arr2 = Math.min(curSt.length - 1, tIdx + (isTouchDevice ? 24 : 15));
        if (arr2 > arr1 + 5) drawSandArrow(curSt, arr2, '#c2410c');
        if (sandOffTrackTimer > 0) sandOffTrackTimer--;
      } else if (sandMode === 'complete' && sandVictoryCrabs.length > 0) {
        // Multiple vibrant 3D crabs crawl in from the sides, munch sand beside the carved letter, and panic-sprint off-screen if clicked!
        sandVictoryCrabs.forEach((crab) => {
          if (crab.escaped) return;
          if (crab.panicked) {
            if (crab.panicFreezeFrames > 0) {
              // Stage 1: Startled jump in place before bolting!
              const t = 1 - crab.panicFreezeFrames / 16;
              crab.panicJump = Math.sin(t * Math.PI) * 28;
              crab.panicFreezeFrames--;
            } else {
              // Stage 2: Sprint frantically off-screen in a random direction!
              crab.panicJump = 0;
              const dx = crab.fx - crab.x;
              const dy = crab.fy - crab.y;
              const dist = Math.hypot(dx, dy);
              const fleeSpeed = 9.8;
              if (dist <= fleeSpeed + 2 || crab.x < -65 || crab.x > W + 65 || crab.y < -65 || crab.y > H + 65) {
                crab.escaped = true;
                return;
              }
              crab.x += (dx / dist) * fleeSpeed;
              crab.y += (dy / dist) * fleeSpeed;
              particles.push({
                x: crab.x - (dx / dist) * 18 + (Math.random() - 0.5) * 10,
                y: crab.y + 14 + (Math.random() - 0.5) * 8,
                vx: -(dx / dist) * 1.8 + (Math.random() - 0.5) * 1.4,
                vy: -0.8 - Math.random() * 1.4,
                r: 2.2 + Math.random() * 2.2,
                life: 0.75,
                color: '#f8e6c1',
                settle: false
              });
            }
          } else if (!crab.eating) {
            const dx = crab.tx - crab.x;
            const dy = crab.ty - crab.y;
            const dist = Math.hypot(dx, dy);
            if (dist <= crab.speed + 1) {
              crab.x = crab.tx;
              crab.y = crab.ty;
              crab.eating = true;
            } else {
              crab.x += (dx / dist) * crab.speed;
              crab.y += (dy / dist) * crab.speed;
            }
          } else if (Math.random() < 0.08) {
            particles.push({
              x: crab.x + (Math.random() - 0.5) * 18,
              y: crab.y + 10,
              vx: (Math.random() - 0.5) * 1.5,
              vy: -0.7 - Math.random() * 1.0,
              r: 1.5,
              life: 0.7,
              color: '#f5e1b5',
              settle: false
            });
          }
          drawCelebrationCrab(crab, sandPulsePhase + crab.phaseOffset);
        });
      }

      if (sandMode !== 'complete') {
        sandWaypointsPx.forEach((wp, i) => {
          const isStart = i === 0;
          ctx.save();
          ctx.beginPath();
          ctx.arc(wp.x, wp.y, isStart ? 11 : 8.5, 0, Math.PI * 2);
          ctx.fillStyle = isStart ? '#ea580c' : 'rgba(255, 250, 238, 0.88)';
          ctx.fill();
          ctx.lineWidth = isStart ? 2 : 1.3;
          ctx.strokeStyle = isStart ? '#9a3412' : '#c2410c';
          ctx.stroke();
          ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = isStart ? '#ffffff' : '#9a3412';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(wp.n), wp.x, wp.y + 0.5);
          ctx.restore();
        });
      }
    } else if (state.sandShowGuide) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.font = glyphLayout.fontSpec;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = 'rgba(176, 146, 102, 0.30)';
      ctx.fillText(item.letter, glyphLayout.drawX, glyphLayout.drawY);
      ctx.restore();
      ctx.drawImage(guideEmboss, 0, 0);
    }

    // Wooden smoother sweep animation
    if (sweepProgress >= 0) {
      sweepProgress += 0.045;
      const barX = sweepProgress * (W + 60) - 30;
      // Restore fresh sand behind the smoother bar
      const cleanW = Math.max(0, Math.min(W, barX));
      if (cleanW > 0) {
        surfCtx.drawImage(baseSand, 0, 0, cleanW, H, 0, 0, cleanW, H);
      }
      // Draw wooden leveler bar
      const barGrad = ctx.createLinearGradient(barX - 18, 0, barX + 18, 0);
      barGrad.addColorStop(0, '#5c3416');
      barGrad.addColorStop(0.5, '#9a5b28');
      barGrad.addColorStop(1, '#4a2810');
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.32)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = barGrad;
      ctx.fillRect(barX - 14, 0, 28, H);
      ctx.restore();

      // Kick up a few sweeping sand grains in front of the bar
      for (let i = 0; i < 4; i++) {
        particles.push({
          x: barX + 14,
          y: Math.random() * H,
          vx: 2 + Math.random() * 3,
          vy: (Math.random() - 0.5) * 2.2,
          r: 1.4 + Math.random() * 1.8,
          life: 1,
          color: Math.random() > 0.5 ? '#f9ebc7' : '#c69348',
          settle: false
        });
      }

      if (sweepProgress >= 1.05) {
        sweepProgress = -1;
        resetSurfaceImmediate();
      }
    }

    // Update & render sand grains + celebration sparkles
    if (particles.length > 0) {
      const nextParticles = [];
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.88;
        p.vy = p.vy * 0.88 + (p.sparkle ? 0.14 : 0.04);
        p.life -= p.sparkle ? 0.022 : 0.055;

        if (p.life > 0) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          nextParticles.push(p);
        } else if (p.settle) {
          // Settle displaced sand grain permanently onto sand surface
          surfCtx.fillStyle = p.color;
          surfCtx.fillRect(p.x, p.y, p.r, p.r);
        }
      }
      particles = nextParticles;
    }

    if (drawing || particles.length > 0 || sweepProgress >= 0 || sandStrokesPx.length > 0) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = null;
    }
  }

  function ensureAnimLoop() {
    if (!rafId) rafId = requestAnimationFrame(drawFrame);
  }

  function rebuildCarvedSandSurface() {
    // Re-composite base sand + continuous multi-layer 3D bevel strokes + organic crumbly banks (zero segment banding!)
    surfCtx.clearRect(0, 0, W, H);
    surfCtx.drawImage(baseSand, 0, 0);

    if (sandUserStrokes.length > 0) {
      const grooveW = 20;
      const drawAllPaths = (ox, oy, width, style) => {
        surfCtx.save();
        surfCtx.lineCap = 'round';
        surfCtx.lineJoin = 'round';
        surfCtx.lineWidth = width;
        surfCtx.strokeStyle = style;
        sandUserStrokes.forEach((st) => {
          if (st.length < 2) return;
          surfCtx.beginPath();
          surfCtx.moveTo(st[0].x + ox, st[0].y + oy);
          for (let i = 1; i < st.length; i++) surfCtx.lineTo(st[i].x + ox, st[i].y + oy);
          surfCtx.stroke();
        });
        surfCtx.restore();
      };

      // 1. Soft bottom-right drop shadow of the raised displaced sand ridge
      drawAllPaths(4.5, 4.5, grooveW + 13, 'rgba(72, 44, 14, 0.22)');
      // 2. Bright sunlit bottom-right pushed sand rim (top-left sunlight)
      drawAllPaths(3.2, 2.8, grooveW + 6, 'rgba(255, 247, 224, 0.82)');
      // 3. Crisp deep top-left trench wall cast shadow (3D carved depth)
      drawAllPaths(-2.8, -2.4, grooveW + 2.5, 'rgba(56, 32, 10, 0.78)');
      // 4. Warm damp golden-brown sand trench floor
      drawAllPaths(0, 0, grooveW, 'rgba(154, 116, 66, 0.82)');
      // 5. Subtle recessed inner shadow along top-left of floor
      drawAllPaths(-1.4, -1.2, grooveW * 0.44, 'rgba(78, 48, 18, 0.48)');
    }

    // 6. Stamp organic crumbly displaced sand mounds & settled grains on top
    surfCtx.drawImage(crumbsLayer, 0, 0);
  }

  function carveSandSegment(x1, y1, x2, y2, dist) {
    const grooveW = 20;
    const segAngle = Math.atan2(y2 - y1, x2 - x1);
    const perpX = -Math.sin(segAngle);
    const perpY = Math.cos(segAngle);

    // Stamp organic crumbly displaced sand clumps along BOTH outer banks onto crumbsLayer
    crumbsCtx.save();
    const crumbCount = Math.min(10, Math.max(3, Math.round(dist * 0.65)));
    for (let c = 0; c < crumbCount; c++) {
      const t = Math.random();
      const bx = x1 + (x2 - x1) * t;
      const by = y1 + (y2 - y1) * t;
      const side = c % 2 === 0 ? 1 : -1;
      const bankDist = grooveW * (0.58 + Math.random() * 0.32) * side;
      const cx = bx + perpX * bankDist + (Math.random() - 0.5) * 3.0;
      const cy = by + perpY * bankDist + (Math.random() - 0.5) * 3.0;
      const cr = 1.2 + Math.random() * 2.1;

      crumbsCtx.fillStyle = 'rgba(58, 34, 10, 0.52)';
      crumbsCtx.beginPath();
      crumbsCtx.arc(cx + 1.0, cy + 1.0, cr, 0, Math.PI * 2);
      crumbsCtx.fill();

      crumbsCtx.fillStyle = Math.random() > 0.35 ? 'rgba(255, 246, 222, 0.82)' : 'rgba(218, 184, 126, 0.78)';
      crumbsCtx.beginPath();
      crumbsCtx.arc(cx - 0.3, cy - 0.3, cr * 0.82, 0, Math.PI * 2);
      crumbsCtx.fill();
    }
    crumbsCtx.restore();

    rebuildCarvedSandSurface();

    // Record stroke in accuracy masks (full groove + centerline trail)
    strokeCtx.save();
    strokeCtx.lineCap = 'round';
    strokeCtx.lineJoin = 'round';
    strokeCtx.strokeStyle = '#000';
    strokeCtx.lineWidth = 30;
    strokeCtx.beginPath();
    strokeCtx.moveTo(x1, y1);
    strokeCtx.lineTo(x2, y2);
    strokeCtx.stroke();
    strokeCtx.restore();

    centerCtx.save();
    centerCtx.lineCap = 'round';
    centerCtx.lineJoin = 'round';
    centerCtx.strokeStyle = '#000';
    centerCtx.lineWidth = 12;
    centerCtx.beginPath();
    centerCtx.moveTo(x1, y1);
    centerCtx.lineTo(x2, y2);
    centerCtx.stroke();
    centerCtx.restore();

    // Spawn flying displaced sand grains perpendicular to finger motion
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const grainCount = Math.min(6, Math.max(2, Math.round(dist / 3)));
    for (let i = 0; i < grainCount; i++) {
      const side = Math.random() > 0.5 ? 1 : -1;
      const scatterAngle = angle + side * (Math.PI / 2) + (Math.random() - 0.5) * 0.9;
      const spd = 1.2 + Math.random() * Math.min(4.2, 1.8 + dist * 0.14);
      const offset = (grooveW * 0.48) * side;
      particles.push({
        x: x2 + Math.cos(angle + Math.PI / 2) * offset,
        y: y2 + Math.sin(angle + Math.PI / 2) * offset,
        vx: Math.cos(scatterAngle) * spd,
        vy: Math.sin(scatterAngle) * spd,
        r: 1.2 + Math.random() * 1.9,
        life: 0.95,
        color: Math.random() > 0.45 ? '#faf0d2' : '#b8833c',
        settle: true
      });
    }
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * W) / rect.width,
      y: ((e.clientY - rect.top) * H) / rect.height
    };
  }

  function advanceSandGuide(pt) {
    if (!sandStrokesPx.length || sandMode !== 'trace' || sandActiveStrokeIdx >= sandStrokesPx.length) return;
    const curSt = sandStrokesPx[sandActiveStrokeIdx];
    const hitRadius = 28;
    const minSearch = Math.max(0, sandHighestIdx - 6);
    const maxSearch = Math.min(curSt.length - 1, sandHighestIdx + 7);
    let bestDist = Infinity;
    let bestIdx = sandHighestIdx;
    for (let i = minSearch; i <= maxSearch; i++) {
      const d = Math.hypot(pt.x - curSt[i][0], pt.y - curSt[i][1]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    if (bestDist <= hitRadius) {
      if (bestIdx > sandHighestIdx) sandHighestIdx = bestIdx;
      if (sandHighestIdx >= curSt.length - 3) {
        if (sandActiveStrokeIdx < sandStrokesPx.length - 1) {
          sandActiveStrokeIdx++;
          sandHighestIdx = 0;
          drawing = false;
          lastPt = null;
          stopSandScratch();
        } else {
          sandMode = 'complete';
          if (!rewardedThisTrace) onCheckClick(true);
        }
      }
    } else {
      sandOffTrackTimer = 30;
    }
  }

  function onPointerDown(e) {
    if (sweepProgress >= 0) return;
    const pt = getPos(e);

    // Clicking/tapping a victory crab makes it panic, jump with "❗", and sprint off the sand board!
    if (sandMode === 'complete' && sandVictoryCrabs.length > 0) {
      let hitCrab = null;
      for (const crab of sandVictoryCrabs) {
        if (!crab.escaped && !crab.panicked && Math.hypot(pt.x - crab.x, pt.y - crab.y) <= crab.size * 0.62) {
          hitCrab = crab;
          break;
        }
      }
      if (hitCrab) {
        hitCrab.panicked = true;
        hitCrab.eating = false;
        hitCrab.panicFreezeFrames = 16; // startled jump first!
        hitCrab.panicJump = 0;
        // Then sprint off-screen in a random direction!
        const fleeAngle = Math.random() * Math.PI * 2;
        const fleeDist = Math.max(W, H) * 1.35;
        hitCrab.fx = hitCrab.x + Math.cos(fleeAngle) * fleeDist;
        hitCrab.fy = hitCrab.y + Math.sin(fleeAngle) * fleeDist;
        if (state.sandSoundOn) playCrabPanicSqueak();
        ensureAnimLoop();
        return;
      }
    }

    if (sandMode === 'demo') sandMode = 'trace';
    drawing = true;
    hasTraced = true;
    canvas.setPointerCapture(e.pointerId);
    lastPt = pt;
    activeSandUserStroke = [pt, { x: pt.x + 0.5, y: pt.y + 0.5 }];
    sandUserStrokes.push(activeSandUserStroke);
    carveSandSegment(pt.x, pt.y, pt.x + 0.5, pt.y + 0.5, 2);
    advanceSandGuide(pt);
    if (state.sandSoundOn) {
      startSandScratch();
      updateSandScratch(5);
    }
    ensureAnimLoop();
  }

  function onPointerMove(e) {
    if (!drawing || !lastPt) return;
    const pt = getPos(e);
    const dx = pt.x - lastPt.x;
    const dy = pt.y - lastPt.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 1.5) return;

    if (activeSandUserStroke) activeSandUserStroke.push(pt);
    const prevPt = lastPt;
    carveSandSegment(prevPt.x, prevPt.y, pt.x, pt.y, dist);
    // Interpolate along fast pointer moves so smooth tracing works without allowing checkpoint skips
    const guideSteps = Math.max(1, Math.ceil(dist / 7));
    for (let s = 1; s <= guideSteps; s++) {
      const t = s / guideSteps;
      advanceSandGuide({
        x: prevPt.x + (pt.x - prevPt.x) * t,
        y: prevPt.y + (pt.y - prevPt.y) * t
      });
      if (!drawing || sandMode !== 'trace') break;
    }
    lastPt = pt;
    if (state.sandSoundOn) {
      updateSandScratch(dist);
    }
    ensureAnimLoop();
  }

  function onPointerEnd() {
    if (!drawing) return;
    drawing = false;
    lastPt = null;
    stopSandScratch();
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerEnd);
  canvas.addEventListener('pointercancel', onPointerEnd);

  const retryBtn = document.getElementById('btn-sand-retry');
  const smoothBtn = document.getElementById('btn-sand-smooth');
  const checkBtn = document.getElementById('btn-sand-check');
  const replaySandBtn = document.getElementById('btn-sand-replay');
  const feedbackEl = document.getElementById('sand-feedback');

  function showFeedback(kind, html) {
    if (!feedbackEl) return;
    feedbackEl.className = `sand-feedback ${kind}`;
    feedbackEl.innerHTML = html;
  }

  const onRetryClick = () => {
    stopSandScratch();
    sweepProgress = -1;
    resetSurfaceImmediate();
    sandMode = 'trace';
    if (state.sandSoundOn) playSandSmoothSound();
    if (feedbackEl) feedbackEl.classList.add('hidden');
    ensureAnimLoop();
  };

  const onReplaySandClick = () => {
    if (!sandStrokesPx.length) return;
    stopSandScratch();
    resetSurfaceImmediate();
    sandMode = 'demo';
    sandDemoProgress = 0;
    sandDemoPauseFrames = 0;
    if (feedbackEl) feedbackEl.classList.add('hidden');
    ensureAnimLoop();
  };

  const onSmoothClick = () => {
    stopSandScratch();
    sweepProgress = 0;
    sandMode = 'trace';
    if (state.sandSoundOn) playSandSmoothSound();
    if (feedbackEl) feedbackEl.classList.add('hidden');
    ensureAnimLoop();
  };

  const onCheckClick = (fromGuidedComplete = false) => {
    if (!hasTraced && !fromGuidedComplete) {
      showFeedback('err', '<strong>Trace the letter first!</strong> Use your finger or mouse to draw in the sand.');
      return;
    }
    if (rewardedThisTrace) {
      showFeedback(
        'ok',
        `<strong>Already rewarded for this trace!</strong> Tap <em>Smooth Sand</em> to practice again or tap <em>Next Letter →</em>.`
      );
      return;
    }

    const gData = guideCtx.getImageData(0, 0, W, H).data;
    const cData = corridorCtx.getImageData(0, 0, W, H).data;
    const uData = strokeCtx.getImageData(0, 0, W, H).data;
    const pData = centerCtx.getImageData(0, 0, W, H).data;

    let targetPixels = 0;
    let coveredPixels = 0;
    let groovePixels = 0;
    let grooveOnTrack = 0;
    let centerPixels = 0;
    let centerOnTrack = 0;

    // 3x3 regional completeness buckets over the letter bounding box so no tail/hook can be skipped
    const { minX, maxX, minY, maxY } = glyphLayout.bounds;
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxY - minY);
    const regionTarget = new Array(9).fill(0);
    const regionCovered = new Array(9).fill(0);

    // 2px stride sampling for instant strict evaluation
    for (let y = 0; y < H; y += 2) {
      for (let x = 0; x < W; x += 2) {
        const aIdx = (y * W + x) * 4 + 3;
        const inGuide = gData[aIdx] > 80;
        const inCorridor = cData[aIdx] > 80;
        const inGroove = uData[aIdx] > 80;
        const inCenter = pData[aIdx] > 80;

        if (inGuide) {
          targetPixels++;
          const gx = Math.min(2, Math.max(0, Math.floor(((x - minX) / bw) * 3)));
          const gy = Math.min(2, Math.max(0, Math.floor(((y - minY) / bh) * 3)));
          const rIdx = gy * 3 + gx;
          regionTarget[rIdx]++;
          if (inGroove) {
            coveredPixels++;
            regionCovered[rIdx]++;
          }
        }
        if (inGroove) {
          groovePixels++;
          if (inCorridor) grooveOnTrack++;
        }
        if (inCenter) {
          centerPixels++;
          if (inCorridor) centerOnTrack++;
        }
      }
    }

    const coverage = targetPixels > 0 ? coveredPixels / targetPixels : 0;
    const groovePrecision = groovePixels > 0 ? grooveOnTrack / groovePixels : 0;
    const centerPrecision = centerPixels > 0 ? centerOnTrack / centerPixels : 0;

    // Verify every major part (region) of the letter trail has meaningful tracing
    let missedSection = false;
    for (let i = 0; i < 9; i++) {
      if (regionTarget[i] >= targetPixels * 0.08) {
        if (regionCovered[i] / regionTarget[i] < 0.35) {
          missedSection = true;
          break;
        }
      }
    }

    const covPct = Math.round(coverage * 100);
    const accPct = Math.round(centerPrecision * 100);

    // When guided stroke paths exist, require full sequential completion from ① to the end
    if (sandStrokesPx.length > 0 && !fromGuidedComplete && sandMode !== 'complete') {
      showFeedback(
        'err',
        `<strong>Keep going!</strong> Follow the glowing orange dot from <strong>①</strong> all the way to the end without skipping any checkpoints.`
      );
      return;
    }

    // Balanced kid-friendly trail rules (or instant pass when guided path completed)
    const passed =
      fromGuidedComplete === true ||
      sandMode === 'complete' ||
      (sandStrokesPx.length === 0 &&
        centerPixels >= 70 &&
        centerPrecision >= 0.68 &&
        groovePrecision >= 0.6 &&
        coverage >= 0.62 &&
        !missedSection);

    if (passed) {
      rewardedThisTrace = true;
      sandMode = 'complete';
      spawnVictoryCrabs();
      const isNewLetter = !state.sandTracedLetters.includes(item.letter);
      if (isNewLetter) {
        state.sandTracedLetters.push(item.letter);
      }
      awardXp(10, 10);
      if (state.sandSoundOn) {
        playSandSuccessChime();
        playBadgeUnlockCheer();
      }
      showToast(`🦀 Niyamai! +10 Gold Coins for tracing ${item.letter}!`);

      // Update live Gold Coins pill, header mastered count & letter checkmarks
      const shellPill = document.querySelector('.sand-shells-pill span:last-child');
      if (shellPill) shellPill.textContent = `${getSectionCoins()} Gold Coins`;
      const masteredEl = document.getElementById('sand-mastered-count');
      if (masteredEl) masteredEl.textContent = `${state.sandTracedLetters.length}/${SAND_TRAY_LETTERS.length}`;
      const activeBtn = document.querySelector(`.sand-letter-btn[data-sand-letter="${state.sandLetterIndex % SAND_TRAY_LETTERS.length}"]`);
      if (activeBtn && !activeBtn.classList.contains('done')) {
        activeBtn.classList.add('done');
        activeBtn.insertAdjacentHTML('beforeend', '<span class="sand-done-dot" aria-label="Mastered">✓</span>');
      }

      // Burst golden celebration sparkles in the tray!
      const sparkleColors = ['#fde047', '#f59e0b', '#ffffff', '#34d399', '#fb923c'];
      for (let i = 0; i < 36; i++) {
        const ang = (Math.PI * 2 * i) / 36 + Math.random() * 0.2;
        const spd = 2.5 + Math.random() * 5;
        particles.push({
          x: W / 2 + (Math.random() - 0.5) * 100,
          y: H / 2 + (Math.random() - 0.5) * 60,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.5,
          r: 2.5 + Math.random() * 3,
          life: 1,
          color: sparkleColors[i % sparkleColors.length],
          sparkle: true,
          settle: false
        });
      }
      ensureAnimLoop();

      const allCompleteNow = state.sandTracedLetters.length >= SAND_TRAY_LETTERS.length;
      if (allCompleteNow && isNewLetter) {
        showToast('🎉 All letters mastered! Advancing to Ruled Paper…');
        showFeedback(
          'ok',
          `<strong>🎉 All ${SAND_TRAY_LETTERS.length} letters mastered on වැලිපිල්ල! (+10 ${KAHAVANU_ICON_HTML})</strong> Advancing you to the Ruled Paper ink pen stage… <button class="btn btn-primary" style="margin-left:8px;padding:5px 12px;font-size:13px" data-open-ruled-paper="1" type="button">Go Now →</button>`
        );
        sandAdvanceTimer = setTimeout(() => {
          state.view = 'ruled-paper';
          render();
          window.scrollTo(0, 0);
        }, 2000);
      } else {
        showFeedback(
          'ok',
          `<strong>Niyamai! +10 ${KAHAVANU_ICON_HTML} Gold Coins!</strong> Wonderful beach-sand tracing of <span class="sinhala-text" style="font-size:20px;font-weight:700">${item.letter}</span> (${escapeHtml(item.sound)}) — Trail Accuracy: <strong>${accPct}%</strong> • Coverage: <strong>${covPct}%</strong>.`
        );
      }
    } else if (centerPrecision < 0.68 || groovePrecision < 0.6) {
      showFeedback(
        'err',
        `<strong>Stepped off the letter trail!</strong> Keep closer to the groove of <span class="sinhala-text" style="font-size:18px;font-weight:700">${item.letter}</span> (Trail Accuracy: <strong>${accPct}%</strong> — need 68%+). Tap <em>Smooth Sand</em> and try again!`
      );
    } else {
      showFeedback(
        'err',
        `<strong>Almost there!</strong> Trace a little more of <span class="sinhala-text" style="font-size:18px;font-weight:700">${item.letter}</span> so every curve shows in the sand (Covered: <strong>${covPct}%</strong> — need 62%+).`
      );
    }
  };

  const onCheckButtonClick = () => onCheckClick(false);
  if (retryBtn) retryBtn.addEventListener('click', onRetryClick);
  if (smoothBtn) smoothBtn.addEventListener('click', onSmoothClick);
  if (checkBtn) checkBtn.addEventListener('click', onCheckButtonClick);
  if (replaySandBtn) replaySandBtn.addEventListener('click', onReplaySandClick);

  // Re-build masks once webfont is guaranteed ready
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      buildLetterMasks();
      drawFrame();
    });
  }
  drawFrame();

  sandTrayCleanup = () => {
    if (rafId) cancelAnimationFrame(rafId);
    stopSandScratch();
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerEnd);
    canvas.removeEventListener('pointercancel', onPointerEnd);
    if (retryBtn) retryBtn.removeEventListener('click', onRetryClick);
    if (smoothBtn) smoothBtn.removeEventListener('click', onSmoothClick);
    if (checkBtn) checkBtn.removeEventListener('click', onCheckButtonClick);
    if (replaySandBtn) replaySandBtn.removeEventListener('click', onReplaySandClick);
  };
}

// ==================== ABROAD: රූල් කොළය (RULED PAPER INK PEN WORD TRACING) ====================

function getInkColor(colorId) {
  return INK_PEN_COLORS.find((c) => c.id === colorId) || INK_PEN_COLORS[0];
}

function renderColoredWordHtml(wordObj) {
  const blueCol = getInkColor('blue');
  return wordObj.letters
    .map((ltr) => {
      const col = state.paperColorMatch ? getInkColor(ltr.colorId) : blueCol;
      return `<span class="sinhala-text" style="color:${col.hex}">${escapeHtml(ltr.char)}</span>`;
    })
    .join('');
}

let paperReelSpinning = false;
let paperReelRaf = null;

function renderPaperWordPicker(activeIdx, wordObj, isMastered, colorMatchOn) {
  const n = RULED_PAPER_WORDS.length;
  const masteredCount = state.paperTracedWords.length;
  const pct = Math.round((masteredCount / n) * 100);

  return `
    <div class="paper-unified-top" aria-label="Word selector and writing controls">
      <div class="paper-wheel-kicker-row">
        <span class="paper-wheel-kicker">✨ Word Challenge</span>
        <span class="paper-wheel-progress-pill" id="paper-wheel-progress-pill">${masteredCount}/${n} Achievements</span>
      </div>

      <div class="paper-wheel-progress-bar" aria-label="Words mastered progress">
        <div id="paper-wheel-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="paper-reel-window" id="paper-reel-window" aria-live="polite">
        <div class="paper-reel-fade paper-reel-fade-l" aria-hidden="true"></div>
        <div class="paper-reel-fade paper-reel-fade-r" aria-hidden="true"></div>
        <div class="paper-reel-static" id="paper-reel-content">
          <div class="paper-reel-card is-settled">
            <span class="paper-wheel-sug-emoji">${wordObj.icon}</span>
            <div style="min-width:0;flex:1">
              <div class="paper-wheel-sug-word">
                <span class="sinhala-text">${renderColoredWordHtml(wordObj)}</span>
                <span class="paper-wheel-sug-meaning">${escapeHtml(wordObj.meaning)} (${escapeHtml(wordObj.phonetic)})</span>
              </div>
            </div>
            <button
              class="paper-hear-icon-btn"
              data-speak-glyph="${escapeHtml(wordObj.word)}"
              data-speak-phonetic="${escapeHtml(wordObj.phonetic)}"
              type="button"
              title="Hear ${escapeHtml(wordObj.word)}"
              aria-label="Hear ${escapeHtml(wordObj.word)}"
            >
              🔊
            </button>
            <span class="paper-wheel-sug-status ${isMastered ? 'done' : ''}" id="paper-wheel-sug-status">
              ${isMastered ? '✓ Earned' : `+15 ${KAHAVANU_ICON_HTML}`}
            </span>
          </div>
        </div>
      </div>

      <div class="paper-controls-row">
        <button class="btn btn-warm btn-compact" id="btn-paper-spin" data-paper-spin="1" type="button">
          🎲 Random Word
        </button>
        <button
          class="ghost-btn-sm ${colorMatchOn ? 'sand-toggle-on' : ''}"
          data-paper-toggle-color-match="1"
          type="button"
          aria-pressed="${colorMatchOn ? 'true' : 'false'}"
        >
          ${colorMatchOn ? '🎨 Color Match: On ✓' : '🎨 Level up by adding color matching'}
        </button>
        <button
          class="ghost-btn-sm ${state.paperShowGuide ? 'sand-toggle-on' : ''}"
          id="btn-paper-toggle-guide"
          type="button"
        >
          ${state.paperShowGuide ? '👁 Guide: On' : '👁 Guide: Off'}
        </button>
        <button
          class="ghost-btn-sm ${state.paperSoundOn ? 'sand-toggle-on' : ''}"
          id="btn-paper-toggle-sound"
          type="button"
        >
          ${state.paperSoundOn ? '🔊 Sound: On' : '🔇 Sound: Off'}
        </button>
      </div>

      ${
        colorMatchOn
          ? `
        <div class="paper-color-legend paper-color-legend-inline" aria-label="Required ink colors for each letter">
          <span class="legend-prefix">Match colors:</span>
          ${wordObj.letters
            .map((ltr) => {
              const col = getInkColor(ltr.colorId);
              return `
                <button
                  class="color-legend-chip"
                  style="--chip-col:${col.hex}"
                  data-pick-pen-color="${col.id}"
                  type="button"
                  title="Pick ${escapeHtml(col.name)} ink for ${escapeHtml(ltr.char)}"
                >
                  <span class="legend-dot" style="background:${col.hex}"></span>
                  <span class="sinhala-text" style="font-size:15px;font-weight:700">${escapeHtml(ltr.char)}</span>
                  <span>${escapeHtml(col.name)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : ''
      }
    </div>
  `;
}

function spinPaperWordReel() {
  if (paperReelSpinning) return;
  const winEl = document.getElementById('paper-reel-window');
  const contentEl = document.getElementById('paper-reel-content');
  if (!winEl || !contentEl) return;

  const n = RULED_PAPER_WORDS.length;
  const curIdx = state.paperWordIndex % n;

  // Prefer unmastered words different from current
  const unmasteredIndices = RULED_PAPER_WORDS
    .map((w, i) => (state.paperTracedWords.includes(w.id) ? -1 : i))
    .filter((i) => i >= 0);
  let pool = unmasteredIndices.filter((i) => i !== curIdx);
  if (!pool.length) {
    pool = unmasteredIndices.length ? unmasteredIndices : RULED_PAPER_WORDS.map((_, i) => i).filter((i) => i !== curIdx);
  }
  const targetIdx = pool[Math.floor(Math.random() * pool.length)];

  // Build horizontal track: index 0 is the winning word (leftmost), last index is the current word (rightmost).
  // Animating translateX from -startX -> 0 moves words smoothly from LEFT to RIGHT and settles on index 0!
  const steps = 14;
  const sequence = [targetIdx];
  for (let i = 1; i < steps; i++) {
    let pick = Math.floor(Math.random() * n);
    if (pick === sequence[i - 1]) pick = (pick + 1) % n;
    sequence.push(pick);
  }
  sequence.push(curIdx);

  const slotW = Math.max(260, winEl.clientWidth);
  const trackHtml = sequence
    .map((idx) => {
      const w = RULED_PAPER_WORDS[idx];
      const done = state.paperTracedWords.includes(w.id);
      return `
        <div class="paper-reel-item" style="width:${slotW}px">
          <div class="paper-reel-card">
            <span class="paper-wheel-sug-emoji">${w.icon}</span>
            <div style="min-width:0;flex:1">
              <div class="paper-wheel-sug-label">Choosing Your Word…</div>
              <div class="paper-wheel-sug-word">
                <span class="sinhala-text">${renderColoredWordHtml(w)}</span>
                <span class="paper-wheel-sug-meaning">${escapeHtml(w.meaning)} • ${escapeHtml(w.phonetic)}</span>
              </div>
            </div>
            <span class="paper-wheel-sug-status ${done ? 'done' : ''}">
              ${done ? '✓ Earned' : `+15 ${KAHAVANU_ICON_HTML}`}
            </span>
          </div>
        </div>
      `;
    })
    .join('');

  paperReelSpinning = true;
  winEl.classList.add('is-rolling');
  const spinBtn = document.getElementById('btn-paper-spin');
  if (spinBtn) {
    spinBtn.disabled = true;
    spinBtn.textContent = '🎲 Picking…';
  }

  const startOffset = -(sequence.length - 1) * slotW;
  contentEl.className = 'paper-reel-track';
  contentEl.style.width = `${sequence.length * slotW}px`;
  contentEl.style.transform = `translate3d(${startOffset}px, 0, 0)`;
  contentEl.innerHTML = trackHtml;

  const duration = 1450;
  const startTime = performance.now();
  let lastSlotPassed = sequence.length - 1;

  const step = (now) => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    // Smooth quartic ease-out moving LEFT -> RIGHT (from startOffset up to 0)
    const eased = 1 - Math.pow(1 - t, 4);
    const curX = startOffset * (1 - eased);

    const liveTrack = document.getElementById('paper-reel-content');
    if (!liveTrack) {
      paperReelSpinning = false;
      paperReelRaf = null;
      return;
    }
    liveTrack.style.transform = `translate3d(${curX.toFixed(1)}px, 0, 0)`;

    const slotPassed = Math.round(Math.abs(curX) / slotW);
    if (slotPassed !== lastSlotPassed) {
      lastSlotPassed = slotPassed;
      if (state.paperSoundOn) playWheelTick();
    }

    if (t < 1) {
      paperReelRaf = requestAnimationFrame(step);
    } else {
      paperReelRaf = null;
      paperReelSpinning = false;
      state.paperWordIndex = targetIdx;
      if (state.paperSoundOn) playWheelLandChime();
      const chosen = RULED_PAPER_WORDS[targetIdx];
      render();
      const freshWin = document.getElementById('paper-reel-window');
      if (freshWin) {
        freshWin.classList.add('just-settled');
        setTimeout(() => freshWin.classList.remove('just-settled'), 650);
      }
      showToast(`🎲 Your pick: ${chosen.icon} ${chosen.word} (${chosen.meaning})!`);
    }
  };

  paperReelRaf = requestAnimationFrame(step);
}

function renderRuledPaperView() {
  const activeIdx = state.paperWordIndex % RULED_PAPER_WORDS.length;
  const wordObj = RULED_PAPER_WORDS[activeIdx];
  const isMastered = state.paperTracedWords.includes(wordObj.id);
  const colorMatchOn = Boolean(state.paperColorMatch);
  if (!colorMatchOn) state.paperPenColorId = 'blue';
  const activePen = getInkColor(colorMatchOn ? state.paperPenColorId : 'blue');

  return `
    <div class="lesson-header">
      <div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
          <button class="back-btn" data-nav="learn" type="button">← Back to Learn Sinhala</button>
          <button class="back-btn" data-open-sand-tray="1" type="button">← Back to the sand tray</button>
        </div>
        <h2 style="font-family:var(--font-serif);margin:10px 0 2px;font-size:28px">
          <span class="sinhala-text" style="color:var(--emerald)">රූල් කොළය</span> • Ruled Paper Word Writing
        </h2>
        <div style="color:var(--ink-muted);font-size:14px">
          ${
            colorMatchOn
              ? `Trace 2–3 letter Sinhala words with a fountain ink pen and <strong>match each letter's color</strong> — earn <strong>+15 ${KAHAVANU_ICON_HTML} Gold Coins</strong> per word!`
              : `Trace 2–3 letter Sinhala words neatly using <strong>Royal Blue ink</strong> — earn <strong>+15 ${KAHAVANU_ICON_HTML} Gold Coins</strong> per word!`
          }
          • <span id="paper-mastered-count">${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length}</span> mastered
        </div>
      </div>
      <div class="sand-shells-pill">
        <span class="shell-inline-icon">${KAHAVANU_ICON_HTML}</span>
        <span>${getSectionCoins()} Gold Coins</span>
      </div>
    </div>

    <div class="sand-stage-card paper-unified-stage">
      ${renderPaperWordPicker(activeIdx, wordObj, isMastered, colorMatchOn)}

      ${
        colorMatchOn
          ? `
        <div class="pen-palette-bar" role="group" aria-label="Select ink pen color">
          <div class="pen-palette-label">
            ✒️ Ink Pen: <strong id="active-pen-name" style="color:${activePen.hex}">${escapeHtml(activePen.name)}</strong>
          </div>
          <div class="pen-swatches">
            ${INK_PEN_COLORS.map(
              (col) => `
              <button
                class="pen-color-btn ${activePen.id === col.id ? 'active' : ''}"
                data-pick-pen-color="${col.id}"
                style="--pen-hex:${col.hex}"
                type="button"
                title="${escapeHtml(col.name)} Ink Pen"
              >
                <span class="pen-nib-dot" style="background:${col.hex}"></span>
                <span class="pen-color-name">${escapeHtml(col.name.split(' ')[1] || col.name)}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>
      `
          : ''
      }

      <div class="ruled-notebook-wrap">
        <div class="ruled-notebook-shell">
          <div class="ruled-notebook-header">
            <span class="sinhala-text">රූල් කොළය • Exercise Book</span>
            <span>${colorMatchOn ? 'Match each letter’s ink color along the ruled lines' : 'Trace neatly in Royal Blue ink along the ruled lines'}</span>
          </div>
          <div class="ruled-paper-bed">
            <canvas id="ruled-paper-canvas" width="720" height="360" aria-label="Ruled paper ink canvas for tracing ${escapeHtml(wordObj.word)}"></canvas>
          </div>
        </div>
      </div>

      <div class="sand-actions-row">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-outline" id="btn-paper-undo" type="button">
            ↩️ Undo
          </button>
          <button class="btn btn-outline" id="btn-paper-clear" type="button">
            🧻 Clear Page
          </button>
        </div>
        <div class="sand-actions-right">
          <button class="btn btn-warm" id="btn-paper-check" type="button">
            ✨ Check My Word (+15 ${KAHAVANU_ICON_HTML})
          </button>
          <button class="btn btn-primary" data-paper-next="1" type="button">
            Next Word →
          </button>
        </div>
      </div>

      <div id="paper-feedback" class="sand-feedback hidden" role="status" aria-live="polite"></div>
    </div>
  `;
}

function initRuledPaperCanvas() {
  stopSandTrayEngine();

  const canvas = document.getElementById('ruled-paper-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const wordObj = RULED_PAPER_WORDS[state.paperWordIndex % RULED_PAPER_WORDS.length];

  // Offscreen buffers
  const paperBg = document.createElement('canvas');
  paperBg.width = W;
  paperBg.height = H;
  const bgCtx = paperBg.getContext('2d');

  const inkLayer = document.createElement('canvas');
  inkLayer.width = W;
  inkLayer.height = H;
  const inkCtx = inkLayer.getContext('2d');

  // Per-color stroke & centerline masks for strict color-matching verification
  const colorMasks = {};
  for (const col of INK_PEN_COLORS) {
    const sC = document.createElement('canvas');
    sC.width = W;
    sC.height = H;
    colorMasks[col.id] = {
      canvas: sC,
      ctx: sC.getContext('2d', { willReadFrequently: true })
    };
  }

  const allCenter = document.createElement('canvas');
  allCenter.width = W;
  allCenter.height = H;
  const allCenterCtx = allCenter.getContext('2d', { willReadFrequently: true });

  const unionCorridor = document.createElement('canvas');
  unionCorridor.width = W;
  unionCorridor.height = H;
  const unionCorridorCtx = unionCorridor.getContext('2d', { willReadFrequently: true });

  const wordGuideLayer = document.createElement('canvas');
  wordGuideLayer.width = W;
  wordGuideLayer.height = H;
  const wordGuideCtx = wordGuideLayer.getContext('2d');

  let letterLayouts = [];
  let strokeHistory = [];
  let currentStroke = null;
  let drawing = false;
  let rewardedThisWord = false;
  let confetti = [];
  let rafId = null;

  // 1. Draw realistic Sri Lankan ruled exercise-book paper
  function buildPaperBackground() {
    const grad = bgCtx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#fffefb');
    grad.addColorStop(0.6, '#fdfaf1');
    grad.addColorStop(1, '#f8f2e4');
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, W, H);

    // Subtle paper fiber grain
    for (let i = 0; i < 4500; i++) {
      bgCtx.fillStyle = i % 2 === 0 ? 'rgba(180, 162, 130, 0.06)' : 'rgba(255, 255, 255, 0.4)';
      bgCtx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
    }

    // Horizontal school notebook blue ruled lines
    const topHeaderY = 48;
    const ascenderY = 104;
    const midlineY = 184;
    const baselineY = 264;
    const descenderY = 316;

    // Soft sky-blue tint inside the main writing band
    bgCtx.fillStyle = 'rgba(219, 234, 254, 0.16)';
    bgCtx.fillRect(0, ascenderY, W, baselineY - ascenderY);

    bgCtx.strokeStyle = 'rgba(96, 165, 250, 0.34)';
    bgCtx.lineWidth = 1.2;
    for (const y of [topHeaderY, ascenderY, descenderY]) {
      bgCtx.beginPath();
      bgCtx.moveTo(0, y);
      bgCtx.lineTo(W, y);
      bgCtx.stroke();
    }

    // Dashed midline guide
    bgCtx.save();
    bgCtx.setLineDash([7, 7]);
    bgCtx.strokeStyle = 'rgba(59, 130, 246, 0.34)';
    bgCtx.lineWidth = 1.2;
    bgCtx.beginPath();
    bgCtx.moveTo(0, midlineY);
    bgCtx.lineTo(W, midlineY);
    bgCtx.stroke();
    bgCtx.restore();

    // Primary writing baseline (stronger blue line)
    bgCtx.strokeStyle = 'rgba(37, 99, 235, 0.5)';
    bgCtx.lineWidth = 1.8;
    bgCtx.beginPath();
    bgCtx.moveTo(0, baselineY);
    bgCtx.lineTo(W, baselineY);
    bgCtx.stroke();

    // Classic red double margin line on the left
    bgCtx.strokeStyle = 'rgba(239, 68, 68, 0.42)';
    bgCtx.lineWidth = 1.4;
    bgCtx.beginPath();
    bgCtx.moveTo(58, 0);
    bgCtx.lineTo(58, H);
    bgCtx.moveTo(62, 0);
    bgCtx.lineTo(62, H);
    bgCtx.stroke();

    // Notebook punch holes along far left
    for (const hy of [72, 180, 288]) {
      bgCtx.save();
      bgCtx.fillStyle = '#e7dfd0';
      bgCtx.beginPath();
      bgCtx.arc(26, hy, 9, 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.strokeStyle = 'rgba(120, 106, 84, 0.35)';
      bgCtx.lineWidth = 1.2;
      bgCtx.stroke();
      bgCtx.restore();
    }
  }

  // 2. Measure and position the 2-3 letters neatly across the ruled lines
  function buildWordMasks() {
    const fontFamily = '"Noto Sans Sinhala", "Sinhala Sangam MN", sans-serif';
    const probeSize = 200;
    const gap = wordObj.letters.length === 3 ? 28 : 42;
    const usableLeft = 86;
    const usableRight = W - 34;
    const usableW = usableRight - usableLeft;
    const maxInkH = 192;

    const tmpCtx = unionCorridorCtx;
    tmpCtx.save();
    tmpCtx.font = `700 ${probeSize}px ${fontFamily}`;
    const probes = wordObj.letters.map((ltr) => {
      const m = tmpCtx.measureText(ltr.char);
      const asc = m.actualBoundingBoxAscent || probeSize * 0.62;
      const desc = m.actualBoundingBoxDescent || probeSize * 0.14;
      const left = m.actualBoundingBoxLeft ?? 0;
      const right = m.actualBoundingBoxRight ?? m.width;
      return {
        ltr,
        asc,
        desc,
        left,
        right,
        inkW: Math.max(20, left + right),
        inkH: Math.max(20, asc + desc)
      };
    });
    tmpCtx.restore();

    const totalProbeW = probes.reduce((s, p) => s + p.inkW, 0) + gap * (probes.length - 1);
    const maxProbeH = Math.max(...probes.map((p) => p.inkH));
    const scale = Math.min(usableW / totalProbeW, maxInkH / maxProbeH);
    const finalSize = Math.round(Math.max(130, Math.min(235, probeSize * scale)));
    const fontSpec = `700 ${finalSize}px ${fontFamily}`;

    tmpCtx.save();
    tmpCtx.font = fontSpec;
    const measured = wordObj.letters.map((ltr) => {
      const m = tmpCtx.measureText(ltr.char);
      const asc = m.actualBoundingBoxAscent || finalSize * 0.62;
      const desc = m.actualBoundingBoxDescent || finalSize * 0.14;
      const left = m.actualBoundingBoxLeft ?? 0;
      const right = m.actualBoundingBoxRight ?? m.width;
      return {
        ltr,
        asc,
        desc,
        left,
        right,
        inkW: Math.max(20, left + right),
        inkH: Math.max(20, asc + desc)
      };
    });
    tmpCtx.restore();

    const totalW = measured.reduce((s, m) => s + m.inkW, 0) + gap * (measured.length - 1);
    let cursorX = usableLeft + (usableW - totalW) / 2;
    // Place letter baseline cleanly along the ruled blue baseline (y = 258)
    const baselineY = 258;

    unionCorridorCtx.clearRect(0, 0, W, H);

    letterLayouts = measured.map((m) => {
      const drawX = cursorX + m.left;
      const drawY = baselineY;
      cursorX += m.inkW + gap;

      const gCan = document.createElement('canvas');
      gCan.width = W;
      gCan.height = H;
      const gCtx = gCan.getContext('2d', { willReadFrequently: true });
      gCtx.font = fontSpec;
      gCtx.textAlign = 'left';
      gCtx.textBaseline = 'alphabetic';
      gCtx.fillStyle = '#000';
      gCtx.fillText(m.ltr.char, drawX, drawY);

      // Add into combined forgiving trail corridor (~13px margin)
      unionCorridorCtx.font = fontSpec;
      unionCorridorCtx.textAlign = 'left';
      unionCorridorCtx.textBaseline = 'alphabetic';
      unionCorridorCtx.lineJoin = 'round';
      unionCorridorCtx.lineWidth = 26;
      unionCorridorCtx.strokeStyle = '#000';
      unionCorridorCtx.fillStyle = '#000';
      unionCorridorCtx.strokeText(m.ltr.char, drawX, drawY);
      unionCorridorCtx.fillText(m.ltr.char, drawX, drawY);

      const targetColorId = state.paperColorMatch ? m.ltr.colorId : 'blue';
      return {
        char: m.ltr.char,
        colorId: targetColorId,
        colorObj: getInkColor(targetColorId),
        fontSpec,
        drawX,
        drawY,
        guideCanvas: gCan,
        guideCtx: gCtx
      };
    });

    // Pre-render merged, more transparent letter guides with outer-margin-only dotted outlines
    // (zero internal overlapping dotted seams inside Sinhala glyph loops)
    wordGuideCtx.clearRect(0, 0, W, H);
    const mergedSil = document.createElement('canvas');
    mergedSil.width = W;
    mergedSil.height = H;
    const msCtx = mergedSil.getContext('2d');
    for (const l of letterLayouts) {
      msCtx.drawImage(l.guideCanvas, 0, 0);
    }

    const tmpLayer = document.createElement('canvas');
    tmpLayer.width = W;
    tmpLayer.height = H;
    const tCtx = tmpLayer.getContext('2d');

    for (const l of letterLayouts) {
      // 1. Soft, translucent merged fill (no double-darkening at internal glyph overlaps)
      tCtx.globalCompositeOperation = 'source-over';
      tCtx.clearRect(0, 0, W, H);
      tCtx.drawImage(l.guideCanvas, 0, 0);
      tCtx.globalCompositeOperation = 'source-in';
      tCtx.fillStyle = l.colorObj.hex;
      tCtx.fillRect(0, 0, W, H);
      wordGuideCtx.save();
      wordGuideCtx.globalAlpha = 0.13;
      wordGuideCtx.drawImage(tmpLayer, 0, 0);
      wordGuideCtx.restore();

      // 2. Dotted outline strictly along the outer margin meeting the paper
      //    (punching out mergedSil erases 100% of overlapping interior dotted seams)
      tCtx.globalCompositeOperation = 'source-over';
      tCtx.clearRect(0, 0, W, H);
      tCtx.save();
      tCtx.font = l.fontSpec;
      tCtx.textAlign = 'left';
      tCtx.textBaseline = 'alphabetic';
      tCtx.lineJoin = 'round';
      tCtx.setLineDash([4.5, 4.5]);
      tCtx.lineWidth = 3.2;
      tCtx.strokeStyle = l.colorObj.hex;
      tCtx.strokeText(l.char, l.drawX, l.drawY);
      tCtx.restore();
      tCtx.globalCompositeOperation = 'destination-out';
      tCtx.drawImage(mergedSil, 0, 0);

      wordGuideCtx.save();
      wordGuideCtx.globalAlpha = 0.34;
      wordGuideCtx.drawImage(tmpLayer, 0, 0);
      wordGuideCtx.restore();
    }
  }

  function clearInkBuffers() {
    inkCtx.clearRect(0, 0, W, H);
    allCenterCtx.clearRect(0, 0, W, H);
    for (const col of INK_PEN_COLORS) {
      colorMasks[col.id].ctx.clearRect(0, 0, W, H);
    }
  }

  function renderInkSegment(colorObj, p0, p1, p2, width) {
    // 1. Subtle wet-ink edge halo on visible ink layer
    inkCtx.save();
    inkCtx.lineCap = 'round';
    inkCtx.lineJoin = 'round';
    inkCtx.strokeStyle = colorObj.glow;
    inkCtx.lineWidth = width + 4.5;
    inkCtx.beginPath();
    inkCtx.moveTo(p0.x, p0.y);
    inkCtx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
    inkCtx.stroke();

    // 2. Rich saturated fountain-pen ink core
    inkCtx.strokeStyle = colorObj.hex;
    inkCtx.lineWidth = width;
    inkCtx.beginPath();
    inkCtx.moveTo(p0.x, p0.y);
    inkCtx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
    inkCtx.stroke();
    inkCtx.restore();

    // 3. Record into that specific color's stroke mask (for color-match accuracy)
    const cCtx = colorMasks[colorObj.id].ctx;
    cCtx.save();
    cCtx.lineCap = 'round';
    cCtx.lineJoin = 'round';
    cCtx.strokeStyle = '#000';
    cCtx.lineWidth = 24;
    cCtx.beginPath();
    cCtx.moveTo(p0.x, p0.y);
    cCtx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
    cCtx.stroke();
    cCtx.restore();

    // 4. Record into combined centerline mask (for trail precision)
    allCenterCtx.save();
    allCenterCtx.lineCap = 'round';
    allCenterCtx.lineJoin = 'round';
    allCenterCtx.strokeStyle = '#000';
    allCenterCtx.lineWidth = 10;
    allCenterCtx.beginPath();
    allCenterCtx.moveTo(p0.x, p0.y);
    allCenterCtx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
    allCenterCtx.stroke();
    allCenterCtx.restore();
  }

  function drawInkDot(colorObj, pt, width) {
    inkCtx.save();
    inkCtx.fillStyle = colorObj.glow;
    inkCtx.beginPath();
    inkCtx.arc(pt.x, pt.y, (width + 4) / 2, 0, Math.PI * 2);
    inkCtx.fill();
    inkCtx.fillStyle = colorObj.hex;
    inkCtx.beginPath();
    inkCtx.arc(pt.x, pt.y, width / 2, 0, Math.PI * 2);
    inkCtx.fill();
    inkCtx.restore();

    const cCtx = colorMasks[colorObj.id].ctx;
    cCtx.fillStyle = '#000';
    cCtx.beginPath();
    cCtx.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
    cCtx.fill();

    allCenterCtx.fillStyle = '#000';
    allCenterCtx.beginPath();
    allCenterCtx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
    allCenterCtx.fill();
  }

  function replayAllStrokes() {
    clearInkBuffers();
    for (const s of strokeHistory) {
      const col = getInkColor(s.colorId);
      if (s.points.length === 1) {
        drawInkDot(col, s.points[0], s.points[0].w);
      } else if (s.points.length > 1) {
        drawInkDot(col, s.points[0], s.points[0].w);
        for (let i = 1; i < s.points.length; i++) {
          const prev = s.points[i - 1];
          const curr = s.points[i];
          const prevPrev = i >= 2 ? s.points[i - 2] : prev;
          const mid1 = { x: (prevPrev.x + prev.x) / 2, y: (prevPrev.y + prev.y) / 2 };
          const mid2 = { x: (prev.x + curr.x) / 2, y: (prev.y + curr.y) / 2 };
          renderInkSegment(col, mid1, prev, mid2, curr.w);
        }
      }
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(paperBg, 0, 0);

    // Draw pre-merged translucent letter guides with outer-margin-only dotted outline
    if (state.paperShowGuide) {
      ctx.drawImage(wordGuideLayer, 0, 0);
    }

    // Composite user's fountain ink strokes on top
    ctx.drawImage(inkLayer, 0, 0);

    // Celebration ink confetti
    if (confetti.length > 0) {
      const nextConf = [];
      for (const p of confetti) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.92;
        p.vy = p.vy * 0.92 + 0.16;
        p.life -= 0.022;
        if (p.life > 0) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          nextConf.push(p);
        }
      }
      confetti = nextConf;
    }

    if (drawing || confetti.length > 0) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = null;
    }
  }

  function ensureAnimLoop() {
    if (!rafId) rafId = requestAnimationFrame(drawFrame);
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * W) / rect.width,
      y: ((e.clientY - rect.top) * H) / rect.height
    };
  }

  function onPointerDown(e) {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const pt = getPos(e);
    const col = getInkColor(state.paperColorMatch ? state.paperPenColorId : 'blue');
    const w = 11.5;
    currentStroke = { colorId: col.id, points: [{ x: pt.x, y: pt.y, w }] };
    strokeHistory.push(currentStroke);
    drawInkDot(col, pt, w);
    if (state.paperSoundOn) {
      startPenScratch();
      updatePenScratch(4);
    }
    ensureAnimLoop();
  }

  function onPointerMove(e) {
    if (!drawing || !currentStroke) return;
    const pt = getPos(e);
    const pts = currentStroke.points;
    const prev = pts[pts.length - 1];
    const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
    if (dist < 1.5) return;

    // Velocity-sensitive fountain nib thickness (slower = fuller ink, faster = slightly finer)
    const targetW = Math.max(8, Math.min(13.5, 13.5 - dist * 0.22));
    const smoothW = prev.w * 0.65 + targetW * 0.35;
    const curr = { x: pt.x, y: pt.y, w: smoothW };
    pts.push(curr);

    const prevPrev = pts.length >= 3 ? pts[pts.length - 3] : prev;
    const mid1 = { x: (prevPrev.x + prev.x) / 2, y: (prevPrev.y + prev.y) / 2 };
    const mid2 = { x: (prev.x + curr.x) / 2, y: (prev.y + curr.y) / 2 };
    renderInkSegment(getInkColor(currentStroke.colorId), mid1, prev, mid2, smoothW);

    if (state.paperSoundOn) {
      updatePenScratch(dist);
    }
    ensureAnimLoop();
  }

  function onPointerEnd() {
    if (!drawing) return;
    drawing = false;
    currentStroke = null;
    stopPenScratch();
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerEnd);
  canvas.addEventListener('pointercancel', onPointerEnd);

  const undoBtn = document.getElementById('btn-paper-undo');
  const clearBtn = document.getElementById('btn-paper-clear');
  const checkBtn = document.getElementById('btn-paper-check');
  const guideToggleBtn = document.getElementById('btn-paper-toggle-guide');
  const soundToggleBtn = document.getElementById('btn-paper-toggle-sound');
  const feedbackEl = document.getElementById('paper-feedback');

  function showFeedback(kind, html) {
    if (!feedbackEl) return;
    feedbackEl.className = `sand-feedback ${kind}`;
    feedbackEl.innerHTML = html;
  }

  const onUndoClick = () => {
    if (!strokeHistory.length) return;
    strokeHistory.pop();
    rewardedThisWord = false;
    replayAllStrokes();
    if (feedbackEl) feedbackEl.classList.add('hidden');
    drawFrame();
  };

  const onClearClick = () => {
    strokeHistory = [];
    rewardedThisWord = false;
    clearInkBuffers();
    if (state.paperSoundOn) playPaperClearSound();
    if (feedbackEl) feedbackEl.classList.add('hidden');
    drawFrame();
  };

  const onGuideToggle = () => {
    state.paperShowGuide = !state.paperShowGuide;
    if (guideToggleBtn) {
      guideToggleBtn.textContent = state.paperShowGuide ? '👁 Guide: On' : '👁 Guide: Off';
      guideToggleBtn.classList.toggle('sand-toggle-on', state.paperShowGuide);
    }
    drawFrame();
  };

  const onSoundToggle = () => {
    state.paperSoundOn = !state.paperSoundOn;
    if (!state.paperSoundOn) stopPenScratch();
    if (soundToggleBtn) {
      soundToggleBtn.textContent = state.paperSoundOn ? '🔊 Sound: On' : '🔇 Sound: Off';
      soundToggleBtn.classList.toggle('sand-toggle-on', state.paperSoundOn);
    }
  };

  const onCheckClick = () => {
    if (strokeHistory.length === 0) {
      showFeedback('err', '<strong>Pick an ink pen color and trace the word first!</strong> Match each letter’s color on the ruled lines.');
      return;
    }
    if (rewardedThisWord) {
      showFeedback(
        'ok',
        `<strong>Already rewarded for this word!</strong> Tap <em>Clear Page</em> to practice again or tap <em>Next Word →</em>.`
      );
      return;
    }

    // Read masks once
    const colorImageData = {};
    for (const col of INK_PEN_COLORS) {
      colorImageData[col.id] = colorMasks[col.id].ctx.getImageData(0, 0, W, H).data;
    }
    const corrData = unionCorridorCtx.getImageData(0, 0, W, H).data;
    const centerData = allCenterCtx.getImageData(0, 0, W, H).data;

    // 1. Check overall trail precision against combined word corridor
    let totalCenter = 0;
    let onTrackCenter = 0;
    for (let y = 0; y < H; y += 2) {
      for (let x = 0; x < W; x += 2) {
        const aIdx = (y * W + x) * 4 + 3;
        if (centerData[aIdx] > 80) {
          totalCenter++;
          if (corrData[aIdx] > 80) onTrackCenter++;
        }
      }
    }
    const trailAcc = totalCenter > 0 ? onTrackCenter / totalCenter : 0;

    // 2. Check each letter's coverage AND ink color match
    let wrongColorIssue = null;
    let incompleteIssue = null;
    let sumCoverage = 0;

    for (const l of letterLayouts) {
      const gData = l.guideCtx.getImageData(0, 0, W, H).data;
      const targetColorData = colorImageData[l.colorId];

      let targetPx = 0;
      let rightColorPx = 0;
      let wrongColorPx = 0;

      for (let y = 0; y < H; y += 2) {
        for (let x = 0; x < W; x += 2) {
          const aIdx = (y * W + x) * 4 + 3;
          if (gData[aIdx] > 80) {
            targetPx++;
            const hasRight = targetColorData[aIdx] > 80;
            let hasWrong = false;
            for (const col of INK_PEN_COLORS) {
              if (col.id !== l.colorId && colorImageData[col.id][aIdx] > 80) {
                hasWrong = true;
                break;
              }
            }
            if (hasRight) rightColorPx++;
            if (hasWrong) wrongColorPx++;
          }
        }
      }

      const rightCov = targetPx > 0 ? rightColorPx / targetPx : 0;
      const wrongCov = targetPx > 0 ? wrongColorPx / targetPx : 0;
      sumCoverage += rightCov;

      if (state.paperColorMatch && wrongCov >= 0.22 && wrongCov > rightCov * 0.55) {
        if (!wrongColorIssue) {
          wrongColorIssue = { char: l.char, colorObj: l.colorObj };
        }
      } else if (rightCov < 0.56) {
        if (!incompleteIssue) {
          incompleteIssue = { char: l.char, colorObj: l.colorObj, pct: Math.round(rightCov * 100) };
        }
      }
    }

    const avgCovPct = Math.round((sumCoverage / Math.max(1, letterLayouts.length)) * 100);
    const accPct = Math.round(trailAcc * 100);

    if (state.paperColorMatch && wrongColorIssue) {
      showFeedback(
        'err',
        `<strong>Color mismatch!</strong> Letter <span class="sinhala-text" style="font-size:20px;font-weight:700;color:${wrongColorIssue.colorObj.hex}">${escapeHtml(wrongColorIssue.char)}</span> needs <strong style="color:${wrongColorIssue.colorObj.hex}">${escapeHtml(wrongColorIssue.colorObj.name)}</strong> ink! Tap <em>Undo</em> or <em>Clear Page</em> and trace it in the matching pen color.`
      );
      return;
    }

    if (incompleteIssue) {
      showFeedback(
        'err',
        `<strong>Finish tracing every letter!</strong> Trace a bit more of <span class="sinhala-text" style="font-size:20px;font-weight:700;color:${incompleteIssue.colorObj.hex}">${escapeHtml(incompleteIssue.char)}</span> using <strong style="color:${incompleteIssue.colorObj.hex}">${escapeHtml(incompleteIssue.colorObj.name)}</strong> ink (${incompleteIssue.pct}% traced — need 56%+).`
      );
      return;
    }

    if (totalCenter < 80 || trailAcc < 0.65) {
      showFeedback(
        'err',
        `<strong>Keep your pen on the letter lines!</strong> Trail accuracy is <strong>${accPct}%</strong> (need 65%+). Tap <em>Undo</em> or <em>Clear Page</em> and trace neatly along the ruled guides.`
      );
      return;
    }

    // Passed BOTH trail accuracy AND per-letter color matching!
    rewardedThisWord = true;
    if (!state.paperTracedWords.includes(wordObj.id)) {
      state.paperTracedWords.push(wordObj.id);
    }
    awardXp(15, 15);
    if (state.paperSoundOn) playSandSuccessChime();
    showToast(`🪙 Niyamai! +15 Gold Coins for writing ${wordObj.word}!`);

    const shellPill = document.querySelector('.sand-shells-pill span:last-child');
    if (shellPill) shellPill.textContent = `${getSectionCoins()} Gold Coins`;
    const masteredEl = document.getElementById('paper-mastered-count');
    if (masteredEl) masteredEl.textContent = `${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length}`;
    const wheelPill = document.getElementById('paper-wheel-progress-pill');
    if (wheelPill) wheelPill.textContent = `${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length} Achievements`;
    const wheelFill = document.getElementById('paper-wheel-progress-fill');
    if (wheelFill) wheelFill.style.width = `${Math.round((state.paperTracedWords.length / RULED_PAPER_WORDS.length) * 100)}%`;
    const sugStatus = document.getElementById('paper-wheel-sug-status');
    if (sugStatus) {
      sugStatus.classList.add('done');
      sugStatus.textContent = '✓ Earned';
    }

    // Confetti in the 5 fountain-pen ink colors!
    for (let i = 0; i < 40; i++) {
      const ang = (Math.PI * 2 * i) / 40 + Math.random() * 0.25;
      const spd = 2.6 + Math.random() * 5.2;
      confetti.push({
        x: W / 2 + (Math.random() - 0.5) * 180,
        y: H / 2 + (Math.random() - 0.5) * 60,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.8,
        r: 2.5 + Math.random() * 3.2,
        life: 1,
        color: INK_PEN_COLORS[i % INK_PEN_COLORS.length].hex
      });
    }
    ensureAnimLoop();

    showFeedback(
      'ok',
      `<strong>Niyamai! +15 ${KAHAVANU_ICON_HTML} Gold Coins!</strong> Beautiful ${state.paperColorMatch ? 'ink writing &amp; color match' : 'Royal Blue ink writing'} for ${renderColoredWordHtml(wordObj)} (${escapeHtml(wordObj.meaning)}) — Trail Accuracy: <strong>${accPct}%</strong> • Coverage: <strong>${avgCovPct}%</strong>.`
    );
  };

  if (undoBtn) undoBtn.addEventListener('click', onUndoClick);
  if (clearBtn) clearBtn.addEventListener('click', onClearClick);
  if (checkBtn) checkBtn.addEventListener('click', onCheckClick);
  if (guideToggleBtn) guideToggleBtn.addEventListener('click', onGuideToggle);
  if (soundToggleBtn) soundToggleBtn.addEventListener('click', onSoundToggle);

  buildPaperBackground();
  buildWordMasks();
  drawFrame();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      buildWordMasks();
      drawFrame();
    });
  }

  sandTrayCleanup = () => {
    if (rafId) cancelAnimationFrame(rafId);
    stopPenScratch();
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerEnd);
    canvas.removeEventListener('pointercancel', onPointerEnd);
    if (undoBtn) undoBtn.removeEventListener('click', onUndoClick);
    if (clearBtn) clearBtn.removeEventListener('click', onClearClick);
    if (checkBtn) checkBtn.removeEventListener('click', onCheckClick);
    if (guideToggleBtn) guideToggleBtn.removeEventListener('click', onGuideToggle);
    if (soundToggleBtn) soundToggleBtn.removeEventListener('click', onSoundToggle);
  };
}

// ==================== ABROAD: AGES 5-10 GAMES ====================

function prepareKidMatchQuestion() {
  const all = getAllKidsCards();
  const target = all[session.kidMatchIndex % all.length];
  const distractors = all
    .filter((c) => c.id !== target.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  session.kidMatchOptions = [target, ...distractors].sort(() => Math.random() - 0.5);
  session.kidMatchPicked = null;
}

function prepareKidSpellPuzzle() {
  const p = KIDS_WORD_PUZZLES[session.kidSpellIndex % KIDS_WORD_PUZZLES.length];
  session.kidSpellTiles = [...p.letters, ...p.extraDistractors].sort(() => Math.random() - 0.5);
  session.kidSpellChosen = [];
  session.kidSpellChecked = null;
}

function renderGamesAgeBanner(activeTier) {
  const heading =
    activeTier === '5-10'
      ? 'Little Cubs Word Arcade (Ages 5–10)'
      : activeTier === '17+'
      ? 'Sinhala Academy Interactive Games (Ages 17+)'
      : 'Expedition Sri Lanka Games (Ages 11–16)';
  const desc =
    activeTier === '5-10'
      ? 'Steer your river canoe, match Sri Lankan pictures, spell words, build SOV sentences &amp; trace colorful letters!'
      : activeTier === '17+'
      ? 'Assemble all 25 districts of Sri Lanka, build fluent Sinhala SOV sentences, or explore island vocabulary quests!'
      : 'Explore iconic Sri Lankan regions, build Sinhala SOV sentences, assemble all 25 districts &amp; ride the hill-country train!';

  return `
    <div class="games-tier-bar">
      <div>
        <h2>${heading}</h2>
        <p>${desc}</p>
      </div>
      <div class="games-tier-switch" role="group" aria-label="Switch games age group">
        <button class="games-tier-btn ${activeTier === '5-10' ? 'active' : ''}" data-games-age="5-10" type="button">
          🦎 Ages 5–10
        </button>
        <button class="games-tier-btn ${activeTier === '11-16' ? 'active' : ''}" data-games-age="11-16" type="button">
          🧭 Ages 11–16
        </button>
        <button class="games-tier-btn ${activeTier === '17+' ? 'active' : ''}" data-games-age="17+" type="button">
          🎓 Ages 17+
        </button>
      </div>
    </div>
  `;
}

function renderWordExpressView() {
  return `
    <div class="district-puzzle-shell">
      <div class="district-puzzle-topbar">
        <div class="district-puzzle-meta">
          <span class="district-puzzle-badge">🚂 <span class="sinhala-text">අකුරු කෝච්චිය</span> • Word Express Train</span>
          <span class="district-puzzle-reward">
            +10 ${KAHAVANU_ICON_HTML} Gold Coins per delivery • +25 ${KAHAVANU_ICON_HTML} station bonus (Ages 5–10 • Little Cubs)
          </span>
        </div>
        <a
          class="ghost-btn-sm"
          href="Kids%20game%20objects/word-express/index.html"
          target="_blank"
          rel="noopener"
          title="Open Sinhala Word Express Train in a full browser tab"
        >
          ↗ Fullscreen
        </a>
      </div>
      <iframe
        id="word-express-iframe"
        class="district-puzzle-iframe"
        src="Kids%20game%20objects/word-express/index.html?v=1"
        title="අකුරු කෝච්චිය — Sinhala Word Express Train"
        loading="eager"
      ></iframe>
    </div>
  `;
}

function initWordExpressBridge() {
  const iframe = document.getElementById('word-express-iframe');
  if (!iframe) return () => {};

  let boundDoc = null;
  let resizeObs = null;

  const syncHeight = () => {
    try {
      const doc = iframe.contentDocument;
      if (!doc || !doc.body) return;
      const appEl = doc.getElementById('we-app');
      const isCompact = window.innerWidth <= 760;
      const minH = isCompact ? 760 : 880;
      const maxH = isCompact ? 1680 : 1380;
      const measured = (appEl ? appEl.scrollHeight : doc.body.scrollHeight) + 20;
      const targetH = Math.max(minH, Math.min(maxH, measured));
      iframe.style.height = `${targetH}px`;
    } catch {
      // Ignore cross-origin edge cases
    }
  };

  const onDelivery = (e) => {
    const detail = e?.detail || {};
    const coins = Number(detail.tickets) > 0 ? Number(detail.tickets) : 10;
    awardXp(coins, coins, '5-10');
    const wordLabel = detail.word ? ` (${detail.word})` : '';
    showToast(`🚂 Cargo delivered${wordLabel}! +${coins} Gold Coins!`);
  };

  const onStationComplete = (e) => {
    const detail = e?.detail || {};
    const stationName = detail.station ? ` ${detail.station}` : '';
    awardXp(25, 25, '5-10');
    showToast(`🏆${stationName} Station complete! +25 Gold Coins bonus!`);
  };

  const onLoad = () => {
    try {
      const win = iframe.contentWindow;
      const doc = iframe.contentDocument;
      if (!doc) return;

      // Connect Ayubowan's Sinhala audio engine to the Word Express "Hear word" button
      if (win) {
        win.AYUBOWAN_SINHALA_SPEAK = async (text) => {
          if (!text) return;
          handleListenText({ sinhala: String(text) });
        };
      }

      if (boundDoc && boundDoc !== doc) {
        boundDoc.removeEventListener('ayubowan:word-express-delivery', onDelivery);
        boundDoc.removeEventListener('ayubowan:word-express-station-complete', onStationComplete);
      }
      boundDoc = doc;
      doc.addEventListener('ayubowan:word-express-delivery', onDelivery);
      doc.addEventListener('ayubowan:word-express-station-complete', onStationComplete);

      if (resizeObs) resizeObs.disconnect();
      const appEl = doc.getElementById('we-app');
      if (appEl && typeof ResizeObserver !== 'undefined') {
        resizeObs = new ResizeObserver(() => syncHeight());
        resizeObs.observe(appEl);
      }
      setTimeout(syncHeight, 120);
      setTimeout(syncHeight, 500);
    } catch {
      // Ignore if iframe is blocked
    }
  };

  iframe.addEventListener('load', onLoad);
  window.addEventListener('resize', syncHeight);

  if (iframe.contentDocument && iframe.contentDocument.readyState === 'complete') {
    onLoad();
  }

  return () => {
    iframe.removeEventListener('load', onLoad);
    window.removeEventListener('resize', syncHeight);
    if (resizeObs) {
      resizeObs.disconnect();
      resizeObs = null;
    }
    if (boundDoc) {
      boundDoc.removeEventListener('ayubowan:word-express-delivery', onDelivery);
      boundDoc.removeEventListener('ayubowan:word-express-station-complete', onStationComplete);
      boundDoc = null;
    }
  };
}

function renderKidsGamesView() {
  const tabs = [
    { id: 'word-express', label: '🚂 Word Express Train' },
    { id: 'river-catch', label: '🛶 River Raft Word Catch' },
    { id: 'picture-match', label: '🎯 Picture Match' },
    { id: 'word-spell', label: '🧩 Spell the Word' },
    { id: 'color-trace', label: '🎨 Rainbow Trace' }
  ];

  if (state.kidsGameMode === 'trace-ruled-paper' || state.kidsGameMode === 'sentence-builder') {
    state.kidsGameMode = 'word-express';
  }

  let stageHtml = '';

  if (state.kidsGameMode === 'word-express') {
    stageHtml = renderWordExpressView();
  } else if (state.kidsGameMode === 'river-catch') {
    const wordObj = KIDS_RIVER_WORDS[state.riverWordIndex % KIDS_RIVER_WORDS.length];
    stageHtml = renderRiverRaftShell(wordObj, 0, 0, 0);
  } else if (state.kidsGameMode === 'picture-match') {
    const all = getAllKidsCards();
    const target = all[session.kidMatchIndex % all.length];
    if (!session.kidMatchOptions.length || !session.kidMatchOptions.some((o) => o.id === target.id)) {
      prepareKidMatchQuestion();
    }

    stageHtml = `
      <div class="quiz-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="unit-level">Round ${(session.kidMatchIndex % all.length) + 1} • ${KAHAVANU_ICON_HTML} ${state.kidsCoins} Gold Coins</span>
          <button class="action-chip" data-kid-hear="${target.id}" type="button">🔊 Hear Word</button>
        </div>

        <div style="text-align:center;margin-top:12px">
          <div style="font-size:14px;color:var(--ink-muted);font-weight:600">Tap the picture that matches this Sinhala word!</div>
          <div style="display:inline-flex;align-items:center;gap:12px;margin-top:10px">
            <span class="big-letter-badge">${target.letter}</span>
            <div style="text-align:left">
              ${state.showScript ? `<div class="sinhala-text" style="font-size:32px;font-weight:700;line-height:1.15">${escapeHtml(target.word)}</div>` : ''}
              ${state.showPhonetics ? `<div style="font-size:16px;font-weight:700;color:var(--emerald)">${escapeHtml(target.phonetic)}</div>` : ''}
            </div>
          </div>
        </div>

        <div class="picture-choice-grid">
          ${session.kidMatchOptions
            .map((opt) => {
              let cls = 'picture-choice-btn';
              if (session.kidMatchPicked !== null) {
                if (opt.id === target.id) cls += ' correct';
                else if (opt.id === session.kidMatchPicked) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-kid-match-pick="${opt.id}" ${session.kidMatchPicked ? 'disabled' : ''} type="button">
                  <div class="svg-art-box pic-match-art-frame">${KIDS_SVG_ART[opt.art]}</div>
                  <strong class="pic-match-label">${escapeHtml(opt.meaning)}</strong>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          session.kidMatchPicked
            ? `
          <div class="feedback-banner ${session.kidMatchPicked === target.id ? 'ok' : 'err'}">
            ${
              session.kidMatchPicked === target.id
                ? `<strong>Awesome! +10 ${KAHAVANU_ICON_HTML}</strong> "${escapeHtml(target.word)}" (${escapeHtml(target.phonetic)}) means <strong>${escapeHtml(target.meaning)}</strong>!`
                : `<strong>Good try!</strong> "${escapeHtml(target.word)}" is <strong>${escapeHtml(target.meaning)}</strong>.`
            }
          </div>
          <div style="margin-top:14px;text-align:right">
            <button class="btn btn-primary" data-kid-match-next="1" type="button">Next Picture →</button>
          </div>
        `
            : ''
        }
      </div>
    `;
  } else if (state.kidsGameMode === 'word-spell') {
    const puzzle = KIDS_WORD_PUZZLES[session.kidSpellIndex % KIDS_WORD_PUZZLES.length];
    if (!session.kidSpellTiles.length) {
      prepareKidSpellPuzzle();
    }
    const builtWord = session.kidSpellChosen.map((i) => session.kidSpellTiles[i]).join('');

    stageHtml = `
      <div class="quiz-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="unit-level">Word Puzzle ${(session.kidSpellIndex % KIDS_WORD_PUZZLES.length) + 1} / ${KIDS_WORD_PUZZLES.length}</span>
          <button class="action-chip" data-speak-glyph="${puzzle.word}" data-speak-phonetic="${escapeHtml(puzzle.phonetic)}" type="button">🔊 Hear "${escapeHtml(puzzle.phonetic)}"</button>
        </div>

        <div style="text-align:center;margin-top:12px">
          <div class="svg-art-box">${KIDS_SVG_ART[puzzle.art]}</div>
          <h3 style="font-family:var(--font-serif);font-size:24px;margin:8px 0 2px">Spell "${escapeHtml(puzzle.meaning)}"</h3>
          <div style="color:var(--emerald);font-weight:700">Sound: ${escapeHtml(puzzle.phonetic)}</div>
        </div>

        <div class="builder-dropzone" style="justify-content:center;min-height:82px">
          ${
            session.kidSpellChosen.length === 0
              ? '<span style="color:var(--ink-soft)">Tap the Sinhala letters below in order!</span>'
              : session.kidSpellChosen
                  .map(
                    (tileIdx, pos) => `
                  <button class="letter-tile-big" data-kid-spell-remove="${pos}" type="button">
                    ${session.kidSpellTiles[tileIdx]}
                  </button>
                `
                  )
                  .join('')
          }
        </div>

        <div class="tile-bank" style="justify-content:center">
          ${session.kidSpellTiles
            .map((ltr, idx) => {
              const used = session.kidSpellChosen.includes(idx);
              return `
                <button class="letter-tile-big" data-kid-spell-add="${idx}" ${used ? 'disabled' : ''} type="button">
                  ${ltr}
                </button>
              `;
            })
            .join('')}
        </div>

        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button class="btn btn-outline" data-kid-spell-clear="1" type="button">Clear</button>
          <button class="btn btn-primary" data-kid-spell-check="1" ${
            session.kidSpellChosen.length !== puzzle.letters.length ? 'disabled' : ''
          } type="button">
            Check Word ✨
          </button>
        </div>

        ${
          session.kidSpellChecked !== null
            ? `
          <div class="feedback-banner ${session.kidSpellChecked ? 'ok' : 'err'}">
            ${
              session.kidSpellChecked
                ? `<strong>Niyamai! +15 ${KAHAVANU_ICON_HTML}</strong> You spelled <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(builtWord)}</span> (${escapeHtml(puzzle.meaning)})!`
                : `<strong>Almost!</strong> Try putting the letters together to spell <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(puzzle.word)}</span>.`
            }
          </div>
          <div style="margin-top:14px;text-align:right">
            <button class="btn btn-primary" data-kid-spell-next="1" type="button">Next Word →</button>
          </div>
        `
            : ''
        }
      </div>
    `;
  } else {
    const kidsLetters = ['අ', 'ආ', 'ඉ', 'ක', 'ග', 'ත', 'ද', 'න', 'ප', 'බ', 'ම', 'ල', 'ස', 'හ'];
    const colors = [
      { hex: '#0f5132', name: 'Tea Green' },
      { hex: '#c85a32', name: 'Terracotta' },
      { hex: '#d97706', name: 'Mango Gold' },
      { hex: '#2563eb', name: 'Ocean Blue' },
      { hex: '#db2777', name: 'Lotus Pink' }
    ];

    stageHtml = `
      <div class="quiz-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <div>
            <h3 style="font-family:var(--font-serif);margin:0;font-size:22px">Rainbow Letter Trace</h3>
            <p style="margin:2px 0 0;font-size:13.5px;color:var(--ink-muted)">Pick a Sinhala letter and trace it with colorful brushes!</p>
          </div>
          <button class="action-chip" data-speak-glyph="${state.traceLetter}" type="button">🔊 Hear "${state.traceLetter}"</button>
        </div>

        <div class="char-grid" style="margin-top:14px">
          ${kidsLetters
            .map(
              (l) => `
            <button class="char-btn ${state.traceLetter === l ? 'active' : ''}" data-pick-trace-letter="${l}" type="button">
              <span class="c-si">${l}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:16px">
          <div class="color-swatch-row">
            <span style="font-size:13px;font-weight:600;color:var(--ink-muted)">Brush:</span>
            ${colors
              .map(
                (c) => `
              <button class="color-swatch ${state.traceColor === c.hex ? 'active' : ''}" style="background:${c.hex}" title="${c.name}" data-pick-trace-color="${c.hex}" type="button"></button>
            `
              )
              .join('')}
          </div>
          <div style="display:flex;gap:8px">
            <button class="ghost-btn-sm" id="btn-clear-canvas" type="button">Clear</button>
            <button class="btn btn-warm" style="padding:6px 14px;font-size:13px" data-trace-reward="1" type="button">Done Tracing (+5 ${KAHAVANU_ICON_HTML})</button>
          </div>
        </div>

        <div class="draw-canvas-wrap">
          <div class="draw-ghost">${state.traceLetter}</div>
          <canvas id="script-canvas" width="520" height="240"></canvas>
        </div>
      </div>
    `;
  }

  return `
    ${renderGamesAgeBanner('5-10')}

    <div class="mode-tabs">
      ${tabs
        .map(
          (t) => `
        <button class="mode-tab ${state.kidsGameMode === t.id ? 'active' : ''}" data-kid-game-mode="${t.id}" type="button">
          ${t.label}
        </button>
      `
        )
        .join('')}
    </div>

    ${stageHtml}
  `;
}

function renderDistrictPuzzleView(activeTier) {
  const sectionLabel = activeTier === '17+' ? 'Ages 17+ • Sinhala Academy' : 'Ages 11–16 • Young Explorers';
  return `
    <div class="district-puzzle-shell">
      <div class="district-puzzle-topbar">
        <div class="district-puzzle-meta">
          <span class="district-puzzle-badge">🧩 25-District Sri Lanka Jigsaw</span>
          <span class="district-puzzle-reward">
            +10 ${KAHAVANU_ICON_HTML} Gold Coins per district • +50 ${KAHAVANU_ICON_HTML} completion bonus (${escapeHtml(sectionLabel)})
          </span>
        </div>
        <a
          class="ghost-btn-sm"
          href="Open%20game%20objects/district-puzzle/index.html"
          target="_blank"
          rel="noopener"
          title="Open Sri Lanka District Jigsaw in a full browser tab"
        >
          ↗ Fullscreen
        </a>
      </div>
      <iframe
        id="district-puzzle-iframe"
        class="district-puzzle-iframe"
        src="Open%20game%20objects/district-puzzle/index.html?v=8"
        title="Discover Sri Lanka — 25-District Jigsaw Puzzle"
        loading="eager"
      ></iframe>
    </div>
  `;
}

function initDistrictPuzzleBridge(activeTier) {
  const iframe = document.getElementById('district-puzzle-iframe');
  if (!iframe) return () => {};

  let boundDoc = null;

  const syncHeight = () => {
    try {
      const doc = iframe.contentDocument;
      if (!doc || !doc.body) return;
      const appEl = doc.getElementById('sl-district-puzzle');
      const isCompact = window.innerWidth <= 760;
      const minH = isCompact ? 700 : 820;
      const maxH = isCompact ? 880 : 1240;
      const measured = (appEl ? appEl.scrollHeight : doc.body.scrollHeight) + 22;
      const targetH = Math.max(minH, Math.min(maxH, measured));
      iframe.style.height = `${targetH}px`;
    } catch {
      // Ignore cross-origin edge cases
    }
  };

  const onPiece = (e) => {
    const detail = e?.detail || {};
    const delta = Number(detail.xpDelta) > 0 ? Number(detail.xpDelta) : 10;
    const placed = Number(detail.placed) || 0;
    if (placed > (state.districtPuzzlePlaced || 0)) {
      state.districtPuzzlePlaced = placed;
    }
    awardXp(delta, delta, activeTier);
  };

  const onComplete = (e) => {
    const detail = e?.detail || {};
    const bonus = Number(detail.xpDelta) > 0 ? Number(detail.xpDelta) : 50;
    state.districtPuzzlePlaced = 25;
    awardXp(bonus, bonus, activeTier);
    showToast(`🏆 All 25 Sri Lankan districts rebuilt! +${bonus} Gold Coins bonus!`);
  };

  const onLoad = () => {
    try {
      const doc = iframe.contentDocument;
      if (!doc) return;
      if (boundDoc && boundDoc !== doc) {
        boundDoc.removeEventListener('ayubowan:puzzle-piece', onPiece);
        boundDoc.removeEventListener('ayubowan:puzzle-complete', onComplete);
      }
      boundDoc = doc;
      doc.addEventListener('ayubowan:puzzle-piece', onPiece);
      doc.addEventListener('ayubowan:puzzle-complete', onComplete);

      const countEl = doc.getElementById('slp-count');
      const curPlaced = Number(countEl?.textContent || 0);
      if (Number.isFinite(curPlaced) && curPlaced > (state.districtPuzzlePlaced || 0)) {
        state.districtPuzzlePlaced = curPlaced;
        saveState();
      }
      setTimeout(syncHeight, 120);
      setTimeout(syncHeight, 500);
    } catch {
      // Ignore if iframe is blocked
    }
  };

  iframe.addEventListener('load', onLoad);
  window.addEventListener('resize', syncHeight);

  if (iframe.contentDocument && iframe.contentDocument.readyState === 'complete') {
    onLoad();
  }

  return () => {
    iframe.removeEventListener('load', onLoad);
    window.removeEventListener('resize', syncHeight);
    if (boundDoc) {
      boundDoc.removeEventListener('ayubowan:puzzle-piece', onPiece);
      boundDoc.removeEventListener('ayubowan:puzzle-complete', onComplete);
      boundDoc = null;
    }
  };
}

function renderExplorerGamesView() {
  const activeTier = state.ageGroup === '17+' ? '17+' : '11-16';
  const tabs =
    activeTier === '17+'
      ? [
          { id: 'district-puzzle', label: '🧩 Sri Lanka District Jigsaw' },
          { id: 'island-expedition', label: '🗺️ Island Expedition Map' },
          { id: 'ceylon-train', label: '🚂 Ceylon Express Word Trail' }
        ]
      : [
          { id: 'island-expedition', label: '🗺️ Island Expedition Map' },
          { id: 'ceylon-train', label: '🚂 Ceylon Express Word Trail' },
          { id: 'district-puzzle', label: '🧩 Sri Lanka District Jigsaw' }
        ];

  if (state.explorerGameMode === 'trace-ruled-paper' || state.explorerGameMode === 'sentence-builder') {
    state.explorerGameMode = activeTier === '17+' ? 'district-puzzle' : 'island-expedition';
  }

  const expSessionObj = {
    discIndex: session.expDiscIndex,
    tileBankForId: session.expTileBankForId,
    tileBank: session.expTileBank,
    chosenIndices: session.expChosenIndices,
    checked: session.expChecked
  };

  const trainSessionObj = {
    tileBankForId: session.trainTileBankForId,
    tileBank: session.trainTileBank,
    chosenIndices: session.trainChosenIndices,
    checked: session.trainChecked
  };

  const stageHtml =
    state.explorerGameMode === 'district-puzzle'
      ? renderDistrictPuzzleView(activeTier)
      : state.explorerGameMode === 'ceylon-train'
      ? renderCeylonTrainView(state, trainSessionObj)
      : renderIslandExpeditionView(state, expSessionObj);

  // Sync back any freshly shuffled banks
  session.expTileBankForId = expSessionObj.tileBankForId;
  session.expTileBank = expSessionObj.tileBank;
  session.expChosenIndices = expSessionObj.chosenIndices;
  session.expChecked = expSessionObj.checked;
  session.trainTileBankForId = trainSessionObj.tileBankForId;
  session.trainTileBank = trainSessionObj.tileBank;
  session.trainChosenIndices = trainSessionObj.chosenIndices;
  session.trainChecked = trainSessionObj.checked;

  return `
    ${renderGamesAgeBanner(activeTier)}

    <div class="mode-tabs">
      ${tabs
        .map(
          (t) => `
        <button class="mode-tab ${state.explorerGameMode === t.id ? 'active' : ''}" data-explorer-game-mode="${t.id}" type="button">
          ${t.label}
        </button>
      `
        )
        .join('')}
    </div>

    ${stageHtml}
  `;
}

// ==================== ABROAD: TEACHER PADMINI VIDEO LIBRARY (11-16 & 17+) ====================

function parseEmbedUrl(url) {
  if (!url) return null;
  const trimmed = url.trim();
  const ytMatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) {
    return { type: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }
  return { type: 'video', src: trimmed };
}

function renderVideoCard(vid) {
  const customUrl = state.customVideos[vid.id] || '';
  const embed = parseEmbedUrl(customUrl);

  return `
    <article class="video-card">
      <div class="video-placeholder-frame">
        ${
          embed
            ? embed.type === 'iframe'
              ? `<iframe src="${escapeHtml(embed.src)}" allowfullscreen title="${escapeHtml(vid.title)}"></iframe>`
              : `<video src="${escapeHtml(embed.src)}" controls></video>`
            : `
              <span class="video-status-badge">Placeholder • Video Slot</span>
              <div class="play-ring">▶</div>
              <div style="font-weight:700;font-size:14.5px">Teacher Padmini Video Lesson</div>
              <div style="font-size:12px;opacity:0.8;margin-top:2px">Video will be added here soon</div>
              <span class="video-duration-badge">${escapeHtml(vid.duration)}</span>
            `
        }
      </div>
      <div class="video-body">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <span class="unit-level">${escapeHtml(vid.module)}</span>
          <span style="font-size:12px;font-weight:700;color:var(--emerald)">Ages ${escapeHtml(vid.ageGroup)}</span>
        </div>
        <h3>${escapeHtml(vid.title)}</h3>
        <div class="sinhala-text" style="font-size:14px;color:var(--emerald);font-weight:600">${escapeHtml(vid.sinhalaTitle)}</div>
        <p style="margin:0;font-size:13.5px;color:var(--ink-muted)">${escapeHtml(vid.summary)}</p>
        <ul class="video-objectives">
          ${vid.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
        </ul>
        <div style="margin-top:auto;padding-top:10px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="ghost-btn-sm" data-attach-video="${vid.id}" type="button">
            ${customUrl ? 'Change Video URL' : '+ Attach Video URL (Preview)'}
          </button>
          ${
            customUrl
              ? `<button class="ghost-btn-sm" data-clear-video="${vid.id}" type="button">Reset Placeholder</button>`
              : ''
          }
        </div>
      </div>
    </article>
  `;
}

function renderAbroadOlderHome(ageId) {
  const ag = AGE_GROUPS.find((a) => a.id === ageId) || AGE_GROUPS[2];
  const videos = PADMINI_VIDEO_LIBRARY.filter((v) => v.ageGroup === ageId);
  const attachedCount = videos.filter((v) => Boolean(state.customVideos[v.id])).length;
  const isTeen = ageId === '11-16';

  const explorerCoins = state.explorerCoins;
  const { current: explorerRank, next: nextExplorerRank } = getExplorerRank(explorerCoins);
  const explorerPct = nextExplorerRank
    ? Math.min(
        100,
        Math.round(((explorerCoins - explorerRank.minShells) / (nextExplorerRank.minShells - explorerRank.minShells)) * 100)
      )
    : 100;

  const adultTier =
    state.xp >= 400
      ? { icon: '👑', title: 'Sinhala Maestro' }
      : state.xp >= 150
      ? { icon: '📜', title: 'Heritage Reader' }
      : { icon: '🪷', title: 'Mastery Initiate' };

  const milestones = isTeen
    ? ['Reading Street Signs', 'Island Chronicles', 'Speaking with Elders']
    : ['Spoken vs. Literary', 'Mahavamsa & Poetry', 'Script Fluency', 'Proverbs & Songs'];

  const dashboardHtml = isTeen
    ? `
      <div class="older-achievement-box explorer-rank-box" aria-label="Ages 11–16 Young Explorers rank dashboard">
        <div class="kids-stars-row">
          <span class="rank-emblem-icon explorer-emblem-icon">
            <img src="${getExplorerRankIconUrl(explorerRank)}" alt="${escapeHtml(explorerRank.title)}" />
          </span>
          <div>
            <div class="rank-level-kicker">Rank ${explorerRank.level} of ${explorerRanksList.length} • Young Explorers</div>
            <div class="rank-title-text">${escapeHtml(explorerRank.title)}</div>
          </div>
        </div>

        <div class="shells-counter-row">
          <span class="shell-inline-icon">${KAHAVANU_ICON_HTML}</span>
          <span>${explorerCoins} Gold Coins • ${attachedCount}/${videos.length} Videos Ready • ${state.explorerDiscoveredIds.length + state.trainSolvedIds.length} Quests Done</span>
        </div>

        <div class="rank-progress-wrap">
          <div class="rank-progress-meta">
            <span>${
              nextExplorerRank
                ? `Next: Rank ${nextExplorerRank.level} ${escapeHtml(nextExplorerRank.title)}`
                : 'Max Explorer Rank Achieved! 👑'
            }</span>
            <span>${
              nextExplorerRank ? `${nextExplorerRank.minShells - explorerCoins} more Gold Coins` : `${explorerCoins} Gold Coins`
            }</span>
          </div>
          <div class="rank-progress-bar">
            <div class="rank-progress-fill" style="width:${explorerPct}%"></div>
          </div>
        </div>

        <div class="shelf-caption">Explorer Rank Badges (${explorerRank.level}/${explorerRanksList.length} Unlocked):</div>
        <div class="rank-badges-grid">
          ${explorerRanksList
            .map((r) => {
              const unlocked = explorerCoins >= r.minShells;
              const isCurrent = r.level === explorerRank.level;
              return `
                <div
                  class="rank-mini-badge explorer-mini-badge ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}"
                  title="Rank ${r.level}: ${escapeHtml(r.title)} (${unlocked ? 'Earned!' : `Earn ${r.minShells} Gold Coins to unlock`})"
                >
                  <img src="${getExplorerRankIconUrl(r)}" alt="${escapeHtml(r.title)}" loading="lazy" />
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="shelf-caption">Explorer Milestones:</div>
        <div class="older-milestone-chips">
          ${milestones.map((m) => `<span>✦ ${escapeHtml(m)}</span>`).join('')}
        </div>
      </div>
    `
    : `
      <div class="older-achievement-box" aria-label="${escapeHtml(ag.label)} achievement dashboard">
        <div class="older-ach-head">
          <span class="older-ach-icon" aria-hidden="true">${adultTier.icon}</span>
          <div>
            <div class="rank-level-kicker">${escapeHtml(ag.label)} Dashboard</div>
            <div class="rank-title-text">${adultTier.title}</div>
          </div>
        </div>
        <div class="older-ach-stats">
          <div class="older-stat-tile">
            <strong>${state.xp}</strong>
            <span>Total XP</span>
          </div>
          <div class="older-stat-tile">
            <strong>${attachedCount}/${videos.length}</strong>
            <span>Videos Ready</span>
          </div>
          <div class="older-stat-tile">
            <strong>${state.sandTracedLetters.length + state.paperTracedWords.length}</strong>
            <span>Writing Done</span>
          </div>
        </div>
        <div class="shelf-caption">Mastery Pillars:</div>
        <div class="older-milestone-chips">
          ${milestones.map((m) => `<span>✦ ${escapeHtml(m)}</span>`).join('')}
        </div>
      </div>
    `;

  return `
    ${renderAgeSelectorSection()}

    <section class="teacher-banner teacher-banner-grid ${isTeen ? 'explorers-hero' : ''}">
      <div>
        <span class="hero-badge">${escapeHtml(ag.label)} • ${escapeHtml(ag.sinhalaTitle)}</span>
        <h1>${isTeen ? 'Young Explorers Club' : 'Teacher Padmini’s Sinhala Video Library'}</h1>
        <p style="margin:0 0 16px;color:rgba(255,255,255,0.9);max-width:650px">
          ${escapeHtml(ag.pedagogy)} Dedicated placeholder modules are ready below for Teacher Padmini’s upcoming video lessons.
        </p>
        <div class="hero-actions">
          ${
            isTeen
              ? `<button class="btn btn-warm" data-nav="practice" type="button">Play Expedition Games 🗺️</button>
                 <button class="btn btn-outline-light" data-open-district-puzzle="11-16" type="button">District Jigsaw 🧩</button>`
              : `<button class="btn btn-warm" data-open-district-puzzle="17+" type="button">Play District Jigsaw 🧩</button>
                 <button class="btn btn-outline-light" data-nav="script" type="button">Open Script Lab</button>`
          }
          <button class="btn btn-outline-light" data-nav="${isTeen ? 'script' : 'culture'}" type="button">
            ${isTeen ? 'Open Script Lab' : 'Sri Lankan History &amp; Grammar'}
          </button>
        </div>
      </div>

      ${dashboardHtml}
    </section>

    <section>
      <div class="welipilla-promo-card">
        <div class="welipilla-promo-copy">
          <div class="welipilla-promo-badges">
            <span class="welipilla-reward-pill">📘 5-Line Ruled Paper • +15 ${KAHAVANU_ICON_HTML} per Letter</span>
          </div>
          <h3>
            Sinhala Script Lab &amp; 5-Line Ruled Paper Writing
          </h3>
          <p>
            Master technically correct Sinhala calligraphy on the official 5-line exercise book (all 60 letters of <em>සිංහල වර්ණමාලාව</em>), combine consonants with <em>Pillam</em> vowel signs, or practice on the traditional sand tray.
          </p>
          <div class="welipilla-promo-footer">
            <span class="welipilla-progress-note">
              ${(state.ruledTraceMastered || []).length}/${RULED_TRACE_LETTERS.length} ruled letters mastered • ${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length} ink words
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-warm" data-open-script-lab="trace-letters" type="button">
                Open 5-Line Ruled Paper ✍️
              </button>
              <button class="btn btn-outline" data-open-script-lab="combiner" type="button">
                Consonant + Pillam Builder 🔤
              </button>
              <button class="btn btn-primary" data-open-script-lab="sand-tray" type="button">
                Full Script Lab &amp; Sand Tray
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="section-head">
        <div>
          <h2>${escapeHtml(ag.label)} Video Lesson Slots</h2>
          <p>Placeholder course cards prepared for Teacher Padmini (පද්මිණි ගුරුතුමිය). You can preview any YouTube or MP4 link right in a slot.</p>
        </div>
      </div>
      <div class="video-grid">
        ${videos.map(renderVideoCard).join('')}
      </div>
    </section>
  `;
}

function renderVideosLibraryView() {
  const filter = state.videoFilterAge;
  const videos = PADMINI_VIDEO_LIBRARY.filter((v) => filter === 'all' || v.ageGroup === filter);

  return `
    <section class="teacher-banner">
      <span class="hero-badge">පද්මිණි ගුරුතුමිය • Teacher Padmini</span>
      <h1 style="margin:6px 0 8px">Teacher Padmini’s Video Library</h1>
      <p style="margin:0;color:rgba(255,255,255,0.9);max-width:660px">
        Structured video placeholders for intermediate (Ages 11–16) and advanced heritage learners (Ages 17+). Ready for Teacher Padmini’s recorded Sinhala &amp; Sri Lankan history lessons.
      </p>
    </section>

    <div class="mode-tabs">
      <button class="mode-tab ${filter === 'all' ? 'active' : ''}" data-video-filter="all" type="button">All Lessons (${PADMINI_VIDEO_LIBRARY.length})</button>
      <button class="mode-tab ${filter === '11-16' ? 'active' : ''}" data-video-filter="11-16" type="button">Ages 11–16</button>
      <button class="mode-tab ${filter === '17+' ? 'active' : ''}" data-video-filter="17+" type="button">Ages 17+ / Advanced</button>
    </div>

    <div class="video-grid">
      ${videos.map(renderVideoCard).join('')}
    </div>
  `;
}

// ==================== VISITOR TRACK VIEWS ====================

function renderPhraseCard(item) {
  const isMastered = state.masteredIds.includes(item.id);
  const isSaved = state.savedIds.includes(item.id);

  const scriptHtml = state.showScript
    ? `<div class="phrase-sinhala sinhala-text">${escapeHtml(item.sinhala)}</div>`
    : '';
  const phoneticHtml = state.showPhonetics
    ? `<div class="phrase-phonetic">${escapeHtml(item.phonetic)}</div>`
    : '';

  const syllablesHtml =
    state.showPhonetics && item.syllables?.length
      ? `<div class="syllable-strip">${item.syllables
          .map((s) => `<span class="syl-chip">${escapeHtml(s)}</span>`)
          .join('')}</div>`
      : '';

  return `
    <article class="phrase-card ${isMastered ? 'mastered' : ''}" data-item-id="${item.id}">
      <div class="phrase-top">
        <div class="phrase-main">
          ${scriptHtml}
          ${phoneticHtml}
          ${syllablesHtml}
          <div class="phrase-english">${escapeHtml(item.english)}</div>
          <div class="phrase-literal">Literal: ${escapeHtml(item.literal)}</div>
        </div>
        <div class="phrase-actions">
          <button class="action-chip" data-action="listen" data-id="${item.id}" type="button">🔊 Listen</button>
          <button class="action-chip" data-action="slow" data-id="${item.id}" type="button">🐢 Slow</button>
          <button class="action-chip ${isSaved ? 'saved' : ''}" data-action="save" data-id="${item.id}" type="button">
            ${isSaved ? '★ Saved' : '☆ Save'}
          </button>
          <button class="action-chip ${isMastered ? 'done' : ''}" data-action="master" data-id="${item.id}" type="button">
            ${isMastered ? '✓ Mastered' : 'Mark Done'}
          </button>
        </div>
      </div>

      <div class="phrase-notes">
        <div class="note-box">
          <strong>Usage &amp; Cultural Note</strong>
          ${escapeHtml(item.spokenNote)}
        </div>
        <div class="note-box">
          <strong>Example in Context</strong>
          ${state.showScript ? `<div class="sinhala-text" style="font-weight:600;color:var(--ink)">${escapeHtml(item.exampleSi)}</div>` : ''}
          ${state.showPhonetics ? `<div style="color:var(--emerald);font-weight:600">${escapeHtml(item.examplePh)}</div>` : ''}
          <div>${escapeHtml(item.exampleEn)}</div>
        </div>
      </div>
    </article>
  `;
}

function renderVisitorHome() {
  const track = TRACKS.visitor;
  const visitorUnits = UNITS.filter((u) => u.track === 'visitor');
  const pool = getAllVisitorItems();
  const potd = pool[new Date().getDate() % pool.length] || pool[0];

  return `
    <section class="hero-card">
      <div>
        <span class="hero-badge">${escapeHtml(track.heroBadge)}</span>
        <h1>Speak &amp; navigate Sri Lanka with confidence.</h1>
        <p>${escapeHtml(track.description)}</p>
        <div class="hero-actions">
          <button class="btn btn-warm" data-open-unit="${visitorUnits[0].id}" type="button">
            Start First Lesson →
          </button>
          <button class="btn btn-outline-light" data-nav="practice" type="button">
            Practice &amp; Roleplay
          </button>
          <button class="btn btn-outline-light" data-nav="phrasebook" type="button">
            Open Phrasebook
          </button>
        </div>
      </div>

      <div class="potd-box" data-item-id="${potd.id}">
        <div class="potd-eyebrow">Travel Phrase of the Day</div>
        ${state.showScript ? `<div class="potd-si">${escapeHtml(potd.sinhala)}</div>` : ''}
        ${state.showPhonetics ? `<div class="potd-ph">${escapeHtml(potd.phonetic)}</div>` : ''}
        <div class="potd-en">${escapeHtml(potd.english)}</div>
        <div class="potd-footer">
          <button class="btn btn-outline-light" style="padding:6px 12px;font-size:13px" data-action="listen" data-id="${potd.id}" type="button">
            🔊 Listen
          </button>
          <button class="btn btn-outline-light" style="padding:6px 12px;font-size:13px" data-action="save" data-id="${potd.id}" type="button">
            ${state.savedIds.includes(potd.id) ? '★ Saved' : '☆ Save'}
          </button>
        </div>
      </div>
    </section>

    <section class="track-selector-row" aria-label="Choose learning path">
      ${Object.values(TRACKS)
        .map(
          (t) => `
          <button class="track-card ${state.track === t.id ? 'active' : ''}" data-track="${t.id}" type="button">
            <div class="track-card-top">
              <h3>${t.id === 'diaspora' ? '🏡 ' : '🌴 '}${escapeHtml(t.name)}</h3>
              <span class="track-status">${state.track === t.id ? 'Active Track' : 'Switch'}</span>
            </div>
            <p>${escapeHtml(t.tagline)}</p>
          </button>
        `
        )
        .join('')}
    </section>

    <section>
      <div class="section-head">
        <div>
          <h2>Visitors &amp; Travelers Curriculum</h2>
          <p>Tap any unit to hear spoken phrases, syllable breakdowns, and local etiquette.</p>
        </div>
      </div>

      <div class="units-grid">
        ${visitorUnits
          .map((u) => {
            const doneCount = u.items.filter((i) => state.masteredIds.includes(i.id)).length;
            const pct = Math.round((doneCount / u.items.length) * 100);
            return `
              <div class="unit-card">
                <div class="unit-top">
                  <div class="unit-icon">${u.icon}</div>
                  <span class="unit-level">${escapeHtml(u.level)}</span>
                </div>
                <div>
                  <h3 class="unit-title">${escapeHtml(u.title)}</h3>
                  <div class="unit-si-sub">${escapeHtml(u.sinhalaTitle)}</div>
                </div>
                <p class="unit-desc">${escapeHtml(u.description)}</p>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
                <div class="unit-footer">
                  <span>${doneCount}/${u.items.length} mastered</span>
                  <button class="btn btn-primary" style="padding:7px 14px;font-size:13px" data-open-unit="${u.id}" type="button">
                    Open Unit
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </section>
  `;
}

function renderLessonView() {
  const unit = UNITS.find((u) => u.id === state.activeUnitId) || UNITS.find((u) => u.track === 'visitor');
  const doneCount = unit.items.filter((i) => state.masteredIds.includes(i.id)).length;

  return `
    <div class="lesson-header">
      <div>
        <button class="back-btn" data-nav="learn" type="button">← Back to Units</button>
        <h2 style="font-family:var(--font-serif);margin:10px 0 2px;font-size:28px">
          ${unit.icon} ${escapeHtml(unit.title)}
        </h2>
        <div style="color:var(--ink-muted);font-size:14px">
          <span class="sinhala-text" style="color:var(--emerald);font-weight:600">${escapeHtml(unit.sinhalaTitle)}</span>
          • ${doneCount} of ${unit.items.length} mastered
        </div>
      </div>
      <button class="btn btn-primary" data-nav="practice" type="button">
        Quiz Yourself ⚡
      </button>
    </div>

    <div class="lesson-cards-list">
      ${unit.items.map(renderPhraseCard).join('')}
    </div>
  `;
}

function prepareMcqQuestion() {
  const pool = getAllVisitorItems();
  const target = pool[session.mcqIndex % pool.length];
  const distractors = pool
    .filter((i) => i.id !== target.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  session.mcqOptions = [target, ...distractors].sort(() => Math.random() - 0.5);
  session.mcqAnswered = null;
}

function renderVisitorPracticeView() {
  const modes = [
    { id: 'mcq', label: '🎯 Quick Quiz' },
    { id: 'flashcards', label: '🃏 Flashcards' },
    { id: 'builder', label: '🧩 Sentence Builder (SOV)' },
    { id: 'roleplay', label: '🎭 Real-Life Roleplay' }
  ];

  let stageHtml = '';

  if (state.quizMode === 'mcq') {
    const pool = getAllVisitorItems();
    const target = pool[session.mcqIndex % pool.length];
    if (!session.mcqOptions.length || !session.mcqOptions.some((o) => o.id === target.id)) {
      prepareMcqQuestion();
    }

    stageHtml = `
      <div class="quiz-stage" data-item-id="${target.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="unit-level">Question ${(session.mcqIndex % pool.length) + 1} of ${pool.length}</span>
          <button class="action-chip" data-action="listen" data-id="${target.id}" type="button">🔊 Hear Phrase</button>
        </div>
        <p style="margin:14px 0 4px;color:var(--ink-muted);font-size:14px">What does this Sinhala phrase mean?</p>
        ${state.showScript ? `<div class="quiz-prompt-si">${escapeHtml(target.sinhala)}</div>` : ''}
        ${state.showPhonetics ? `<div style="font-size:17px;font-weight:600;color:var(--emerald)">${escapeHtml(target.phonetic)}</div>` : ''}

        <div class="quiz-options">
          ${session.mcqOptions
            .map((opt) => {
              let cls = 'quiz-opt';
              if (session.mcqAnswered !== null) {
                if (opt.id === target.id) cls += ' correct';
                else if (opt.id === session.mcqAnswered) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-mcq-pick="${opt.id}" ${session.mcqAnswered ? 'disabled' : ''} type="button">
                  ${escapeHtml(opt.english)}
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          session.mcqAnswered
            ? `
          <div class="feedback-banner ${session.mcqAnswered === target.id ? 'ok' : 'err'}">
            ${
              session.mcqAnswered === target.id
                ? `<strong>Niyamai! (+10 XP)</strong> ${escapeHtml(target.spokenNote)}`
                : `<strong>Almost!</strong> "${escapeHtml(target.phonetic)}" means <em>${escapeHtml(target.english)}</em>.`
            }
          </div>
          <div style="margin-top:16px;text-align:right">
            <button class="btn btn-primary" data-mcq-next="1" type="button">Next Question →</button>
          </div>
        `
            : ''
        }
      </div>
    `;
  } else if (state.quizMode === 'flashcards') {
    const pool = getAllVisitorItems();
    const card = pool[session.flashIndex % pool.length];

    stageHtml = `
      <div class="quiz-stage" data-item-id="${card.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <span class="unit-level">Card ${(session.flashIndex % pool.length) + 1} / ${pool.length}</span>
          <div style="display:flex;gap:8px">
            <button class="action-chip" data-action="listen" data-id="${card.id}" type="button">🔊 Listen</button>
            <button class="action-chip" data-action="slow" data-id="${card.id}" type="button">🐢 Slow</button>
          </div>
        </div>

        <div class="flashcard-box" data-flash-flip="1">
          ${
            !session.flashFlipped
              ? `
                ${state.showScript ? `<div class="quiz-prompt-si">${escapeHtml(card.sinhala)}</div>` : ''}
                ${state.showPhonetics ? `<div style="font-size:18px;font-weight:600;color:var(--emerald)">${escapeHtml(card.phonetic)}</div>` : ''}
                <p style="color:var(--ink-soft);font-size:13px;margin-top:16px">Tap card to reveal meaning</p>
              `
              : `
                <div style="font-size:22px;font-weight:700;color:var(--ink)">${escapeHtml(card.english)}</div>
                <div style="font-size:13.5px;color:var(--ink-soft);margin-top:4px">Literal: ${escapeHtml(card.literal)}</div>
                <p style="font-size:14px;color:var(--ink-muted);max-width:520px;margin:14px 0 0">${escapeHtml(card.spokenNote)}</p>
              `
          }
        </div>

        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;flex-wrap:wrap">
          <button class="btn btn-outline" data-flash-next="0" type="button">Review Again</button>
          <button class="btn btn-primary" data-flash-next="1" type="button">Got It! (+5 XP) →</button>
        </div>
      </div>
    `;
  } else if (state.quizMode === 'builder') {
    const trackBuilders = SENTENCE_CHALLENGES.filter((b) => b.track === 'visitor');
    const challenge = trackBuilders[session.builderIndex % trackBuilders.length];
    const shuffledTiles =
      challenge._shuffled ||
      (challenge._shuffled = [...challenge.tiles].sort(() => Math.random() - 0.5));

    stageHtml = `
      <div class="quiz-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="unit-level">SOV Builder ${(session.builderIndex % trackBuilders.length) + 1} / ${trackBuilders.length}</span>
          <button class="ghost-btn-sm" data-builder-hint="1" type="button">💡 Word Order Hint</button>
        </div>

        <h3 style="font-family:var(--font-serif);font-size:22px;margin:14px 0 4px">${escapeHtml(challenge.prompt)}</h3>
        ${
          session.builderShowHint
            ? `<div style="font-size:13.5px;color:var(--emerald);font-weight:600">${escapeHtml(challenge.hint)}</div>`
            : ''
        }

        <div class="builder-dropzone">
          ${
            session.builderChosen.length === 0
              ? '<span style="color:var(--ink-soft);font-size:14px">Tap Sinhala word tiles below in the right order...</span>'
              : session.builderChosen
                  .map(
                    (tileIdx, pos) => `
                  <button class="word-tile" data-builder-remove="${pos}" type="button">
                    ${state.showScript ? `<span class="tile-si">${escapeHtml(shuffledTiles[tileIdx].si)}</span>` : ''}
                    <span class="tile-ph">${escapeHtml(shuffledTiles[tileIdx].ph)}</span>
                  </button>
                `
                  )
                  .join('')
          }
        </div>

        <div class="tile-bank">
          ${shuffledTiles
            .map((t, idx) => {
              const used = session.builderChosen.includes(idx);
              return `
                <button class="word-tile" data-builder-add="${idx}" ${used ? 'disabled' : ''} type="button">
                  ${state.showScript ? `<span class="tile-si">${escapeHtml(t.si)}</span>` : ''}
                  <span class="tile-ph">${escapeHtml(t.ph)}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-outline" data-builder-clear="1" type="button">Reset</button>
          <button class="btn btn-primary" data-builder-check="1" ${
            session.builderChosen.length !== shuffledTiles.length ? 'disabled' : ''
          } type="button">
            Check Sentence
          </button>
        </div>

        ${
          session.builderChecked !== null
            ? `
          <div class="feedback-banner ${session.builderChecked ? 'ok' : 'err'}">
            ${
              session.builderChecked
                ? `<strong>Hari! (+15 XP)</strong> "${escapeHtml(challenge.answerOrder.join(' '))}" — natural Sinhala SOV order!`
                : `<strong>Not quite!</strong> Expected order: <strong>${escapeHtml(challenge.answerOrder.join(' '))}</strong>.`
            }
          </div>
          <div style="margin-top:14px;text-align:right">
            <button class="btn btn-primary" data-builder-next="1" type="button">Next Sentence →</button>
          </div>
        `
            : ''
        }
      </div>
    `;
  } else {
    const trackScenarios = SCENARIOS.filter((s) => s.track === 'visitor');
    const sc = trackScenarios[session.scenarioIndex % trackScenarios.length];

    stageHtml = `
      <div class="quiz-stage">
        <span class="unit-level">Roleplay ${(session.scenarioIndex % trackScenarios.length) + 1} / ${trackScenarios.length}</span>
        <h3 style="font-family:var(--font-serif);font-size:23px;margin:12px 0 8px">${escapeHtml(sc.title)}</h3>
        <p style="color:var(--ink-muted);margin:0 0 16px">${escapeHtml(sc.situation)}</p>

        <div class="quiz-options">
          ${sc.options
            .map((opt, idx) => {
              let cls = 'quiz-opt';
              if (session.scenarioPicked !== null) {
                if (opt.correct) cls += ' correct';
                else if (session.scenarioPicked === idx) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-scenario-pick="${idx}" ${session.scenarioPicked !== null ? 'disabled' : ''} type="button">
                  ${state.showScript ? `<div class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(opt.si)}</div>` : ''}
                  ${state.showPhonetics ? `<div style="color:var(--emerald);font-size:14px;margin-top:2px">${escapeHtml(opt.ph)}</div>` : ''}
                  <div style="font-size:13px;color:var(--ink-soft);font-weight:500;margin-top:3px">${escapeHtml(opt.en)}</div>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          session.scenarioPicked !== null
            ? `
          <div class="feedback-banner ${sc.options[session.scenarioPicked].correct ? 'ok' : 'err'}">
            ${escapeHtml(sc.options[session.scenarioPicked].feedback)}
          </div>
          <div style="margin-top:14px;text-align:right">
            <button class="btn btn-primary" data-scenario-next="1" type="button">Next Scenario →</button>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  return `
    <div class="section-head">
      <div>
        <h2>Traveler Practice &amp; Active Recall</h2>
        <p>Quizzes, flashcards, SOV word order, and real Sri Lankan street scenarios.</p>
      </div>
    </div>

    <div class="mode-tabs">
      ${modes
        .map(
          (m) => `
        <button class="mode-tab ${state.quizMode === m.id ? 'active' : ''}" data-quiz-mode="${m.id}" type="button">
          ${m.label}
        </button>
      `
        )
        .join('')}
    </div>

    ${stageHtml}
  `;
}

// ==================== SHARED SCRIPT LAB, PHRASEBOOK, CULTURE ====================

let _allCombinerConsonants = null;
function getAllCombinerConsonants() {
  if (!_allCombinerConsonants) {
    const richMap = new Map(CONSONANTS.map((c) => [c.char, c]));
    _allCombinerConsonants = RULED_TRACE_LETTERS.filter(
      (l) => l.group === 'consonant' && l.letter.length === 1
    ).map((l) => {
      const rich = richMap.get(l.letter);
      const sound = rich ? rich.sound : l.phonetic;
      const base = rich ? rich.base : l.phonetic.replace(/a$/, '');
      return {
        char: l.letter,
        base,
        sound,
        mnemonic: rich ? rich.mnemonic : `${l.name} — ${l.tip}`,
        example: rich ? rich.example : l.example
      };
    });
  }
  return _allCombinerConsonants;
}

function getPillamSyllableSound(consonant, pillam) {
  if (pillam.id === 'inherent') return consonant.sound;
  if (pillam.id === 'ng') return consonant.base + 'ang';
  if (pillam.id === 'hal') return consonant.base;
  return consonant.base + pillam.vowel;
}

function getCombinedGlyph() {
  const allConsonants = getAllCombinerConsonants();
  const consonant = allConsonants.find((c) => c.char === state.selectedConsonant) || allConsonants[0];
  const pillam = PILLAM.find((p) => p.id === state.selectedPillamId) || PILLAM[0];
  const glyph = consonant.char + pillam.sign;
  const sound = getPillamSyllableSound(consonant, pillam);
  return { consonant, pillam, glyph, sound };
}

function renderFullAlphabetView() {
  const vowels = RULED_TRACE_LETTERS.filter((l) => l.group === 'vowel');
  const consonants = RULED_TRACE_LETTERS.filter((l) => l.group === 'consonant');

  const comboExamples = [
    { base: 'ක', sign: '◌', result: 'ක', sound: 'ka', note: 'Inherent "a"' },
    { base: 'ක', sign: 'ා', result: 'කා', sound: 'kā', note: 'Long "ā" (ඇලපිල්ල)' },
    { base: 'ක', sign: 'ි', result: 'කි', sound: 'ki', note: '"i" above (ඉස්පිල්ල)' },
    { base: 'ක', sign: 'ු', result: 'කු', sound: 'ku', note: '"u" below (පාපිල්ල)' },
    { base: 'ක', sign: 'ෙ', result: 'කෙ', sound: 'ke', note: '"e" before (කොම්බුව)' },
    { base: 'ක', sign: '්', result: 'ක්', sound: 'k', note: 'Pure "k" (හල් කිරීම)' }
  ];

  return `
    <div class="alphabet-full-wrap">
      <div class="panel-card">
        <div class="alphabet-full-head">
          <div>
            <h3 style="margin:0 0 4px">Full Sinhala Alphabet (<span class="sinhala-text">සිංහල වර්ණමාලාව</span>)</h3>
            <p style="margin:0;font-size:13.5px;color:var(--ink-muted)">
              All <strong>${RULED_TRACE_LETTERS.length}</strong> letters in official book order — <strong>${vowels.length} Vowels</strong> and <strong>${consonants.length} Consonants &amp; Modifiers</strong>. Tap any letter to hear its sound!
            </p>
          </div>
        </div>

        <div class="alphabet-section-title">
          <span>Vowels (<span class="sinhala-text">ස්වර</span>)</span>
          <span class="alphabet-count-pill">${vowels.length}</span>
        </div>
        <div class="alphabet-full-grid">
          ${vowels
            .map(
              (item) => `
            <button
              class="alphabet-tile alphabet-tile-vowel"
              data-speak-glyph="${item.letter}"
              data-speak-phonetic="${escapeHtml(item.phonetic)}"
              title="${escapeHtml(item.name)} — ${escapeHtml(item.example)}"
              type="button"
            >
              <span class="alphabet-tile-si sinhala-text">${item.letter}</span>
              <span class="alphabet-tile-ph">${escapeHtml(item.phonetic)}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="alphabet-section-title" style="margin-top:20px">
          <span>Consonants &amp; Modifiers (<span class="sinhala-text">ව්‍යඤ්ජන</span>)</span>
          <span class="alphabet-count-pill">${consonants.length}</span>
        </div>
        <div class="alphabet-full-grid">
          ${consonants
            .map(
              (item) => `
            <button
              class="alphabet-tile"
              data-speak-glyph="${item.letter}"
              data-speak-phonetic="${escapeHtml(item.phonetic)}"
              title="${escapeHtml(item.name)} — ${escapeHtml(item.example)}"
              type="button"
            >
              <span class="alphabet-tile-si sinhala-text">${item.letter}</span>
              <span class="alphabet-tile-ph">${escapeHtml(item.phonetic)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="panel-card alphabet-explain-card">
        <h3 style="margin:0 0 6px">✨ How Sinhala Makes Sounds (vs. English)</h3>
        <p style="margin:0 0 14px;font-size:14px;color:var(--ink-muted);line-height:1.6">
          Instead of writing separate vowel letters next to consonants like English, Sinhala builds each syllable as a single unit by attaching small vowel marks called <strong>Pillam (<span class="sinhala-text">පිල්ලම්</span>)</strong> directly onto a consonant.
        </p>

        <div class="alphabet-compare-grid">
          <div class="alphabet-compare-card alphabet-compare-en">
            <div class="alphabet-compare-badge">🇬🇧 English (Alphabet)</div>
            <p>Consonants and vowels are written as <strong>separate letters side-by-side</strong>.</p>
            <div class="alphabet-compare-demo">
              <span><strong>k</strong> + <strong>a</strong> = <em>ka</em></span>
              <span><strong>k</strong> + <strong>i</strong> = <em>ki</em></span>
              <span><strong>k</strong> + <strong>u</strong> = <em>ku</em></span>
            </div>
          </div>

          <div class="alphabet-compare-card alphabet-compare-si">
            <div class="alphabet-compare-badge">🇱🇰 Sinhala (Consonant + Pillam)</div>
            <p>Every consonant already has a built-in <strong>"a"</strong> sound (<span class="sinhala-text">ක</span> = <em>ka</em>). To change the vowel, attach a <strong>Pillama</strong> above, below, beside, or around it — or add <span class="sinhala-text">්</span> to drop the <em>"a"</em>.</p>
            <div class="alphabet-compare-demo">
              <span><strong class="sinhala-text">ක</strong> = <em>ka</em></span>
              <span><strong class="sinhala-text">ක + ි</strong> = <strong class="sinhala-text">කි</strong> (<em>ki</em>)</span>
              <span><strong class="sinhala-text">ක + ු</strong> = <strong class="sinhala-text">කු</strong> (<em>ku</em>)</span>
            </div>
          </div>
        </div>

        <div class="alphabet-eq-label">Tap any example below to hear how <span class="sinhala-text">ක</span> (<em>ka</em>) transforms:</div>
        <div class="alphabet-eq-row">
          ${comboExamples
            .map(
              (ex) => `
            <button
              class="alphabet-eq-pill"
              data-speak-glyph="${ex.result}"
              data-speak-phonetic="${escapeHtml(ex.sound)}"
              type="button"
            >
              <span class="alphabet-eq-formula sinhala-text">${ex.base} + ${ex.sign} → <strong>${ex.result}</strong></span>
              <span class="alphabet-eq-sound">"${escapeHtml(ex.sound)}"</span>
              <span class="alphabet-eq-note">${escapeHtml(ex.note)}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="alphabet-cta-bar">
          <p style="margin:0;font-size:14px;color:var(--ink-muted)">Ready to mix and match any consonant with any vowel sign?</p>
          <button class="btn btn-primary" data-script-tab="combiner" data-scroll-top="true" type="button">
            🔤 Go to Consonant + Pillam Builder →
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderScriptLabView() {
  const { consonant, pillam, glyph, sound } = getCombinedGlyph();
  const activeTier = state.ageGroup === '5-10' ? '5-10' : state.ageGroup === '17+' ? '17+' : '11-16';
  const curTab = state.scriptTab || 'trace-letters';

  return `
    <div class="section-head">
      <div>
        <h2>Sinhala Script Lab (සිංහල හෝඩිය)</h2>
        <p>Explore the full 60-letter alphabet, trace vowels &amp; consonants on 5-line ruled paper, combine consonants with <em>Pillam</em> vowel signs, or practice on the traditional sand tray and ruled word sheets.</p>
      </div>
    </div>

    <div class="mode-tabs">
      <button class="mode-tab ${curTab === 'full-alphabet' ? 'active' : ''}" data-script-tab="full-alphabet" type="button">
        📜 Full Sinhala Alphabet (සිංහල වර්ණමාලාව)
      </button>
      <button class="mode-tab ${curTab === 'trace-letters' ? 'active' : ''}" data-script-tab="trace-letters" type="button">
        1. ✍️ Trace Vowels &amp; Consonants
      </button>
      <button class="mode-tab ${curTab === 'combiner' ? 'active' : ''}" data-script-tab="combiner" type="button">
        2. 🔤 Consonant + Pillam Builder
      </button>
      <button class="mode-tab ${curTab === 'sand-tray' ? 'active' : ''}" data-script-tab="sand-tray" type="button">
        3. 🏖️ Sand Tray (වැලිපිල්ල)
      </button>
      <button class="mode-tab ${curTab === 'ruled-words' ? 'active' : ''}" data-script-tab="ruled-words" type="button">
        4. ✒️ Ruled Paper Words
      </button>
      <button class="mode-tab ${curTab === 'sentence-builder' ? 'active' : ''}" data-script-tab="sentence-builder" type="button">
        5. 🧱 Sentence Builder (SOV)
      </button>
      <button class="mode-tab ${curTab === 'vowels' ? 'active' : ''}" data-script-tab="vowels" type="button">
        ⭕ Vowel Reference
      </button>
    </div>

    ${
      curTab === 'full-alphabet'
        ? renderFullAlphabetView()
        : curTab === 'trace-letters'
        ? renderRuledTraceGameShell(state, activeTier)
        : curTab === 'sand-tray'
        ? renderSandTrayView()
        : curTab === 'ruled-words'
        ? renderRuledPaperView()
        : curTab === 'sentence-builder'
        ? renderSovSentenceBuilderView(state, session.sov, activeTier)
        : curTab === 'combiner'
        ? `
      <div class="script-lab-grid">
        <div class="panel-card">
          <h3 style="margin:0 0 4px">1. Pick a Consonant (${getAllCombinerConsonants().length} from Full Alphabet)</h3>
          <p style="margin:0;font-size:13px;color:var(--ink-muted)">Every consonant carries an inherent "a" sound. Pick any letter to update the vowel signs below!</p>
          <div class="char-grid">
            ${getAllCombinerConsonants()
              .map(
                (c) => `
              <button class="char-btn ${c.char === consonant.char ? 'active' : ''}" data-pick-consonant="${c.char}" type="button">
                <span class="c-si">${c.char}</span>
                <span class="c-ph">${escapeHtml(c.sound)}</span>
              </button>
            `
              )
              .join('')}
          </div>

          <h3 style="margin:22px 0 4px">2. Attach a Vowel Sign (පිල්ලම) to <span class="sinhala-text" style="color:var(--emerald)">${consonant.char}</span></h3>
          <p style="margin:0;font-size:13px;color:var(--ink-muted)">Watch how each vowel sign attaches above, below, right, or around <strong>${consonant.char}</strong>.</p>
          <div class="pillam-grid">
            ${PILLAM.map(
              (p) => `
              <button class="char-btn ${p.id === pillam.id ? 'active' : ''}" data-pick-pillam="${p.id}" type="button">
                <span class="c-si" style="font-size:20px">${consonant.char + p.sign}</span>
                <span class="c-ph">${escapeHtml(getPillamSyllableSound(consonant, p))}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="panel-card">
          <div class="combiner-stage">
            <div class="combiner-result">${glyph}</div>
            <div style="font-size:20px;font-weight:700;color:var(--ink)">"${escapeHtml(sound)}"</div>
            <div class="combiner-equation">
              ${consonant.char} (${consonant.sound}) + ${escapeHtml(pillam.name)}
            </div>
            <p style="font-size:13px;color:var(--ink-muted);margin:8px 0 12px">${escapeHtml(pillam.desc)}</p>
            <button class="btn btn-primary" style="padding:7px 14px;font-size:13px" data-speak-glyph="${glyph}" data-speak-phonetic="${escapeHtml(sound)}" type="button">
              🔊 Hear Syllable
            </button>
          </div>

          <div style="background:var(--bg);padding:12px;border-radius:12px;font-size:13.5px;margin-bottom:14px">
            <strong>Memory Trick for ${consonant.char}:</strong> ${escapeHtml(consonant.mnemonic)}
            <div style="margin-top:4px;color:var(--emerald)">Example word: <span class="sinhala-text">${escapeHtml(consonant.example)}</span></div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>3. Trace "${glyph}" Here</strong>
            <button class="ghost-btn-sm" id="btn-clear-canvas" type="button">Clear Canvas</button>
          </div>
          <div class="draw-canvas-wrap">
            <div class="draw-ghost">${glyph}</div>
            <canvas id="script-canvas" width="420" height="220"></canvas>
          </div>
        </div>
      </div>
    `
        : `
      <div class="units-grid">
        ${VOWELS.map(
          (v) => `
          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="sinhala-text" style="font-size:44px;font-weight:700;color:var(--emerald)">${v.char}</span>
              <button class="action-chip" data-speak-glyph="${v.char}" data-speak-phonetic="${escapeHtml(v.sound)}" type="button">🔊 Hear</button>
            </div>
            <div style="font-size:18px;font-weight:700;margin-top:4px">Sound: "${escapeHtml(v.sound)}"</div>
            <div style="font-size:13.5px;color:var(--ink-muted);margin-top:4px">${escapeHtml(v.tip)}</div>
            <div style="font-size:13px;color:var(--terracotta);font-weight:600;margin-top:8px">
              Word: <span class="sinhala-text">${escapeHtml(v.example)}</span>
            </div>
          </div>
        `
        ).join('')}
      </div>
    `
    }
  `;
}

function renderPhrasebookView() {
  const all = getAllVisitorItems();
  const q = state.phraseSearch.trim().toLowerCase();

  const filtered = all.filter((item) => {
    if (state.phraseFilter === 'saved' && !state.savedIds.includes(item.id)) return false;
    if (!q) return true;
    return (
      item.english.toLowerCase().includes(q) ||
      item.phonetic.toLowerCase().includes(q) ||
      item.sinhala.toLowerCase().includes(q) ||
      item.spokenNote.toLowerCase().includes(q)
    );
  });

  return `
    <div class="section-head">
      <div>
        <h2>Traveler Pocket Phrasebook</h2>
        <p>Search practical phrases for tuk-tuks, restaurants, trains, and markets.</p>
      </div>
    </div>

    <div class="search-bar-row">
      <input
        id="phrase-search-input"
        class="search-input"
        type="search"
        placeholder="Search spicy, meter, coconut, water..."
        value="${escapeHtml(state.phraseSearch)}"
      />
      <div class="filter-pills">
        <button class="mode-tab ${state.phraseFilter === 'all' ? 'active' : ''}" data-phrase-filter="all" type="button">
          All (${all.length})
        </button>
        <button class="mode-tab ${state.phraseFilter === 'saved' ? 'active' : ''}" data-phrase-filter="saved" type="button">
          ★ Saved (${state.savedIds.length})
        </button>
      </div>
    </div>

    ${
      filtered.length === 0
        ? `<div class="panel-card" style="text-align:center;padding:36px">
            <p style="margin:0;color:var(--ink-muted)">No phrases matched your search.</p>
          </div>`
        : `<div class="lesson-cards-list">${filtered.map(renderPhraseCard).join('')}</div>`
    }
  `;
}

function renderCultureView() {
  return `
    <div class="section-head">
      <div>
        <h2>Culture, History &amp; Quick Grammar</h2>
        <p>The unspoken rules and 60-second patterns that connect Sinhala language and Sri Lankan heritage.</p>
      </div>
    </div>

    <div class="culture-grid">
      ${CULTURE_GUIDES.map(
        (g) => `
        <article class="culture-card">
          <span class="culture-badge">${escapeHtml(g.badge)}</span>
          <h3>${escapeHtml(g.title)}</h3>
          <p style="margin:0;font-size:14px;color:var(--ink-muted)">${escapeHtml(g.summary)}</p>
          ${
            g.points
              ? `<ul class="culture-list">${g.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>`
              : ''
          }
          ${
            g.numbers
              ? `<div class="numbers-grid">
                  ${g.numbers
                    .map(
                      (n) => `
                    <div class="num-tile">
                      <div class="n-dig">${n.num}</div>
                      ${state.showScript ? `<div class="n-si">${n.si}</div>` : ''}
                      <div class="n-ph">${n.ph}</div>
                    </div>
                  `
                    )
                    .join('')}
                </div>`
              : ''
          }
        </article>
      `
      ).join('')}
    </div>
  `;
}

// ==================== CANVAS DRAWING ====================

function initDrawingCanvas(strokeHex = '#0f5132') {
  const canvas = document.getElementById('script-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = strokeHex;

  let drawing = false;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  });

  const endDraw = () => {
    drawing = false;
  };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);

  const clearBtn = document.getElementById('btn-clear-canvas');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
  }
}

// ==================== RENDER & EVENTS ====================

function updateTopbarStats() {
  const xpEl = document.getElementById('xp-count');
  const mEl = document.getElementById('mastered-count');
  const statsPill = document.querySelector('.stats-pill');

  if (state.track === 'diaspora') {
    const shownCoins =
      state.view === 'welcome'
        ? state.shells
        : state.ageGroup === '5-10'
        ? state.kidsCoins
        : state.ageGroup === '11-16'
        ? state.explorerCoins
        : state.shells;
    if (xpEl) xpEl.textContent = String(shownCoins);
    if (statsPill) {
      statsPill.innerHTML = `<span class="xp-badge"><span class="shell-pill-icon">${KAHAVANU_ICON_HTML}</span> <span id="xp-count">${shownCoins}</span> Gold Coins</span>`;
    }
  } else if (statsPill) {
    statsPill.innerHTML = `<span class="xp-badge"><span id="xp-count">${state.xp}</span> XP</span><span class="divider">•</span><span class="mastered-badge"><span id="mastered-count">${state.masteredIds.length}</span> mastered</span>`;
  }
  if (mEl && state.track === 'visitor') mEl.textContent = String(state.masteredIds.length);

  const trackSwitch = document.querySelector('.track-pill-switch');
  if (trackSwitch) {
    trackSwitch.classList.toggle('hidden', state.view === 'welcome');
  }

  document.querySelectorAll('.track-switch-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.track === state.track);
  });

  const banner = document.getElementById('active-track-banner');
  if (banner) {
    if (state.view === 'welcome') {
      banner.textContent = 'Learn Sinhala - The Beautiful Native Language of Sri Lanka!';
    } else {
      banner.textContent =
        state.track === 'diaspora'
          ? "Track: Learn Sinhala - Sri Lanka's native language"
          : `Track: ${TRACKS.visitor.name}`;
    }
  }

  // Adapt nav slots per track
  const navPractice = document.getElementById('nav-slot-practice');
  const nav4 = document.getElementById('nav-slot-4');
  const mnavPractice = document.getElementById('mnav-slot-practice');
  const mnav4 = document.getElementById('mnav-slot-4');

  if (state.track === 'diaspora') {
    if (navPractice) {
      navPractice.textContent = state.ageGroup === '5-10' ? 'Kids Games' : 'Expedition Games';
      navPractice.dataset.nav = 'practice';
    }
    if (nav4) {
      nav4.textContent = 'Lessons';
      nav4.dataset.nav = 'videos';
    }
    if (mnavPractice) {
      mnavPractice.dataset.nav = 'practice';
      mnavPractice.querySelector('.m-icon').textContent = '🎮';
      mnavPractice.querySelector('.m-label').textContent = 'Games';
    }
    if (mnav4) {
      mnav4.dataset.nav = 'videos';
      mnav4.querySelector('.m-icon').textContent = '🎬';
      mnav4.querySelector('.m-label').textContent = 'Lessons';
    }
  } else {
    if (navPractice) {
      navPractice.textContent = 'Practice & Quiz';
      navPractice.dataset.nav = 'practice';
    }
    if (nav4) {
      nav4.textContent = 'Phrasebook';
      nav4.dataset.nav = 'phrasebook';
    }
    if (mnavPractice) {
      mnavPractice.dataset.nav = 'practice';
      mnavPractice.querySelector('.m-icon').textContent = '⚡';
      mnavPractice.querySelector('.m-label').textContent = 'Quiz';
    }
    if (mnav4) {
      mnav4.dataset.nav = 'phrasebook';
      mnav4.querySelector('.m-icon').textContent = '📖';
      mnav4.querySelector('.m-label').textContent = 'Phrases';
    }
  }

  document.querySelectorAll('[data-nav]').forEach((btn) => {
    if (btn.classList.contains('nav-btn') || btn.classList.contains('mobile-nav-btn')) {
      const target = btn.dataset.nav;
      const isLearnSub =
        (state.view === 'lesson' ||
          state.view === 'kids-chapter' ||
          state.view === 'sand-tray' ||
          state.view === 'ruled-paper' ||
          state.view === 'home') &&
        target === 'learn';
      btn.classList.toggle('active', state.view === target || isLearnSub);
    }
  });
}

function renderStatsModalContent() {
  const { current: kidRank, next: nextKidRank } = getKidsRank(state.kidsCoins);
  const { current: expRank, next: nextExpRank } = getExplorerRank(state.explorerCoins);
  const allKidsCards = getAllKidsCards();
  const totalExpDiscoveries = EXPLORER_MAP_LANDMARKS.reduce((s, l) => s + l.discoveries.length, 0);
  const kidPct = nextKidRank
    ? Math.min(100, Math.round(((state.kidsCoins - kidRank.minShells) / (nextKidRank.minShells - kidRank.minShells)) * 100))
    : 100;
  const expPct = nextExpRank
    ? Math.min(100, Math.round(((state.explorerCoins - expRank.minShells) / (nextExpRank.minShells - expRank.minShells)) * 100))
    : 100;
  const activeSec = getActiveCoinSection();
  const activeNext = activeSec === '11-16' ? nextExpRank : nextKidRank;
  const activeSecCoins = activeSec === '11-16' ? state.explorerCoins : state.kidsCoins;
  const activeSecShort = activeSec === '11-16' ? '11–16' : '5–10';

  return `
    <div class="kahavanu-lore-box">
      <img src="UI%20objects/kahavanu-coin.png" alt="Traditional Sri Lankan Ran Kahavanu gold coin" class="kahavanu-lore-coin" />
      <div>
        <div class="kahavanu-lore-kicker">Traditional Sri Lankan Gold Coin</div>
        <h3>About the Gold Coin — “Ran Kahavanu” (<span class="sinhala-text">රන් කහවණු</span>)</h3>
        <p>
          The gold coin here represents a traditional Sri Lankan <strong>“Ran Kahavanu”</strong> (<span class="sinhala-text">රන් කහවණු</span>) from about a thousand years ago, minted by Sri Lankan kings during the ancient Anuradhapura and Polonnaruwa kingdoms. Stamped with a royal figure holding a lotus flower and symbols of prosperity, you earn Gold Coins inside each learning section to unlock its badges!
        </p>
      </div>
    </div>

    <div class="stats-balance-banner">
      <div class="stats-balance-left">
        <img src="UI%20objects/kahavanu-coin.png" alt="" class="stats-balance-coin" />
        <div>
          <div class="stats-balance-label">Total Gold Coins</div>
          <div class="stats-balance-num">${state.shells} Gold Coins</div>
        </div>
      </div>
      <div class="stats-balance-next">
        ${
          activeNext
            ? `<strong>${Math.max(0, activeNext.minShells - activeSecCoins)}</strong> more to Rank ${activeNext.level} (${activeSecShort})`
            : `👑 Max Rank (${activeSecShort})!`
        }
      </div>
    </div>

    <div class="stats-ranks-row">
      <div class="stats-rank-mini">
        <div class="stats-rank-head">
          <img src="${getRankIconUrl(kidRank)}" alt="${escapeHtml(kidRank.title)}" />
          <div>
            <small>Ages 5–10 • Rank ${kidRank.level}/${kidsRanksList.length}</small>
            <strong>${escapeHtml(kidRank.title)}</strong>
            <div class="stats-rank-coins">${state.kidsCoins} Gold Coins earned</div>
          </div>
        </div>
        <div class="stats-mini-bar"><div style="width:${kidPct}%"></div></div>
      </div>

      <div class="stats-rank-mini">
        <div class="stats-rank-head">
          <img src="${getExplorerRankIconUrl(expRank)}" alt="${escapeHtml(expRank.title)}" />
          <div>
            <small>Ages 11–16 • Rank ${expRank.level}/${explorerRanksList.length}</small>
            <strong>${escapeHtml(expRank.title)}</strong>
            <div class="stats-rank-coins">${state.explorerCoins} Gold Coins earned</div>
          </div>
        </div>
        <div class="stats-mini-bar"><div style="width:${expPct}%"></div></div>
      </div>
    </div>

    <div class="stats-metrics-grid">
      <div class="stats-metric-tile">
        <span class="sm-icon">🏖️</span>
        <strong>${state.sandTracedLetters.length}/${SAND_TRAY_LETTERS.length}</strong>
        <span>Sand Tray Letters</span>
      </div>
      <div class="stats-metric-tile">
        <span class="sm-icon">✒️</span>
        <strong>${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length}</strong>
        <span>Ruled Paper Words</span>
      </div>
      <div class="stats-metric-tile">
        <span class="sm-icon">🖼️</span>
        <strong>${state.kidsCollectedIds.length}/${allKidsCards.length}</strong>
        <span>Picture Words</span>
      </div>
      <div class="stats-metric-tile">
        <span class="sm-icon">🗺️</span>
        <strong>${state.explorerDiscoveredIds.length}/${totalExpDiscoveries}</strong>
        <span>Expedition Words</span>
      </div>
      <div class="stats-metric-tile">
        <span class="sm-icon">🚂</span>
        <strong>${state.trainSolvedIds.length}/${CEYLON_TRAIN_STOPS.length}</strong>
        <span>Train Stops Stamped</span>
      </div>
      <div class="stats-metric-tile">
        <span class="sm-icon">🌴</span>
        <strong>${state.masteredIds.length}</strong>
        <span>Visitor Phrases (${state.savedIds.length} saved)</span>
      </div>
    </div>

    <p class="modal-tip" style="margin-top:14px">
      <strong>How to earn more Gold Coins:</strong> Trace letters in the Sand Tray (+10), write words on Ruled Paper (+15), build Sinhala SOV sentences (+15), catch words on the River Raft (+15), rebuild Sri Lanka’s 25 districts in the District Jigsaw (+10/district, +50 bonus), or explore Expedition Games (+20)!
    </p>
  `;
}

function openStatsModal() {
  const modal = document.getElementById('stats-modal');
  const body = document.getElementById('stats-modal-body');
  if (!modal || !body) return;
  body.innerHTML = renderStatsModalContent();
  modal.classList.remove('hidden');
}

const VOICE_TEST_SAMPLES = [
  { si: 'ආයුබෝවන්', label: 'ආයුබෝවන් (Hello / Welcome)' },
  { si: 'බොහොම ස්තූතියි', label: 'බොහොම ස්තූතියි (Thank you very much)' },
  { si: 'මම අඹ කනවා', label: 'මම අඹ කනවා (I eat mango)' },
  { si: 'මට සිංහල ටිකක් පුළුවන්', label: 'මට සිංහල ටිකක් පුළුවන් (I speak a little Sinhala)' }
];

function renderVoiceSettingsModalContent() {
  const info = getAudioEngineInfo();
  const gem = getGeminiTtsSettings();
  const isNeural = info.packEngine === 'neural';
  const voiceFriendly =
    info.packVoice === 'si-LK-ThiliniNeural'
      ? 'Thilini (Sri Lankan Female Neural)'
      : info.packVoice === 'si-LK-SameeraNeural'
      ? 'Sameera (Sri Lankan Male Neural)'
      : info.packVoice;
  const activeEngineLabel = info.geminiActive
    ? `Google Gemini Live TTS (${gem.model} • ${gem.voice})`
    : info.manifestLoaded && isNeural
    ? `Neural AI Sinhala Pack — ${voiceFriendly} (${info.clipCount} clips)`
    : info.manifestLoaded && info.packEngine === 'gemini'
    ? `Ultra-Realistic Google Gemini Audio Pack (${info.clipCount} clips • ${info.packVoice})`
    : info.manifestLoaded && info.packEngine === 'mixed'
    ? `Neural/Gemini (${info.neuralClipCount + info.geminiClipCount}) + Standard (${info.clipCount - info.neuralClipCount - info.geminiClipCount}) Pack`
    : info.manifestLoaded
    ? `Google Sinhala Audio Pack (${info.clipCount} native Sinhala clips)`
    : 'Browser Web Speech Fallback';

  return `
    <div class="voice-status-banner ${info.geminiActive || isNeural ? 'is-gemini' : ''}">
      <div>
        <div class="voice-status-kicker">Active Pronunciation Engine</div>
        <strong>${escapeHtml(activeEngineLabel)}</strong>
        <p>
          ${
            info.geminiActive
              ? 'Speaking live with Google Gemini TTS across the entire app, with the bundled Neural Sinhala pack as instant fallback.'
              : isNeural
              ? 'Every letter, word, phrase, and sentence plays studio-quality Sri Lankan Neural AI Sinhala speech (Thilini) — 100% free with zero API key needed on all phones &amp; browsers!'
              : 'Every word, letter, phrase, and sentence plays authentic native Sinhala speech directly — works on all phones &amp; browsers with zero setup!'
          }
        </p>
      </div>
    </div>

    <div class="voice-compare-card">
      <div class="voice-compare-head">
        <strong>🎧 Voice Preview &amp; Speed Test</strong>
        <span>Listen to the bundled Neural Sinhala voice (or compare with optional Gemini Live TTS)</span>
      </div>
      <label class="voice-field" style="margin-bottom:10px">
        <span>Sample Sinhala Phrase</span>
        <select id="voice-test-phrase">
          ${VOICE_TEST_SAMPLES.map(
            (s) => `<option value="${escapeHtml(s.si)}">${escapeHtml(s.label)}</option>`
          ).join('')}
        </select>
      </label>
      <div class="voice-compare-btns">
        <button class="btn btn-warm btn-compact" id="btn-voice-test-gemini" type="button">
          ✨ Test Gemini Live
        </button>
        <button class="btn btn-primary btn-compact" id="btn-voice-make-default" type="button">
          ✅ Set Gemini as Default
        </button>
        <button class="btn btn-outline btn-compact" id="btn-voice-test-pack" type="button">
          🔊 Bundled Pack
        </button>
        <button class="ghost-btn-sm" id="btn-voice-test-slow" type="button">
          🐢 Slow
        </button>
      </div>
      <div id="voice-test-status" class="voice-test-status hidden" role="status" aria-live="polite"></div>
    </div>

    <div class="voice-form-card">
      <div class="voice-form-head">
        <h3>✨ Ultra-Realistic Google Gemini TTS (Free Tier)</h3>
        <p>
          1. Get a free API key at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>
          (or try voices first in the free <a href="https://aistudio.google.com/generate-speech" target="_blank" rel="noopener">Google AI Studio Speech Playground</a>).<br />
          2. Paste your key below and click <strong>✨ Ultra-Realistic Gemini TTS</strong> above to hear it live! Your key stays strictly in your browser’s <code>localStorage</code>.
        </p>
      </div>

      <label class="voice-toggle-row">
        <input type="checkbox" id="voice-gemini-enabled" ${gem.enabled ? 'checked' : ''} />
        <span>Use Ultra-Realistic Google Gemini TTS for all pronunciations in this browser</span>
      </label>

      <div class="voice-form-grid">
        <label class="voice-field">
          <span>Google AI Studio API Key (<code>AQ.…</code> or <code>AIza…</code>)</span>
          <div class="voice-key-input-wrap">
            <input
              type="password"
              id="voice-gemini-key"
              value="${escapeHtml(gem.apiKey)}"
              placeholder="AQ.Ab8RN6... or AIzaSy..."
              autocomplete="off"
              spellcheck="false"
            />
            <button
              class="ghost-btn-sm voice-key-eye"
              id="btn-voice-toggle-key-vis"
              type="button"
              title="Show or hide API key"
            >
              👁 Show
            </button>
          </div>
        </label>

        <label class="voice-field">
          <span>Gemini TTS Model</span>
          <select id="voice-gemini-model">
            ${GEMINI_TTS_MODELS.map(
              (m) => `<option value="${escapeHtml(m.id)}" ${gem.model === m.id ? 'selected' : ''}>${escapeHtml(m.label)}</option>`
            ).join('')}
          </select>
        </label>

        <label class="voice-field">
          <span>Voice Style</span>
          <select id="voice-gemini-voice">
            ${GEMINI_TTS_VOICES.map(
              (v) => `<option value="${escapeHtml(v.id)}" ${gem.voice === v.id ? 'selected' : ''}>${escapeHtml(v.label)}</option>`
            ).join('')}
          </select>
        </label>
      </div>

      <div class="voice-form-actions">
        <button class="btn btn-primary btn-compact" id="btn-voice-save" type="button">💾 Save &amp; Activate</button>
        ${
          gem.apiKey
            ? `<button class="ghost-btn-sm" id="btn-voice-clear-key" type="button">Clear Saved Key</button>`
            : ''
        }
      </div>
    </div>

    <div class="voice-cli-box">
      <strong>💡 Upgrade All ${info.clipCount || 469} Static Clips for GitHub Pages Visitors:</strong>
      Run once locally (your key is never committed to GitHub):<br />
      <code>$env:GEMINI_API_KEY="AQ...."; python scripts/generate_sinhala_audio.py --engine gemini --voice Aoede</code>
    </div>
  `;
}

async function openVoiceSettingsModal() {
  await loadAudioManifest();
  const modal = document.getElementById('voice-modal');
  const body = document.getElementById('voice-modal-body');
  if (!modal || !body) return;
  body.innerHTML = renderVoiceSettingsModalContent();
  modal.classList.remove('hidden');
}

function attachSovDnD() {
  return initSovSentenceBuilderDnD({
    onDropBankToSlot: (bankIdx, targetSlot) => {
      if (session.sov.checked === true) return;
      // Remove bankIdx if already in another slot, then place into targetSlot
      session.sov.slots = session.sov.slots.map((v) => (v === bankIdx ? null : v));
      session.sov.slots[targetSlot] = bankIdx;
      session.sov.checked = null;
      session.sov.feedbackType = null;
      session.sov.justEarned = false;
      const tok = session.sov.bank[bankIdx];
      if (tok) handleListenText({ sinhala: tok.si, phonetic: tok.ph });
      render();
    },
    onSwapSlots: (fromSlot, toSlot) => {
      if (session.sov.checked === true) return;
      const tmp = session.sov.slots[fromSlot];
      session.sov.slots[fromSlot] = session.sov.slots[toSlot];
      session.sov.slots[toSlot] = tmp;
      session.sov.checked = null;
      session.sov.feedbackType = null;
      session.sov.justEarned = false;
      render();
    }
  });
}

function render() {
  stopPlayback();
  stopSandTrayEngine();
  updateTopbarStats();

  const main = document.getElementById('main-content');
  if (!main) return;

  if (state.view === 'welcome') {
    main.innerHTML = renderWelcomeHome();
  } else if (state.view === 'learn' || state.view === 'home') {
    if (state.track === 'diaspora') {
      if (state.ageGroup === '5-10') main.innerHTML = renderKidsHome();
      else main.innerHTML = renderAbroadOlderHome(state.ageGroup);
    } else {
      main.innerHTML = renderVisitorHome();
    }
  } else if (state.view === 'sand-tray') {
    main.innerHTML = renderSandTrayView();
    initSandTrayCanvas();
  } else if (state.view === 'ruled-paper') {
    main.innerHTML = renderRuledPaperView();
    initRuledPaperCanvas();
  } else if (state.view === 'kids-chapter') {
    main.innerHTML = renderKidsChapterView();
  } else if (state.view === 'lesson') {
    main.innerHTML = renderLessonView();
  } else if (state.view === 'practice') {
    if (state.track === 'diaspora') {
      if (state.ageGroup === '5-10') {
        main.innerHTML = renderKidsGamesView();
        if (state.kidsGameMode === 'word-express') {
          sandTrayCleanup = initWordExpressBridge();
        } else if (state.kidsGameMode === 'river-catch') {
          const curRank = getKidsRank(state.kidsCoins).current;
          sandTrayCleanup = initRiverRaftGame({
            state,
            rankIconUrl: getRankIconUrl(curRank),
            onWordSolved: (w) => {
              awardXp(15, 15, '5-10');
              showToast(`🪙 +15 Gold Coins for catching ${w.word}!`);
            },
            onSpeakWord: (w) => handleListenText({ sinhala: w.word, phonetic: w.phonetic })
          });
        } else if (state.kidsGameMode === 'color-trace') {
          initDrawingCanvas(state.traceColor);
        }
      } else {
        main.innerHTML = renderExplorerGamesView();
        if (state.explorerGameMode === 'district-puzzle') {
          sandTrayCleanup = initDistrictPuzzleBridge(state.ageGroup === '17+' ? '17+' : '11-16');
        } else if (state.explorerGameMode === 'ceylon-train') {
          const curStop = CEYLON_TRAIN_STOPS[state.trainStopIndex % CEYLON_TRAIN_STOPS.length];
          sandTrayCleanup = initCeylonTrainCanvas(curStop.scenery, session.trainBoost);
          session.trainBoost = false;
        }
      }
    } else {
      main.innerHTML = renderVisitorPracticeView();
    }
  } else if (state.view === 'videos') {
    main.innerHTML = renderVideosLibraryView();
  } else if (state.view === 'script') {
    main.innerHTML = renderScriptLabView();
    const curScriptTab = state.scriptTab || 'trace-letters';
    if (curScriptTab === 'trace-letters') {
      const tier = state.ageGroup === '5-10' ? '5-10' : state.ageGroup === '17+' ? '17+' : '11-16';
      sandTrayCleanup = initRuledTraceGame({
        state,
        onLetterMastered: (letterObj, accuracy) => {
          if (!Array.isArray(state.ruledTraceMastered)) state.ruledTraceMastered = [];
          const isNew = !state.ruledTraceMastered.includes(letterObj.id);
          if (isNew) {
            state.ruledTraceMastered.push(letterObj.id);
            awardXp(15, 15, tier);
            showToast(`🪙 +15 Gold Coins for mastering ${letterObj.letter} (${accuracy}%)!`);
            const doneCountEl = document.querySelector('.rtrace-stat-pill strong');
            if (doneCountEl) doneCountEl.textContent = `${state.ruledTraceMastered.length}/${RULED_TRACE_LETTERS.length}`;
          } else {
            saveState();
          }
          return isNew;
        },
        onSelectIndex: (nextIdx) => {
          state.ruledTraceIndex = nextIdx;
          saveState();
          render();
        }
      });
    } else if (curScriptTab === 'sand-tray') {
      initSandTrayCanvas();
    } else if (curScriptTab === 'ruled-words') {
      initRuledPaperCanvas();
    } else if (curScriptTab === 'sentence-builder') {
      sandTrayCleanup = attachSovDnD();
    } else if (curScriptTab === 'combiner') {
      initDrawingCanvas('#0f5132');
    }
  } else if (state.view === 'phrasebook') {
    main.innerHTML = renderPhrasebookView();
    const input = document.getElementById('phrase-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        state.phraseSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const fresh = document.getElementById('phrase-search-input');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }
  } else if (state.view === 'culture') {
    main.innerHTML = renderCultureView();
  }
}

function bindGlobalEvents() {
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      state.view = navBtn.dataset.nav;
      render();
      window.scrollTo(0, 0);
      return;
    }

    const enterTrackBtn = e.target.closest('[data-enter-track]');
    if (enterTrackBtn) {
      const nextTrack = enterTrackBtn.dataset.enterTrack;
      state.track = nextTrack;
      state.view = 'learn';
      saveState();
      showToast(`Entered ${nextTrack === 'diaspora' ? 'Learner' : 'Visitor'} track`);
      render();
      window.scrollTo(0, 0);
      return;
    }

    const trackBtn = e.target.closest('[data-track]');
    if (trackBtn) {
      const nextTrack = trackBtn.dataset.track;
      const changed = state.track !== nextTrack;
      state.track = nextTrack;
      state.view = 'learn';
      saveState();
      if (changed) {
        showToast(`Switched to ${nextTrack === 'diaspora' ? 'Learner' : 'Visitor'} track`);
      }
      render();
      window.scrollTo(0, 0);
      return;
    }

    // Age group selector (Learner track)
    const ageBtn = e.target.closest('[data-pick-age]');
    if (ageBtn) {
      state.ageGroup = ageBtn.dataset.pickAge;
      session.sov.roleHints = null;
      session.sov.bankForId = null;
      if (state.ageGroup === '17+') {
        state.explorerGameMode = 'district-puzzle';
      }
      state.view = 'learn';
      saveState();
      const label = AGE_GROUPS.find((a) => a.id === state.ageGroup)?.label || state.ageGroup;
      showToast(`Age group set to ${label}`);
      render();
      return;
    }

    // Direct launch into the 25-District Sri Lanka Jigsaw Puzzle (11-16 & 17+)
    const openPuzzleBtn = e.target.closest('[data-open-district-puzzle]');
    if (openPuzzleBtn) {
      const tier = openPuzzleBtn.dataset.openDistrictPuzzle === '17+' ? '17+' : '11-16';
      state.track = 'diaspora';
      state.ageGroup = tier;
      state.explorerGameMode = 'district-puzzle';
      state.view = 'practice';
      saveState();
      render();
      window.scrollTo(0, 0);
      return;
    }

    // Open Script Lab directly on a specific tab (trace-letters | combiner | sand-tray | ruled-words | vowels)
    const openScriptLabBtn = e.target.closest('[data-open-script-lab]');
    if (openScriptLabBtn) {
      state.view = 'script';
      state.scriptTab = openScriptLabBtn.dataset.openScriptLab || 'trace-letters';
      saveState();
      render();
      window.scrollTo(0, 0);
      return;
    }

    // Kids sand tray (වැලිපිල්ල) navigation & controls — opens inside unified Script Lab
    if (e.target.closest('[data-open-sand-tray]')) {
      state.view = 'script';
      state.scriptTab = 'sand-tray';
      saveState();
      render();
      window.scrollTo(0, 0);
      return;
    }

    const sandLetterBtn = e.target.closest('[data-sand-letter]');
    if (sandLetterBtn) {
      state.sandLetterIndex = Number(sandLetterBtn.dataset.sandLetter);
      render();
      return;
    }

    if (e.target.closest('[data-sand-next]')) {
      state.sandLetterIndex = (state.sandLetterIndex + 1) % SAND_TRAY_LETTERS.length;
      render();
      return;
    }

    if (e.target.closest('[data-sand-toggle-guide]')) {
      state.sandShowGuide = !state.sandShowGuide;
      render();
      return;
    }

    if (e.target.closest('[data-sand-toggle-sound]')) {
      state.sandSoundOn = !state.sandSoundOn;
      if (!state.sandSoundOn) stopSandScratch();
      render();
      return;
    }

    // Ruled Paper Words (රූල් කොළය) navigation — opens inside unified Script Lab
    if (e.target.closest('[data-open-ruled-paper]')) {
      state.view = 'script';
      state.scriptTab = 'ruled-words';
      saveState();
      render();
      window.scrollTo(0, 0);
      return;
    }

    if (e.target.closest('[data-paper-spin]')) {
      spinPaperWordReel();
      return;
    }

    const paperWordBtn = e.target.closest('[data-paper-word]');
    if (paperWordBtn) {
      if (paperReelRaf) {
        cancelAnimationFrame(paperReelRaf);
        paperReelRaf = null;
        paperReelSpinning = false;
      }
      state.paperWordIndex = Number(paperWordBtn.dataset.paperWord);
      render();
      return;
    }

    if (e.target.closest('[data-paper-next]')) {
      if (paperReelRaf) {
        cancelAnimationFrame(paperReelRaf);
        paperReelRaf = null;
        paperReelSpinning = false;
      }
      state.paperWordIndex = (state.paperWordIndex + 1) % RULED_PAPER_WORDS.length;
      render();
      return;
    }

    if (e.target.closest('[data-paper-toggle-color-match]')) {
      state.paperColorMatch = !state.paperColorMatch;
      if (!state.paperColorMatch) {
        state.paperPenColorId = 'blue';
      }
      saveState();
      showToast(
        state.paperColorMatch
          ? '🎨 Color Matching On — match each letter’s ink color!'
          : '✒️ Color Matching Off — writing in Royal Blue ink only'
      );
      render();
      return;
    }

    const pickPenBtn = e.target.closest('[data-pick-pen-color]');
    if (pickPenBtn) {
      const colId = state.paperColorMatch ? pickPenBtn.dataset.pickPenColor : 'blue';
      state.paperPenColorId = colId;
      const col = getInkColor(colId);
      document.querySelectorAll('.pen-color-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.pickPenColor === colId);
      });
      const activeNameEl = document.getElementById('active-pen-name');
      if (activeNameEl) {
        activeNameEl.textContent = col.name;
        activeNameEl.style.color = col.hex;
      }
      return;
    }

    // Kids history chapter navigation
    const openChapter = e.target.closest('[data-open-chapter]');
    if (openChapter) {
      state.activeChapterId = openChapter.dataset.openChapter;
      state.view = 'kids-chapter';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      return;
    }

    const kidHear = e.target.closest('[data-kid-hear]');
    if (kidHear) {
      const card = getAllKidsCards().find((c) => c.id === kidHear.dataset.kidHear);
      if (card) handleListenText({ sinhala: card.word, phonetic: card.phonetic, syllables: card.syllables });
      return;
    }

    const kidCollect = e.target.closest('[data-kid-collect]');
    if (kidCollect) {
      const id = kidCollect.dataset.kidCollect;
      if (!state.kidsCollectedIds.includes(id)) {
        state.kidsCollectedIds.push(id);
        awardXp(5, 5, '5-10');
        showToast('🪙 Gold Coins collected! +5 Gold Coins');
        render();
      }
      return;
    }

    // Games age-tier switcher (inside Games view)
    const gamesAgeBtn = e.target.closest('[data-games-age]');
    if (gamesAgeBtn) {
      state.ageGroup = gamesAgeBtn.dataset.gamesAge;
      state.track = 'diaspora';
      session.sov.roleHints = null;
      session.sov.bankForId = null;
      if (state.ageGroup === '17+') {
        state.explorerGameMode = 'district-puzzle';
      }
      saveState();
      render();
      return;
    }

    // All-Ages Interactive SOV Sentence Builder controls
    if (e.target.closest('[data-sov-toggle-guide]')) {
      session.sov.showGuide = session.sov.showGuide === false;
      render();
      return;
    }

    if (e.target.closest('[data-sov-flip-demo]')) {
      session.sov.demoMode = session.sov.demoMode === 'sov' ? 'svo' : 'sov';
      render();
      return;
    }

    if (e.target.closest('[data-sov-toggle-hints]')) {
      const tier = SOV_BUILDER_DECKS[state.ageGroup] ? state.ageGroup : '5-10';
      const cur = typeof session.sov.roleHints === 'boolean' ? session.sov.roleHints : tier === '5-10';
      session.sov.roleHints = !cur;
      render();
      return;
    }

    const sovJump = e.target.closest('[data-sov-jump]');
    if (sovJump) {
      const tier = SOV_BUILDER_DECKS[state.ageGroup] ? state.ageGroup : '5-10';
      session.sov.indexByTier[tier] = Number(sovJump.dataset.sovJump);
      session.sov.bankForId = null;
      session.sov.justEarned = false;
      render();
      return;
    }

    const sovPickBank = e.target.closest('[data-sov-pick-bank]');
    if (sovPickBank && session.sov.checked !== true) {
      const bIdx = Number(sovPickBank.dataset.sovPickBank);
      const emptyIdx = session.sov.slots.indexOf(null);
      if (emptyIdx !== -1 && !session.sov.slots.includes(bIdx)) {
        session.sov.slots[emptyIdx] = bIdx;
        session.sov.checked = null;
        session.sov.feedbackType = null;
        session.sov.justEarned = false;
        const tok = session.sov.bank[bIdx];
        if (tok) handleListenText({ sinhala: tok.si, phonetic: tok.ph });
        render();
      }
      return;
    }

    const sovRemSlot = e.target.closest('[data-sov-remove-slot]');
    if (sovRemSlot && session.sov.checked !== true) {
      const sIdx = Number(sovRemSlot.dataset.sovRemoveSlot);
      session.sov.slots[sIdx] = null;
      session.sov.checked = null;
      session.sov.feedbackType = null;
      session.sov.justEarned = false;
      render();
      return;
    }

    if (e.target.closest('[data-sov-clear]')) {
      session.sov.slots = [null, null, null];
      session.sov.checked = null;
      session.sov.feedbackType = null;
      session.sov.justEarned = false;
      render();
      return;
    }

    if (e.target.closest('[data-sov-swap-ov]')) {
      if (session.sov.checked !== true) {
        const tmp = session.sov.slots[1];
        session.sov.slots[1] = session.sov.slots[2];
        session.sov.slots[2] = tmp;
        session.sov.checked = null;
        session.sov.feedbackType = null;
        session.sov.justEarned = false;
        render();
      }
      return;
    }

    if (e.target.closest('[data-sov-check]')) {
      const tier = SOV_BUILDER_DECKS[state.ageGroup] ? state.ageGroup : '5-10';
      const deck = SOV_BUILDER_DECKS[tier];
      const idx = (session.sov.indexByTier[tier] || 0) % deck.length;
      const item = deck[idx];
      const placed = session.sov.slots.map((bIdx) => (bIdx !== null ? session.sov.bank[bIdx] : null));
      if (placed.some((t) => !t)) return;

      const [t0, t1, t2] = placed;
      const [expS, expO, expV] = item.tokens;
      const isExact = t0.si === expS.si && t1.si === expO.si && t2.si === expV.si;
      const isSvoOrder = t0.si === expS.si && t1.si === expV.si && t2.si === expO.si;

      if (isExact) {
        session.sov.checked = true;
        session.sov.feedbackType = 'ok';
        if (!Array.isArray(state.sovSolvedIds)) state.sovSolvedIds = [];
        if (!state.sovSolvedIds.includes(item.id)) {
          state.sovSolvedIds.push(item.id);
          session.sov.justEarned = true;
          awardXp(15, 15, tier);
          showToast(`🧱 Niyamai! +15 Gold Coins!`);
        } else {
          session.sov.justEarned = false;
          showToast(`🧱 Spot-on SOV! ${item.sinhalaFull}`);
        }
        playDiscoveryChime();
        handleListenText({ sinhala: item.sinhalaFull, phonetic: item.phoneticFull });
      } else if (isSvoOrder) {
        session.sov.checked = false;
        session.sov.feedbackType = 'svo-order';
        session.sov.justEarned = false;
      } else {
        session.sov.checked = false;
        session.sov.feedbackType = 'wrong';
        session.sov.justEarned = false;
      }
      render();
      return;
    }

    if (e.target.closest('[data-sov-next]')) {
      const tier = SOV_BUILDER_DECKS[state.ageGroup] ? state.ageGroup : '5-10';
      const deck = SOV_BUILDER_DECKS[tier];
      session.sov.indexByTier[tier] = ((session.sov.indexByTier[tier] || 0) + 1) % deck.length;
      session.sov.bankForId = null;
      session.sov.justEarned = false;
      render();
      return;
    }

    // 11-16 Explorer Games: mode switcher + Island Expedition Map + Ceylon Express Train
    const expModeBtn = e.target.closest('[data-explorer-game-mode]');
    if (expModeBtn) {
      state.explorerGameMode = expModeBtn.dataset.explorerGameMode;
      render();
      return;
    }

    const expLandmark = e.target.closest('[data-exp-select-landmark]');
    if (expLandmark) {
      state.explorerLandmarkId = expLandmark.dataset.expSelectLandmark;
      session.expDiscIndex = 0;
      session.expTileBankForId = null;
      session.expChosenIndices = [];
      session.expChecked = null;
      render();
      return;
    }

    const expDiscTab = e.target.closest('[data-exp-disc-idx]');
    if (expDiscTab) {
      session.expDiscIndex = Number(expDiscTab.dataset.expDiscIdx);
      session.expTileBankForId = null;
      session.expChosenIndices = [];
      session.expChecked = null;
      render();
      return;
    }

    const expTileAdd = e.target.closest('[data-exp-tile-add]');
    if (expTileAdd && session.expChecked !== true) {
      session.expChecked = null;
      session.expChosenIndices.push(Number(expTileAdd.dataset.expTileAdd));
      render();
      return;
    }

    const expTileRem = e.target.closest('[data-exp-tile-remove]');
    if (expTileRem && session.expChecked !== true) {
      session.expChecked = null;
      session.expChosenIndices.splice(Number(expTileRem.dataset.expTileRemove), 1);
      render();
      return;
    }

    if (e.target.closest('[data-exp-clear]')) {
      session.expChosenIndices = [];
      session.expChecked = null;
      render();
      return;
    }

    if (e.target.closest('[data-exp-check]')) {
      const lm =
        EXPLORER_MAP_LANDMARKS.find((l) => l.id === state.explorerLandmarkId) || EXPLORER_MAP_LANDMARKS[0];
      const disc = lm.discoveries[session.expDiscIndex % lm.discoveries.length];
      const attempt = session.expChosenIndices.map((i) => session.expTileBank[i]).join('');
      const expected = disc.tiles.join('');
      session.expChecked = attempt === expected;
      if (session.expChecked) {
        playDiscoveryChime();
        if (!state.explorerDiscoveredIds.includes(disc.id)) {
          state.explorerDiscoveredIds.push(disc.id);
          awardXp(20, 20, '11-16');
          showToast(`🧭 Discovered ${disc.word}! +20 Gold Coins`);
        } else {
          showToast(`🧭 Spot-on! ${disc.word} (${disc.english})`);
        }
        handleListenText({ sinhala: disc.word, phonetic: disc.phonetic });
      }
      render();
      return;
    }

    if (e.target.closest('[data-exp-next-clue]')) {
      const lmIdx = EXPLORER_MAP_LANDMARKS.findIndex((l) => l.id === state.explorerLandmarkId);
      const lm = EXPLORER_MAP_LANDMARKS[lmIdx >= 0 ? lmIdx : 0];
      if (session.expDiscIndex + 1 < lm.discoveries.length) {
        session.expDiscIndex += 1;
      } else {
        const nextLm = EXPLORER_MAP_LANDMARKS[((lmIdx >= 0 ? lmIdx : 0) + 1) % EXPLORER_MAP_LANDMARKS.length];
        state.explorerLandmarkId = nextLm.id;
        session.expDiscIndex = 0;
      }
      session.expTileBankForId = null;
      session.expChosenIndices = [];
      session.expChecked = null;
      render();
      return;
    }

    const trainStopBtn = e.target.closest('[data-train-stop]');
    if (trainStopBtn) {
      state.trainStopIndex = Number(trainStopBtn.dataset.trainStop);
      session.trainTileBankForId = null;
      session.trainChosenIndices = [];
      session.trainChecked = null;
      render();
      return;
    }

    const trainTileAdd = e.target.closest('[data-train-tile-add]');
    if (trainTileAdd && session.trainChecked !== true) {
      session.trainChecked = null;
      session.trainChosenIndices.push(Number(trainTileAdd.dataset.trainTileAdd));
      render();
      return;
    }

    const trainTileRem = e.target.closest('[data-train-tile-remove]');
    if (trainTileRem && session.trainChecked !== true) {
      session.trainChecked = null;
      session.trainChosenIndices.splice(Number(trainTileRem.dataset.trainTileRemove), 1);
      render();
      return;
    }

    if (e.target.closest('[data-train-clear]')) {
      session.trainChosenIndices = [];
      session.trainChecked = null;
      render();
      return;
    }

    if (e.target.closest('[data-train-check]')) {
      const stop = CEYLON_TRAIN_STOPS[state.trainStopIndex % CEYLON_TRAIN_STOPS.length];
      const attempt = session.trainChosenIndices.map((i) => session.trainTileBank[i]).join('');
      const expected = stop.tiles.join('');
      session.trainChecked = attempt === expected;
      if (session.trainChecked) {
        playTrainWhistle();
        session.trainBoost = true;
        if (!state.trainSolvedIds.includes(stop.id)) {
          state.trainSolvedIds.push(stop.id);
          awardXp(20, 20, '11-16');
          showToast(`🚂 All Aboard! +20 Gold Coins at ${stop.station}!`);
        } else {
          showToast(`🚂 Spot-on! ${stop.word} (${stop.english})`);
        }
        handleListenText({ sinhala: stop.word, phonetic: stop.phonetic });
      }
      render();
      return;
    }

    if (e.target.closest('[data-train-next-stop]')) {
      state.trainStopIndex = (state.trainStopIndex + 1) % CEYLON_TRAIN_STOPS.length;
      session.trainTileBankForId = null;
      session.trainChosenIndices = [];
      session.trainChecked = null;
      session.trainBoost = true;
      render();
      return;
    }

    // Trace on Ruled Paper letter picker
    const rtraceBtn = e.target.closest('[data-rtrace-idx]');
    if (rtraceBtn) {
      state.ruledTraceIndex = Number(rtraceBtn.dataset.rtraceIdx) || 0;
      saveState();
      render();
      return;
    }

    // Kids games
    const kidMode = e.target.closest('[data-kid-game-mode]');
    if (kidMode) {
      state.kidsGameMode = kidMode.dataset.kidGameMode;
      render();
      return;
    }

    const kidMatchPick = e.target.closest('[data-kid-match-pick]');
    if (kidMatchPick && session.kidMatchPicked === null) {
      const all = getAllKidsCards();
      const target = all[session.kidMatchIndex % all.length];
      session.kidMatchPicked = kidMatchPick.dataset.kidMatchPick;
      if (session.kidMatchPicked === target.id) {
        awardXp(10, 10, '5-10');
        showToast('🪙 Niyamai! +10 Gold Coins');
      }
      render();
      return;
    }

    if (e.target.closest('[data-kid-match-next]')) {
      session.kidMatchIndex += 1;
      prepareKidMatchQuestion();
      render();
      return;
    }

    const spellAdd = e.target.closest('[data-kid-spell-add]');
    if (spellAdd && session.kidSpellChecked === null) {
      session.kidSpellChosen.push(Number(spellAdd.dataset.kidSpellAdd));
      render();
      return;
    }

    const spellRemove = e.target.closest('[data-kid-spell-remove]');
    if (spellRemove && session.kidSpellChecked === null) {
      session.kidSpellChosen.splice(Number(spellRemove.dataset.kidSpellRemove), 1);
      render();
      return;
    }

    if (e.target.closest('[data-kid-spell-clear]')) {
      session.kidSpellChosen = [];
      session.kidSpellChecked = null;
      render();
      return;
    }

    if (e.target.closest('[data-kid-spell-check]')) {
      const puzzle = KIDS_WORD_PUZZLES[session.kidSpellIndex % KIDS_WORD_PUZZLES.length];
      const attempt = session.kidSpellChosen.map((i) => session.kidSpellTiles[i]).join('');
      session.kidSpellChecked = attempt === puzzle.word;
      if (session.kidSpellChecked) {
        awardXp(15, 15, '5-10');
        showToast('🪙 Word spelled! +15 Gold Coins');
      }
      render();
      return;
    }

    if (e.target.closest('[data-kid-spell-next]')) {
      session.kidSpellIndex += 1;
      prepareKidSpellPuzzle();
      render();
      return;
    }

    const traceLtr = e.target.closest('[data-pick-trace-letter]');
    if (traceLtr) {
      state.traceLetter = traceLtr.dataset.pickTraceLetter;
      render();
      return;
    }

    const traceCol = e.target.closest('[data-pick-trace-color]');
    if (traceCol) {
      state.traceColor = traceCol.dataset.pickTraceColor;
      render();
      return;
    }

    if (e.target.closest('[data-trace-reward]')) {
      awardXp(5, 5, '5-10');
      showToast('🎨 Great tracing! +5 Gold Coins');
      render();
      return;
    }

    // Teacher Padmini Video Library controls
    const videoFilterBtn = e.target.closest('[data-video-filter]');
    if (videoFilterBtn) {
      state.videoFilterAge = videoFilterBtn.dataset.videoFilter;
      render();
      return;
    }

    const attachVid = e.target.closest('[data-attach-video]');
    if (attachVid) {
      const id = attachVid.dataset.attachVideo;
      const url = window.prompt(
        'Paste a YouTube link or direct .mp4 URL for Teacher Padmini’s lesson:',
        state.customVideos[id] || ''
      );
      if (url !== null) {
        if (url.trim()) {
          state.customVideos[id] = url.trim();
          showToast('Video preview attached locally');
        } else {
          delete state.customVideos[id];
        }
        saveState();
        render();
      }
      return;
    }

    const clearVid = e.target.closest('[data-clear-video]');
    if (clearVid) {
      delete state.customVideos[clearVid.dataset.clearVideo];
      saveState();
      showToast('Restored placeholder card');
      render();
      return;
    }

    // Visitor units & actions
    const openUnit = e.target.closest('[data-open-unit]');
    if (openUnit) {
      state.activeUnitId = openUnit.dataset.openUnit;
      state.view = 'lesson';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      return;
    }

    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      const id = actionBtn.dataset.id;
      const action = actionBtn.dataset.action;
      const item = getAllVisitorItems().find((i) => i.id === id);
      if (!item) return;

      if (action === 'listen' || action === 'slow') {
        const card = actionBtn.closest('[data-item-id]');
        handleListenText({
          sinhala: item.sinhala,
          phonetic: item.phonetic,
          syllables: item.syllables || [],
          slow: action === 'slow',
          containerEl: card
        });
      } else if (action === 'save') {
        const idx = state.savedIds.indexOf(id);
        if (idx === -1) {
          state.savedIds.push(id);
          showToast('Saved to your Phrasebook');
        } else {
          state.savedIds.splice(idx, 1);
          showToast('Removed from Phrasebook');
        }
        saveState();
        render();
      } else if (action === 'master') {
        const idx = state.masteredIds.indexOf(id);
        if (idx === -1) {
          state.masteredIds.push(id);
          awardXp(10);
          showToast('Marked mastered! +10 XP');
        } else {
          state.masteredIds.splice(idx, 1);
          saveState();
        }
        render();
      }
      return;
    }

    // Visitor Practice modes
    const modeBtn = e.target.closest('[data-quiz-mode]');
    if (modeBtn) {
      state.quizMode = modeBtn.dataset.quizMode;
      render();
      return;
    }

    const mcqPick = e.target.closest('[data-mcq-pick]');
    if (mcqPick && session.mcqAnswered === null) {
      const pickedId = mcqPick.dataset.mcqPick;
      const pool = getAllVisitorItems();
      const target = pool[session.mcqIndex % pool.length];
      session.mcqAnswered = pickedId;
      if (pickedId === target.id) awardXp(10);
      render();
      return;
    }

    if (e.target.closest('[data-mcq-next]')) {
      session.mcqIndex += 1;
      prepareMcqQuestion();
      render();
      return;
    }

    if (e.target.closest('[data-flash-flip]')) {
      session.flashFlipped = !session.flashFlipped;
      render();
      return;
    }

    const flashNext = e.target.closest('[data-flash-next]');
    if (flashNext) {
      if (flashNext.dataset.flashNext === '1') awardXp(5);
      session.flashIndex += 1;
      session.flashFlipped = false;
      render();
      return;
    }

    const addTile = e.target.closest('[data-builder-add]');
    if (addTile && session.builderChecked === null) {
      session.builderChosen.push(Number(addTile.dataset.builderAdd));
      render();
      return;
    }

    const removeTile = e.target.closest('[data-builder-remove]');
    if (removeTile && session.builderChecked === null) {
      session.builderChosen.splice(Number(removeTile.dataset.builderRemove), 1);
      render();
      return;
    }

    if (e.target.closest('[data-builder-clear]')) {
      session.builderChosen = [];
      session.builderChecked = null;
      render();
      return;
    }

    if (e.target.closest('[data-builder-hint]')) {
      session.builderShowHint = !session.builderShowHint;
      render();
      return;
    }

    if (e.target.closest('[data-builder-check]')) {
      const trackBuilders = SENTENCE_CHALLENGES.filter((b) => b.track === 'visitor');
      const challenge = trackBuilders[session.builderIndex % trackBuilders.length];
      const attempt = session.builderChosen.map((i) => challenge._shuffled[i].ph.toLowerCase());
      const exact = attempt.join(' ') === challenge.answerOrder.map((w) => w.toLowerCase()).join(' ');
      session.builderChecked = Boolean(exact);
      if (session.builderChecked) awardXp(15);
      render();
      return;
    }

    if (e.target.closest('[data-builder-next]')) {
      session.builderIndex += 1;
      session.builderChosen = [];
      session.builderChecked = null;
      session.builderShowHint = false;
      render();
      return;
    }

    const scPick = e.target.closest('[data-scenario-pick]');
    if (scPick && session.scenarioPicked === null) {
      const idx = Number(scPick.dataset.scenarioPick);
      const trackScenarios = SCENARIOS.filter((s) => s.track === 'visitor');
      const sc = trackScenarios[session.scenarioIndex % trackScenarios.length];
      session.scenarioPicked = idx;
      if (sc.options[idx].correct) awardXp(15);
      render();
      return;
    }

    if (e.target.closest('[data-scenario-next]')) {
      session.scenarioIndex += 1;
      session.scenarioPicked = null;
      render();
      return;
    }

    // Script Lab
    const scriptTabBtn = e.target.closest('[data-script-tab]');
    if (scriptTabBtn) {
      state.scriptTab = scriptTabBtn.dataset.scriptTab;
      render();
      if (scriptTabBtn.dataset.scrollTop === 'true') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const pickConsonant = e.target.closest('[data-pick-consonant]');
    if (pickConsonant) {
      state.selectedConsonant = pickConsonant.dataset.pickConsonant;
      render();
      return;
    }

    const pickPillam = e.target.closest('[data-pick-pillam]');
    if (pickPillam) {
      state.selectedPillamId = pickPillam.dataset.pickPillam;
      render();
      return;
    }

    const speakGlyph = e.target.closest('[data-speak-glyph]');
    if (speakGlyph) {
      handleListenText({
        sinhala: speakGlyph.dataset.speakGlyph,
        phonetic: speakGlyph.dataset.speakPhonetic || '',
        syllables: []
      });
      return;
    }

    const filterBtn = e.target.closest('[data-phrase-filter]');
    if (filterBtn) {
      state.phraseFilter = filterBtn.dataset.phraseFilter;
      render();
    }
  });

  const toggleScript = document.getElementById('toggle-script');
  const togglePhonetics = document.getElementById('toggle-phonetics');
  if (toggleScript) {
    toggleScript.checked = state.showScript;
    toggleScript.addEventListener('change', (e) => {
      state.showScript = e.target.checked;
      saveState();
      render();
    });
  }
  if (togglePhonetics) {
    togglePhonetics.checked = state.showPhonetics;
    togglePhonetics.addEventListener('change', (e) => {
      state.showPhonetics = e.target.checked;
      saveState();
      render();
    });
  }

  const modal = document.getElementById('pronunciation-modal');
  const openModalBtn = document.getElementById('btn-pronunciation-guide');
  const closeModalBtn = document.getElementById('close-modal');
  if (openModalBtn && modal) {
    openModalBtn.addEventListener('click', () => modal.classList.remove('hidden'));
  }
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }
  const statsModal = document.getElementById('stats-modal');
  const openStatsBtn = document.getElementById('btn-stats-modal');
  const closeStatsBtn = document.getElementById('close-stats-modal');
  if (openStatsBtn && statsModal) {
    openStatsBtn.addEventListener('click', () => openStatsModal());
  }
  if (closeStatsBtn && statsModal) {
    closeStatsBtn.addEventListener('click', () => statsModal.classList.add('hidden'));
  }
  if (statsModal) {
    statsModal.addEventListener('click', (e) => {
      if (e.target === statsModal) statsModal.classList.add('hidden');
    });
  }
  const badgeModal = document.getElementById('badge-unlock-modal');
  const closeBadgeBtn = document.getElementById('close-badge-unlock-modal');
  if (closeBadgeBtn && badgeModal) {
    closeBadgeBtn.addEventListener('click', () => badgeModal.classList.add('hidden'));
  }
  if (badgeModal) {
    badgeModal.addEventListener('click', (e) => {
      if (e.target === badgeModal || e.target.closest('#btn-badge-continue')) {
        badgeModal.classList.add('hidden');
      } else if (e.target.closest('#btn-badge-replay-cheer')) {
        playBadgeUnlockCheer();
      }
    });
  }
  const voiceModal = document.getElementById('voice-modal');
  const openVoiceBtn = document.getElementById('btn-voice-settings');
  const closeVoiceBtn = document.getElementById('close-voice-modal');
  if (openVoiceBtn && voiceModal) {
    openVoiceBtn.addEventListener('click', () => openVoiceSettingsModal());
  }
  if (closeVoiceBtn && voiceModal) {
    closeVoiceBtn.addEventListener('click', () => voiceModal.classList.add('hidden'));
  }
  if (voiceModal) {
    const setVoiceTestStatus = (kind, text) => {
      const el = document.getElementById('voice-test-status');
      if (!el) return;
      el.className = `voice-test-status ${kind}`;
      el.textContent = text;
    };

    const readVoiceForm = () => ({
      enabled: Boolean(document.getElementById('voice-gemini-enabled')?.checked),
      apiKey: String(document.getElementById('voice-gemini-key')?.value || '').trim(),
      model: String(document.getElementById('voice-gemini-model')?.value || 'gemini-3.8-flash-tts'),
      voice: String(document.getElementById('voice-gemini-voice')?.value || 'Aoede')
    });

    voiceModal.addEventListener('click', async (e) => {
      if (e.target === voiceModal) {
        voiceModal.classList.add('hidden');
      } else if (e.target.closest('#btn-voice-toggle-key-vis')) {
        const input = document.getElementById('voice-gemini-key');
        const btn = document.getElementById('btn-voice-toggle-key-vis');
        if (input && btn) {
          const showing = input.type === 'text';
          input.type = showing ? 'password' : 'text';
          btn.textContent = showing ? '👁 Show' : '🙈 Hide';
        }
      } else if (e.target.closest('#btn-voice-test-pack')) {
        const phrase = document.getElementById('voice-test-phrase')?.value || 'ආයුබෝවන්';
        setVoiceTestStatus('info', `🔊 Playing Neural Sinhala (Thilini): “${phrase}”…`);
        try {
          const res = await testPlayPackClip(phrase, false);
          const label = res.engine === 'neural' ? 'Neural AI Sinhala (Thilini)' : 'Bundled Sinhala Pack';
          setVoiceTestStatus('ok', `✓ Played ${label} for “${phrase}”.`);
        } catch (err) {
          setVoiceTestStatus('err', `Could not play clip: ${err.message}`);
        }
      } else if (e.target.closest('#btn-voice-test-gemini')) {
        const phrase = document.getElementById('voice-test-phrase')?.value || 'ආයුබෝවන්';
        const form = readVoiceForm();
        if (!form.apiKey) {
          setVoiceTestStatus('err', 'Paste a free Google AI Studio API key below first (get one free at aistudio.google.com/apikey).');
          document.getElementById('voice-gemini-key')?.focus();
          return;
        }
        setVoiceTestStatus('info', `⏳ Synthesizing “${phrase}” with ${form.model} (${form.voice})…`);
        try {
          const res = await testPlayGeminiTts(phrase, form, false);
          if (!res?.cancelled) {
            setVoiceTestStatus(
              'ok',
              `✨ Played Ultra-Realistic Gemini TTS (${res.usedModel} • ${form.voice}${res.cached ? ' • cached' : ''})!`
            );
          }
        } catch (err) {
          setVoiceTestStatus('err', `Gemini TTS error: ${err.message}`);
        }
      } else if (e.target.closest('#btn-voice-test-slow')) {
        const phrase = document.getElementById('voice-test-phrase')?.value || 'ආයුබෝවන්';
        const form = readVoiceForm();
        if (form.enabled && form.apiKey) {
          setVoiceTestStatus('info', `🐢 Playing slow Gemini TTS for “${phrase}”…`);
          try {
            const res = await testPlayGeminiTts(phrase, form, true);
            if (!res?.cancelled) setVoiceTestStatus('ok', `✓ Played slow Gemini TTS (${res.usedModel}).`);
          } catch (err) {
            setVoiceTestStatus('err', `Gemini TTS error: ${err.message}`);
          }
        } else {
          setVoiceTestStatus('info', `🐢 Playing slow Standard Google (gTTS) for “${phrase}”…`);
          try {
            await testPlayPackClip(phrase, true);
            setVoiceTestStatus('ok', `✓ Played slow Standard Google (gTTS).`);
          } catch (err) {
            setVoiceTestStatus('err', `Could not play slow clip: ${err.message}`);
          }
        }
      } else if (e.target.closest('#btn-voice-make-default')) {
        const form = readVoiceForm();
        if (!form.apiKey) {
          setVoiceTestStatus('err', 'Paste your working Google AI Studio API key below first.');
          document.getElementById('voice-gemini-key')?.focus();
          return;
        }
        saveGeminiTtsSettings({ ...form, enabled: true });
        showToast(`✨ Gemini TTS (${form.model} • ${form.voice}) is now your default voice!`);
        openVoiceSettingsModal();
      } else if (e.target.closest('#btn-voice-save')) {
        const form = readVoiceForm();
        const active = form.enabled && Boolean(form.apiKey);
        saveGeminiTtsSettings({ ...form, enabled: active });
        showToast(
          active
            ? `✨ Ultra-Realistic Google Gemini TTS active (${form.voice})`
            : '🎙️ Using bundled Google Sinhala Audio Pack'
        );
        openVoiceSettingsModal();
      } else if (e.target.closest('#btn-voice-clear-key')) {
        saveGeminiTtsSettings({ enabled: false, apiKey: '' });
        showToast('Cleared Gemini API key — using bundled Google Sinhala pack');
        openVoiceSettingsModal();
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (voiceModal) voiceModal.classList.add('hidden');
      if (badgeModal) badgeModal.classList.add('hidden');
      if (statsModal) statsModal.classList.add('hidden');
      if (modal) modal.classList.add('hidden');
    }
  });
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

bindGlobalEvents();
render();
syncKidsRanksFromJson();
syncExplorerRanksFromJson();
