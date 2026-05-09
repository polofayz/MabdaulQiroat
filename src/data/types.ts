// Турлар (Types) - бутун дастур учун маълумот моделлари

export type WordType = 'noun' | 'verb' | 'pronoun' | 'particle' | 'adjective' | 'adverb';

export interface Vocabulary {
  id: string;
  arabic: string;          // Асосий шакли
  arabicPlural?: string;   // Кўплик шакли (исм бўлса)
  transliteration: string; // Лотин ёзувида ўқилиши
  translation: string;     // Ўзбекча таржимаси
  type: WordType;
  // Феъл шакллари
  past?: string;           // Мозий
  present?: string;        // Музореъ
  imperative?: string;     // Амр
  masdar?: string;         // Масдар
  notes?: string;          // Қўшимча изоҳ
}

export interface ReadingSentence {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
}

export type ExerciseType =
  | 'translate-uz-ar'      // Ўзбекчадан арабчага таржима
  | 'translate-ar-uz'      // Арабчадан ўзбекчага таржима
  | 'choose-meaning'       // Маънони танлаш
  | 'choose-arabic'        // Арабча сўзни танлаш
  | 'fill-blank'           // Бўш жойни тўлдириш
  | 'match-pairs'          // Жуфтликни топиш
  | 'listen-choose';       // Эшитиб танлаш

export interface ExerciseItem {
  id: string;
  type: ExerciseType;
  question: string;        // Савол матни (узбек ёки араб)
  questionArabic?: string; // Агар савол арабча бўлса
  correctAnswer: string;
  options?: string[];      // Танлов учун
  pairs?: Array<{ left: string; right: string }>;
  explanation?: string;
  audioText?: string;      // TTS учун матн
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  items: ExerciseItem[];
}

export interface TestQuestion {
  id: string;
  type: ExerciseType;
  question: string;
  questionArabic?: string;
  correctAnswer: string;
  options: string[];
  explanation?: string;
}

export interface Lesson {
  id: number;
  number: number;
  titleUz: string;
  titleAr: string;        // الدرس الأول ва ҳ.к.
  pageInBook?: number;     // PDFдаги саҳифа
  reading: {
    arabicText: string;        // Тўлиқ арабча матн
    sentences: ReadingSentence[]; // Алоҳида жумлалар
  };
  vocabulary: Vocabulary[];
  exercises: Exercise[];
  test?: TestQuestion[];
  grammarNote?: string;        // Грамматик изоҳ
  estimatedMinutes: number;
}

export interface AppData {
  lessons: Lesson[];
}
