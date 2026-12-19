// Curriculum, Illustrated SVG Art, History Quests, and Teacher Padmini Video Library
// for the Learner track.

export const SHELL_ICON_SVG = `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="shellGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="55%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <path d="M24 6 C12 6 6 16 8 28 C10 35 16 38 19 41 L29 41 C32 38 38 35 40 28 C42 16 36 6 24 6 Z" fill="url(#shellGrad)" stroke="#B45309" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M24 8 L24 38 M16 10 L21 38 M32 10 L27 38 M11 16 L18 37 M37 16 L30 37" stroke="#D97706" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
  <rect x="18" y="38" width="12" height="5" rx="2.5" fill="#FBBF24" stroke="#B45309" stroke-width="1.8"/>
</svg>`;

// 10 Kids Ranks from Kids game objects/ranks.json using the provided PNG icon objects
export const KIDS_RANK_ICON_BASE = 'Kids%20game%20objects/';

export const KIDS_RANKS = [
  { level: 1, id: 'gecko', title: 'Little Gecko', minShells: 0, icon: '01-little-gecko.png' },
  { level: 2, id: 'butterfly', title: 'Bright Butterfly', minShells: 100, icon: '02-bright-butterfly.png' },
  { level: 3, id: 'squirrel', title: 'Curious Squirrel', minShells: 200, icon: '03-curious-squirrel.png' },
  { level: 4, id: 'parakeet', title: 'Chatty Parakeet', minShells: 300, icon: '04-chatty-parakeet.png' },
  { level: 5, id: 'monkey', title: 'Clever Monkey', minShells: 400, icon: '05-clever-monkey.png' },
  { level: 6, id: 'owl', title: 'Wise Owl', minShells: 500, icon: '06-wise-owl.png' },
  { level: 7, id: 'peacock', title: 'Proud Peacock', minShells: 600, icon: '07-proud-peacock.png' },
  { level: 8, id: 'elephant', title: 'Mighty Elephant', minShells: 700, icon: '08-mighty-elephant.png' },
  { level: 9, id: 'leopard', title: 'Lightning Leopard', minShells: 800, icon: '09-lightning-leopard.png' },
  { level: 10, id: 'lion', title: 'Royal Lion', minShells: 900, icon: '10-royal-lion.png' }
];

// 10 Young Explorers (Ages 11-16) Ranks from Young explorers objects/ranks.json
export const EXPLORER_RANK_ICON_BASE = 'Young%20explorers%20objects/';

export const EXPLORER_RANKS = [
  { level: 1, id: 'compass-scout', title: 'Compass Scout', minShells: 0, icon: '01-compass.png' },
  { level: 2, id: 'map-reader', title: 'Map Reader', minShells: 100, icon: '02-trail-map.png' },
  { level: 3, id: 'trail-trekker', title: 'Trail Trekker', minShells: 200, icon: '03-hiking-boots.png' },
  { level: 4, id: 'lantern-keeper', title: 'Lantern Keeper', minShells: 300, icon: '04-lantern.png' },
  { level: 5, id: 'jungle-lookout', title: 'Jungle Lookout', minShells: 400, icon: '05-binoculars.png' },
  { level: 6, id: 'expedition-ranger', title: 'Expedition Ranger', minShells: 500, icon: '06-backpack.png' },
  { level: 7, id: 'summit-seeker', title: 'Summit Seeker', minShells: 600, icon: '07-mountain-peak.png' },
  { level: 8, id: 'heritage-pathfinder', title: 'Heritage Pathfinder', minShells: 700, icon: '08-ancient-ruins.png' },
  { level: 9, id: 'expedition-captain', title: 'Expedition Captain', minShells: 800, icon: '09-expedition-flag.png' },
  { level: 10, id: 'master-explorer', title: 'Master Explorer', minShells: 900, icon: '10-explorer-crest.png' }
];

export const AGE_GROUPS = [
  {
    id: '5-10',
    label: 'Ages 5–10',
    badge: 'Fully Gamified • Interactive',
    sinhalaTitle: 'පැටව් (Little Cubs)',
    subtitle: 'Colorful pictures, Sinhala alphabet quests, Sri Lankan history stories & sticker rewards.',
    pedagogy: 'Maximum Play: visual picture cards, tap-to-match games, simple word puzzles & letter tracing.'
  },
  {
    id: '11-16',
    label: 'Ages 11–16',
    badge: 'Placeholder + Video Library',
    sinhalaTitle: 'ගවේෂකයෝ (Young Explorers)',
    subtitle: 'Step-up your Sinhala with expedition Sri Lanka!',
    pedagogy: 'Balanced Play & Study: Sinhala reading skills, island history quizzes & Teacher Padmini videos.'
  },
  {
    id: '17+',
    label: 'Ages 17+ / Advanced',
    badge: "Teacher Padmini's Video Library",
    sinhalaTitle: 'ප්‍රවීණ (Sinhala Mastery Academy)',
    subtitle: 'Dedicated video course library from Sinhalese teacher Padmini for deep fluency & culture.',
    pedagogy: 'Guided Video Curriculum: spoken vs. written Sinhala, literature, chronicles & heritage discussions.'
  }
];

