import { IMAGES, type BlogPost, type Locale } from './content';

export type VisaTrack = 'Both' | 'Local Transfer' | 'New Visa';
export type RoleGroup = 'Construction' | 'Logistics' | 'MEP' | 'Cleaning';

export interface OpenRole {
  id: string;
  title: Record<Locale, string>;
  group: RoleGroup;
  visaTrack: VisaTrack;
  location: Record<Locale, string>;
  contractType: Record<Locale, string>;
  benefits: Record<Locale, string>;
  requirements: Record<Locale, string[]>;
}

export interface DocumentCheckItem {
  id: string;
  label: Record<Locale, string>;
  appliesTo: 'all' | 'local' | 'overseas';
}

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'role-masons-plasterers',
    title: {
      en: 'Masons, Plasterers & Tile Fixers',
      ar: 'بناءون ومليسّون وفنيو بلاط وسيراميك',
    },
    group: 'Construction',
    visaTrack: 'Both',
    location: { en: 'Kuwait City, Hawally & South Kuwait', ar: 'مدينة الكويت، حولي، وجنوب الكويت' },
    contractType: { en: 'Full-Time · Article 18 Sponsorship', ar: 'دوام كامل · كفالة مادة 18' },
    benefits: {
      en: 'Housing + Daily Transport + Overtime Pay',
      ar: 'سكن + نقل يومي + أجر إضافي',
    },
    requirements: {
      en: [
        '2+ years block work, plastering, or ceramic tiling experience',
        'Ability to pass practical site trade evaluation',
        'Valid passport (6+ months) or transferable Kuwait Civil ID',
      ],
      ar: [
        'خبرة سنتين فأكثر في البناء أو اللياسة أو تركيب البلاط',
        'اجتياز الاختبار العملي في الموقع',
        'جواز سفر ساري المفعول (6 أشهر+) أو بطاقة مدنية كويتية قابلة للتحويل',
      ],
    },
  },
  {
    id: 'role-carpenters-steelfixers',
    title: {
      en: 'Shuttering Carpenters & Steel Fixers',
      ar: 'نجارو مسلح وحدادون إنشائيون',
    },
    group: 'Construction',
    visaTrack: 'Both',
    location: { en: 'Sabhan, Ahmadi & New Housing Zones', ar: 'صبحان، الأحمدي، والمناطق السكنية الجديدة' },
    contractType: { en: 'Full-Time · Article 18 Sponsorship', ar: 'دوام كامل · كفالة مادة 18' },
    benefits: {
      en: 'Housing + Daily Transport + PPE Provided',
      ar: 'سكن + نقل يومي + معدات سلامة',
    },
    requirements: {
      en: [
        'Experience in concrete formwork, rebar cutting, and tying',
        'Basic reading of construction layout drawings preferred',
        'Physically fit and committed to site safety standards',
      ],
      ar: [
        'خبرة في أعمال الشدات الخشبية وقص وتربيط حديد التسليح',
        'يفضل الإلمام بقراءة المخططات الإنشائية',
        'لياقة بدنية والالتزام بقواعد السلامة المهنية',
      ],
    },
  },
  {
    id: 'role-warehouse-loaders',
    title: {
      en: 'Warehouse Loaders, Pickers & Packers',
      ar: 'عمال مستودعات وتحميل وتغليف',
    },
    group: 'Logistics',
    visaTrack: 'Both',
    location: { en: 'Shuwaikh, Sabhan & Sulaibiya', ar: 'الشويخ، صبحان، والصليبية' },
    contractType: { en: 'Full-Time · Day or Night Shift', ar: 'دوام كامل · ورديات صباحية أو مسائية' },
    benefits: {
      en: 'Housing + Bus Transport + Bank Salary',
      ar: 'سكن + حافلات نقل + راتب بنكي منتظم',
    },
    requirements: {
      en: [
        'Reliable attendance and ability to handle boxed inventory safely',
        'Basic English or Arabic label reading is an advantage',
        'Open to local Kuwait transfers and new overseas work visas',
      ],
      ar: [
        'الالتزام بالمواعيد والقدرة على التعامل الآمن مع البضائع',
        'معرفة أساسية بقراءة الملصقات بالعربية أو الإنجليزية',
        'متاح للتحويل داخل الكويت أو تأشيرة عمل جديدة',
      ],
    },
  },
  {
    id: 'role-forklift-operators',
    title: {
      en: 'Licensed Forklift & Reach-Truck Operators',
      ar: 'مشغلو رافعات شوكية (رخصة كويتية)',
    },
    group: 'Logistics',
    visaTrack: 'Local Transfer',
    location: { en: 'Shuwaikh Industrial & Sulaibiya', ar: 'الشويخ الصناعية والصليبية' },
    contractType: { en: 'Full-Time · Immediate Local Transfer', ar: 'دوام كامل · تحويل فوري داخل الكويت' },
    benefits: {
      en: 'Competitive Salary + Housing + Transport',
      ar: 'راتب مجزٍ + سكن + نقل للموقع',
    },
    requirements: {
      en: [
        'Valid Kuwait heavy/forklift operating license required',
        '2+ years safe warehouse racking and container loading experience',
        'Transferable Article 18 residency in Kuwait',
      ],
      ar: [
        'رخصة قيادة رافعة شوكية سارية في دولة الكويت',
        'خبرة سنتين فأكثر في تشغيل الرافعات داخل المستودعات',
        'إقامة كويتية مادة 18 قابلة للتحويل',
      ],
    },
  },
  {
    id: 'role-electricians-plumbers',
    title: {
      en: 'Building Electricians & Plumbers',
      ar: 'فنيو كهرباء مبانٍ وسباكون',
    },
    group: 'MEP',
    visaTrack: 'Both',
    location: { en: 'All 6 Kuwait Governorates', ar: 'جميع محافظات الكويت الست' },
    contractType: { en: 'Full-Time · Article 18 Sponsorship', ar: 'دوام كامل · كفالة مادة 18' },
    benefits: {
      en: 'Housing + Transport + Tool Kit Support',
      ar: 'سكن + نقل + دعم أدوات العمل',
    },
    requirements: {
      en: [
        '3+ years commercial wiring, DB panels, or sanitary plumbing work',
        'GCC or Kuwait building maintenance experience preferred',
        'Technical diploma or verified trade certificate is a plus',
      ],
      ar: [
        'خبرة 3 سنوات فأكثر في التمديدات الكهربائية أو الصحية',
        'يفضل من لديه خبرة سابقة في الكويت أو دول الخليج',
        'شهادة دبلوم فني أو شهادة خبرة معتمدة ميزة إضافية',
      ],
    },
  },
  {
    id: 'role-hvac-welders',
    title: {
      en: 'HVAC Technicians & 6G Welders',
      ar: 'فنيو تكييف مركزي ولحامون (6G)',
    },
    group: 'MEP',
    visaTrack: 'Both',
    location: { en: 'Ahmadi, Shuaiba & Kuwait City', ar: 'الأحمدي، الشعيبة، ومدينة الكويت' },
    contractType: { en: 'Full-Time · Technical Contract', ar: 'دوام كامل · عقد فني متخصص' },
    benefits: {
      en: 'Competitive Package + Housing + Transport',
      ar: 'راتب فني مجزٍ + سكن + نقل',
    },
    requirements: {
      en: [
        'Chiller, split/package AC troubleshooting or 6G pipe welding',
        'Strict adherence to electrical, hot-work, and PPE protocols',
        'Available for local transfer or overseas visa processing',
      ],
      ar: [
        'خبرة في صيانة التكييف المركزي أو لحام الأنابيب (6G)',
        'التزام صارم بقواعد السلامة الكهربائية والأعمال الساخنة',
        'متاح للتحويل الداخلي أو استخراج تأشيرة عمل جديدة',
      ],
    },
  },
  {
    id: 'role-cleaners-hospitality',
    title: {
      en: 'Commercial Cleaners, Stewards & Office Boys',
      ar: 'عمال نظافة تجارية وضيافة ومراسلون',
    },
    group: 'Cleaning',
    visaTrack: 'Both',
    location: { en: 'Kuwait City, Sharq, Salmiya & Hawally', ar: 'مدينة الكويت، شرق، السالمية، وحولي' },
    contractType: { en: 'Full-Time · Uniformed Staff', ar: 'دوام كامل · زي رسمي موحد' },
    benefits: {
      en: 'Uniforms + Housing + Daily Bus + Medical',
      ar: 'زي موحد + سكن + نقل يومي + تأمين طبي',
    },
    requirements: {
      en: [
        'Neat appearance, polite communication, and punctuality',
        'Prior office, hotel, clinic, or mall cleaning experience helpful',
        'Open to local Article 18 transfer and overseas visa applicants',
      ],
      ar: [
        'مظهر مرتب وحسن تعامل والتزام تام بالمواعيد',
        'يفضل من لديه خبرة سابقة في المكاتب أو الفنادق أو العيادات',
        'متاح للتحويل الداخلي (مادة 18) أو التأشيرات الجديدة',
      ],
    },
  },
  {
    id: 'role-general-helpers',
    title: {
      en: 'General Construction & Industrial Helpers',
      ar: 'عمالة مساعدة للمواقع الإنشائية والصناعية',
    },
    group: 'Construction',
    visaTrack: 'New Visa',
    location: { en: 'Kuwait Industrial & Project Sites', ar: 'المناطق الصناعية ومواقع المشاريع بالكويت' },
    contractType: { en: 'Full-Time · Article 18 Work Visa', ar: 'دوام كامل · تأشيرة عمل مادة 18' },
    benefits: {
      en: 'Legal Visa + Housing + Transport + PPE',
      ar: 'تأشيرة نظامية + سكن + نقل + معدات سلامة',
    },
    requirements: {
      en: [
        'Age 21–42, medically fit for active site and warehouse tasks',
        'Valid passport with at least 12 months remaining validity',
        'Clean police clearance and medical fitness report for visa',
      ],
      ar: [
        'العمر بين 21 و42 سنة مع لياقة طبية كاملة للعمل الميداني',
        'جواز سفر ساري المفعول لمدة لا تقل عن 12 شهراً',
        'شهادة خلو سوابق وفحص طبي معتمد لإجراءات التأشيرة',
      ],
    },
  },
];

