/**
 * ============================================================================
 * WARRIOR CLUB KSA — VERIFIED BILINGUAL DATA (ARABIC + ENGLISH)
 * ============================================================================
 * جميع الأسعار، الأوقات، الفئات العمرية، وأسماء المدربين مطابقة لبيانات النادي الرسمية.
 * لتحديث الصور لاحقاً، استبدل الملفات داخل public/images/ بنفس الاسم أو عدّل المسار هنا.
 */

export const DISCIPLINES = [
  {
    id: 'mma',
    image: './images/mma-grappling.jpg',
    tag: { ar: 'فنون قتالية مختلطة', en: 'MIXED MARTIAL ARTS' },
    title: { ar: 'الفنون القتالية المختلطة (MMA)', en: 'MMA & Striking Fusion' },
    desc: {
      ar: 'منهج قتالي متكامل يدمج القتال الوقوفي، الإسقاطات، والتحكم الأرضي في بيئة تدريبية آمنة ومنظمة بإشراف الكابتن رائد الجازي.',
      en: 'A structured combat curriculum blending stand-up striking, takedowns, and ground control in a safe, disciplined arena led by Coach Raed Al-Jazi.',
    },
  },
  {
    id: 'boxing',
    image: './images/boxing-session.jpg',
    tag: { ar: 'ملاكمة احترافية', en: 'PURE BOXING' },
    title: { ar: 'الملاكمة (Boxing)', en: 'Technical Boxing' },
    desc: {
      ar: 'تأسيس دقيق لحركة القدمين، الدفاع، التوقيت، وقوة اللكمات على الأكياس والميتس بإشراف الكابتن إسلام الأمير لجميع المستويات.',
      en: 'Precision footwork, defensive mechanics, timing, and heavy-bag conditioning led by Coach Islam Al-Amir for beginners through competitive fighters.',
    },
  },
  {
    id: 'wrestling',
    image: './images/personal-training.jpg',
    tag: { ar: 'مصارعة وجوجيتسو', en: 'WRESTLING & BJJ NO-GI' },
    title: { ar: 'المصارعة والجوجيتسو (BJJ No-Gi)', en: 'Wrestling & BJJ No-Gi' },
    desc: {
      ar: 'بناء القوة الوظيفية، التوازن، مهارات السيطرة، والقتال الأرضي بدون بدلة كركيزة أساسية لبرنامج الفنون القتالية المختلطة.',
      en: 'Functional strength, takedown dominance, balance, and submission grappling without the gi — forming the grappling core of our MMA program.',
    },
  },
  {
    id: 'kids',
    image: './images/kids-training.jpg',
    tag: { ar: 'الأشبال والناشئون', en: 'KIDS & YOUTH' },
    title: { ar: 'برامج الأولاد والناشئين (5–17 سنة)', en: 'Boys & Youth Programs (Ages 5–17)' },
    desc: {
      ar: 'حصص مخصصة للأولاد والناشئين تُعزز الانضباط، الثقة بالنفس، الدفاع عن النفس، واللياقة البدنية ضمن فئات عمرية مفصولة وآمنة.',
      en: 'Age-separated classes for boys and teens building discipline, self-confidence, self-defense fundamentals, and athletic coordination.',
    },
  },
];

