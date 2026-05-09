export interface AlphabetLetter {
  id: number;
  letter: string;        // Алоҳида ҳарф
  name: string;          // Номи: алиф, бо ва ҳ.к.
  transliteration: string;
  isolated: string;      // Алоҳида шакли
  initial: string;       // Сўз бошидаги шакли
  medial: string;        // Сўз ўртасидаги шакли
  final: string;         // Сўз охиридаги шакли
  example: string;       // Мисол сўз
  exampleTransliteration: string;
  exampleTranslation: string;
}

export const arabicAlphabet: AlphabetLetter[] = [
  { id: 1, letter: 'ا', name: 'alif', transliteration: 'a / ā', isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا', example: 'أَبٌ', exampleTransliteration: 'ab', exampleTranslation: 'ota' },
  { id: 2, letter: 'ب', name: 'baa', transliteration: 'b', isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب', example: 'بَيْتٌ', exampleTransliteration: 'bayt', exampleTranslation: 'uy' },
  { id: 3, letter: 'ت', name: 'taa', transliteration: 't', isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت', example: 'تَمْرٌ', exampleTransliteration: 'tamr', exampleTranslation: 'xurmo' },
  { id: 4, letter: 'ث', name: 'thaa', transliteration: 'th', isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث', example: 'ثَوْبٌ', exampleTransliteration: 'thawb', exampleTranslation: 'libos' },
  { id: 5, letter: 'ج', name: 'jiim', transliteration: 'j', isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج', example: 'جَمَلٌ', exampleTransliteration: 'jamal', exampleTranslation: 'tuya' },
  { id: 6, letter: 'ح', name: 'haa', transliteration: 'ḥ', isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح', example: 'حَلِيبٌ', exampleTransliteration: 'haliib', exampleTranslation: 'sut' },
  { id: 7, letter: 'خ', name: 'khaa', transliteration: 'kh', isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ', example: 'خُبْزٌ', exampleTransliteration: 'khubz', exampleTranslation: 'non' },
  { id: 8, letter: 'د', name: 'daal', transliteration: 'd', isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد', example: 'دِينٌ', exampleTransliteration: 'diin', exampleTranslation: 'din' },
  { id: 9, letter: 'ذ', name: 'dhaal', transliteration: 'dh', isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ', example: 'ذَهَبٌ', exampleTransliteration: 'dhahab', exampleTranslation: 'oltin' },
  { id: 10, letter: 'ر', name: 'raa', transliteration: 'r', isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر', example: 'رَجُلٌ', exampleTransliteration: 'rajul', exampleTranslation: 'erkak' },
  { id: 11, letter: 'ز', name: 'zaay', transliteration: 'z', isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز', example: 'زَيْتٌ', exampleTransliteration: 'zayt', exampleTranslation: 'yog\'' },
  { id: 12, letter: 'س', name: 'siin', transliteration: 's', isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس', example: 'سَمَكٌ', exampleTransliteration: 'samak', exampleTranslation: 'baliq' },
  { id: 13, letter: 'ش', name: 'shiin', transliteration: 'sh', isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش', example: 'شَمْسٌ', exampleTransliteration: 'shams', exampleTranslation: 'quyosh' },
  { id: 14, letter: 'ص', name: 'saad', transliteration: 'ṣ', isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص', example: 'صَدِيقٌ', exampleTransliteration: 'sadiiq', exampleTranslation: 'do\'st' },
  { id: 15, letter: 'ض', name: 'daad', transliteration: 'ḍ', isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض', example: 'ضَوْءٌ', exampleTransliteration: 'daw\'', exampleTranslation: 'nur' },
  { id: 16, letter: 'ط', name: 'taa', transliteration: 'ṭ', isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط', example: 'طَالِبٌ', exampleTransliteration: 'taalib', exampleTranslation: 'talaba' },
  { id: 17, letter: 'ظ', name: 'dhaa', transliteration: 'ẓ', isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ', example: 'ظَهْرٌ', exampleTransliteration: 'dhahr', exampleTranslation: 'orqa' },
  { id: 18, letter: 'ع', name: 'ʿayn', transliteration: 'ʿ', isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع', example: 'عَيْنٌ', exampleTransliteration: 'ʿayn', exampleTranslation: 'ko\'z' },
  { id: 19, letter: 'غ', name: 'ghayn', transliteration: 'gh', isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ', example: 'غَنَمٌ', exampleTransliteration: 'ghanam', exampleTranslation: 'qo\'y' },
  { id: 20, letter: 'ف', name: 'faa', transliteration: 'f', isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف', example: 'فَمٌ', exampleTransliteration: 'fam', exampleTranslation: 'og\'iz' },
  { id: 21, letter: 'ق', name: 'qaaf', transliteration: 'q', isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق', example: 'قَلَمٌ', exampleTransliteration: 'qalam', exampleTranslation: 'qalam' },
  { id: 22, letter: 'ك', name: 'kaaf', transliteration: 'k', isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك', example: 'كِتَابٌ', exampleTransliteration: 'kitaab', exampleTranslation: 'kitob' },
  { id: 23, letter: 'ل', name: 'laam', transliteration: 'l', isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل', example: 'لَيْلٌ', exampleTransliteration: 'layl', exampleTranslation: 'tun' },
  { id: 24, letter: 'م', name: 'miim', transliteration: 'm', isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم', example: 'مَاءٌ', exampleTransliteration: 'maa\'', exampleTranslation: 'suv' },
  { id: 25, letter: 'ن', name: 'nuun', transliteration: 'n', isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن', example: 'نَجْمٌ', exampleTransliteration: 'najm', exampleTranslation: 'yulduz' },
  { id: 26, letter: 'ه', name: 'haa', transliteration: 'h', isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه', example: 'هَوَاءٌ', exampleTransliteration: 'hawaa\'', exampleTranslation: 'havo' },
  { id: 27, letter: 'و', name: 'waaw', transliteration: 'w / ū', isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو', example: 'وَلَدٌ', exampleTransliteration: 'walad', exampleTranslation: 'bola' },
  { id: 28, letter: 'ي', name: 'yaa', transliteration: 'y / ī', isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي', example: 'يَدٌ', exampleTransliteration: 'yad', exampleTranslation: 'qo\'l' },
];
