export const TRACKS = {
  diaspora: {
    id: 'diaspora',
    name: "Learn Sinhala - Sri Lanka's native language",
    shortName: 'Learner',
    tagline: "Age-guided Sinhala alphabet, words & Sri Lankan history — plus Teacher Padmini's video library.",
    heroBadge: 'Learner Track',
    description:
      "Choose your age group to unlock the right learning style: playful picture & letter quests for kids (5–10), heritage mastery for teens (11–16), and Teacher Padmini's video library for advanced learners."
  },
  visitor: {
    id: 'visitor',
    name: 'Visitors & Travelers',
    shortName: 'Visitor / Traveler',
    tagline: 'Navigate tuk-tuks, trains, rice & curry spots, and warm local conversations.',
    heroBadge: 'Traveler & Expat Track',
    description:
      'Designed for travelers, digital nomads, and guests in Sri Lanka. Master polite greetings, ordering food with the right spice level, bargaining fairly, and getting around the island.'
  }
};

export const UNITS = [
  // ===================== DIASPORA / HERITAGE TRACK =====================
  {
    id: 'd-greetings',
    track: 'diaspora',
    title: 'Warm Greetings & Checking In',
    sinhalaTitle: 'සුව දුක් විමසීම',
    icon: '🙏',
    level: 'Foundation',
    description: 'Sound natural on family calls, WhatsApp voice notes, and home visits.',
    items: [
      {
        id: 'd1',
        sinhala: 'ආයුබෝවන්',
        phonetic: 'Ā-yu-bō-wan',
        syllables: ['Ā', 'yu', 'bō', 'wan'],
        english: 'Hello / May you live long',
        literal: 'Life + longevity',
        spokenNote: 'Used with elders, guests, and formal greetings. Pair with palms pressed together.',
        formalComparison: 'Same in both spoken and formal Sinhala.',
        exampleSi: 'ආයුබෝවන් ආච්චි, කොහොමද?',
        examplePh: 'Āyubōwan Āchchi, kohomada?',
        exampleEn: 'Hello Grandma, how are you?'
      },
      {
        id: 'd2',
        sinhala: 'කොහොමද?',
        phonetic: 'Ko-ho-ma-da?',
        syllables: ['Ko', 'ho', 'ma', 'da'],
        english: 'How are you? / How is it?',
        literal: 'How + question marker (-da)',
        spokenNote: 'The everyday greeting. Notice "-da" at the end turns statements into yes/no or open questions.',
        formalComparison: 'Formal: ඔබට කෙසේද? (Obata kesēda?) — rarely used in family chat.',
        exampleSi: 'ඉතින් කොහොමද, වැඩ කොහොමද?',
        examplePh: 'Ithin kohomada, wæda kohomada?',
        exampleEn: 'So how are things, how is work?'
      },
      {
        id: 'd3',
        sinhala: 'හොඳින් ඉන්නවා',
        phonetic: 'Hon-din in-na-wā',
        syllables: ['Hon', 'din', 'in', 'na', 'wā'],
        english: "I'm doing well",
        literal: 'Well + staying/being',
        spokenNote: 'Warm and natural reply. Casual friends also say "හොඳයි" (Hondai) or "ෂේප් එකේ ඉන්නවා" (Shēp ekē innawā — doing fine).',
        formalComparison: 'Spoken "innawā" corresponds to written "සිටිමි" (sitimi).',
        exampleSi: 'මම හොඳින් ඉන්නවා, ඔයාලට කොහොමද?',
        examplePh: 'Mama hondin innawā, oyālata kohomada?',
        exampleEn: "I'm doing well, how are you all?"
      },
      {
        id: 'd4',
        sinhala: 'කෑවද?',
        phonetic: 'Kǣ-wa-da?',
        syllables: ['Kǣ', 'wa', 'da'],
        english: 'Have you eaten?',
        literal: 'Ate + question (-da)?',
        spokenNote: 'The ultimate Sri Lankan love language! Elders ask this instead of "How are you?" to show care.',
        formalComparison: 'Reply: "ඔව්, කෑවා" (Ow, kǣwā — Yes, I ate) or "තාම නෑ" (Thāma nǣ — Not yet).',
        exampleSi: 'පුතේ, දවල්ට කෑවද?',
        examplePh: 'Puthē, dawal-ta kǣwada?',
        exampleEn: 'Child/son, have you eaten lunch?'
      },
      {
        id: 'd5',
        sinhala: 'පවුලේ අය කොහොමද?',
        phonetic: 'Pa-wu-lē a-ya ko-ho-ma-da?',
        syllables: ['Pa', 'wu', 'lē', 'a', 'ya', 'ko', 'ho', 'ma', 'da'],
        english: 'How is everyone in the family?',
        literal: 'Family-of + people + how?',
        spokenNote: 'Asking about family first is deeply appreciated by Sri Lankan relatives.',
        formalComparison: 'Natural conversational Sinhala.',
        exampleSi: 'ගෙදර හැමෝම හොඳින් ඉන්නවාද?',
        examplePh: 'Gedara hæmōma hondin innawāda?',
        exampleEn: 'Is everyone at home doing well?'
      },
      {
        id: 'd6',
        sinhala: 'ගොඩක් සතුටුයි',
        phonetic: 'Go-dak sa-tu-tuyi',
        syllables: ['Go', 'dak', 'sa', 'tu', 'tuyi'],
        english: "I'm very happy (to hear/see you)",
        literal: 'Much + happy',
        spokenNote: 'Say "ඔයාව දැක්ක එක ගොඩක් සතුටුයි" (Oyāwa dækka eka godak satutuyi) = So happy to see you.',
        formalComparison: 'Written: බොහෝ සතුටු වෙමි (Bohō satutu wemi).',
        exampleSi: 'අක්කා කතා කරපු එක ගොඩක් සතුටුයි!',
        examplePh: 'Akkā kathā karapu eka godak satutuyi!',
        exampleEn: "I'm so happy my older sister called!"
      },
      {
        id: 'd7',
        sinhala: 'ගිහින් එන්නම්',
        phonetic: 'Gi-hin en-nam',
        syllables: ['Gi', 'hin', 'en', 'nam'],
        english: "Goodbye (lit. I'll go and come back)",
        literal: 'Having gone + I will come',
        spokenNote: 'In Sri Lanka, you never say a final "goodbye" when leaving home — you always say you will return!',
        formalComparison: 'The host replies: "පරිස්සමින් යන්න" (Parissamin yanna — Go safely).',
        exampleSi: 'අම්මේ, මම ගිහින් එන්නම්!',
        examplePh: 'Ammē, mama gihin ennam!',
        exampleEn: 'Mom, I’m heading out (I’ll be back)!'
      }
    ]
  },
  {
    id: 'd-family',
    track: 'diaspora',
    title: 'Family, Kinship & Respect',
    sinhalaTitle: 'පවුල සහ නෑදෑයෝ',
    icon: '🏡',
    level: 'Core',
    description: 'Never mix up elder titles or pronouns when talking to aunts, uncles, and grandparents.',
    items: [
      {
        id: 'd8',
        sinhala: 'අම්මා / තාත්තා',
        phonetic: 'Am-mā / Thāth-thā',
        syllables: ['Am', 'mā', 'Thāth', 'thā'],
        english: 'Mom / Dad',
        literal: 'Mother / Father',
        spokenNote: 'When calling out to them, the ending shifts to "-ē": "අම්මේ!" (Ammē!) and "තාත්තේ!" (Thāththē!).',
        formalComparison: 'Written/formal: මව (Mawa) / පියා (Piyā).',
        exampleSi: 'අම්මේ, තේ එකක් හදන්නද?',
        examplePh: 'Ammē, thē ekak hadannada?',
        exampleEn: 'Mom, shall I make a cup of tea?'
      },
      {
        id: 'd9',
        sinhala: 'අයියා / අක්කා',
        phonetic: 'Ai-yā / Ak-kā',
        syllables: ['Ai', 'yā', 'Ak', 'kā'],
        english: 'Older brother / Older sister',
        literal: 'Elder sibling (also used for older cousins & friendly strangers)',
        spokenNote: 'In Sri Lankan culture, even non-relatives slightly older than you are warmly called Aiya or Akka.',
        formalComparison: 'Calling directly: "අයියේ" (Aiyē) / "අක්කේ" (Akkē).',
        exampleSi: 'අයියේ, කවද්ද ලංකාවට එන්නේ?',
        examplePh: 'Aiyē, kawadda Lankāwata ennē?',
        exampleEn: 'Big bro, when are you coming to Sri Lanka?'
      },
      {
        id: 'd10',
        sinhala: 'මල්ලි / නංගි',
        phonetic: 'Mal-li / Nan-gi',
        syllables: ['Mal', 'li', 'Nan', 'gi'],
        english: 'Younger brother / Younger sister',
        literal: 'Younger sibling / cousin / peer',
        spokenNote: 'Used affectionately for younger siblings, cousins, or younger people in shops and neighborhoods.',
        formalComparison: 'Calling directly: "මල්ලි" (Malli) / "නංගි" (Nangi).',
        exampleSi: 'නංගි, ඉගෙන ගන්න වැඩ කොහොමද?',
        examplePh: 'Nangi, igena ganna wæda kohomada?',
        exampleEn: 'Little sis, how are your studies going?'
      },
      {
        id: 'd11',
        sinhala: 'ආච්චි / සීයා',
        phonetic: 'Āch-chi / Sī-yā',
        syllables: ['Āch', 'chi', 'Sī', 'yā'],
        english: 'Grandmother / Grandfather',
        literal: 'Grandma / Grandpa',
        spokenNote: 'Always address elders by their title instead of "oyā" (you). Avoid saying "oyā" directly to parents or grandparents!',
        formalComparison: 'Respectful tip: Say "ආච්චිට කොහොමද?" (How is Grandma?) instead of "ඔයාට කොහොමද?".',
        exampleSi: 'සීයාට දැන් සනීපද?',
        examplePh: 'Sīyāta dæn sanīpada?',
        exampleEn: 'Is Grandpa feeling better/healthy now?'
      },
      {
        id: 'd12',
        sinhala: 'මාමා / නැන්දා',
        phonetic: 'Mā-mā / Næn-dā',
        syllables: ['Mā', 'mā', 'Næn', 'dā'],
        english: 'Uncle (maternal) / Aunt (paternal)',
        literal: 'Mother’s brother / Father’s sister (also affectionate for older adults)',
        spokenNote: 'Father’s older/younger brothers are ලොකු තාත්තා (Loku Thāththā) / බාප්පා (Bāppā); Mother’s sisters are ලොකු අම්මා / පුංචි අම්මා.',
        formalComparison: 'English "Uncle/Aunty" is also very common in Colombo & diaspora.',
        exampleSi: 'මාමේ, මට මේක පොඩ්ඩක් කියලා දෙන්න.',
        examplePh: 'Māmē, mata mēka poddak kiyalā denna.',
        exampleEn: 'Uncle, please explain this to me a little.'
      },
      {
        id: 'd13',
        sinhala: 'මට සිංහල ටිකක් පුළුවන්',
        phonetic: 'Ma-ta Sin-ha-la ti-kak pu-lu-wan',
        syllables: ['Ma', 'ta', 'Sin', 'ha', 'la', 'ti', 'kak', 'pu', 'lu', 'wan'],
        english: 'I can speak a little Sinhala',
        literal: 'To me + Sinhala + a little + possible',
        spokenNote: 'Note the dative "මට" (mata = to me) with "පුළුවන්" (puluwan = able). Great icebreaker with relatives!',
        formalComparison: 'To say "I am learning Sinhala": මම සිංහල ඉගෙන ගන්නවා (Mama Sinhala igena gannawā).',
        exampleSi: 'මට සිංහල ටිකක් තේරෙනවා, කතා කරන්න ටිකක් අමාරුයි.',
        examplePh: 'Mata Sinhala tikak thērenawā, kathā karanna tikak amāruyi.',
        exampleEn: 'I understand a little Sinhala, speaking is a bit hard.'
      },
      {
        id: 'd14',
        sinhala: 'හෙමින් කතා කරන්න පුළුවන්ද?',
        phonetic: 'He-min ka-thā ka-ran-na pu-lu-wan-da?',
        syllables: ['He', 'min', 'ka', 'thā', 'ka', 'ran', 'na', 'pu', 'lu', 'wan', 'da'],
        english: 'Could you speak slowly?',
        literal: 'Slowly + talk-to + possible-question?',
        spokenNote: 'Native Sinhala can sound super fast! Saying "tikak hemin" (a little slowly) helps you catch every word.',
        formalComparison: 'Polite imperative ends in "-nna".',
        exampleSi: 'සමාවෙන්න, ටිකක් හෙමින් කතා කරන්න පුළුවන්ද?',
        examplePh: 'Samāwenna, tikak hemin kathā karanna puluwanda?',
        exampleEn: 'Excuse me, could you speak a little slowly?'
      }
    ]
  },
  {
    id: 'd-food-home',
    track: 'diaspora',
    title: 'Home Kitchen & Hospitality',
    sinhalaTitle: 'ගෙදර කෑම සහ ආගන්තුක සත්කාර',
    icon: '🍛',
    level: 'Everyday',
    description: 'Offer tea, compliment Auntie’s cooking, and politely say when you are completely full!',
    items: [
      {
        id: 'd15',
        sinhala: 'තේ එකක් බොමුද?',
        phonetic: 'Thē e-kak bo-mu-da?',
        syllables: ['Thē', 'e', 'kak', 'bo', 'mu', 'da'],
        english: 'Shall we drink a cup of tea?',
        literal: 'Tea + one + drink-we-question?',
        spokenNote: 'The "-mu" verb ending means "let’s..." (e.g., යමු yamu = let’s go, කමු kamu = let’s eat, බොමු bomu = let’s drink).',
        formalComparison: 'Ceylon tea with milk is "කිරි තේ" (Kiri thē); plain black tea is "කහට" (Kahata).',
        exampleSi: 'එන්න වාඩි වෙන්න, කිරි තේ එකක් බොමුද?',
        examplePh: 'Enna wādi wenna, kiri thē ekak bomuda?',
        exampleEn: 'Come sit down, shall we have a milk tea?'
      },
      {
        id: 'd16',
        sinhala: 'හරිම රසයි!',
        phonetic: 'Ha-ri-ma ra-sayi!',
        syllables: ['Ha', 'ri', 'ma', 'ra', 'sayi'],
        english: 'So delicious!',
        literal: 'Very + tasty!',
        spokenNote: '"Hari" = right/very; adding "-ma" ("harima") intensifies it to "extremely / so!".Guaranteed to make Amma smile.',
        formalComparison: 'Same in everyday speech.',
        exampleSi: 'නැන්දා හදපු පරිප්පු හරිම රසයි!',
        examplePh: 'Nændā hadapu parippu harima rasayi!',
        exampleEn: 'The dhal Auntie made is so delicious!'
      },
      {
        id: 'd17',
        sinhala: 'ඇති, බඩ පිරුණා',
        phonetic: 'Æ-thi, ba-da pi-ru-nā',
        syllables: ['Æ', 'thi', 'ba', 'da', 'pi', 'ru', 'nā'],
        english: "That's enough, my stomach is full",
        literal: 'Enough + stomach + filled',
        spokenNote: 'Sri Lankan hosts love piling more rice onto your plate! Smile, cover your plate gently, and say "Æthi, æthi!"',
        formalComparison: 'Add "බොහොම ස්තූතියි" (thank you very much) to soften it.',
        exampleSi: 'දැන් ඇති අම්මේ, හොඳටම බඩ පිරුණා.',
        examplePh: 'Dæn æthi Ammē, hondatama bada pirunā.',
        exampleEn: "That's enough now Mom, I'm completely full."
      },
      {
        id: 'd18',
        sinhala: 'බඩගිනියි / තිබහයි',
        phonetic: 'Ba-da-gi-ni-yi / Thi-ba-ha-yi',
        syllables: ['Ba', 'da', 'gi', 'ni', 'yi', 'Thi', 'ba', 'ha', 'yi'],
        english: "I'm hungry / I'm thirsty",
        literal: 'Belly-fire-is / Thirst-is',
        spokenNote: 'Pair with "මට" (mata): "Mata badaginiyi" = I’m hungry. Literal "bada-gini" means stomach fire!',
        formalComparison: 'Everyday spoken idiom.',
        exampleSi: 'මට ගොඩක් බඩගිනියි, අපි කමුද?',
        examplePh: 'Mata godak badaginiyi, api kamuda?',
        exampleEn: "I'm really hungry, shall we eat?"
      },
      {
        id: 'd19',
        sinhala: 'වතුර ටිකක් දෙන්න',
        phonetic: 'Wa-thu-ra ti-kak den-na',
        syllables: ['Wa', 'thu', 'ra', 'ti', 'kak', 'den', 'na'],
        english: 'Please give me some water',
        literal: 'Water + a little + give',
        spokenNote: 'Adding "ටිකක්" (tikak = a little) makes any request sound warm and polite in Sinhala.',
        formalComparison: 'Add "පුළුවන්ද?" (puluwanda?) at the end to make it "Could you...?"',
        exampleSi: 'මට සීතල වතුර ටිකක් දෙන්න පුළුවන්ද?',
        examplePh: 'Mata sīthala wathura tikak denna puluwanda?',
        exampleEn: 'Could you please give me some cold water?'
      },
      {
        id: 'd20',
        sinhala: 'සුභ අලුත් අවුරුද්දක් වේවා!',
        phonetic: 'Su-bha a-luth a-wu-rud-dak wē-wā!',
        syllables: ['Su', 'bha', 'a', 'luth', 'a', 'wu', 'rud', 'dak', 'wē', 'wā'],
        english: 'Happy New Year! (Avurudu)',
        literal: 'Auspicious + new + year-a + may it be!',
        spokenNote: 'Essential for April Sinhala & Tamil New Year (Aluth Avurudu) and January 1st family greetings.',
        formalComparison: 'Birthday wish: "සුභ උපන්දිනයක් වේවා!" (Subha upandinayak wēwā!).',
        exampleSi: 'ඔබ සැමට සුභ අලුත් අවුරුද්දක් වේවා!',
        examplePh: 'Oba sæmata subha aluth awuruddak wēwā!',
        exampleEn: 'Wishing all of you a Happy New Year!'
      }
    ]
  },
  {
    id: 'd-chats',
    track: 'diaspora',
    title: 'Everyday Conversations & Feelings',
    sinhalaTitle: 'එදිනෙදා කතාබහ',
    icon: '💬',
    level: 'Conversational',
    description: 'Express plans, affection, and everyday feelings without switching back to English mid-sentence.',
    items: [
      {
        id: 'd21',
        sinhala: 'මම ඔයාට ආදරෙයි',
        phonetic: 'Ma-ma o-yā-ta ā-da-reyi',
        syllables: ['Ma', 'ma', 'o', 'yā', 'ta', 'ā', 'da', 'reyi'],
        english: 'I love you',
        literal: 'I + to you + loving-am',
        spokenNote: 'Notice "-ta" on "oyāta" means "to you". To parents: "මම අම්මාට ගොඩක් ආදරෙයි" (I love Mom so much).',
        formalComparison: 'Deeply affectionate spoken expression.',
        exampleSi: 'මට ඔයාලව ගොඩක් මතක් වෙනවා.',
        examplePh: 'Mata oyālawa godak mathak wenawā.',
        exampleEn: 'I miss you all very much.'
      },
      {
        id: 'd22',
        sinhala: 'මට මතක් වෙනවා',
        phonetic: 'Ma-ta ma-thak we-na-wā',
        syllables: ['Ma', 'ta', 'ma', 'thak', 'we', 'na', 'wā'],
        english: 'I miss (someone) / I remember',
        literal: 'To me + memory + happens',
        spokenNote: 'Sinhala expresses "missing someone" gently as "memories of you keep coming to me" (මට ඔයාව මතක් වෙනවා).',
        formalComparison: 'Spoken and poetic.',
        exampleSi: 'මට ලංකාව ගොඩක් මතක් වෙනවා.',
        examplePh: 'Mata Lankāwa godak mathak wenawā.',
        exampleEn: 'I miss Sri Lanka so much.'
      },
      {
        id: 'd23',
        sinhala: 'ලබන මාසේ එනවා',
        phonetic: 'La-ba-na mā-sē e-na-wā',
        syllables: ['La', 'ba', 'na', 'mā', 'sē', 'e', 'na', 'wā'],
        english: "I'm coming next month",
        literal: 'Next + month-in + coming',
        spokenNote: 'Sinhala uses the present tense ("enawā") for near future plans too! "හෙට එනවා" (Heta enawā = coming tomorrow).',
        formalComparison: 'Same in everyday speech.',
        exampleSi: 'අපි දෙසැම්බර් වල ලංකාවට එනවා.',
        examplePh: 'Api Desæmbar wala Lankāwata enawā.',
        exampleEn: 'We are coming to Sri Lanka in December.'
      },
      {
        id: 'd24',
        sinhala: 'ප්‍රශ්නයක් නෑ',
        phonetic: 'Prash-na-yak nǣ',
        syllables: ['Prash', 'na', 'yak', 'nǣ'],
        english: 'No problem / It’s totally fine',
        literal: 'Problem-a + no',
        spokenNote: 'Super useful reassuring phrase. Also heard as "කමක් නෑ" (Kamak nǣ — Never mind / It doesn’t matter).',
        formalComparison: 'Formal: ගැටලුවක් නැත (Gætaluwak nætha).',
        exampleSi: 'ප්‍රශ්නයක් නෑ, අපි පස්සේ කතා කරමු.',
        examplePh: 'Prashnayak nǣ, api passē kathā karamu.',
        exampleEn: "No problem, let's talk later."
      },
      {
        id: 'd25',
        sinhala: 'තේරෙන්නේ නෑ',
        phonetic: 'Thē-ren-nē nǣ',
        syllables: ['Thē', 'ren', 'nē', 'nǣ'],
        english: "I don't understand",
        literal: 'Understand-focus + not',
        spokenNote: 'Notice the "-ē ... nǣ" pattern! Negating verbs in spoken Sinhala changes "-awā" to "-ē" + "nǣ".',
        formalComparison: 'Positive: තේරෙනවා (thērenawā) → Negative: තේරෙන්නේ නෑ (thērennē nǣ).',
        exampleSi: 'ඒ වචනේ තේරුම මට තේරෙන්නේ නෑ.',
        examplePh: 'Ē wachanē thēruma mata thērennē nǣ.',
        exampleEn: "I don't understand the meaning of that word."
      },
      {
        id: 'd26',
        sinhala: 'පරිස්සමින් ඉන්න',
        phonetic: 'Pa-ris-sa-min in-na',
        syllables: ['Pa', 'ris', 'sa', 'min', 'in', 'na'],
        english: 'Stay safe / Take care',
        literal: 'With care + stay',
        spokenNote: 'The warmest way to end a phone call or voice note with family abroad.',
        formalComparison: 'When someone is traveling: "පරිස්සමින් යන්න" (Parissamin yanna — Travel safely).',
        exampleSi: 'හොඳින් කාලා බීලා පරිස්සමින් ඉන්න.',
        examplePh: 'Hondin kālā bīlā parissamin inna.',
        exampleEn: 'Eat and drink well and stay safe.'
      }
    ]
  },

  // ===================== VISITOR / TRAVELER TRACK =====================
  {
    id: 'v-essentials',
    track: 'visitor',
    title: 'First 48 Hours & Politeness',
    sinhalaTitle: 'මූලික වචන',
    icon: '🌴',
    level: 'Survival',
    description: 'Win instant smiles from the moment you land at Bandaranaike Airport.',
    items: [
      {
        id: 'v1',
        sinhala: 'ආයුබෝවන්',
        phonetic: 'Ā-yu-bō-wan',
        syllables: ['Ā', 'yu', 'bō', 'wan'],
        english: 'Welcome / Hello',
        literal: 'May you have a long life',
        spokenNote: 'Press your palms gently together at chest level with a slight nod. Locals love hearing visitors say it warmly.',
        formalComparison: 'Used universally in hotels, temples, and homes.',
        exampleSi: 'ආයුබෝවන්! ලංකාවට සාදරයෙන් පිළිගන්නවා.',
        examplePh: 'Āyubōwan! Lankāwata sādarayen piligannawā.',
        exampleEn: 'Ayubowan! Welcome to Sri Lanka.'
      },
      {
        id: 'v2',
        sinhala: 'බොහොම ස්තූතියි',
        phonetic: 'Bo-ho-ma is-tū-ti-yi',
        syllables: ['Bo', 'ho', 'ma', 'is', 'tū', 'ti', 'yi'],
        english: 'Thank you very much',
        literal: 'Much + thanks',
        spokenNote: 'Even though written as "stūtiyi", nearly everyone pronounces a soft "is-" at the beginning: "is-tū-ti-yi".',
        formalComparison: 'Short version: ස්තූතියි (Istūtiyi).',
        exampleSi: 'උදව් කරාට බොහොම ස්තූතියි!',
        examplePh: 'Udaw karāta bohoma istūtiyi!',
        exampleEn: 'Thank you very much for helping!'
      },
      {
        id: 'v3',
        sinhala: 'සමාවෙන්න',
        phonetic: 'Sa-mā-wen-na',
        syllables: ['Sa', 'mā', 'wen', 'na'],
        english: 'Excuse me / I am sorry',
        literal: 'Forgive-become (polite)',
        spokenNote: 'Use to squeeze past someone on a busy Colombo train, get a waiter’s attention, or apologize.',
        formalComparison: 'Polite everyday standard.',
        exampleSi: 'සමාවෙන්න, මට පොඩි උදව්වක් ඕනේ.',
        examplePh: 'Samāwenna, mata podi udawwak ōnē.',
        exampleEn: 'Excuse me, I need a small favor/help.'
      },
      {
        id: 'v4',
        sinhala: 'ඔව් / නෑ',
        phonetic: 'Ow / Nǣ',
        syllables: ['Ow', 'Nǣ'],
        english: 'Yes / No',
        literal: 'Yes / No (spoken)',
        spokenNote: 'Watch out for the friendly Sri Lankan side-to-side head wobble — it usually means "Yes / Okay / I hear you!"',
        formalComparison: 'Written "No" is නැහැ (næhæ).',
        exampleSi: 'ඔව්, මේ බස් එක ගාල්ලට යනවා.',
        examplePh: 'Ow, mē bas eka Gāllata yanawā.',
        exampleEn: 'Yes, this bus goes to Galle.'
      },
      {
        id: 'v5',
        sinhala: 'හරි!',
        phonetic: 'Ha-ri!',
        syllables: ['Ha', 'ri'],
        english: 'Okay! / Got it / Right / Good',
        literal: 'Correct / Straight',
        spokenNote: 'The Swiss Army knife of Sinhala! Use "Hari!" to confirm a price, acknowledge directions, or say "Sounds good!"',
        formalComparison: 'Double it — "හරි හරි" (Hari hari) — to mean "Okay, okay, all good!"',
        exampleSi: 'හරි, අපි මෙතනින් බහිමු.',
        examplePh: 'Hari, api methanin bahimu.',
        exampleEn: "Okay, let's get off right here."
      },
      {
        id: 'v6',
        sinhala: 'එපා',
        phonetic: 'E-pā',
        syllables: ['E', 'pā'],
        english: "No thank you / Don't want / Stop",
        literal: 'Unwanted / Do not',
        spokenNote: 'Firm yet polite way to decline beach vendors, extra chili, or a second serving. Pair with a gentle hand wave & smile.',
        formalComparison: 'Soften it: "නෑ, එපා ස්තූතියි" (Nǣ, epā istūtiyi — No, thank you).',
        exampleSi: 'සීනි එපා, ප්ලේන් ටී එකක් දෙන්න.',
        examplePh: 'Sīni epā, plēn tī ekak denna.',
        exampleEn: 'No sugar please, give me a plain black tea.'
      },
      {
        id: 'v7',
        sinhala: 'උදව් කරන්න පුළුවන්ද?',
        phonetic: 'U-daw ka-ran-na pu-lu-wan-da?',
        syllables: ['U', 'daw', 'ka', 'ran', 'na', 'pu', 'lu', 'wan', 'da'],
        english: 'Can you help me?',
        literal: 'Help + to do + possible-question?',
        spokenNote: 'Sri Lankans are famously generous with directions and help. Smile and speak clearly.',
        formalComparison: 'Add "මට" (mata = me) before "udaw": "Mata udaw karanna puluwanda?"',
        exampleSi: 'සමාවෙන්න, මට ස්ටේෂන් එකට යන්න උදව් කරන්න පුළුවන්ද?',
        examplePh: 'Samāwenna, mata stēshan ekata yanna udaw karanna puluwanda?',
        exampleEn: 'Excuse me, can you help me get to the train station?'
      }
    ]
  },
  {
    id: 'v-transport',
    track: 'visitor',
    title: 'Tuk-Tuks, Trains & Directions',
    sinhalaTitle: 'ගමන් බිමන් සහ මඟ සලකුණු',
    icon: '🛺',
    level: 'Getting Around',
    description: 'Ask for the meter, direct your tuk-tuk driver, and catch the right train to Ella or Kandy.',
    items: [
      {
        id: 'v8',
        sinhala: 'මීටර් එක දාන්න පුළුවන්ද?',
        phonetic: 'Mī-tar e-ka dān-na pu-lu-wan-da?',
        syllables: ['Mī', 'tar', 'e', 'ka', 'dān', 'na', 'pu', 'lu', 'wan', 'da'],
        english: 'Can you put the meter on?',
        literal: 'Meter + the + put + possible-question?',
        spokenNote: 'In Colombo and Kandy, metered tuk-tuks are standard and fair. Ask this before getting in!',
        formalComparison: 'Sinhala happily borrows tech words with "එක" (eka = the/one): "mītar eka", "tikat eka".',
        exampleSi: 'ගාලු මුවදොරට යන්න, මීටර් එක දාන්න පුළුවන්ද?',
        examplePh: 'Gālu Muwadorata yanna, mītar eka dānna puluwanda?',
        exampleEn: 'To Galle Face, can you turn on the meter?'
      },
      {
        id: 'v9',
        sinhala: 'මෙතන නවත්තන්න',
        phonetic: 'Me-tha-na na-wath-than-na',
        syllables: ['Me', 'tha', 'na', 'na', 'wath', 'than', 'na'],
        english: 'Please stop here',
        literal: 'Here + stop (polite)',
        spokenNote: 'Essential in tuk-tuks and local buses! Say it slightly before your stop.',
        formalComparison: 'Also: "පොඩ්ඩක් නවත්තන්න" (Poddak nawaththanna — Stop for a moment).',
        exampleSi: 'අන්න අර කඩේ ළඟ මෙතන නවත්තන්න.',
        examplePh: 'Anna ara kadē langa methana nawaththanna.',
        exampleEn: 'Stop right here near that shop over there.'
      },
      {
        id: 'v10',
        sinhala: 'කෙලින්ම / දකුණට / වමට',
        phonetic: 'Ke-lin-ma / Da-ku-na-ta / Wa-ma-ta',
        syllables: ['Ke', 'lin', 'ma', 'Da', 'ku', 'na', 'ta', 'Wa', 'ma', 'ta'],
        english: 'Straight ahead / To the right / To the left',
        literal: 'Straight-emphatic / Right-to / Left-to',
        spokenNote: 'The suffix "-ta" means "to/toward". Add "හරවන්න" (harawanna = turn): "Wamata harawanna" = Turn left.',
        formalComparison: 'Useful for walking & guiding drivers.',
        exampleSi: 'කෙලින්ම ගිහින් දකුණට හරවන්න.',
        examplePh: 'Kelinma gihin dakunata harawanna.',
        exampleEn: 'Go straight and turn right.'
      },
      {
        id: 'v11',
        sinhala: 'මට මහනුවර යන්න ඕනේ',
        phonetic: 'Ma-ta Ma-ha-nu-wa-ra yan-na ō-nē',
        syllables: ['Ma', 'ta', 'Ma', 'ha', 'nu', 'wa', 'ra', 'yan', 'na', 'ō', 'nē'],
        english: 'I want to go to Kandy',
        literal: 'To me + Great-City (Kandy) + to-go + needed',
        spokenNote: 'Swap "Mahanuwara" (Kandy) with any place: Galle = ගාල්ල (Gālla), Ella = ඇල්ල (Ælla), Colombo = කොළඹ (Kolamba).',
        formalComparison: 'Pattern: "Mata [Place] yanna ōnē".',
        exampleSi: 'මට කොටුව ස්ටේෂන් එකට යන්න ඕනේ.',
        examplePh: 'Mata Kotuwa stēshan ekata yanna ōnē.',
        exampleEn: 'I want to go to Fort Station.'
      },
      {
        id: 'v12',
        sinhala: 'කීයටද කෝච්චිය යන්නේ?',
        phonetic: 'Kī-ya-ta-da kōch-chi-ya yan-nē?',
        syllables: ['Kī', 'ya', 'ta', 'da', 'kōch', 'chi', 'ya', 'yan', 'nē'],
        english: 'What time does the train leave?',
        literal: 'What-time-at-question + train + goes?',
        spokenNote: 'Train = කෝච්චිය (kōchchiya) in spoken Sinhala (from Portuguese/Dutch heritage!); formal is දුම්රිය (dumriya).',
        formalComparison: 'Bus = බස් එක (bas eka).',
        exampleSi: 'ඇල්ලට යන කෝච්චිය කීයටද යන්නේ?',
        examplePh: 'Ællata yana kōchchiya kīyatada yannē?',
        exampleEn: 'What time does the train to Ella leave?'
      },
      {
        id: 'v13',
        sinhala: 'දුර වැඩිද? / කොච්චර වෙලා යනවද?',
        phonetic: 'Du-ra wæ-di-da? / Koch-cha-ra we-lā ya-na-wa-da?',
        syllables: ['Du', 'ra', 'wæ', 'di', 'da', 'Koch', 'cha', 'ra', 'we', 'lā', 'ya', 'na', 'wa', 'da'],
        english: 'Is it far? / How long does it take?',
        literal: 'Distance + too-much-? / How-much + time + goes-?',
        spokenNote: 'Mountain roads in Sri Lanka look close on a map but can take 2x longer than expected — always ask "kochchara welā yanawada?"',
        formalComparison: '"ළඟයි" (Langayi) = It’s nearby; "දුරයි" (Durayi) = It’s far.',
        exampleSi: 'මෙතන ඉඳන් බීච් එකට කොච්චර වෙලා යනවද?',
        examplePh: 'Methana indan bīch ekata kochchara welā yanawada?',
        exampleEn: 'How long does it take from here to the beach?'
      }
    ]
  },
  {
    id: 'v-food',
    track: 'visitor',
    title: 'Ordering Food, Tea & Spice Levels',
    sinhalaTitle: 'කෑම සහ තේ ඇණවුම් කිරීම',
    icon: '🥥',
    level: 'Delicious',
    description: 'Order rice & curry, kottu, hoppers, king coconut, and control the chili heat!',
    items: [
      {
        id: 'v14',
        sinhala: 'සැර අඩුවෙන් හදන්න පුළුවන්ද?',
        phonetic: 'Sæ-ra a-du-wen ha-dan-na pu-lu-wan-da?',
        syllables: ['Sæ', 'ra', 'a', 'du', 'wen', 'ha', 'dan', 'na', 'pu', 'lu', 'wan', 'da'],
        english: 'Could you make it less spicy?',
        literal: 'Spiciness + with-less + make + possible-question?',
        spokenNote: 'Lifesaver phrase! "සැර" (særa) = spicy/hot. To say "not spicy at all": "මිරිස් නැතුව" (miris næthuwa = without chili).',
        formalComparison: 'Spicy = සැරයි (særayi); Mild = සැර නෑ (særa nǣ).',
        exampleSi: 'මට කොත්තු එකක් දෙන්න, සැර අඩුවෙන්.',
        examplePh: 'Mata koththu ekak denna, særa aduwen.',
        exampleEn: 'Please give me a kottu, less spicy.'
      },
      {
        id: 'v15',
        sinhala: 'මම මස් මාළු කන්නේ නෑ',
        phonetic: 'Ma-ma mas mā-lu kan-nē nǣ',
        syllables: ['Ma', 'ma', 'mas', 'mā', 'lu', 'kan', 'nē', 'nǣ'],
        english: "I don't eat meat or fish (Vegetarian)",
        literal: 'I + meat + fish + eat + not',
        spokenNote: 'Very clear for local eateries! Be aware many rice & curry spots add dried Maldive fish (උම්බලකඩ umbalakada) — ask "උම්බලකඩ නැතුවද?"',
        formalComparison: 'Egg = බිත්තර (biththara); Vegetables = එළවළු (elawalu).',
        exampleSi: 'මට එළවළු බත් එකක් දෙන්න, මම මස් මාළු කන්නේ නෑ.',
        examplePh: 'Mata elawalu bath ekak denna, mama mas mālu kannē nǣ.',
        exampleEn: "Please give me a vegetable rice & curry, I don't eat meat or fish."
      },
      {
        id: 'v16',
        sinhala: 'තැඹිලි ගෙඩියක් දෙන්න',
        phonetic: 'Thæm-bi-li ge-di-yak den-na',
        syllables: ['Thæm', 'bi', 'li', 'ge', 'di', 'yak', 'den', 'na'],
        english: 'Please give me a king coconut',
        literal: 'King-coconut + fruit-a + give',
        spokenNote: 'Those bright orange coconuts at roadside stalls are "thæmbili" — refreshing and packed with electrolytes!',
        formalComparison: 'Used for whole fruits/nuts: "-gediyak".',
        exampleSi: 'සීතල තැඹිලි ගෙඩියක් කීයද?',
        examplePh: 'Sīthala thæmbili gediyak kīyada?',
        exampleEn: 'How much is a cold king coconut?'
      },
      {
        id: 'v17',
        sinhala: 'වතුර බෝතලයක් ඕනේ',
        phonetic: 'Wa-thu-ra bō-tha-la-yak ō-nē',
        syllables: ['Wa', 'thu', 'ra', 'bō', 'tha', 'la', 'yak', 'ō', 'nē'],
        english: 'I need a bottle of water',
        literal: 'Water + bottle-a + needed',
        spokenNote: 'Remember to ask for bottled water when traveling. "ඕනේ" (ōnē) = want/need.',
        formalComparison: 'Ice/chilled = සීතල (sīthala); Room temperature = සාමාන්‍ය (sāmānya).',
        exampleSi: 'මට ලොකු වතුර බෝතලයක් ඕනේ.',
        examplePh: 'Mata loku wathura bōthalayak ōnē.',
        exampleEn: 'I need a big bottle of water.'
      },
      {
        id: 'v18',
        sinhala: 'මේක මොකක්ද?',
        phonetic: 'Mē-ka mo-kak-da?',
        syllables: ['Mē', 'ka', 'mo', 'kak', 'da'],
        english: 'What is this?',
        literal: 'This-one + what-question?',
        spokenNote: 'Point to any mysterious pastry ("short eats") or curry in a display case and ask warmly!',
        formalComparison: '"අරක මොකක්ද?" (Araka mokakda?) = What is that over there?',
        exampleSi: 'සමාවෙන්න, මේක මොකක්ද? සැරද?',
        examplePh: 'Samāwenna, mēka mokakda? Særada?',
        exampleEn: 'Excuse me, what is this? Is it spicy?'
      },
      {
        id: 'v19',
        sinhala: 'බිල් එක දෙන්න පුළුවන්ද?',
        phonetic: 'Bil e-ka den-na pu-lu-wan-da?',
        syllables: ['Bil', 'e', 'ka', 'den', 'na', 'pu', 'lu', 'wan', 'da'],
        english: 'Could we have the bill, please?',
        literal: 'Bill + the + give + possible-question?',
        spokenNote: 'Follow up with "කෑම හරිම රසයි!" (Kǣma harima rasayi — The food was delicious!) to make the chef’s day.',
        formalComparison: 'Natural spoken Sinhala.',
        exampleSi: 'මල්ලි, අපිට බිල් එක දෙන්න පුළුවන්ද?',
        examplePh: 'Malli, apita bil eka denna puluwanda?',
        exampleEn: 'Brother, could you bring us the bill?'
      }
    ]
  },
  {
    id: 'v-markets',
    track: 'visitor',
    title: 'Markets, Prices & Etiquette',
    sinhalaTitle: 'සාප්පු සවාරි සහ සිරිත් විරිත්',
    icon: '🛍️',
    level: 'Practical',
    description: 'Ask prices, negotiate respectfully, find restrooms, and handle temple etiquette.',
    items: [
      {
        id: 'v20',
        sinhala: 'මේක කීයද?',
        phonetic: 'Mē-ka kī-ya-da?',
        syllables: ['Mē', 'ka', 'kī', 'ya', 'da'],
        english: 'How much is this?',
        literal: 'This-one + how-much-?',
        spokenNote: 'Possibly the #1 traveler phrase! "ඔක්කොම කීයද?" (Okkoma kīyada?) = How much is everything altogether?',
        formalComparison: 'Currency is රුපියල් (rupiyal = rupees).',
        exampleSi: 'මේ අඹ කිලෝ එක කීයද?',
        examplePh: 'Mē amba kilō eka kīyada?',
        exampleEn: 'How much is one kilo of these mangoes?'
      },
      {
        id: 'v21',
        sinhala: 'ගාණ ටිකක් අඩු කරන්න පුළුවන්ද?',
        phonetic: 'Gā-na ti-kak a-du ka-ran-na pu-lu-wan-da?',
        syllables: ['Gā', 'na', 'ti', 'kak', 'a', 'du', 'ka', 'ran', 'na', 'pu', 'lu', 'wan', 'da'],
        english: 'Can you lower the price a little?',
        literal: 'Amount + a-little + less + do + possible-question?',
        spokenNote: 'Keep bargaining lighthearted and smiling — never aggressive. If they say "බෑ" (bǣ = can’t), either accept or smile and say "හරි, ස්තූතියි".',
        formalComparison: '"ගාණ වැඩියි" (Gāna wædiyi) = The price is too high.',
        exampleSi: 'අනේ, ගාණ ටිකක් අඩු කරන්න පුළුවන්ද?',
        examplePh: 'Anē, gāna tikak adu karanna puluwanda?',
        exampleEn: 'Please, could you reduce the price a little?'
      },
      {
        id: 'v22',
        sinhala: 'ටොයිලට් එක කොහෙද?',
        phonetic: 'Toi-lat e-ka ko-he-da?',
        syllables: ['Toi', 'lat', 'e', 'ka', 'ko', 'he', 'da'],
        english: 'Where is the restroom/toilet?',
        literal: 'Toilet + the + where-question?',
        spokenNote: 'Direct and universally understood everywhere in Sri Lanka.',
        formalComparison: 'More formal: වැසිකිළිය කොහෙද? (Wæsikiliya koheda?).',
        exampleSi: 'සමාවෙන්න, මෙහේ ටොයිලට් එක කොහෙද?',
        examplePh: 'Samāwenna, mehē toilat eka koheda?',
        exampleEn: 'Excuse me, where is the toilet here?'
      },
      {
        id: 'v23',
        sinhala: 'මෙතන සපත්තු ගලවන්න ඕනෙද?',
        phonetic: 'Me-tha-na sa-path-thu ga-la-wan-na ō-ne-da?',
        syllables: ['Me', 'tha', 'na', 'sa', 'path', 'thu', 'ga', 'la', 'wan', 'na', 'ō', 'ne', 'da'],
        english: 'Do I need to take off shoes here?',
        literal: 'Here + shoes + remove + needed-question?',
        spokenNote: 'Crucial at Buddhist temples, Hindu kovils, and traditional Sri Lankan homes! Also remove hats and cover shoulders/knees.',
        formalComparison: 'Shoes = සපත්තු (sapaththu); Hat = තොප්පිය (thoppiya).',
        exampleSi: 'පන්සල ඇතුළට යද්දි සපත්තු ගලවන්න ඕනේ.',
        examplePh: 'Pansala æthulata yaddi sapaththu galawanna ōnē.',
        exampleEn: 'When going inside the temple, you must remove shoes.'
      },
      {
        id: 'v24',
        sinhala: 'මට පින්තූරයක් ගන්න පුළුවන්ද?',
        phonetic: 'Ma-ta pin-thū-ra-yak gan-na pu-lu-wan-da?',
        syllables: ['Ma', 'ta', 'pin', 'thū', 'ra', 'yak', 'gan', 'na', 'pu', 'lu', 'wan', 'da'],
        english: 'Can I take a photo?',
        literal: 'To-me + picture-a + take + possible-question?',
        spokenNote: 'Always ask before photographing monks, people, or temple interiors. Never pose with your back turned directly to a Buddha statue!',
        formalComparison: 'Also: "මගේ පින්තූරයක් ගන්න පුළුවන්ද?" = Can you take a photo of me?',
        exampleSi: 'සමාවෙන්න, මෙතන පින්තූර ගන්න පුළුවන්ද?',
        examplePh: 'Samāwenna, methana pinthūra ganna puluwanda?',
        exampleEn: 'Excuse me, is it okay to take photos here?'
      },
      {
        id: 'v25',
        sinhala: 'මට බෙහෙත් ගන්න ඕනේ',
        phonetic: 'Ma-ta be-heth gan-na ō-nē',
        syllables: ['Ma', 'ta', 'be', 'heth', 'gan', 'na', 'ō', 'nē'],
        english: 'I need to get medicine',
        literal: 'To-me + medicine + get + needed',
        spokenNote: 'Pharmacies ("ෆාමසි" fāmasi) are easy to find in towns. To ask for a doctor: "ඩොක්ටර් කෙනෙක් කොහෙද ඉන්නේ?"',
        formalComparison: 'Hospital = ඉස්පිරිතාලේ (ispirithālē) / රෝහල (rōhala).',
        exampleSi: 'ළඟම ෆාමසි එක කොහෙද තියෙන්නේ?',
        examplePh: 'Langama fāmasi eka koheda thiyennē?',
        exampleEn: 'Where is the nearest pharmacy?'
      }
    ]
  }
];