// Colorful inline SVG illustrations for Ages 5-10 (works 100% offline, crisp at any size)
export const KIDS_SVG_ART = {
  aliya: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#E6F4EA"/>
    <circle cx="96" cy="24" r="12" fill="#FBBF24"/>
    <ellipse cx="60" cy="102" rx="42" ry="8" fill="#B7E1C4"/>
    <!-- Elephant body -->
    <ellipse cx="64" cy="70" rx="30" ry="23" fill="#64748B"/>
    <!-- Perahera colorful blanket -->
    <path d="M44 55 Q64 49 84 55 L82 74 Q64 78 46 74 Z" fill="#DC2626"/>
    <path d="M46 69 Q64 73 82 69" stroke="#FBBF24" stroke-width="3" fill="none"/>
    <!-- Legs -->
    <rect x="42" y="80" width="11" height="20" rx="5" fill="#475569"/>
    <rect x="72" y="80" width="11" height="20" rx="5" fill="#475569"/>
    <!-- Head & Ear -->
    <circle cx="38" cy="56" r="18" fill="#64748B"/>
    <ellipse cx="48" cy="56" rx="10" ry="14" fill="#94A3B8"/>
    <!-- Trunk -->
    <path d="M23 58 Q14 70 21 82 Q26 87 30 82" stroke="#64748B" stroke-width="8" stroke-linecap="round" fill="none"/>
    <!-- Tusk & Eye -->
    <path d="M27 65 Q20 71 25 74" stroke="#FFFBEB" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <circle cx="32" cy="51" r="2.6" fill="#0F172A"/>
    <circle cx="32.8" cy="50.2" r="0.9" fill="#FFF"/>
  </svg>`,

  sinhaya: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#FEF3C7"/>
    <ellipse cx="60" cy="103" rx="38" ry="7" fill="#FDE68A"/>
    <!-- Mane -->
    <circle cx="60" cy="56" r="32" fill="#B45309"/>
    <circle cx="60" cy="56" r="27" fill="#D97706"/>
    <!-- Face -->
    <circle cx="60" cy="58" r="21" fill="#FBBF24"/>
    <!-- Ears -->
    <circle cx="42" cy="39" r="6" fill="#F59E0B"/>
    <circle cx="78" cy="39" r="6" fill="#F59E0B"/>
    <!-- Crown/flag accent -->
    <path d="M49 34 L54 24 L60 32 L66 24 L71 34 Z" fill="#DC2626"/>
    <!-- Eyes & Nose -->
    <circle cx="52" cy="55" r="2.8" fill="#1C1917"/>
    <circle cx="68" cy="55" r="2.8" fill="#1C1917"/>
    <polygon points="56,62 64,62 60,67" fill="#92400E"/>
    <path d="M54 70 Q60 75 66 70" stroke="#78350F" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  </svg>`,

  lanka: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#DBEAFE"/>
    <!-- Ocean waves -->
    <path d="M12 94 Q28 86 44 94 T76 94 T108 94" stroke="#3B82F6" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M18 104 Q34 97 50 104 T82 104 T102 104" stroke="#60A5FA" stroke-width="3" stroke-linecap="round" fill="none"/>
    <!-- Sri Lanka Island Teardrop Silhouette -->
    <path d="M56 20 C64 26 75 40 78 58 C80 74 72 88 58 88 C45 88 41 75 42 58 C43 42 48 26 56 20 Z" fill="#15803D" stroke="#FDE047" stroke-width="2.5"/>
    <!-- Tiny heart / star in center -->
    <circle cx="59" cy="60" r="6" fill="#FBBF24"/>
    <circle cx="59" cy="60" r="2.5" fill="#DC2626"/>
  </svg>`,

  sigiriya: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#E0F2FE"/>
    <circle cx="92" cy="28" r="13" fill="#FDE047"/>
    <!-- Jungle base -->
    <path d="M0 92 Q30 82 60 90 T120 88 L120 120 L0 120 Z" fill="#16A34A"/>
    <!-- Sigiriya Lion Rock -->
    <path d="M32 92 L40 36 L80 34 L89 92 Z" fill="#9A3412"/>
    <path d="M40 36 L80 34 L76 46 L43 47 Z" fill="#C2410C"/>
    <!-- Sky palace bricks on top -->
    <rect x="46" y="28" width="28" height="7" rx="2" fill="#FDBA74"/>
    <!-- Clouds -->
    <ellipse cx="26" cy="30" rx="14" ry="6" fill="#FFFFFF"/>
  </svg>`,

  nelum: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#EFF6FF"/>
    <!-- Water & Lily pad -->
    <ellipse cx="60" cy="92" rx="44" ry="12" fill="#38BDF8" opacity="0.35"/>
    <ellipse cx="60" cy="86" rx="34" ry="9" fill="#16A34A"/>
    <!-- Lotus petals -->
    <path d="M60 82 C36 74 28 52 38 42 C46 50 54 64 60 82 Z" fill="#F472B6"/>
    <path d="M60 82 C84 74 92 52 82 42 C74 50 66 64 60 82 Z" fill="#F472B6"/>
    <path d="M60 82 C44 64 44 36 60 24 C76 36 76 64 60 82 Z" fill="#EC4899"/>
    <path d="M60 82 C50 66 52 44 60 32 C68 44 70 66 60 82 Z" fill="#FBCFE8"/>
    <circle cx="60" cy="56" r="4" fill="#FACC15"/>
  </svg>`,

  dagaba: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#EEF2FF"/>
    <circle cx="24" cy="26" r="10" fill="#FDE047"/>
    <!-- Green lawn -->
    <rect x="0" y="92" width="120" height="28" fill="#22C55E"/>
    <!-- Stupa base -->
    <rect x="24" y="84" width="72" height="10" rx="3" fill="#CBD5E1"/>
    <!-- White Dome -->
    <path d="M30 84 C30 46 90 46 90 84 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
    <!-- Golden spire -->
    <rect x="54" y="40" width="12" height="8" fill="#F59E0B"/>
    <polygon points="56,40 64,40 60,18" fill="#FBBF24"/>
    <circle cx="60" cy="16" r="3" fill="#FEF08A"/>
  </svg>`,

  beraya: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#FFF1F2"/>
    <!-- Drum strap -->
    <path d="M28 48 Q60 22 92 48" stroke="#DC2626" stroke-width="4" fill="none"/>
    <!-- Traditional barrel drum -->
    <path d="M24 52 Q60 40 96 52 L96 80 Q60 92 24 80 Z" fill="#92400E"/>
    <!-- Decorative lacing -->
    <path d="M32 52 L44 82 L56 49 L68 83 L80 51 L90 80" stroke="#FDE68A" stroke-width="2.5" fill="none"/>
    <!-- Drum heads -->
    <ellipse cx="24" cy="66" rx="7" ry="15" fill="#FEF3C7" stroke="#78350F" stroke-width="2"/>
    <ellipse cx="96" cy="66" rx="7" ry="15" fill="#FEF3C7" stroke="#78350F" stroke-width="2"/>
    <!-- Musical notes -->
    <text x="50" y="34" font-size="16" fill="#E11D48">♪ ♫</text>
  </svg>`,

  kodiya: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#FEF9C3"/>
    <!-- Flagpole -->
    <rect x="20" y="20" width="5" height="84" rx="2.5" fill="#78350F"/>
    <circle cx="22.5" cy="18" r="4" fill="#F59E0B"/>
    <!-- Flag frame -->
    <rect x="25" y="25" width="76" height="48" rx="4" fill="#FBBF24"/>
    <!-- Green & Orange stripes -->
    <rect x="29" y="29" width="10" height="40" fill="#15803D"/>
    <rect x="39" y="29" width="10" height="40" fill="#EA580C"/>
    <!-- Maroon field -->
    <rect x="52" y="29" width="45" height="40" fill="#7F1D1D"/>
    <!-- Golden lion silhouette -->
    <circle cx="74" cy="48" r="10" fill="#FBBF24"/>
    <path d="M68 50 L82 40" stroke="#FDE047" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  the: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#ECFDF5"/>
    <!-- Steam -->
    <path d="M46 36 Q42 26 48 18" stroke="#6EE7B7" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M60 34 Q56 24 62 16" stroke="#6EE7B7" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M74 36 Q70 26 76 18" stroke="#6EE7B7" stroke-width="3" stroke-linecap="round" fill="none"/>
    <!-- Saucer -->
    <ellipse cx="60" cy="90" rx="34" ry="8" fill="#10B981"/>
    <!-- Cup -->
    <path d="M34 46 L86 46 L78 86 L42 86 Z" fill="#FFFFFF" stroke="#059669" stroke-width="3"/>
    <path d="M84 52 C96 52 96 72 81 74" stroke="#059669" stroke-width="4" fill="none"/>
    <!-- Tea leaf emblem -->
    <path d="M54 68 Q60 54 68 62 Q62 74 54 68 Z" fill="#16A34A"/>
  </svg>`,

  gaha: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#ECFEFF"/>
    <ellipse cx="60" cy="100" rx="38" ry="8" fill="#86EFAC"/>
    <!-- Curved trunk -->
    <path d="M56 98 Q50 70 62 44" stroke="#92400E" stroke-width="10" stroke-linecap="round" fill="none"/>
    <!-- Coconuts -->
    <circle cx="57" cy="48" r="5" fill="#78350F"/>
    <circle cx="65" cy="49" r="5" fill="#78350F"/>
    <!-- Palm fronds -->
    <path d="M62 42 Q34 30 22 46 Q42 44 62 42 Z" fill="#16A34A"/>
    <path d="M62 42 Q88 28 100 44 Q80 44 62 42 Z" fill="#15803D"/>
    <path d="M62 42 Q44 18 32 22 Q48 32 62 42 Z" fill="#22C55E"/>
    <path d="M62 42 Q78 16 90 22 Q74 32 62 42 Z" fill="#22C55E"/>
  </svg>`,

  monara: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#F0FDF4"/>
    <!-- Tail fan -->
    <circle cx="60" cy="58" r="36" fill="#10B981"/>
    <circle cx="38" cy="42" r="6" fill="#1D4ED8"/><circle cx="38" cy="42" r="2.5" fill="#FACC15"/>
    <circle cx="60" cy="30" r="6" fill="#1D4ED8"/><circle cx="60" cy="30" r="2.5" fill="#FACC15"/>
    <circle cx="82" cy="42" r="6" fill="#1D4ED8"/><circle cx="82" cy="42" r="2.5" fill="#FACC15"/>
    <circle cx="32" cy="64" r="6" fill="#1D4ED8"/><circle cx="32" cy="64" r="2.5" fill="#FACC15"/>
    <circle cx="88" cy="64" r="6" fill="#1D4ED8"/><circle cx="88" cy="64" r="2.5" fill="#FACC15"/>
    <!-- Body & Neck -->
    <ellipse cx="60" cy="78" rx="14" ry="18" fill="#1E40AF"/>
    <rect x="55" y="48" width="10" height="24" rx="5" fill="#1D4ED8"/>
    <circle cx="60" cy="47" r="8" fill="#1D4ED8"/>
    <!-- Beak & Crest -->
    <polygon points="66,46 74,48 66,51" fill="#F59E0B"/>
    <circle cx="62" cy="45" r="1.8" fill="#FFF"/>
  </svg>`,

  ira: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#FFFBEB"/>
    <!-- Rays -->
    <g stroke="#F59E0B" stroke-width="5" stroke-linecap="round">
      <line x1="60" y1="14" x2="60" y2="24"/><line x1="60" y1="96" x2="60" y2="106"/>
      <line x1="14" y1="60" x2="24" y2="60"/><line x1="96" y1="60" x2="106" y2="60"/>
      <line x1="27" y1="27" x2="35" y2="35"/><line x1="85" y1="85" x2="93" y2="93"/>
      <line x1="93" y1="27" x2="85" y2="35"/><line x1="35" y1="85" x2="27" y2="93"/>
    </g>
    <circle cx="60" cy="60" r="26" fill="#FBBF24"/>
    <circle cx="52" cy="56" r="2.6" fill="#78350F"/>
    <circle cx="68" cy="56" r="2.6" fill="#78350F"/>
    <path d="M52 66 Q60 72 68 66" stroke="#78350F" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  </svg>`,

  pahana: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#FEF2F2"/>
    <!-- Glow -->
    <circle cx="60" cy="36" r="22" fill="#FDE68A" opacity="0.6"/>
    <!-- Flame -->
    <path d="M60 20 C68 32 68 42 60 44 C52 42 52 32 60 20 Z" fill="#F97316"/>
    <path d="M60 27 C64 34 64 41 60 43 C56 41 56 34 60 27 Z" fill="#FEF08A"/>
    <!-- Brass Oil Dish & Stand -->
    <path d="M34 52 Q60 66 86 52 L76 64 L44 64 Z" fill="#D97706"/>
    <rect x="56" y="64" width="8" height="24" fill="#B45309"/>
    <ellipse cx="60" cy="92" rx="22" ry="6" fill="#D97706"/>
  </svg>`,

  amba: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#FEFCE8"/>
    <!-- Stem & leaf -->
    <path d="M62 24 Q64 16 70 16" stroke="#78350F" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <path d="M63 25 Q82 18 86 30 Q72 34 63 25 Z" fill="#16A34A"/>
    <!-- Mango body -->
    <path d="M58 26 C84 26 90 54 78 78 C68 96 44 96 36 80 C28 62 36 26 58 26 Z" fill="#F59E0B"/>
    <path d="M46 42 C42 56 44 70 50 78" stroke="#FDE68A" stroke-width="4" stroke-linecap="round" fill="none"/>
  </svg>`,

  amma: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" rx="22" fill="#FDF2F8"/>
    <!-- Hair bun & lotus clip -->
    <circle cx="80" cy="40" r="11" fill="#1C1917"/>
    <circle cx="76" cy="36" r="4" fill="#F472B6"/>
    <!-- Sari shoulder -->
    <path d="M26 106 C30 78 90 78 94 106 Z" fill="#0F766E"/>
    <path d="M36 106 L74 82 L88 106 Z" fill="#F59E0B"/>
    <!-- Face & Hair -->
    <circle cx="60" cy="54" r="22" fill="#8D5524"/>
    <path d="M38 50 C38 30 82 30 82 50 C74 40 46 40 38 50 Z" fill="#1C1917"/>
    <circle cx="52" cy="54" r="2.4" fill="#1C1917"/>
    <circle cx="68" cy="54" r="2.4" fill="#1C1917"/>
    <circle cx="60" cy="46" r="2" fill="#EF4444"/>
    <path d="M53 63 Q60 69 67 63" stroke="#3F1D0B" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  </svg>`
};