export const COACHES = [
  {
    id: 'raed',
    initials: { ar: 'ر.ج', en: 'RJ' },
    name: { ar: 'كابتن رائد الجازي', en: 'Coach Raed Al-Jazi' },
    role: {
      ar: 'مدرب الفنون القتالية المختلطة (MMA · المصارعة · BJJ No-Gi)',
      en: 'Head Coach — MMA, Wrestling & BJJ No-Gi',
    },
    bio: {
      ar: 'يقود منظومة الفنون القتالية المختلطة والقتال الأرضي في وارير كلوب، مع تركيز عالٍ على التدرج الفني الآمن، بناء الأساس القتالي الصحيح للأطفال والناشئين، ورفع الكفاءة البدنية والذهنية للكبار.',
      en: 'Leads the Mixed Martial Arts and grappling curriculum at Warrior Club, focusing on structured technical progression, safe foundational development for boys and youth, and peak conditioning for adults.',
    },
    specialties: {
      ar: ['فنون قتالية مختلطة MMA', 'مصارعة Wrestling', 'جوجيتسو BJJ No-Gi', 'تدريب شخصي حسب التنسيق'],
      en: ['MMA', 'Wrestling', 'BJJ No-Gi', '1-on-1 Personal Training'],
    },
    groups: {
      ar: 'أطفال (5–8) · ناشئون (9–17) · كبار (18+)',
      en: 'Kids (5–8) · Youth (9–17) · Adults (18+)',
    },
  },
  {
    id: 'islam',
    initials: { ar: 'إ.أ', en: 'IA' },
    name: { ar: 'كابتن إسلام الأمير', en: 'Coach Islam Al-Amir' },
    role: {
      ar: 'مدرب الملاكمة (Boxing)',
      en: 'Head Coach — Boxing',
    },
    bio: {
      ar: 'يتخصص في تدريب الملاكمة بأسسها الأكاديمية الحديثة، من ضبط الوقفة وحركة القدمين والتنفس حتى الجولات التكتيكية وتطوير السرعة والقوة لجميع الفئات العمرية من عمر 8 سنوات فما فوق.',
      en: 'Specializes in classical and modern boxing methodology — from stance, footwork, and defensive guard to pad combinations, conditioning, and tactical drills for ages 8 and above.',
    },
    specialties: {
      ar: ['ملاكمة فنية Boxing', 'عمل الميتس والأكياس', 'لياقة الملاكمة القتالية', 'تدريب شخصي حسب التنسيق'],
      en: ['Technical Boxing', 'Pad & Bag Mechanics', 'Combat Conditioning', '1-on-1 Personal Training'],
    },
    groups: {
      ar: 'أطفال (8–10) · ناشئون (9–17) · كبار (18+)',
      en: 'Kids (8–10) · Youth (9–17) · Adults (18+)',
    },
  },
];

/**
 * Exact Verified Weekly Schedule — Men & Boys Only (رجال وأولاد فقط)
 */
