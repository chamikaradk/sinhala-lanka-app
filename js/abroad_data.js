// Curriculum, Illustrated SVG Art, History Quests, and Teacher Padmini Video Library
// for the Learner track.

export const KAHAVANU_ICON_SRC = 'UI%20objects/kahavanu-coin.png';
export const KAHAVANU_ICON_HTML = `<img src="${KAHAVANU_ICON_SRC}" class="kahavanu-coin-img" alt="Gold Coin" />`;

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
    subtitle: 'Sinhala alphabet quests for little cubs. Fun games and interactive learning.',
    pedagogy: 'Maximum Play: visual picture cards, tap-to-match games, simple word puzzles & letter tracing.'
  },
  {
    id: '11-16',
    label: 'Ages 11–16',
    badge: 'Placeholder + Video Library',
    sinhalaTitle: 'ගවේෂකයෝ (Young Explorers)',
    subtitle: 'Step-up your Sinhala with Expedition Sri Lanka! Complete fun quests and earn gold coins.',
    pedagogy: 'Balanced Play & Study: Sinhala reading skills, island history quizzes & Teacher Padmini videos.'
  },
  {
    id: '17+',
    label: 'Ages 17+ / Advanced',
    badge: "Includes Teacher Padmini's Lessons",
    sinhalaTitle: 'අපේ සිංහල පන්තිය (Sinhala Academy)',
    subtitle: 'Dedicated video course library from Sinhalese teacher Padmini for deep fluency & culture.',
    pedagogy: 'Guided Video Curriculum: spoken vs. written Sinhala, literature, chronicles & heritage discussions.'
  }
];

// Nano Banana storybook picture cards for Ages 5-10 Picture Match, Word Spell & Island Quest
const PIC_CARD_BASE = 'UI%20objects/picture-cards/';
const picCardImg = (file, alt) =>
  `<img src="${PIC_CARD_BASE}${file}" alt="${alt}" class="kid-art-photo" loading="eager" decoding="async" />`;