// Ages 5-10 History-linked Alphabet & Word Chapters
export const KIDS_HISTORY_CHAPTERS = [
  {
    id: 'ch-lions',
    title: 'Chapter 1: Island of Lions & Sky Rock',
    sinhalaTitle: 'සිංහලේ සහ සීගිරිය',
    icon: '🦁',
    historyStory:
      'Long ago, Sri Lanka was called Sinhalē — the Island of Lions! Over 1,500 years ago, King Kashyapa built an amazing palace in the clouds on top of Sigiriya, a giant rock shaped like a resting lion.',
    funFact: 'Sigiriya still has ancient colorful wall paintings and water gardens that work when it rains!',
    stickerReward: { id: 'stk-lion', name: 'Golden Lion Crest', art: 'sinhaya' },
    cards: [
      {
        id: 'k-a-aliya',
        letter: 'අ',
        letterSound: 'a',
        word: 'අලියා',
        syllables: ['අ', 'ලි', 'යා'],
        phonetic: 'A-li-yā',
        meaning: 'Elephant',
        art: 'aliya',
        historyLink: 'Sri Lankan kings rode decorated elephants in grand parades!'
      },
      {
        id: 'k-sa-sinhaya',
        letter: 'ස',
        letterSound: 'sa',
        word: 'සිංහයා',
        syllables: ['සිං', 'හ', 'යා'],
        phonetic: 'Sin-ha-yā',
        meaning: 'Lion',
        art: 'sinhaya',
        historyLink: 'The golden lion is the proud symbol on Sri Lanka’s flag.'
      },
      {
        id: 'k-la-lanka',
        letter: 'ල',
        letterSound: 'la',
        word: 'ලංකා',
        syllables: ['ලං', 'කා'],
        phonetic: 'Lan-kā',
        meaning: 'Sri Lanka',
        art: 'lanka',
        historyLink: '"Lankā" means "resplendent island" in ancient stories.'
      },
      {
        id: 'k-ka-kodiya',
        letter: 'ක',
        letterSound: 'ka',
        word: 'කොඩිය',
        syllables: ['කො', 'ඩි', 'ය'],
        phonetic: 'Ko-di-ya',
        meaning: 'Flag',
        art: 'kodiya',
        historyLink: 'The Sri Lankan flag honors all communities living together on the island.'
      }
    ]
  },
  {
    id: 'ch-kingdoms',
    title: 'Chapter 2: Ancient Lakes & White Stupas',
    sinhalaTitle: 'අනුරාධපුර රාජධානිය',
    icon: '🪷',
    historyStory:
      'Over 2,000 years ago in Anuradhapura and Polonnaruwa, clever Sri Lankan kings built huge man-made lakes called "wewa" to water rice fields, and snowy-white stupas beside pink lotus ponds.',
    funFact: 'Those ancient lakes were so well built that farmers still use them today!',
    stickerReward: { id: 'stk-lotus', name: 'Royal Lotus', art: 'nelum' },
    cards: [
      {
        id: 'k-na-nelum',
        letter: 'න',
        letterSound: 'na',
        word: 'නෙළුම්',
        syllables: ['නෙ', 'ළුම්'],
        phonetic: 'Ne-lum',
        meaning: 'Lotus Flower',
        art: 'nelum',
        historyLink: 'Sri Lanka’s national flower, seen carved into ancient stone steps!'
      },
      {
        id: 'k-da-dagaba',
        letter: 'ද',
        letterSound: 'dha',
        word: 'දාගැබ',
        syllables: ['දා', 'ගැ', 'බ'],
        phonetic: 'Dā-gæ-ba',
        meaning: 'Stupa / Pagoda',
        art: 'dagaba',
        historyLink: 'Ruwanwelisaya Dāgæba is one of the tallest ancient brick monuments on Earth.'
      },
      {
        id: 'k-ba-beraya',
        letter: 'බ',
        letterSound: 'ba',
        word: 'බෙරය',
        syllables: ['බෙ', 'ර', 'ය'],
        phonetic: 'Be-ra-ya',
        meaning: 'Festival Drum',
        art: 'beraya',
        historyLink: 'Drummers play rhythms passed down for centuries in Kandy’s Esala Perahera.'
      },
      {
        id: 'k-si-sigiriya',
        letter: 'සී',
        letterSound: 'sī',
        word: 'සීගිරිය',
        syllables: ['සී', 'ගි', 'රි', 'ය'],
        phonetic: 'Sī-gi-ri-ya',
        meaning: 'Sigiriya Rock',
        art: 'sigiriya',
        historyLink: 'Climb between giant lion paws to reach the ancient summit!'
      }
    ]
  },
  {
    id: 'ch-hills',
    title: 'Chapter 3: Misty Mountains & Ceylon Tea',
    sinhalaTitle: 'කඳුකරය සහ තේ',
    icon: '🦚',
    historyStory:
      'Explorers sailed across oceans looking for Sri Lanka’s sweet cinnamon spice. Later, bright green tea bushes covered the misty hills around Kandy, Nuwara Eliya, and Ella, where peacocks dance in the morning!',
    funFact: 'Sri Lankan tea is famous around the world under its historic name: Ceylon Tea.',
    stickerReward: { id: 'stk-peacock', name: 'Hill Country Peacock', art: 'monara' },
    cards: [
      {
        id: 'k-tha-the',
        letter: 'ත',
        letterSound: 'tha',
        word: 'තේ',
        syllables: ['තේ'],
        phonetic: 'Thē',
        meaning: 'Tea',
        art: 'the',
        historyLink: 'Grown in misty emerald hills and shared with every visitor.'
      },
      {
        id: 'k-ga-gaha',
        letter: 'ග',
        letterSound: 'ga',
        word: 'ගහ',
        syllables: ['ග', 'හ'],
        phonetic: 'Ga-ha',
        meaning: 'Tree',
        art: 'gaha',
        historyLink: 'Coconut trees ("pol gaha") give food, shade, and woven roofs!'
      },
      {
        id: 'k-ma-monara',
        letter: 'ම',
        letterSound: 'ma',
        word: 'මොණරා',
        syllables: ['මො', 'ණ', 'රා'],
        phonetic: 'Mo-na-rā',
        meaning: 'Peacock',
        art: 'monara',
        historyLink: 'Peacocks appear in Sri Lankan folk dances and temple art.'
      }
    ]
  },
  {
    id: 'ch-home',
    title: 'Chapter 4: Sun, Mangoes & Family Lamp',
    sinhalaTitle: 'අවුරුදු සහ ගෙදර',
    icon: '🪔',
    historyStory:
      'Every April, Sri Lankans celebrate Aluth Avurudu when the sun moves across the sky. Families light the brass oil lamp (pahana), share sweet mangoes, and honor Amma and Thaththa!',
    funFact: 'Games, swings, and special milk-rice ("kiribath") make Avurudu the happiest holiday of the year.',
    stickerReward: { id: 'stk-lamp', name: 'Avurudu Oil Lamp', art: 'pahana' },
    cards: [
      {
        id: 'k-i-ira',
        letter: 'ඉ',
        letterSound: 'i',
        word: 'ඉර',
        syllables: ['ඉ', 'ර'],
        phonetic: 'I-ra',
        meaning: 'Sun',
        art: 'ira',
        historyLink: 'Sri Lanka’s New Year follows the journey of the warm tropical sun.'
      },
      {
        id: 'k-pa-pahana',
        letter: 'ප',
        letterSound: 'pa',
        word: 'පහන',
        syllables: ['ප', 'හ', 'න'],
        phonetic: 'Pa-ha-na',
        meaning: 'Oil Lamp',
        art: 'pahana',
        historyLink: 'Lit at celebrations to welcome light, peace, and good fortune.'
      },
      {
        id: 'k-a-amba',
        letter: 'අ',
        letterSound: 'a',
        word: 'අඹ',
        syllables: ['අ', 'ඹ'],
        phonetic: 'Am-ba',
        meaning: 'Mango',
        art: 'amba',
        historyLink: 'Backyard mango trees are every Sri Lankan kid’s favorite summer treat!'
      },
      {
        id: 'k-a-amma',
        letter: 'අ',
        letterSound: 'a',
        word: 'අම්මා',
        syllables: ['අම්', 'මා'],
        phonetic: 'Am-mā',
        meaning: 'Mom',
        art: 'amma',
        historyLink: 'At the start of Avurudu, kids bow to Amma and Thaththa for blessings.'
      }
    ]
  }
];