export const SCHEDULE_ITEMS = [
  {
    id: 'mma-5-8',
    discipline: 'mma',
    ageGroup: 'kids',
    title: { ar: 'الفنون القتالية — أشبال', en: 'Martial Arts — Kids' },
    coach: { ar: 'كابتن رائد الجازي', en: 'Coach Raed Al-Jazi' },
    age: { ar: '5 – 8 سنوات', en: 'Ages 5–8' },
    days: { ar: 'الأحد · الثلاثاء · الخميس', en: 'Sun · Tue · Thu' },
    frequency: { ar: '3 أيام في الأسبوع', en: '3 Days / Week' },
    time: '3:00 – 3:45 PM',
    timeAr: '3:00 – 3:45 مساءً',
  },
  {
    id: 'boxing-8-10',
    discipline: 'boxing',
    ageGroup: 'kids',
    title: { ar: 'الملاكمة — أشبال', en: 'Boxing — Kids' },
    coach: { ar: 'كابتن إسلام الأمير', en: 'Coach Islam Al-Amir' },
    age: { ar: '8 – 10 سنوات', en: 'Ages 8–10' },
    days: { ar: 'السبت · الاثنين · الأربعاء', en: 'Sat · Mon · Wed' },
    frequency: { ar: '3 أيام في الأسبوع', en: '3 Days / Week' },
    time: '3:00 – 3:45 PM',
    timeAr: '3:00 – 3:45 مساءً',
  },
  {
    id: 'mma-9-17',
    discipline: 'mma',
    ageGroup: 'youth',
    title: { ar: 'الفنون القتالية — ناشئون', en: 'Martial Arts — Youth' },
    coach: { ar: 'كابتن رائد الجازي', en: 'Coach Raed Al-Jazi' },
    age: { ar: '9 – 17 سنة', en: 'Ages 9–17' },
    days: { ar: 'من السبت إلى الخميس', en: 'Saturday – Thursday' },
    frequency: { ar: '3 أيام مرنة أو 6 أيام / أسبوع', en: '3 Flexible or 6 Days / Week' },
    time: '4:00 – 5:00 PM',
    timeAr: '4:00 – 5:00 مساءً',
  },
  {
    id: 'boxing-9-17',
    discipline: 'boxing',
    ageGroup: 'youth',
    title: { ar: 'الملاكمة — ناشئون', en: 'Boxing — Youth' },
    coach: { ar: 'كابتن إسلام الأمير', en: 'Coach Islam Al-Amir' },
    age: { ar: '9 – 17 سنة', en: 'Ages 9–17' },
    days: { ar: 'من السبت إلى الخميس', en: 'Saturday – Thursday' },
    frequency: { ar: '3 أيام مرنة أو 6 أيام / أسبوع', en: '3 Flexible or 6 Days / Week' },
    time: '5:00 – 6:00 PM',
    timeAr: '5:00 – 6:00 مساءً',
  },
  {
    id: 'boxing-18-plus',
    discipline: 'boxing',
    ageGroup: 'adults',
    title: { ar: 'الملاكمة — كبار', en: 'Boxing — Adults' },
    coach: { ar: 'كابتن إسلام الأمير', en: 'Coach Islam Al-Amir' },
    age: { ar: '18+ سنة', en: 'Ages 18+' },
    days: { ar: 'من السبت إلى الخميس', en: 'Saturday – Thursday' },
    frequency: { ar: '3 أيام مرنة أو 6 أيام / أسبوع', en: '3 Flexible or 6 Days / Week' },
    time: '6:30 – 7:45 PM',
    timeAr: '6:30 – 7:45 مساءً',
  },
  {
    id: 'mma-18-plus',
    discipline: 'mma',
    ageGroup: 'adults',
    title: { ar: 'الفنون القتالية — كبار', en: 'Martial Arts — Adults' },
    coach: { ar: 'كابتن رائد الجازي', en: 'Coach Raed Al-Jazi' },
    age: { ar: '18+ سنة', en: 'Ages 18+' },
    days: { ar: 'من السبت إلى الخميس', en: 'Saturday – Thursday' },
    frequency: { ar: '3 أيام مرنة أو 6 أيام / أسبوع', en: '3 Flexible or 6 Days / Week' },
    time: '7:45 – 9:00 PM',
    timeAr: '7:45 – 9:00 مساءً',
  },
];

/**
 * Exact Verified Membership Pricing (SAR)
 */
