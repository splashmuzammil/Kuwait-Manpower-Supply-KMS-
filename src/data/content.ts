export type Locale = 'en' | 'ar';

export type BlogCategory = 'Hiring Guides' | 'Labor Law' | 'Operations';

export interface LaborCategory {
  id: string;
  number: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  roles: Record<Locale, string[]>;
  availability: Record<Locale, string>;
  image?: string;
  imageAlt?: Record<Locale, string>;
}

export interface CrewRoleOption {
  id: string;
  categoryId: string;
  label: Record<Locale, string>;
  tier: 'skilled' | 'general';
}

export interface ContractModel {
  id: string;
  title: Record<Locale, string>;
  idealFor: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: BlogCategory;
  publishedDate: string;
  displayDate: Record<Locale, string>;
  readTime: Record<Locale, string>;
  author: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  image: string;
  imageAlt: Record<Locale, string>;
  sections: {
    heading: Record<Locale, string>;
    body: Record<Locale, string>;
  }[];
  keyTakeaways: Record<Locale, string[]>;
}

export interface FaqItem {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export const IMAGES = {
  hero: '/src/assets/images/labor_construction_trades_1797237704871.jpg',
  warehouse: '/src/assets/images/labor_warehouse_logistics_1797237704993.jpg',
  cleaning: '/src/assets/images/labor_cleaning_facility_1797239725892.jpg',
  engineers: '/src/assets/images/service_manpower_engineering_1797187697616.jpg',
  ceo: '/src/assets/images/ceo_waqas_portrait_1797187695536.jpg',
  industrial: '/src/assets/images/project_oil_gas_facility_1797187697291.jpg',
  commercial: '/src/assets/images/project_civil_landmark_1797187697367.jpg',
} as const;

export const COMPANY_CONTACT = {
  ceoName: { en: 'Waqas Chauhdry', ar: 'وقاص شودري' },
  ceoTitle: { en: 'Chief Executive Officer', ar: 'الرئيس التنفيذي' },
  phoneDisplay: '+965 4102 8255',
  phoneHref: 'tel:+96541028255',
  whatsappNumber: '96541028255',
  ceoEmail: 'ceo@kuwaitmanpowersupply.com',
  infoEmail: 'info@kuwaitmanpowersupply.com',
  pakistanOffice: {
    title: { en: 'Pakistan Office', ar: 'مكتب باكستان' },
    address: { en: 'Yazman, Bahawalpur, Pakistan', ar: 'يزمان، بهاولبور، باكستان' },
    phoneDisplay: '+92 321 7573714',
    phoneHref: 'tel:+923217573714',
    whatsappNumber: '923217573714',
  },
} as const;

export const KUWAIT_ZONES: { id: string; label: Record<Locale, string> }[] = [
  { id: 'shuwaikh', label: { en: 'Shuwaikh Industrial', ar: 'الشويخ الصناعية' } },
  { id: 'sabhan', label: { en: 'Sabhan & South Kuwait', ar: 'صبحان وجنوب الكويت' } },
  { id: 'sulaibiya', label: { en: 'Sulaibiya Logistics', ar: 'الصليبية اللوجستية' } },
  { id: 'kuwait-city', label: { en: 'Kuwait City & Sharq', ar: 'مدينة الكويت وشرق' } },
  { id: 'ahmadi', label: { en: 'Ahmadi, Fahaheel & Shuaiba', ar: 'الأحمدي والفحيحيل والشعيبة' } },
  { id: 'hawally-farwaniya', label: { en: 'Hawally & Al Farwaniyah', ar: 'حولي والفروانية' } },
  { id: 'jahra', label: { en: 'Al Jahra & North Kuwait', ar: 'الجهراء وشمال الكويت' } },
];

export const LABOR_CATEGORIES: LaborCategory[] = [
  {
    id: 'construction-labor',
    number: '01',
    image: IMAGES.hero,
    imageAlt: {
      en: 'Skilled construction masons, shuttering carpenters, and steel fixers on a Kuwait building site',
      ar: 'فنيو البناء ونجارو المسلح والحدادون في موقع إنشاءات في دولة الكويت',
    },
    title: {
      en: 'Construction & Civil Labor',
      ar: 'عمالة البناء والإنشاءات المدنية',
    },
    summary: {
      en: 'Trade-tested skilled tradesmen and general site helpers ready for residential villas, commercial towers, infrastructure, and civil maintenance across Kuwait.',
      ar: 'حرفيون مفحوصون وعمالة مساعدة جاهزة لمشاريع الفلل والمباني التجارية والبنية التحتية والصيانة المدنية في جميع أنحاء الكويت.',
    },
    roles: {
      en: [
        'Masons, Plasterers & Tile Fixers',
        'Shuttering Carpenters & Steel Fixers',
        'Painters, Gypsum & Fit-Out Crew',
        'General Site Helpers & Civil Laborers',
      ],
      ar: [
        'بناءون ومليسّون وفنيو بلاط وسيراميك',
        'نجارو مسلح وحدادون معتمدون',
        'صباغون وفنيو جبس وتشطيبات',
        'عمالة مساعدة وعمالة مواقع مدنية',
      ],
    },
    availability: {
      en: '24–48 hr dispatch · Short or long term',
      ar: 'تعبئة خلال 24–48 ساعة · عقود قصيرة وطويلة',
    },
  },
  {
    id: 'warehouse-logistics',
    number: '02',
    image: IMAGES.warehouse,
    imageAlt: {
      en: 'Uniformed warehouse loaders, pickers, and forklift operators organizing inventory in Kuwait',
      ar: 'عمال المستودعات والفرز ومشغلو الرافعات الشوكية بزي موحد في مركز توزيع بالكويت',
    },
    title: {
      en: 'Warehouse, Logistics & Factory Staff',
      ar: 'عمالة المستودعات واللوجستيات والمصانع',
    },
    summary: {
      en: 'Dependable loading, packing, inventory checking, and production teams for distribution centers, cold storage, and factories in Shuwaikh, Sabhan, and Sulaibiya.',
      ar: 'فرق تحميل وتغليف وجرد وخطوط إنتاج موثوقة لمراكز التوزيع والمخازن المبردة والمصانع في الشويخ وصبحان والصليبية.',
    },
    roles: {
      en: [
        'Loaders, Unloaders & Container Crews',
        'Order Pickers, Packers & Quality Checkers',
        'Licensed Forklift & Reach-Truck Operators',
        'Factory Production & Packaging Helpers',
      ],
      ar: [
        'عمال تحميل وتنزيل وتفريغ حاويات',
        'عمال فرز وتجهيز طلبات وفحص جودة',
        'مشغلو رافعات شوكية مرخصون',
        'مساعدو خطوط الإنتاج والتعبئة في المصانع',
      ],
    },
    availability: {
      en: 'Day & night shifts · Flexible headcount',
      ar: 'ورديات صباحية ومسائية · أعداد مرنة',
    },
  },
  {
    id: 'cleaning-hospitality',
    number: '03',
    image: IMAGES.cleaning,
    imageAlt: {
      en: 'Uniformed commercial cleaning staff maintaining a modern Kuwait office lobby',
      ar: 'فريق نظافة تجارية بزي موحد يعتني بمدخل مبنى إداري حديث في الكويت',
    },
    title: {
      en: 'Commercial, Residential & Industrial Cleaning',
      ar: 'عمالة النظافة التجارية والسكنية والصناعية',
    },
    summary: {
      en: 'Trained, groomed, uniformed cleaning and hospitality staff for corporate offices, medical clinics, hotels, villas, factories, and post-construction handovers.',
      ar: 'عمالة نظافة وضيافة مدربة وبزي رسمي للمكاتب والعيادات والفنادق والفلل والمصانع وتنظيف ما بعد البناء.',
    },
    roles: {
      en: [
        'Office, Tower & Clinic Cleaners',
        'Hotel Housekeeping, Stewards & Pantry Staff',
        'Factory, Warehouse & Post-Build Deep Cleaning',
        'Office Boys, Tea Boys & Support Attendants',
      ],
      ar: [
        'عمال نظافة للمكاتب والأبراج والعيادات',
        'خدمات فندقية ومساعدو مطابخ وضيافة',
        'تنظيف المصانع والمستودعات وما بعد البناء',
        'مراسلون ومساعدو مكاتب وضيافة يومية',
      ],
    },
    availability: {
      en: 'Uniformed · Daily, monthly or annual',
      ar: 'زي موحد · عقود يومية أو شهرية أو سنوية',
    },
  },
  {
    id: 'mep-technical',
    number: '04',
    title: {
      en: 'MEP & Technical Trades',
      ar: 'فنيو الكهرباء والتكييف والسباكة (MEP)',
    },
    summary: {
      en: 'Qualified electromechanical technicians for new commercial installations, fit-out contractors, and preventive building maintenance contracts.',
      ar: 'فنيون كهروميكانيكيون مؤهلون لأعمال التركيبات الجديدة ومقاولات التشطيب وعقود الصيانة الوقائية للمباني.',
    },
    roles: {
      en: [
        'Building & Industrial Electricians',
        'HVAC & Chiller Maintenance Technicians',
        'Plumbers, Pipefitters & Ductmen',
        '6G Welders & Metal Fabricators',
      ],
      ar: [
        'فنيو كهرباء مبانٍ ومنشآت صناعية',
        'فنيو تكييف مركزي وتبريد',
        'سباكون وفنيو أنابيب ومجاري هواء',
        'لحامون معتمدون وفنيو تشكيل معادن',
      ],
    },
    availability: {
      en: 'Trade-verified · Monthly or project basis',
      ar: 'فحص فني مسبق · عقود شهرية أو للمشاريع',
    },
  },
  {
    id: 'transport-industrial',
    number: '05',
    title: {
      en: 'Staff Transport & Industrial Support',
      ar: 'نقل العمالة ودعم المواقع الصناعية والنفطية',
    },
    summary: {
      en: 'Scheduled daily bus and van transport for labor crews paired with safety-inducted industrial helpers, scaffolders, and riggers for Ahmadi and Shuaiba zones.',
      ar: 'نقل يومي منتظم للعمالة بالحافلات والفانات مع عمالة صناعية مدربة على السلامة وفنيي سقالات لمناطق الأحمدي والشعيبة.',
    },
    roles: {
      en: [
        'Daily Crew Bus & Van Transport Logistics',
        'Industrial Helpers & Fire Watchers',
        'Certified Scaffolders & Riggers',
        'Shutdown & Plant Turnaround Labor',
      ],
      ar: [
        'نقل يومي منتظم للعمال إلى مواقع العمل',
        'مساعدون صناعيون ومراقبو سلامة وحريق',
        'فنيو سقالات ورفع أحمال معتمدون',
        'فرق عمالة لأعمال الصيانة والتوقفات',
      ],
    },
    availability: {
      en: 'PPE compliant · All Kuwait industrial zones',
      ar: 'معدات وقاية كاملة · كافة المناطق الصناعية',
    },
  },
];

export const CREW_ROLES: CrewRoleOption[] = [
  {
    id: 'general-helper',
    categoryId: 'construction-labor',
    label: { en: 'General Site Helpers', ar: 'عمالة مساعدة عامة' },
    tier: 'general',
  },
  {
    id: 'mason-plasterer',
    categoryId: 'construction-labor',
    label: { en: 'Masons & Plasterers', ar: 'بناءون ومليسّون' },
    tier: 'skilled',
  },
  {
    id: 'carpenter-steelfixer',
    categoryId: 'construction-labor',
    label: { en: 'Carpenters & Steel Fixers', ar: 'نجارو مسلح وحدادون' },
    tier: 'skilled',
  },
  {
    id: 'warehouse-loader',
    categoryId: 'warehouse-logistics',
    label: { en: 'Warehouse Loaders & Packers', ar: 'عمال تحميل وتغليف مستودعات' },
    tier: 'general',
  },
  {
    id: 'forklift-operator',
    categoryId: 'warehouse-logistics',
    label: { en: 'Forklift Operators', ar: 'مشغلو رافعات شوكية' },
    tier: 'skilled',
  },
  {
    id: 'electrician-plumber',
    categoryId: 'mep-technical',
    label: { en: 'Electricians & Plumbers', ar: 'فنيو كهرباء وسباكة' },
    tier: 'skilled',
  },
  {
    id: 'hvac-welder',
    categoryId: 'mep-technical',
    label: { en: 'HVAC Techs & Welders', ar: 'فنيو تكييف ولحامون' },
    tier: 'skilled',
  },
  {
    id: 'commercial-cleaner',
    categoryId: 'cleaning-hospitality',
    label: { en: 'Commercial Cleaners & Office Boys', ar: 'عمال نظافة وضيافة مكاتب' },
    tier: 'general',
  },
  {
    id: 'industrial-rigger',
    categoryId: 'transport-industrial',
    label: { en: 'Industrial Helpers & Scaffolders', ar: 'مساعدون صناعيون وسقالات' },
    tier: 'skilled',
  },
];

export const CONTRACT_MODELS: ContractModel[] = [
  {
    id: 'short-term',
    title: { en: 'Short-Term / Surge Supply', ar: 'توريد قصير الأجل / ذروة العمل' },
    idealFor: {
      en: 'Container unloading, shutdowns, events, and 1–4 week site peaks',
      ar: 'تفريغ الحاويات، التوقفات الفنية، والمشاريع المؤقتة من أسبوع إلى شهر',
    },
    highlights: {
      en: [
        '24–48 hour mobilization from Kuwait pool',
        'No permanent sponsorship or indemnity burden',
        'Simple weekly or project-end invoicing',
      ],
      ar: [
        'تعبئة خلال 24–48 ساعة من الكوادر المتوفرة',
        'دون أعباء كفالة دائمة أو مكافآت نهاية خدمة',
        'فواتير أسبوعية واضحة أو بنهاية المهمة',
      ],
    },
  },
  {
    id: 'monthly-project',
    title: { en: 'Monthly Project Supply', ar: 'توريد شهري للمشاريع' },
    idealFor: {
      en: 'Active construction sites, fit-outs, and 1–11 month warehouse contracts',
      ar: 'مواقع البناء النشطة والتشطيبات وعقود المستودعات من شهر حتى 11 شهراً',
    },
    highlights: {
      en: [
        'Scale headcount up or down each month',
        'Signed daily timesheets & managed bank payroll',
        '24–48 hr free worker replacement guarantee',
      ],
      ar: [
        'مرونة زيادة أو تقليص الأعداد شهرياً',
        'كشوف حضور يومية وإدارة رواتب بنكية كاملة',
        'ضمان استبدال مجاني خلال 24–48 ساعة',
      ],
    },
  },
  {
    id: 'annual-managed',
    title: { en: 'Annual Managed Workforce', ar: 'عقود سنوية مدارة بالكامل' },
    idealFor: {
      en: 'Distribution hubs, factories, clinics, towers, and facility teams',
      ar: 'مراكز التوزيع، المصانع، العيادات، الأبراج، وفرق المرافق الدائمة',
    },
    highlights: {
      en: [
        'Preferred annual unit rates & dedicated supervisor',
        'Full residency, housing, transport & leave relief',
        'Zero coverage gaps during holidays or sick days',
      ],
      ar: [
        'أسعار سنوية تفضيلية ومشرف حساب مخصص',
        'إقامة وسكن ونقل وتغطية بدلاء أثناء الإجازات',
        'استمرارية تامة للعمل دون أي انقطاع',
      ],
    },
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'hire-construction-labor-kuwait',
    slug: 'how-to-hire-compliant-construction-labor-in-kuwait',
    category: 'Hiring Guides',
    publishedDate: '2026-12-08',
    displayDate: { en: 'Dec 8, 2026', ar: '8 ديسمبر 2026' },
    readTime: { en: '4 min read', ar: '4 دقائق للقراءة' },
    author: { en: 'Waqas Chauhdry, CEO', ar: 'وقاص شودري، الرئيس التنفيذي' },
    title: {
      en: 'How to Hire Compliant Construction & Civil Labor in Kuwait (2026 Guide)',
      ar: 'دليل استقدام وتوظيف عمالة البناء والإنشاءات القانونية في الكويت (2026)',
    },
    excerpt: {
      en: 'A practical employer checklist for sourcing masons, carpenters, steel fixers, and helpers in Kuwait without visa delays or site compliance risks.',
      ar: 'قائمة عملية لأصحاب المشاريع لتوفير البناءين والنجارين والحدادين والعمالة المساعدة في الكويت دون مخاطر إقامة أو تأخير.',
    },
    image: IMAGES.hero,
    imageAlt: {
      en: 'Construction team reviewing site measurements in Kuwait',
      ar: 'فريق بناء يراجع القياسات الهندسية في موقع بالكويت',
    },
    sections: [
      {
        heading: {
          en: '1. Define Exact Trade Ratios Before Requesting Quotes',
          ar: '1. تحديد التخصصات والأعداد بدقة قبل طلب العرض',
        },
        body: {
          en: 'Many Kuwait construction sites lose time during the first two weeks because labor requests bundle skilled trades with general helpers. Separating your requirement into exact counts—such as block masons, shuttering carpenters, steel fixers, and site helpers—allows your labor supply partner to test skills upfront and quote accurate hourly or monthly rates.',
          ar: 'تخسر العديد من مشاريع البناء في الكويت وقتاً ثميناً بسبب دمج العمالة الماهرة مع العمالة المساعدة في طلب واحد. تقسيم الاحتياج بوضوح بين البناءين ونجاري المسلح والحدادين والعمال المساعدين يتيح لمزود العمالة اختبار الكفاءة مسبقاً وتقديم تسعيرة دقيقة.',
        },
      },
      {
        heading: {
          en: '2. Verify Article 18 Sponsorship & Payroll Documentation',
          ar: '2. التحقق من الإقامة القانونية (مادة 18) وتحويل الرواتب',
        },
        body: {
          en: 'Under Kuwait labor regulations, project owners and main contractors carry compliance risk if unregistered workers are found on site. Always partner with a licensed manpower supplier that maintains active Civil IDs, valid Article 18 work permits, medical insurance, and bank-transferred wages for every worker deployed.',
          ar: 'وفق أنظمة العمل في الكويت، يتحمل المقاول الرئيسي مسؤولية وجود عمالة مخالفة في الموقع. احرص دائماً على التعاقد مع شركة توريد عمالة مرخصة توفر بطاقات مدنية سارية وإقامات عمل نظامية وتأميناً صحياً وتحويل رواتب بنكي منتظم.',
        },
      },
      {
        heading: {
          en: '3. Plan Site Transport, PPE, and Replacement Terms Early',
          ar: '3. الاتفاق المسبق على النقل ومعدات السلامة وضمان الاستبدال',
        },
        body: {
          en: 'Clarify whether your contract includes worker accommodation, daily site transport, and basic PPE (helmets, vests, safety boots). A dependable labor supply agreement also specifies a clear 24-to-48-hour replacement clause so productivity never stalls if a worker is absent or underperforms.',
          ar: 'تأكد من توضيح شمول العقد للسكن والنقل اليومي ومعدات الوقاية الشخصية. كما يضمن عقد التوريد الاحترافي بند استبدال سريع خلال 24 إلى 48 ساعة لضمان عدم توقف العمل في الموقع.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'List exact skilled vs. helper headcounts for faster 24–48 hr mobilization.',
        'Confirm valid Civil IDs, Article 18 residency, and payroll records before site entry.',
        'Lock in a clear worker replacement guarantee and transport schedule in writing.',
      ],
      ar: [
        'حدد أعداد العمالة الماهرة والمساعدة بدقة لضمان تعبئة خلال 24–48 ساعة.',
        'تحقق من البطاقات المدنية وسجل الرواتب قبل دخول العمال للموقع.',
        'ثبّت شرط الاستبدال السريع وجدول النقل كتابياً في العقد.',
      ],
    },
  },
  {
    id: 'warehouse-labor-contracts-kuwait',
    slug: 'short-term-vs-long-term-warehouse-labor-contracts-kuwait',
    category: 'Operations',
    publishedDate: '2026-11-24',
    displayDate: { en: 'Nov 24, 2026', ar: '24 نوفمبر 2026' },
    readTime: { en: '3 min read', ar: '3 دقائق للقراءة' },
    author: { en: 'KMS Operations Desk', ar: 'مكتب عمليات KMS' },
    title: {
      en: 'Short-Term vs. Long-Term Warehouse Labor Contracts in Kuwait',
      ar: 'العقود قصيرة الأجل مقابل طويلة الأجل لعمالة المستودعات في الكويت',
    },
    excerpt: {
      en: 'How distribution centers in Shuwaikh, Sabhan, and Sulaibiya balance seasonal shipping spikes with steady warehouse staffing costs.',
      ar: 'كيف توازن مراكز التوزيع في الشويخ وصبحان والصليبية بين ذروة الشحن الموسمية وتكلفة العمالة الثابتة.',
    },
    image: IMAGES.warehouse,
    imageAlt: {
      en: 'Warehouse pickers and forklift operator organizing shipments in Kuwait',
      ar: 'عمال مستودعات ومشغل رافعة شوكية ينظمون البضائع في الكويت',
    },
    sections: [
      {
        heading: {
          en: 'When Short-Term Labor Supply Makes Financial Sense',
          ar: 'متى تكون العقود قصيرة الأجل الخيار الأوفر؟',
        },
        body: {
          en: 'Container arrivals, Ramadan retail surges, and quarterly inventory counts create sudden spikes in loading and packing volume. Short-term monthly or weekly labor contracts let warehouse managers scale up pickers, loaders, and helpers immediately without adding permanent visa and end-of-service indemnity liabilities.',
          ar: 'وصول الحاويات ومواسم الذروة التجارية والجرد الفصلي ترفع حجم العمل فجأة. تمنحك العقود الأسبوعية والشهرية مرونة زيادة عمال التحميل والتغليف فوراً دون أعباء الإقامة الدائمة ومكافأة نهاية الخدمة.',
        },
      },
      {
        heading: {
          en: 'When Annual Manpower Contracts Deliver Better Continuity',
          ar: 'متى تحقق العقود السنوية استقراراً وكفاءة أعلى؟',
        },
        body: {
          en: 'For continuous cold-chain logistics, barcode inventory handling, and certified forklift operations, long-term annual supply contracts provide lower monthly unit rates and workers who already understand your warehouse layout and safety procedures.',
          ar: 'في المستودعات المبردة وعمليات الجرد بالباركود وتشغيل الرافعات الشوكية، توفر العقود السنوية تكلفة شهرية أقل وفريقاً متمرساً يعرف نظام المخزن وإجراءات السلامة.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'Use a hybrid model: keep a lean core team on annual contract and add monthly loaders for peak shipments.',
        'Outsourced manpower shifts recruitment, housing, and indemnity administration off your HR team.',
      ],
      ar: [
        'اعتمد نموذجاً مرناً: فريق أساسي بعقد سنوي مع تعزيز شهري في مواسم الشحن المرتفع.',
        'الاستعانة بشركة توريد عمالة تخفف أعباء التوظيف والسكن والرواتب عن إدارتك.',
      ],
    },
  },
  {
    id: 'kuwait-labor-law-employer-checklist',
    slug: 'kuwait-labor-law-residency-and-summer-work-rules',
    category: 'Labor Law',
    publishedDate: '2026-11-10',
    displayDate: { en: 'Nov 10, 2026', ar: '10 نوفمبر 2026' },
    readTime: { en: '5 min read', ar: '5 دقائق للقراءة' },
    author: { en: 'Waqas Chauhdry, CEO', ar: 'وقاص شودري، الرئيس التنفيذي' },
    title: {
      en: 'Kuwait Labor Law, Residency & Summer Midday Work Rules Explained',
      ar: 'قانون العمل الكويتي وقواعد الإقامة وحظر العمل الصيفي لأصحاب الأعمال',
    },
    excerpt: {
      en: 'Essential compliance checkpoints every site manager in Kuwait should confirm before onboarding external manpower teams.',
      ar: 'أهم نقاط الامتثال القانوني التي يجب على كل مدير موقع في الكويت التأكد منها قبل استلام فرق العمالة.',
    },
    image: IMAGES.engineers,
    imageAlt: {
      en: 'Site safety supervisors reviewing compliance checklist in Kuwait',
      ar: 'مشرفو السلامة يراجعون قائمة الامتثال المهني في موقع بالكويت',
    },
    sections: [
      {
        heading: {
          en: 'Mandatory Summer Midday Work Ban (June 1 – August 31)',
          ar: 'حظر العمل في الأماكن المكشوفة صيفاً (1 يونيو – 31 أغسطس)',
        },
        body: {
          en: 'Kuwait enforces an annual ban on outdoor work in direct sunlight between 11:00 AM and 4:00 PM from June 1 through August 31. Compliant labor suppliers restructure shift schedules into early-morning or evening blocks so projects stay on track while protecting worker health and avoiding PAM fines.',
          ar: 'تطبق دولة الكويت قرار حظر العمل في الأماكن المكشوفة تحت أشعة الشمس من الساعة 11 صباحاً حتى 4 عصراً بين 1 يونيو و31 أغسطس. تنظم شركات التوريد الملتزمة الورديات صباحاً باكراً أو مساءً لحماية العمال وتفادي الغرامات.',
        },
      },
      {
        heading: {
          en: 'Transparent Attendance, Overtime, and Bank Wage Transfers',
          ar: 'شفافية الحضور والعمل الإضافي وتحويل الأجور',
        },
        body: {
          en: 'Maintaining signed daily timesheets and ensuring timely wage transfers prevents worker disputes and protects client reputation on ministry and oil-sector projects. At KMS, every client receives clear monthly attendance logs paired with compliant payroll administration.',
          ar: 'توثيق ساعات الحضور اليومية وتحويل الأجور بانتظام يمنع النزاعات العمالية ويحمي سمعة المشروع. في KMS، يحصل كل عميل على كشوف حضور شهرية واضحة مع إدارة رواتب نظامية بالكامل.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'Adjust outdoor shifts between June 1 and August 31 to comply with 11:00 AM–4:00 PM restrictions.',
        'Request copies of valid work permits and daily timesheet procedures from your labor supplier.',
      ],
      ar: [
        'عدّل أوقات العمل الميداني صيفاً للالتزام بساعات الحظر (11 صباحاً – 4 عصراً).',
        'اطلب نسخاً من تصاريح العمل وآلية توثيق الحضور اليومي من مزود العمالة.',
      ],
    },
  },
  {
    id: 'outsourcing-cleaning-facility-staff-kuwait',
    slug: 'why-outsourcing-commercial-cleaning-staff-cuts-overhead',
    category: 'Hiring Guides',
    publishedDate: '2026-10-28',
    displayDate: { en: 'Oct 28, 2026', ar: '28 أكتوبر 2026' },
    readTime: { en: '3 min read', ar: '3 دقائق للقراءة' },
    author: { en: 'KMS Operations Desk', ar: 'مكتب عمليات KMS' },
    title: {
      en: 'Why Outsourcing Commercial Cleaning & Facility Staff Cuts Overhead',
      ar: 'لماذا يقلل التعاقد الخارجي لعمالة النظافة والمرافق من التكاليف التشغيلية؟',
    },
    excerpt: {
      en: 'See how offices, medical clinics, hotels, and commercial towers in Kuwait eliminate recruitment downtime by hiring managed cleaning teams.',
      ar: 'كيف تتجنب المكاتب والعيادات والفنادق والأبراج في الكويت تكاليف التوظيف وغياب الموظفين عبر فرق النظافة المدارة.',
    },
    image: IMAGES.cleaning,
    imageAlt: {
      en: 'Uniformed commercial cleaning team polishing glass in a Kuwait corporate lobby',
      ar: 'فريق نظافة بزي موحد يعمل داخل مدخل مبنى تجاري في الكويت',
    },
    sections: [
      {
        heading: {
          en: 'Zero Coverage Gaps During Annual Leave or Sick Days',
          ar: 'استمرارية كاملة دون انقطاع أثناء الإجازات',
        },
        body: {
          en: 'When businesses sponsor cleaning and tea-boy staff directly, a single unplanned absence leaves reception areas or clinics understaffed. Outsourcing through Kuwait Manpower Supply guarantees trained backup coverage and consistent uniform standards every working day.',
          ar: 'عند توظيف عمال النظافة والضيافة مباشرة، يتسبب أي غياب مفاجئ في إرباك العمل اليومي. التعاقد عبر شركة الكويت لتوريد الأيدي العاملة يضمن بديلاً مدرباً ومظهراً مهنياً منتظماً طوال العام.',
        },
      },
      {
        heading: {
          en: 'Predictable Monthly Budgeting',
          ar: 'ميزانية شهرية واضحة وثابتة',
        },
        body: {
          en: 'Instead of budgeting separately for airfare, residency renewals, uniforms, accommodation, and end-of-service benefits, facility managers pay one predictable monthly invoice while KMS oversees supervision and quality checks.',
          ar: 'بدلاً من حساب تذاكر السفر وتجديد الإقامات والسكن والزي الموحد ومكافآت نهاية الخدمة بشكل منفصل، تدفع فاتورة شهرية واضحة بينما تتولى KMS الإشراف الكامل.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'One predictable monthly invoice covers residency, payroll, uniforms, and backup relief.',
        'Ideal for offices, medical centers, hotels, schools, and post-construction handovers.',
      ],
      ar: [
        'فاتورة شهرية واحدة تشمل الإقامة والرواتب والزي الموحد وتغطية البدلاء.',
        'مثالية للمكاتب والمراكز الطبية والفنادق والمدارس وتنظيف ما بعد البناء.',
      ],
    },
  },
  {
    id: 'mep-technical-manpower-checklist',
    slug: 'mep-technical-manpower-checklist-kuwait',
    category: 'Hiring Guides',
    publishedDate: '2026-10-14',
    displayDate: { en: 'Oct 14, 2026', ar: '14 أكتوبر 2026' },
    readTime: { en: '4 min read', ar: '4 دقائق للقراءة' },
    author: { en: 'Waqas Chauhdry, CEO', ar: 'وقاص شودري، الرئيس التنفيذي' },
    title: {
      en: 'MEP & Technical Manpower Checklist: Hiring Verified Electricians, Plumbers & HVAC Techs',
      ar: 'قائمة فحص الكوادر الفنية (MEP): توظيف فنيي الكهرباء والتكييف والسباكة المعتمدين',
    },
    excerpt: {
      en: 'Avoid costly rework on commercial fit-outs and building maintenance by vetting MEP technicians properly before day one.',
      ar: 'تجنب أخطاء التنفيذ المكلفة في التشطيبات وصيانة المباني عبر فحص الكوادر الكهروميكانيكية قبل المباشرة.',
    },
    image: IMAGES.industrial,
    imageAlt: {
      en: 'Modern electrical substation and industrial facility building in Kuwait',
      ar: 'منشأة صناعية ومحطة كهربائية حديثة في الكويت',
    },
    sections: [
      {
        heading: {
          en: 'Match Technician Skill Grade to Scope Complexity',
          ar: 'مطابقة مستوى الفني مع طبيعة العمل المطلوب',
        },
        body: {
          en: 'Conduit pulling and basic fixture installation require a different skill tier than main distribution board (MDB) termination or chiller troubleshooting. Clearly specifying whether you need lead technicians, assistant technicians, or multi-skill maintenance teams prevents delays and saves budget.',
          ar: 'تختلف المهارة المطلوبة لتمديد الكابلات عن مهارة ربط اللوحات الكهربائية الرئيسية أو صيانة أنظمة التبريد المركزي. تحديد الحاجة بين فني أول وفني مساعد يسرّع الإنجاز ويضبط التكلفة.',
        },
      },
      {
        heading: {
          en: 'Confirm Hand Tools, Safety Gear & Testing Readiness',
          ar: 'التأكد من جاهزية الأدوات ومعدات السلامة',
        },
        body: {
          en: 'Before deployment, align with your manpower supplier on basic hand tool kits, insulated footwear, safety harnesses for elevated ducting, and trade test certifications so MEP crews begin productive work immediately upon arrival.',
          ar: 'قبل المباشرة، نسّق مع مزود العمالة حول حقيبة الأدوات الأساسية والأحذية العازلة وأحزمة السلامة للعمل على الارتفاعات ليبدأ الفريق العمل فور الوصول.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'Separate lead MEP technicians from assistant helpers to optimize monthly crew budgets.',
        'Verify practical trade experience on Kuwait MEW electrical and HVAC standards.',
      ],
      ar: [
        'افصل بين الفنيين الأوائل والمساعدين لضبط الميزانية الشهرية للطاقم.',
        'تحقق من الخبرة العملية وفق معايير وزارة الكهرباء والماء والتكييف في الكويت.',
      ],
    },
  },
  {
    id: 'staff-transport-accommodation-kuwait',
    slug: 'staff-transport-and-accommodation-kuwait-job-sites',
    category: 'Operations',
    publishedDate: '2026-10-02',
    displayDate: { en: 'Oct 2, 2026', ar: '2 أكتوبر 2026' },
    readTime: { en: '3 min read', ar: '3 دقائق للقراءة' },
    author: { en: 'KMS Operations Desk', ar: 'مكتب عمليات KMS' },
    title: {
      en: 'Staff Transport & Accommodation: Keeping Kuwait Job Sites on Schedule',
      ar: 'نقل وسكن العمالة: كيف تضمن التزام الفرق بمواعيد العمل في مواقع الكويت؟',
    },
    excerpt: {
      en: 'Why bundled accommodation and daily bus transport reduce morning late arrivals across Shuwaikh, Sabhan, and Ahmadi sites.',
      ar: 'لماذا يقلل السكن المنظم والنقل اليومي المجدول من تأخر العمال في مواقع الشويخ وصبحان والأحمدي.',
    },
    image: IMAGES.commercial,
    imageAlt: {
      en: 'Commercial development project exterior in Kuwait',
      ar: 'واجهة مشروع تجاري حديث في دولة الكويت',
    },
    sections: [
      {
        heading: {
          en: 'Eliminating Morning Attendance Delays',
          ar: 'القضاء على تأخر الحضور الصباحي',
        },
        body: {
          en: 'When workers rely on scattered public buses to reach industrial zones like Sulaibiya, Sabhan, or Shuaiba, crews arrive unevenly and site supervisors lose the first hour of every shift. Dedicated KMS crew transport picks up the entire team together so shifts start cleanly on time.',
          ar: 'اعتماد العمال على المواصلات العامة للوصول إلى المناطق الصناعية كالصليبية وصبحان والشعيبة يؤدي لتأخر بداية الوردية. توفير حافلات نقل مخصصة من KMS يضمن وصول الفريق كاملاً في موعده.',
        },
      },
      {
        heading: {
          en: 'One-Stop Management for Camp & Welfare Standards',
          ar: 'إدارة موحدة لمعايير السكن والرعاية العمالية',
        },
        body: {
          en: 'Well-rested workers in clean, air-conditioned accommodation consistently deliver stronger safety compliance and lower turnover—especially during Kuwait’s peak summer months.',
          ar: 'السكن النظيف والمكيف يمنح العمال راحة واستقراراً ينعكس مباشرة على جودة الإنتاج والالتزام بالسلامة، خصوصاً خلال أشهر الصيف في الكويت.',
        },
      },
    ],
    keyTakeaways: {
      en: [
        'Bundling daily staff transport with labor supply prevents staggered morning arrivals.',
        'Ideal for multi-shift warehouses, factories, and remote oilfield or infrastructure sites.',
      ],
      ar: [
        'دمج النقل اليومي مع عقد توريد العمالة يمنع تأخر بدء الورديات الصباحية.',
        'حل مثالي للمستودعات ذات الورديات المتعددة والمصانع والمواقع البعيدة.',
      ],
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-speed',
    question: {
      en: 'How fast can Kuwait Manpower Supply deploy workers to our site?',
      ar: 'ما مدى سرعة توفير وتعبئة العمالة إلى موقع العمل في الكويت؟',
    },
    answer: {
      en: 'For standard general labor, warehouse loaders, commercial cleaners, and core construction trades already in Kuwait, mobilization typically takes 24 to 48 hours once headcount and site details are confirmed.',
      ar: 'بالنسبة للعمالة المساعدة، عمال المستودعات، عمال النظافة، وتخصصات البناء الأساسية المتوفرة داخل الكويت، تتم التعبئة عادة خلال 24 إلى 48 ساعة بعد تأكيد العدد والموقع.',
    },
  },
  {
    id: 'faq-compliance',
    question: {
      en: 'Does KMS handle visas, payroll, accommodation, and daily staff transport?',
      ar: 'هل تتولى شركة KMS الإقامة والرواتب والسكن والنقل اليومي إلى الموقع؟',
    },
    answer: {
      en: 'Yes. We manage full Article 18 Kuwait Labor Law residency compliance, monthly bank payroll transfers, worker housing, medical coverage, and optional daily bus or van transport to and from your site.',
      ar: 'نعم، نتولى بالكامل شؤون الإقامة القانونية (مادة 18) وفق قانون العمل الكويتي، تحويل الرواتب الشهرية، السكن، التأمين الطبي، وخيار النقل اليومي من وإلى موقع العمل.',
    },
  },
  {
    id: 'faq-contracts',
    question: {
      en: 'Can we hire workers for short-term projects or only annual contracts?',
      ar: 'هل يمكن استئجار العمالة لفترة قصيرة أم بعقود سنوية فقط؟',
    },
    answer: {
      en: 'Both options are available. We provide flexible short-term weekly or monthly supply for seasonal surges and renovations, as well as long-term annual supply contracts at preferred rates.',
      ar: 'كلا الخيارين متاحان؛ نوفر عقوداً مرنة قصيرة الأجل (أسبوعية أو شهرية) لمواسم الذروة والمشاريع المؤقتة، بالإضافة إلى عقود سنوية بأسعار تفضيلية.',
    },
  },
  {
    id: 'faq-areas',
    question: {
      en: 'Which areas of Kuwait do you cover for labor deployment?',
      ar: 'ما المناطق التي تغطونها لتوريد العمالة في الكويت؟',
    },
    answer: {
      en: 'We deploy workers across all six Kuwait governorates including Kuwait City, Sharq, Shuwaikh Industrial, Sabhan, Sulaibiya, Hawally, Al Farwaniyah, Ahmadi, Shuaiba, Fahaheel, and Al Jahra.',
      ar: 'نغطي جميع محافظات الكويت الست بما في ذلك مدينة الكويت، شرق، الشويخ الصناعية، صبحان، الصليبية، حولي، الفروانية، الأحمدي، الشعيبة، الفحيحيل، والجهراء.',
    },
  },
  {
    id: 'faq-replacement',
    question: {
      en: 'What if a supplied worker does not meet our site standards?',
      ar: 'ماذا لو لم يتناسب أداء أحد العمال مع متطلبات الموقع؟',
    },
    answer: {
      en: 'Every deployment is backed by a 24-to-48-hour rapid replacement guarantee. Notify our operations desk and we will arrange a vetted replacement promptly at no additional hiring fee.',
      ar: 'جميع التوريدات مشمولة بضمان الاستبدال السريع خلال 24–48 ساعة؛ بمجرد إبلاغ مكتب العمليات نوفر بديلاً مؤهلاً بسرعة دون أي رسوم توظيف إضافية.',
    },
  },
];

export const UI_COPY: Record<
  Locale,
  {
    brand: string;
    pageTitle: string;
    nav: {
      categories: string;
      builder: string;
      process: string;
      blog: string;
      contact: string;
      cta: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      stats: { value: string; label: string }[];
    };
    zonesStrip: {
      label: string;
    };
    categories: {
      eyebrow: string;
      title: string;
      subtitle: string;
      requestBtn: string;
    };
    contracts: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    process: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: { number: string; title: string; body: string }[];
      faqTitle: string;
    };
    leadership: {
      eyebrow: string;
      title: string;
      quote: string;
      bio: string;
      directCall: string;
      whatsappDirect: string;
    };
    blog: {
      eyebrow: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allCategories: string;
      categoryLabels: Record<BlogCategory, string>;
      readArticle: string;
      emptyState: string;
      resetFilter: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ceoOffice: string;
      kuwaitDesk: string;
      address: string;
      hours: string;
      formTitle: string;
      fullName: string;
      company: string;
      phone: string;
      email: string;
      category: string;
      workersCount: string;
      duration: string;
      notes: string;
      notesPlaceholder: string;
      submit: string;
      validationError: string;
      successTitle: string;
      successBody: string;
      sendWhatsapp: string;
      newRequest: string;
    };
    footer: {
      summary: string;
      rights: string;
      downloadProfile: string;
    };
    whatsappFloat: string;
  }
> = {
  en: {
    brand: 'Kuwait Manpower Supply',
    pageTitle: 'Kuwait Manpower Supply – Skilled & General Labor in Kuwait',
    nav: {
      categories: 'Labor Supply',
      builder: 'Crew Builder',
      process: 'How It Works',
      blog: 'Blog',
      contact: 'Contact',
      cta: 'Hire Labor',
    },
    hero: {
      eyebrow: 'Kuwait Labor Supply · Skilled & General Workers',
      headline: 'Reliable skilled and general labor supply across Kuwait.',
      description:
        'Kuwait Manpower Supply (KMS) deploys vetted construction trades, warehouse loaders, commercial cleaners, MEP technicians, and daily crew transport—with 100% Article 18 visa and payroll compliance.',
      primaryCta: 'Build Your Crew & Quote',
      secondaryCta: 'Download Profile Guide',
      stats: [
        { value: '500+', label: 'Ready workers in Kuwait' },
        { value: '24–48 hrs', label: 'Typical site dispatch' },
        { value: '100%', label: 'Article 18 legal compliance' },
        { value: 'All 6', label: 'Kuwait governorates covered' },
      ],
    },
    zonesStrip: {
      label: 'Active daily deployment across Kuwait industrial & commercial zones',
    },
    categories: {
      eyebrow: 'Labor Supply Categories',
      title: 'Workers ready for immediate mobilization.',
      subtitle:
        'Clear, specialized labor teams for construction, logistics, commercial cleaning, MEP, and industrial support.',
      requestBtn: 'Request these workers',
    },
    contracts: {
      eyebrow: 'Flexible Contract Options',
      title: 'Hire by the week, month, or year.',
      subtitle:
        'Match your labor contract to your actual workload—without permanent recruitment or residency overhead.',
    },
    process: {
      eyebrow: 'Simple Process & FAQ',
      title: 'From headcount request to workers on site.',
      subtitle:
        'Three straightforward steps with clear compliance, attendance tracking, and rapid replacement coverage.',
      steps: [
        {
          number: '01',
          title: 'Build Your Crew & Share Site Details',
          body: 'Select the trades, worker counts, Kuwait zone, and contract duration you need—online or by WhatsApp.',
        },
        {
          number: '02',
          title: 'Trade Vetting & Legal Clearance',
          body: 'We assign verified personnel with active Kuwait Civil IDs, Article 18 residency, safety PPE, and transparent rates.',
        },
        {
          number: '03',
          title: 'On-Time Dispatch & Full Management',
          body: 'Workers report on schedule while KMS handles bank payroll, housing, daily transport, and 24–48 hr replacements.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
    },
    leadership: {
      eyebrow: 'Executive Leadership',
      title: 'Direct accountability from the CEO’s office.',
      quote:
        '“Businesses in Kuwait need labor supply that is straightforward, legal, and dependable. At Kuwait Manpower Supply, we personally stand behind every worker we place—ensuring on-time attendance, full compliance, and fast support whenever your project scales.”',
      bio: 'Led by Chief Executive Officer Waqas Chauhdry, Kuwait Manpower Supply (KMS) serves contractors, warehouses, factories, offices, and hospitality venues across Kuwait.',
      directCall: 'Call CEO Office',
      whatsappDirect: 'WhatsApp CEO Office',
    },
    blog: {
      eyebrow: 'Latest Articles & Hiring Guides',
      title: 'Kuwait labor supply insights & compliance guides.',
      subtitle:
        'Original employer guides on construction hiring, warehouse contracts, commercial cleaning, MEP vetting, and Kuwait Labor Law.',
      searchPlaceholder: 'Search articles...',
      allCategories: 'All Articles',
      categoryLabels: {
        'Hiring Guides': 'Hiring Guides',
        'Labor Law': 'Labor Law',
        Operations: 'Operations',
      },
      readArticle: 'Read article',
      emptyState: 'No articles match your search or category filter.',
      resetFilter: 'Show all articles',
    },
    contact: {
      eyebrow: 'Request Labor Supply',
      title: 'Get a clean, straightforward labor quote.',
      subtitle:
        'Send your worker count and site location below—or message our CEO operations desk directly on WhatsApp.',
      ceoOffice: 'CEO Direct Office',
      kuwaitDesk: 'Kuwait Operations Desk',
      address: 'Kuwait City, Shuwaikh, Sabhan, Sulaibiya & Ahmadi Coverage',
      hours: 'Sun–Thu: 7:00 AM – 3:00 PM · Sat: 8:30 AM – 12:30 PM',
      formTitle: 'Worker Request Form',
      fullName: 'Full Name',
      company: 'Company Name',
      phone: 'Phone or WhatsApp',
      email: 'Work Email',
      category: 'Primary Labor Category',
      workersCount: 'Number of Workers',
      duration: 'Contract Duration',
      notes: 'Site Location & Trade Breakdown',
      notesPlaceholder:
        'Example: Need 12 warehouse loaders and 2 forklift operators in Sabhan starting Monday...',
      submit: 'Request Quote',
      validationError: 'Please enter your name, company, valid email, phone number, and worker details.',
      successTitle: 'Worker request received',
      successBody:
        'Thank you. Our mobilization team has logged your request. For fastest dispatch, send the summary directly to our WhatsApp desk below.',
      sendWhatsapp: 'Send Request on WhatsApp',
      newRequest: 'Submit another request',
    },
    footer: {
      summary:
        'Kuwait Manpower Supply (KMS) provides compliant skilled and general labor for construction, warehouses, commercial cleaning, MEP, and industrial operations in Kuwait.',
      rights: 'Kuwait Manpower Supply (KMS). All rights reserved.',
      downloadProfile: 'Company Profile Guide',
    },
    whatsappFloat: 'WhatsApp +965 4102 8255',
  },
  ar: {
    brand: 'شركة الكويت لتوريد الأيدي العاملة',
    pageTitle: 'شركة الكويت لتوريد الأيدي العاملة – عمالة ماهرة وعامة في الكويت',
    nav: {
      categories: 'فئات العمالة',
      builder: 'تجهيز الطاقم',
      process: 'آلية العمل',
      blog: 'المدونة',
      contact: 'اتصل بنا',
      cta: 'اطلب عمالة',
    },
    hero: {
      eyebrow: 'توريد العمالة في الكويت · عمالة ماهرة وعامة',
      headline: 'توريد موثوق للعمالة الماهرة والعامة في جميع أنحاء الكويت.',
      description:
        'توفر شركة الكويت لتوريد الأيدي العاملة (KMS) عمالة البناء، عمال المستودعات، عمالة النظافة التجارية، فنيي الكهرباء والتكييف، والنقل اليومي بامتثال كامل لإقامة المادة 18 والرواتب.',
      primaryCta: 'جهّز طاقمك واطلب عرضاً',
      secondaryCta: 'تحميل ملف الشركة والخدمات',
      stats: [
        { value: '500+', label: 'عامل جاهز داخل الكويت' },
        { value: '24–48 ساعة', label: 'سرعة التوجيه للموقع' },
        { value: '100%', label: 'إقامة مادة 18 ورواتب نظامية' },
        { value: '6 محافظات', label: 'تغطية شاملة لدولة الكويت' },
      ],
    },
    zonesStrip: {
      label: 'انتشار وتوريد يومي نشط في كافة المناطق الصناعية والتجارية بالكويت',
    },
    categories: {
      eyebrow: 'فئات توريد العمالة',
      title: 'عمالة جاهزة للمباشرة الفورية في موقعك.',
      subtitle:
        'فرق عمالة متخصصة وواضحة للبناء والمستودعات والنظافة التجارية والأعمال الفنية والنقل اليومي.',
      requestBtn: 'اطلب هذه الفئة',
    },
    contracts: {
      eyebrow: 'خيارات تعاقد مرنة',
      title: 'استعن بالعمالة أسبوعياً أو شهرياً أو سنوياً.',
      subtitle:
        'اختر مدة العقد المناسبة لحجم عملك دون أعباء التوظيف الدائم أو الإقامات.',
    },
    process: {
      eyebrow: 'خطوات بسيطة وأسئلة شائعة',
      title: 'من طلب الأعداد حتى مباشرة العمال في الموقع.',
      subtitle:
        'ثلاث خطوات واضحة مع امتثال قانوني كامل وكشوف حضور وضمان استبدال سريع.',
      steps: [
        {
          number: '01',
          title: 'جهّز الطاقم وحدد الموقع',
          body: 'اختر التخصصات والأعداد والمنطقة في الكويت ومدة العقد عبر الأداة التفاعلية أو الواتساب.',
        },
        {
          number: '02',
          title: 'الفحص والجاهزية القانونية',
          body: 'نرشح عمالة مفحوصة ببطاقات مدنية سارية وإقامات نظامية (مادة 18) ومعدات سلامة وأسعار واضحة.',
        },
        {
          number: '03',
          title: 'المباشرة والإدارة الكاملة',
          body: 'يباشر العمال في الموعد بينما تتولى KMS الرواتب والسكن والنقل اليومي وضمان الاستبدال خلال 24–48 ساعة.',
        },
      ],
      faqTitle: 'الأسئلة الشائعة حول توريد العمالة',
    },
    leadership: {
      eyebrow: 'الإدارة التنفيذية',
      title: 'التزام مباشر من مكتب الرئيس التنفيذي.',
      quote:
        '«تحتاج الشركات في الكويت إلى خدمة توريد عمالة واضحة، قانونية، وموثوقة. في شركة الكويت لتوريد الأيدي العاملة نلتزم شخصياً بجودة كل عامل نوفره، من انتظام الحضور والامتثال الكامل حتى سرعة الاستجابة عند توسع مشروعك.»',
      bio: 'بقيادة الرئيس التنفيذي وقاص شودري، تخدم شركة الكويت لتوريد الأيدي العاملة (KMS) شركات المقاولات والمستودعات والمصانع والمكاتب والفنادق في جميع محافظات الكويت.',
      directCall: 'اتصال بمكتب الرئيس التنفيذي',
      whatsappDirect: 'واتساب مكتب الرئيس التنفيذي',
    },
    blog: {
      eyebrow: 'المدونة والمقالات الإرشادية',
      title: 'مقالات وأدلة حول توريد العمالة في الكويت.',
      subtitle:
        'أدلة عملية حول استئجار عمالة البناء وعقود المستودعات والنظافة التجارية وفحص الفنيين وقانون العمل الكويتي.',
      searchPlaceholder: 'ابحث في المقالات...',
      allCategories: 'جميع المقالات',
      categoryLabels: {
        'Hiring Guides': 'أدلة التوظيف',
        'Labor Law': 'قانون العمل',
        Operations: 'العمليات',
      },
      readArticle: 'اقرأ المقال',
      emptyState: 'لا توجد مقالات مطابقة للبحث أو التصنيف المحدد.',
      resetFilter: 'عرض جميع المقالات',
    },
    contact: {
      eyebrow: 'طلب توريد عمالة',
      title: 'احصل على عرض سعر واضح وسريع.',
      subtitle:
        'أرسل عدد العمال وموقع المشروع أدناه أو تواصل مباشرة عبر الواتساب مع مكتب العمليات.',
      ceoOffice: 'مكتب الرئيس التنفيذي المباشر',
      kuwaitDesk: 'مكتب العمليات – الكويت',
      address: 'تغطية مدينة الكويت، الشويخ، صبحان، الصليبية، والأحمدي',
      hours: 'الأحد – الخميس: 7:00 ص – 3:00 م · السبت: 8:30 ص – 12:30 م',
      formTitle: 'نموذج طلب العمالة',
      fullName: 'الاسم الكامل',
      company: 'اسم الشركة',
      phone: 'رقم الهاتف أو الواتساب',
      email: 'البريد الإلكتروني',
      category: 'فئة العمالة الأساسية',
      workersCount: 'عدد العمال المطلوب',
      duration: 'مدة العقد',
      notes: 'موقع العمل وتفاصيل التخصصات',
      notesPlaceholder:
        'مثال: نحتاج 12 عامل مستودع و2 مشغل رافعة شوكية في صبحان بدءاً من يوم الاثنين...',
      submit: 'طلب عرض سعر',
      validationError: 'يرجى إدخال الاسم والشركة والبريد الإلكتروني ورقم الهاتف وتفاصيل العمالة.',
      successTitle: 'تم استلام طلب العمالة',
      successBody:
        'شكراً لتواصلك. تم تسجيل طلبك لدى فريق التعبئة، ويمكنك إرسال الملخص فوراً عبر الواتساب للتوجيه السريع.',
      sendWhatsapp: 'إرسال الطلب عبر واتساب',
      newRequest: 'إرسال طلب جديد',
    },
    footer: {
      summary:
        'توفر شركة الكويت لتوريد الأيدي العاملة (KMS) عمالة ماهرة وعامة مرخصة للبناء والمستودعات والنظافة التجارية والأعمال الفنية في دولة الكويت.',
      rights: 'شركة الكويت لتوريد الأيدي العاملة (KMS). جميع الحقوق محفوظة.',
      downloadProfile: 'ملف الشركة والخدمات',
    },
    whatsappFloat: 'واتساب ‎+965 4102 8255',
  },
};

export function generateCompanyProfileText(requester: {
  name: string;
  company: string;
  email: string;
}): string {
  const year = new Date().getFullYear();
  return [
    '====================================================================',
    'KUWAIT MANPOWER SUPPLY (KMS) — LABOR SUPPLY CAPABILITY GUIDE',
    '====================================================================',
    `Prepared for: ${requester.name} (${requester.company})`,
    `Email: ${requester.email}`,
    `Date: ${new Date().toISOString().slice(0, 10)}`,
    '',
    'EXECUTIVE CONTACT',
    '--------------------------------------------------------------------',
    'CEO:                Waqas Chauhdry',
    'Kuwait Office:      +965 4102 8255 (Direct / WhatsApp)',
    'Pakistan Office:    Yazman, Bahawalpur | +92 321 7573714',
    'CEO Email:          ceo@kuwaitmanpowersupply.com',
    'Operations Email:   info@kuwaitmanpowersupply.com',
    'Service Coverage:   All 6 Governorates of Kuwait & Pakistan Sourcing Desk',
    '',
    'LABOR SUPPLY CATEGORIES',
    '--------------------------------------------------------------------',
    '01. Construction & Civil Labor (Masons, Carpenters, Steel Fixers, Plasterers, Helpers)',
    '02. Warehouse, Logistics & Factory Staff (Loaders, Pickers, Packers, Forklift Operators)',
    '03. Commercial, Residential & Industrial Cleaning (Offices, Hotels, Clinics, Factories)',
    '04. MEP & Technical Trades (Electricians, HVAC Technicians, Plumbers, 6G Welders)',
    '05. Staff Transport & Industrial Support (Daily Bus/Van Transport, Helpers, Scaffolders)',
    '',
    'EMPLOYER GUARANTEES',
    '--------------------------------------------------------------------',
    '- 24 to 48 hour typical dispatch for standard trades in Kuwait',
    '- 100% Kuwait Labor Law compliance (Article 18 residency & bank payroll)',
    '- Worker housing, medical insurance, and optional daily site transport',
    '- 24–48 hr rapid replacement guarantee at zero extra hiring fee',
    '',
    `© ${year} Kuwait Manpower Supply (KMS). Call or WhatsApp +965 4102 8255.`,
  ].join('\n');
}