// Sentence Builder SOV Exercises
export const SENTENCE_CHALLENGES = [
  {
    id: 'sb1',
    track: 'diaspora',
    prompt: 'Build: "I can speak a little Sinhala"',
    hint: 'Remember SOV: [To me] + [Sinhala] + [a little] + [possible]',
    tiles: [
      { si: 'මට', ph: 'Mata' },
      { si: 'සිංහල', ph: 'Sinhala' },
      { si: 'ටිකක්', ph: 'tikak' },
      { si: 'පුළුවන්', ph: 'puluwan' }
    ],
    answerOrder: ['Mata', 'Sinhala', 'tikak', 'puluwan']
  },
  {
    id: 'sb2',
    track: 'diaspora',
    prompt: 'Build: "I am doing well"',
    hint: 'Subject is implied — just [Well] + [staying]',
    tiles: [
      { si: 'හොඳින්', ph: 'Hondin' },
      { si: 'ඉන්නවා', ph: 'innawā' },
      { si: 'මම', ph: 'Mama' }
    ],
    answerOrder: ['Mama', 'hondin', 'innawā'],
    altOrder: ['Hondin', 'innawā']
  },
  {
    id: 'sb3',
    track: 'visitor',
    prompt: 'Build: "I want to go to Kandy"',
    hint: '[To me] + [Kandy] + [to go] + [want/needed]',
    tiles: [
      { si: 'මට', ph: 'Mata' },
      { si: 'මහනුවර', ph: 'Mahanuwara' },
      { si: 'යන්න', ph: 'yanna' },
      { si: 'ඕනේ', ph: 'ōnē' }
    ],
    answerOrder: ['Mata', 'Mahanuwara', 'yanna', 'ōnē']
  },
  {
    id: 'sb4',
    track: 'visitor',
    prompt: 'Build: "Please give me a bottle of water"',
    hint: '[Water] + [a bottle] + [give]',
    tiles: [
      { si: 'වතුර', ph: 'Wathura' },
      { si: 'බෝතලයක්', ph: 'bōthalayak' },
      { si: 'දෙන්න', ph: 'denna' }
    ],
    answerOrder: ['Wathura', 'bōthalayak', 'denna']
  },
  {
    id: 'sb5',
    track: 'visitor',
    prompt: 'Build: "Can you make it less spicy?"',
    hint: '[Spiciness] + [with less] + [to make] + [possible?]',
    tiles: [
      { si: 'සැර', ph: 'Særa' },
      { si: 'අඩුවෙන්', ph: 'aduwen' },
      { si: 'හදන්න', ph: 'hadanna' },
      { si: 'පුළුවන්ද?', ph: 'puluwanda?' }
    ],
    answerOrder: ['Særa', 'aduwen', 'hadanna', 'puluwanda?']
  },
  {
    id: 'sb6',
    track: 'diaspora',
    prompt: 'Build: "I love you"',
    hint: '[I] + [to you] + [love]',
    tiles: [
      { si: 'මම', ph: 'Mama' },
      { si: 'ඔයාට', ph: 'oyāta' },
      { si: 'ආදරෙයි', ph: 'ādareyi' }
    ],
    answerOrder: ['Mama', 'oyāta', 'ādareyi']
  }
];