// Pure letter-tile spelling puzzles for Ages 5-10 (direct concatenation, no hidden vowel-sign bugs)
export const KIDS_WORD_PUZZLES = [
  {
    id: 'kw1',
    word: 'ඉර',
    phonetic: 'I-ra',
    meaning: 'Sun',
    art: 'ira',
    letters: ['ඉ', 'ර'],
    extraDistractors: ['ග', 'ම']
  },
  {
    id: 'kw2',
    word: 'ගහ',
    phonetic: 'Ga-ha',
    meaning: 'Tree',
    art: 'gaha',
    letters: ['ග', 'හ'],
    extraDistractors: ['ස', 'ල']
  },
  {
    id: 'kw3',
    word: 'අඹ',
    phonetic: 'Am-ba',
    meaning: 'Mango',
    art: 'amba',
    letters: ['අ', 'ඹ'],
    extraDistractors: ['න', 'ප']
  },
  {
    id: 'kw4',
    word: 'පහන',
    phonetic: 'Pa-ha-na',
    meaning: 'Oil Lamp',
    art: 'pahana',
    letters: ['ප', 'හ', 'න'],
    extraDistractors: ['ග', 'ද']
  },
  {
    id: 'kw5',
    word: 'මල',
    phonetic: 'Ma-la',
    meaning: 'Flower',
    art: 'nelum',
    letters: ['ම', 'ල'],
    extraDistractors: ['බ', 'ත']
  },
  {
    id: 'kw6',
    word: 'මම',
    phonetic: 'Ma-ma',
    meaning: 'Me / I',
    art: 'amma',
    letters: ['ම', 'ම'],
    extraDistractors: ['ල', 'න']
  }
];