export const VISA_STEPS: { number: string; title: Record<Locale, string>; body: Record<Locale, string> }[] = [
  {
    number: '01',
    title: { en: 'Submit Application & Trade Details', ar: 'تقديم الطلب وتحديد التخصص' },
    body: {
      en: 'Complete the online application form or WhatsApp our recruitment desk with your trade, years of experience, and whether you are inside or outside Kuwait.',
      ar: 'أرسل نموذج التقديم الإلكتروني أو تواصل عبر الواتساب ببيانات التخصص وسنوات الخبرة ومكان إقامتك الحالي داخل أو خارج الكويت.',
    },
  },
  {
    number: '02',
    title: { en: 'Screening & Written Job Offer', ar: 'المقابلة الفنية وعرض العمل الرسمي' },
    body: {
      en: 'Shortlisted candidates complete a brief phone or practical trade check and receive clear written salary, shift, housing, and contract terms.',
      ar: 'يخضع المرشحون لتقييم فني سريع ويحصلون على عرض عمل واضح يشمل الراتب والورديات والسكن وشروط العقد.',
    },
  },
  {
    number: '03',
    title: { en: 'Article 18 Visa or Local Transfer', ar: 'تأشيرة عمل (مادة 18) أو تحويل إقامة' },
    body: {
      en: 'For candidates in Kuwait, we process fast Article 18 sponsorship transfer. For overseas applicants, we guide GAMCA/Wafid medicals, police clearance, and visa stamping.',
      ar: 'للمتواجدين في الكويت يتم إنجاز تحويل الإقامة (مادة 18) بسرعة، وللمتقدمين من الخارج نتابع الفحص الطبي وإجراءات التأشيرة الرسمية.',
    },
  },
  {
    number: '04',
    title: { en: 'Onboarding, Housing & Site Placement', ar: 'الاستقبال والسكن والمباشرة في الموقع' },
    body: {
      en: 'Upon clearance or arrival, KMS arranges accommodation, safety induction, bank salary account setup, and placement at an active client site.',
      ar: 'فور إتمام الإجراءات أو الوصول، توفر KMS السكن والتدريب على السلامة وفتح الحساب البنكي للراتب وتوجيه العامل للموقع.',
    },
  },
];