// Real-world Roleplay Scenarios
export const SCENARIOS = [
  {
    id: 'sc1',
    track: 'diaspora',
    title: "Achchi's Lunch Table",
    situation:
      'Your grandmother keeps scooping more rice and chicken curry onto your plate. You are completely stuffed and want to decline politely with warmth!',
    options: [
      {
        si: 'ඇති ආච්චි, හොඳටම බඩ පිරුණා. හරිම රසයි!',
        ph: 'Æthi Āchchi, hondatama bada pirunā. Harima rasayi!',
        en: "That's enough Grandma, I'm completely full. It's so delicious!",
        correct: true,
        feedback: 'Perfect! Calling her "Āchchi", saying "æthi", and praising the food makes her feel loved while saving your stomach.'
      },
      {
        si: 'මට බඩගිනියි ආච්චි!',
        ph: 'Mata badaginiyi Āchchi!',
        en: "I'm hungry Grandma!",
        correct: false,
        feedback: 'Careful — "badaginiyi" means hungry, so she will give you a double portion!'
      },
      {
        si: 'ඔයාට කොහොමද?',
        ph: 'Oyāta kohomada?',
        en: 'How are you? (using peer pronoun oyā)',
        correct: false,
        feedback: 'Doesn’t answer the food offer, and remember we avoid "oyā" with elders like grandparents.'
      }
    ]
  },
  {
    id: 'sc2',
    track: 'visitor',
    title: 'Colombo Tuk-Tuk Pickup',
    situation:
      'You flag down a three-wheeler outside Pettah Market. Before hopping in, you want to ask the driver to use the meter.',
    options: [
      {
        si: 'මීටර් එක දාන්න පුළුවන්ද?',
        ph: 'Mītar eka dānna puluwanda?',
        en: 'Can you put the meter on?',
        correct: true,
        feedback: 'Spot on! Asking politely before getting in avoids fare surprises later.'
      },
      {
        si: 'මෙතන නවත්තන්න!',
        ph: 'Methana nawaththanna!',
        en: 'Stop here!',
        correct: false,
        feedback: 'Save "methana nawaththanna" for when you reach your destination!'
      },
      {
        si: 'බිල් එක දෙන්න පුළුවන්ද?',
        ph: 'Bil eka denna puluwanda?',
        en: 'Could you give the bill?',
        correct: false,
        feedback: 'That’s for restaurants and cafes, not starting a tuk-tuk ride.'
      }
    ]
  },
  {
    id: 'sc3',
    track: 'visitor',
    title: 'Late-Night Kottu Stall',
    situation:
      'You are ordering fresh vegetable kottu roti in Galle, and you love flavor but cannot handle fiery Sri Lankan green chilies.',
    options: [
      {
        si: 'මට එළවළු කොත්තු එකක් දෙන්න, සැර අඩුවෙන්.',
        ph: 'Mata elawalu koththu ekak denna, særa aduwen.',
        en: 'Please give me a vegetable kottu, less spicy.',
        correct: true,
        feedback: 'Nice! "Særa aduwen" tells the chef to go easy on the chili.'
      },
      {
        si: 'තැඹිලි ගෙඩියක් දෙන්න, ගාණ වැඩියි.',
        ph: 'Thæmbili gediyak denna, gāna wædiyi.',
        en: 'Give me a king coconut, the price is too high.',
        correct: false,
        feedback: 'That orders a coconut while complaining about the price!'
      },
      {
        si: 'ගිහින් එන්නම්!',
        ph: 'Gihin ennam!',
        en: "Goodbye, I'll come back!",
        correct: false,
        feedback: 'You haven’t even ordered your kottu yet!'
      }
    ]
  },
  {
    id: 'sc4',
    track: 'diaspora',
    title: 'Leaving Auntie’s House',
    situation:
      'After a long afternoon tea visit in Kandy, you are heading back to Colombo. What is the culturally natural farewell?',
    options: [
      {
        si: 'නැන්දේ, එහෙනම් මම ගිහින් එන්නම්!',
        ph: 'Nændē, ehenam mama gihin ennam!',
        en: "Auntie, in that case I'll go and come back!",
        correct: true,
        feedback: 'Yes! "Gihin ennam" is the warmest traditional farewell — promising you’ll visit again.'
      },
      {
        si: 'මෙතන සපත්තු ගලවන්න ඕනෙද?',
        ph: 'Methana sapaththu galawanna ōneda?',
        en: 'Do I need to take off shoes here?',
        correct: false,
        feedback: 'That’s for arriving at a temple or home, not leaving!'
      },
      {
        si: 'මේක කීයද?',
        ph: 'Mēka kīyada?',
        en: 'How much is this?',
        correct: false,
        feedback: 'Definitely don’t ask your Auntie for a bill after visiting her house!'
      }
    ]
  }
];