// Traditional වැලිපිල්ල (Wælipilla) Sand Tray Letters — Simple Sinhala Alphabet (31 letters: 12 Vowels + 19 Consonants)
// Each letter includes a techniqueTip slot ready for detailed stroke-by-stroke instructions.
export const SAND_TRAY_LETTERS = [
  // 12 Vowels (ස්වර)
  { letter: 'අ', group: 'vowel', sound: 'a', example: 'අලියා (Elephant)', techniqueTip: 'Trace smoothly along the curved guide in the sand.' },
  { letter: 'ආ', group: 'vowel', sound: 'ā', example: 'ආයුබෝවන් (Hello)', techniqueTip: 'Trace අ first, then curve the long tail on the right.' },
  { letter: 'ඇ', group: 'vowel', sound: 'æ', example: 'ඇස (Eye)', techniqueTip: 'Trace අ and add the rounded side loop cleanly.' },
  { letter: 'ඈ', group: 'vowel', sound: 'ǣ', example: 'ඈත (Far away)', techniqueTip: 'Trace ඇ and sweep the extended curve smoothly.' },
  { letter: 'ඉ', group: 'vowel', sound: 'i', example: 'ඉර (Sun)', techniqueTip: 'Follow the gentle swirling waves carefully in the sand.' },
  { letter: 'ඊ', group: 'vowel', sound: 'ī', example: 'ඊතලය (Arrow)', techniqueTip: 'Trace the curved crown and neat lower loop.' },
  { letter: 'උ', group: 'vowel', sound: 'u', example: 'උයන (Garden)', techniqueTip: 'Start with a smooth curve and sweep gently around.' },
  { letter: 'ඌ', group: 'vowel', sound: 'ū', example: 'ඌරා (Boar)', techniqueTip: 'Trace උ first, then add the graceful tail curve.' },
  { letter: 'එ', group: 'vowel', sound: 'e', example: 'එළුවා (Goat)', techniqueTip: 'Follow the smooth rounded bowl and top curl.' },
  { letter: 'ඒ', group: 'vowel', sound: 'ē', example: 'ඒක (That one)', techniqueTip: 'Trace එ and finish with the rising upper flag.' },
  { letter: 'ඔ', group: 'vowel', sound: 'o', example: 'ඔරුව (Canoe)', techniqueTip: 'Trace the cozy double-loop curl evenly in the sand.' },
  { letter: 'ඕ', group: 'vowel', sound: 'ō', example: 'ඕලු (Water Lily)', techniqueTip: 'Trace ඔ and curve the long accent gently at the top.' },

  // 19 Consonants (ව්‍යංජන)
  { letter: 'ක', group: 'consonant', sound: 'ka', example: 'කොඩිය (Flag)', techniqueTip: 'Trace the rounded twin arches and finish with the curl.' },
  { letter: 'ග', group: 'consonant', sound: 'ga', example: 'ගහ (Tree)', techniqueTip: 'Trace one smooth arch, like a hill in Sri Lanka.' },
  { letter: 'ජ', group: 'consonant', sound: 'ja', example: 'ජලය (Water)', techniqueTip: 'Follow the upper curl and sweep smoothly into the base.' },
  { letter: 'ට', group: 'consonant', sound: 'ta', example: 'ටිකට් (Ticket)', techniqueTip: 'Trace a neat round curve like a smiling crescent.' },
  { letter: 'ඩ', group: 'consonant', sound: 'da', example: 'ඩොල්ෆින් (Dolphin)', techniqueTip: 'Trace the twin rounded bumps in one steady motion.' },
  { letter: 'ණ', group: 'consonant', sound: 'ṇa', example: 'මොණරා (Peacock)', techniqueTip: 'Follow the graceful double arches and curled tail.' },
  { letter: 'ත', group: 'consonant', sound: 'tha', example: 'තේ (Tea)', techniqueTip: 'Trace smoothly around the rounded crown.' },
  { letter: 'ද', group: 'consonant', sound: 'dha', example: 'දාගැබ (Stupa)', techniqueTip: 'Curve smoothly downward and tuck the tail inside.' },
  { letter: 'න', group: 'consonant', sound: 'na', example: 'නෙළුම් (Lotus)', techniqueTip: 'Curve softly up, over, and curl neatly underneath.' },
  { letter: 'ප', group: 'consonant', sound: 'pa', example: 'පහන (Oil Lamp)', techniqueTip: 'Trace the wide open bowl with a gentle flick.' },
  { letter: 'බ', group: 'consonant', sound: 'ba', example: 'බෙරය (Drum)', techniqueTip: 'Follow the double rounded curves in one steady motion.' },
  { letter: 'ම', group: 'consonant', sound: 'ma', example: 'මල (Flower)', techniqueTip: 'Swirl around smoothly like a curled seashell.' },
  { letter: 'ය', group: 'consonant', sound: 'ya', example: 'යහළුවා (Friend)', techniqueTip: 'Trace the two cozy dips side by side in the sand.' },
  { letter: 'ර', group: 'consonant', sound: 'ra', example: 'රට (Country)', techniqueTip: 'A single smooth teardrop loop — great first sand letter!' },
  { letter: 'ල', group: 'consonant', sound: 'la', example: 'ලංකා (Sri Lanka)', techniqueTip: 'Begin in the center and loop smoothly outward.' },
  { letter: 'ව', group: 'consonant', sound: 'wa', example: 'වතුර (Water)', techniqueTip: 'A graceful curved loop flowing smoothly to the right.' },
  { letter: 'ස', group: 'consonant', sound: 'sa', example: 'සිංහයා (Lion)', techniqueTip: 'Follow the twin graceful curls steadily across the sand.' },
  { letter: 'හ', group: 'consonant', sound: 'ha', example: 'හඳ (Moon)', techniqueTip: 'Start on the left and swing smoothly around the top arch.' },
  { letter: 'ළ', group: 'consonant', sound: 'ḷa', example: 'ළමයා (Child)', techniqueTip: 'Trace the rounded body and sweep neatly around the bottom curl.' }
];

// 5 Fountain Ink Pen Colors for Ruled Paper (රූල් කොළය)
export const INK_PEN_COLORS = [
  { id: 'blue', name: 'Royal Blue', hex: '#1d4ed8', guideTint: 'rgba(29, 78, 216, 0.28)', glow: 'rgba(29, 78, 216, 0.22)' },
  { id: 'red', name: 'Ruby Red', hex: '#dc2626', guideTint: 'rgba(220, 38, 38, 0.28)', glow: 'rgba(220, 38, 38, 0.22)' },
  { id: 'green', name: 'Emerald Green', hex: '#15803d', guideTint: 'rgba(21, 128, 61, 0.28)', glow: 'rgba(21, 128, 61, 0.22)' },
  { id: 'purple', name: 'Royal Purple', hex: '#7e22ce', guideTint: 'rgba(126, 34, 206, 0.28)', glow: 'rgba(126, 34, 206, 0.22)' },
  { id: 'orange', name: 'Sunset Orange', hex: '#ea580c', guideTint: 'rgba(234, 88, 12, 0.28)', glow: 'rgba(234, 88, 12, 0.22)' }
];

// 10 Simple 2-to-3-Letter Sinhala Words with Mixed Colors to Trace on Ruled Paper
export const RULED_PAPER_WORDS = [
  {
    id: 'rp-ira',
    word: 'ඉර',
    phonetic: 'I-ra',
    meaning: 'Sun',
    icon: '☀️',
    letters: [
      { char: 'ඉ', colorId: 'blue' },
      { char: 'ර', colorId: 'red' }
    ]
  },
  {
    id: 'rp-gaha',
    word: 'ගහ',
    phonetic: 'Ga-ha',
    meaning: 'Tree',
    icon: '🌴',
    letters: [
      { char: 'ග', colorId: 'green' },
      { char: 'හ', colorId: 'orange' }
    ]
  },
  {
    id: 'rp-mala',
    word: 'මල',
    phonetic: 'Ma-la',
    meaning: 'Flower',
    icon: '🌺',
    letters: [
      { char: 'ම', colorId: 'purple' },
      { char: 'ල', colorId: 'red' }
    ]
  },
  {
    id: 'rp-mama',
    word: 'මම',
    phonetic: 'Ma-ma',
    meaning: 'I / Me',
    icon: '🙋',
    letters: [
      { char: 'ම', colorId: 'blue' },
      { char: 'ම', colorId: 'green' }
    ]
  },
  {
    id: 'rp-amba',
    word: 'අඹ',
    phonetic: 'Am-ba',
    meaning: 'Mango',
    icon: '🥭',
    letters: [
      { char: 'අ', colorId: 'orange' },
      { char: 'ඹ', colorId: 'green' }
    ]
  },
  {
    id: 'rp-rata',
    word: 'රට',
    phonetic: 'Ra-ta',
    meaning: 'Country',
    icon: '🇱🇰',
    letters: [
      { char: 'ර', colorId: 'red' },
      { char: 'ට', colorId: 'blue' }
    ]
  },
  {
    id: 'rp-handa',
    word: 'හඳ',
    phonetic: 'Han-da',
    meaning: 'Moon',
    icon: '🌙',
    letters: [
      { char: 'හ', colorId: 'purple' },
      { char: 'ඳ', colorId: 'orange' }
    ]
  },
  {
    id: 'rp-pahana',
    word: 'පහන',
    phonetic: 'Pa-ha-na',
    meaning: 'Oil Lamp',
    icon: '🪔',
    letters: [
      { char: 'ප', colorId: 'blue' },
      { char: 'හ', colorId: 'orange' },
      { char: 'න', colorId: 'green' }
    ]
  },
  {
    id: 'rp-beraya',
    word: 'බෙරය',
    phonetic: 'Be-ra-ya',
    meaning: 'Drum',
    icon: '🥁',
    letters: [
      { char: 'බෙ', colorId: 'red' },
      { char: 'ර', colorId: 'purple' },
      { char: 'ය', colorId: 'blue' }
    ]
  },
  {
    id: 'rp-wathura',
    word: 'වතුර',
    phonetic: 'Wa-thu-ra',
    meaning: 'Water',
    icon: '💧',
    letters: [
      { char: 'ව', colorId: 'green' },
      { char: 'තු', colorId: 'blue' },
      { char: 'ර', colorId: 'purple' }
    ]
  }
];

