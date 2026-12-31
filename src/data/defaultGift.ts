import type { FavoriteImageKey, GiftConfig, StepDefinition } from '../types/gift';

export const HERO_IMAGE_URL = '/assets/aistudio/167E0DDC-4B9F-4BA5-9D85-9B576171C7D4_57588ca6.png';

export const FAVORITE_IMAGES: Record<Exclude<FavoriteImageKey, 'custom'>, string> = {
  eyes: '/src/assets/images/love_eyes_candlelight_1798718901160.jpg',
  hands: '/src/assets/images/love_holding_hands_1798718901097.jpg',
  stars: '/src/assets/images/love_starry_sky_1798718901980.jpg',
  roses: '/src/assets/images/love_crimson_roses_1798718902392.jpg',
  sunset: '/src/assets/images/love_sunset_horizon_1798718902174.jpg',
};

export const IMAGE_KEY_LABELS: Record<Exclude<FavoriteImageKey, 'custom'>, string> = {
  eyes: 'شموع وورد دافي',
  hands: 'إيدك بإيدي',
  stars: 'سما ونجوم ليلية',
  roses: 'ورد أحمر',
  sunset: 'غروب وشط هادي',
};

export const GIFT_STEPS: StepDefinition[] = [
  { id: 'welcome', shortLabel: 'البداية', numberLabel: '٠١' },
  { id: 'letter', shortLabel: 'الرسالة', numberLabel: '٠٢' },
  { id: 'favorites', shortLabel: 'إلك أنتِ', numberLabel: '٠٣' },
  { id: 'reasons', shortLabel: 'ليش أنتِ', numberLabel: '٠٤' },
  { id: 'memories', shortLabel: 'سنتنا', numberLabel: '٠٥' },
  { id: 'vouchers', shortLabel: 'وعودي', numberLabel: '٠٦' },
  { id: 'finale', shortLabel: 'النهاية', numberLabel: '٠٧' },
];

