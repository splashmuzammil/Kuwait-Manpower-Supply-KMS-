export type Locale = 'en' | 'ar';

export type ProjectSector = 'Oil & Gas' | 'Public Works' | 'Manpower';
export type ProjectStatus = 'Ongoing' | 'Completed';

export interface CapabilityItem {
  id: string;
  number: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  featured?: boolean;
  image?: string;
  imageAlt?: Record<Locale, string>;
}

export interface ProjectItem {
  id: string;
  title: Record<Locale, string>;
  client: Record<Locale, string>;
  location: Record<Locale, string>;
  status: ProjectStatus;
  sector: ProjectSector;
  year: string;
  workforceDeployed: string;
  summary: Record<Locale, string>;
  scopeHighlights: Record<Locale, string[]>;
  image?: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_kuwait_infrastructure_1797187696258.jpg',
  ceo: '/src/assets/images/ceo_waqas_portrait_1797187695536.jpg',
  manpower: '/src/assets/images/service_manpower_engineering_1797187697616.jpg',
  oilGas: '/src/assets/images/project_oil_gas_facility_1797187697291.jpg',
  civilLandmark: '/src/assets/images/project_civil_landmark_1797187697367.jpg',
} as const;

export const COMPANY_CONTACT = {
  ceoName: { en: 'Waqas Chauhdry', ar: 'وقاص شودري' },
  ceoTitle: { en: 'Chief Executive Officer', ar: 'الرئيس التنفيذي' },
  phoneDisplay: '+965 4102 8255',
  phoneHref: 'tel:+96541028255',
  whatsappNumber: '96541028255',
  ceoEmail: 'ceo@kuwaitmanpowersupply.com',
  infoEmail: 'info@kuwaitmanpowersupply.com',
  operationsEmail: 'operations@kuwaitmanpowersupply.com',
} as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'manpower-supply',
    number: '01',
    featured: true,
    image: IMAGES.manpower,
    imageAlt: {
      en: 'Certified engineers and site supervisors reviewing industrial blueprints in Kuwait',
      ar: 'مهندسون ومشرفو مواقع معتمدون يراجعون المخططات الصناعية في الكويت',
    },
    title: {
      en: 'Skilled & Technical Manpower Supply',
      ar: 'توريد الأيدي العاملة الفنية والمهنية',
    },
    summary: {
      en: 'Rapid mobilization of vetted engineers, QA/QC inspectors, HSE officers, certified welders, pipefitters, electricians, heavy equipment operators, and administrative personnel compliant with Kuwait Labor Law.',
      ar: 'تعبئة سريعة للمهندسين المعتمدين، مفتشي الجودة، ضباط السلامة، اللحامين، فنيي الكهرباء والميكانيكا، مشغلي المعدات الثقيلة، والكوادر الإدارية وفق قانون العمل الكويتي.',
    },
    deliverables: {
      en: [
        'Civil, Mechanical & Electrical Engineers',
        '6G Welders, Fabricators & Riggers',
        'NEBOSH / IOSH HSE Supervisors',
        'Full Residency, Payroll & Site Transport',
      ],
      ar: [
        'مهندسون مدنيون وميكانيكيون وكهربائيون',
        'لحامون معتمدون وفنيو تمديدات وأنابيب',
        'مشرفو صحة وسلامة مهنية معتمدون',
        'إدارة كاملة للإقامة والرواتب والنقل للمواقع',
      ],
    },
  },
  {
    id: 'civil-construction',
    number: '02',
    title: {
      en: 'Civil Construction & Infrastructure',
      ar: 'الإنشاءات المدنية والبنية التحتية',
    },
    summary: {
      en: 'Turnkey structural civil works for ministry complexes, healthcare facilities, schools, roads, drainage networks, and commercial buildings across all six Kuwait governorates.',
      ar: 'أعمال إنشائية متكاملة للمجمعات الحكومية، المراكز الصحية، المدارس، الطرق وشبكات الصرف، والمباني التجارية في جميع محافظات الكويت.',
    },
    deliverables: {
      en: [
        'Reinforced Concrete & Structural Steel',
        'Roads, Storm Drainage & Earthworks',
        'Turnkey Fit-Out & Handover',
      ],
      ar: [
        'الخرسانة المسلحة والهياكل الفولاذية',
        'أعمال الطرق وشبكات الصرف الصحي',
        'التشطيبات المتكاملة وتسليم المشاريع',
      ],
    },
  },
  {
    id: 'oil-gas-industrial',
    number: '03',
    title: {
      en: 'Oil & Gas and Industrial Support',
      ar: 'دعم قطاع النفط والغاز والمنشآت الصناعية',
    },
    summary: {
      en: 'Specialized shutdown crews, substation civil construction, plant maintenance technicians, and workshop renovations aligned with K-Company safety protocols.',
      ar: 'فرق متخصصة للصيانة الدورية والإنشاءات المدنية للمحطات الفرعية وتأهيل الورش وفق معايير السلامة لقطاع النفط.',
    },
    deliverables: {
      en: [
        'H2S & Confined Space Certified Teams',
        'Substation & Control Room Civil Works',
        'Plant Turnaround & Shutdown Support',
      ],
      ar: [
        'فرق مدربة على السلامة في مواقع النفط والغاز',
        'الأعمال المدنية لغرف التحكم والمحطات الفرعية',
        'دعم عمليات الصيانة الدورية والتوقفات الفنية',
      ],
    },
  },
  {
    id: 'mep-engineering',
    number: '04',
    title: {
      en: 'Mechanical, Electrical & Plumbing (MEP)',
      ar: 'الأعمال الميكانيكية والكهربائية والصحية (MEP)',
    },
    summary: {
      en: 'End-to-end installation, testing, and commissioning of LV/MV electrical distribution, HVAC chillers, sanitary plumbing, and firefighting systems.',
      ar: 'تركيب وفحص وتشغيل أنظمة التوزيع الكهربائي، التكييف المركزي، الشبكات الصحية، وأنظمة مكافحة الحريق.',
    },
    deliverables: {
      en: [
        'HVAC & Chilled Water Systems',
        'Power Distribution & Low-Current',
        'Firefighting & Sanitary Plumbing',
      ],
      ar: [
        'أنظمة التكييف والتبريد المركزي',
        'تمديدات الطاقة والتيار الخفيف',
        'أنظمة مكافحة الحريق والتمديدات الصحية',
      ],
    },
  },
  {
    id: 'facility-management',
    number: '05',
    title: {
      en: 'Facility Management & Premises Operations',
      ar: 'إدارة المرافق وتشغيل وصيانة المباني',
    },
    summary: {
      en: 'Preventive and corrective building maintenance, hard and soft services, and 24/7 technical call-out coverage for government and corporate premises.',
      ar: 'الصيانة الوقائية والتصحيحية للمباني، وخدمات التشغيل الشاملة مع استجابة فنية على مدار الساعة للمنشآت الحكومية والخاصة.',
    },
    deliverables: {
      en: [
        'Planned Preventive Maintenance (PPM)',
        '24/7 Emergency Technical Response',
        'Asset Lifecycle & Energy Audits',
      ],
      ar: [
        'برامج الصيانة الوقائية المجدولة',
        'فرق طوارئ فنية على مدار الساعة',
        'إدارة دورة حياة الأصول وكفاءة الطاقة',
      ],
    },
  },
  {
    id: 'scaffolding-logistics',
    number: '06',
    title: {
      en: 'Scaffolding & Site Equipment Logistics',
      ar: 'السقالات الصناعية ولوجستيات المعدات',
    },
    summary: {
      en: 'Third-party inspected industrial scaffolding erection, dismantling, and heavy construction equipment mobilization with certified operators.',
      ar: 'توريد وتركيب وفك السقالات الصناعية المعتمدة، وتوفير المعدات الثقيلة للمواقع مع مشغلين مرخصين.',
    },
    deliverables: {
      en: [
        'BS / OSHA Compliant Scaffolding',
        'Cranes, Forklifts & Site Transport',
        'Certified Rigging & Inspection Tags',
      ],
      ar: [
        'سقالات صناعية مطابقة للمعايير العالمية',
        'رافعات ومعدات ثقيلة ونقل للمواقع',
        'فحص دوري وشهادات سلامة معتمدة',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'south-khaitan-medical',
    title: {
      en: 'Medical Center in South Khaitan',
      ar: 'المركز الصحي في جنوب خيطان',
    },
    client: {
      en: 'Public Authority for Housing Welfare (PAHW)',
      ar: 'المؤسسة العامة للرعاية السكنية',
    },
    location: { en: 'South Khaitan, Kuwait', ar: 'جنوب خيطان، الكويت' },
    status: 'Ongoing',
    sector: 'Public Works',
    year: '2024–Present',
    workforceDeployed: '95 Specialists',
    image: IMAGES.civilLandmark,
    summary: {
      en: 'Civil construction, medical-grade MEP installations, and dedicated site technical staffing for a full-service public healthcare facility.',
      ar: 'أعمال الإنشاءات المدنية والأنظمة الكهروميكانيكية الطبية وتوفير الكوادر الفنية لمركز صحي حكومي متكامل.',
    },
    scopeHighlights: {
      en: [
        'Structural concrete shell and limestone facade finishes',
        'Medical gas piping, cleanroom HVAC, and backup power',
        'Full QA/QC documentation and PAHW compliance supervision',
      ],
      ar: [
        'الهيكل الخرساني وتشطيبات الواجهات الحجرية',
        'شبكات الغازات الطبية والتكييف المعقم والطاقة الاحتياطية',
        'توثيق كامل للجودة والامتثال لمتطلبات المؤسسة',
      ],
    },
  },
  {
    id: 'koc-premises-part-2',
    title: {
      en: 'Maintenance Services for Company Premises – Part II',
      ar: 'خدمات صيانة مباني ومنشآت الشركة – الجزء الثاني',
    },
    client: {
      en: 'Kuwait Oil Company (KOC)',
      ar: 'شركة نفط الكويت (KOC)',
    },
    location: { en: 'Ahmadi & Operational Areas', ar: 'الأحمدي والمناطق التشغيلية' },
    status: 'Ongoing',
    sector: 'Oil & Gas',
    year: '2024–Present',
    workforceDeployed: '140 Technicians',
    image: IMAGES.oilGas,
    summary: {
      en: 'Multi-trade preventive and corrective civil, electrical, and plumbing maintenance across operational buildings and company premises.',
      ar: 'أعمال الصيانة الوقائية والتصحيحية المدنية والكهربائية والصحية متعددة التخصصات لمنشآت ومباني الشركة التشغيلية.',
    },
    scopeHighlights: {
      en: [
        'Dedicated rapid-response MEP & civil maintenance teams',
        'Zero-LTI HSE track record across active energy zones',
        'Preventive inspection scheduling and parts procurement',
      ],
      ar: [
        'فرق صيانة مدنية وكهروميكانيكية سريعة الاستجابة',
        'سجل سلامة خالٍ من الإصابات في المواقع النفطية',
        'جداول فحص وقائية وتوريد قطع الغيار المعتمدة',
      ],
    },
  },
  {
    id: 'pic-manpower-supply',
    title: {
      en: 'Technical, Administrative & Financial Manpower Supply',
      ar: 'توريد الكوادر الفنية والإدارية والمالية',
    },
    client: {
      en: 'Petrochemical Industries Company (PIC)',
      ar: 'شركة صناعة الكيماويات البترولية (PIC)',
    },
    location: { en: 'Shuaiba Industrial Area', ar: 'منطقة الشعيبة الصناعية' },
    status: 'Completed',
    sector: 'Manpower',
    year: '2023',
    workforceDeployed: '110 Personnel',
    summary: {
      en: 'Long-term deployment of screened technical coordinators, document controllers, financial analysts, and administrative officers.',
      ar: 'توفير طويل الأمد للمنسقين الفنيين ومراقبي الوثائق والمحللين الماليين والكوادر الإدارية المتخصصة.',
    },
    scopeHighlights: {
      en: [
        '98.5% retention rate across multi-year contract tenure',
        'Full Kuwait Labor Law payroll, leave, and indemnity administration',
        '48-hour replacement guarantee for critical site roles',
      ],
      ar: [
        'نسبة استقرار وظيفي 98.5% طوال مدة العقد',
        'إدارة كاملة للرواتب والإجازات وفق قانون العمل الكويتي',
        'ضمان الاستبدال خلال 48 ساعة للأدوار التشغيلية الحرجة',
      ],
    },
  },
  {
    id: 'hawally-courts-complex',
    title: {
      en: 'Hawally Courts Complex – Construction & Furnishing',
      ar: 'مجمع محاكم حولي – الإنشاء والتأثيث',
    },
    client: {
      en: 'Ministry of Public Works (MPW)',
      ar: 'وزارة الأشغال العامة',
    },
    location: { en: 'Hawally Governorate', ar: 'محافظة حولي' },
    status: 'Completed',
    sector: 'Public Works',
    year: '2022',
    workforceDeployed: '165 Engineers & Trades',
    summary: {
      en: 'Major judicial landmark encompassing structural construction, acoustic courtrooms, security systems, and turnkey interior furnishing.',
      ar: 'معلم قضائي بارز يشمل الأعمال الإنشائية، تجهيز قاعات المحاكم، أنظمة الأمن، والتأثيث الداخلي المتكامل.',
    },
    scopeHighlights: {
      en: [
        'High-security public and judicial circulation zones',
        'Integrated BMS, CCTV, and acoustic wood paneling',
        'Delivered in full compliance with MPW specifications',
      ],
      ar: [
        'مسارات آمنة ومنفصلة للقضاة والمراجعين',
        'أنظمة إدارة مباني متكاملة وعزل صوتي متطور',
        'تسليم كامل مطابق لمواصفات وزارة الأشغال العامة',
      ],
    },
  },
  {
    id: 'koc-control-substation',
    title: {
      en: 'Civil Works for Control Centre & Substation Buildings',
      ar: 'الأعمال المدنية لمركز التحكم ومباني المحطات الفرعية',
    },
    client: {
      en: 'Kuwait Oil Company (KOC)',
      ar: 'شركة نفط الكويت (KOC)',
    },
    location: { en: 'North & South Kuwait Fields', ar: 'حقول شمال وجنوب الكويت' },
    status: 'Completed',
    sector: 'Oil & Gas',
    year: '2022',
    workforceDeployed: '80 Specialists',
    summary: {
      en: 'Heavy-duty blast-resistant civil construction, cable trenches, equipment foundations, and control room finishes for power substations.',
      ar: 'أعمال مدنية عالية التحمل، قنوات كابلات، قواعد معدات، وتشطيبات غرف التحكم للمحطات الكهربائية الفرعية.',
    },
    scopeHighlights: {
      en: [
        'Precision heavy equipment foundations and cable basements',
        'Strict adherence to KOC permit-to-work and HSE standards',
        'Zero rework on structural concrete QA inspections',
      ],
      ar: [
        'قواعد دقيقة للمعدات الثقيلة وسراديب الكابلات',
        'التزام صارم بتصاريح العمل ومعايير السلامة النفطية',
        'اعتماد فوري لجميع فحوصات جودة الخرسانة',
      ],
    },
  },
  {
    id: 'farwaniya-police-hq',
    title: {
      en: 'Al Farwaniyah Police Headquarters',
      ar: 'مبنى مديرية أمن الفروانية',
    },
    client: {
      en: 'Ministry of Public Works (MPW)',
      ar: 'وزارة الأشغال العامة',
    },
    location: { en: 'Al Farwaniyah Governorate', ar: 'محافظة الفروانية' },
    status: 'Completed',
    sector: 'Public Works',
    year: '2021',
    workforceDeployed: '120 Personnel',
    summary: {
      en: 'Command headquarters building featuring reinforced perimeter security, communications infrastructure, and multi-floor administrative offices.',
      ar: 'مبنى قيادة أمني متكامل يضم تحصينات أمنية وبنية تحتية للاتصالات ومكاتب إدارية متعددة الطوابق.',
    },
    scopeHighlights: {
      en: [
        'Turnkey civil, MEP, and low-current security integration',
        'Emergency generator plant and uninterrupted power systems',
        'Completed on schedule with full ministry handover',
      ],
      ar: [
        'تكامل كامل للأعمال المدنية والكهروميكانيكية والأمنية',
        'محطة مولدات طوارئ وأنظمة طاقة غير منقطعة',
        'تسليم نهائي ضمن الجدول الزمني المعتمد',
      ],
    },
  },
  {
    id: 'sheikh-saad-sporting-halls',
    title: {
      en: 'Sheikh Saad Sporting Halls Complex',
      ar: 'مجمع صالات الشيخ سعد الرياضية',
    },
    client: {
      en: 'Public Authority for Youth & Sport',
      ar: 'الهيئة العامة للشباب والرياضة',
    },
    location: { en: 'Sabah Al-Salem, Kuwait', ar: 'صباح السالم، الكويت' },
    status: 'Completed',
    sector: 'Public Works',
    year: '2021',
    workforceDeployed: '130 Personnel',
    summary: {
      en: 'Large-span steel truss indoor athletic halls, spectator seating tiers, specialized sports flooring, and high-capacity HVAC systems.',
      ar: 'صالات رياضية مغلقة بهياكل فولاذية واسعة، مدرجات للجماهير، أرضيات رياضية معتمدة، وأنظمة تكييف عالية القدرة.',
    },
    scopeHighlights: {
      en: [
        'Long-span structural steel roofing and acoustic treatment',
        'International-standard sports court flooring & lighting',
        'Comprehensive MEP and fire-life-safety commissioning',
      ],
      ar: [
        'أسقف فولاذية واسعة المدى ومعالجة صوتية متقدمة',
        'أرضيات وإضاءة ملاعب وفق المعايير الدولية',
        'فحص وتشغيل شامل لأنظمة الإطفاء والسلامة',
      ],
    },
  },
  {
    id: 'sabhan-labor-city',
    title: {
      en: 'Sabhan Labor City – Design & Construction',
      ar: 'مدينة العمال في صبحان – التصميم والإنشاء',
    },
    client: {
      en: 'Ministry of Public Works (MPW)',
      ar: 'وزارة الأشغال العامة',
    },
    location: { en: 'Sabhan Industrial Area', ar: 'منطقة صبحان الصناعية' },
    status: 'Completed',
    sector: 'Manpower',
    year: '2020',
    workforceDeployed: '210 Personnel',
    summary: {
      en: 'Purpose-built residential workforce accommodation complex with dining halls, clinics, utility networks, and site management infrastructure.',
      ar: 'مجمع سكني متكامل للعمالة يضم قاعات طعام وعيادات وشبكات مرافق وبنية تحتية لإدارة الموقع.',
    },
    scopeHighlights: {
      en: [
        'High-capacity residential blocks meeting welfare regulations',
        'Dedicated water, sewage, electrical, and fire safety utilities',
        'Integrated camp operations and facility maintenance handover',
      ],
      ar: [
        'مبانٍ سكنية عالية السعة مطابقة لمعايير الرعاية العمالية',
        'شبكات مياه وصرف وكهرباء وإطفاء مستقلة',
        'تسليم متكامل مع خطط التشغيل والصيانة',
      ],
    },
  },
  {
    id: 'east-kuwait-workshops',
    title: {
      en: 'Renovation of Workshop Buildings (East Kuwait-I)',
      ar: 'تأهيل وتجديد مباني الورش (شرق الكويت-1)',
    },
    client: {
      en: 'Kuwait Oil Company (KOC)',
      ar: 'شركة نفط الكويت (KOC)',
    },
    location: { en: 'East Kuwait Operations', ar: 'عمليات شرق الكويت' },
    status: 'Completed',
    sector: 'Oil & Gas',
    year: '2020',
    workforceDeployed: '65 Technicians',
    summary: {
      en: 'Structural upgrades, industrial epoxy flooring, overhead crane rail servicing, and electrical modernization for heavy maintenance workshops.',
      ar: 'تحديثات إنشائية، أرضيات إيبوكسي صناعية، صيانة مسارات الرافعات العلوية، وتحديث الأنظمة الكهربائية للورش.',
    },
    scopeHighlights: {
      en: [
        'Phased execution keeping adjacent plant workshops active',
        'Heavy-duty chemical-resistant industrial floor coatings',
        'Upgraded LED high-bay lighting and ventilation systems',
      ],
      ar: [
        'تنفيذ مرحلي مع استمرار عمل الورش المجاورة دون توقف',
        'أرضيات صناعية مقاومة للمواد الكيميائية والأحمال الثقيلة',
        'تحديث كامل لأنظمة الإضاءة والتهوية الصناعية',
      ],
    },
  },
  {
    id: 'jahra-hospital-clinics',
    title: {
      en: 'External Clinics Building – Jahra Hospital',
      ar: 'مبنى العيادات الخارجية – مستشفى الجهراء',
    },
    client: {
      en: 'Ministry of Health (MOH)',
      ar: 'وزارة الصحة',
    },
    location: { en: 'Al Jahra Governorate', ar: 'محافظة الجهراء' },
    status: 'Completed',
    sector: 'Public Works',
    year: '2019',
    workforceDeployed: '105 Personnel',
    summary: {
      en: 'Outpatient clinical wing expansion engineered for high daily patient volume with infection-control HVAC and turnkey clinical finishes.',
      ar: 'توسعة جناح العيادات الخارجية المصممة لاستيعاب كثافة عالية من المراجعين مع أنظمة تكييف لمكافحة العدوى.',
    },
    scopeHighlights: {
      en: [
        'Healthcare-grade flooring, wall protection, and cabinetry',
        'HEPA-filtered clinical ventilation and nurse-call integration',
        'Constructed adjacent to live hospital operations with zero disruption',
      ],
      ar: [
        'تشطيبات طبية متخصصة ومقاومة للبكتيريا',
        'أنظمة تهوية طبية بمرشحات HEPA واستدعاء الممرضين',
        'تنفيذ بجوار المستشفى القائم دون التأثير على الخدمة الطبية',
      ],
    },
  },
  {
    id: 'mubarak-alkabeer-sports',
    title: {
      en: '6 Sports Halls – Mubarak Al-Kabeer Governorate',
      ar: 'إنشاء 6 صالات رياضية – محافظة مبارك الكبير',
    },
    client: {
      en: 'Ministry of Education (MOE)',
      ar: 'وزارة التربية',
    },
    location: { en: 'Mubarak Al-Kabeer Governorate', ar: 'محافظة مبارك الكبير' },
    status: 'Completed',
    sector: 'Public Works',
    year: '2019',
    workforceDeployed: '90 Personnel',
    summary: {
      en: 'Multi-site simultaneous construction of six school gymnasiums with standardized steel framing, HVAC, and locker facilities.',
      ar: 'تنفيذ متزامن لست صالات رياضية مدرسية بهياكل فولاذية موحدة وأنظمة تكييف ومرافق خدمية.',
    },
    scopeHighlights: {
      en: [
        'Parallel multi-site workforce coordination across six campuses',
        'Impact-resistant athletic flooring and acoustic panels',
        'Delivered ahead of the academic term opening',
      ],
      ar: [
        'إدارة فرق عمل متوازية في ستة مواقع مدرسية',
        'أرضيات رياضية ممتصة للصدمات وعوازل صوتية',
        'تسليم المشاريع قبل بدء العام الدراسي',
      ],
    },
  },
  {
    id: 'farwaniya-kindergartens',
    title: {
      en: '7 Kindergarten Buildings in Al Farwaniyah',
      ar: 'إنشاء 7 مبانٍ لرياض الأطفال في الفروانية',
    },
    client: {
      en: 'Ministry of Education (MOE)',
      ar: 'وزارة التربية',
    },
    location: { en: 'Al Farwaniyah Governorate', ar: 'محافظة الفروانية' },
    status: 'Completed',
    sector: 'Public Works',
    year: '2018',
    workforceDeployed: '115 Personnel',
    summary: {
      en: 'Turnkey construction of seven early-education campuses with shaded outdoor play zones, child-safe interiors, and full MEP utilities.',
      ar: 'بناء متكامل لسبعة مبانٍ لرياض الأطفال مع ساحات لعب مظللة وتشطيبات آمنة للأطفال وكافة المرافق.',
    },
    scopeHighlights: {
      en: [
        'Child-safe architectural details and shaded courtyards',
        'Full plumbing, fire alarm, and cooling infrastructure',
        'Consistent quality inspection sign-offs across all 7 sites',
      ],
      ar: [
        'تفاصيل معمارية آمنة للأطفال وساحات مظللة',
        'أنظمة صحية وإنذار حريق وتكييف متكاملة',
        'اعتماد جودة موحد في جميع المواقع السبعة',
      ],
    },
  },
];

export const ISO_STANDARDS = [
  {
    code: 'ISO 9001:2015',
    title: { en: 'Quality Management System', ar: 'نظام إدارة الجودة' },
    description: {
      en: 'Documented trade vetting, QA/QC site inspection protocols, and client handover auditing.',
      ar: 'فحص موثق للكوادر وبروتوكولات ضبط الجودة وتدقيق تسليم المشاريع.',
    },
  },
  {
    code: 'ISO 14001:2015',
    title: { en: 'Environmental Management System', ar: 'نظام الإدارة البيئية' },
    description: {
      en: 'Responsible waste handling, dust control, and sustainable resource planning on Kuwait project sites.',
      ar: 'إدارة مسؤولة للمخلفات وتقليل الأثر البيئي واستدامة الموارد في مواقع العمل.',
    },
  },
  {
    code: 'ISO 45001:2018',
    title: { en: 'Occupational Health & Safety', ar: 'الصحة والسلامة المهنية' },
    description: {
      en: 'Mandatory site safety inductions, summer midday heat-stress compliance, PPE auditing, and zero-harm targets.',
      ar: 'تدريب إلزامي للسلامة، الالتزام بساعات حظر العمل الصيفي، وفحص معدات الوقاية لتحقيق صفر إصابات.',
    },
  },
] as const;

export const UI_COPY: Record<
  Locale,
  {
    brand: string;
    nav: {
      capabilities: string;
      leadership: string;
      projects: string;
      standards: string;
      contact: string;
      cta: string;
    };
    hero: {
      locationLine: string;
      headline: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      stats: { value: string; label: string; context: string }[];
    };
    sectorsStrip: {
      label: string;
      entities: string[];
    };
    capabilities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      actionLabel: string;
    };
    leadership: {
      eyebrow: string;
      title: string;
      quote: string;
      bio: string;
      directCall: string;
      whatsappDirect: string;
      commitments: { metric: string; label: string }[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      filters: { key: string; label: string }[];
      viewBrief: string;
      emptyState: string;
      resetFilter: string;
      statusLabels: Record<ProjectStatus, string>;
      sectorLabels: Record<ProjectSector, string>;
    };
    standards: {
      eyebrow: string;
      title: string;
      subtitle: string;
      readinessTitle: string;
      readinessItems: { heading: string; detail: string }[];
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ceoOfficeTitle: string;
      opsOfficeTitle: string;
      opsAddress: string;
      hours: string;
      formTitle: string;
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      service: string;
      headcount: string;
      details: string;
      detailsPlaceholder: string;
      submit: string;
      successTitle: string;
      successBody: string;
      sendWhatsapp: string;
      newRequest: string;
      validationError: string;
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
    nav: {
      capabilities: 'Capabilities',
      leadership: 'Leadership',
      projects: 'Projects',
      standards: 'Standards',
      contact: 'Contact',
      cta: 'Request Workforce',
    },
    hero: {
      locationLine: 'Kuwait Operations · Skilled Workforce & Industrial Contracting',
      headline: 'Certified workforce and civil execution for Kuwait’s critical projects.',
      description:
        'Kuwait Manpower Supply (KMS) mobilizes vetted engineers, technical trades, civil construction teams, MEP specialists, and facility operations personnel for government ministries, oil & gas operators, and private developments.',
      primaryCta: 'Request Workforce Quote',
      secondaryCta: 'Download Company Profile',
      stats: [
        { value: '500+', label: 'Active Workforce Pool', context: 'Engineers, technicians & certified trades' },
        { value: '50+', label: 'Delivered Projects', context: 'Oil & gas, civic, healthcare & schools' },
        { value: '48 hrs', label: 'Mobilization Assessment', context: 'Rapid deployment across all 6 governorates' },
        { value: '100%', label: 'Labor Law Compliance', context: 'Visa, payroll, housing & HSE governance' },
      ],
    },
    sectorsStrip: {
      label: 'Supporting projects aligned with Kuwait’s major public & energy authorities',
      entities: [
        'Kuwait Petroleum & K-Companies (KOC · KNPC · PIC · KIPIC)',
        'Ministry of Public Works (MPW)',
        'Public Authority for Housing Welfare (PAHW)',
        'Ministry of Health & Ministry of Education',
        'MEW & Commercial Developments',
      ],
    },
    capabilities: {
      eyebrow: 'Core Capabilities',
      title: 'Manpower mobilization backed by turnkey engineering.',
      subtitle:
        'Select any service line below to pre-configure your workforce requisition or project tender inquiry.',
      actionLabel: 'Inquire for this service',
    },
    leadership: {
      eyebrow: 'Executive Leadership',
      title: 'Direct executive accountability on every deployment.',
      quote:
        '“In Kuwait’s energy and infrastructure sectors, schedule reliability comes down to the caliber of people on site. At Kuwait Manpower Supply, we personally stand behind every engineer, technician, and trade crew we mobilize—delivering strict safety discipline, full statutory compliance, and measurable productivity from day one.”',
      bio: 'As Chief Executive Officer of Kuwait Manpower Supply (KMS), Waqas Chauhdry leads client mobilization strategy, workforce governance, and multidisciplinary civil and industrial contracting operations across Kuwait.',
      directCall: 'Call CEO Office',
      whatsappDirect: 'WhatsApp CEO Office',
      commitments: [
        { metric: '100%', label: 'Kuwait Labor Law & Residency Compliance' },
        { metric: 'Zero-Harm', label: 'Site HSE & Summer Heat-Stress Governance' },
        { metric: 'Direct', label: 'Executive Escalation & Client Account Desk' },
      ],
    },
    projects: {
      eyebrow: 'Project Track Record',
      title: 'Deployments & landmarks across Kuwait.',
      subtitle:
        'Filter by delivery status or sector, or inspect individual project briefs for trade allocation and scope highlights.',
      searchPlaceholder: 'Search project, client, or governorate...',
      filters: [
        { key: 'All', label: 'All Projects' },
        { key: 'Ongoing', label: 'Ongoing' },
        { key: 'Completed', label: 'Completed' },
        { key: 'Oil & Gas', label: 'Oil & Gas' },
        { key: 'Public Works', label: 'Public Works' },
        { key: 'Manpower', label: 'Manpower' },
      ],
      viewBrief: 'Inspect brief',
      emptyState: 'No projects match your current filter or search query.',
      resetFilter: 'Reset filters',
      statusLabels: { Ongoing: 'Ongoing', Completed: 'Completed' },
      sectorLabels: {
        'Oil & Gas': 'Oil & Gas',
        'Public Works': 'Public Works',
        Manpower: 'Manpower',
      },
    },
    standards: {
      eyebrow: 'Compliance & QHSE Standards',
      title: 'Structured for demanding tenders and active energy zones.',
      subtitle:
        'Every KMS deployment is governed by integrated quality, environmental, and occupational safety management frameworks.',
      readinessTitle: 'Operational Readiness & Workforce Governance',
      readinessItems: [
        {
          heading: 'Trade Testing & Credential Verification',
          detail:
            'Every engineer, welder, rigger, and MEP technician undergoes practical trade evaluation and document authentication prior to site arrival.',
        },
        {
          heading: 'Oil & Gas HSE Preparedness',
          detail:
            'Personnel mobilized for K-Company and industrial zones carry current H2S awareness, PTW orientation, and full PPE compliance.',
        },
        {
          heading: 'End-to-End Camp, Transport & Payroll',
          detail:
            'KMS manages residency sponsorship, compliant workforce accommodation, daily site transport, medical coverage, and timely bank payroll.',
        },
      ],
    },
    contact: {
      eyebrow: 'Workforce & Tender Desk',
      title: 'Start a workforce requisition or project inquiry.',
      subtitle:
        'Share your required trades, headcount, or civil/MEP tender scope. Our operations desk responds within one business day.',
      ceoOfficeTitle: 'Executive Office — Chief Executive Officer',
      opsOfficeTitle: 'Kuwait Operations & Mobilization Desk',
      opsAddress: 'Sharq & Fahaheel Industrial Operations, State of Kuwait',
      hours: 'Sun–Thu: 7:00 AM – 3:00 PM · Sat: 8:30 AM – 12:30 PM',
      formTitle: 'Project & Manpower Requisition',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Work Email',
      phone: 'Phone or WhatsApp',
      service: 'Primary Service Needed',
      headcount: 'Estimated Headcount / Scope',
      details: 'Requirements & Timeline',
      detailsPlaceholder:
        'Describe required trades (e.g., 15 electricians, 2 HSE officers), project location in Kuwait, and target mobilization date...',
      submit: 'Submit Requisition',
      successTitle: 'Requisition logged with KMS Operations',
      successBody:
        'Thank you. Our mobilization team has recorded your inquiry and will follow up promptly. For urgent same-day dispatch, continue directly via WhatsApp.',
      sendWhatsapp: 'Send Summary via WhatsApp',
      newRequest: 'Submit another inquiry',
      validationError: 'Please complete all required fields with a valid email and phone number.',
    },
    footer: {
      summary:
        'Kuwait Manpower Supply (KMS) delivers certified workforce mobilization, civil construction, oil & gas support, MEP, and facility management across the State of Kuwait.',
      rights: 'Kuwait Manpower Supply (KMS). All rights reserved.',
      downloadProfile: 'Company Profile Dossier',
    },
    whatsappFloat: 'WhatsApp +965 4102 8255',
  },
  ar: {
    brand: 'شركة الكويت لتوريد الأيدي العاملة',
    nav: {
      capabilities: 'خدماتنا',
      leadership: 'الإدارة التنفيذية',
      projects: 'المشاريع',
      standards: 'الجودة والسلامة',
      contact: 'اتصل بنا',
      cta: 'طلب عمالة',
    },
    hero: {
      locationLine: 'عمليات الكويت · توريد الكوادر الماهرة والمقاولات الصناعية',
      headline: 'كوادر فنية معتمدة وتنفيذ مدني متكامل لمشاريع الكويت الكبرى.',
      description:
        'توفر شركة الكويت لتوريد الأيدي العاملة (KMS) المهندسين والفنيين المعتمدين وفرق الإنشاءات المدنية والأعمال الكهروميكانيكية وإدارة المرافق للوزارات وقطاع النفط والغاز والمشاريع الخاصة.',
      primaryCta: 'طلب توريد عمالة / عرض سعر',
      secondaryCta: 'تحميل ملف الشركة',
      stats: [
        { value: '500+', label: 'كوادر جاهزة للتعبئة', context: 'مهندسون وفنيون وحرفيون معتمدون' },
        { value: '50+', label: 'مشروعاً منجزاً', context: 'النفط والغاز، المرافق الصحية، والمباني الحكومية' },
        { value: '48 ساعة', label: 'تقييم التعبئة السريعة', context: 'انتشار سريع في جميع محافظات الكويت الست' },
        { value: '100%', label: 'امتثال قانوني كامل', context: 'الإقامة والرواتب والسكن ومعايير السلامة' },
      ],
    },
    sectorsStrip: {
      label: 'ندعم المشاريع وفق معايير أبرز الجهات الحكومية والنفطية في دولة الكويت',
      entities: [
        'قطاع النفط والغاز والشركات التابعة (KOC · KNPC · PIC · KIPIC)',
        'وزارة الأشغال العامة (MPW)',
        'المؤسسة العامة للرعاية السكنية (PAHW)',
        'وزارة الصحة ووزارة التربية',
        'وزارة الكهرباء والماء والمشاريع التجارية',
      ],
    },
    capabilities: {
      eyebrow: 'القدرات الأساسية',
      title: 'توريد الأيدي العاملة مدعوماً بالتنفيذ الهندسي المتكامل.',
      subtitle:
        'اختر أي خدمة أدناه لتجهيز طلب توريد العمالة أو استفسار المناقصة مباشرة.',
      actionLabel: 'استفسر عن هذه الخدمة',
    },
    leadership: {
      eyebrow: 'الإدارة التنفيذية',
      title: 'التزام تنفيذي مباشر في كل مشروع وتعبئة عمالية.',
      quote:
        '«في قطاعي الطاقة والبنية التحتية بالكويت، يرتبط الالتزام بالجدول الزمني مباشرة بكفاءة الأفراد في الموقع. في شركة الكويت لتوريد الأيدي العاملة، نلتزم شخصياً بجودة كل مهندس وفني نوفره وفق أعلى معايير السلامة والامتثال القانوني والإنتاجية من اليوم الأول.»',
      bio: 'بصفته الرئيس التنفيذي لشركة الكويت لتوريد الأيدي العاملة (KMS)، يقود وقاص شودري استراتيجية تعبئة الكوادر وحوكمة القوى العاملة وعمليات المقاولات المدنية والصناعية في دولة الكويت.',
      directCall: 'اتصال مباشر بمكتب الرئيس التنفيذي',
      whatsappDirect: 'واتساب مكتب الرئيس التنفيذي',
      commitments: [
        { metric: '100%', label: 'امتثال كامل لقانون العمل الكويتي والإقامات' },
        { metric: 'صفر إصابات', label: 'حوكمة السلامة المهنية ومعايير العمل الصيفي' },
        { metric: 'مباشر', label: 'تواصل تنفيذي مباشر ومتابعة مستمرة للعملاء' },
      ],
    },
    projects: {
      eyebrow: 'سجل المشاريع',
      title: 'مشاريع وتوريدات رائدة في أنحاء الكويت.',
      subtitle:
        'قم بالتصفية حسب الحالة أو القطاع، أو افتح تفاصيل أي مشروع للاطلاع على نطاق العمل وحجم الكوادر.',
      searchPlaceholder: 'ابحث باسم المشروع أو الجهة أو المحافظة...',
      filters: [
        { key: 'All', label: 'جميع المشاريع' },
        { key: 'Ongoing', label: 'قيد التنفيذ' },
        { key: 'Completed', label: 'منجز' },
        { key: 'Oil & Gas', label: 'النفط والغاز' },
        { key: 'Public Works', label: 'الأشغال العامة' },
        { key: 'Manpower', label: 'توريد العمالة' },
      ],
      viewBrief: 'عرض التفاصيل',
      emptyState: 'لا توجد مشاريع مطابقة لخيارات البحث أو التصفية الحالية.',
      resetFilter: 'إعادة تعيين الفلاتر',
      statusLabels: { Ongoing: 'قيد التنفيذ', Completed: 'منجز' },
      sectorLabels: {
        'Oil & Gas': 'النفط والغاز',
        'Public Works': 'الأشغال العامة',
        Manpower: 'توريد العمالة',
      },
    },
    standards: {
      eyebrow: 'معايير الجودة والسلامة (QHSE)',
      title: 'جاهزية كاملة لأصعب المناقصات ومواقع الطاقة النشطة.',
      subtitle:
        'تخضع جميع عمليات التعبئة والتنفيذ في KMS لأنظمة متكاملة لإدارة الجودة والبيئة والصحة والسلامة المهنية.',
      readinessTitle: 'الجاهزية التشغيلية وحوكمة القوى العاملة',
      readinessItems: [
        {
          heading: 'الاختبار الفني والتحقق من المؤهلات',
          detail:
            'يخضع كل مهندس ولحام وفني كهرباء وميكانيكا لتقييم عملي وتدقيق للشهادات قبل المباشرة في الموقع.',
        },
        {
          heading: 'جاهزية السلامة لقطاع النفط والغاز',
          detail:
            'الكوادر المعبأة لمناطق الشركات النفطية حاصلة على تدريبات H2S وتصاريح العمل ومعدات الوقاية الكاملة.',
        },
        {
          heading: 'السكن والنقل وإدارة الرواتب بالكامل',
          detail:
            'تتولى الشركة كفالة الإقامة، السكن المطابق للمعايير، النقل اليومي للمواقع، التأمين الصحي، وتحويل الرواتب بانتظام.',
        },
      ],
    },
    contact: {
      eyebrow: 'مكتب طلبات العمالة والمناقصات',
      title: 'ابدأ طلب توريد عمالة أو استفسار مشروع.',
      subtitle:
        'شاركنا التخصصات المطلوبة وعدد الكوادر أو نطاق العمل، وسيقوم فريق العمليات بالتواصل معكم خلال يوم عمل واحد.',
      ceoOfficeTitle: 'المكتب التنفيذي — الرئيس التنفيذي',
      opsOfficeTitle: 'مكتب العمليات والتعبئة — الكويت',
      opsAddress: 'عمليات شرق والفحيحيل الصناعية، دولة الكويت',
      hours: 'الأحد – الخميس: 7:00 ص – 3:00 م · السبت: 8:30 ص – 12:30 م',
      formTitle: 'نموذج طلب العمالة والمشاريع',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني للعمل',
      phone: 'رقم الهاتف أو الواتساب',
      service: 'الخدمة المطلوبة',
      headcount: 'العدد التقديري للكوادر / حجم المشروع',
      details: 'تفاصيل المتطلبات والجدول الزمني',
      detailsPlaceholder:
        'اذكر التخصصات المطلوبة (مثال: 15 فني كهرباء، 2 ضابط سلامة)، موقع المشروع في الكويت، وتاريخ المباشرة المتوقع...',
      submit: 'إرسال الطلب',
      successTitle: 'تم تسجيل طلبكم لدى عمليات KMS',
      successBody:
        'شكراً لتواصلكم. تم استلام طلبكم وسيقوم فريق التعبئة بالرد سريعاً. للطلبات العاجلة يمكنكم المتابعة مباشرة عبر الواتساب.',
      sendWhatsapp: 'إرسال الملخص عبر واتساب',
      newRequest: 'إرسال طلب آخر',
      validationError: 'يرجى تعبئة جميع الحقول المطلوبة ببريد إلكتروني ورقم هاتف صحيحين.',
    },
    footer: {
      summary:
        'تقدم شركة الكويت لتوريد الأيدي العاملة (KMS) خدمات توريد الكوادر المعتمدة والمقاولات المدنية ودعم النفط والغاز والأعمال الكهروميكانيكية وإدارة المرافق في دولة الكويت.',
      rights: 'شركة الكويت لتوريد الأيدي العاملة (KMS). جميع الحقوق محفوظة.',
      downloadProfile: 'ملف الشركة والقدرات',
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
    'KUWAIT MANPOWER SUPPLY (KMS) — CORPORATE CAPABILITY PROFILE',
    '====================================================================',
    `Prepared for: ${requester.name} (${requester.company})`,
    `Email: ${requester.email}`,
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    '1. EXECUTIVE LEADERSHIP',
    '--------------------------------------------------------------------',
    'Chief Executive Officer (CEO): Waqas Chauhdry',
    'Direct Phone / WhatsApp:       +965 4102 8255',
    'Executive Email:               ceo@kuwaitmanpowersupply.com',
    'Operations Email:              info@kuwaitmanpowersupply.com',
    'Operations Coverage:           Sharq & Fahaheel, State of Kuwait',
    '',
    '2. CORE SERVICE LINES',
    '--------------------------------------------------------------------',
    '01. Skilled & Technical Manpower Supply (Engineers, QA/QC, HSE, 6G Welders, MEP Trades, Admin)',
    '02. Civil Construction & Infrastructure (Ministries, Healthcare, Roads, Drainage, Commercial)',
    '03. Oil & Gas and Industrial Support (Substations, Workshops, Shutdown & Plant Maintenance)',
    '04. Mechanical, Electrical & Plumbing (MEP) Engineering & Commissioning',
    '05. Facility Management & Premises Operations (24/7 Preventive & Corrective Maintenance)',
    '06. Scaffolding & Site Equipment Logistics (Certified Industrial Scaffolding & Heavy Machinery)',
    '',
    '3. INTEGRATED QHSE MANAGEMENT STANDARDS',
    '--------------------------------------------------------------------',
    '- ISO 9001:2015  — Quality Management System',
    '- ISO 14001:2015 — Environmental Management System',
    '- ISO 45001:2018 — Occupational Health & Safety Management System',
    '- 100% Kuwait Labor Law, Residency, Payroll & Summer Heat-Stress Compliance',
    '',
    '4. REPRESENTATIVE PROJECT & DEPLOYMENT TRACK RECORD',
    '--------------------------------------------------------------------',
    '- Medical Center in South Khaitan (PAHW) — Ongoing',
    '- Maintenance Services for Company Premises – Part II (KOC) — Ongoing',
    '- Technical, Administrative & Financial Manpower Supply (PIC) — Completed',
    '- Hawally Courts Complex – Construction & Furnishing (MPW) — Completed',
    '- Civil Works for Control Centre & Substation Buildings (KOC) — Completed',
    '- Al Farwaniyah Police Headquarters (MPW) — Completed',
    '- Sheikh Saad Sporting Halls Complex (Public Authority for Youth & Sport) — Completed',
    '- Sabhan Labor City – Design & Construction (MPW) — Completed',
    '- External Clinics Building – Jahra Hospital (MOH) — Completed',
    '- Renovation of Workshop Buildings – East Kuwait-I (KOC) — Completed',
    '- 6 Sports Halls – Mubarak Al-Kabeer Governorate (MOE) — Completed',
    '- 7 Kindergarten Buildings in Al Farwaniyah (MOE) — Completed',
    '',
    `© ${year} Kuwait Manpower Supply (KMS). For rapid mobilization call +965 4102 8255.`,
  ].join('\n');
}