// ==================== GAME 1 (AGES 5-10): RIVER RAFT WORD CATCH ====================
export const KIDS_RIVER_WORDS = [
  { id: 'rv-ira', word: 'ඉර', letters: ['ඉ', 'ර'], distractors: ['ග', 'ම', 'ල'], phonetic: 'I-ra', meaning: 'Sun', emoji: '☀️', art: 'ira' },
  { id: 'rv-gaha', word: 'ගහ', letters: ['ග', 'හ'], distractors: ['ප', 'න', 'ර'], phonetic: 'Ga-ha', meaning: 'Tree', emoji: '🌴', art: 'gaha' },
  { id: 'rv-amba', word: 'අඹ', letters: ['අ', 'ඹ'], distractors: ['ස', 'ත', 'ල'], phonetic: 'Am-ba', meaning: 'Mango', emoji: '🥭', art: 'amba' },
  { id: 'rv-mala', word: 'මල', letters: ['ම', 'ල'], distractors: ['ග', 'හ', 'ප'], phonetic: 'Ma-la', meaning: 'Flower', emoji: '🪷', art: 'nelum' },
  { id: 'rv-pahana', word: 'පහන', letters: ['ප', 'හ', 'න'], distractors: ['ර', 'ග', 'ල'], phonetic: 'Pa-ha-na', meaning: 'Oil Lamp', emoji: '🪔', art: 'pahana' },
  { id: 'rv-lanka', word: 'ලංකා', letters: ['ලං', 'කා'], distractors: ['ම', 'ග', 'ත'], phonetic: 'Lan-kā', meaning: 'Sri Lanka', emoji: '🇱🇰', art: 'lanka' },
  { id: 'rv-kodiya', word: 'කොඩිය', letters: ['කො', 'ඩි', 'ය'], distractors: ['ල', 'ප', 'ම'], phonetic: 'Ko-di-ya', meaning: 'Flag', emoji: '🚩', art: 'kodiya' },
  { id: 'rv-beraya', word: 'බෙරය', letters: ['බෙ', 'ර', 'ය'], distractors: ['හ', 'ග', 'න'], phonetic: 'Be-ra-ya', meaning: 'Drum', emoji: '🥁', art: 'beraya' }
];