export const DEFAULT_GIFT_CONFIG: GiftConfig = {
  recipientName: 'رموستي',
  senderName: 'اكرم',
  targetYear: 2027,
  heroTitle: 'كل عام وأنتِ بخير يا رموستي',
  heroSubtitle:
    'حبيت أكون أول حدا يعيّد عليكي بالسنة الجديدة... وعملت لكِ هالصفحة الصغيرة من كل قلبي، عشان تمشي فيها خطوة بخطوة وتقرئي كلامي إلك.',
  letterSalutation: 'إلى نور عيوني،',
  letterBody:
    'رمووستيي حبيبتي ومرتي حبيت اكون اول حداا بعيد عليكي بالسنة الجديدة كل عام وانتي بالف خير يا احلى اشي صار بهلسنة عرفتك جديد بس اقسم بالله حبيتك من كل قلبي يعني السنة هذي جد ختامها مسكك وبداية سنة جديدة مع احن واحسن انسانة عرفتها بكل عمري واحلى صدفة عرفتها بكل حياتي يا عوض عمري يا نور عيوني يا كل حياتي يا حبيبة قلبي ان شاء الله طول العمر مع بعض ونضل مع بعض للابد لو اضل اكتب من هون لبكرا مستحيل اوفيكي حقك\nوبودعك ما اتركك واحارب الدنيا كلها عشانك عيونك الحلوين الي هم اكثر اشي بحبو ومستحيل اقدر اوصف حبي الك بس بكلمات وبنهاايةة السنة بدي اقلك بحببككك وببدايتها وللابدد بحببككك كثيييررر ♥️♥️♥️.',
  letterClosing: 'إلك للأبد، من كل قلبي',
  favorites: [
    {
      id: 'fav-eyes',
      title: 'عيونك الحلوين',
      clue: 'أكثر شيء بحبو فيكي بكل هالدنيا',
      note: 'عيونك هم أكثر إشي بحبو، ولمّا أطلع فيهم بنسى كل شي حولي... يا نور عيوني وعوض عمري.',
      detailLabel: 'أغلى ما عندي',
      imageKey: 'eyes',
    },
    {
      id: 'fav-hands',
      title: 'وعدي إلك ما أتركك',
      clue: 'وعد من قلبي ما رح يتغيّر أبداً',
      note: 'بوعدك أضل جنبك وما أتركك أبداً، وأحارب الدنيا كلها عشانك وعشان أشوفك مبسوطة ومرتاحة.',
      detailLabel: 'عهد بيني وبينك',
      imageKey: 'hands',
    },
    {
      id: 'fav-roses',
      title: 'أحلى صدفة بحياتي',
      clue: 'أجمل إشي صار معي بهالسنة',
      note: 'عرفتك جديد بس أقسم بالله حبيتك من كل قلبي... أنتِ أحن وأحسن إنسانة عرفتها بكل عمري.',
      detailLabel: 'ختامها مسك',
      imageKey: 'roses',
    },
    {
      id: 'fav-stars',
      title: 'بداية سنتنا الجديدة',
      clue: 'أول أمنية بدخل فيها ٢٠٢٧',
      note: 'نهاية هالسنة حلوة لأنك فيها، وبداية ٢٠٢٧ أجمل لأنها رح تكون معكِ أنتِ وبس يا حبيبة قلبي.',
      detailLabel: 'أول ليلة في ٢٠٢٧',
      imageKey: 'stars',
    },
    {
      id: 'fav-sunset',
      title: 'طول العمر سوا',
      clue: 'الشي اللي بتمنّاه لكل سنيننا الجاية',
      note: 'إن شاء الله نضل مع بعض للأبد... لو أضل أكتب من هون لبكرا مستحيل أوفيكي حقك، بحبك كثير ♥️',
      detailLabel: 'للأبد يا رموستي',
      imageKey: 'sunset',
    },
  ],
  reasons: [
    {
      id: 'r-1',
      text: 'حنيتك الي',
      whisper: 'أدفى إشي فيكي يا رموستي',
    },
    {
      id: 'r-2',
      text: 'اعطيتني محبة ما عمري اخذتها',
      whisper: 'محبة صادقة من القلب',
    },
    {
      id: 'r-3',
      text: 'ثقتك فيي',
      whisper: 'أغلى إشي عندي وبفتخر فيه',
    },
  ],
  memories: [
    {
      id: 'm-1',
      period: 'أول ما عرفتك',
      title: 'أحلى صدفة بكل عمري',
      description: 'من وقت ما دخلتي حياتي، كل شي صار أهدى وأدفى وأجمل من قبل.',
    },
    {
      id: 'm-2',
      period: 'كل يوم مرق علينا',
      title: 'حبيتك من كل قلبي',
      description: 'حتى لو عرفتك جديد، بس إحساسي معكِ كأني بعرفك من سنين طويلة.',
    },
    {
      id: 'm-3',
      period: 'نهاية السنة',
      title: 'السنة جد ختامها مسك',
      description: 'أحلى شي صار معي بكل السنة إنك فيها، وإنك صرتي حبيبتي ومرتي وكل حياتي.',
    },
    {
      id: 'm-4',
      period: 'بداية ٢٠٢٧',
      title: 'أول سنة جديدة وإحنا سوا',
      description: 'وإن شاء الله تكون بداية سنين طويلة مع بعض وما نفترق أبداً.',
    },
  ],
  vouchers: [
    {
      id: 'v-1',
      title: 'إني أضل جنبك وما أتركك',
      subtitle: 'وعد ما إله تاريخ انتهاء',
      description: 'شو ما صار وشو ما تغيّرت الأيام، مكاني دايماً جنبك ومعك.',
      validFor: 'طول العمر إن شاء الله',
    },
    {
      id: 'v-2',
      title: 'أحارب الدنيا كلها عشانك',
      subtitle: 'سندك وأمانك دايماً',
      description: 'كل همك همي، وكل فرحك فرحي... وما بخلي شي يضايق عيونك الحلوين.',
      validFor: 'دائماً وأبداً',
    },
    {
      id: 'v-3',
      title: 'مشوار وسهرة حلوة إلك',
      subtitle: 'وين ما بدك ومثل ما بتحبي',
      description: 'بأقرب وقت نطلع سوا على المكان اللي بتختاريه، ونحتفل ببداية سنتنا الجديدة.',
      validFor: 'بأول فرصة في ٢٠٢٧',
    },
    {
      id: 'v-4',
      title: 'أضل أحبك أكثر كل يوم',
      subtitle: 'ببداية السنة وبكل أيامها',
      description: 'بنهاية السنة بحبك، وببدايتها بحبك، وللأبد بحبك كثير يا رموستي.',
      validFor: 'للأبد ♥️',
    },
  ],
  finaleTitle: 'بحبك كثير يا رموستي ♥️♥️♥️',
  finaleMessage:
    'بنهاية السنة بدي أقلك بحبك، وببدايتها وللأبد بحبك كثير... كل عام وأنتِ بألف خير يا حبيبتي ومرتي وكل حياتي.',
  songTitle: 'معاك قلبي',
  songArtist: 'عمرو دياب',
  songLyric: 'مليش غيرك حبيب قلبي يا أحلى ملاك',
  songUrl: 'https://www.youtube.com/watch?v=hy4qC7CTQTg',
  accessPasscode: '28-12-2026',
};