// Sinhala Script Lab (Hodiya + Pillam)
export const VOWELS = [
  { char: 'අ', sound: 'a', example: 'අම්මා (ammā — mom)', tip: 'Short "u" as in cup. Notice the rounded loop with a tail.' },
  { char: 'ආ', sound: 'ā', example: 'ආයුබෝවන් (āyubōwan)', tip: 'Add the "ඇලපිල්ල" (ā-stroke ා) on the right to stretch the vowel!' },
  { char: 'ඇ', sound: 'æ', example: 'ඇති (æthi — enough)', tip: 'Flat "a" as in cat — very distinctive to Sinhala!' },
  { char: 'ඈ', sound: 'ǣ', example: 'නෑ (nǣ — no)', tip: 'Long flat "aa" as in bad.' },
  { char: 'ඉ', sound: 'i', example: 'ඉන්නවා (innawā — staying)', tip: 'Short "i" as in sit.' },
  { char: 'ඊ', sound: 'ī', example: 'ඊයේ (īyē — yesterday)', tip: 'Long "ee" as in machine.' },
  { char: 'උ', sound: 'u', example: 'උදව් (udaw — help)', tip: 'Short "u" as in put.' },
  { char: 'ඌ', sound: 'ū', example: 'ඌරා (ūrā)', tip: 'Long "oo" as in boot.' },
  { char: 'එ', sound: 'e', example: 'එන්න (enna — come)', tip: 'Short "e" as in met.' },
  { char: 'ඒ', sound: 'ē', example: 'ඒක (ēka — that one)', tip: 'Pure long "e" without an English "ey" glide.' },
  { char: 'ඔ', sound: 'o', example: 'ඔව් (ow — yes)', tip: 'Short "o" as in hot.' },
  { char: 'ඕ', sound: 'ō', example: 'ඕනේ (ōnē — want)', tip: 'Long "o" as in more.' }
];