// ==================== GAME 2 (AGES 11-16): ISLAND EXPEDITION MAP ====================
export const EXPLORER_MAP_LANDMARKS = [
  {
    id: 'exp-anuradhapura',
    name: 'Anuradhapura',
    sinhalaName: 'අනුරාධපුරය',
    region: 'North Central Kingdom',
    icon: '🏛️',
    mapX: 356,
    mapY: 162,
    sceneTheme: 'stupa',
    intro:
      'Step into Sri Lanka’s first ancient capital, where snowy-white stupas rise beside shimmering man-made lakes built over 2,000 years ago.',
    discoveries: [
      {
        id: 'd-wewa',
        clue: 'Ancient kings engineered giant man-made reservoirs to irrigate rice fields across the dry zone.',
        english: 'Ancient Lake / Reservoir',
        word: 'වැව',
        phonetic: 'Wæ-wa',
        tiles: ['වැ', 'ව'],
        distractors: ['ග', 'ම', 'ර'],
        fact: 'Sri Lanka’s ancient “wewa” cascade systems are recognized as one of the world’s earliest sustainable water networks.'
      },
      {
        id: 'd-dagaba',
        clue: 'A towering bell-shaped sacred brick dome glowing white under the morning sun.',
        english: 'Stupa / Pagoda',
        word: 'දාගැබ',
        phonetic: 'Dā-gæ-ba',
        tiles: ['දා', 'ගැ', 'බ'],
        distractors: ['ප', 'න', 'ල'],
        fact: 'Ruwanwelisaya Dāgæba stands over 100 meters tall and was built by King Dutugemunu around 140 BCE.'
      },
      {
        id: 'd-nelum',
        clue: 'Sri Lanka’s national flower blooming across the tranquil ponds of the sacred city.',
        english: 'Lotus Flower',
        word: 'නෙළුම්',
        phonetic: 'Ne-lum',
        tiles: ['නෙ', 'ළුම්'],
        distractors: ['ක', 'ත', 'ස'],
        fact: 'Carved lotus motifs adorn ancient moonstones (Sandakada Pahana) at temple entrances.'
      }
    ]
  },
  {
    id: 'exp-sigiriya',
    name: 'Sigiriya Lion Rock',
    sinhalaName: 'සීගිරිය',
    region: 'Cultural Triangle',
    icon: '🦁',
    mapX: 392,
    mapY: 215,
    sceneTheme: 'sigiriya',
    intro:
      'Climb between colossal stone lion paws up a 200-meter volcanic monolith to King Kashyapa’s sky palace and Mirror Wall.',
    discoveries: [
      {
        id: 'd-parwathaya',
        clue: 'The towering granite rock fortress rising dramatically above the emerald jungle canopy.',
        english: 'Rock / Mountain',
        word: 'පර්වතය',
        phonetic: 'Par-wa-tha-ya',
        tiles: ['පර්', 'ව', 'ත', 'ය'],
        distractors: ['ම', 'ග', 'ල'],
        fact: 'Sigiriya is actually the hardened magma plug of an extinct ancient volcano.'
      },
      {
        id: 'd-chithra',
        clue: 'Vivid 5th-century frescoes painted in natural mineral pigments high on the sheltered rock cliff.',
        english: 'Painting / Fresco',
        word: 'චිත්‍ර',
        phonetic: 'Chi-thra',
        tiles: ['චි', 'ත්‍ර'],
        distractors: ['බ', 'න', 'ක'],
        fact: 'Visitors over a thousand years ago wrote Sinhala poems admiring the paintings on the polished Mirror Wall.'
      },
      {
        id: 'd-rajamaligawa',
        clue: 'The royal summit complex with terraced pools, fountains, and panoramic island views.',
        english: 'Palace',
        word: 'මාලිගාව',
        phonetic: 'Mā-li-gā-wa',
        tiles: ['මා', 'ලි', 'ගා', 'ව'],
        distractors: ['ර', 'ත', 'ප'],
        fact: 'Sigiriya’s hydraulic water gardens still shoot fountains naturally during monsoon rains!'
      }
    ]
  },
  {
    id: 'exp-kandy',
    name: 'Kandy Hill Capital',
    sinhalaName: 'මහනුවර',
    region: 'Central Highlands',
    icon: '🥁',
    mapX: 378,
    mapY: 276,
    sceneTheme: 'kandy',
    intro:
      'Explore the last royal kingdom nestled around Kandy Lake, filled with rhythmic Kandyan drums, dancers, and mountain mist.',
    discoveries: [
      {
        id: 'd-nuwara',
        clue: 'Locals call Kandy “Maha Nuwara” — literally the Great Royal City in the hills.',
        english: 'City / Town',
        word: 'නුවර',
        phonetic: 'Nu-wa-ra',
        tiles: ['නු', 'ව', 'ර'],
        distractors: ['ක', 'ම', 'ල'],
        fact: 'Kandy remained an independent Sinhalese kingdom for centuries, protecting traditional dance, art, and music.'
      },
      {
        id: 'd-beraya',
        clue: 'The resonant double-headed Kandyan drum whose heartbeat leads the Esala Perahera procession.',
        english: 'Traditional Drum',
        word: 'බෙරය',
        phonetic: 'Be-ra-ya',
        tiles: ['බෙ', 'ර', 'ය'],
        distractors: ['ස', 'ත', 'හ'],
        fact: 'The Gæta Beraya is carved from jackfruit or kohomba wood and played with intricate hand rhythms.'
      },
      {
        id: 'd-natuma',
        clue: 'Leaping silver-crowned performers spinning to drumbeats during royal festivals.',
        english: 'Dance',
        word: 'නැටුම',
        phonetic: 'Næ-tu-ma',
        tiles: ['නැ', 'ටු', 'ම'],
        distractors: ['ප', 'ග', 'ව'],
        fact: 'Kandyan Ves dance movements were inspired by the graceful flight of eagles and elephants.'
      }
    ]
  },
  {
    id: 'exp-ella',
    name: 'Ella & Tea Hills',
    sinhalaName: 'ඇල්ල',
    region: 'Uva Highlands',
    icon: '🚂',
    mapX: 432,
    mapY: 320,
    sceneTheme: 'ella',
    intro:
      'Watch blue trains glide over the stone Nine Arch Bridge surrounded by rolling Ceylon tea gardens and thundering waterfalls.',
    discoveries: [
      {
        id: 'd-kanda',
        clue: 'Misty emerald peaks like Ella Rock and Little Adam’s Peak overlooking the valley.',
        english: 'Mountain / Hill',
        word: 'කන්ද',
        phonetic: 'Kan-da',
        tiles: ['කන්', 'ද'],
        distractors: ['ම', 'ර', 'ප'],
        fact: 'Sri Lanka’s hill country reaches over 2,500 meters at Pidurutalagala and sacred Sri Pada.'
      },
      {
        id: 'd-palama',
        clue: 'The famous Nine Arch viaduct built entirely of stone, brick, and cement — with zero steel!',
        english: 'Bridge',
        word: 'පාලම',
        phonetic: 'Pā-la-ma',
        tiles: ['පා', 'ල', 'ම'],
        distractors: ['න', 'ව', 'ත'],
        fact: 'Local master builder P. K. Appuhami helped complete the Nine Arch Bridge in 1921.'
      },
      {
        id: 'd-wathu',
        clue: 'Endless bright-green hillside estates producing world-famous Ceylon Tea.',
        english: 'Tea',
        word: 'තේ',
        phonetic: 'Thē',
        tiles: ['තේ'],
        distractors: ['ර', 'ග', 'ල'],
        fact: '“Thē” is offered to nearly every guest in Sri Lanka — often sweet with milk or spiced with ginger!'
      }
    ]
  },
  {
    id: 'exp-yala',
    name: 'Yala Safari Coast',
    sinhalaName: 'යාල',
    region: 'Southeast Wilderness',
    icon: '🐆',
    mapX: 468,
    mapY: 368,
    sceneTheme: 'yala',
    intro:
      'Track wildlife along golden lagoons and dry-zone forests — home to one of the highest leopard densities on Earth.',
    discoveries: [
      {
        id: 'd-kotiya',
        clue: 'The stealthy golden big cat resting on rocky outcrops at sunrise in Yala.',
        english: 'Leopard',
        word: 'දිවියා',
        phonetic: 'Di-wi-yā',
        tiles: ['දි', 'වි', 'යා'],
        distractors: ['ක', 'ම', 'හ'],
        fact: 'The Sri Lankan leopard (Panthera pardus kotiya) is a unique subspecies found nowhere else on Earth.'
      },
      {
        id: 'd-aliya',
        clue: 'Gentle herds gathering by watering holes in the warm evening light.',
        english: 'Elephant',
        word: 'අලියා',
        phonetic: 'A-li-yā',
        tiles: ['අ', 'ලි', 'යා'],
        distractors: ['ග', 'න', 'ර'],
        fact: 'Sri Lanka hosts the largest seasonal gathering of Asian elephants in the world.'
      },
      {
        id: 'd-wana',
        clue: 'Wild coastal forest sanctuary teeming with peacocks, deer, and hornbills.',
        english: 'Forest / Jungle',
        word: 'වනය',
        phonetic: 'Wa-na-ya',
        tiles: ['ව', 'න', 'ය'],
        distractors: ['ප', 'ල', 'බ'],
        fact: 'Ancient Sri Lankan kings declared wildlife sanctuaries over 2,200 years ago!'
      }
    ]
  },
  {
    id: 'exp-galle',
    name: 'Galle Fort & Coast',
    sinhalaName: 'ගාල්ල',
    region: 'Southern Ocean',
    icon: '⛵',
    mapX: 344,
    mapY: 416,
    sceneTheme: 'galle',
    intro:
      'Stroll atop 17th-century coral-stone ramparts watching turquoise Indian Ocean waves crash beside the white Galle Lighthouse.',
    discoveries: [
      {
        id: 'd-muhuda',
        clue: 'The sparkling turquoise Indian Ocean stretching endlessly past the fort walls.',
        english: 'Sea / Ocean',
        word: 'මුහුද',
        phonetic: 'Mu-hu-da',
        tiles: ['මු', 'හු', 'ද'],
        distractors: ['ර', 'ල', 'ක'],
        fact: 'Ancient spice ships from Arabia, China, and Rome traded cinnamon and gems at Galle’s natural harbor.'
      },
      {
        id: 'd-wella',
        clue: 'Warm palm-lined golden sands curving around Sri Lanka’s southern bays.',
        english: 'Beach / Shore',
        word: 'වෙරළ',
        phonetic: 'We-ra-la',
        tiles: ['වෙ', 'ර', 'ළ'],
        distractors: ['ම', 'න', 'ප'],
        fact: 'Notice the retroflex “ළ” at the end of “Werala” — a classic coastal Sinhala word!'
      },
      {
        id: 'd-oruwa',
        clue: 'Traditional wooden outrigger fishing boats sailing out at dawn.',
        english: 'Canoe / Boat',
        word: 'ඔරුව',
        phonetic: 'O-ru-wa',
        tiles: ['ඔ', 'රු', 'ව'],
        distractors: ['ග', 'ත', 'ස'],
        fact: 'Traditional Sri Lankan outrigger canoes are balanced with a sleek wooden stabilizer float.'
      }
    ]
  }
];