export const PRICING_DATA = {
  mma: {
    label: { ar: 'الفنون القتالية (MMA · مصارعة · BJJ)', en: 'Martial Arts (MMA · Wrestling · BJJ)' },
    tiers: [
      {
        id: 'bronze',
        name: { ar: 'برونزي', en: 'Bronze' },
        duration: { ar: 'اشتراك شهر واحد', en: '1 Month Membership' },
        price3: 420,
        price6: 600,
        featured: false,
      },
      {
        id: 'silver',
        name: { ar: 'فضي', en: 'Silver' },
        duration: { ar: 'اشتراك 3 أشهر', en: '3 Months Membership' },
        price3: 1000,
        price6: 1400,
        featured: false,
      },
      {
        id: 'gold',
        name: { ar: 'ذهبي', en: 'Gold' },
        duration: { ar: 'اشتراك 6 أشهر', en: '6 Months Membership' },
        price3: 1700,
        price6: 2200,
        featured: true,
        badge: { ar: 'الأكثر اختياراً', en: 'Most Popular' },
      },
      {
        id: 'platinum',
        name: { ar: 'بلاتينيوم', en: 'Platinum' },
        duration: { ar: 'اشتراك سنة كاملة', en: '12 Months Membership' },
        price3: 2800,
        price6: 3700,
        featured: false,
        badge: { ar: 'أفضل قيمة', en: 'Best Value' },
      },
    ],
  },
  boxing: {
    label: { ar: 'الملاكمة (Boxing)', en: 'Boxing' },
    tiers: [
      {
        id: 'bronze',
        name: { ar: 'برونزي', en: 'Bronze' },
        duration: { ar: 'اشتراك شهر واحد', en: '1 Month Membership' },
        price3: 400,
        price6: 570,
        featured: false,
      },
      {
        id: 'silver',
        name: { ar: 'فضي', en: 'Silver' },
        duration: { ar: 'اشتراك 3 أشهر', en: '3 Months Membership' },
        price3: 970,
        price6: 1370,
        featured: false,
      },
      {
        id: 'gold',
        name: { ar: 'ذهبي', en: 'Gold' },
        duration: { ar: 'اشتراك 6 أشهر', en: '6 Months Membership' },
        price3: 1670,
        price6: 2170,
        featured: true,
        badge: { ar: 'الأكثر اختياراً', en: 'Most Popular' },
      },
      {
        id: 'platinum',
        name: { ar: 'بلاتينيوم', en: 'Platinum' },
        duration: { ar: 'اشتراك سنة كاملة', en: '12 Months Membership' },
        price3: 2770,
        price6: 3670,
        featured: false,
        badge: { ar: 'أفضل قيمة', en: 'Best Value' },
      },
    ],
  },
};

/**
 * Initial Club Pro Shop Showcase (Option A: Order via WhatsApp — ready to update with final inventory)
 */
export const PRODUCTS = [
  {
    id: 'boxing-gloves',
    category: 'gloves',
    image: './images/gear-gloves.jpg',
    tag: { ar: 'قلافز ملاكمة', en: 'BOXING GLOVES' },
    name: { ar: 'قلافز ملاكمة احترافية — إصدار النادي', en: 'Pro Leather Boxing Gloves — Club Edition' },
    desc: {
      ar: 'تبطين متعدد الطبقات لحماية المفصل والمعصم في تمارين الأكياس والميتس والجولات التدريبية.',
      en: 'Multi-layer impact foam with reinforced wrist support engineered for heavy bag, mitts, and sparring sessions.',
    },
    sizes: ['10 oz', '12 oz', '14 oz', '16 oz'],
    availability: { ar: 'متوفر عبر فرع النادي / واتساب', en: 'Available via Club / WhatsApp' },
  },
  {
    id: 'shinguards-pro',
    category: 'protection',
    image: './images/gear-shinguards.jpg',
    tag: { ar: 'شنكار وحماية', en: 'SHINGUARDS' },
    name: { ar: 'شنكار (واقي ساق وقدم) للفنون القتالية', en: 'Combat Leather Shinguards (MMA)' },
    desc: {
      ar: 'حماية كاملة للساق ومشط القدم بتثبيت مزدوج لا ينزلق أثناء حصص الـ MMA والقتال الوقوفي.',
      en: 'Full shin and instep coverage with dual hook-and-loop strapping built for intense MMA striking drills.',
    },
    sizes: ['S', 'M', 'L', 'XL'],
    availability: { ar: 'متوفر عبر فرع النادي / واتساب', en: 'Available via Club / WhatsApp' },
  },
  {
    id: 'mma-gloves',
    category: 'gloves',
    image: './images/gear-shinguards.jpg',
    tag: { ar: 'قلافز MMA', en: 'MMA GLOVES' },
    name: { ar: 'قلافز فنون قتالية مختلطة (MMA)', en: 'Open-Palm MMA Sparring Gloves' },
    desc: {
      ar: 'تصميم مفتوح الأصابع يجمع بين حماية اليد والمرونة الكاملة للإمساك والمصارعة والـ BJJ No-Gi.',
      en: 'Ergonomic open-finger design balancing knuckle protection with unrestricted grappling and clinch control.',
    },
    sizes: ['S/M', 'L/XL'],
    availability: { ar: 'متوفر عبر فرع النادي / واتساب', en: 'Available via Club / WhatsApp' },
  },
  {
    id: 'wraps-mouthguard',
    category: 'accessories',
    image: './images/gear-wraps.jpg',
    tag: { ar: 'رباطات وملحقات', en: 'WRAPS & PROTECTION' },
    name: { ar: 'طقم رباط يد (4.5م) + واقي أسنان + حبل قفز', en: 'Hand Wraps (4.5m) + Mouthguard & Jump Rope Kit' },
    desc: {
      ar: 'المستلزمات الأساسية اليومية لكل متدرب لحماية اليدين والأسنان وتطوير لياقة القدمين.',
      en: 'Essential daily training kit: semi-elastic cotton hand wraps, protective mouthguard with case, and speed rope.',
    },
    sizes: ['Standard'],
    availability: { ar: 'متوفر عبر فرع النادي / واتساب', en: 'Available via Club / WhatsApp' },
  },
  {
    id: 'warrior-apparel',
    category: 'apparel',
    image: './images/gear-apparel.jpg',
    tag: { ar: 'ملابس تدريب', en: 'CLUB APPAREL' },
    name: { ar: 'طقم راش قارد وشورت قتالي — وارير كلوب', en: 'Warrior Compression Rashguard & Fight Shorts' },
    desc: {
      ar: 'خامة رياضية مرنة مضادة للاحتكاك ومناسبة لحصص الـ BJJ No-Gi والمصارعة والملاكمة.',
      en: 'Moisture-wicking athletic compression rashguard and tear-resistant fight shorts built for No-Gi BJJ, wrestling, and boxing.',
    },
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    availability: { ar: 'متوفر عبر فرع النادي / واتساب', en: 'Available via Club / WhatsApp' },
  },
];

