// Узбекский интерфейс (lotin alifbosi - можно переключить на kirill)
export const uz = {
  appName: 'Mabdaul Qiroat',
  appSubtitle: 'Arab tilini o\'rganish — 1-qism',

  tabs: {
    home: 'Asosiy',
    lessons: 'Darslar',
    practice: 'Mashqlar',
    profile: 'Profil',
  },

  home: {
    greeting: 'Assalomu alaykum!',
    continue: 'Davom etish',
    startLearning: 'O\'rganishni boshlash',
    progress: 'Sizning yutuqlaringiz',
    completedLessons: 'Tugatilgan darslar',
    learnedWords: 'O\'rganilgan so\'zlar',
    streak: 'Kunlik seriya',
    days: 'kun',
    quickActions: 'Tezkor amallar',
    flashcards: 'Kartochkalar',
    randomTest: 'Tasodifiy test',
    alphabet: 'Alifbo',
    todayLesson: 'Bugungi dars',
  },

  lessons: {
    title: 'Darslar ro\'yxati',
    lesson: 'Dars',
    locked: 'Yopiq',
    completed: 'Tugatilgan',
    inProgress: 'Davom etmoqda',
    notStarted: 'Boshlanmagan',
    startLesson: 'Darsni boshlash',
    continueLesson: 'Davom etish',
    reviewLesson: 'Takrorlash',
    vocabulary: 'Lug\'at',
    text: 'Matn',
    exercises: 'Mashqlar',
    test: 'Test',
  },

  lessonDetail: {
    readText: 'Matnni o\'qing',
    listen: 'Tinglash',
    listenSlow: 'Sekin tinglash',
    showTranslation: 'Tarjimani ko\'rsatish',
    hideTranslation: 'Tarjimani yashirish',
    nextSection: 'Keyingi qism',
    backToLesson: 'Darsga qaytish',
    wordsCount: 'so\'z',
    exercisesCount: 'mashq',
    minutesEstimate: 'daqiqa',
    markComplete: 'Tugatilgan deb belgilash',
  },

  vocabulary: {
    title: 'Lug\'at',
    arabic: 'Arabcha',
    transliteration: 'Transliteratsiya',
    translation: 'O\'zbekcha',
    plural: 'Ko\'plik',
    verb: 'Fe\'l',
    noun: 'Ism',
    practice: 'Mashq qilish',
    tap: 'Eshitish uchun bosing',
  },

  flashcards: {
    title: 'Kartochkalar',
    progress: 'Karta',
    of: 'dan',
    restart: 'Qaytadan',
    backToLessons: 'Darslarga',
    next: 'Keyingi',
    skip: 'O\'tkazib yuborish',

    // Phase: LEARN
    phaseLearn: 'O\'rganish',
    learnHint: 'So\'zlarni ko\'rib eshiting',

    // Phase: GOOD JOB intro
    goodJob: 'Tabriklaymiz!',
    youLearned: 'ta so\'zni o\'rgandingiz',
    ready: 'Tekshirishga tayyormisiz?',
    startCheck: 'Tekshirishni boshlash',
    learnAgain: 'Yana o\'rganish',

    // Phase: CHOOSE (multiple choice translation)
    phaseChoose: 'Tarjimani toping',
    chooseHint: 'To\'g\'ri tarjimani tanlang',
    chooseAccuracy: 'To\'g\'ri tarjima',

    // Phase: BUILD (assemble word from letters)
    phaseBuild: 'So\'zni yig\'ing',
    buildHint: 'Harflarni tartib bilan bosing',

    // Phase: PRONOUNCE
    phasePronounce: 'Talaffuz qiling',
    pronounceHint: 'Mikrofon tugmasini bosib turib so\'zni ayting',
    holdToSpeak: 'Gapirish uchun bosib turing',
    listening: 'Tinglanmoqda...',
    youSaid: 'Siz aytdingiz',
    tryAgain: 'Yana urinib ko\'ring',
    correct: 'To\'g\'ri!',
    wrong: 'Noto\'g\'ri',
    micPermissionDenied: 'Mikrofonga ruxsat berilmagan',
    micUnavailable: 'Nutqni aniqlash mavjud emas (dev-build kerak)',

    // Phase: DONE
    excellent: 'Ajoyib!',
    completed: 'Mashqni yakunladingiz',
    buildAccuracy: 'To\'g\'ri yig\'ilgan',
    pronounceAccuracy: 'To\'g\'ri aytilgan',
  },

  exercises: {
    title: 'Mashq',
    translate: 'Quyidagi gaplarni arab tiliga tarjima qiling',
    chooseCorrect: 'To\'g\'ri javobni tanlang',
    matchPairs: 'Juftliklarni topish',
    listenAndChoose: 'Tinglang va tanlang',
    yourAnswer: 'Sizning javobingiz',
    submit: 'Yuborish',
    next: 'Keyingi',
    correct: 'To\'g\'ri!',
    incorrect: 'Noto\'g\'ri',
    correctAnswer: 'To\'g\'ri javob',
    explanation: 'Izoh',
    score: 'Natija',
    finishExercise: 'Mashqni yakunlash',
  },

  test: {
    title: 'Yakuniy test',
    description: 'Bu darsdagi bilimingizni sinab ko\'ring',
    start: 'Testni boshlash',
    question: 'Savol',
    of: 'dan',
    finish: 'Yakunlash',
    yourScore: 'Sizning natijangiz',
    excellent: 'A\'lo!',
    good: 'Yaxshi',
    needsPractice: 'Yana mashq qilish kerak',
    retake: 'Qaytadan topshirish',
    backToLessons: 'Darslarga qaytish',
  },

  profile: {
    title: 'Profil',
    settings: 'Sozlamalar',
    language: 'Til',
    soundOn: 'Ovoz yoqilgan',
    soundOff: 'Ovoz o\'chirilgan',
    speechRate: 'Nutq tezligi',
    slow: 'Sekin',
    normal: 'Oddiy',
    fast: 'Tez',
    fontSize: 'Shrift o\'lchami',
    resetProgress: 'Yutuqlarni tiklash',
    confirmReset: 'Haqiqatdan ham hammasini tiklamoqchimisiz?',
    cancel: 'Bekor qilish',
    confirm: 'Ha',
    about: 'Dastur haqida',
    version: 'Versiya',
    statistics: 'Statistika',
    totalTime: 'Umumiy vaqt',
    correctAnswers: 'To\'g\'ri javoblar',
    accuracy: 'Aniqlik',
  },

  common: {
    loading: 'Yuklanmoqda...',
    error: 'Xatolik yuz berdi',
    retry: 'Qaytadan urinish',
    close: 'Yopish',
    save: 'Saqlash',
    yes: 'Ha',
    no: 'Yo\'q',
    ok: 'OK',
  },
};

export type Locale = typeof uz;