// ==================== GAME 3 (AGES 11-16): CEYLON EXPRESS TRAIN TRAIL ====================
export const CEYLON_TRAIN_STOPS = [
  {
    id: 'tr-1',
    station: 'Peradeniya Gardens',
    sinhalaStation: 'පේරාදෙණිය',
    scenery: 'gardens',
    clue: 'Giant bamboo groves and royal orchids line the Mahaweli River. Build the Sinhala word for "Garden":',
    english: 'Garden / Park',
    word: 'උයන',
    phonetic: 'U-ya-na',
    tiles: ['උ', 'ය', 'න'],
    distractors: ['ක', 'ම', 'ර'],
    fact: 'Peradeniya Royal Botanic Gardens began as a Kandyan royal pleasure garden in the 14th century!'
  },
  {
    id: 'tr-2',
    station: 'Ramboda Cascades',
    sinhalaStation: 'රම්බොඩ',
    scenery: 'waterfall',
    clue: 'Silver water plunges down emerald cliffs beside the mountain road! Build "Waterfall":',
    english: 'Waterfall',
    word: 'දිය ඇල්ල',
    phonetic: 'Di-ya æl-la',
    tiles: ['දි', 'ය', 'ඇල්', 'ල'],
    distractors: ['ම', 'ග', 'ප'],
    fact: 'Sri Lanka has over 380 named waterfalls — “Diya” means water and “Ælla” means cascade/fall!'
  },
  {
    id: 'tr-3',
    station: 'Matale Spice Valley',
    sinhalaStation: 'මාතලේ',
    scenery: 'spice',
    clue: 'Sweet aromatic bark that made ancient Sri Lanka famous across the seas. Build "Cinnamon":',
    english: 'Cinnamon',
    word: 'කුරුඳු',
    phonetic: 'Ku-run-du',
    tiles: ['කු', 'රු', 'ඳු'],
    distractors: ['න', 'ව', 'ත'],
    fact: 'True Ceylon cinnamon (Cinnamomum verum) is native to Sri Lanka and prized worldwide for its delicate sweetness.'
  },
  {
    id: 'tr-4',
    station: 'Nuwara Eliya Highlands',
    sinhalaStation: 'නුවරඑළිය',
    scenery: 'mist',
    clue: 'Cool white mountain mist drifts across the tea hills at dawn. Build "Mist / Fog":',
    english: 'Mist / Fog',
    word: 'මීදුම',
    phonetic: 'Mī-du-ma',
    tiles: ['මී', 'දු', 'ම'],
    distractors: ['ල', 'ර', 'ක'],
    fact: 'Nuwara Eliya means “City of Light” — its cool highland climate grows crisp tea, strawberries, and roses.'
  },
  {
    id: 'tr-5',
    station: 'Pattipola Summit',
    sinhalaStation: 'පට්ටිපොළ',
    scenery: 'clouds',
    clue: 'At 1,897m, this is Sri Lanka’s highest train station — right inside the sky! Build "Cloud":',
    english: 'Cloud',
    word: 'වලාකුළ',
    phonetic: 'Wa-lā-ku-la',
    tiles: ['ව', 'ලා', 'කු', 'ළ'],
    distractors: ['ප', 'න', 'හ'],
    fact: 'Pattipola sits next to Horton Plains National Park, a UNESCO cloud-forest plateau.'
  },
  {
    id: 'tr-6',
    station: 'Nine Arch Viaduct',
    sinhalaStation: 'ආරුක්කු නවය',
    scenery: 'bridge',
    clue: 'Our blue express chugs across the iconic curved stone viaduct! Build "Train":',
    english: 'Train',
    word: 'කෝච්චිය',
    phonetic: 'Kōch-chi-ya',
    tiles: ['කෝච්', 'චි', 'ය'],
    distractors: ['ම', 'ග', 'ර'],
    fact: 'In formal written Sinhala a train is “දුම්රිය” (Dum-ri-ya — smoke carriage), while in everyday speech everyone says “Kōchchiya”!'
  },
  {
    id: 'tr-7',
    station: 'Hikkaduwa Coral Bay',
    sinhalaStation: 'හික්කඩුව',
    scenery: 'ocean',
    clue: 'Descending to the southern coast, sea turtles glide over colorful reefs. Build "Turtle":',
    english: 'Sea Turtle',
    word: 'කැස්බෑවා',
    phonetic: 'Kæs-bǣ-wā',
    tiles: ['කැස්', 'බෑ', 'වා'],
    distractors: ['ල', 'න', 'ප'],
    fact: 'Five of the world’s seven sea turtle species come ashore to nest on Sri Lanka’s sandy beaches!'
  },
  {
    id: 'tr-8',
    station: 'Sri Lanka Finale',
    sinhalaStation: 'ශ්‍රී ලංකාව',
    scenery: 'sunset',
    clue: 'Golden tropical sunset illuminates the entire teardrop island! Build "Island":',
    english: 'Island',
    word: 'දූපත',
    phonetic: 'Dū-pa-tha',
    tiles: ['දූ', 'ප', 'ත'],
    distractors: ['ර', 'ම', 'ක'],
    fact: 'Sri Lanka is lovingly called the “Pearl of the Indian Ocean” — “Dūpatha” means island in Sinhala!'
  }
];

// Teacher Padmini's Video Library (Placeholders ready for Ages 11-16 & 17+ Advanced)
export const PADMINI_VIDEO_LIBRARY = [
  {
    id: 'vid-11-1',
    ageGroup: '11-16',
    module: 'Module 1 • Reading & Roots',
    title: 'Reading Real Sinhala Words: From Letters to Street Signs',
    sinhalaTitle: 'අකුරු වලින් වචන කියවමු',
    duration: '12 min (Planned)',
    teacher: 'Teacher Padmini',
    summary:
      'Bridge the gap between recognizing single letters and reading shop signs, family texts, and food labels in Sri Lanka.',
    objectives: ['Spot Pillam vowel signs quickly', 'Read 15 everyday Sri Lankan food & place names', 'Mini reading challenge']
  },
  {
    id: 'vid-11-2',
    ageGroup: '11-16',
    module: 'Module 2 • Island Chronicles',
    title: 'Heroes of Ancient Sri Lanka: Dutugemunu & Parakramabahu',
    sinhalaTitle: 'ශ්‍රී ලංකාවේ ඉතිහාස කතා',
    duration: '15 min (Planned)',
    teacher: 'Teacher Padmini',
    summary:
      'Learn key Sinhala history vocabulary through dramatic stories of ancient kingdoms, reservoirs, and Kandyan heritage.',
    objectives: ['Historical nouns & action verbs', 'Timeline of ancient capitals', 'Comprehension check']
  },
  {
    id: 'vid-11-3',
    ageGroup: '11-16',
    module: 'Module 3 • Heritage Confidence',
    title: 'Speaking with Elders & Relatives Without Switching to English',
    sinhalaTitle: 'වැඩිහිටියන් සමඟ කතාබහ',
    duration: '14 min (Planned)',
    teacher: 'Teacher Padmini',
    summary:
      'Master polite kinship titles, respectful tone, and natural responses when visiting or calling grandparents.',
    objectives: ['Kinship vocabulary map', 'Polite vs. casual verb forms', 'Guided listening practice']
  },
  {
    id: 'vid-17-1',
    ageGroup: '17+',
    module: 'Series 1 • Diglossia Mastery',
    title: 'Spoken vs. Formal Literary Sinhala (කටවහර සහ ලිඛිත භාෂාව)',
    sinhalaTitle: 'කටවහර සහ ලිඛිත සිංහල',
    duration: '22 min (Planned)',
    teacher: 'Teacher Padmini',
    summary:
      'A deep dive into why Sri Lankan news, books, and songs use different verb endings from everyday family speech — and how to understand both.',
    objectives: ['Verb transformation rules', 'Reading news headlines vs. spoken dialogue', 'Practice worksheet']
  },
  {
    id: 'vid-17-2',
    ageGroup: '17+',
    module: 'Series 2 • History & Literature',
    title: 'The Mahavamsa, Sigiriya Graffiti & Classical Poetry',
    sinhalaTitle: 'මහාවංශය සහ සීගිරි ගී',
    duration: '25 min (Planned)',
    teacher: 'Teacher Padmini',
    summary:
      'Explore ancient Sinhala poetry carved on the Mirror Wall of Sigiriya and trace how the Sinhala language evolved over 2,000 years.',
    objectives: ['Read an adapted Sigiriya verse', 'Classical root words in modern speech', 'Cultural commentary']
  },
  {
    id: 'vid-17-3',
    ageGroup: '17+',
    module: 'Series 3 • Reading & Writing Fluency',
    title: 'Composing Messages, Essays & Stories in Sinhala Script',
    sinhalaTitle: 'සිංහලෙන් ලිවීම සහ කියවීම',
    duration: '20 min (Planned)',
    teacher: 'Teacher Padmini',
    summary:
      'Refine ligatures (Bandi Akuru), nasalized letters (Sanyaka Akuru), and fluent reading cadence for adult heritage learners.',
    objectives: ['Pre-nasalized consonants (ඟ, ඳ, ඬ, ඹ)', 'Typing Sinhala on phone & keyboard', 'Guided dictation']
  },
  {
    id: 'vid-17-4',
    ageGroup: '17+',
    module: 'Series 4 • Island Culture & Idioms',
    title: 'Sinhala Proverbs, Songs & Cinema Expressions',
    sinhalaTitle: 'ප්‍රස්තාව පිරුළු සහ ගීත',
    duration: '18 min (Planned)',
    teacher: 'Teacher Padmini',
    summary:
      'Understand beloved Sinhala idioms, folk proverbs, and classic song lyrics that connect generations across the diaspora.',
    objectives: ['10 classic Sinhala proverbs', 'Breakdown of famous lyrics', 'Discussion prompts']
  }
];
