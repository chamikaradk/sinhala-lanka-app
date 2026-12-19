import {
  TRACKS,
  UNITS,
  SENTENCE_CHALLENGES,
  SCENARIOS,
  VOWELS,
  CONSONANTS,
  PILLAM,
  CULTURE_GUIDES
} from './data.js?v=21';
import {
  AGE_GROUPS,
  SHELL_ICON_SVG,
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
  PADMINI_VIDEO_LIBRARY
} from './abroad_data.js?v=25';
import {
  renderRiverRaftShell,
  initRiverRaftGame,
  renderIslandExpeditionView,
  renderCeylonTrainView,
  initCeylonTrainCanvas,
  playTrainWhistle,
  playDiscoveryChime
} from './games.js?v=25';
import {
  speakSinhala,
  findSinhalaVoice,
  stopPlayback,
  startSandScratch,
  updateSandScratch,
  stopSandScratch,
  playSandSmoothSound,
  playSandSuccessChime,
  startPenScratch,
  updatePenScratch,
  stopPenScratch,
  playPaperClearSound
} from './audio.js?v=25';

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
  masteredIds: [],
  kidsCollectedIds: [],
  sandTracedLetters: [],
  sandLetterIndex: 0,
  sandShowGuide: true,
  sandSoundOn: true,
  paperTracedWords: [],
  paperWordIndex: 0,
  paperPenColorId: 'blue',
  paperColorMatch: true,
  paperShowGuide: true,
  paperSoundOn: true,
  savedIds: ['v8', 'v14'],
  quizMode: 'mcq', // visitor: mcq | flashcards | builder | roleplay
  kidsGameMode: 'river-catch', // kids 5-10: river-catch | picture-match | word-spell | color-trace
  explorerGameMode: 'island-expedition', // 11-16: island-expedition | ceylon-train
  riverWordIndex: 0,
  explorerLandmarkId: EXPLORER_MAP_LANDMARKS[0].id,
  explorerDiscoveredIds: [],
  trainStopIndex: 0,
  trainSolvedIds: [],
  scriptTab: 'combiner',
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
  trainBoost: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    const merged = { ...defaultState, ...parsed };
    if (typeof parsed.shells !== 'number' && typeof parsed.stars === 'number') {
      merged.shells = parsed.stars;
    }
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
        masteredIds: state.masteredIds,
        kidsCollectedIds: state.kidsCollectedIds,
        sandTracedLetters: state.sandTracedLetters,
        paperTracedWords: state.paperTracedWords,
        paperColorMatch: state.paperColorMatch,
        explorerDiscoveredIds: state.explorerDiscoveredIds,
        trainSolvedIds: state.trainSolvedIds,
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