/**
 * Club Media Gallery (Generated Cinematic Previews + Direct Instagram/TikTok Reels Links)
 * Replace any image path in public/images/ or attach local mp4 files in public/videos/ anytime.
 */
export const MEDIA_GALLERY = [
  {
    id: 'arena',
    type: 'photo',
    image: './images/hero-arena.jpg',
    title: { ar: 'صالة التدريب والقفص القتالي', en: 'Main Combat Arena & Octagon' },
    tag: { ar: 'مرافق النادي', en: 'FACILITY' },
  },
  {
    id: 'boxing',
    type: 'photo',
    image: './images/boxing-session.jpg',
    title: { ar: 'حصص الملاكمة والعمل على الأكياس', en: 'Heavy Bag & Boxing Mechanics' },
    tag: { ar: 'الملاكمة', en: 'BOXING' },
  },
  {
    id: 'mma',
    type: 'photo',
    image: './images/mma-grappling.jpg',
    title: { ar: 'تمارين المصارعة والـ BJJ No-Gi', en: 'Wrestling & BJJ No-Gi Mats' },
    tag: { ar: 'فنون قتالية', en: 'MMA & GRAPPLING' },
  },
  {
    id: 'kids',
    type: 'photo',
    image: './images/kids-training.jpg',
    title: { ar: 'تدريب الأشبال والناشئين (5–17 سنة)', en: 'Boys & Youth Classes (Ages 5–17)' },
    tag: { ar: 'برامج الأولاد', en: 'YOUTH PROGRAM' },
  },
  {
    id: 'pt',
    type: 'photo',
    image: './images/personal-training.jpg',
    title: { ar: 'جلسات التدريب الشخصي 1-on-1', en: '1-on-1 Personal Coaching' },
    tag: { ar: 'تدريب شخصي', en: 'PERSONAL TRAINING' },
  },
  {
    id: 'gear',
    type: 'photo',
    image: './images/gear-gloves.jpg',
    title: { ar: 'معدات ومتجر النادي', en: 'Club Pro Shop Gear' },
    tag: { ar: 'المعدات', en: 'PRO SHOP' },
  },
];