export const CONSONANTS = [
  { char: 'ක', base: 'k', sound: 'ka', mnemonic: 'Looks like a curvy "k" wearing a hat — first letter of the Sinhala alphabet!', example: 'කෑවද (kǣwada)' },
  { char: 'ග', base: 'g', sound: 'ga', mnemonic: 'Rounded arch like a bridge over the Galle fort.', example: 'ගෙදර (gedara — home)' },
  { char: 'ත', base: 'th', sound: 'tha', mnemonic: 'Soft dental "th" (tongue against upper teeth).', example: 'තේ (thē — tea)' },
  { char: 'ද', base: 'dh', sound: 'dha', mnemonic: 'Soft dental "dh" (like "th" in "this").', example: 'දෙන්න (denna — give)' },
  { char: 'න', base: 'n', sound: 'na', mnemonic: 'Like a double-loop wave for "n".', example: 'නෑ (nǣ — no)' },
  { char: 'ප', base: 'p', sound: 'pa', mnemonic: 'Open top bowl shape.', example: 'පාර (pāra — road)' },
  { char: 'බ', base: 'b', sound: 'ba', mnemonic: 'Two rounded humps like a "B" turned sideways.', example: 'බත් (bath — rice)' },
  { char: 'ම', base: 'm', sound: 'ma', mnemonic: 'Swirling shell shape — starts "Mama" (I) & "Ammā" (Mom)!', example: 'මම (mama — I)' },
  { char: 'ය', base: 'y', sound: 'ya', mnemonic: 'Two loops meeting in the middle — starts "yanna" (go).', example: 'යන්න (yanna — go)' },
  { char: 'ර', base: 'r', sound: 'ra', mnemonic: 'Teardrop loop — starts "rasayi" (delicious).', example: 'රසයි (rasayi)' },
  { char: 'ල', base: 'l', sound: 'la', mnemonic: 'Curly snail shell — starts "Lankā" (Sri Lanka)!', example: 'ලංකා (Lankā)' },
  { char: 'ව', base: 'w', sound: 'wa', mnemonic: 'Smooth single loop — starts "wathura" (water).', example: 'වතුර (wathura)' },
  { char: 'ස', base: 's', sound: 'sa', mnemonic: 'Graceful double curl — starts "Sinhala" & "Samāwenna".', example: 'සිංහල (Sinhala)' },
  { char: 'හ', base: 'h', sound: 'ha', mnemonic: 'Open curving hook — starts "Hari" (okay) & "Hondai".', example: 'හරි (hari — okay)' }
];