export const KIDS_SVG_ART = {
  aliya: picCardImg('aliya.jpg', 'Sri Lankan Elephant (Aliya)'),
  sinhaya: picCardImg('sinhaya.jpg', 'Sri Lankan Lion (Sinhaya)'),
  lanka: picCardImg('lanka.jpg', 'Island of Sri Lanka (Lanka)'),
  sigiriya: picCardImg('sigiriya.jpg', 'Sigiriya Lion Rock (Sigiriya)'),
  nelum: picCardImg('nelum.jpg', 'Pink Lotus Flower (Nelum)'),
  dagaba: picCardImg('dagaba.jpg', 'Ancient Sri Lankan Stupa (Dagaba)'),
  beraya: picCardImg('beraya.jpg', 'Traditional Kandyan Drum (Beraya)'),
  kodiya: picCardImg('kodiya.jpg', 'Flag of Sri Lanka (Kodiya)'),
  the: picCardImg('the.jpg', 'Steaming Cup of Ceylon Tea (The)'),
  gaha: picCardImg('gaha.jpg', 'Tropical Coconut Palm Tree (Gaha)'),

  monara: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mnSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde68a"/><stop offset="48%" stop-color="#a7f3d0"/><stop offset="100%" stop-color="#15803d"/>
      </linearGradient>
      <radialGradient id="mnFan" cx="50%" cy="62%" r="55%">
        <stop offset="0%" stop-color="#34d399"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#065f46"/>
      </radialGradient>
      <linearGradient id="mnBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#mnSky)"/>
    <circle cx="195" cy="44" r="34" fill="#fef08a" opacity="0.55"/>
    <path d="M0 178 Q60 155 120 172 T240 165 L240 240 L0 240 Z" fill="#166534"/>
    <path d="M0 198 Q80 182 160 196 T240 188 L240 240 L0 240 Z" fill="#14532d"/>
    <!-- Dazzling tail fan -->
    <path d="M120 176 L26 116 A102 102 0 0 1 214 116 Z" fill="url(#mnFan)"/>
    <g>
      <ellipse cx="120" cy="54" rx="13" ry="18" fill="#10b981"/><ellipse cx="120" cy="54" rx="8" ry="11" fill="#facc15"/><ellipse cx="120" cy="55" rx="4.5" ry="6.5" fill="#1d4ed8"/>
      <ellipse cx="78" cy="68" rx="13" ry="18" transform="rotate(-24 78 68)" fill="#10b981"/><ellipse cx="78" cy="68" rx="8" ry="11" transform="rotate(-24 78 68)" fill="#facc15"/><ellipse cx="78" cy="69" rx="4.5" ry="6.5" transform="rotate(-24 78 69)" fill="#1d4ed8"/>
      <ellipse cx="162" cy="68" rx="13" ry="18" transform="rotate(24 162 68)" fill="#10b981"/><ellipse cx="162" cy="68" rx="8" ry="11" transform="rotate(24 162 68)" fill="#facc15"/><ellipse cx="162" cy="69" rx="4.5" ry="6.5" transform="rotate(24 162 69)" fill="#1d4ed8"/>
      <ellipse cx="48" cy="102" rx="13" ry="18" transform="rotate(-48 48 102)" fill="#10b981"/><ellipse cx="48" cy="102" rx="8" ry="11" transform="rotate(-48 48 102)" fill="#facc15"/><ellipse cx="48" cy="103" rx="4.5" ry="6.5" transform="rotate(-48 48 103)" fill="#1d4ed8"/>
      <ellipse cx="192" cy="102" rx="13" ry="18" transform="rotate(48 192 102)" fill="#10b981"/><ellipse cx="192" cy="102" rx="8" ry="11" transform="rotate(48 192 102)" fill="#facc15"/><ellipse cx="192" cy="103" rx="4.5" ry="6.5" transform="rotate(48 192 103)" fill="#1d4ed8"/>
      <ellipse cx="46" cy="142" rx="12" ry="16" transform="rotate(-68 46 142)" fill="#10b981"/><ellipse cx="46" cy="142" rx="7" ry="10" transform="rotate(-68 46 142)" fill="#facc15"/><ellipse cx="46" cy="143" rx="4" ry="6" transform="rotate(-68 46 143)" fill="#1d4ed8"/>
      <ellipse cx="194" cy="142" rx="12" ry="16" transform="rotate(68 194 142)" fill="#10b981"/><ellipse cx="194" cy="142" rx="7" ry="10" transform="rotate(68 194 142)" fill="#facc15"/><ellipse cx="194" cy="143" rx="4" ry="6" transform="rotate(68 194 143)" fill="#1d4ed8"/>
    </g>
    <!-- Crest -->
    <g stroke="#fde047" stroke-width="2" fill="#38bdf8">
      <line x1="115" y1="92" x2="108" y2="74"/><circle cx="108" cy="72" r="3.5"/>
      <line x1="120" y1="90" x2="120" y2="70"/><circle cx="120" cy="68" r="3.8"/>
      <line x1="125" y1="92" x2="132" y2="74"/><circle cx="132" cy="72" r="3.5"/>
    </g>
    <!-- Body, Neck & Head -->
    <ellipse cx="120" cy="172" rx="28" ry="38" fill="url(#mnBody)"/>
    <path d="M110 108 C108 134 106 150 120 156 C134 150 132 134 130 108 Z" fill="url(#mnBody)"/>
    <circle cx="120" cy="105" r="18" fill="#1d4ed8"/>
    <ellipse cx="126" cy="104" rx="7" ry="5" fill="#fff"/>
    <circle cx="127" cy="104" r="3.5" fill="#0f172a"/>
    <circle cx="128.2" cy="102.8" r="1.2" fill="#fff"/>
    <polygon points="134,104 152,109 134,115" fill="#f59e0b"/>
    <g stroke="#d97706" stroke-width="3.5" stroke-linecap="round">
      <line x1="112" y1="205" x2="110" y2="225"/><line x1="128" y1="205" x2="130" y2="225"/>
    </g>
  </svg>`,

  ira: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="irSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/><stop offset="45%" stop-color="#fed7aa"/><stop offset="76%" stop-color="#fef08a"/><stop offset="100%" stop-color="#fb923c"/>
      </linearGradient>
      <radialGradient id="irSunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fffbeb"/><stop offset="45%" stop-color="#fde047"/><stop offset="78%" stop-color="#f59e0b" stop-opacity="0.7"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="irSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0f766e"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#irSky)"/>
    <!-- Golden sunbeams -->
    <g fill="#fef9c3" opacity="0.34">
      <polygon points="120,104 20,0 72,0"/><polygon points="120,104 168,0 220,0"/>
      <polygon points="120,104 0,46 0,92"/><polygon points="120,104 240,46 240,92"/>
      <polygon points="120,104 102,0 138,0"/>
    </g>
    <!-- Soft tropical clouds -->
    <g fill="#fff7ed" opacity="0.82">
      <ellipse cx="44" cy="52" rx="28" ry="11"/><ellipse cx="64" cy="48" rx="18" ry="9"/>
      <ellipse cx="196" cy="60" rx="30" ry="11"/><ellipse cx="176" cy="55" rx="18" ry="9"/>
    </g>
    <!-- Radiant sun -->
    <circle cx="120" cy="104" r="78" fill="url(#irSunGlow)"/>
    <circle cx="120" cy="104" r="42" fill="#facc15"/>
    <circle cx="120" cy="104" r="34" fill="#fef08a"/>
    <!-- Misty Sri Lankan hills & sparkling ocean -->
    <path d="M0 164 Q42 132 92 154 Q138 172 184 142 Q216 126 240 148 L240 182 L0 182 Z" fill="#15803d" opacity="0.88"/>
    <path d="M0 176 Q54 152 118 172 Q176 186 240 162 L240 192 L0 192 Z" fill="#065f46"/>
    <rect x="0" y="182" width="240" height="58" fill="url(#irSea)"/>
    <!-- Golden reflection on water -->
    <g fill="#fde047" opacity="0.72">
      <rect x="86" y="188" width="68" height="4" rx="2"/>
      <rect x="96" y="198" width="48" height="4" rx="2"/>
      <rect x="104" y="208" width="32" height="3.5" rx="2"/>
      <rect x="110" y="218" width="20" height="3" rx="1.5"/>
    </g>
  </svg>`,

  pahana: picCardImg('pahana.jpg', 'Traditional Sri Lankan Brass Oil Lamp (Pahana)'),
  amba: picCardImg('amba.jpg', 'Ripe Golden Sri Lankan Mangoes (Amba)'),
  amma: picCardImg('amma.jpg', 'Loving Sri Lankan Mother and Child (Amma)')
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

// ==================== ALL-AGES INTERACTIVE SOV SENTENCE BUILDER ====================

export const SOV_BUILDER_DECKS = {
  '5-10': [
    {
      id: 'sov-5-1',
      scene: '🥭',
      english: 'I eat mango.',
      enSVO: { s: 'I', v: 'eat', o: 'mango' },
      sinhalaFull: 'මම අඹ කනවා',
      phoneticFull: 'Ma-ma am-ba ka-na-wā',
      tip: 'Put the action word "කනවා" (eat) at the very end!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'අඹ', ph: 'am-ba', en: 'mango', emoji: '🥭' },
        { role: 'V', si: 'කනවා', ph: 'ka-na-wā', en: 'eat', emoji: '🍽️' }
      ],
      distractors: [{ role: 'V', si: 'බොනවා', ph: 'bo-na-wā', en: 'drink', emoji: '🥤' }]
    },
    {
      id: 'sov-5-2',
      scene: '💧',
      english: 'I drink water.',
      enSVO: { s: 'I', v: 'drink', o: 'water' },
      sinhalaFull: 'මම වතුර බොනවා',
      phoneticFull: 'Ma-ma wa-tu-ra bo-na-wā',
      tip: 'Subject (මම) → Object (වතුර) → Verb (බොනවා)!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'වතුර', ph: 'wa-tu-ra', en: 'water', emoji: '💧' },
        { role: 'V', si: 'බොනවා', ph: 'bo-na-wā', en: 'drink', emoji: '🥤' }
      ],
      distractors: [{ role: 'O', si: 'මලක්', ph: 'ma-lak', en: 'a flower', emoji: '🌺' }]
    },
    {
      id: 'sov-5-3',
      scene: '🍵',
      english: 'Mom drinks tea.',
      enSVO: { s: 'Mom', v: 'drinks', o: 'tea' },
      sinhalaFull: 'අම්මා තේ බොනවා',
      phoneticFull: 'Am-mā tē bo-na-wā',
      tip: 'In Sinhala, "Mom tea drinks" puts the verb last!',
      tokens: [
        { role: 'S', si: 'අම්මා', ph: 'Am-mā', en: 'Mom', emoji: '👩🏽' },
        { role: 'O', si: 'තේ', ph: 'tē', en: 'tea', emoji: '🍵' },
        { role: 'V', si: 'බොනවා', ph: 'bo-na-wā', en: 'drinks', emoji: '☕' }
      ],
      distractors: [{ role: 'S', si: 'තාත්තා', ph: 'Tāt-tā', en: 'Dad', emoji: '👨🏽' }]
    },
    {
      id: 'sov-5-4',
      scene: '🐘',
      english: 'The elephant eats bananas.',
      enSVO: { s: 'The elephant', v: 'eats', o: 'bananas' },
      sinhalaFull: 'අලියා කෙසෙල් කනවා',
      phoneticFull: 'A-li-yā ke-sel ka-na-wā',
      tip: 'Who? අලියා (Elephant) → What? කෙසෙල් (bananas) → Action? කනවා (eats)!',
      tokens: [
        { role: 'S', si: 'අලියා', ph: 'A-li-yā', en: 'The elephant', emoji: '🐘' },
        { role: 'O', si: 'කෙසෙල්', ph: 'ke-sel', en: 'bananas', emoji: '🍌' },
        { role: 'V', si: 'කනවා', ph: 'ka-na-wā', en: 'eats', emoji: '😋' }
      ],
      distractors: [{ role: 'O', si: 'පොතක්', ph: 'po-tak', en: 'a book', emoji: '📖' }]
    },
    {
      id: 'sov-5-5',
      scene: '🌺',
      english: 'I see a flower.',
      enSVO: { s: 'I', v: 'see', o: 'a flower' },
      sinhalaFull: 'මම මලක් දකිනවා',
      phoneticFull: 'Ma-ma ma-lak da-ki-na-wā',
      tip: 'Notice "-ක්" at the end of මලක් means "a flower"!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'මලක්', ph: 'ma-lak', en: 'a flower', emoji: '🌺' },
        { role: 'V', si: 'දකිනවා', ph: 'da-ki-na-wā', en: 'see', emoji: '👀' }
      ],
      distractors: [{ role: 'V', si: 'කියවනවා', ph: 'ki-ya-wa-na-wā', en: 'read', emoji: '📖' }]
    },
    {
      id: 'sov-5-6',
      scene: '📖',
      english: 'Dad reads a book.',
      enSVO: { s: 'Dad', v: 'reads', o: 'a book' },
      sinhalaFull: 'තාත්තා පොතක් කියවනවා',
      phoneticFull: 'Tāt-tā po-tak ki-ya-wa-na-wā',
      tip: 'Subject (තාත්තා) → Object (පොතක්) → Verb (කියවනවා)!',
      tokens: [
        { role: 'S', si: 'තාත්තා', ph: 'Tāt-tā', en: 'Dad', emoji: '👨🏽' },
        { role: 'O', si: 'පොතක්', ph: 'po-tak', en: 'a book', emoji: '📖' },
        { role: 'V', si: 'කියවනවා', ph: 'ki-ya-wa-na-wā', en: 'reads', emoji: '✨' }
      ],
      distractors: [{ role: 'O', si: 'වතුර', ph: 'wa-tu-ra', en: 'water', emoji: '💧' }]
    },
    {
      id: 'sov-5-7',
      scene: '🇱🇰',
      english: 'I love Sri Lanka.',
      enSVO: { s: 'I', v: 'love', o: 'Sri Lanka' },
      sinhalaFull: 'මම ලංකාවට ආදරෙයි',
      phoneticFull: 'Ma-ma Lan-kā-wa-ta ā-da-rei',
      tip: 'A warm phrase to tell your grandparents: "මම ලංකාවට ආදරෙයි!"',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'ලංකාවට', ph: 'Lan-kā-wa-ta', en: 'Sri Lanka', emoji: '🇱🇰' },
        { role: 'V', si: 'ආදරෙයි', ph: 'ā-da-rei', en: 'love', emoji: '❤️' }
      ],
      distractors: [{ role: 'V', si: 'යනවා', ph: 'ya-na-wā', en: 'go', emoji: '🚶' }]
    },
    {
      id: 'sov-5-8',
      scene: '🐦',
      english: 'The bird sings a song.',
      enSVO: { s: 'The bird', v: 'sings', o: 'a song' },
      sinhalaFull: 'කුරුල්ලා ගීතයක් ගයනවා',
      phoneticFull: 'Ku-rul-lā gī-ta-yak ga-ya-na-wā',
      tip: 'Bird (කුරුල්ලා) + a song (ගීතයක්) + sings (ගයනවා)!',
      tokens: [
        { role: 'S', si: 'කුරුල්ලා', ph: 'Ku-rul-lā', en: 'The bird', emoji: '🐦' },
        { role: 'O', si: 'ගීතයක්', ph: 'gī-ta-yak', en: 'a song', emoji: '🎵' },
        { role: 'V', si: 'ගයනවා', ph: 'ga-ya-na-wā', en: 'sings', emoji: '🎶' }
      ],
      distractors: [{ role: 'S', si: 'අලියා', ph: 'A-li-yā', en: 'The elephant', emoji: '🐘' }]
    }
  ],

  '11-16': [
    {
      id: 'sov-11-1',
      scene: '🏛️',
      english: 'We visit Kandy.',
      enSVO: { s: 'We', v: 'visit / go to', o: 'Kandy' },
      sinhalaFull: 'අපි නුවර යනවා',
      phoneticFull: 'A-pi Nu-wa-ra ya-na-wā',
      tip: 'In everyday Sinhala, "නුවර" (Nuwara) is the affectionate name for Kandy!',
      tokens: [
        { role: 'S', si: 'අපි', ph: 'A-pi', en: 'We', emoji: '🧭' },
        { role: 'O', si: 'නුවර', ph: 'Nu-wa-ra', en: 'Kandy', emoji: '🏛️' },
        { role: 'V', si: 'යනවා', ph: 'ya-na-wā', en: 'go / visit', emoji: '🚌' }
      ],
      distractors: [
        { role: 'V', si: 'කනවා', ph: 'ka-na-wā', en: 'eat', emoji: '🍽️' },
        { role: 'O', si: 'වතුර', ph: 'wa-tu-ra', en: 'water', emoji: '💧' }
      ]
    },
    {
      id: 'sov-11-2',
      scene: '✍️',
      english: 'I write Sinhala letters.',
      enSVO: { s: 'I', v: 'write', o: 'Sinhala letters' },
      sinhalaFull: 'මම සිංහල අකුරු ලියනවා',
      phoneticFull: 'Ma-ma Sin-ha-la a-ku-ru li-ya-na-wā',
      tip: 'Notice how the descriptive phrase "සිංහල අකුරු" stays together in the Object slot!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'සිංහල අකුරු', ph: 'Sin-ha-la a-ku-ru', en: 'Sinhala letters', emoji: 'අ' },
        { role: 'V', si: 'ලියනවා', ph: 'li-ya-na-wā', en: 'write', emoji: '✍️' }
      ],
      distractors: [
        { role: 'V', si: 'අහනවා', ph: 'a-ha-na-wā', en: 'listen', emoji: '🎧' },
        { role: 'S', si: 'එයාලා', ph: 'E-yā-lā', en: 'They', emoji: '👥' }
      ]
    },
    {
      id: 'sov-11-3',
      scene: '🍛',
      english: 'Grandma cooks rice.',
      enSVO: { s: 'Grandma', v: 'cooks', o: 'rice' },
      sinhalaFull: 'ආච්චි බත් උයනවා',
      phoneticFull: 'Āch-chi bat u-ya-na-wā',
      tip: '"ආච්චි" (Grandma) + "බත්" (cooked rice) + "උයනවා" (cooks)!',
      tokens: [
        { role: 'S', si: 'ආච්චි', ph: 'Āch-chi', en: 'Grandma', emoji: '👵🏽' },
        { role: 'O', si: 'බත්', ph: 'bat', en: 'rice', emoji: '🍛' },
        { role: 'V', si: 'උයනවා', ph: 'u-ya-na-wā', en: 'cooks', emoji: '🍲' }
      ],
      distractors: [
        { role: 'V', si: 'බොනවා', ph: 'bo-na-wā', en: 'drinks', emoji: '🥤' },
        { role: 'O', si: 'පාලම', ph: 'pā-la-ma', en: 'bridge', emoji: '🌉' }
      ]
    },
    {
      id: 'sov-11-4',
      scene: '🦁',
      english: 'We climb Sigiriya.',
      enSVO: { s: 'We', v: 'climb', o: 'Sigiriya' },
      sinhalaFull: 'අපි සීගිරිය නගිනවා',
      phoneticFull: 'A-pi Sī-gi-ri-ya na-gi-na-wā',
      tip: 'Action verb "නගිනවා" (climb) anchors the end of the sentence!',
      tokens: [
        { role: 'S', si: 'අපි', ph: 'A-pi', en: 'We', emoji: '🥾' },
        { role: 'O', si: 'සීගිරිය', ph: 'Sī-gi-ri-ya', en: 'Sigiriya', emoji: '🦁' },
        { role: 'V', si: 'නගිනවා', ph: 'na-gi-na-wā', en: 'climb', emoji: '⛰️' }
      ],
      distractors: [
        { role: 'V', si: 'ලියනවා', ph: 'li-ya-na-wā', en: 'write', emoji: '✍️' },
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' }
      ]
    },
    {
      id: 'sov-11-5',
      scene: '🚂',
      english: 'The train crosses the bridge.',
      enSVO: { s: 'The train', v: 'crosses', o: 'the bridge' },
      sinhalaFull: 'කෝච්චිය පාලම පසුකරනවා',
      phoneticFull: 'Kōch-chi-ya pā-la-ma pa-su-ka-ra-na-wā',
      tip: 'Think of the famous blue Ceylon Express crossing the Nine Arch Bridge!',
      tokens: [
        { role: 'S', si: 'කෝච්චිය', ph: 'Kōch-chi-ya', en: 'The train', emoji: '🚂' },
        { role: 'O', si: 'පාලම', ph: 'pā-la-ma', en: 'the bridge', emoji: '🌉' },
        { role: 'V', si: 'පසුකරනවා', ph: 'pa-su-ka-ra-na-wā', en: 'crosses', emoji: '➡️' }
      ],
      distractors: [
        { role: 'O', si: 'තැඹිලි', ph: 'tæm-bi-li', en: 'king coconut', emoji: '🥥' },
        { role: 'V', si: 'උයනවා', ph: 'u-ya-na-wā', en: 'cooks', emoji: '🍲' }
      ]
    },
    {
      id: 'sov-11-6',
      scene: '🎧',
      english: 'I listen to Sinhala songs.',
      enSVO: { s: 'I', v: 'listen to', o: 'Sinhala songs' },
      sinhalaFull: 'මම සිංහල සින්දු අහනවා',
      phoneticFull: 'Ma-ma Sin-ha-la sin-du a-ha-na-wā',
      tip: '"සින්දු" (songs) comes right before "අහනවා" (listen)!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'සිංහල සින්දු', ph: 'Sin-ha-la sin-du', en: 'Sinhala songs', emoji: '🎵' },
        { role: 'V', si: 'අහනවා', ph: 'a-ha-na-wā', en: 'listen to', emoji: '🎧' }
      ],
      distractors: [
        { role: 'V', si: 'දකිනවා', ph: 'da-ki-na-wā', en: 'see', emoji: '👀' },
        { role: 'O', si: 'ක්‍රිකට්', ph: 'kri-kat', en: 'cricket', emoji: '🏏' }
      ]
    },
    {
      id: 'sov-11-7',
      scene: '🏏',
      english: 'They play cricket.',
      enSVO: { s: 'They', v: 'play', o: 'cricket' },
      sinhalaFull: 'එයාලා ක්‍රිකට් ගහනවා',
      phoneticFull: 'E-yā-lā kri-kat ga-ha-na-wā',
      tip: 'In natural spoken Sinhala, playing cricket is "ක්‍රිකට් ගහනවා"!',
      tokens: [
        { role: 'S', si: 'එයාලා', ph: 'E-yā-lā', en: 'They', emoji: '👥' },
        { role: 'O', si: 'ක්‍රිකට්', ph: 'kri-kat', en: 'cricket', emoji: '🏏' },
        { role: 'V', si: 'ගහනවා', ph: 'ga-ha-na-wā', en: 'play', emoji: '⚡' }
      ],
      distractors: [
        { role: 'S', si: 'අපි', ph: 'A-pi', en: 'We', emoji: '🧭' },
        { role: 'V', si: 'නගිනවා', ph: 'na-gi-na-wā', en: 'climb', emoji: '⛰️' }
      ]
    },
    {
      id: 'sov-11-8',
      scene: '🥥',
      english: 'I drink king coconut.',
      enSVO: { s: 'I', v: 'drink', o: 'king coconut' },
      sinhalaFull: 'මම තැඹිලි බොනවා',
      phoneticFull: 'Ma-ma tæm-bi-li bo-na-wā',
      tip: 'Golden Sri Lankan "තැඹිලි" (Thæmbili) is the ultimate roadside refresher!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'තැඹිලි', ph: 'tæm-bi-li', en: 'king coconut', emoji: '🥥' },
        { role: 'V', si: 'බොනවා', ph: 'bo-na-wā', en: 'drink', emoji: '🥤' }
      ],
      distractors: [
        { role: 'V', si: 'කනවා', ph: 'ka-na-wā', en: 'eat', emoji: '🍽️' },
        { role: 'O', si: 'නුවර', ph: 'Nu-wa-ra', en: 'Kandy', emoji: '🏛️' }
      ]
    }
  ],

  '17+': [
    {
      id: 'sov-17-1',
      scene: '🎓',
      english: 'I learn the Sinhala language.',
      enSVO: { s: 'I', v: 'learn', o: 'the Sinhala language' },
      sinhalaFull: 'මම සිංහල භාෂාව ඉගෙන ගන්නවා',
      phoneticFull: 'Ma-ma Sin-ha-la bhā-shā-wa i-ge-na gan-na-wā',
      tip: 'Compound verbs like "ඉගෙන ගන්නවා" (learn) stay together as one final Verb block!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🎓' },
        { role: 'O', si: 'සිංහල භාෂාව', ph: 'Sin-ha-la bhā-shā-wa', en: 'Sinhala language', emoji: '📜' },
        { role: 'V', si: 'ඉගෙන ගන්නවා', ph: 'i-ge-na gan-na-wā', en: 'learn', emoji: '✨' }
      ],
      distractors: [
        { role: 'V', si: 'සමරනවා', ph: 'sa-ma-ra-na-wā', en: 'celebrate', emoji: '🎉' },
        { role: 'O', si: 'අමුත්තන්', ph: 'a-mut-tan', en: 'guests', emoji: '🙏' }
      ]
    },
    {
      id: 'sov-17-2',
      scene: '🪔',
      english: 'We celebrate Sinhala New Year.',
      enSVO: { s: 'We', v: 'celebrate', o: 'Sinhala New Year' },
      sinhalaFull: 'අපි අලුත් අවුරුදු සමරනවා',
      phoneticFull: 'A-pi A-lut A-wu-ru-du sa-ma-ra-na-wā',
      tip: 'Aluth Avurudu (අලුත් අවුරුදු) falls every April when the sun enters Aries!',
      tokens: [
        { role: 'S', si: 'අපි', ph: 'A-pi', en: 'We', emoji: '👨‍👩‍👧‍👦' },
        { role: 'O', si: 'අලුත් අවුරුදු', ph: 'A-lut A-wu-ru-du', en: 'New Year', emoji: '🪔' },
        { role: 'V', si: 'සමරනවා', ph: 'sa-ma-ra-na-wā', en: 'celebrate', emoji: '🎉' }
      ],
      distractors: [
        { role: 'V', si: 'කතා කරනවා', ph: 'ka-tā ka-ra-na-wā', en: 'speak', emoji: '🗣️' },
        { role: 'S', si: 'ඔහු', ph: 'O-hu', en: 'He', emoji: '🧑🏽' }
      ]
    },
    {
      id: 'sov-17-3',
      scene: '🥁',
      english: 'She plays the Kandyan drum.',
      enSVO: { s: 'She', v: 'plays', o: 'the Kandyan drum' },
      sinhalaFull: 'ඇය ගැටබෙරය වාදනය කරනවා',
      phoneticFull: 'Æ-ya gæ-ta-be-ra-ya wā-da-na-ya ka-ra-na-wā',
      tip: '"වාදනය කරනවා" is the graceful verb used specifically for playing musical instruments!',
      tokens: [
        { role: 'S', si: 'ඇය', ph: 'Æ-ya', en: 'She', emoji: '👩🏽' },
        { role: 'O', si: 'ගැටබෙරය', ph: 'gæ-ta-be-ra-ya', en: 'Kandyan drum', emoji: '🥁' },
        { role: 'V', si: 'වාදනය කරනවා', ph: 'wā-da-na-ya ka-ra-na-wā', en: 'plays', emoji: '🎶' }
      ],
      distractors: [
        { role: 'V', si: 'පිළිගන්නවා', ph: 'pi-li-gan-na-wā', en: 'welcomes', emoji: '🙏' },
        { role: 'O', si: 'ලංකා ඉතිහාසය', ph: 'Lan-kā i-ti-hā-sa-ya', en: 'Sri Lankan history', emoji: '🏛️' }
      ]
    },
    {
      id: 'sov-17-4',
      scene: '🏛️',
      english: 'I remember Sri Lankan history.',
      enSVO: { s: 'I', v: 'remember', o: 'Sri Lankan history' },
      sinhalaFull: 'මම ලංකා ඉතිහාසය මතක් කරනවා',
      phoneticFull: 'Ma-ma Lan-kā i-ti-hā-sa-ya ma-tak ka-ra-na-wā',
      tip: 'Subject (මම) → Object (ලංකා ඉතිහාසය) → Compound Verb (මතක් කරනවා)!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'ලංකා ඉතිහාසය', ph: 'Lan-kā i-ti-hā-sa-ya', en: 'Sri Lankan history', emoji: '🏛️' },
        { role: 'V', si: 'මතක් කරනවා', ph: 'ma-tak ka-ra-na-wā', en: 'remember', emoji: '💭' }
      ],
      distractors: [
        { role: 'V', si: 'ඉගෙන ගන්නවා', ph: 'i-ge-na gan-na-wā', en: 'learn', emoji: '✨' },
        { role: 'S', si: 'අපි', ph: 'A-pi', en: 'We', emoji: '👥' }
      ]
    },
    {
      id: 'sov-17-5',
      scene: '🍵',
      english: 'We drink morning tea.',
      enSVO: { s: 'We', v: 'drink', o: 'morning tea' },
      sinhalaFull: 'අපි උදේට තේ බොනවා',
      phoneticFull: 'A-pi u-dē-ta tē bo-na-wā',
      tip: 'Time expressions like "උදේට" (in the morning) sit right before the object & verb!',
      tokens: [
        { role: 'S', si: 'අපි', ph: 'A-pi', en: 'We', emoji: '🌅' },
        { role: 'O', si: 'උදේට තේ', ph: 'u-dē-ta tē', en: 'morning tea', emoji: '🍵' },
        { role: 'V', si: 'බොනවා', ph: 'bo-na-wā', en: 'drink', emoji: '☕' }
      ],
      distractors: [
        { role: 'V', si: 'කියවනවා', ph: 'ki-ya-wa-na-wā', en: 'read', emoji: '📖' },
        { role: 'O', si: 'පැරණි පොතක්', ph: 'pæ-ra-ni po-tak', en: 'an ancient book', emoji: '📚' }
      ]
    },
    {
      id: 'sov-17-6',
      scene: '📚',
      english: 'He reads an ancient book.',
      enSVO: { s: 'He', v: 'reads', o: 'an ancient book' },
      sinhalaFull: 'ඔහු පැරණි පොතක් කියවනවා',
      phoneticFull: 'O-hu pæ-ra-ni po-tak ki-ya-wa-na-wā',
      tip: 'Adjectives like "පැරණි" (ancient) always precede their noun ("පොතක්")!',
      tokens: [
        { role: 'S', si: 'ඔහු', ph: 'O-hu', en: 'He', emoji: '🧑🏽' },
        { role: 'O', si: 'පැරණි පොතක්', ph: 'pæ-ra-ni po-tak', en: 'an ancient book', emoji: '📚' },
        { role: 'V', si: 'කියවනවා', ph: 'ki-ya-wa-na-wā', en: 'reads', emoji: '📖' }
      ],
      distractors: [
        { role: 'S', si: 'ඇය', ph: 'Æ-ya', en: 'She', emoji: '👩🏽' },
        { role: 'V', si: 'බොනවා', ph: 'bo-na-wā', en: 'drinks', emoji: '☕' }
      ]
    },
    {
      id: 'sov-17-7',
      scene: '🙏',
      english: 'We welcome our guests.',
      enSVO: { s: 'We', v: 'welcome', o: 'guests' },
      sinhalaFull: 'අපි අමුත්තන් පිළිගන්නවා',
      phoneticFull: 'A-pi a-mut-tan pi-li-gan-na-wā',
      tip: 'Sri Lankan hospitality shines through "පිළිගන්නවා" (to warmly welcome)!',
      tokens: [
        { role: 'S', si: 'අපි', ph: 'A-pi', en: 'We', emoji: '🏡' },
        { role: 'O', si: 'අමුත්තන්', ph: 'a-mut-tan', en: 'guests', emoji: '🙏' },
        { role: 'V', si: 'පිළිගන්නවා', ph: 'pi-li-gan-na-wā', en: 'welcome', emoji: '💐' }
      ],
      distractors: [
        { role: 'V', si: 'මතක් කරනවා', ph: 'ma-tak ka-ra-na-wā', en: 'remember', emoji: '💭' },
        { role: 'O', si: 'ගැටබෙරය', ph: 'gæ-ta-be-ra-ya', en: 'Kandyan drum', emoji: '🥁' }
      ]
    },
    {
      id: 'sov-17-8',
      scene: '🗣️',
      english: 'I speak Sinhala with family.',
      enSVO: { s: 'I', v: 'speak', o: 'Sinhala with family' },
      sinhalaFull: 'මම පවුලේ අය එක්ක සිංහල කතා කරනවා',
      phoneticFull: 'Ma-ma pa-wu-lē a-ya ek-ka Sin-ha-la ka-tā ka-ra-na-wā',
      tip: 'Even in longer sentences, the main verb "කතා කරනවා" (speak) ALWAYS holds the final spot!',
      tokens: [
        { role: 'S', si: 'මම', ph: 'Ma-ma', en: 'I', emoji: '🙋' },
        { role: 'O', si: 'පවුලේ අය එක්ක සිංහල', ph: 'pa-wu-lē a-ya ek-ka Sin-ha-la', en: 'Sinhala with family', emoji: '👨‍👩‍👧‍👦' },
        { role: 'V', si: 'කතා කරනවා', ph: 'ka-tā ka-ra-na-wā', en: 'speak', emoji: '🗣️' }
      ],
      distractors: [
        { role: 'V', si: 'වාදනය කරනවා', ph: 'wā-da-na-ya ka-ra-na-wā', en: 'play music', emoji: '🎶' },
        { role: 'O', si: 'අලුත් අවුරුදු', ph: 'A-lut A-wu-ru-du', en: 'New Year', emoji: '🪔' }
      ]
    }
  ]
};