export const CLASS_CONTENT = {
  mma: {
    heading: { ar: 'وش نسوي في حصة الفنون القتالية (MMA)؟', en: 'What Happens Inside an MMA Class?' },
    sub: {
      ar: 'حصة متكاملة مصممة بالتدرج تجمع بين اللياقة، القتال الوقوفي، المصارعة، والجوجيتسو (BJJ No-Gi) بإشراف كابتن رائد الجازي.',
      en: 'A structured progression blending combat conditioning, stand-up striking, wrestling, and BJJ No-Gi led by Coach Raed Al-Jazi.',
    },
    duration: { ar: '45 – 75 دقيقة حسب الفئة', en: '45 – 75 min by age group' },
    coachId: 'raed',
    image: './images/mma-grappling.jpg',
    steps: [
      {
        icon: 'flame',
        title: { ar: 'الإحماء واللياقة القتالية', en: 'Warm-Up & Mobility' },
        desc: {
          ar: 'تجهيز المفاصل، تمارين مرونة، وحركة وظيفية ترفع نبض القلب وتحمي من الإصابات.',
          en: 'Joint activation, dynamic mobility, and combat conditioning drills to prevent injury.',
        },
      },
      {
        icon: 'zap',
        title: { ar: 'القتال الوقوفي (Striking)', en: 'Stand-Up Striking' },
        desc: {
          ar: 'تعلم اللكمات والركلات والمرفقين مع ضبط المسافة والتوازن وتناسق الهجوم.',
          en: 'Punches, kicks, distance control, and balanced striking combinations.',
        },
      },
      {
        icon: 'grappling',
        title: { ar: 'المصارعة والإسقاطات (Wrestling)', en: 'Wrestling & Takedowns' },
        desc: {
          ar: 'تقنيات الإسقاط الآمن، الدفاع ضد الإسقاط، والسيطرة الجسدية وتوازن الجسم.',
          en: 'Safe takedowns, takedown defense, clinch control, and body leverage.',
        },
      },
      {
        icon: 'shield',
        title: { ar: 'القتال الأرضي (BJJ No-Gi)', en: 'Ground Game (BJJ No-Gi)' },
        desc: {
          ar: 'أساسيات التثبيت، التخلص من المسكات، والتحكم الأرضي بدون بدلة بطريقة عملية.',
          en: 'Positional control, escapes, and practical submission grappling without the gi.',
        },
      },
      {
        icon: 'users',
        title: { ar: 'تطبيق عملي منظّم', en: 'Guided Partner Drills' },
        desc: {
          ar: 'تطبيق ثنائي تدريجي وآمن حسب مستوى كل متدرب وتصحيح فوري من الكابتن.',
          en: 'Controlled partner application matched to skill level with direct coach feedback.',
        },
      },
    ],
  },
  boxing: {
    heading: { ar: 'وش نسوي في حصة الملاكمة (Boxing)؟', en: 'What Happens Inside a Boxing Class?' },
    sub: {
      ar: 'تدريب ملاكمة أكاديمي يبني الأساس الصحيح من الوقفة وحركة القدمين حتى الدفاع والعمل على الأكياس والميتس بإشراف كابتن إسلام الأمير.',
      en: 'Structured boxing fundamentals covering footwork, punch mechanics, defense, and bag/mitt rounds led by Coach Islam Al-Amir.',
    },
    duration: { ar: '45 – 75 دقيقة حسب الفئة', en: '45 – 75 min by age group' },
    coachId: 'islam',
    image: './images/boxing-session.jpg',
    steps: [
      {
        icon: 'flame',
        title: { ar: 'الإحماء ونط الحبل', en: 'Warm-Up & Jump Rope' },
        desc: {
          ar: 'تنشيط اللياقة والتنفس، حبل القفز، وتقوية الكتف والمعصم قبل لبس القلافز.',
          en: 'Cardio activation, jump rope rhythm, and shoulder/wrist prep before gloves.',
        },
      },
      {
        icon: 'target',
        title: { ar: 'الوقفة وحركة القدمين', en: 'Stance & Footwork' },
        desc: {
          ar: 'ضبط وقفة الملاكم، التوازن، والتحرك السريع للأمام والخلف والزوايا.',
          en: 'Balanced boxing stance, distance management, and sharp directional angles.',
        },
      },
      {
        icon: 'boxing',
        title: { ar: 'اللكمات والتشكيلات', en: 'Punches & Combinations' },
        desc: {
          ar: 'إتقان اللكمات الأساسية (الجب، الكروس، الهوك، الأبركت) وربطها بتوقيت دقيق.',
          en: 'Mastering jab, cross, hook, and uppercut mechanics in fluid combinations.',
        },
      },
      {
        icon: 'shield',
        title: { ar: 'الدفاع والتفادي', en: 'Defense & Head Movement' },
        desc: {
          ar: 'تغطية الحارس، تفادي اللكمات، والرد المضاد السريع بثبات وهدوء.',
          en: 'Tight guard, slipping, rolling, and composed counter-punching reflexes.',
        },
      },
      {
        icon: 'award',
        title: { ar: 'جولات الأكياس والميتس', en: 'Heavy Bag & Mitt Rounds' },
        desc: {
          ar: 'جولات عملية على أكياس الملاكمة وميتس المدرب لرفع القوة والتحمل البدني.',
          en: 'Structured rounds on heavy bags and coach focus mitts to build power and stamina.',
        },
      },
    ],
  },
};

