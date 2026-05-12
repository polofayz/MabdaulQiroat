import { Lesson } from './types';
import { extendedVocabulary } from './extendedVocabulary';

// «Мабда'у-л-Қироат» 1-қисм. 52 дарс.

function shuffleOptions(correct: string, all: string[]): string[] {
  const others = all.filter(x => x !== correct).slice(0, 3);
  const result = [correct, ...others];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(((i * 7919 + 31) % (i + 1)));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const arabicTitles: string[] = [
  'الدَّرْسُ الأَوَّلُ',
  'الدَّرْسُ الثَّانِي',
  'الدَّرْسُ الثَّالِثُ',
  'الدَّرْسُ الرَّابِعُ',
  'الدَّرْسُ الخَامِسُ',
  'الدَّرْسُ السَّادِسُ',
  'الدَّرْسُ السَّابِعُ',
  'الدَّرْسُ الثَّامِنُ',
  'الدَّرْسُ التَّاسِعُ',
  'الدَّرْسُ العَاشِرُ',
  'الدَّرْسُ الحَادِي عَشَرَ',
  'الدَّرْسُ الثَّانِي عَشَرَ',
  'الدَّرْسُ الثَّالِثَ عَشَرَ',
  'الدَّرْسُ الرَّابِعَ عَشَرَ',
  'الدَّرْسُ الخَامِسَ عَشَرَ',
  'الدَّرْسُ السَّادِسَ عَشَرَ',
  'الدَّرْسُ السَّابِعَ عَشَرَ',
  'الدَّرْسُ الثَّامِنَ عَشَرَ',
  'الدَّرْسُ التَّاسِعَ عَشَرَ',
  'الدَّرْسُ العِشْرُونَ',
  'الدَّرْسُ الحَادِي وَالعِشْرُونَ',
  'الدَّرْسُ الثَّانِي وَالعِشْرُونَ',
  'الدَّرْسُ الثَّالِثُ وَالعِشْرُونَ',
  'الدَّرْسُ الرَّابِعُ وَالعِشْرُونَ',
  'الدَّرْسُ الخَامِسُ وَالعِشْرُونَ',
  'الدَّرْسُ السَّادِسُ وَالعِشْرُونَ',
  'الدَّرْسُ السَّابِعُ وَالعِشْرُونَ',
  'الدَّرْسُ الثَّامِنُ وَالعِشْرُونَ',
  'الدَّرْسُ التَّاسِعُ وَالعِشْرُونَ',
  'الدَّرْسُ الثَّلَاثُونَ',
  'الدَّرْسُ الحَادِي وَالثَّلَاثُونَ',
  'الدَّرْسُ الثَّانِي وَالثَّلَاثُونَ',
  'الدَّرْسُ الثَّالِثُ وَالثَّلَاثُونَ',
  'الدَّرْسُ الرَّابِعُ وَالثَّلَاثُونَ',
  'الدَّرْسُ الخَامِسُ وَالثَّلَاثُونَ',
  'الدَّرْسُ السَّادِسُ وَالثَّلَاثُونَ',
  'الدَّرْسُ السَّابِعُ وَالثَّلَاثُونَ',
  'الدَّرْسُ الثَّامِنُ وَالثَّلَاثُونَ',
  'الدَّرْسُ التَّاسِعُ وَالثَّلَاثُونَ',
  'الدَّرْسُ الأَرْبَعُونَ',
  'الدَّرْسُ الحَادِي وَالأَرْبَعُونَ',
  'الدَّرْسُ الثَّانِي وَالأَرْبَعُونَ',
  'الدَّرْسُ الثَّالِثُ وَالأَرْبَعُونَ',
  'الدَّرْسُ الرَّابِعُ وَالأَرْبَعُونَ',
  'الدَّرْسُ الخَامِسُ وَالأَرْبَعُونَ',
  'الدَّرْسُ السَّادِسُ وَالأَرْبَعُونَ',
  'الدَّرْسُ السَّابِعُ وَالأَرْبَعُونَ',
  'الدَّرْسُ الثَّامِنُ وَالأَرْبَعُونَ',
  'الدَّرْسُ التَّاسِعُ وَالأَرْبَعُونَ',
  'الدَّرْسُ الخَمْسُونَ',
  'الدَّرْسُ الحَادِي وَالخَمْسُونَ',
  'الدَّرْسُ الثَّانِي وَالخَمْسُونَ',
];

export const lessons: Lesson[] = [];

for (let i = 0; i < 52; i++) {
  const num = i + 1;
  const vocab = extendedVocabulary[i] || [];
  lessons.push({
    id: num,
    number: num,
    titleUz: `${num}-dars`,
    titleAr: arabicTitles[i] || '',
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

export const allLessons = lessons;
