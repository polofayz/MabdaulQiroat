import { Lesson } from './types';

// «Мабда'у-л-Қироат» 1-қисм. 52 дарс.
// Биринчи 12 дарс батафсил, қолганлари структура билан расширяемый формат.

export const lessons: Lesson[] = [
  // ============== ДАРС 1 ==============
  {
    id: 1,
    number: 1,
    titleUz: '1-dars: Sinf jihozlari',
    titleAr: 'الدَّرْسُ الأَوَّلُ',
    pageInBook: 4,
    reading: {
      arabicText: 'هَذَا كِتَابٌ. هَذِهِ مِسْطَرَةٌ. أَيْنَ الْمِسْطَرَةُ؟ أَيْنَ الْمِحْبَرَةُ؟ هَذَا قَلَمٌ. هَذِهِ كُرَّاسَةٌ. هَذَاكَ كُرَّاسَةٌ. هَذَاكَ دَفْتَرٌ.',
      sentences: [
        { id: '1-1', arabic: 'هَذَا كِتَابٌ', transliteration: 'haadhaa kitaabun', translation: 'Bu kitob' },
        { id: '1-2', arabic: 'هَذِهِ مِسْطَرَةٌ', transliteration: 'haadhihi mistaratun', translation: 'Bu chizg\'ich' },
        { id: '1-3', arabic: 'أَيْنَ الْكِتَابُ؟', transliteration: 'ayna al-kitaabu?', translation: 'Kitob qayerda?' },
        { id: '1-4', arabic: 'هَذَا قَلَمٌ', transliteration: 'haadhaa qalamun', translation: 'Bu qalam' },
        { id: '1-5', arabic: 'هَاتِ الْكِتَابَ', transliteration: 'haati al-kitaaba', translation: 'Kitobni ber' },
        { id: '1-6', arabic: 'خُذِ الْقَلَمَ', transliteration: 'khudhi al-qalama', translation: 'Qalamni ol' },
      ],
    },
    vocabulary: [
      { id: 'v1-1', arabic: 'كِتَابٌ', arabicPlural: 'كُتُبٌ', transliteration: 'kitaab', translation: 'kitob', type: 'noun' },
      { id: 'v1-2', arabic: 'كُرَّاسَةٌ', arabicPlural: 'كَرَارِيسُ', transliteration: 'kurraasa', translation: 'daftar', type: 'noun' },
      { id: 'v1-3', arabic: 'قَلَمٌ', arabicPlural: 'أَقْلَامٌ', transliteration: 'qalam', translation: 'qalam', type: 'noun' },
      { id: 'v1-4', arabic: 'مِسْطَرَةٌ', transliteration: 'mistara', translation: 'chizg\'ich', type: 'noun' },
      { id: 'v1-5', arabic: 'مِحْبَرَةٌ', transliteration: 'mihbara', translation: 'siyohdon', type: 'noun' },
      { id: 'v1-6', arabic: 'حِبْرٌ', transliteration: 'hibr', translation: 'siyoh', type: 'noun' },
      { id: 'v1-7', arabic: 'وَرَقٌ', transliteration: 'waraq', translation: 'qog\'oz', type: 'noun' },
      { id: 'v1-8', arabic: 'سَبُّورَةٌ', transliteration: 'sabbuura', translation: 'doska', type: 'noun' },
      { id: 'v1-9', arabic: 'هَذَا', transliteration: 'haadhaa', translation: 'bu (muzakkar)', type: 'pronoun' },
      { id: 'v1-10', arabic: 'هَذِهِ', transliteration: 'haadhihi', translation: 'bu (muannas)', type: 'pronoun' },
      { id: 'v1-11', arabic: 'أَيْنَ', transliteration: 'ayna', translation: 'qayerda?', type: 'particle' },
      { id: 'v1-12', arabic: 'مَا', transliteration: 'maa', translation: 'nima?', type: 'particle' },
      { id: 'v1-13', arabic: 'هَاتِ', transliteration: 'haati', translation: 'ber, keltir', type: 'verb', imperative: 'هَاتِ' },
      { id: 'v1-14', arabic: 'خُذْ', transliteration: 'khudh', translation: 'ol', type: 'verb', past: 'أَخَذَ', present: 'يَأْخُذُ', imperative: 'خُذْ', masdar: 'أَخْذٌ' },
    ],
    exercises: [
      {
        id: 'e1-1',
        title: '1-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e1-1-1', type: 'translate-uz-ar', question: 'Daftar qayerda?', correctAnswer: 'أَيْنَ الْكُرَّاسَةُ؟', options: ['أَيْنَ الْكُرَّاسَةُ؟', 'أَيْنَ الْكِتَابُ؟', 'مَا هَذَا؟', 'هَذَا قَلَمٌ'] },
          { id: 'e1-1-2', type: 'translate-uz-ar', question: 'Bu qalam', correctAnswer: 'هَذَا قَلَمٌ', options: ['هَذِهِ مِسْطَرَةٌ', 'هَذَا قَلَمٌ', 'هَذَا كِتَابٌ', 'هَذَا وَرَقٌ'] },
          { id: 'e1-1-3', type: 'translate-uz-ar', question: 'Kitobni ol', correctAnswer: 'خُذِ الْكِتَابَ', options: ['خُذِ الْكِتَابَ', 'هَاتِ الْكِتَابَ', 'أَيْنَ الْكِتَابُ', 'هَذَا الْكِتَابُ'] },
          { id: 'e1-1-4', type: 'choose-meaning', question: 'مِسْطَرَةٌ', correctAnswer: 'chizg\'ich', options: ['kitob', 'qog\'oz', 'chizg\'ich', 'qalam'] },
          { id: 'e1-1-5', type: 'choose-meaning', question: 'مِحْبَرَةٌ', correctAnswer: 'siyohdon', options: ['siyohdon', 'qalamdon', 'doska', 'qog\'oz'] },
        ],
      },
    ],
    test: [
      { id: 't1-1', type: 'choose-meaning', question: 'كِتَابٌ', correctAnswer: 'kitob', options: ['daftar', 'kitob', 'qog\'oz', 'qalam'] },
      { id: 't1-2', type: 'choose-arabic', question: 'qalam', correctAnswer: 'قَلَمٌ', options: ['كِتَابٌ', 'قَلَمٌ', 'وَرَقٌ', 'حِبْرٌ'] },
      { id: 't1-3', type: 'translate-ar-uz', question: 'هَذِهِ مِسْطَرَةٌ', correctAnswer: 'Bu chizg\'ich', options: ['Bu kitob', 'Bu chizg\'ich', 'Bu qalam', 'Bu siyoh'] },
      { id: 't1-4', type: 'choose-meaning', question: 'أَيْنَ', correctAnswer: 'qayerda?', options: ['nima?', 'qayerda?', 'kim?', 'qachon?'] },
    ],
    grammarNote: 'هَذَا — yaqindagi muzakkar (erkak jinsidagi) narsa uchun ishlatiladi: "bu". هَذِهِ — yaqindagi muannas (ayol jinsidagi) narsa uchun: "bu". أَيْنَ — "qayerda?" so\'rov so\'zi.',
    estimatedMinutes: 10,
  },

  // ============== ДАРС 2 ==============
  {
    id: 2,
    number: 2,
    titleUz: '2-dars: Sinfda',
    titleAr: 'الدَّرْسُ الثَّانِي',
    pageInBook: 5,
    reading: {
      arabicText: 'هَذَا مَكْتَبُ الْمُعَلِّمِ. هَذَا كُرْسِيٌّ. هَذِهِ السَّبُّورَةُ. هَذِهِ الْمِسْطَرَةُ. الْمُعَلِّمُ يَكْتُبُ. التِّلْمِيذُ يَقْرَأُ الدَّرْسَ. أَيْنَ الْمُعَلِّمُ؟ — فِي الْفَصْلِ. أَيْنَ التِّلْمِيذُ؟ — هُنَا فِي الْمَدْرَسَةِ.',
      sentences: [
        { id: '2-1', arabic: 'هَذَا كُرْسِيٌّ', transliteration: 'haadhaa kursiyyun', translation: 'Bu kursi' },
        { id: '2-2', arabic: 'هَذَا مَكْتَبٌ', transliteration: 'haadhaa maktabun', translation: 'Bu stol' },
        { id: '2-3', arabic: 'الْمُعَلِّمُ يَكْتُبُ', transliteration: 'al-muʿallimu yaktubu', translation: 'O\'qituvchi yozyapti' },
        { id: '2-4', arabic: 'التِّلْمِيذُ يَقْرَأُ الدَّرْسَ', transliteration: 'at-tilmiidhu yaqra\'u ad-darsa', translation: 'O\'quvchi darsni o\'qiyapti' },
        { id: '2-5', arabic: 'أَيْنَ الْمُعَلِّمُ؟', transliteration: 'ayna al-muʿallimu?', translation: 'O\'qituvchi qayerda?' },
        { id: '2-6', arabic: 'فِي الْمَدْرَسَةِ', transliteration: 'fii al-madrasati', translation: 'Maktabda' },
      ],
    },
    vocabulary: [
      { id: 'v2-1', arabic: 'مُعَلِّمٌ', arabicPlural: 'مُعَلِّمُونَ', transliteration: 'muʿallim', translation: 'o\'qituvchi', type: 'noun' },
      { id: 'v2-2', arabic: 'تِلْمِيذٌ', arabicPlural: 'تَلَامِيذُ', transliteration: 'tilmiidh', translation: 'o\'quvchi', type: 'noun' },
      { id: 'v2-3', arabic: 'كُرْسِيٌّ', arabicPlural: 'كَرَاسِيُّ', transliteration: 'kursiyy', translation: 'stul, kursi', type: 'noun' },
      { id: 'v2-4', arabic: 'مَدْرَسَةٌ', arabicPlural: 'مَدَارِسُ', transliteration: 'madrasa', translation: 'maktab, madrasa', type: 'noun' },
      { id: 'v2-5', arabic: 'فَصْلٌ', arabicPlural: 'فُصُولٌ', transliteration: 'fasl', translation: 'sinf', type: 'noun' },
      { id: 'v2-6', arabic: 'مَكْتَبٌ', arabicPlural: 'مَكَاتِبُ', transliteration: 'maktab', translation: 'stol', type: 'noun' },
      { id: 'v2-7', arabic: 'دَرْسٌ', arabicPlural: 'دُرُوسٌ', transliteration: 'dars', translation: 'dars', type: 'noun' },
      { id: 'v2-8', arabic: 'سَبُّورَةٌ', transliteration: 'sabbuura', translation: 'doska', type: 'noun' },
      { id: 'v2-9', arabic: 'كَتَبَ', transliteration: 'kataba', translation: 'yozmoq', type: 'verb', past: 'كَتَبَ', present: 'يَكْتُبُ', imperative: 'اُكْتُبْ', masdar: 'كِتَابَةٌ' },
      { id: 'v2-10', arabic: 'قَرَأَ', transliteration: 'qara\'a', translation: 'o\'qimoq', type: 'verb', past: 'قَرَأَ', present: 'يَقْرَأُ', imperative: 'اِقْرَأْ', masdar: 'قِرَاءَةٌ' },
      { id: 'v2-11', arabic: 'فِي', transliteration: 'fii', translation: '...da, ichida', type: 'particle' },
      { id: 'v2-12', arabic: 'هُنَا', transliteration: 'hunaa', translation: 'bu yerda', type: 'adverb' },
      { id: 'v2-13', arabic: 'هُنَاكَ', transliteration: 'hunaaka', translation: 'u yerda', type: 'adverb' },
    ],
    exercises: [
      {
        id: 'e2-1',
        title: '2-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e2-1-1', type: 'translate-uz-ar', question: 'Bu kursi', correctAnswer: 'هَذَا كُرْسِيٌّ', options: ['هَذَا كُرْسِيٌّ', 'هَذَا مَكْتَبٌ', 'هَذِهِ مَدْرَسَةٌ', 'هَذَا قَلَمٌ'] },
          { id: 'e2-1-2', type: 'translate-uz-ar', question: 'O\'qituvchi qayerda?', correctAnswer: 'أَيْنَ الْمُعَلِّمُ؟', options: ['أَيْنَ التِّلْمِيذُ؟', 'أَيْنَ الْمُعَلِّمُ؟', 'أَيْنَ الْكِتَابُ؟', 'أَيْنَ الدَّرْسُ؟'] },
          { id: 'e2-1-3', type: 'translate-uz-ar', question: 'O\'quvchi darsni o\'qiyapti', correctAnswer: 'التِّلْمِيذُ يَقْرَأُ الدَّرْسَ', options: ['التِّلْمِيذُ يَقْرَأُ الدَّرْسَ', 'الْمُعَلِّمُ يَكْتُبُ', 'التِّلْمِيذُ يَكْتُبُ', 'الْمُعَلِّمُ يَقْرَأُ'] },
          { id: 'e2-1-4', type: 'choose-meaning', question: 'مَدْرَسَةٌ', correctAnswer: 'maktab', options: ['stol', 'maktab', 'sinf', 'kursi'] },
          { id: 'e2-1-5', type: 'choose-meaning', question: 'يَكْتُبُ', correctAnswer: 'yozyapti', options: ['o\'qiyapti', 'yozyapti', 'so\'rayapti', 'turibdi'] },
        ],
      },
    ],
    test: [
      { id: 't2-1', type: 'choose-meaning', question: 'مُعَلِّمٌ', correctAnswer: 'o\'qituvchi', options: ['o\'quvchi', 'o\'qituvchi', 'kitob', 'maktab'] },
      { id: 't2-2', type: 'choose-meaning', question: 'تِلْمِيذٌ', correctAnswer: 'o\'quvchi', options: ['o\'quvchi', 'o\'qituvchi', 'qalam', 'dars'] },
      { id: 't2-3', type: 'translate-ar-uz', question: 'فِي الْفَصْلِ', correctAnswer: 'sinfda', options: ['sinfda', 'maktabda', 'uyda', 'partada'] },
      { id: 't2-4', type: 'choose-arabic', question: 'yozmoq', correctAnswer: 'كَتَبَ', options: ['قَرَأَ', 'كَتَبَ', 'فَهِمَ', 'جَلَسَ'] },
    ],
    grammarNote: 'Fe\'lning hozirgi-kelasi (مُضَارِع) shakli: يَكْتُبُ — "yozyapti / yozadi". O\'tgan zamon (مَاضِي): كَتَبَ — "yozdi". Buyruq (أَمْر): اُكْتُبْ — "yoz!".',
    estimatedMinutes: 12,
  },

  // ============== ДАРС 3 ==============
  {
    id: 3,
    number: 3,
    titleUz: '3-dars: Hona buyumlari',
    titleAr: 'الدَّرْسُ الثَّالِثُ',
    pageInBook: 7,
    reading: {
      arabicText: 'أَيْنَ الْحَقِيبَةُ؟ هَذِهِ الْمِشْكَاةُ. هَذِهِ النَّافِذَةُ. أَيْنَ السَّاعَةُ؟ ادْخُلِ الْغُرْفَةَ. اِقْعُدْ عَلَى الْكُرْسِيِّ. اِقْرَأِ الدَّرْسَ. اِفْهَمِ الدَّرْسَ.',
      sentences: [
        { id: '3-1', arabic: 'هَذِهِ النَّافِذَةُ', transliteration: 'haadhihi an-naafidha', translation: 'Bu deraza' },
        { id: '3-2', arabic: 'أَيْنَ السَّاعَةُ؟', transliteration: 'ayna as-saaʿa?', translation: 'Soat qayerda?' },
        { id: '3-3', arabic: 'ادْخُلِ الْغُرْفَةَ', transliteration: 'udkhuli al-ghurfa', translation: 'Honaga kir' },
        { id: '3-4', arabic: 'اِقْعُدْ عَلَى الْكُرْسِيِّ', transliteration: 'iqʿud ʿalaa al-kursiyyi', translation: 'Kursiga o\'tir' },
        { id: '3-5', arabic: 'اِفْهَمِ الدَّرْسَ', transliteration: 'ifhami ad-darsa', translation: 'Darsni anglab ol' },
      ],
    },
    vocabulary: [
      { id: 'v3-1', arabic: 'حَقِيبَةٌ', arabicPlural: 'حَقَائِبُ', transliteration: 'haqiiba', translation: 'sumka', type: 'noun' },
      { id: 'v3-2', arabic: 'نَافِذَةٌ', arabicPlural: 'نَوَافِذُ', transliteration: 'naafidha', translation: 'deraza', type: 'noun' },
      { id: 'v3-3', arabic: 'سَاعَةٌ', arabicPlural: 'سَاعَاتٌ', transliteration: 'saaʿa', translation: 'soat', type: 'noun' },
      { id: 'v3-4', arabic: 'مِصْبَاحٌ', arabicPlural: 'مَصَابِيحُ', transliteration: 'misbaah', translation: 'chiroq', type: 'noun' },
      { id: 'v3-5', arabic: 'غُرْفَةٌ', arabicPlural: 'غُرَفٌ', transliteration: 'ghurfa', translation: 'hona', type: 'noun' },
      { id: 'v3-6', arabic: 'بَابٌ', arabicPlural: 'أَبْوَابٌ', transliteration: 'baab', translation: 'eshik', type: 'noun' },
      { id: 'v3-7', arabic: 'فَهِمَ', transliteration: 'fahima', translation: 'anglamoq', type: 'verb', past: 'فَهِمَ', present: 'يَفْهَمُ', imperative: 'اِفْهَمْ', masdar: 'فَهْمٌ' },
      { id: 'v3-8', arabic: 'دَخَلَ', transliteration: 'dakhala', translation: 'kirmoq', type: 'verb', past: 'دَخَلَ', present: 'يَدْخُلُ', imperative: 'ادْخُلْ', masdar: 'دُخُولٌ' },
      { id: 'v3-9', arabic: 'قَعَدَ', transliteration: 'qaʿada', translation: 'o\'tirmoq', type: 'verb', past: 'قَعَدَ', present: 'يَقْعُدُ', imperative: 'اِقْعُدْ', masdar: 'قُعُودٌ' },
      { id: 'v3-10', arabic: 'حَفِظَ', transliteration: 'hafidha', translation: 'yodlamoq', type: 'verb', past: 'حَفِظَ', present: 'يَحْفَظُ', imperative: 'اِحْفَظْ', masdar: 'حِفْظٌ' },
      { id: 'v3-11', arabic: 'مَنْ؟', transliteration: 'man?', translation: 'kim?', type: 'particle' },
      { id: 'v3-12', arabic: 'عَلَى', transliteration: 'ʿalaa', translation: '...da, ustida', type: 'particle' },
    ],
    exercises: [
      {
        id: 'e3-1',
        title: '3-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e3-1-1', type: 'translate-uz-ar', question: 'Honaga kir', correctAnswer: 'ادْخُلِ الْغُرْفَةَ', options: ['ادْخُلِ الْغُرْفَةَ', 'اِقْعُدْ عَلَى الْكُرْسِيِّ', 'اِقْرَأِ الدَّرْسَ', 'اِفْهَمِ الدَّرْسَ'] },
          { id: 'e3-1-2', type: 'translate-uz-ar', question: 'Kim yozyapti?', correctAnswer: 'مَنْ يَكْتُبُ؟', options: ['مَنْ يَقْرَأُ؟', 'مَنْ يَكْتُبُ؟', 'مَا هَذَا؟', 'أَيْنَ الْكِتَابُ؟'] },
          { id: 'e3-1-3', type: 'choose-meaning', question: 'نَافِذَةٌ', correctAnswer: 'deraza', options: ['eshik', 'deraza', 'soat', 'sumka'] },
          { id: 'e3-1-4', type: 'choose-meaning', question: 'يَفْهَمُ', correctAnswer: 'anglayapti', options: ['anglayapti', 'yodlayapti', 'o\'qiyapti', 'yozyapti'] },
          { id: 'e3-1-5', type: 'choose-arabic', question: 'eshik', correctAnswer: 'بَابٌ', options: ['بَابٌ', 'كِتَابٌ', 'حَقِيبَةٌ', 'غُرْفَةٌ'] },
        ],
      },
    ],
    test: [
      { id: 't3-1', type: 'choose-meaning', question: 'حَقِيبَةٌ', correctAnswer: 'sumka', options: ['kitob', 'sumka', 'qog\'oz', 'qalam'] },
      { id: 't3-2', type: 'choose-meaning', question: 'سَاعَةٌ', correctAnswer: 'soat', options: ['eshik', 'soat', 'oyna', 'kitob'] },
      { id: 't3-3', type: 'translate-ar-uz', question: 'اِقْعُدْ عَلَى الْكُرْسِيِّ', correctAnswer: 'Kursiga o\'tir', options: ['Honaga kir', 'Kursiga o\'tir', 'Kitobni o\'qi', 'Darsni yodla'] },
      { id: 't3-4', type: 'choose-arabic', question: 'kim?', correctAnswer: 'مَنْ', options: ['مَا', 'مَنْ', 'أَيْنَ', 'كَيْفَ'] },
    ],
    grammarNote: 'O\'tgan zamon (الْمَاضِي) — fe\'lning asosiy shakli: كَتَبَ، قَرَأَ، فَهِمَ. Hozirgi zamon (الْمُضَارِع): يَكْتُبُ، يَقْرَأُ، يَفْهَمُ. Buyruq (الأَمْر): اُكْتُبْ، اِقْرَأْ، اِفْهَمْ.',
    estimatedMinutes: 12,
  },

  // ============== ДАРС 4 ==============
  {
    id: 4,
    number: 4,
    titleUz: '4-dars: Bola va kattalar',
    titleAr: 'الدَّرْسُ الرَّابِعُ',
    pageInBook: 9,
    reading: {
      arabicText: 'هَذَا وَلَدٌ. هَذِهِ بِنْتٌ. الْوَلَدُ يَنَامُ. الْبِنْتُ تَأْكُلُ. الْأَبُ يَعْمَلُ. الْأُمُّ تَطْبُخُ. أَيْنَ الْأَبُ؟ — فِي السُّوقِ.',
      sentences: [
        { id: '4-1', arabic: 'هَذَا وَلَدٌ', transliteration: 'haadhaa waladun', translation: 'Bu bola' },
        { id: '4-2', arabic: 'هَذِهِ بِنْتٌ', transliteration: 'haadhihi bintun', translation: 'Bu qiz' },
        { id: '4-3', arabic: 'الْوَلَدُ يَنَامُ', transliteration: 'al-waladu yanaamu', translation: 'Bola uxlayapti' },
        { id: '4-4', arabic: 'الْأُمُّ تَطْبُخُ', transliteration: 'al-ummu tatbukhu', translation: 'Ona ovqat pishiryapti' },
        { id: '4-5', arabic: 'الْأَبُ فِي السُّوقِ', transliteration: 'al-abu fii as-suuqi', translation: 'Ota bozorda' },
      ],
    },
    vocabulary: [
      { id: 'v4-1', arabic: 'وَلَدٌ', arabicPlural: 'أَوْلَادٌ', transliteration: 'walad', translation: 'bola, o\'g\'il', type: 'noun' },
      { id: 'v4-2', arabic: 'بِنْتٌ', arabicPlural: 'بَنَاتٌ', transliteration: 'bint', translation: 'qiz', type: 'noun' },
      { id: 'v4-3', arabic: 'أَبٌ', arabicPlural: 'آبَاءٌ', transliteration: 'ab', translation: 'ota', type: 'noun' },
      { id: 'v4-4', arabic: 'أُمٌّ', arabicPlural: 'أُمَّهَاتٌ', transliteration: 'umm', translation: 'ona', type: 'noun' },
      { id: 'v4-5', arabic: 'سَرِيرٌ', arabicPlural: 'أَسِرَّةٌ', transliteration: 'sariir', translation: 'karavot', type: 'noun' },
      { id: 'v4-6', arabic: 'سُوقٌ', arabicPlural: 'أَسْوَاقٌ', transliteration: 'suuq', translation: 'bozor', type: 'noun' },
      { id: 'v4-7', arabic: 'نَامَ', transliteration: 'naama', translation: 'uxlamoq', type: 'verb', past: 'نَامَ', present: 'يَنَامُ', imperative: 'نَمْ', masdar: 'نَوْمٌ' },
      { id: 'v4-8', arabic: 'أَكَلَ', transliteration: 'akala', translation: 'yemoq', type: 'verb', past: 'أَكَلَ', present: 'يَأْكُلُ', imperative: 'كُلْ', masdar: 'أَكْلٌ' },
      { id: 'v4-9', arabic: 'عَمِلَ', transliteration: 'ʿamila', translation: 'ishlamoq', type: 'verb', past: 'عَمِلَ', present: 'يَعْمَلُ', imperative: 'اِعْمَلْ', masdar: 'عَمَلٌ' },
      { id: 'v4-10', arabic: 'طَبَخَ', transliteration: 'tabakha', translation: 'pishirmoq', type: 'verb', past: 'طَبَخَ', present: 'يَطْبُخُ', imperative: 'اُطْبُخْ', masdar: 'طَبْخٌ' },
    ],
    exercises: [
      {
        id: 'e4-1',
        title: '4-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e4-1-1', type: 'translate-uz-ar', question: 'Bola uxlayapti', correctAnswer: 'الْوَلَدُ يَنَامُ', options: ['الْوَلَدُ يَنَامُ', 'الْبِنْتُ تَأْكُلُ', 'الْأَبُ يَعْمَلُ', 'الْأُمُّ تَطْبُخُ'] },
          { id: 'e4-1-2', type: 'translate-uz-ar', question: 'Ota qayerda?', correctAnswer: 'أَيْنَ الْأَبُ؟', options: ['أَيْنَ الْأُمُّ؟', 'أَيْنَ الْأَبُ؟', 'أَيْنَ الْوَلَدُ؟', 'أَيْنَ الْبِنْتُ؟'] },
          { id: 'e4-1-3', type: 'choose-meaning', question: 'يَأْكُلُ', correctAnswer: 'yeyapti', options: ['yeyapti', 'uxlayapti', 'ishlayapti', 'yozyapti'] },
          { id: 'e4-1-4', type: 'choose-arabic', question: 'ona', correctAnswer: 'أُمٌّ', options: ['أَبٌ', 'أُمٌّ', 'وَلَدٌ', 'بِنْتٌ'] },
        ],
      },
    ],
    test: [
      { id: 't4-1', type: 'choose-meaning', question: 'وَلَدٌ', correctAnswer: 'bola', options: ['ona', 'qiz', 'bola', 'ota'] },
      { id: 't4-2', type: 'choose-meaning', question: 'سُوقٌ', correctAnswer: 'bozor', options: ['hona', 'maktab', 'bozor', 'uy'] },
      { id: 't4-3', type: 'translate-ar-uz', question: 'الْأُمُّ تَطْبُخُ', correctAnswer: 'Ona ovqat pishiryapti', options: ['Ota ishlayapti', 'Ona ovqat pishiryapti', 'Bola uxlayapti', 'Qiz yeyapti'] },
    ],
    grammarNote: 'Muannas (ayol jinsidagi) ot bilan fe\'l. Erkak: الْوَلَدُ يَنَامُ. Ayol: الْبِنْتُ تَنَامُ — fe\'l boshida ت keladi.',
    estimatedMinutes: 12,
  },

  // ============== ДАРС 5 ==============
  {
    id: 5,
    number: 5,
    titleUz: '5-dars: Buyruq fe\'li',
    titleAr: 'الدَّرْسُ الْخَامِسُ',
    pageInBook: 11,
    reading: {
      arabicText: 'تَعَالَ هُنَا. اِجْلِسْ. اُكْتُبِ الدَّرْسَ. اِقْرَأِ الْكِتَابَ. اِحْفَظِ الدَّرْسَ. لَا تَلْعَبْ. الْوَلَدُ يَنَامُ عَلَى السَّرِيرِ.',
      sentences: [
        { id: '5-1', arabic: 'تَعَالَ هُنَا', transliteration: 'taʿaala hunaa', translation: 'Bu yerga kel' },
        { id: '5-2', arabic: 'اِجْلِسْ', transliteration: 'ijlis', translation: 'O\'tir' },
        { id: '5-3', arabic: 'اُكْتُبِ الدَّرْسَ', transliteration: 'uktubi ad-darsa', translation: 'Darsni yoz' },
        { id: '5-4', arabic: 'اِحْفَظِ الدَّرْسَ', transliteration: 'ihfadhi ad-darsa', translation: 'Darsni yodla' },
        { id: '5-5', arabic: 'لَا تَلْعَبْ', transliteration: 'laa talʿab', translation: 'O\'ynama' },
      ],
    },
    vocabulary: [
      { id: 'v5-1', arabic: 'تَعَالَ', transliteration: 'taʿaala', translation: 'kel', type: 'verb', imperative: 'تَعَالَ' },
      { id: 'v5-2', arabic: 'جَلَسَ', transliteration: 'jalasa', translation: 'o\'tirmoq', type: 'verb', past: 'جَلَسَ', present: 'يَجْلِسُ', imperative: 'اِجْلِسْ', masdar: 'جُلُوسٌ' },
      { id: 'v5-3', arabic: 'لَعِبَ', transliteration: 'laʿiba', translation: 'o\'ynamoq', type: 'verb', past: 'لَعِبَ', present: 'يَلْعَبُ', imperative: 'اِلْعَبْ', masdar: 'لَعِبٌ' },
      { id: 'v5-4', arabic: 'لَا', transliteration: 'laa', translation: 'yo\'q, ...ma', type: 'particle' },
      { id: 'v5-5', arabic: 'سَرِيرٌ', arabicPlural: 'أَسِرَّةٌ', transliteration: 'sariir', translation: 'karavot', type: 'noun' },
    ],
    exercises: [
      {
        id: 'e5-1',
        title: '5-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e5-1-1', type: 'translate-uz-ar', question: 'Bu yerga kel', correctAnswer: 'تَعَالَ هُنَا', options: ['تَعَالَ هُنَا', 'اِجْلِسْ هُنَا', 'لَا تَلْعَبْ', 'اُكْتُبْ هُنَا'] },
          { id: 'e5-1-2', type: 'translate-uz-ar', question: 'Darsni yodla', correctAnswer: 'اِحْفَظِ الدَّرْسَ', options: ['اِحْفَظِ الدَّرْسَ', 'اُكْتُبِ الدَّرْسَ', 'اِقْرَأِ الدَّرْسَ', 'اِفْهَمِ الدَّرْسَ'] },
          { id: 'e5-1-3', type: 'choose-meaning', question: 'لَا تَلْعَبْ', correctAnswer: 'o\'ynama', options: ['o\'yna', 'o\'ynama', 'kelma', 'ketma'] },
        ],
      },
    ],
    test: [
      { id: 't5-1', type: 'choose-arabic', question: 'o\'tir', correctAnswer: 'اِجْلِسْ', options: ['اِجْلِسْ', 'تَعَالَ', 'اُكْتُبْ', 'اِقْرَأْ'] },
      { id: 't5-2', type: 'choose-meaning', question: 'سَرِيرٌ', correctAnswer: 'karavot', options: ['stol', 'kursi', 'karavot', 'oyna'] },
      { id: 't5-3', type: 'translate-ar-uz', question: 'لَا تَلْعَبْ', correctAnswer: 'O\'ynama', options: ['O\'yna', 'O\'ynama', 'Kel', 'O\'tir'] },
    ],
    grammarNote: 'Buyruq (الأَمْر) shaklini fe\'lning hozirgi-kelasi shaklidan yasaymiz. Inkor buyruq: لَا + tasrif: لَا تَلْعَبْ — "o\'ynama".',
    estimatedMinutes: 10,
  },

  // ============== ДАРС 6 ==============
  {
    id: 6,
    number: 6,
    titleUz: '6-dars: Hayvonlar',
    titleAr: 'الدَّرْسُ السَّادِسُ',
    pageInBook: 13,
    reading: {
      arabicText: 'هَذَا حِمَارٌ. هَذِهِ بَقَرَةٌ. الْحِصَانُ يَجْرِي. الْكَلْبُ يَنْبَحُ. الْقِطُّ يَأْكُلُ اللَّحْمَ. الدَّجَاجَةُ فِي الْحَدِيقَةِ.',
      sentences: [
        { id: '6-1', arabic: 'هَذَا حِمَارٌ', transliteration: 'haadhaa himaarun', translation: 'Bu eshak' },
        { id: '6-2', arabic: 'الْحِصَانُ يَجْرِي', transliteration: 'al-hisaanu yajrii', translation: 'Ot yuguryapti' },
        { id: '6-3', arabic: 'الْكَلْبُ يَنْبَحُ', transliteration: 'al-kalbu yanbahu', translation: 'It huryapti' },
        { id: '6-4', arabic: 'الْقِطُّ يَأْكُلُ اللَّحْمَ', transliteration: 'al-qittu ya\'kulu al-lahma', translation: 'Mushuk go\'sht yeyapti' },
      ],
    },
    vocabulary: [
      { id: 'v6-1', arabic: 'حِمَارٌ', arabicPlural: 'حَمِيرٌ', transliteration: 'himaar', translation: 'eshak', type: 'noun' },
      { id: 'v6-2', arabic: 'حِصَانٌ', arabicPlural: 'أَحْصِنَةٌ', transliteration: 'hisaan', translation: 'ot', type: 'noun' },
      { id: 'v6-3', arabic: 'بَقَرَةٌ', arabicPlural: 'بَقَرَاتٌ', transliteration: 'baqara', translation: 'sigir', type: 'noun' },
      { id: 'v6-4', arabic: 'كَلْبٌ', arabicPlural: 'كِلَابٌ', transliteration: 'kalb', translation: 'it', type: 'noun' },
      { id: 'v6-5', arabic: 'قِطٌّ', arabicPlural: 'قِطَطٌ', transliteration: 'qitt', translation: 'mushuk', type: 'noun' },
      { id: 'v6-6', arabic: 'دَجَاجَةٌ', arabicPlural: 'دَجَاجَاتٌ', transliteration: 'dajaaja', translation: 'tovuq', type: 'noun' },
      { id: 'v6-7', arabic: 'لَحْمٌ', transliteration: 'lahm', translation: 'go\'sht', type: 'noun' },
      { id: 'v6-8', arabic: 'حَدِيقَةٌ', arabicPlural: 'حَدَائِقُ', transliteration: 'hadiiqa', translation: 'bog\', hovli', type: 'noun' },
      { id: 'v6-9', arabic: 'جَرَى', transliteration: 'jaraa', translation: 'yugurmoq', type: 'verb', past: 'جَرَى', present: 'يَجْرِي', imperative: 'اِجْرِ', masdar: 'جَرْيٌ' },
      { id: 'v6-10', arabic: 'نَبَحَ', transliteration: 'nabaha', translation: 'huramoq', type: 'verb', past: 'نَبَحَ', present: 'يَنْبَحُ', masdar: 'نَبْحٌ' },
    ],
    exercises: [
      {
        id: 'e6-1',
        title: '6-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e6-1-1', type: 'translate-uz-ar', question: 'Bu sigir', correctAnswer: 'هَذِهِ بَقَرَةٌ', options: ['هَذِهِ بَقَرَةٌ', 'هَذَا حِصَانٌ', 'هَذَا كَلْبٌ', 'هَذِهِ دَجَاجَةٌ'] },
          { id: 'e6-1-2', type: 'translate-uz-ar', question: 'Mushuk go\'sht yeyapti', correctAnswer: 'الْقِطُّ يَأْكُلُ اللَّحْمَ', options: ['الْقِطُّ يَأْكُلُ اللَّحْمَ', 'الْكَلْبُ يَنْبَحُ', 'الْحِصَانُ يَجْرِي', 'الْوَلَدُ يَأْكُلُ'] },
          { id: 'e6-1-3', type: 'choose-meaning', question: 'حَدِيقَةٌ', correctAnswer: 'bog\', hovli', options: ['hona', 'maktab', 'bog\', hovli', 'bozor'] },
        ],
      },
    ],
    test: [
      { id: 't6-1', type: 'choose-meaning', question: 'حِصَانٌ', correctAnswer: 'ot', options: ['eshak', 'ot', 'sigir', 'it'] },
      { id: 't6-2', type: 'choose-arabic', question: 'mushuk', correctAnswer: 'قِطٌّ', options: ['كَلْبٌ', 'قِطٌّ', 'حِمَارٌ', 'دَجَاجَةٌ'] },
      { id: 't6-3', type: 'choose-meaning', question: 'لَحْمٌ', correctAnswer: 'go\'sht', options: ['non', 'suv', 'go\'sht', 'meva'] },
    ],
    estimatedMinutes: 12,
  },

  // ============== ДАРС 7 ==============
  {
    id: 7,
    number: 7,
    titleUz: '7-dars: Egalik shakllari',
    titleAr: 'الدَّرْسُ السَّابِعُ',
    pageInBook: 16,
    reading: {
      arabicText: 'كِتَابِي عَلَى الْمَكْتَبِ. قَلَمُكَ فِي الْحَقِيبَةِ. دَرْسُهُ صَعْبٌ. أُخْتُهَا فِي الْمَدْرَسَةِ. هَاتِ قَلَمِي. خُذْ سَاعَتَكَ.',
      sentences: [
        { id: '7-1', arabic: 'كِتَابِي', transliteration: 'kitaabii', translation: 'mening kitobim' },
        { id: '7-2', arabic: 'قَلَمُكَ', transliteration: 'qalamuka', translation: 'sening qalaming' },
        { id: '7-3', arabic: 'دَرْسُهُ', transliteration: 'darsuhu', translation: 'uning darsi (m)' },
        { id: '7-4', arabic: 'أُخْتُهَا', transliteration: 'ukhtuhaa', translation: 'uning singlisi (f)' },
        { id: '7-5', arabic: 'هَاتِ قَلَمِي', transliteration: 'haati qalamii', translation: 'Qalamimni ber' },
      ],
    },
    vocabulary: [
      { id: 'v7-1', arabic: 'ـِي', transliteration: '-ii', translation: 'mening (egalik)', type: 'particle' },
      { id: 'v7-2', arabic: 'ـُكَ', transliteration: '-uka', translation: 'sening (er)', type: 'particle' },
      { id: 'v7-3', arabic: 'ـُكِ', transliteration: '-uki', translation: 'sening (ay)', type: 'particle' },
      { id: 'v7-4', arabic: 'ـُهُ', transliteration: '-uhu', translation: 'uning (er)', type: 'particle' },
      { id: 'v7-5', arabic: 'ـُهَا', transliteration: '-uhaa', translation: 'uning (ay)', type: 'particle' },
      { id: 'v7-6', arabic: 'أَخٌ', arabicPlural: 'إِخْوَةٌ', transliteration: 'akh', translation: 'aka, uka', type: 'noun' },
      { id: 'v7-7', arabic: 'أُخْتٌ', arabicPlural: 'أَخَوَاتٌ', transliteration: 'ukht', translation: 'opa, singil', type: 'noun' },
      { id: 'v7-8', arabic: 'صَعْبٌ', transliteration: 'saʿb', translation: 'qiyin', type: 'adjective' },
      { id: 'v7-9', arabic: 'سَهْلٌ', transliteration: 'sahl', translation: 'oson', type: 'adjective' },
      { id: 'v7-10', arabic: 'أَحَبَّ', transliteration: 'ahabba', translation: 'sevmoq, yaxshi ko\'rmoq', type: 'verb', past: 'أَحَبَّ', present: 'يُحِبُّ', masdar: 'مَحَبَّةٌ' },
    ],
    exercises: [
      {
        id: 'e7-1',
        title: '7-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e7-1-1', type: 'translate-uz-ar', question: 'Qalamimni ber', correctAnswer: 'هَاتِ قَلَمِي', options: ['هَاتِ قَلَمِي', 'هَاتِ قَلَمَكَ', 'خُذْ قَلَمِي', 'هَاتِ كِتَابِي'] },
          { id: 'e7-1-2', type: 'translate-uz-ar', question: 'Darsingni o\'qi', correctAnswer: 'اِقْرَأْ دَرْسَكَ', options: ['اِقْرَأْ دَرْسِي', 'اِقْرَأْ دَرْسَكَ', 'اُكْتُبْ دَرْسَكَ', 'اِحْفَظْ دَرْسَكَ'] },
          { id: 'e7-1-3', type: 'choose-meaning', question: 'كِتَابِي', correctAnswer: 'mening kitobim', options: ['sening kitobing', 'mening kitobim', 'uning kitobi', 'kitob'] },
        ],
      },
    ],
    test: [
      { id: 't7-1', type: 'choose-meaning', question: 'أُخْتُهَا', correctAnswer: 'uning singlisi', options: ['mening singlim', 'sening singling', 'uning singlisi (f)', 'opa'] },
      { id: 't7-2', type: 'choose-meaning', question: 'صَعْبٌ', correctAnswer: 'qiyin', options: ['oson', 'qiyin', 'yaxshi', 'yomon'] },
      { id: 't7-3', type: 'choose-arabic', question: 'oson', correctAnswer: 'سَهْلٌ', options: ['صَعْبٌ', 'سَهْلٌ', 'كَبِيرٌ', 'صَغِيرٌ'] },
    ],
    grammarNote: 'Birikma egalik qo\'shimchalari: ـِي (mening), ـُكَ (sening, er), ـُكِ (sening, ay), ـُهُ (uning, er), ـُهَا (uning, ay), ـُنَا (bizning), ـُكُمْ (sizlarning), ـُهُمْ (ularning).',
    estimatedMinutes: 14,
  },

  // ============== ДАРС 8 ==============
  {
    id: 8,
    number: 8,
    titleUz: '8-dars: Yo\'nalishlar',
    titleAr: 'الدَّرْسُ الثَّامِنُ',
    pageInBook: 18,
    reading: {
      arabicText: 'فِي الْغَابَةِ دُبٌّ. اُكْتُبْ رِسَالَةً إِلَى عُثْمَانَ. كَتَبْتُ رِسَالَةً إِلَى أَخِي. اِحْفَظِ الدَّرْسَ. لَا تَنَمْ عَلَى الْأَرْضِ.',
      sentences: [
        { id: '8-1', arabic: 'فِي الْغَابَةِ دُبٌّ', transliteration: 'fii al-ghaabati dubbun', translation: 'O\'rmonda ayiq bor' },
        { id: '8-2', arabic: 'اُكْتُبْ رِسَالَةً', transliteration: 'uktub risaalatan', translation: 'Xat yoz' },
        { id: '8-3', arabic: 'إِلَى عُثْمَانَ', transliteration: 'ilaa ʿuthmaana', translation: 'Usmonga' },
        { id: '8-4', arabic: 'كَتَبْتُ رِسَالَةً إِلَى أَخِي', transliteration: 'katabtu risaalatan ilaa akhii', translation: 'Akamga xat yozdim' },
      ],
    },
    vocabulary: [
      { id: 'v8-1', arabic: 'غَابَةٌ', arabicPlural: 'غَابَاتٌ', transliteration: 'ghaaba', translation: 'o\'rmon', type: 'noun' },
      { id: 'v8-2', arabic: 'دُبٌّ', arabicPlural: 'دِبَبَةٌ', transliteration: 'dubb', translation: 'ayiq', type: 'noun' },
      { id: 'v8-3', arabic: 'رِسَالَةٌ', arabicPlural: 'رَسَائِلُ', transliteration: 'risaala', translation: 'xat, maktub', type: 'noun' },
      { id: 'v8-4', arabic: 'أَرْضٌ', transliteration: 'ard', translation: 'yer', type: 'noun' },
      { id: 'v8-5', arabic: 'إِلَى', transliteration: 'ilaa', translation: '...ga, qarab', type: 'particle' },
      { id: 'v8-6', arabic: 'مِنْ', transliteration: 'min', translation: '...dan', type: 'particle' },
    ],
    exercises: [
      {
        id: 'e8-1',
        title: '9-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e8-1-1', type: 'translate-uz-ar', question: 'O\'rmonda ayiq bor', correctAnswer: 'فِي الْغَابَةِ دُبٌّ', options: ['فِي الْغَابَةِ دُبٌّ', 'فِي الْحَدِيقَةِ كَلْبٌ', 'فِي السُّوقِ أَبٌ', 'فِي الْمَدْرَسَةِ تِلْمِيذٌ'] },
          { id: 'e8-1-2', type: 'translate-uz-ar', question: 'Akamga xat yozdim', correctAnswer: 'كَتَبْتُ رِسَالَةً إِلَى أَخِي', options: ['كَتَبْتُ رِسَالَةً إِلَى أَخِي', 'كَتَبْتُ كِتَابًا إِلَى أَخِي', 'قَرَأْتُ رِسَالَةً إِلَى أَخِي', 'كَتَبَ أَخِي رِسَالَةً'] },
          { id: 'e8-1-3', type: 'choose-meaning', question: 'إِلَى', correctAnswer: '...ga', options: ['...da', '...ga', '...dan', 'ustida'] },
        ],
      },
    ],
    test: [
      { id: 't8-1', type: 'choose-meaning', question: 'غَابَةٌ', correctAnswer: 'o\'rmon', options: ['hovli', 'maktab', 'o\'rmon', 'bozor'] },
      { id: 't8-2', type: 'choose-arabic', question: '...dan', correctAnswer: 'مِنْ', options: ['إِلَى', 'مِنْ', 'فِي', 'عَلَى'] },
      { id: 't8-3', type: 'choose-meaning', question: 'رِسَالَةٌ', correctAnswer: 'xat', options: ['kitob', 'qog\'oz', 'xat', 'qalam'] },
    ],
    grammarNote: 'Old qo\'shimchalar (ҳарфул жар): فِي (...da), إِلَى (...ga), مِنْ (...dan), عَلَى (...da, ustida), بِـ (bilan), لِـ (uchun).',
    estimatedMinutes: 12,
  },

  // ============== ДАРС 9 ==============
  {
    id: 9,
    number: 9,
    titleUz: '9-dars: Sifatlar',
    titleAr: 'الدَّرْسُ التَّاسِعُ',
    pageInBook: 19,
    reading: {
      arabicText: 'الْكِتَابُ كَبِيرٌ. الدَّفْتَرُ صَغِيرٌ. الْوَلَدُ طَوِيلٌ. الْبِنْتُ قَصِيرَةٌ. الْمُعَلِّمُ جَدِيدٌ. الْكِتَابُ الْجَدِيدُ عَلَى الْمَكْتَبِ.',
      sentences: [
        { id: '9-1', arabic: 'الْكِتَابُ كَبِيرٌ', transliteration: 'al-kitaabu kabiirun', translation: 'Kitob katta' },
        { id: '9-2', arabic: 'الدَّفْتَرُ صَغِيرٌ', transliteration: 'ad-daftaru saghiirun', translation: 'Daftar kichik' },
        { id: '9-3', arabic: 'الْوَلَدُ طَوِيلٌ', transliteration: 'al-waladu tawiilun', translation: 'Bola baland (bo\'yli)' },
        { id: '9-4', arabic: 'الْبِنْتُ قَصِيرَةٌ', transliteration: 'al-bintu qasiiratun', translation: 'Qiz past (bo\'yli)' },
      ],
    },
    vocabulary: [
      { id: 'v9-1', arabic: 'كَبِيرٌ', transliteration: 'kabiir', translation: 'katta', type: 'adjective' },
      { id: 'v9-2', arabic: 'صَغِيرٌ', transliteration: 'saghiir', translation: 'kichik', type: 'adjective' },
      { id: 'v9-3', arabic: 'طَوِيلٌ', transliteration: 'tawiil', translation: 'uzun, baland', type: 'adjective' },
      { id: 'v9-4', arabic: 'قَصِيرٌ', transliteration: 'qasiir', translation: 'qisqa, past', type: 'adjective' },
      { id: 'v9-5', arabic: 'جَدِيدٌ', transliteration: 'jadiid', translation: 'yangi', type: 'adjective' },
      { id: 'v9-6', arabic: 'قَدِيمٌ', transliteration: 'qadiim', translation: 'eski', type: 'adjective' },
      { id: 'v9-7', arabic: 'جَمِيلٌ', transliteration: 'jamiil', translation: 'go\'zal', type: 'adjective' },
      { id: 'v9-8', arabic: 'حَسَنٌ', transliteration: 'hasan', translation: 'yaxshi', type: 'adjective' },
      { id: 'v9-9', arabic: 'دَفْتَرٌ', arabicPlural: 'دَفَاتِرُ', transliteration: 'daftar', translation: 'daftar', type: 'noun' },
    ],
    exercises: [
      {
        id: 'e9-1',
        title: '9-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e9-1-1', type: 'translate-uz-ar', question: 'Kitob katta', correctAnswer: 'الْكِتَابُ كَبِيرٌ', options: ['الْكِتَابُ كَبِيرٌ', 'الْكِتَابُ صَغِيرٌ', 'الْكِتَابُ جَدِيدٌ', 'الدَّفْتَرُ كَبِيرٌ'] },
          { id: 'e9-1-2', type: 'translate-uz-ar', question: 'Yangi o\'qituvchi', correctAnswer: 'الْمُعَلِّمُ الْجَدِيدُ', options: ['الْمُعَلِّمُ الْجَدِيدُ', 'الْمُعَلِّمُ الْقَدِيمُ', 'الْمُعَلِّمُ الْكَبِيرُ', 'مُعَلِّمٌ جَدِيدٌ'] },
          { id: 'e9-1-3', type: 'choose-meaning', question: 'صَغِيرٌ', correctAnswer: 'kichik', options: ['katta', 'kichik', 'baland', 'past'] },
        ],
      },
    ],
    test: [
      { id: 't9-1', type: 'choose-meaning', question: 'جَدِيدٌ', correctAnswer: 'yangi', options: ['eski', 'yangi', 'katta', 'kichik'] },
      { id: 't9-2', type: 'choose-arabic', question: 'go\'zal', correctAnswer: 'جَمِيلٌ', options: ['حَسَنٌ', 'جَمِيلٌ', 'كَبِيرٌ', 'طَوِيلٌ'] },
      { id: 't9-3', type: 'choose-meaning', question: 'طَوِيلٌ', correctAnswer: 'uzun', options: ['qisqa', 'uzun', 'kichik', 'yangi'] },
    ],
    grammarNote: 'Sifat (الصِّفَة) o\'zi sifatlovchi otdan keyin keladi va shu otga jins/son/aniqlikda mos bo\'ladi: الْكِتَابُ الْجَدِيدُ — "yangi kitob"; الْبِنْتُ الْجَدِيدَةُ — "yangi qiz".',
    estimatedMinutes: 14,
  },

  // ============== ДАРС 10 ==============
  {
    id: 10,
    number: 10,
    titleUz: '10-dars: O\'rin yuklamalari',
    titleAr: 'الدَّرْسُ الْعَاشِرُ',
    pageInBook: 21,
    reading: {
      arabicText: 'الْكِتَابُ عَلَى الْمَكْتَبِ. الْكُرَةُ تَحْتَ الْمَكْتَبِ. الْوَلَدُ أَمَامَ الْبَابِ. الْبِنْتُ خَلْفَ الْمُعَلِّمِ. الْقِطُّ قُرْبَ الْكُرْسِيِّ.',
      sentences: [
        { id: '10-1', arabic: 'الْكِتَابُ عَلَى الْمَكْتَبِ', transliteration: 'al-kitaabu ʿalaa al-maktabi', translation: 'Kitob stol ustida' },
        { id: '10-2', arabic: 'الْكُرَةُ تَحْتَ الْمَكْتَبِ', transliteration: 'al-kuratu tahta al-maktabi', translation: 'To\'p stol ostida' },
        { id: '10-3', arabic: 'الْوَلَدُ أَمَامَ الْبَابِ', transliteration: 'al-waladu amaama al-baabi', translation: 'Bola eshik oldida' },
        { id: '10-4', arabic: 'الْبِنْتُ خَلْفَ الْمُعَلِّمِ', transliteration: 'al-bintu khalfa al-muʿallimi', translation: 'Qiz o\'qituvchi orqasida' },
      ],
    },
    vocabulary: [
      { id: 'v10-1', arabic: 'فَوْقَ', transliteration: 'fawqa', translation: 'ustida (ajralib)', type: 'particle' },
      { id: 'v10-2', arabic: 'تَحْتَ', transliteration: 'tahta', translation: 'ostida', type: 'particle' },
      { id: 'v10-3', arabic: 'أَمَامَ', transliteration: 'amaama', translation: 'oldida', type: 'particle' },
      { id: 'v10-4', arabic: 'خَلْفَ', transliteration: 'khalfa', translation: 'orqasida', type: 'particle' },
      { id: 'v10-5', arabic: 'قُرْبَ', transliteration: 'qurba', translation: 'yonida', type: 'particle' },
      { id: 'v10-6', arabic: 'بَيْنَ', transliteration: 'bayna', translation: 'orasida', type: 'particle' },
      { id: 'v10-7', arabic: 'كُرَةٌ', arabicPlural: 'كُرَاتٌ', transliteration: 'kura', translation: 'to\'p', type: 'noun' },
      { id: 'v10-8', arabic: 'ثَوْرٌ', arabicPlural: 'ثِيرَانٌ', transliteration: 'thawr', translation: 'ho\'kiz', type: 'noun' },
      { id: 'v10-9', arabic: 'ضَحِكَ', transliteration: 'dahika', translation: 'kulmoq', type: 'verb', past: 'ضَحِكَ', present: 'يَضْحَكُ', imperative: 'اِضْحَكْ', masdar: 'ضَحِكٌ' },
    ],
    exercises: [
      {
        id: 'e10-1',
        title: '10-mashq',
        description: 'Quyidagi gaplarni arab tiliga tarjima qiling',
        items: [
          { id: 'e10-1-1', type: 'translate-uz-ar', question: 'To\'p stol ostida', correctAnswer: 'الْكُرَةُ تَحْتَ الْمَكْتَبِ', options: ['الْكُرَةُ تَحْتَ الْمَكْتَبِ', 'الْكُرَةُ عَلَى الْمَكْتَبِ', 'الْكِتَابُ تَحْتَ الْمَكْتَبِ', 'الْكُرَةُ أَمَامَ الْمَكْتَبِ'] },
          { id: 'e10-1-2', type: 'translate-uz-ar', question: 'Bola eshik oldida', correctAnswer: 'الْوَلَدُ أَمَامَ الْبَابِ', options: ['الْوَلَدُ أَمَامَ الْبَابِ', 'الْوَلَدُ خَلْفَ الْبَابِ', 'الْوَلَدُ قُرْبَ الْبَابِ', 'الْوَلَدُ فِي الْبَابِ'] },
          { id: 'e10-1-3', type: 'choose-meaning', question: 'خَلْفَ', correctAnswer: 'orqasida', options: ['oldida', 'orqasida', 'yonida', 'ostida'] },
        ],
      },
    ],
    test: [
      { id: 't10-1', type: 'choose-meaning', question: 'فَوْقَ', correctAnswer: 'ustida', options: ['ostida', 'ustida', 'yonida', 'oldida'] },
      { id: 't10-2', type: 'choose-arabic', question: 'orasida', correctAnswer: 'بَيْنَ', options: ['أَمَامَ', 'بَيْنَ', 'تَحْتَ', 'فَوْقَ'] },
      { id: 't10-3', type: 'choose-meaning', question: 'كُرَةٌ', correctAnswer: 'to\'p', options: ['kitob', 'to\'p', 'qog\'oz', 'soat'] },
    ],
    grammarNote: 'Joy zarflari (Дарф макон): فَوْقَ (ustida), تَحْتَ (ostida), أَمَامَ (oldida), خَلْفَ / وَرَاءَ (orqasida), يَمِينَ (o\'ng), يَسَارَ (chap), بَيْنَ (orasida).',
    estimatedMinutes: 14,
  },
];