export const DOCUMENT_CHECKLIST: DocumentCheckItem[] = [
  {
    id: 'doc-passport',
    label: {
      en: 'Valid Passport (at least 6–12 months validity remaining)',
      ar: 'جواز سفر ساري المفعول (لمدة 6 إلى 12 شهراً على الأقل)',
    },
    appliesTo: 'all',
  },
  {
    id: 'doc-civil-id',
    label: {
      en: 'Kuwait Civil ID & Transferable Article 18 Work Permit (if inside Kuwait)',
      ar: 'بطاقة مدنية كويتية وإذن عمل مادة 18 قابل للتحويل (للمتواجدين بالكويت)',
    },
    appliesTo: 'local',
  },
  {
    id: 'doc-cv-experience',
    label: {
      en: 'Updated CV, Trade Certificate, or Previous GCC Experience Proof',
      ar: 'سيرة ذاتية محدثة أو شهادة مهنية أو إثبات خبرة سابقة',
    },
    appliesTo: 'all',
  },
  {
    id: 'doc-medical-pcc',
    label: {
      en: 'Ready for Medical Fitness Test & Police Clearance (for new overseas visa)',
      ar: 'جاهزية لإجراء الفحص الطبي وشهادة حسن السيرة والسلوك (للتأشيرة الجديدة)',
    },
    appliesTo: 'overseas',
  },
  {
    id: 'doc-license',
    label: {
      en: 'Kuwait Driving or Forklift License (only if applying as operator/driver)',
      ar: 'رخصة قيادة كويتية أو رخصة رافعة شوكية (للمتقدمين لوظائف القيادة والتشغيل)',
    },
    appliesTo: 'local',
  },
];