function awardXp(amount, shellsAmount = 0) {
  const prevRank =
    state.ageGroup === '11-16' ? getExplorerRank(state.shells).current : getKidsRank(state.shells).current;
  state.xp += amount;
  state.shells += shellsAmount;
  saveState();
  updateTopbarStats();
  if (shellsAmount > 0) {
    const nextRank =
      state.ageGroup === '11-16' ? getExplorerRank(state.shells).current : getKidsRank(state.shells).current;
    if (nextRank.level > prevRank.level) {
      setTimeout(() => {
        showToast(`🎉 Rank Up! Rank ${nextRank.level}: ${nextRank.title}!`);
      }, 900);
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
  const hasVoice = Boolean(findSinhalaVoice());
  if (!hasVoice && !ttsNoticeShown) {
    ttsNoticeShown = true;
    showToast('Speaking phonetic guide (no native Sinhala voice installed on device)');
  }
  const sylEls = containerEl ? containerEl.querySelectorAll('.syl-chip') : [];
  speakSinhala({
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
        <button class="summary-card studio-accent-sand" data-open-sand-tray="1" type="button">
          <div class="summary-card-top">
            <div class="summary-icon" aria-hidden="true">🏖️</div>
            <span class="summary-pill">Sand + Ink Paper</span>
          </div>
          <h3>Practice Letter Writing the Most Fun Way</h3>
          <p>Carve letters in sunlit beach sand with tactile sound effects, then write color-matched words with fountain ink pens.</p>
          <span class="summary-link">Start Writing →</span>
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

        <button class="summary-card studio-accent-script" data-nav="script" type="button">
          <div class="summary-card-top">
            <div class="summary-icon" aria-hidden="true">අ</div>
            <span class="summary-pill">Pillam Lab</span>
          </div>
          <h3>Sinhala Script Lab</h3>
          <p>Combine consonants with curvy <em>Pillam</em> vowel modifiers, hear every syllable aloud, and trace rounded strokes.</p>
          <span class="summary-link">Open Script Lab →</span>
        </button>

        <button class="summary-card studio-accent-ranks" data-enter-track="diaspora" type="button">
          <div class="summary-card-top">
            <div class="summary-icon summary-icon-duo" aria-hidden="true">
              <img src="${KIDS_RANK_ICON_BASE}01-little-gecko.png" alt="" />
              <img src="${KIDS_RANK_ICON_BASE}10-royal-lion.png" alt="" />
            </div>
            <span class="summary-pill">10 Ranks • 🐚 Shells</span>
          </div>
          <h3>Shells &amp; Creature Ranks</h3>
          <p>Collect seashells across island quests and writing boards to climb from <em>Little Gecko</em> to <em>Royal Lion</em>.</p>
          <span class="summary-link">View Quests &amp; Ranks →</span>
        </button>

        <button class="summary-card studio-accent-video" data-nav="videos" type="button">
          <div class="summary-card-top">
            <div class="summary-icon" aria-hidden="true">🎬</div>
            <span class="summary-pill">Video Library</span>
          </div>
          <h3>Teacher Padmini's Lessons</h3>
          <p>Guided video curriculum covering street signs, ancient chronicles, spoken vs. literary Sinhala, and classic idioms.</p>
          <span class="summary-link">Browse Lessons →</span>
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
            <span>🐚 10 Animal Ranks</span>
            <span>🎬 Video Library</span>
          </div>
          <ul class="home-track-highlights">
            <li><strong>Ages 5–10:</strong> Beach sand letter tracing, ink pen words, picture games &amp; shell rewards</li>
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
            <span class="home-track-si sinhala-text">සංචාරක සිංහල</span>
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
  const { current: rank, next: nextRank } = getKidsRank(state.shells);
  const allCards = getAllKidsCards();
  const rankPct = nextRank
    ? Math.min(100, Math.round(((state.shells - rank.minShells) / (nextRank.minShells - rank.minShells)) * 100))
    : 100;

  return `
    ${renderAgeSelectorSection()}

    <section class="kids-hero">
      <div>
        <span class="hero-badge">Ages 5–10 • Little Cubs (පැටව්)</span>
        <h1>Explore Sri Lanka’s Language &amp; History!</h1>
        <p style="margin:0 0 16px;color:rgba(255,255,255,0.92)">
          Collect shells by matching colorful Sri Lankan pictures, spelling Sinhala words, and unlocking heritage ranks &amp; stickers — no boring phrase drills!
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
          <span class="shell-inline-icon">${SHELL_ICON_SVG}</span>
          <span>${state.shells} Shells • ${state.kidsCollectedIds.length}/${allCards.length} Picture Words</span>
        </div>

        <div class="rank-progress-wrap">
          <div class="rank-progress-meta">
            <span>${
              nextRank
                ? `Next: Rank ${nextRank.level} ${escapeHtml(nextRank.title)}`
                : 'Max Rank Achieved! 👑'
            }</span>
            <span>${
              nextRank ? `${nextRank.minShells - state.shells} more shells` : `${state.shells} shells`
            }</span>
          </div>
          <div class="rank-progress-bar">
            <div class="rank-progress-fill" style="width:${rankPct}%"></div>
          </div>
        </div>

        <div class="shelf-caption">Rank Badges (${rank.level}/${kidsRanksList.length} Unlocked):</div>
        <div class="rank-badges-grid">
          ${kidsRanksList.map((r) => {
            const unlocked = state.shells >= r.minShells;
            const isCurrent = r.level === rank.level;
            return `
              <div
                class="rank-mini-badge ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}"
                title="Rank ${r.level}: ${escapeHtml(r.title)} (${unlocked ? 'Earned!' : `Earn ${r.minShells} Shells to unlock`})"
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
        <div class="welipilla-promo-art" aria-hidden="true">
          <div class="welipilla-mini-tray">
            <span class="sinhala-text">අ</span>
            <span class="welipilla-mini-stylus">✍️</span>
          </div>
        </div>
        <div class="welipilla-promo-copy">
          <div class="welipilla-promo-badges">
            <span class="welipilla-tag"><span class="sinhala-text">වැලිපිල්ල</span> • Traditional Writing</span>
            <span class="welipilla-reward-pill">+10 🐚 Sand • +15 🐚 Ink Paper</span>
          </div>
          <h3>
            Trace Letters in Sand Board or Paper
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
                Open වැලිපිල්ල Sand Tray ✍️
              </button>
              <button class="btn btn-outline" data-open-ruled-paper="1" type="button">
                Ruled Paper Words ✒️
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
                <span class="unit-level">${collected}/${ch.cards.length} shells</span>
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
          • ${collected}/${ch.cards.length} shells collected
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
                ${isCollected ? '🐚 Shell Collected!' : 'Collect Shell (+5 🐚)'}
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
          <span class="sinhala-text" style="color:var(--emerald)">වැලිපිල්ල</span> • Traditional Sand Tray
        </h2>
        <div style="color:var(--ink-muted);font-size:14px">
          Trace Sinhala letters right along the trail in sifted sand — earn <strong>+10 🐚 Shells</strong> for every accurate letter!
          • <span id="sand-mastered-count">${state.sandTracedLetters.length}/${SAND_TRAY_LETTERS.length}</span> mastered
        </div>
      </div>
      <div class="sand-header-right">
        <div class="sand-shells-pill">
          <span class="shell-inline-icon">${SHELL_ICON_SVG}</span>
          <span>${state.shells} Shells</span>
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
              ${isMastered ? '<span class="sand-mastered-tag">🐚 Mastered</span>' : ''}
            </div>
            <div class="sand-prompt-example">Example: <span class="sinhala-text">${escapeHtml(item.example)}</span></div>
            <div class="sand-technique-tip">💡 ${escapeHtml(item.techniqueTip)}</div>
          </div>
        </div>
        <div class="sand-prompt-controls">
          <button
            class="action-chip"
            data-speak-glyph="${item.letter}"
            data-speak-phonetic="${escapeHtml(item.sound)}"
            type="button"
          >
            🔊 Hear Letter
          </button>
          <button
            class="ghost-btn-sm ${state.sandShowGuide ? 'sand-toggle-on' : ''}"
            data-sand-toggle-guide="1"
            type="button"
          >
            ${state.sandShowGuide ? '👁 Guide: On' : '👁 Guide: Off'}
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
            <canvas id="sand-tray-canvas" width="640" height="360" aria-label="Sand tray canvas for tracing ${escapeHtml(item.letter)}"></canvas>
          </div>
          <div class="welipilla-hint-strip">
            Use your finger or mouse to carve <strong>${item.letter}</strong> into the sand, then tap <strong>Check My Tracing</strong>!
          </div>
        </div>
      </div>

      <div class="sand-actions-row">
        <button class="btn btn-outline" id="btn-sand-smooth" type="button">
          🌊 Smooth Sand
        </button>
        <div class="sand-actions-right">
          <button class="btn btn-warm" id="btn-sand-check" type="button">
            ✨ Check My Tracing (+10 🐚)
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

function initSandTrayCanvas() {
  stopSandTrayEngine();

  const canvas = document.getElementById('sand-tray-canvas');
  if (!canvas) return;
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

    const maxH = H * 0.76;
    const maxW = W * 0.74;
    const scale = Math.min(maxH / rawH, maxW / rawW);
    const finalSize = Math.round(Math.max(220, Math.min(430, probeSize * scale)));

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

  // 1. Procedurally generate sunlit Sri Lankan beach sand texture + scattered beach treasures
  function drawStarfish(c, cx, cy, outerR, rot, fill, dotColor) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.shadowColor = 'rgba(110, 82, 42, 0.35)';
    c.shadowBlur = 5;
    c.shadowOffsetX = 2;
    c.shadowOffsetY = 3;

    c.beginPath();
    const arms = 5;
    for (let i = 0; i < arms * 2; i++) {
      const r = i % 2 === 0 ? outerR : outerR * 0.42;
      const a = (i * Math.PI) / arms - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(154, 52, 18, 0.45)';
    c.lineWidth = 1.2;
    c.stroke();

    // Texture dots along each arm
    c.fillStyle = dotColor;
    for (let i = 0; i < arms; i++) {
      const a = (i * Math.PI * 2) / arms - Math.PI / 2;
      for (const frac of [0.3, 0.56, 0.78]) {
        c.beginPath();
        c.arc(Math.cos(a) * outerR * frac, Math.sin(a) * outerR * frac, 1.35, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.beginPath();
    c.arc(0, 0, 2.2, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawScallopShell(c, cx, cy, r, rot, fillMain, fillStripe) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.shadowColor = 'rgba(110, 82, 42, 0.32)';
    c.shadowBlur = 5;
    c.shadowOffsetX = 2;
    c.shadowOffsetY = 2.5;

    c.beginPath();
    c.moveTo(0, r * 0.65);
    c.bezierCurveTo(-r * 1.05, r * 0.25, -r * 0.95, -r * 0.78, 0, -r * 0.85);
    c.bezierCurveTo(r * 0.95, -r * 0.78, r * 1.05, r * 0.25, 0, r * 0.65);
    c.closePath();
    c.fillStyle = fillMain;
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = fillStripe;
    c.lineWidth = 1.2;
    c.stroke();

    // Rib lines fanning out
    for (const ang of [-0.6, -0.3, 0, 0.3, 0.6]) {
      c.beginPath();
      c.moveTo(0, r * 0.52);
      c.lineTo(Math.sin(ang) * r * 0.82, -Math.cos(ang) * r * 0.72);
      c.stroke();
    }
    // Hinge base
    c.fillStyle = fillStripe;
    c.beginPath();
    c.ellipse(0, r * 0.62, r * 0.26, r * 0.14, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawSpiralShell(c, cx, cy, r, rot, fillMain, fillAccent) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.shadowColor = 'rgba(110, 82, 42, 0.32)';
    c.shadowBlur = 5;
    c.shadowOffsetX = 2;
    c.shadowOffsetY = 2.5;

    // Tapered conch body
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(r * 0.78, -r * 0.2, r * 0.58, r * 0.55);
    c.quadraticCurveTo(0, r * 0.95, -r * 0.58, r * 0.55);
    c.quadraticCurveTo(-r * 0.78, -r * 0.2, 0, -r);
    c.closePath();
    c.fillStyle = fillMain;
    c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = fillAccent;
    c.lineWidth = 1.3;
    c.stroke();

    // Spiral bands
    for (const yOff of [-0.42, -0.05, 0.32]) {
      c.beginPath();
      c.moveTo(-r * (0.45 + yOff * 0.25), r * yOff);
      c.quadraticCurveTo(0, r * (yOff + 0.18), r * (0.45 + yOff * 0.25), r * yOff);
      c.stroke();
    }
    c.restore();
  }

  function drawTropicalLeaf(c, cx, cy, len, rot, fillLight, fillDark) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.shadowColor = 'rgba(95, 72, 34, 0.28)';
    c.shadowBlur = 5;
    c.shadowOffsetX = 2;
    c.shadowOffsetY = 3;

    const grad = c.createLinearGradient(-len, 0, len, 0);
    grad.addColorStop(0, fillDark);
    grad.addColorStop(1, fillLight);

    c.beginPath();
    c.moveTo(-len * 0.85, 0);
    c.quadraticCurveTo(0, -len * 0.52, len * 0.9, 0);
    c.quadraticCurveTo(0, len * 0.52, -len * 0.85, 0);
    c.closePath();
    c.fillStyle = grad;
    c.fill();
    c.shadowColor = 'transparent';

    // Center vein & side veins
    c.strokeStyle = 'rgba(236, 253, 245, 0.48)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-len * 0.92, 0);
    c.lineTo(len * 0.72, 0);
    c.stroke();

    c.lineWidth = 0.9;
    for (const x of [-0.35, 0, 0.32]) {
      c.beginPath();
      c.moveTo(len * x, 0);
      c.lineTo(len * (x + 0.2), -len * 0.2);
      c.moveTo(len * x, 0);
      c.lineTo(len * (x + 0.2), len * 0.2);
      c.stroke();
    }
    c.restore();
  }

  function drawBeachFlower(c, cx, cy, r, rot, petalColor, centerColor) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.shadowColor = 'rgba(110, 82, 42, 0.3)';
    c.shadowBlur = 5;
    c.shadowOffsetX = 1.5;
    c.shadowOffsetY = 2.5;

    for (let i = 0; i < 5; i++) {
      c.save();
      c.rotate((i * Math.PI * 2) / 5);
      c.beginPath();
      c.ellipse(0, -r * 0.56, r * 0.36, r * 0.56, 0.14, 0, Math.PI * 2);
      c.fillStyle = petalColor;
      c.fill();
      c.shadowColor = 'transparent';
      c.strokeStyle = 'rgba(180, 140, 100, 0.22)';
      c.lineWidth = 0.9;
      c.stroke();
      c.restore();
    }

    c.shadowColor = 'transparent';
    const cGrad = c.createRadialGradient(0, 0, 1, 0, 0, r * 0.42);
    cGrad.addColorStop(0, centerColor);
    cGrad.addColorStop(1, 'rgba(255, 250, 235, 0)');
    c.fillStyle = cGrad;
    c.beginPath();
    c.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = centerColor;
    c.beginPath();
    c.arc(0, 0, r * 0.18, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawPebble(c, cx, cy, rx, ry, rot, color) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.shadowColor = 'rgba(95, 72, 34, 0.3)';
    c.shadowBlur = 3;
    c.shadowOffsetX = 1.5;
    c.shadowOffsetY = 2;
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
    c.shadowColor = 'transparent';
    c.fillStyle = 'rgba(255, 255, 255, 0.35)';
    c.beginPath();
    c.ellipse(-rx * 0.25, -ry * 0.25, rx * 0.35, ry * 0.22, -0.3, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function buildBaseSand() {
    // Warm sunlit coastal Sri Lankan beach sand gradient
    const grad = baseCtx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#f7ead0');
    grad.addColorStop(0.45, '#efd9ad');
    grad.addColorStop(0.8, '#e6c992');
    grad.addColorStop(1, '#dcc086');
    baseCtx.fillStyle = grad;
    baseCtx.fillRect(0, 0, W, H);

    // Organic wind-swept beach sand ripples (gentle curved dune bands)
    for (let y = 18; y < H; y += 26) {
      baseCtx.save();
      baseCtx.beginPath();
      baseCtx.moveTo(0, y);
      for (let x = 0; x <= W; x += 40) {
        const wave = Math.sin(x * 0.015 + y * 0.05) * 4.5;
        baseCtx.lineTo(x, y + wave);
      }
      baseCtx.strokeStyle = 'rgba(255, 251, 240, 0.34)';
      baseCtx.lineWidth = 6;
      baseCtx.stroke();

      baseCtx.beginPath();
      baseCtx.moveTo(0, y + 4);
      for (let x = 0; x <= W; x += 40) {
        const wave = Math.sin(x * 0.015 + y * 0.05) * 4.5;
        baseCtx.lineTo(x, y + 4 + wave);
      }
      baseCtx.strokeStyle = 'rgba(181, 145, 92, 0.14)';
      baseCtx.lineWidth = 4;
      baseCtx.stroke();
      baseCtx.restore();
    }

    // Rich multi-mineral beach sand grains (coral ivory, silica sparkles, amber quartz, shell pink, sea stone)
    const palette = [
      'rgba(255, 252, 244, 0.72)',
      'rgba(248, 232, 198, 0.65)',
      'rgba(210, 176, 120, 0.48)',
      'rgba(166, 134, 86, 0.38)',
      'rgba(235, 196, 180, 0.45)',
      'rgba(140, 122, 96, 0.28)',
      'rgba(255, 255, 255, 0.85)'
    ];
    for (let i = 0; i < 20000; i++) {
      baseCtx.fillStyle = palette[i % palette.length];
      const gx = Math.random() * W;
      const gy = Math.random() * H;
      const sz = i % 17 === 0 ? 2.1 : i % 7 === 0 ? 1.5 : 1.05;
      baseCtx.fillRect(gx, gy, sz, sz);
    }

    // Tiny coarse beach sand flecks & crushed coral bits
    for (let i = 0; i < 180; i++) {
      baseCtx.fillStyle = i % 3 === 0 ? 'rgba(255, 249, 238, 0.8)' : 'rgba(150, 118, 74, 0.36)';
      baseCtx.beginPath();
      baseCtx.arc(Math.random() * W, Math.random() * H, 1.3 + Math.random() * 1.1, 0, Math.PI * 2);
      baseCtx.fill();
    }

    // Soft coastal vignette around the wooden tray rim
    const vig = baseCtx.createRadialGradient(W / 2, H / 2, H * 0.36, W / 2, H / 2, W * 0.64);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(136, 98, 48, 0.24)');
    baseCtx.fillStyle = vig;
    baseCtx.fillRect(0, 0, W, H);

    // Scatter Sri Lankan beach items around the perimeter (clear of the central letter zone)
    // Top-left cluster: green leaf, golden scallop shell, smooth beach pebbles
    drawTropicalLeaf(baseCtx, 52, 46, 28, 0.55, '#4ade80', '#15803d');
    drawScallopShell(baseCtx, 88, 66, 21, -0.35, '#fef3c7', '#d97706');
    drawPebble(baseCtx, 42, 92, 9, 6, 0.4, '#c7b8a1');

    // Mid-left accent: tiny pink spiral shell & soft petal
    drawSpiralShell(baseCtx, 46, 178, 17, 0.48, '#fde8e8', '#d97757');
    drawPebble(baseCtx, 74, 214, 6.5, 4.5, -0.3, '#dfd3c3');

    // Bottom-left cluster: coral-orange starfish & creamy Araliya (frangipani) flower
    drawStarfish(baseCtx, 58, 294, 27, -0.25, '#f97316', '#fef3c7');
    drawBeachFlower(baseCtx, 108, 316, 18, 0.3, '#fffdf7', '#f59e0b');
    drawTropicalLeaf(baseCtx, 36, 336, 18, -0.45, '#22c55e', '#166534');

    // Top-right cluster: creamy Araliya flower, tropical leaf & pearl scallop shell
    drawTropicalLeaf(baseCtx, 588, 52, 27, -2.55, '#4ade80', '#15803d');
    drawBeachFlower(baseCtx, 558, 54, 20, -0.2, '#fffdf5', '#facc15');
    drawScallopShell(baseCtx, 598, 102, 16, 0.5, '#ffedd5', '#c2410c');

    // Mid-right accent: pink hibiscus/lotus blossom & pebble
    drawBeachFlower(baseCtx, 592, 194, 17, 0.55, '#fbcfe8', '#f43f5e');
    drawPebble(baseCtx, 566, 224, 7.5, 5, 0.25, '#bdb09f');

    // Bottom-right cluster: spiral conch shell, mini coral starfish & tropical leaf
    drawTropicalLeaf(baseCtx, 596, 276, 22, 2.35, '#34d399', '#0f766e');
    drawSpiralShell(baseCtx, 578, 308, 22, -0.52, '#fef9c3', '#ca8a04');
    drawStarfish(baseCtx, 532, 322, 17, 0.4, '#fb7185', '#fff1f2');
  }

  function buildLetterMasks() {
    computeGlyphLayout();
    guideCtx.clearRect(0, 0, W, H);
    corridorCtx.clearRect(0, 0, W, H);

    // Exact target letter trail mask
    guideCtx.font = glyphLayout.fontSpec;
    guideCtx.textAlign = 'left';
    guideCtx.textBaseline = 'alphabetic';
    guideCtx.fillStyle = '#000';
    guideCtx.fillText(item.letter, glyphLayout.drawX, glyphLayout.drawY);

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
    strokeCtx.clearRect(0, 0, W, H);
    centerCtx.clearRect(0, 0, W, H);
    hasTraced = false;
    rewardedThisTrace = false;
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

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(surface, 0, 0);

    // Subtle pressed-sand letter guide (large, true-centered to match exact mask)
    if (state.sandShowGuide) {
      ctx.save();
      ctx.font = glyphLayout.fontSpec;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      // Sunlit bottom-right emboss
      ctx.fillStyle = 'rgba(255, 248, 224, 0.48)';
      ctx.fillText(item.letter, glyphLayout.drawX + 2.5, glyphLayout.drawY + 2.5);
      // Soft recessed guide shadow
      ctx.fillStyle = 'rgba(116, 76, 28, 0.26)';
      ctx.fillText(item.letter, glyphLayout.drawX, glyphLayout.drawY);
      ctx.restore();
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

    if (drawing || particles.length > 0 || sweepProgress >= 0) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = null;
    }
  }

  function ensureAnimLoop() {
    if (!rafId) rafId = requestAnimationFrame(drawFrame);
  }

  function carveSandSegment(x1, y1, x2, y2, dist) {
    const grooveW = Math.max(15, Math.min(24, 22 - dist * 0.18));

    // 1. Raised bright sunlit dry beach sand ridge (bottom-right rim)
    surfCtx.save();
    surfCtx.lineCap = 'round';
    surfCtx.lineJoin = 'round';
    surfCtx.strokeStyle = 'rgba(255, 251, 238, 0.56)';
    surfCtx.lineWidth = grooveW + 10;
    surfCtx.beginPath();
    surfCtx.moveTo(x1 + 3, y1 + 3);
    surfCtx.lineTo(x2 + 3, y2 + 3);
    surfCtx.stroke();

    // 2. Upper-left bank shadow rim
    surfCtx.strokeStyle = 'rgba(130, 96, 48, 0.32)';
    surfCtx.lineWidth = grooveW + 8;
    surfCtx.beginPath();
    surfCtx.moveTo(x1 - 2.5, y1 - 2.5);
    surfCtx.lineTo(x2 - 2.5, y2 - 2.5);
    surfCtx.stroke();

    // 3. Carved damp beach sand trough
    surfCtx.strokeStyle = 'rgba(166, 128, 72, 0.86)';
    surfCtx.lineWidth = grooveW;
    surfCtx.beginPath();
    surfCtx.moveTo(x1, y1);
    surfCtx.lineTo(x2, y2);
    surfCtx.stroke();

    // 4. Inner trough depth line
    surfCtx.strokeStyle = 'rgba(132, 96, 48, 0.48)';
    surfCtx.lineWidth = grooveW * 0.45;
    surfCtx.beginPath();
    surfCtx.moveTo(x1 - 0.8, y1 - 0.8);
    surfCtx.lineTo(x2 - 0.8, y2 - 0.8);
    surfCtx.stroke();
    surfCtx.restore();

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

  function onPointerDown(e) {
    if (sweepProgress >= 0) return;
    drawing = true;
    hasTraced = true;
    canvas.setPointerCapture(e.pointerId);
    const pt = getPos(e);
    lastPt = pt;
    carveSandSegment(pt.x, pt.y, pt.x + 0.5, pt.y + 0.5, 2);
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

    carveSandSegment(lastPt.x, lastPt.y, pt.x, pt.y, dist);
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

  const smoothBtn = document.getElementById('btn-sand-smooth');
  const checkBtn = document.getElementById('btn-sand-check');
  const feedbackEl = document.getElementById('sand-feedback');

  function showFeedback(kind, html) {
    if (!feedbackEl) return;
    feedbackEl.className = `sand-feedback ${kind}`;
    feedbackEl.innerHTML = html;
  }

  const onSmoothClick = () => {
    stopSandScratch();
    sweepProgress = 0;
    if (state.sandSoundOn) playSandSmoothSound();
    if (feedbackEl) feedbackEl.classList.add('hidden');
    ensureAnimLoop();
  };

  const onCheckClick = () => {
    if (!hasTraced) {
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

    // Balanced kid-friendly trail rules: stays on the letter trail (center >= 68%, groove >= 60%)
    // and traces the full shape (>= 62% coverage with no major section skipped)
    const passed =
      centerPixels >= 70 &&
      centerPrecision >= 0.68 &&
      groovePrecision >= 0.6 &&
      coverage >= 0.62 &&
      !missedSection;

    if (passed) {
      rewardedThisTrace = true;
      const isNewLetter = !state.sandTracedLetters.includes(item.letter);
      if (isNewLetter) {
        state.sandTracedLetters.push(item.letter);
      }
      awardXp(10, 10);
      if (state.sandSoundOn) playSandSuccessChime();
      showToast(`🐚 Niyamai! +10 Shells for tracing ${item.letter}!`);

      // Update live shell pill, header mastered count & letter checkmarks
      const shellPill = document.querySelector('.sand-shells-pill span:last-child');
      if (shellPill) shellPill.textContent = `${state.shells} Shells`;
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
        showToast('🎉 All 18 letters mastered! Advancing to Ruled Paper…');
        showFeedback(
          'ok',
          `<strong>🎉 All ${SAND_TRAY_LETTERS.length} letters mastered on වැලිපිල්ල! (+10 🐚)</strong> Advancing you to the Ruled Paper ink pen stage… <button class="btn btn-primary" style="margin-left:8px;padding:5px 12px;font-size:13px" data-open-ruled-paper="1" type="button">Go Now →</button>`
        );
        sandAdvanceTimer = setTimeout(() => {
          state.view = 'ruled-paper';
          render();
          window.scrollTo(0, 0);
        }, 2000);
      } else {
        showFeedback(
          'ok',
          `<strong>Niyamai! +10 🐚 Shells!</strong> Wonderful beach-sand tracing of <span class="sinhala-text" style="font-size:20px;font-weight:700">${item.letter}</span> (${escapeHtml(item.sound)}) — Trail Accuracy: <strong>${accPct}%</strong> • Coverage: <strong>${covPct}%</strong>.`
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

  if (smoothBtn) smoothBtn.addEventListener('click', onSmoothClick);
  if (checkBtn) checkBtn.addEventListener('click', onCheckClick);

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
    if (smoothBtn) smoothBtn.removeEventListener('click', onSmoothClick);
    if (checkBtn) checkBtn.removeEventListener('click', onCheckClick);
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

function renderRuledPaperView() {
  const wordObj = RULED_PAPER_WORDS[state.paperWordIndex % RULED_PAPER_WORDS.length];
  const isMastered = state.paperTracedWords.includes(wordObj.id);
  const colorMatchOn = Boolean(state.paperColorMatch);
  if (!colorMatchOn) state.paperPenColorId = 'blue';
  const activePen = getInkColor(colorMatchOn ? state.paperPenColorId : 'blue');

  return `
    <div class="lesson-header">
      <div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
          <button class="back-btn" data-nav="learn" type="button">← Back to Learn Sinhala</button>
          <button class="back-btn" data-open-sand-tray="1" type="button">← Back to වැලිපිල්ල Sand Board</button>
        </div>
        <h2 style="font-family:var(--font-serif);margin:10px 0 2px;font-size:28px">
          <span class="sinhala-text" style="color:var(--emerald)">රූල් කොළය</span> • Ruled Paper Word Writing
        </h2>
        <div style="color:var(--ink-muted);font-size:14px">
          ${
            colorMatchOn
              ? "Trace 2–3 letter Sinhala words with a fountain ink pen and <strong>match each letter's color</strong> — earn <strong>+15 🐚 Shells</strong> per word!"
              : 'Trace 2–3 letter Sinhala words neatly using <strong>Royal Blue ink</strong> — earn <strong>+15 🐚 Shells</strong> per word!'
          }
          • <span id="paper-mastered-count">${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length}</span> mastered
        </div>
      </div>
      <div class="sand-shells-pill">
        <span class="shell-inline-icon">${SHELL_ICON_SVG}</span>
        <span>${state.shells} Shells</span>
      </div>
    </div>

    <div class="paper-word-strip" role="listbox" aria-label="Choose a Sinhala word to trace">
      ${RULED_PAPER_WORDS.map((w, idx) => {
        const active = idx === state.paperWordIndex % RULED_PAPER_WORDS.length;
        const done = state.paperTracedWords.includes(w.id);
        return `
          <button
            class="paper-word-btn ${active ? 'active' : ''} ${done ? 'done' : ''}"
            data-paper-word="${idx}"
            type="button"
            title="${escapeHtml(w.word)} (${escapeHtml(w.phonetic)}) — ${escapeHtml(w.meaning)}"
          >
            <span class="paper-word-emoji">${w.icon}</span>
            <span class="paper-word-si">${renderColoredWordHtml(w)}</span>
            ${done ? '<span class="sand-done-dot" aria-label="Mastered">✓</span>' : ''}
          </button>
        `;
      }).join('')}
    </div>

    <div class="sand-stage-card">
      <div class="sand-prompt-bar">
        <div class="sand-prompt-left">
          <div class="paper-active-word-badge" aria-label="${escapeHtml(wordObj.word)}">
            ${renderColoredWordHtml(wordObj)}
          </div>
          <div>
            <div class="sand-prompt-title">
              ${wordObj.icon} <strong>${escapeHtml(wordObj.meaning)}</strong>
              <span style="color:var(--emerald);font-weight:700;font-size:15px">(${escapeHtml(wordObj.phonetic)})</span>
              ${isMastered ? '<span class="sand-mastered-tag">🐚 Mastered</span>' : ''}
            </div>
            ${
              colorMatchOn
                ? `
              <div class="paper-color-legend" aria-label="Required ink colors for each letter">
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
                        <span class="sinhala-text" style="font-size:16px;font-weight:700">${escapeHtml(ltr.char)}</span>
                        <span>${escapeHtml(col.name)}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            `
                : `
              <div class="paper-color-legend">
                <span class="legend-prefix" style="color:${activePen.hex}">✒️ Blue Ink Mode:</span>
                <span style="font-size:12.5px;color:var(--ink-muted)">Color matching is off — write all letters cleanly in Royal Blue ink.</span>
              </div>
            `
            }
          </div>
        </div>
        <div class="sand-prompt-controls">
          <button
            class="action-chip"
            data-speak-glyph="${escapeHtml(wordObj.word)}"
            data-speak-phonetic="${escapeHtml(wordObj.phonetic)}"
            type="button"
          >
            🔊 Hear Word
          </button>
          <button
            class="ghost-btn-sm ${colorMatchOn ? 'sand-toggle-on' : ''}"
            data-paper-toggle-color-match="1"
            type="button"
            aria-pressed="${colorMatchOn ? 'true' : 'false'}"
          >
            ${colorMatchOn ? '🎨 Color Match: On' : '🎨 Color Match: Off'}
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
            ${state.paperSoundOn ? '🔊 Pen Sound: On' : '🔇 Pen Sound: Off'}
          </button>
        </div>
      </div>

      <div class="pen-palette-bar" role="group" aria-label="Select ink pen color">
        <div class="pen-palette-label">
          ✒️ Ink Pen: <strong id="active-pen-name" style="color:${activePen.hex}">${escapeHtml(activePen.name)}</strong>
          ${!colorMatchOn ? '<span style="font-size:12px;color:var(--ink-soft);margin-left:6px">(Blue ink only)</span>' : ''}
        </div>
        <div class="pen-swatches">
          ${(colorMatchOn ? INK_PEN_COLORS : [getInkColor('blue')])
            .map(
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
            )
            .join('')}
        </div>
      </div>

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
            ✨ Check My Word (+15 🐚)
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

    // Draw color-coded translucent letter guides on the ruled paper
    if (state.paperShowGuide) {
      for (const l of letterLayouts) {
        ctx.save();
        ctx.font = l.fontSpec;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = l.colorObj.guideTint;
        ctx.fillText(l.char, l.drawX, l.drawY);

        // Subtle colored dotted outline so each letter's target color is unmistakable
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = l.colorObj.hex;
        ctx.globalAlpha = 0.45;
        ctx.strokeText(l.char, l.drawX, l.drawY);
        ctx.restore();
      }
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
      soundToggleBtn.textContent = state.paperSoundOn ? '🔊 Pen Sound: On' : '🔇 Pen Sound: Off';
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
    showToast(`🐚 Niyamai! +15 Shells for writing ${wordObj.word}!`);

    const shellPill = document.querySelector('.sand-shells-pill span:last-child');
    if (shellPill) shellPill.textContent = `${state.shells} Shells`;
    const masteredEl = document.getElementById('paper-mastered-count');
    if (masteredEl) masteredEl.textContent = `${state.paperTracedWords.length}/${RULED_PAPER_WORDS.length}`;
    const activeBtn = document.querySelector(`.paper-word-btn[data-paper-word="${state.paperWordIndex % RULED_PAPER_WORDS.length}"]`);
    if (activeBtn && !activeBtn.classList.contains('done')) {
      activeBtn.classList.add('done');
      activeBtn.insertAdjacentHTML('beforeend', '<span class="sand-done-dot" aria-label="Mastered">✓</span>');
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
      `<strong>Niyamai! +15 🐚 Shells!</strong> Beautiful ${state.paperColorMatch ? 'ink writing &amp; color match' : 'Royal Blue ink writing'} for ${renderColoredWordHtml(wordObj)} (${escapeHtml(wordObj.meaning)}) — Trail Accuracy: <strong>${accPct}%</strong> • Coverage: <strong>${avgCovPct}%</strong>.`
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
  return `
    <div class="games-tier-bar">
      <div>
        <h2>${activeTier === '5-10' ? 'Little Cubs Word Arcade (Ages 5–10)' : 'Expedition Sri Lanka Games (Ages 11–16)'}</h2>
        <p>${
          activeTier === '5-10'
            ? 'Steer your river canoe, match Sri Lankan pictures, spell words &amp; trace colorful letters!'
            : 'Explore iconic Sri Lankan regions and ride the blue hill-country train while decoding real Sinhala vocabulary!'
        }</p>
      </div>
      <div class="games-tier-switch" role="group" aria-label="Switch games age group">
        <button class="games-tier-btn ${activeTier === '5-10' ? 'active' : ''}" data-games-age="5-10" type="button">
          🦎 Ages 5–10
        </button>
        <button class="games-tier-btn ${activeTier === '11-16' ? 'active' : ''}" data-games-age="11-16" type="button">
          🧭 Ages 11–16
        </button>
      </div>
    </div>
  `;
}

function renderKidsGamesView() {
  const tabs = [
    { id: 'river-catch', label: '🛶 River Raft Word Catch' },
    { id: 'picture-match', label: '🎯 Picture Match' },
    { id: 'word-spell', label: '🧩 Spell the Word' },
    { id: 'color-trace', label: '🎨 Rainbow Trace' }
  ];

  let stageHtml = '';

  if (state.kidsGameMode === 'river-catch') {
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
          <span class="unit-level">Round ${(session.kidMatchIndex % all.length) + 1} • 🐚 ${state.shells} Shells</span>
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
                  <div class="svg-art-box" style="width:94px;height:94px">${KIDS_SVG_ART[opt.art]}</div>
                  <strong style="font-size:15px">${escapeHtml(opt.meaning)}</strong>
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
                ? `<strong>Awesome! +10 🐚</strong> "${escapeHtml(target.word)}" (${escapeHtml(target.phonetic)}) means <strong>${escapeHtml(target.meaning)}</strong>!`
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
                ? `<strong>Niyamai! +15 🐚</strong> You spelled <span class="sinhala-text" style="font-size:18px;font-weight:700">${escapeHtml(builtWord)}</span> (${escapeHtml(puzzle.meaning)})!`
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
            <button class="btn btn-warm" style="padding:6px 14px;font-size:13px" data-trace-reward="1" type="button">Done Tracing (+5 🐚)</button>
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

function renderExplorerGamesView() {
  const tabs = [
    { id: 'island-expedition', label: '🗺️ Island Expedition Map' },
    { id: 'ceylon-train', label: '🚂 Ceylon Express Word Trail' }
  ];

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
    state.explorerGameMode === 'ceylon-train'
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
    ${renderGamesAgeBanner('11-16')}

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

  const { current: explorerRank, next: nextExplorerRank } = getExplorerRank(state.shells);
  const explorerPct = nextExplorerRank
    ? Math.min(
        100,
        Math.round(((state.shells - explorerRank.minShells) / (nextExplorerRank.minShells - explorerRank.minShells)) * 100)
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
          <span class="shell-inline-icon">${SHELL_ICON_SVG}</span>
          <span>${state.shells} Shells • ${attachedCount}/${videos.length} Videos Ready • ${state.sandTracedLetters.length + state.paperTracedWords.length} Writing Done</span>
        </div>

        <div class="rank-progress-wrap">
          <div class="rank-progress-meta">
            <span>${
              nextExplorerRank
                ? `Next: Rank ${nextExplorerRank.level} ${escapeHtml(nextExplorerRank.title)}`
                : 'Max Explorer Rank Achieved! 👑'
            }</span>
            <span>${
              nextExplorerRank ? `${nextExplorerRank.minShells - state.shells} more shells` : `${state.shells} shells`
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
              const unlocked = state.shells >= r.minShells;
              const isCurrent = r.level === explorerRank.level;
              return `
                <div
                  class="rank-mini-badge explorer-mini-badge ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}"
                  title="Rank ${r.level}: ${escapeHtml(r.title)} (${unlocked ? 'Earned!' : `Earn ${r.minShells} Shells to unlock`})"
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

    <section class="teacher-banner teacher-banner-grid">
      <div>
        <span class="hero-badge">${escapeHtml(ag.label)} • ${escapeHtml(ag.sinhalaTitle)}</span>
        <h1>Teacher Padmini’s Sinhala Video Library</h1>
        <p style="margin:0 0 16px;color:rgba(255,255,255,0.9);max-width:650px">
          ${escapeHtml(ag.pedagogy)} Dedicated placeholder modules are ready below for Teacher Padmini’s upcoming video lessons.
        </p>
        <div class="hero-actions">
          ${
            isTeen
              ? `<button class="btn btn-warm" data-nav="practice" type="button">Play Expedition Games 🗺️</button>`
              : `<button class="btn btn-warm" data-nav="script" type="button">Open Script Lab</button>`
          }
          <button class="btn btn-outline-light" data-nav="${isTeen ? 'script' : 'culture'}" type="button">
            ${isTeen ? 'Open Script Lab' : 'Sri Lankan History &amp; Grammar'}
          </button>
        </div>
      </div>

      ${dashboardHtml}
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

function getCombinedGlyph() {
  const consonant = CONSONANTS.find((c) => c.char === state.selectedConsonant) || CONSONANTS[0];
  const pillam = PILLAM.find((p) => p.id === state.selectedPillamId) || PILLAM[0];
  const glyph = consonant.char + pillam.sign;
  const sound =
    pillam.id === 'inherent'
      ? consonant.sound
      : pillam.id === 'ng'
      ? consonant.base + 'ang'
      : consonant.base + pillam.vowel;
  return { consonant, pillam, glyph, sound };
}

function renderScriptLabView() {
  const { consonant, pillam, glyph, sound } = getCombinedGlyph();

  return `
    <div class="section-head">
      <div>
        <h2>Sinhala Script Lab (සිංහල හෝඩිය)</h2>
        <p>Discover how Sri Lanka's curvy rounded script builds syllables using vowel modifiers (Pillam) — then trace them yourself.</p>
      </div>
    </div>

    <div class="mode-tabs">
      <button class="mode-tab ${state.scriptTab === 'combiner' ? 'active' : ''}" data-script-tab="combiner" type="button">
        🔤 Consonant + Pillam Builder
      </button>
      <button class="mode-tab ${state.scriptTab === 'vowels' ? 'active' : ''}" data-script-tab="vowels" type="button">
        ⭕ Standalone Vowels (ස්වර)
      </button>
    </div>

    ${
      state.scriptTab === 'combiner'
        ? `
      <div class="script-lab-grid">
        <div class="panel-card">
          <h3 style="margin:0 0 4px">1. Pick a Consonant</h3>
          <p style="margin:0;font-size:13px;color:var(--ink-muted)">Every consonant carries an inherent "a" sound.</p>
          <div class="char-grid">
            ${CONSONANTS.map(
              (c) => `
              <button class="char-btn ${c.char === consonant.char ? 'active' : ''}" data-pick-consonant="${c.char}" type="button">
                <span class="c-si">${c.char}</span>
                <span class="c-ph">${c.sound}</span>
              </button>
            `
            ).join('')}
          </div>

          <h3 style="margin:22px 0 4px">2. Attach a Vowel Sign (පිල්ලම)</h3>
          <p style="margin:0;font-size:13px;color:var(--ink-muted)">Watch how the stroke attaches above, below, right, or around the letter.</p>
          <div class="pillam-grid">
            ${PILLAM.map(
              (p) => `
              <button class="char-btn ${p.id === pillam.id ? 'active' : ''}" data-pick-pillam="${p.id}" type="button">
                <span class="c-si" style="font-size:20px">${p.id === 'inherent' ? '◌' : 'ක' + p.sign}</span>
                <span class="c-ph">${p.vowel}</span>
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
    if (xpEl) xpEl.textContent = String(state.shells);
    if (statsPill) {
      statsPill.innerHTML = `<span class="xp-badge"><span class="shell-pill-icon">${SHELL_ICON_SVG}</span> <span id="xp-count">${state.shells}</span> Shells</span>`;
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
        if (state.kidsGameMode === 'river-catch') {
          const curRank = getKidsRank(state.shells).current;
          sandTrayCleanup = initRiverRaftGame({
            state,
            rankIconUrl: getRankIconUrl(curRank),
            onWordSolved: (w) => {
              awardXp(15, 15);
              showToast(`🐚 +15 Shells for catching ${w.word}!`);
            },
            onSpeakWord: (w) => handleListenText({ sinhala: w.word, phonetic: w.phonetic })
          });
        } else if (state.kidsGameMode === 'color-trace') {
          initDrawingCanvas(state.traceColor);
        }
      } else {
        main.innerHTML = renderExplorerGamesView();
        if (state.explorerGameMode === 'ceylon-train') {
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
    initDrawingCanvas('#0f5132');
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
      state.view = 'learn';
      saveState();
      const label = AGE_GROUPS.find((a) => a.id === state.ageGroup)?.label || state.ageGroup;
      showToast(`Age group set to ${label}`);
      render();
      return;
    }

    // Kids sand tray (වැලිපිල්ල) navigation & controls
    if (e.target.closest('[data-open-sand-tray]')) {
      state.view = 'sand-tray';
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

    // Ruled Paper (රූල් කොළය) navigation & ink pen controls
    if (e.target.closest('[data-open-ruled-paper]')) {
      state.view = 'ruled-paper';
      render();
      window.scrollTo(0, 0);
      return;
    }

    const paperWordBtn = e.target.closest('[data-paper-word]');
    if (paperWordBtn) {
      state.paperWordIndex = Number(paperWordBtn.dataset.paperWord);
      render();
      return;
    }

    if (e.target.closest('[data-paper-next]')) {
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
        awardXp(5, 5);
        showToast('🐚 Shell collected! +5 Shells');
        render();
      }
      return;
    }

    // Games age-tier switcher (inside Games view)
    const gamesAgeBtn = e.target.closest('[data-games-age]');
    if (gamesAgeBtn) {
      state.ageGroup = gamesAgeBtn.dataset.gamesAge;
      state.track = 'diaspora';
      saveState();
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
          awardXp(20, 20);
          showToast(`🧭 Discovered ${disc.word}! +20 Shells`);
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
          awardXp(20, 20);
          showToast(`🚂 All Aboard! +20 Shells at ${stop.station}!`);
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
        awardXp(10, 10);
        showToast('🐚 Niyamai! +10 Shells');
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
        awardXp(15, 15);
        showToast('🐚 Word spelled! +15 Shells');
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
      awardXp(5, 5);
      showToast('🎨 Great tracing! +5 Shells');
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
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  }
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

bindGlobalEvents();
render();
syncKidsRanksFromJson();
syncExplorerRanksFromJson();