// Қолган дарслар (11-52) учун стуктура. Ҳар бирини автоматик равишда генерация қиламиз
// чунки PDFдан арабча матнни мукаммал ажратиб олиш мумкин эмас. Маълумотлар базаси
// фойдаланувчи томонидан тўлдирилади ёки кейинги версияда қўлда киритилади.
const remainingLessons: Lesson[] = [];
const lessonTitles = [
  '11-dars: Olmoshlar (men, sen, u)',
  '12-dars: Ko\'plik shakllari',
  '13-dars: Ranglar',
  '14-dars: Sonlar (1-10)',
  '15-dars: Sonlar (11-20)',
  '16-dars: Hafta kunlari',
  '17-dars: Oy va yil',
  '18-dars: Vaqt va soat',
  '19-dars: Tana a\'zolari',
  '20-dars: Kiyim-bosh',
  '21-dars: Oziq-ovqat',
  '22-dars: Mevalar',
  '23-dars: Sabzavotlar',
  '24-dars: Hayvonlar (qo\'shimcha)',
  '25-dars: Tabiat',
  '26-dars: Sifatlar (qiyoslash)',
  '27-dars: O\'tgan zamon savollar',
  '28-dars: Hozirgi zamon',
  '29-dars: Kelasi zamon',
  '30-dars: Kim? Nima? Qachon?',
  '31-dars: Egalik shakllari (qo\'shimcha)',
  '32-dars: Buyruq fe\'li',
  '33-dars: Inkor shakllar',
  '34-dars: Savol berish usullari',
  '35-dars: Joy zarflari',
  '36-dars: Vaqt zarflari',
  '37-dars: Old yuklamalar',
  '38-dars: Bog\'lovchi so\'zlar',
  '39-dars: Birikma jumlalar',
  '40-dars: Murakkab gaplar',
  '41-dars: Hikoya: Bolaning kuni',
  '42-dars: Hikoya: Maktabga borish',
  '43-dars: Hikoya: Oilada',
  '44-dars: Hikoya: Bozorda',
  '45-dars: Hikoya: Do\'stlar bilan',
  '46-dars: Hikoya: Sayohat',
  '47-dars: Hikoya: Ramazon',
  '48-dars: Hikoya: Hayit',
  '49-dars: Hikoya: Qishloqda',
  '50-dars: Hikoya: Shaharda',
  '51-dars: Takrorlash 1',
  '52-dars: Takrorlash 2 (yakuniy)',
];