export const PILLAM = [
  { id: 'inherent', sign: '', label: '(inherent)', vowel: 'a', name: 'Inherent "a"', desc: 'Every Sinhala consonant already has an "a" built in!' },
  { id: 'aa', sign: '\u0DCF', label: 'ා', vowel: 'ā', name: 'ඇලපිල්ල (Ælapilla)', desc: 'Adds long "ā" after the consonant.' },
  { id: 'ae', sign: '\u0DD0', label: 'ැ', vowel: 'æ', name: 'කෙටි ඇදය (Keti Ædaya)', desc: 'Adds short flat "æ" as in cat.' },
  { id: 'aee', sign: '\u0DD1', label: 'ෑ', vowel: 'ǣ', name: 'දිග ඇදය (Diga Ædaya)', desc: 'Adds long flat "ǣ" as in bad.' },
  { id: 'i', sign: '\u0DD2', label: 'ි', vowel: 'i', name: 'කෙටි ඉස්පිල්ල (Keti Ispilla)', desc: 'Sits on top to add short "i".' },
  { id: 'ii', sign: '\u0DD3', label: 'ී', vowel: 'ī', name: 'දිග ඉස්පිල්ල (Diga Ispilla)', desc: 'Sits on top with a loop to add long "ī".' },
  { id: 'u', sign: '\u0DD4', label: 'ු', vowel: 'u', name: 'කෙටි පාපිල්ල (Keti Pāpilla)', desc: 'Attaches underneath for short "u".' },
  { id: 'uu', sign: '\u0DD6', label: 'ූ', vowel: 'ū', name: 'දිග පාපිල්ල (Diga Pāpilla)', desc: 'Attaches underneath for long "ū".' },
  { id: 'e', sign: '\u0DD9', label: 'ෙ', vowel: 'e', name: 'කොම්බුව (Kombuwa)', desc: 'Sits to the LEFT of the consonant to make "e"!' },
  { id: 'ee', sign: '\u0DDA', label: 'ේ', vowel: 'ē', name: 'දිග කොම්බුව', desc: 'Kombuwa + top flag makes long "ē".' },
  { id: 'o', sign: '\u0DDC', label: 'ො', vowel: 'o', name: 'කොම්බුව + ඇලපිල්ල', desc: 'Wraps BOTH sides (left + right) to make "o"!' },
  { id: 'oo', sign: '\u0DDD', label: 'ෝ', vowel: 'ō', name: 'දිග ඔ-කාරය', desc: 'Wraps both sides + flag for long "ō".' },
  { id: 'ng', sign: '\u0D82', label: 'ං', vowel: 'ang', name: 'අනුස්වාරය (Binduwa)', desc: 'Tiny circle on the right adds nasal "-ng" (as in ලංකා!).' },
  { id: 'hal', sign: '\u0DCA', label: '්', vowel: '', name: 'හල් කිරීම (Hal-kirīma)', desc: 'Removes the inherent "a" to make a pure consonant sound!' }
];

