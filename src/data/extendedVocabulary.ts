import { Vocabulary } from './types';

// Дарслар 11-52 учун луғат (asosiy so'zlar)
// Ҳар бир массив битта дарсга мос келади

export const extendedVocabulary: Vocabulary[][] = [
  // 11-dars: Olmoshlar
  [
    { id: 'v11-1', arabic: 'أَنَا', transliteration: 'anaa', translation: 'men', type: 'pronoun' },
    { id: 'v11-2', arabic: 'أَنْتَ', transliteration: 'anta', translation: 'sen (er)', type: 'pronoun' },
    { id: 'v11-3', arabic: 'أَنْتِ', transliteration: 'anti', translation: 'sen (ay)', type: 'pronoun' },
    { id: 'v11-4', arabic: 'هُوَ', transliteration: 'huwa', translation: 'u (er)', type: 'pronoun' },
    { id: 'v11-5', arabic: 'هِيَ', transliteration: 'hiya', translation: 'u (ay)', type: 'pronoun' },
    { id: 'v11-6', arabic: 'نَحْنُ', transliteration: 'nahnu', translation: 'biz', type: 'pronoun' },
    { id: 'v11-7', arabic: 'أَنْتُمْ', transliteration: 'antum', translation: 'sizlar (er)', type: 'pronoun' },
    { id: 'v11-8', arabic: 'هُمْ', transliteration: 'hum', translation: 'ular (er)', type: 'pronoun' },
  ],
  // 12-dars: Ko'plik
  [
    { id: 'v12-1', arabic: 'كُتُبٌ', transliteration: 'kutub', translation: 'kitoblar', type: 'noun' },
    { id: 'v12-2', arabic: 'أَقْلَامٌ', transliteration: 'aqlaam', translation: 'qalamlar', type: 'noun' },
    { id: 'v12-3', arabic: 'دَفَاتِرُ', transliteration: 'dafaatir', translation: 'daftarlar', type: 'noun' },
    { id: 'v12-4', arabic: 'مُعَلِّمُونَ', transliteration: 'muʿallimuun', translation: 'o\'qituvchilar', type: 'noun' },
    { id: 'v12-5', arabic: 'تَلَامِيذُ', transliteration: 'talaamiidh', translation: 'o\'quvchilar', type: 'noun' },
    { id: 'v12-6', arabic: 'مَدَارِسُ', transliteration: 'madaaris', translation: 'maktablar', type: 'noun' },
  ],
  // 13-dars: Ranglar
  [
    { id: 'v13-1', arabic: 'أَبْيَضُ', transliteration: 'abyad', translation: 'oq', type: 'adjective' },
    { id: 'v13-2', arabic: 'أَسْوَدُ', transliteration: 'aswad', translation: 'qora', type: 'adjective' },
    { id: 'v13-3', arabic: 'أَحْمَرُ', transliteration: 'ahmar', translation: 'qizil', type: 'adjective' },
    { id: 'v13-4', arabic: 'أَخْضَرُ', transliteration: 'akhdar', translation: 'yashil', type: 'adjective' },
    { id: 'v13-5', arabic: 'أَزْرَقُ', transliteration: 'azraq', translation: 'ko\'k', type: 'adjective' },
    { id: 'v13-6', arabic: 'أَصْفَرُ', transliteration: 'asfar', translation: 'sariq', type: 'adjective' },
    { id: 'v13-7', arabic: 'بُنِّيٌّ', transliteration: 'bunniyy', translation: 'jigarrang', type: 'adjective' },
  ],
  // 14-dars: Sonlar 1-10
  [
    { id: 'v14-1', arabic: 'وَاحِدٌ', transliteration: 'waahid', translation: 'bir', type: 'noun' },
    { id: 'v14-2', arabic: 'اِثْنَانِ', transliteration: 'ithnaan', translation: 'ikki', type: 'noun' },
    { id: 'v14-3', arabic: 'ثَلَاثَةٌ', transliteration: 'thalaatha', translation: 'uch', type: 'noun' },
    { id: 'v14-4', arabic: 'أَرْبَعَةٌ', transliteration: 'arbaʿa', translation: 'to\'rt', type: 'noun' },
    { id: 'v14-5', arabic: 'خَمْسَةٌ', transliteration: 'khamsa', translation: 'besh', type: 'noun' },
    { id: 'v14-6', arabic: 'سِتَّةٌ', transliteration: 'sitta', translation: 'olti', type: 'noun' },
    { id: 'v14-7', arabic: 'سَبْعَةٌ', transliteration: 'sabʿa', translation: 'yetti', type: 'noun' },
    { id: 'v14-8', arabic: 'ثَمَانِيَةٌ', transliteration: 'thamaaniya', translation: 'sakkiz', type: 'noun' },
    { id: 'v14-9', arabic: 'تِسْعَةٌ', transliteration: 'tisʿa', translation: 'to\'qqiz', type: 'noun' },
    { id: 'v14-10', arabic: 'عَشَرَةٌ', transliteration: 'ʿashara', translation: 'o\'n', type: 'noun' },
  ],
  // 15-dars: Sonlar 11-20
  [
    { id: 'v15-1', arabic: 'أَحَدَ عَشَرَ', transliteration: 'ahada ʿashara', translation: 'o\'n bir', type: 'noun' },
    { id: 'v15-2', arabic: 'اِثْنَا عَشَرَ', transliteration: 'ithnaa ʿashara', translation: 'o\'n ikki', type: 'noun' },
    { id: 'v15-3', arabic: 'ثَلَاثَةَ عَشَرَ', transliteration: 'thalaathata ʿashara', translation: 'o\'n uch', type: 'noun' },
    { id: 'v15-4', arabic: 'عِشْرُونَ', transliteration: 'ʿishruun', translation: 'yigirma', type: 'noun' },
    { id: 'v15-5', arabic: 'ثَلَاثُونَ', transliteration: 'thalaathuun', translation: 'o\'ttiz', type: 'noun' },
    { id: 'v15-6', arabic: 'مِئَةٌ', transliteration: 'mi\'a', translation: 'yuz', type: 'noun' },
  ],
  // 16-dars: Hafta kunlari
  [
    { id: 'v16-1', arabic: 'يَوْمُ السَّبْتِ', transliteration: 'yawmu as-sabt', translation: 'shanba', type: 'noun' },
    { id: 'v16-2', arabic: 'يَوْمُ الْأَحَدِ', transliteration: 'yawmu al-ahad', translation: 'yakshanba', type: 'noun' },
    { id: 'v16-3', arabic: 'يَوْمُ الِاثْنَيْنِ', transliteration: 'yawmu al-ithnayn', translation: 'dushanba', type: 'noun' },
    { id: 'v16-4', arabic: 'يَوْمُ الثُّلَاثَاءِ', transliteration: 'yawmu ath-thulaathaa\'', translation: 'seshanba', type: 'noun' },
    { id: 'v16-5', arabic: 'يَوْمُ الْأَرْبِعَاءِ', transliteration: 'yawmu al-arbiʿaa\'', translation: 'chorshanba', type: 'noun' },
    { id: 'v16-6', arabic: 'يَوْمُ الْخَمِيسِ', transliteration: 'yawmu al-khamiis', translation: 'payshanba', type: 'noun' },
    { id: 'v16-7', arabic: 'يَوْمُ الْجُمُعَةِ', transliteration: 'yawmu al-jumuʿa', translation: 'juma', type: 'noun' },
    { id: 'v16-8', arabic: 'أُسْبُوعٌ', transliteration: 'usbuuʿ', translation: 'hafta', type: 'noun' },
  ],
  // 17-dars: Oy va yil
  [
    { id: 'v17-1', arabic: 'شَهْرٌ', arabicPlural: 'شُهُورٌ', transliteration: 'shahr', translation: 'oy', type: 'noun' },
    { id: 'v17-2', arabic: 'سَنَةٌ', arabicPlural: 'سَنَوَاتٌ', transliteration: 'sana', translation: 'yil', type: 'noun' },
    { id: 'v17-3', arabic: 'يَوْمٌ', arabicPlural: 'أَيَّامٌ', transliteration: 'yawm', translation: 'kun', type: 'noun' },
    { id: 'v17-4', arabic: 'الْيَوْمَ', transliteration: 'al-yawma', translation: 'bugun', type: 'adverb' },
    { id: 'v17-5', arabic: 'أَمْسِ', transliteration: 'amsi', translation: 'kecha', type: 'adverb' },
    { id: 'v17-6', arabic: 'غَدًا', transliteration: 'ghadan', translation: 'erta', type: 'adverb' },
  ],
  // 18-dars: Vaqt va soat
  [
    { id: 'v18-1', arabic: 'سَاعَةٌ', transliteration: 'saaʿa', translation: 'soat', type: 'noun' },
    { id: 'v18-2', arabic: 'دَقِيقَةٌ', transliteration: 'daqiiqa', translation: 'daqiqa', type: 'noun' },
    { id: 'v18-3', arabic: 'صَبَاحٌ', transliteration: 'sabaah', translation: 'tongi', type: 'noun' },
    { id: 'v18-4', arabic: 'مَسَاءٌ', transliteration: 'masaa\'', translation: 'kechqurun', type: 'noun' },
    { id: 'v18-5', arabic: 'لَيْلٌ', transliteration: 'layl', translation: 'tun', type: 'noun' },
    { id: 'v18-6', arabic: 'نَهَارٌ', transliteration: 'nahaar', translation: 'kunduz', type: 'noun' },
  ],
  // 19-dars: Tana a'zolari
  [
    { id: 'v19-1', arabic: 'رَأْسٌ', transliteration: 'ra\'s', translation: 'bosh', type: 'noun' },
    { id: 'v19-2', arabic: 'عَيْنٌ', arabicPlural: 'عُيُونٌ', transliteration: 'ʿayn', translation: 'ko\'z', type: 'noun' },
    { id: 'v19-3', arabic: 'أُذُنٌ', arabicPlural: 'آذَانٌ', transliteration: 'udhun', translation: 'quloq', type: 'noun' },
    { id: 'v19-4', arabic: 'أَنْفٌ', transliteration: 'anf', translation: 'burun', type: 'noun' },
    { id: 'v19-5', arabic: 'فَمٌ', transliteration: 'fam', translation: 'og\'iz', type: 'noun' },
    { id: 'v19-6', arabic: 'يَدٌ', arabicPlural: 'أَيْدٍ', transliteration: 'yad', translation: 'qo\'l', type: 'noun' },
    { id: 'v19-7', arabic: 'رِجْلٌ', arabicPlural: 'أَرْجُلٌ', transliteration: 'rijl', translation: 'oyoq', type: 'noun' },
    { id: 'v19-8', arabic: 'وَجْهٌ', transliteration: 'wajh', translation: 'yuz', type: 'noun' },
  ],
  // 20-dars: Kiyim
  [
    { id: 'v20-1', arabic: 'قَمِيصٌ', transliteration: 'qamiis', translation: 'ko\'ylak', type: 'noun' },
    { id: 'v20-2', arabic: 'بِنْطَالٌ', transliteration: 'bintaal', translation: 'shim', type: 'noun' },
    { id: 'v20-3', arabic: 'حِذَاءٌ', transliteration: 'hidhaa\'', translation: 'oyoq kiyim', type: 'noun' },
    { id: 'v20-4', arabic: 'قُبَّعَةٌ', transliteration: 'qubbaʿa', translation: 'shapka', type: 'noun' },
    { id: 'v20-5', arabic: 'مِعْطَفٌ', transliteration: 'miʿtaf', translation: 'palto', type: 'noun' },
    { id: 'v20-6', arabic: 'لَبِسَ', transliteration: 'labisa', translation: 'kiymoq', type: 'verb', past: 'لَبِسَ', present: 'يَلْبَسُ' },
  ],
  // 21-dars: Oziq-ovqat
  [
    { id: 'v21-1', arabic: 'خُبْزٌ', transliteration: 'khubz', translation: 'non', type: 'noun' },
    { id: 'v21-2', arabic: 'لَحْمٌ', transliteration: 'lahm', translation: 'go\'sht', type: 'noun' },
    { id: 'v21-3', arabic: 'مَاءٌ', transliteration: 'maa\'', translation: 'suv', type: 'noun' },
    { id: 'v21-4', arabic: 'حَلِيبٌ', transliteration: 'haliib', translation: 'sut', type: 'noun' },
    { id: 'v21-5', arabic: 'عَسَلٌ', transliteration: 'ʿasal', translation: 'asal', type: 'noun' },
    { id: 'v21-6', arabic: 'بَيْضٌ', transliteration: 'bayd', translation: 'tuxum', type: 'noun' },
    { id: 'v21-7', arabic: 'جُبْنٌ', transliteration: 'jubn', translation: 'pishloq', type: 'noun' },
  ],
  // 22-dars: Mevalar
  [
    { id: 'v22-1', arabic: 'تُفَّاحٌ', transliteration: 'tuffaah', translation: 'olma', type: 'noun' },
    { id: 'v22-2', arabic: 'مَوْزٌ', transliteration: 'mawz', translation: 'banan', type: 'noun' },
    { id: 'v22-3', arabic: 'بُرْتُقَالٌ', transliteration: 'burtuqaal', translation: 'apelsin', type: 'noun' },
    { id: 'v22-4', arabic: 'عِنَبٌ', transliteration: 'ʿinab', translation: 'uzum', type: 'noun' },
    { id: 'v22-5', arabic: 'بِطِّيخٌ', transliteration: 'bittiikh', translation: 'tarvuz', type: 'noun' },
    { id: 'v22-6', arabic: 'رُمَّانٌ', transliteration: 'rummaan', translation: 'anor', type: 'noun' },
  ],
  // 23-dars: Sabzavotlar
  [
    { id: 'v23-1', arabic: 'بَطَاطِسُ', transliteration: 'bataatis', translation: 'kartoshka', type: 'noun' },
    { id: 'v23-2', arabic: 'طَمَاطِمُ', transliteration: 'tamaatim', translation: 'pomidor', type: 'noun' },
    { id: 'v23-3', arabic: 'خِيَارٌ', transliteration: 'khiyaar', translation: 'bodring', type: 'noun' },
    { id: 'v23-4', arabic: 'بَصَلٌ', transliteration: 'basal', translation: 'piyoz', type: 'noun' },
    { id: 'v23-5', arabic: 'جَزَرٌ', transliteration: 'jazar', translation: 'sabzi', type: 'noun' },
  ],
  // 24-dars: Hayvonlar (qoshimcha)
  [
    { id: 'v24-1', arabic: 'أَسَدٌ', transliteration: 'asad', translation: 'sher', type: 'noun' },
    { id: 'v24-2', arabic: 'فِيلٌ', transliteration: 'fiil', translation: 'fil', type: 'noun' },
    { id: 'v24-3', arabic: 'جَمَلٌ', transliteration: 'jamal', translation: 'tuya', type: 'noun' },
    { id: 'v24-4', arabic: 'غَنَمٌ', transliteration: 'ghanam', translation: 'qo\'y', type: 'noun' },
    { id: 'v24-5', arabic: 'سَمَكٌ', transliteration: 'samak', translation: 'baliq', type: 'noun' },
    { id: 'v24-6', arabic: 'طَيْرٌ', transliteration: 'tayr', translation: 'qush', type: 'noun' },
  ],
  // 25-dars: Tabiat
  [
    { id: 'v25-1', arabic: 'شَمْسٌ', transliteration: 'shams', translation: 'quyosh', type: 'noun' },
    { id: 'v25-2', arabic: 'قَمَرٌ', transliteration: 'qamar', translation: 'oy', type: 'noun' },
    { id: 'v25-3', arabic: 'نَجْمٌ', transliteration: 'najm', translation: 'yulduz', type: 'noun' },
    { id: 'v25-4', arabic: 'سَمَاءٌ', transliteration: 'samaa\'', translation: 'osmon', type: 'noun' },
    { id: 'v25-5', arabic: 'مَطَرٌ', transliteration: 'matar', translation: 'yomg\'ir', type: 'noun' },
    { id: 'v25-6', arabic: 'ثَلْجٌ', transliteration: 'thalj', translation: 'qor', type: 'noun' },
    { id: 'v25-7', arabic: 'رِيحٌ', transliteration: 'riih', translation: 'shamol', type: 'noun' },
    { id: 'v25-8', arabic: 'بَحْرٌ', transliteration: 'bahr', translation: 'dengiz', type: 'noun' },
    { id: 'v25-9', arabic: 'جَبَلٌ', transliteration: 'jabal', translation: 'tog\'', type: 'noun' },
  ],
  // 26-dars: Sifatlar (qiyoslash)
  [
    { id: 'v26-1', arabic: 'أَكْبَرُ', transliteration: 'akbar', translation: 'kattaroq', type: 'adjective' },
    { id: 'v26-2', arabic: 'أَصْغَرُ', transliteration: 'asghar', translation: 'kichikroq', type: 'adjective' },
    { id: 'v26-3', arabic: 'أَطْوَلُ', transliteration: 'atwal', translation: 'uzunroq', type: 'adjective' },
    { id: 'v26-4', arabic: 'أَجْمَلُ', transliteration: 'ajmal', translation: 'go\'zalroq', type: 'adjective' },
    { id: 'v26-5', arabic: 'أَحْسَنُ', transliteration: 'ahsan', translation: 'yaxshiroq', type: 'adjective' },
  ],
  // 27-dars: O'tgan zamon
  [
    { id: 'v27-1', arabic: 'ذَهَبَ', transliteration: 'dhahaba', translation: 'bordi', type: 'verb', past: 'ذَهَبَ', present: 'يَذْهَبُ' },
    { id: 'v27-2', arabic: 'جَاءَ', transliteration: 'jaa\'a', translation: 'keldi', type: 'verb', past: 'جَاءَ', present: 'يَجِيءُ' },
    { id: 'v27-3', arabic: 'رَجَعَ', transliteration: 'rajaʿa', translation: 'qaytdi', type: 'verb', past: 'رَجَعَ', present: 'يَرْجِعُ' },
    { id: 'v27-4', arabic: 'سَأَلَ', transliteration: 'sa\'ala', translation: 'so\'radi', type: 'verb', past: 'سَأَلَ', present: 'يَسْأَلُ' },
    { id: 'v27-5', arabic: 'أَجَابَ', transliteration: 'ajaaba', translation: 'javob berdi', type: 'verb', past: 'أَجَابَ', present: 'يُجِيبُ' },
  ],
  // 28-dars: Hozirgi zamon
  [
    { id: 'v28-1', arabic: 'يَدْرُسُ', transliteration: 'yadrusu', translation: 'o\'qiyapti (faniga)', type: 'verb' },
    { id: 'v28-2', arabic: 'يَعْمَلُ', transliteration: 'yaʿmalu', translation: 'ishlayapti', type: 'verb' },
    { id: 'v28-3', arabic: 'يَتَكَلَّمُ', transliteration: 'yatakallamu', translation: 'gapiryapti', type: 'verb' },
    { id: 'v28-4', arabic: 'يَسْمَعُ', transliteration: 'yasmaʿu', translation: 'eshityapti', type: 'verb' },
    { id: 'v28-5', arabic: 'يَنْظُرُ', transliteration: 'yandhuru', translation: 'qarayapti', type: 'verb' },
  ],
  // 29-dars: Kelasi zamon
  [
    { id: 'v29-1', arabic: 'سَوْفَ', transliteration: 'sawfa', translation: 'kelasi zamonni bildiruvchi yuklama', type: 'particle' },
    { id: 'v29-2', arabic: 'سَأَذْهَبُ', transliteration: 'sa-adhhabu', translation: 'boraman (kelasi)', type: 'verb' },
    { id: 'v29-3', arabic: 'سَيَكْتُبُ', transliteration: 'sa-yaktubu', translation: 'yozadi (kelasi)', type: 'verb' },
    { id: 'v29-4', arabic: 'غَدًا', transliteration: 'ghadan', translation: 'erta', type: 'adverb' },
  ],
  // 30-dars: Kim? Nima? Qachon?
  [
    { id: 'v30-1', arabic: 'مَنْ', transliteration: 'man', translation: 'kim?', type: 'particle' },
    { id: 'v30-2', arabic: 'مَا', transliteration: 'maa', translation: 'nima?', type: 'particle' },
    { id: 'v30-3', arabic: 'مَتَى', transliteration: 'mataa', translation: 'qachon?', type: 'particle' },
    { id: 'v30-4', arabic: 'أَيْنَ', transliteration: 'ayna', translation: 'qayerda?', type: 'particle' },
    { id: 'v30-5', arabic: 'كَيْفَ', transliteration: 'kayfa', translation: 'qanday?', type: 'particle' },
    { id: 'v30-6', arabic: 'لِمَاذَا', transliteration: 'limaadhaa', translation: 'nima uchun?', type: 'particle' },
    { id: 'v30-7', arabic: 'كَمْ', transliteration: 'kam', translation: 'necha?', type: 'particle' },
  ],
  // 31-dars: Egalik
  [
    { id: 'v31-1', arabic: 'ـِي', transliteration: '-ii', translation: 'mening', type: 'particle' },
    { id: 'v31-2', arabic: 'ـَنَا', transliteration: '-anaa', translation: 'bizning', type: 'particle' },
    { id: 'v31-3', arabic: 'ـُكُمْ', transliteration: '-ukum', translation: 'sizlarning', type: 'particle' },
    { id: 'v31-4', arabic: 'ـُهُمْ', transliteration: '-uhum', translation: 'ularning', type: 'particle' },
  ],
  // 32-dars: Buyruq
  [
    { id: 'v32-1', arabic: 'اِفْتَحْ', transliteration: 'iftah', translation: 'och', type: 'verb' },
    { id: 'v32-2', arabic: 'أَغْلِقْ', transliteration: 'aghliq', translation: 'yop', type: 'verb' },
    { id: 'v32-3', arabic: 'تَكَلَّمْ', transliteration: 'takallam', translation: 'gapir', type: 'verb' },
    { id: 'v32-4', arabic: 'اِسْتَمِعْ', transliteration: 'istamiʿ', translation: 'tingla', type: 'verb' },
    { id: 'v32-5', arabic: 'اُنْظُرْ', transliteration: 'undhur', translation: 'qara', type: 'verb' },
  ],
  // 33-dars: Inkor shakllar
  [
    { id: 'v33-1', arabic: 'لَا', transliteration: 'laa', translation: 'yo\'q (hozir)', type: 'particle' },
    { id: 'v33-2', arabic: 'مَا', transliteration: 'maa', translation: 'yo\'q (o\'tgan)', type: 'particle' },
    { id: 'v33-3', arabic: 'لَمْ', transliteration: 'lam', translation: 'qilmadi', type: 'particle' },
    { id: 'v33-4', arabic: 'لَنْ', transliteration: 'lan', translation: 'qilmaydi', type: 'particle' },
    { id: 'v33-5', arabic: 'لَيْسَ', transliteration: 'laysa', translation: 'emas', type: 'particle' },
  ],
  // 34-dars: Savol berish
  [
    { id: 'v34-1', arabic: 'هَلْ', transliteration: 'hal', translation: '...mi? (savol)', type: 'particle' },
    { id: 'v34-2', arabic: 'أَ', transliteration: 'a-', translation: '...mi? (savol)', type: 'particle' },
    { id: 'v34-3', arabic: 'مَنْ', transliteration: 'man', translation: 'kim?', type: 'particle' },
    { id: 'v34-4', arabic: 'مَاذَا', transliteration: 'maadhaa', translation: 'nima?', type: 'particle' },
  ],
  // 35-dars: Joy zarflari
  [
    { id: 'v35-1', arabic: 'يَمِينَ', transliteration: 'yamiina', translation: 'o\'ng tomon', type: 'particle' },
    { id: 'v35-2', arabic: 'يَسَارَ', transliteration: 'yasaara', translation: 'chap tomon', type: 'particle' },
    { id: 'v35-3', arabic: 'وَسَطَ', transliteration: 'wasata', translation: 'o\'rtasi', type: 'particle' },
    { id: 'v35-4', arabic: 'دَاخِلَ', transliteration: 'daakhila', translation: 'ichida', type: 'particle' },
    { id: 'v35-5', arabic: 'خَارِجَ', transliteration: 'khaarija', translation: 'tashqarisida', type: 'particle' },
  ],
  // 36-dars: Vaqt zarflari
  [
    { id: 'v36-1', arabic: 'قَبْلَ', transliteration: 'qabla', translation: 'oldin', type: 'particle' },
    { id: 'v36-2', arabic: 'بَعْدَ', transliteration: 'baʿda', translation: 'keyin', type: 'particle' },
    { id: 'v36-3', arabic: 'الْآنَ', transliteration: 'al-aana', translation: 'hozir', type: 'adverb' },
    { id: 'v36-4', arabic: 'دَائِمًا', transliteration: 'daa\'iman', translation: 'doim', type: 'adverb' },
    { id: 'v36-5', arabic: 'أَحْيَانًا', transliteration: 'ahyaanan', translation: 'ba\'zan', type: 'adverb' },
  ],
  // 37-dars: Old yuklamalar
  [
    { id: 'v37-1', arabic: 'فِي', transliteration: 'fii', translation: '...da', type: 'particle' },
    { id: 'v37-2', arabic: 'إِلَى', transliteration: 'ilaa', translation: '...ga', type: 'particle' },
    { id: 'v37-3', arabic: 'مِنْ', transliteration: 'min', translation: '...dan', type: 'particle' },
    { id: 'v37-4', arabic: 'عَلَى', transliteration: 'ʿalaa', translation: 'ustida', type: 'particle' },
    { id: 'v37-5', arabic: 'بِـ', transliteration: 'bi-', translation: 'bilan', type: 'particle' },
    { id: 'v37-6', arabic: 'لِـ', transliteration: 'li-', translation: 'uchun', type: 'particle' },
  ],
  // 38-dars: Bog'lovchi so'zlar
  [
    { id: 'v38-1', arabic: 'وَ', transliteration: 'wa', translation: 'va', type: 'particle' },
    { id: 'v38-2', arabic: 'أَوْ', transliteration: 'aw', translation: 'yoki', type: 'particle' },
    { id: 'v38-3', arabic: 'لَكِنْ', transliteration: 'laakin', translation: 'lekin', type: 'particle' },
    { id: 'v38-4', arabic: 'لِأَنَّ', transliteration: 'li\'anna', translation: 'chunki', type: 'particle' },
    { id: 'v38-5', arabic: 'إِذَا', transliteration: 'idhaa', translation: 'agar', type: 'particle' },
  ],
  // 39-dars: Birikma jumlalar
  [
    { id: 'v39-1', arabic: 'كِتَابُ الْوَلَدِ', transliteration: 'kitaabu al-waladi', translation: 'bola\'ning kitobi', type: 'noun' },
    { id: 'v39-2', arabic: 'بَيْتُ الْمُعَلِّمِ', transliteration: 'baytu al-muʿallimi', translation: 'o\'qituvchining uyi', type: 'noun' },
    { id: 'v39-3', arabic: 'بَابُ الْمَدْرَسَةِ', transliteration: 'baabu al-madrasati', translation: 'maktabning eshigi', type: 'noun' },
    { id: 'v39-4', arabic: 'بَيْتٌ', arabicPlural: 'بُيُوتٌ', transliteration: 'bayt', translation: 'uy', type: 'noun' },
  ],
  // 40-dars: Murakkab gaplar
  [
    { id: 'v40-1', arabic: 'الْوَلَدُ الَّذِي يَدْرُسُ', transliteration: 'al-waladu alladhii yadrusu', translation: 'o\'qiyotgan bola', type: 'noun' },
    { id: 'v40-2', arabic: 'الَّذِي', transliteration: 'alladhii', translation: 'qaysi (er)', type: 'pronoun' },
    { id: 'v40-3', arabic: 'الَّتِي', transliteration: 'allatii', translation: 'qaysi (ay)', type: 'pronoun' },
  ],
  // 41-dars: Hikoya: Bolaning kuni
  [
    { id: 'v41-1', arabic: 'يَسْتَيْقِظُ', transliteration: 'yastayqidhu', translation: 'uyg\'onadi', type: 'verb' },
    { id: 'v41-2', arabic: 'يَتَوَضَّأُ', transliteration: 'yatawaddha\'u', translation: 'tahorat oladi', type: 'verb' },
    { id: 'v41-3', arabic: 'يُصَلِّي', transliteration: 'yusallii', translation: 'namoz o\'qiydi', type: 'verb' },
    { id: 'v41-4', arabic: 'صَبَاحٌ', transliteration: 'sabaah', translation: 'tongi', type: 'noun' },
  ],
  // 42-dars: Hikoya: Maktabga borish
  [
    { id: 'v42-1', arabic: 'يَذْهَبُ إِلَى الْمَدْرَسَةِ', transliteration: 'yadhhabu ilaa al-madrasati', translation: 'maktabga boradi', type: 'verb' },
    { id: 'v42-2', arabic: 'حَافِلَةٌ', transliteration: 'haafila', translation: 'avtobus', type: 'noun' },
    { id: 'v42-3', arabic: 'سَيَّارَةٌ', transliteration: 'sayyaara', translation: 'mashina', type: 'noun' },
    { id: 'v42-4', arabic: 'مَشَى', transliteration: 'mashaa', translation: 'piyoda yurdi', type: 'verb' },
  ],
  // 43-dars: Hikoya: Oilada
  [
    { id: 'v43-1', arabic: 'عَائِلَةٌ', transliteration: 'ʿaa\'ila', translation: 'oila', type: 'noun' },
    { id: 'v43-2', arabic: 'جَدٌّ', transliteration: 'jadd', translation: 'bobo', type: 'noun' },
    { id: 'v43-3', arabic: 'جَدَّةٌ', transliteration: 'jadda', translation: 'buvi', type: 'noun' },
    { id: 'v43-4', arabic: 'عَمٌّ', transliteration: 'ʿamm', translation: 'amaki', type: 'noun' },
    { id: 'v43-5', arabic: 'خَالٌ', transliteration: 'khaal', translation: 'tog\'a', type: 'noun' },
  ],
  // 44-dars: Hikoya: Bozorda
  [
    { id: 'v44-1', arabic: 'سُوقٌ', transliteration: 'suuq', translation: 'bozor', type: 'noun' },
    { id: 'v44-2', arabic: 'اِشْتَرَى', transliteration: 'ishtaraa', translation: 'sotib oldi', type: 'verb' },
    { id: 'v44-3', arabic: 'بَاعَ', transliteration: 'baaʿa', translation: 'sotdi', type: 'verb' },
    { id: 'v44-4', arabic: 'ثَمَنٌ', transliteration: 'thaman', translation: 'narx', type: 'noun' },
    { id: 'v44-5', arabic: 'دِرْهَمٌ', transliteration: 'dirham', translation: 'dirham (pul)', type: 'noun' },
  ],
  // 45-dars: Hikoya: Do'stlar bilan
  [
    { id: 'v45-1', arabic: 'صَدِيقٌ', arabicPlural: 'أَصْدِقَاءُ', transliteration: 'sadiiq', translation: 'do\'st', type: 'noun' },
    { id: 'v45-2', arabic: 'لَعِبَ', transliteration: 'laʿiba', translation: 'o\'ynadi', type: 'verb' },
    { id: 'v45-3', arabic: 'كُرَةُ الْقَدَمِ', transliteration: 'kuratu al-qadami', translation: 'futbol', type: 'noun' },
    { id: 'v45-4', arabic: 'مَلْعَبٌ', transliteration: 'malʿab', translation: 'maydon', type: 'noun' },
  ],
  // 46-dars: Sayohat
  [
    { id: 'v46-1', arabic: 'سَفَرٌ', transliteration: 'safar', translation: 'sayohat', type: 'noun' },
    { id: 'v46-2', arabic: 'مَطَارٌ', transliteration: 'mataar', translation: 'aeroport', type: 'noun' },
    { id: 'v46-3', arabic: 'طَائِرَةٌ', transliteration: 'taa\'ira', translation: 'samolyot', type: 'noun' },
    { id: 'v46-4', arabic: 'فُنْدُقٌ', transliteration: 'funduq', translation: 'mehmonxona', type: 'noun' },
    { id: 'v46-5', arabic: 'بِلَادٌ', transliteration: 'bilaad', translation: 'mamlakat', type: 'noun' },
  ],
  // 47-dars: Ramazon
  [
    { id: 'v47-1', arabic: 'رَمَضَانُ', transliteration: 'ramadaan', translation: 'Ramazon', type: 'noun' },
    { id: 'v47-2', arabic: 'صِيَامٌ', transliteration: 'siyaam', translation: 'ro\'za', type: 'noun' },
    { id: 'v47-3', arabic: 'إِفْطَارٌ', transliteration: 'iftaar', translation: 'iftor', type: 'noun' },
    { id: 'v47-4', arabic: 'سَحُورٌ', transliteration: 'sahuur', translation: 'sahar', type: 'noun' },
    { id: 'v47-5', arabic: 'مَسْجِدٌ', transliteration: 'masjid', translation: 'masjid', type: 'noun' },
  ],
  // 48-dars: Hayit
  [
    { id: 'v48-1', arabic: 'عِيدٌ', transliteration: 'ʿiid', translation: 'hayit, bayram', type: 'noun' },
    { id: 'v48-2', arabic: 'تَهْنِئَةٌ', transliteration: 'tahni\'a', translation: 'tabrik', type: 'noun' },
    { id: 'v48-3', arabic: 'هَدِيَّةٌ', transliteration: 'hadiyya', translation: 'sovg\'a', type: 'noun' },
    { id: 'v48-4', arabic: 'فَرِحَ', transliteration: 'fariha', translation: 'xursand bo\'ldi', type: 'verb' },
  ],
  // 49-dars: Qishloqda
  [
    { id: 'v49-1', arabic: 'قَرْيَةٌ', transliteration: 'qarya', translation: 'qishloq', type: 'noun' },
    { id: 'v49-2', arabic: 'مَزْرَعَةٌ', transliteration: 'mazraʿa', translation: 'dala', type: 'noun' },
    { id: 'v49-3', arabic: 'فَلَّاحٌ', transliteration: 'fallaah', translation: 'dehqon', type: 'noun' },
    { id: 'v49-4', arabic: 'حَصَدَ', transliteration: 'hasada', translation: 'o\'rdi (ekinni)', type: 'verb' },
    { id: 'v49-5', arabic: 'زَرَعَ', transliteration: 'zaraʿa', translation: 'ekdi', type: 'verb' },
  ],
  // 50-dars: Shaharda
  [
    { id: 'v50-1', arabic: 'مَدِينَةٌ', transliteration: 'madiina', translation: 'shahar', type: 'noun' },
    { id: 'v50-2', arabic: 'شَارِعٌ', transliteration: 'shaariʿ', translation: 'ko\'cha', type: 'noun' },
    { id: 'v50-3', arabic: 'مُسْتَشْفًى', transliteration: 'mustashfaa', translation: 'shifoxona', type: 'noun' },
    { id: 'v50-4', arabic: 'بَنْكٌ', transliteration: 'bank', translation: 'bank', type: 'noun' },
    { id: 'v50-5', arabic: 'مَكْتَبَةٌ', transliteration: 'maktaba', translation: 'kutubxona', type: 'noun' },
  ],
  // 51-dars: Takrorlash 1
  [
    { id: 'v51-1', arabic: 'كِتَابٌ', transliteration: 'kitaab', translation: 'kitob', type: 'noun' },
    { id: 'v51-2', arabic: 'مُعَلِّمٌ', transliteration: 'muʿallim', translation: 'o\'qituvchi', type: 'noun' },
    { id: 'v51-3', arabic: 'تِلْمِيذٌ', transliteration: 'tilmiidh', translation: 'o\'quvchi', type: 'noun' },
    { id: 'v51-4', arabic: 'مَدْرَسَةٌ', transliteration: 'madrasa', translation: 'maktab', type: 'noun' },
    { id: 'v51-5', arabic: 'دَرْسٌ', transliteration: 'dars', translation: 'dars', type: 'noun' },
  ],
  // 52-dars: Takrorlash 2
  [
    { id: 'v52-1', arabic: 'قَرَأَ', transliteration: 'qara\'a', translation: 'o\'qidi', type: 'verb' },
    { id: 'v52-2', arabic: 'كَتَبَ', transliteration: 'kataba', translation: 'yozdi', type: 'verb' },
    { id: 'v52-3', arabic: 'فَهِمَ', transliteration: 'fahima', translation: 'angladi', type: 'verb' },
    { id: 'v52-4', arabic: 'حَفِظَ', transliteration: 'hafidha', translation: 'yodladi', type: 'verb' },
    { id: 'v52-5', arabic: 'تَعَلَّمَ', transliteration: 'taʿallama', translation: 'o\'rgandi', type: 'verb' },
  ],
];