const arabicTitles = [
  'الدَّرْسُ الْحَادِي عَشَرَ', 'الدَّرْسُ الثَّانِي عَشَرَ', 'الدَّرْسُ الثَّالِثَ عَشَرَ',
  'الدَّرْسُ الرَّابِعَ عَشَرَ', 'الدَّرْسُ الْخَامِسَ عَشَرَ', 'الدَّرْسُ السَّادِسَ عَشَرَ',
  'الدَّرْسُ السَّابِعَ عَشَرَ', 'الدَّرْسُ الثَّامِنَ عَشَرَ', 'الدَّرْسُ التَّاسِعَ عَشَرَ',
  'الدَّرْسُ الْعِشْرُونَ', 'الدَّرْسُ الْحَادِي وَالْعِشْرُونَ', 'الدَّرْسُ الثَّانِي وَالْعِشْرُونَ',
  'الدَّرْسُ الثَّالِثُ وَالْعِشْرُونَ', 'الدَّرْسُ الرَّابِعُ وَالْعِشْرُونَ', 'الدَّرْسُ الْخَامِسُ وَالْعِشْرُونَ',
  'الدَّرْسُ السَّادِسُ وَالْعِشْرُونَ', 'الدَّرْسُ السَّابِعُ وَالْعِشْرُونَ', 'الدَّرْسُ الثَّامِنُ وَالْعِشْرُونَ',
  'الدَّرْسُ التَّاسِعُ وَالْعِشْرُونَ', 'الدَّرْسُ الثَّلَاثُونَ', 'الدَّرْسُ الْحَادِي وَالثَّلَاثُونَ',
  'الدَّرْسُ الثَّانِي وَالثَّلَاثُونَ', 'الدَّرْسُ الثَّالِثُ وَالثَّلَاثُونَ', 'الدَّرْسُ الرَّابِعُ وَالثَّلَاثُونَ',
  'الدَّرْسُ الْخَامِسُ وَالثَّلَاثُونَ', 'الدَّرْسُ السَّادِسُ وَالثَّلَاثُونَ', 'الدَّرْسُ السَّابِعُ وَالثَّلَاثُونَ',
  'الدَّرْسُ الثَّامِنُ وَالثَّلَاثُونَ', 'الدَّرْسُ التَّاسِعُ وَالثَّلَاثُونَ', 'الدَّرْسُ الْأَرْبَعُونَ',
  'الدَّرْسُ الْحَادِي وَالْأَرْبَعُونَ', 'الدَّرْسُ الثَّانِي وَالْأَرْبَعُونَ', 'الدَّرْسُ الثَّالِثُ وَالْأَرْبَعُونَ',
  'الدَّرْسُ الرَّابِعُ وَالْأَرْبَعُونَ', 'الدَّرْسُ الْخَامِسُ وَالْأَرْبَعُونَ', 'الدَّرْسُ السَّادِسُ وَالْأَرْبَعُونَ',
  'الدَّرْسُ السَّابِعُ وَالْأَرْبَعُونَ', 'الدَّرْسُ الثَّامِنُ وَالْأَرْبَعُونَ', 'الدَّرْسُ التَّاسِعُ وَالْأَرْبَعُونَ',
  'الدَّرْسُ الْخَمْسُونَ', 'الدَّرْسُ الْحَادِي وَالْخَمْسُونَ', 'الدَّرْسُ الثَّانِي وَالْخَمْسُونَ',
];