export const FAQS = [
  {
    q: {
      ar: 'هل أحتاج لخبرة سابقة أو لياقة عالية قبل التسجيل؟',
      en: 'Do I need prior martial arts experience or high fitness before joining?',
    },
    a: {
      ar: 'إطلاقاً. جميع برامجنا في الملاكمة والفنون القتالية مصممة بالتدرج من الصفر؛ يبدأ المبتدئ بتعلم الأساسيات والوقفة الصحيحة وترتفع لياقته تدريجياً خلال الأسابيع الأولى بإشراف مباشر من المدربين.',
      en: 'Not at all. Every Boxing and MMA program is structured progressively from the ground up. Beginners learn fundamentals and stance first while building fitness safely under direct coach supervision.',
    },
  },
  {
    q: {
      ar: 'لمن يُتاح الاشتراك في النادي؟ وهل توجد برامج للأطفال؟',
      en: 'Who can join Warrior Club, and do you offer kids programs?',
    },
    a: {
      ar: 'النادي مخصص للرجال والأولاد فقط، بفئات عمرية مفصولة ومنظمة: أطفال فنون قتالية (5–8 سنوات)، أطفال ملاكمة (8–10 سنوات)، ناشئون (9–17 سنة)، وكبار (18+ سنة).',
      en: 'Warrior Club is exclusively for men and boys, organized into dedicated age groups: Kids Martial Arts (5–8), Kids Boxing (8–10), Youth (9–17), and Adults (18+).',
    },
  },
  {
    q: {
      ar: 'كيف يعمل عرض تجربة الـ 3 أيام المجانية؟',
      en: 'How does the 3-day free trial work?',
    },
    a: {
      ar: 'سجّل بياناتك من خلال نافذة العرض أو صفحة «سجل اهتمامك»، وبعدها تواصل معنا بضغطة زر عبر واتساب النادي لتأكيد موعد أول حصة تجريبية مناسبة لفئتك العمرية ورياضتك المفضلة.',
      en: 'Submit your details through the trial popup or Register Interest page, then tap the pre-filled WhatsApp button to confirm your first session time according to your age group and chosen discipline.',
    },
  },
  {
    q: {
      ar: 'ما الفرق بين باقة 3 أيام في الأسبوع وباقة 6 أيام في الأسبوع؟',
      en: 'What is the difference between the 3-day and 6-day weekly plans?',
    },
    a: {
      ar: 'في نظام 3 أيام في الأسبوع، تختار الأيام الثلاثة بحرية حسب جدولك وتفرغك من السبت إلى الخميس (باستثناء فئات الأشبال 5–10 سنوات فلها أيام ثابتة محددة). أما نظام 6 أيام فيتيح لك الحضور طوال أيام الأسبوع من السبت للخميس لتطور أسرع.',
      en: 'With the 3-day/week plan, trainees freely choose any 3 days from Saturday to Thursday that fit their schedule (kids classes ages 5–10 run on dedicated fixed 3-day schedules). The 6-day plan unlocks full Saturday–Thursday attendance for accelerated progression.',
    },
  },
  {
    q: {
      ar: 'هل يتوفر الاشتراك بالتقسيط عبر تمارا وتابي؟',
      en: 'Are Tamara and Tabby installment options available?',
    },
    a: {
      ar: 'نعم، يتوفر نظام الاشتراك عبر تمارا (Tamara) وتابي (Tabby) لتسهيل تقسيط باقات النادي بكل مرونة. تواصل معنا عبر الواتساب أو عند زيارتك للنادي لإتمام الاشتراك.',
      en: 'Yes, both Tamara and Tabby installment payment options are available for Warrior Club memberships. Contact us on WhatsApp or at the front desk in Saihat to activate your plan.',
    },
  },
  {
    q: {
      ar: 'كيف يمكنني حجز التدريب الشخصي (Personal Training)؟',
      en: 'How do I book Personal Training (1-on-1)?',
    },
    a: {
      ar: 'التدريب الشخصي متاح في الملاكمة مع الكابتن إسلام الأمير وفي الفنون القتالية والمصارعة والـ BJJ مع الكابتن رائد الجازي، ويكون حسب التنسيق المباشر مع إدارة النادي أو المدرب لتحديد الأوقات والهدف التدريبي.',
      en: '1-on-1 Personal Training is available in Boxing with Coach Islam Al-Amir and in MMA/Wrestling/BJJ with Coach Raed Al-Jazi by direct arrangement with the club or coach based on your schedule and goals.',
    },
  },
  {
    q: {
      ar: 'ما المعدات التي أحتاجها لأول حصة؟ وهل تتوفر في النادي؟',
      en: 'What gear do I need for my first class, and do you sell gear?',
    },
    a: {
      ar: 'لحصص التجربة يكفي ملابس رياضية مريحة وماء. وعند الاشتراك نوصي برباط يد وقلافز مناسبة (وشينكار لحصص الفنون القتالية)، وتتوفر معدات النادي مباشرة من خلال صفحة المنتجات أو الاستقبال.',
      en: 'For trial classes, comfortable athletic wear and water are all you need. Once enrolled, hand wraps and gloves (plus shinguards for MMA) are recommended — all available directly through our Club Pro Shop.',
    },
  },
  {
    q: {
      ar: 'أين يقع نادي وارير كلوب؟ وما أوقات العمل؟',
      en: 'Where is Warrior Club located, and what are the operating hours?',
    },
    a: {
      ar: 'يقع النادي في مدينة سيهات بالمنطقة الشرقية. تبدأ الحصص من السبت إلى الخميس من الساعة 3:00 عصراً حتى 9:00 مساءً حسب الفئة العمرية، ويوم الجمعة إجازة أسبوعية. يمكنك فتح الموقع مباشرة على خرائط قوقل من أسفل الصفحة.',
      en: 'Warrior Club is located in Saihat, Eastern Province, Saudi Arabia. Classes run Saturday through Thursday from 3:00 PM to 9:00 PM by age group, and Friday is our weekly rest day. Use the Google Maps link in the footer for direct navigation.',
    },
  },
];