export const CULTURE_GUIDES = [
  {
    id: 'diglossia',
    badge: 'Language Secret',
    title: 'Spoken vs. Formal Sinhala (Diglossia)',
    summary:
      "Textbook Sinhala sounds robotic at the dinner table — Let's explore how to fix it.",
    points: [
      'Sinhala has two distinct registers: Spoken (කටවහර) used in daily life, family chats, and tuk-tuks, and Literary/Formal (ලිඛිත) used in news broadcasts, books, and road signs.',
      'In spoken Sinhala, verbs end in "-nawā" for everyone ("මම යනවා", "ඔයා යනවා", "අම්මා යනවා") — no complicated subject conjugations!',
      'In formal written Sinhala, the verb changes depending on who is speaking ("මම යමි", "අපි යමු"). That’s why this app teaches natural Spoken Sinhala first while showing formal equivalents where helpful.'
    ]
  },
  {
    id: 'sov',
    badge: '60-Second Grammar',
    title: 'The Verb Always Comes Last (SOV Order)',
    summary:
      'Think Yoda-style: "I + Sri Lanka + to + going" — once you flip the order, Sinhala clicks fast.',
    points: [
      'English uses Subject–Verb–Object: "I drink tea." Sinhala uses Subject–Object–Verb: "මම තේ බොනවා" (Mama thē bonawā = I + tea + drink).',
      'To ask a Yes/No question, just stick "-da" (-ද) onto the word you are asking about! "Kǣwā" (ate) → "Kǣwada?" (Did you eat?).',
      'To negate a spoken verb, change "-awā" to "-ē" and add "nǣ": "යනවා" (yanawā = go) → "යන්නේ නෑ" (yannē nǣ = don’t go).'
    ]
  },
  {
    id: 'headwobble',
    badge: 'Cultural Cue',
    title: 'The Sri Lankan Head Wobble & Respectful Pronouns',
    summary:
      'Reading body language and avoiding awkward pronoun mistakes with elders.',
    points: [
      'A gentle side-to-side head tilt/wobble does NOT mean "no" — it usually means "Yes, I agree / Okay / Go ahead / I understand!" Context and a smile tell you everything.',
      'Never use "ඔයා" (oyā = you) with parents, grandparents, teachers, or monks. Instead, use their kinship or respect title: "අම්මා කෑවද?" (Did Mom eat?) instead of "Did you eat?".',
      'Always use your right hand (or both hands together) when giving or receiving money, gifts, food, or temple offerings.'
    ]
  },
  {
    id: 'numbers',
    badge: 'Travel & Market Cheat Sheet',
    title: 'Essential Sinhala Numbers & Money',
    summary:
      'Understand prices at fruit stalls, bus conductors, and train ticket counters.',
    numbers: [
      { num: '1', si: 'එක', ph: 'Eka' },
      { num: '2', si: 'දෙක', ph: 'Deka' },
      { num: '3', si: 'තුන', ph: 'Thuna' },
      { num: '4', si: 'හතර', ph: 'Hathara' },
      { num: '5', si: 'පහ', ph: 'Paha' },
      { num: '6', si: 'හය', ph: 'Haya' },
      { num: '7', si: 'හත', ph: 'Hatha' },
      { num: '8', si: 'අට', ph: 'Ata' },
      { num: '9', si: 'නවය', ph: 'Nawaya' },
      { num: '10', si: 'දහය', ph: 'Dahaya' },
      { num: '50', si: 'පනහ', ph: 'Panaha' },
      { num: '100', si: 'සීය', ph: 'Sīya' },
      { num: '500', si: 'පන්සීය', ph: 'Pansīya' },
      { num: '1000', si: 'දාහ', ph: 'Dāha' }
    ]
  }
];