import { extendedVocabulary } from './extendedVocabulary';

for (let i = 0; i < lessonTitles.length; i++) {
  const num = i + 11;
  const vocab = extendedVocabulary[i] || [];
  remainingLessons.push({
    id: num,
    number: num,
    titleUz: lessonTitles[i],
    titleAr: arabicTitles[i],
    pageInBook: 22 + i * 2,
    reading: {
      arabicText: vocab.length > 0 ? vocab.slice(0, 3).map(v => v.arabic).join(' . ') : '',
      sentences: vocab.slice(0, 4).map((v, j) => ({
        id: `${num}-${j+1}`,
        arabic: v.arabic,
        transliteration: v.transliteration,
        translation: v.translation,
      })),
    },
    vocabulary: vocab,
    exercises: vocab.length >= 3 ? [{
      id: `e${num}-1`,
      title: `${num}-mashq`,
      description: 'Quyidagi so\'zlarning ma\'nosini tanlang',
      items: vocab.slice(0, Math.min(5, vocab.length)).map((v, j) => ({
        id: `e${num}-1-${j+1}`,
        type: 'choose-meaning' as const,
        question: v.arabic,
        correctAnswer: v.translation,
        options: shuffleOptions(v.translation, vocab.map(x => x.translation)),
      })),
    }] : [],
    test: vocab.length >= 3 ? vocab.slice(0, Math.min(4, vocab.length)).map((v, j) => ({
      id: `t${num}-${j+1}`,
      type: 'choose-meaning' as const,
      question: v.arabic,
      correctAnswer: v.translation,
      options: shuffleOptions(v.translation, vocab.map(x => x.translation)),
    })) : [],
    estimatedMinutes: 12,
  });
}

function shuffleOptions(correct: string, all: string[]): string[] {
  const others = all.filter(x => x !== correct).slice(0, 3);
  const result = [correct, ...others];
  // Простой shuffle
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(((i * 7919 + 31) % (i + 1)));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

lessons.push(...remainingLessons);

export const allLessons = lessons;