export const WORKER_BLOG_POSTS: BlogPost[] = [
  {
    id: 'kuwait-article-18-visa-transfer-guide',
    slug: 'kuwait-article-18-work-visa-and-transfer-guide-2026',
    category: 'Labor Law',
    publishedDate: '2026-12-11',
    displayDate: { en: 'Dec 11, 2026', ar: '11 ديسمبر 2026' },
    readTime: { en: '5 min read', ar: '5 دقائق للقراءة' },
    author: { en: 'Waqas Chauhdry, CEO', ar: 'وقاص شودري، الرئيس التنفيذي' },
    title: {
      en: 'Kuwait Article 18 Work Visa & Local Transfer Guide for Job Seekers (2026)',
      ar: 'دليل تأشيرة العمل في الكويت (مادة 18) وتحويل الإقامة للباحثين عن عمل (2026)',
    },
    excerpt: {
      en: 'Everything skilled workers and helpers need to know about Kuwait Article 18 visas, required documents, medical clearance, and safe official recruitment.',
      ar: 'كل ما يحتاج العمال والفنيون معرفته حول تأشيرة العمل في الكويت (مادة 18) والمستندات المطلوبة والفحص الطبي والتقديم الآمن.',
    },
    image: IMAGES.engineers,
    imageAlt: {
      en: 'Certified industrial technicians reviewing onboarding documentation in Kuwait',
      ar: 'فنيون معتمدون يراجعون مستندات المباشرة والسلامة في الكويت',
    },
    sections: [
      {
        heading: {
          en: '1. Understanding Article 18 Private-Sector Work Sponsorship',
          ar: '1. ما هي إقامة العمل بالقطاع الأهلي (مادة 18)؟',
        },
        body: {
          en: 'Article 18 is Kuwait’s standard legal work visa for private-sector employees across construction, warehouses, MEP maintenance, and commercial cleaning. Working under an authorized sponsor guarantees your Civil ID, healthcare registration, bank-transferred monthly wages, and statutory end-of-service indemnity.',
          ar: 'إقامة المادة 18 هي التأشيرة النظامية للعمل في القطاع الأهلي بالكويت في مجالات البناء والمستودعات والصيانة والنظافة. العمل تحت كفالة شركة مرخصة يضمن لك البطاقة المدنية والتأمين الصحي وتحويل الراتب البنكي ومستحقات نهاية الخدمة.',
        },
      },
      {
        heading: {
          en: '2. Local Residency Transfer vs. New Overseas Visa',
          ar: '2. الفرق بين التحويل الداخلي في الكويت والتأشيرة الجديدة من الخارج',
        },
        body: {
          en: 'Workers already residing in Kuwait on a transferable Article 18 permit can typically complete sponsorship transfer within days once release papers are signed. Candidates applying from abroad should keep a passport valid for 12+ months, updated trade certificates, and be ready for accredited medical screening and police clearance once an offer is issued.',
          ar: 'يمكن للمقيمين داخل الكويت بإقامة مادة 18 قابلة للتحويل إتمام الانتقال سريعاً بعد الحصول على التنازل. أما المتقدمون من الخارج فيُفضّل تجهيز جواز سفر صالح لأكثر من 12 شهراً وشهادات الخبرة والاستعداد للفحص الطبي المعتمد عند صدور عرض العمل.',
        },
      },
      {
        heading: {
          en: '3. How to Stay Safe and Verify Official Recruitment',
          ar: '3. كيف تتحقق من مصداقية جهة التوظيف؟',
        },
        body: {
          en: 'Always apply directly through verified company channels, verify the official Kuwait phone line (+965 4102 8255 for KMS), and review written salary, accommodation, and shift terms before committing to any relocation or transfer.',
          ar: 'قدّم دائماً عبر القنوات الرسمية للشركة وتحقق من رقم الهاتف الكويتي الرسمي (+965 4102 8255 لشركة KMS) واطلب الاطلاع على تفاصيل الراتب والسكن والدوام كتابياً قبل اتخاذ أي خطوة.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'Article 18 residency protects your Civil ID, bank salary transfers, and end-of-service benefits.',
        'Keep your passport valid for 12+ months and prepare experience letters before applying.',
        'Always communicate only through official verified company phone/WhatsApp lines.',
      ],
      ar: [
        'إقامة المادة 18 تضمن حقوقك في البطاقة المدنية والراتب البنكي ومكافأة نهاية الخدمة.',
        'احرص على صلاحية جواز السفر لأكثر من 12 شهراً وتجهيز إثبات الخبرة قبل التقديم.',
        'تواصل دائماً عبر أرقام الشركة الرسمية المعلنة فقط.',
      ],
    },
  },
  {
    id: 'prepare-trade-test-kuwait-jobs',
    slug: 'how-to-pass-trade-tests-for-kuwait-manpower-jobs',
    category: 'Hiring Guides',
    publishedDate: '2026-12-03',
    displayDate: { en: 'Dec 3, 2026', ar: '3 ديسمبر 2026' },
    readTime: { en: '4 min read', ar: '4 دقائق للقراءة' },
    author: { en: 'KMS Recruitment Desk', ar: 'مكتب التوظيف في KMS' },
    title: {
      en: 'How to Prepare for Trade Tests & Get Hired Faster in Kuwait',
      ar: 'كيف تجتاز الاختبار المهني وتحصل على وظيفة أسرع في الكويت؟',
    },
    excerpt: {
      en: 'Practical tips for masons, electricians, HVAC technicians, forklift operators, and warehouse staff applying to top Kuwait employers.',
      ar: 'نصائح عملية للبناءين وفنيي الكهرباء والتكييف ومشغلي الرافعات وعمال المستودعات لزيادة فرص القبول الفوري.',
    },
    image: IMAGES.warehouse,
    imageAlt: {
      en: 'Skilled warehouse staff inspecting inventory with safety gear in Kuwait',
      ar: 'فريق مستودعات محترف يعمل بمعدات السلامة الكاملة في الكويت',
    },
    sections: [
      {
        heading: {
          en: 'Highlight Specific Tools, Machines & Kuwait Standards',
          ar: 'أبرز خبرتك العملية في المعدات ومعايير العمل',
        },
        body: {
          en: 'Instead of writing only "Technician" or "Helper", list the exact work you perform daily—such as 3-phase wiring, split/chiller maintenance, gypsum partitioning, reach-truck operation, or barcode picking. Clear details let recruitment coordinators match you to urgent client openings immediately.',
          ar: 'بدلاً من كتابة «فني» أو «عامل» فقط، اذكر المهام الدقيقة التي تتقنها مثل تمديدات 3 فاز أو صيانة التشيلر أو تركيب الجبس أو تشغيل الرافعات أو جرد الباركود لتسريع ترشيحك للوظائف العاجلة.',
        },
      },
      {
        heading: {
          en: 'Demonstrate Safety Awareness During Interviews',
          ar: 'إظهار الوعي بالسلامة المهنية أثناء المقابلة',
        },
        body: {
          en: 'Kuwait contractors and logistics hubs prioritize workers who respect PPE rules, lifting ergonomics, electrical lockout procedures, and punctuality. Showing strong safety discipline often sets top candidates apart on day one.',
          ar: 'تُفضّل شركات المقاولات والمستودعات في الكويت العمال الملتزمين بمعدات الوقاية وطرق الرفع الآمن والانضباط في المواعيد، وهو ما يميز المرشحين الأفضل منذ اليوم الأول.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'Specify exact trades, machines, or licenses (e.g., Kuwait Forklift License, 6G Welding).',
        'Have clear photos of your Civil ID or Passport ready when messaging via WhatsApp.',
      ],
      ar: [
        'اذكر تخصصك الدقيق أو الرخص التي تحملها بوضوح عند التقديم.',
        'جهّز نسخة واضحة من البطاقة المدنية أو جواز السفر عند التواصل عبر الواتساب.',
      ],
    },
  },
];
