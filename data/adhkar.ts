export type AdhkarCategoryId =
  | "morning"
  | "evening"
  | "wakeup"
  | "sleep"
  | "after-prayer";

export interface DhikrItem {
  id: string;
  text: string;
  target: number;
  reference: string;
}

export interface AdhkarCategory {
  id: AdhkarCategoryId;
  title: string;
  subtitle: string;
  timeLabel: string;
  items: DhikrItem[];
}

const ayatAlKursi =
  "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَئُودُهُ حِفْظُهُمَا، وَهُوَ الْعَلِيُّ الْعَظِيمُ";

const alIkhlas =
  "قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ";

const alFalaq =
  "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، مِنْ شَرِّ مَا خَلَقَ، وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ";

const anNas =
  "قُلْ أَعُوذُ بِرَبِّ النَّاسِ، مَلِكِ النَّاسِ، إِلَهِ النَّاسِ، مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ، الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ، مِنَ الْجِنَّةِ وَالنَّاسِ";

const commonMorningEvening: DhikrItem[] = [
  { id: "ayat-kursi", text: ayatAlKursi, target: 1, reference: "سورة البقرة — ٢٥٥" },
  { id: "ikhlas", text: alIkhlas, target: 3, reference: "سورة الإخلاص" },
  { id: "falaq", text: alFalaq, target: 3, reference: "سورة الفلق" },
  { id: "nas", text: anNas, target: 3, reference: "سورة الناس" },
  {
    id: "radiytu",
    text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    target: 3,
    reference: "أبو داود والترمذي",
  },
  {
    id: "bismillah-protection",
    text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ",
    target: 3,
    reference: "أبو داود والترمذي",
  },
  {
    id: "subhanallah-100",
    text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    target: 100,
    reference: "صحيح مسلم",
  },
];

export const adhkarCategories: AdhkarCategory[] = [
  {
    id: "morning",
    title: "أذكار الصباح",
    subtitle: "ابدأ يومك بذكر الله وحفظه",
    timeLabel: "من الفجر إلى الضحى",
    items: [
      {
        id: "morning-sovereignty",
        text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ",
        target: 1,
        reference: "صحيح مسلم",
      },
      {
        id: "allahumma-morning",
        text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
        target: 1,
        reference: "الترمذي",
      },
      ...commonMorningEvening.map((item) => ({ ...item, id: `morning-${item.id}` })),
    ],
  },
  {
    id: "evening",
    title: "أذكار المساء",
    subtitle: "اختم نهارك بالسكينة والتحصين",
    timeLabel: "من العصر إلى الليل",
    items: [
      {
        id: "evening-sovereignty",
        text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا",
        target: 1,
        reference: "صحيح مسلم",
      },
      {
        id: "allahumma-evening",
        text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
        target: 1,
        reference: "الترمذي",
      },
      ...commonMorningEvening.map((item) => ({ ...item, id: `evening-${item.id}` })),
    ],
  },
  {
    id: "wakeup",
    title: "أذكار الاستيقاظ",
    subtitle: "حمدٌ لله على نعمة يوم جديد",
    timeLabel: "عند الاستيقاظ",
    items: [
      {
        id: "wakeup-praise",
        text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        target: 1,
        reference: "صحيح البخاري",
      },
      {
        id: "wakeup-tahlil",
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ",
        target: 1,
        reference: "صحيح البخاري",
      },
      {
        id: "wakeup-body",
        text: "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ",
        target: 1,
        reference: "الترمذي",
      },
    ],
  },
  {
    id: "sleep",
    title: "أذكار النوم",
    subtitle: "نم على ذكر الله وسكينته",
    timeLabel: "عند الاستعداد للنوم",
    items: [
      {
        id: "sleep-name",
        text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        target: 1,
        reference: "صحيح البخاري",
      },
      {
        id: "sleep-protection",
        text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
        target: 3,
        reference: "أبو داود والترمذي",
      },
      { id: "sleep-subhanallah", text: "سُبْحَانَ اللَّهِ", target: 33, reference: "صحيح البخاري ومسلم" },
      { id: "sleep-alhamdulillah", text: "الْحَمْدُ لِلَّهِ", target: 33, reference: "صحيح البخاري ومسلم" },
      { id: "sleep-allahuakbar", text: "اللَّهُ أَكْبَرُ", target: 34, reference: "صحيح البخاري ومسلم" },
      { id: "sleep-ayat-kursi", text: ayatAlKursi, target: 1, reference: "سورة البقرة — ٢٥٥" },
      { id: "sleep-ikhlas", text: alIkhlas, target: 3, reference: "سورة الإخلاص" },
      { id: "sleep-falaq", text: alFalaq, target: 3, reference: "سورة الفلق" },
      { id: "sleep-nas", text: anNas, target: 3, reference: "سورة الناس" },
    ],
  },
  {
    id: "after-prayer",
    title: "أذكار بعد الصلاة",
    subtitle: "أتمم صلاتك بالاستغفار والتسبيح",
    timeLabel: "بعد الصلوات المفروضة",
    items: [
      { id: "prayer-istighfar", text: "أَسْتَغْفِرُ اللَّهَ", target: 3, reference: "صحيح مسلم" },
      {
        id: "prayer-salam",
        text: "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        target: 1,
        reference: "صحيح مسلم",
      },
      { id: "prayer-subhanallah", text: "سُبْحَانَ اللَّهِ", target: 33, reference: "صحيح مسلم" },
      { id: "prayer-alhamdulillah", text: "الْحَمْدُ لِلَّهِ", target: 33, reference: "صحيح مسلم" },
      { id: "prayer-allahuakbar", text: "اللَّهُ أَكْبَرُ", target: 33, reference: "صحيح مسلم" },
      {
        id: "prayer-tahlil",
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        target: 1,
        reference: "صحيح مسلم",
      },
      { id: "prayer-ayat-kursi", text: ayatAlKursi, target: 1, reference: "النسائي — عمل اليوم والليلة" },
      { id: "prayer-ikhlas", text: alIkhlas, target: 1, reference: "أبو داود والنسائي" },
      { id: "prayer-falaq", text: alFalaq, target: 1, reference: "أبو داود والنسائي" },
      { id: "prayer-nas", text: anNas, target: 1, reference: "أبو داود والنسائي" },
    ],
  },
];
