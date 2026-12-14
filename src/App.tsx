import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  Menu,
  MessageCircle,
  Phone,
  Search,
  UserCheck,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  COMPANY_CONTACT,
  CONTRACT_MODELS,
  FAQ_ITEMS,
  IMAGES,
  KUWAIT_ZONES,
  LABOR_CATEGORIES,
  UI_COPY,
  type BlogCategory,
  type BlogPost,
  type Locale,
} from './data/content';
import { WORKER_BLOG_POSTS } from './data/workerContent';
import { ResilientImage } from './components/ResilientImage';
import { ProfileModal } from './components/ProfileModal';
import { BlogPostModal } from './components/BlogPostModal';
import { CrewBuilder } from './components/CrewBuilder';
import { WorkerPortal } from './components/WorkerPortal';

type AudienceMode = 'companies' | 'workers';

interface WorkerRequestForm {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  category: string;
  workersCount: string;
  duration: string;
  notes: string;
}

const INITIAL_FORM: WorkerRequestForm = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  category: 'construction-labor',
  workersCount: '10–25 Workers',
  duration: 'Monthly / Project',
  notes: '',
};

const BLOG_CATEGORIES: BlogCategory[] = ['Hiring Guides', 'Labor Law', 'Operations'];

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('kms-locale') === 'ar' ? 'ar' : 'en';
  });

  const [audience, setAudience] = useState<AudienceMode>(() => {
    if (typeof window === 'undefined') return 'companies';
    if (window.location.hash === '#for-workers' || window.location.hash === '#apply') {
      return 'workers';
    }
    if (window.location.hash === '#for-companies') {
      return 'companies';
    }
    return window.localStorage.getItem('kms-audience') === 'workers'
      ? 'workers'
      : 'companies';
  });

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const [selectedBlogCategory, setSelectedBlogCategory] = useState<string>('All');
  const [blogSearch, setBlogSearch] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const [form, setForm] = useState<WorkerRequestForm>(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<{
    refId: string;
    whatsappMessage: string;
  } | null>(null);

  const copy = UI_COPY[locale];
  const isAr = locale === 'ar';
  const isWorkers = audience === 'workers';

  const allBlogPosts = useMemo(
    () =>
      isWorkers
        ? [...WORKER_BLOG_POSTS, ...BLOG_POSTS]
        : [...BLOG_POSTS, ...WORKER_BLOG_POSTS],
    [isWorkers]
  );

  // Sync HTML lang/dir, dynamic title, canonical URL, and og:url for SEO
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('kms-locale', locale);
    window.localStorage.setItem('kms-audience', audience);

    const modeTitle = isWorkers
      ? isAr
        ? 'تأشيرات العمل والوظائف في الكويت | شركة الكويت لتوريد الأيدي العاملة'
        : 'Kuwait Work Visas & Manpower Jobs – Kuwait Manpower Supply'
      : copy.pageTitle;

    document.title = activePost
      ? `${activePost.title[locale]} | ${copy.brand}`
      : modeTitle;

    const canonicalHref = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalHref;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalHref;
  }, [locale, audience, isWorkers, isAr, activePost, copy.brand, copy.pageTitle]);

  // Support deep-linking via #for-companies, #for-workers, and #blog-<slug>
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#for-workers' || hash === '#apply' || hash === '#open-roles') {
        setAudience('workers');
      } else if (hash === '#for-companies' || hash === '#crew-builder') {
        setAudience('companies');
      } else if (hash.startsWith('#blog-')) {
        const slug = hash.replace('#blog-', '');
        const matched = [...BLOG_POSTS, ...WORKER_BLOG_POSTS].find(
          (post) => post.slug === slug
        );
        if (matched) setActivePost(matched);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const switchAudience = (mode: AudienceMode, scrollTarget?: string) => {
    setAudience(mode);
    setMobileNavOpen(false);
    if (scrollTarget) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const filteredPosts = useMemo(() => {
    const query = blogSearch.trim().toLowerCase();
    return allBlogPosts.filter((post) => {
      const matchesCat =
        selectedBlogCategory === 'All' || post.category === selectedBlogCategory;
      if (!matchesCat) return false;
      if (!query) return true;

      const searchable = [
        post.title.en,
        post.title.ar,
        post.excerpt.en,
        post.excerpt.ar,
        post.category,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [allBlogPosts, selectedBlogCategory, blogSearch]);

  const jumpToRequestForm = (
    categoryId: string,
    noteText?: string,
    headcountBucket?: string,
    durationLabel?: string
  ) => {
    setAudience('companies');
    setForm((prev) => ({
      ...prev,
      category: categoryId,
      workersCount: headcountBucket || prev.workersCount,
      duration: durationLabel || prev.duration,
      notes: noteText ?? prev.notes,
    }));
    setSubmittedRef(null);
    window.setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const phoneOk = form.phone.replace(/[^\d]/g, '').length >= 7;

    if (
      !form.fullName.trim() ||
      !form.company.trim() ||
      !emailOk ||
      !phoneOk ||
      !form.notes.trim()
    ) {
      setFormError(copy.contact.validationError);
      return;
    }

    setFormError('');
    const cat = LABOR_CATEGORIES.find((item) => item.id === form.category);
    const categoryLabel = cat ? cat.title.en : form.category;
    const refId = `KMS-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const whatsappMessage = [
      `Kuwait Manpower Supply – Labor Request (${refId})`,
      `Name: ${form.fullName.trim()}`,
      `Company: ${form.company.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Category: ${categoryLabel}`,
      `Headcount: ${form.workersCount}`,
      `Duration: ${form.duration}`,
      `Details:\n${form.notes.trim()}`,
    ].join('\n');

    setSubmittedRef({ refId, whatsappMessage });
  };

  const navLinks = isWorkers
    ? [
        { href: '#open-roles', label: isAr ? 'الوظائف المتاحة' : 'Open Trades' },
        { href: '#visa-process', label: isAr ? 'إجراءات التأشيرة' : 'Visa Process' },
        { href: '#requirements', label: isAr ? 'المستندات' : 'Requirements' },
        { href: '#blog', label: copy.nav.blog },
        { href: '#apply', label: isAr ? 'تقديم الطلب' : 'Apply' },
      ]
    : [
        { href: '#labor-categories', label: copy.nav.categories },
        { href: '#crew-builder', label: copy.nav.builder },
        { href: '#how-it-works', label: copy.nav.process },
        { href: '#blog', label: copy.nav.blog },
        { href: '#contact', label: copy.nav.contact },
      ];

  const headerPrimaryCta = isWorkers
    ? { href: '#apply', label: isAr ? 'قدّم الآن' : 'Apply Now' }
    : { href: '#contact', label: copy.nav.cta };

  const workerHeroStats = [
    { value: '500+', label: isAr ? 'عامل نشط تحت كفالة KMS' : 'Active KMS workforce' },
    { value: isAr ? 'مادة 18' : 'Art. 18', label: isAr ? 'إقامة عمل قانونية في الكويت' : 'Legal Kuwait work visa' },
    { value: '100%', label: isAr ? 'رواتب بنكية في موعدها' : 'On-time bank salary' },
    { value: isAr ? 'مشمول' : 'Included', label: isAr ? 'سكن عمال ونقل يومي' : 'Housing & daily transport' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0B172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B172A]"
          >
            {copy.brand}
          </a>

          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 transition-colors hover:text-[#0B172A] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={headerPrimaryCta.href}
              className="hidden rounded-lg bg-[#0B172A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#142540] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              {headerPrimaryCta.label}
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-label={isAr ? 'فتح القائمة' : 'Toggle menu'}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B172A] hover:bg-slate-100 lg:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col space-y-1 text-sm font-medium text-slate-700">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-3 py-2.5 hover:bg-slate-100 hover:text-[#0B172A]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href={headerPrimaryCta.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg bg-[#0B172A] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  {headerPrimaryCta.label}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero With Immediate 2-Option Visitor Gateway */}
        <section className="relative overflow-hidden bg-[#06101F] text-white">
          <div className="absolute inset-0">
            <ResilientImage
              src={isWorkers ? IMAGES.engineers : IMAGES.hero}
              alt={
                isWorkers
                  ? isAr
                    ? 'كوادر فنية ومهندسون يعملون في الكويت'
                    : 'Skilled technical workers and supervisors working in Kuwait'
                  : isAr
                  ? 'عمالة بناء ماهرة في موقع إنشاءات في دولة الكويت'
                  : 'Skilled construction workers measuring formwork on a Kuwait job site'
              }
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#06101F]/96 via-[#0B172A]/88 to-[#06101F]/65 rtl:bg-gradient-to-l"
            />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 pt-7 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
            {/* Hero Utility Row: Direct Phone & EN/AR Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
              <p className="text-xs font-medium text-slate-200 sm:text-sm">
                {isWorkers
                  ? isAr
                    ? 'بوابة التوظيف وتأشيرات العمل في الكويت (مادة 18)'
                    : 'Kuwait Work Visas & Manpower Recruitment Portal'
                  : copy.hero.eyebrow}
                <span className="mx-2 text-slate-500" aria-hidden="true">
                  ·
                </span>
                <a
                  href={COMPANY_CONTACT.phoneHref}
                  dir="ltr"
                  className="font-mono text-[#E2B649] underline-offset-4 hover:underline"
                >
                  {COMPANY_CONTACT.phoneDisplay}
                </a>
              </p>

              <div
                role="group"
                aria-label={isAr ? 'تبديل اللغة' : 'Language selector'}
                className="inline-flex items-center rounded-lg border border-white/20 bg-white/10 p-0.5 backdrop-blur-sm"
              >
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    locale === 'en' ? 'bg-white text-[#0B172A]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('ar')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    locale === 'ar' ? 'bg-white text-[#0B172A]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            {/* Dual-Visitor Split Entry Selector Right at the Start */}
            <div className="mt-8" id={isWorkers ? 'for-workers' : 'for-companies'}>
              <p className="text-xs font-medium text-slate-300">
                {isAr
                  ? 'اختر مسارك للمتابعة:'
                  : 'Select your portal to get started:'}
              </p>

              <div
                role="tablist"
                aria-label={isAr ? 'اختر نوع الزائر' : 'Select visitor type'}
                className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {/* Option 1: For Companies & Contractors */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isWorkers}
                  onClick={() => switchAudience('companies')}
                  className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-colors sm:p-5 rtl:text-right ${
                    !isWorkers
                      ? 'border-[#E2B649] bg-white text-[#0B172A] shadow-lg'
                      : 'border-white/20 bg-white/8 text-white hover:bg-white/14'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                      !isWorkers
                        ? 'bg-[#0B172A] text-[#E2B649]'
                        : 'bg-white/12 text-[#E2B649]'
                    }`}
                  >
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-semibold ${
                        !isWorkers ? 'text-[#8F6812]' : 'text-[#E2B649]'
                      }`}
                    >
                      {isAr ? 'الخيار الأول · للشركات والأعمال' : 'Option 1 · For Companies & Businesses'}
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold sm:text-lg">
                      {isAr
                        ? 'توريد عمالة وشراكة أعمال في الكويت'
                        : 'Hire Skilled & General Labor'}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        !isWorkers ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {isAr
                        ? 'عمالة بناء ومستودعات ونظافة وفنيون بعقود مرنة مع سكن ونقل.'
                        : 'Build a custom crew, compare contracts, or partner with KMS for Kuwait projects.'}
                    </p>
                  </div>
                </button>

                {/* Option 2: For Visa & Work Seekers */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isWorkers}
                  onClick={() => switchAudience('workers')}
                  className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-colors sm:p-5 rtl:text-right ${
                    isWorkers
                      ? 'border-[#E2B649] bg-white text-[#0B172A] shadow-lg'
                      : 'border-white/20 bg-white/8 text-white hover:bg-white/14'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                      isWorkers
                        ? 'bg-[#0B172A] text-[#E2B649]'
                        : 'bg-white/12 text-[#E2B649]'
                    }`}
                  >
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-semibold ${
                        isWorkers ? 'text-[#8F6812]' : 'text-[#E2B649]'
                      }`}
                    >
                      {isAr ? 'الخيار الثاني · للعمال وطالبي التأشيرة' : 'Option 2 · For Visa & Work Seekers'}
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold sm:text-lg">
                      {isAr
                        ? 'تأشيرة عمل في الكويت أو التقديم كعمالة'
                        : 'Apply for Kuwait Work Visa or Job'}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isWorkers ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {isAr
                        ? 'تحويل إقامة مادة 18 داخل الكويت أو تأشيرة عمل جديدة للكوادر الماهرة.'
                        : 'Apply for Article 18 work visas, local Kuwait transfers, and open manpower trades.'}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Tailored Hero Content for Active Visitor Mode */}
            <div className="mt-10 max-w-3xl lg:mt-12">
              <h1
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.45rem)', lineHeight: 1.12 }}
              >
                {isWorkers
                  ? isAr
                    ? 'تقدّم لتأشيرات العمل والوظائف المهنية في الكويت (مادة 18).'
                    : 'Apply for Kuwait work visas and active manpower jobs.'
                  : copy.hero.headline}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {isWorkers
                  ? isAr
                    ? 'انضم إلى شركة الكويت لتوريد الأيدي العاملة (KMS) بإقامة مادة 18 نظامية، راتب بنكي منتظم، سكن عمال مكيف، ونقل يومي إلى مواقع العمل في الكويت.'
                    : 'Join Kuwait Manpower Supply (KMS) under legal Article 18 sponsorship with on-time bank salary transfers, air-conditioned housing, and daily transport across Kuwait.'
                  : copy.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {isWorkers ? (
                  <>
                    <a
                      href="#apply"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#E2B649] px-6 py-3.5 text-sm font-bold text-[#06101F] transition-colors hover:bg-[#ecc565] whitespace-nowrap shrink-0"
                    >
                      {isAr ? 'قدّم طلب العمل والتأشيرة' : 'Apply for Visa / Work Now'}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#open-roles"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                    >
                      {isAr ? 'استعرض الوظائف المتاحة' : 'Browse Open Trades'}
                    </a>
                  </>
                ) : (
                  <>
                    <a
                      href="#crew-builder"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#E2B649] px-6 py-3.5 text-sm font-bold text-[#06101F] transition-colors hover:bg-[#ecc565] whitespace-nowrap shrink-0"
                    >
                      {copy.hero.primaryCta}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setProfileModalOpen(true)}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {copy.hero.secondaryCta}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* 4-Column Proof Metrics */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 lg:grid-cols-4">
              {(isWorkers ? workerHeroStats : copy.hero.stats).map((stat, idx) => (
                <div key={idx}>
                  <dd className="font-mono text-2xl font-semibold text-[#E2B649] tabular-nums sm:text-3xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Kuwait Service Zones Local SEO Strip */}
        <section className="border-b border-slate-200 bg-white py-6">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium text-slate-500">
              {isWorkers
                ? isAr
                  ? 'مواقع العمل النشطة للمرشحين والعمال في أنحاء الكويت'
                  : 'Active placement areas across Kuwait for KMS workforce teams'
                : copy.zonesStrip.label}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#0B172A] sm:text-sm">
              {KUWAIT_ZONES.map((zone, idx) => (
                <span key={zone.id} className="inline-flex items-center gap-3">
                  <span>{zone.label[locale]}</span>
                  {idx < KUWAIT_ZONES.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Active Visitor Portal Body */}
        {isWorkers ? (
          <WorkerPortal locale={locale} />
        ) : (
          <>
            {/* Labor Supply Categories Section */}
            <section id="labor-categories" className="py-20 lg:py-24">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold text-[#8F6812]">{copy.categories.eyebrow}</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B172A] text-balance sm:text-4xl">
                    {copy.categories.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {copy.categories.subtitle}
                  </p>
                </div>

                {/* Top 3 Core Photographed Labor Pillars */}
                <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {LABOR_CATEGORIES.slice(0, 3).map((cat) => (
                    <article
                      key={cat.id}
                      className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
                    >
                      <div>
                        {cat.image && (
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B172A]">
                            <ResilientImage
                              src={cat.image}
                              alt={cat.imageAlt ? cat.imageAlt[locale] : cat.title[locale]}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className="p-6">
                          <p className="font-mono text-xs font-semibold text-[#8F6812] tabular-nums">
                            {cat.number}. {cat.availability[locale]}
                          </p>
                          <h3 className="mt-2 font-display text-lg font-bold text-[#0B172A]">
                            {cat.title[locale]}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {cat.summary[locale]}
                          </p>
                          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                            {cat.roles[locale].map((role, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6812]"
                                  aria-hidden="true"
                                />
                                <span>{role}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="border-t border-slate-100 px-6 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            jumpToRequestForm(
                              cat.id,
                              `${isAr ? 'الفئة المطلوبة:' : 'Requested category:'} ${cat.title[locale]}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B172A] transition-colors hover:text-[#8F6812] whitespace-nowrap"
                        >
                          {copy.categories.requestBtn}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Secondary 2 Specialized Technical & Support Categories */}
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {LABOR_CATEGORIES.slice(3).map((cat) => (
                    <article
                      key={cat.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 sm:p-7"
                    >
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#8F6812] tabular-nums">
                          {cat.number}. {cat.availability[locale]}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-bold text-[#0B172A]">
                          {cat.title[locale]}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {cat.summary[locale]}
                        </p>
                        <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2">
                          {cat.roles[locale].map((role, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                              <span>{role}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            jumpToRequestForm(
                              cat.id,
                              `${isAr ? 'الفئة المطلوبة:' : 'Requested category:'} ${cat.title[locale]}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B172A] transition-colors hover:text-[#8F6812] whitespace-nowrap"
                        >
                          {copy.categories.requestBtn}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Flexible Contract Comparison Row */}
                <div className="mt-16 border-t border-slate-200 pt-14">
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-[#8F6812]">{copy.contracts.eyebrow}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B172A] sm:text-3xl">
                      {copy.contracts.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {copy.contracts.subtitle}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {CONTRACT_MODELS.map((model, idx) => (
                      <div key={model.id} className="rounded-xl border border-slate-200 bg-white p-6">
                        <p className="font-mono text-xs font-semibold text-[#8F6812] tabular-nums">
                          0{idx + 1}.
                        </p>
                        <h4 className="mt-2 font-display text-lg font-bold text-[#0B172A]">
                          {model.title[locale]}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                          {model.idealFor[locale]}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                          {model.highlights[locale].map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6812]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Interactive Crew & Mobilization Builder */}
            <CrewBuilder
              locale={locale}
              onApplyToQuote={({
                primaryCategoryId,
                headcountBucket,
                durationLabel,
                summaryNote,
              }) =>
                jumpToRequestForm(
                  primaryCategoryId,
                  summaryNote,
                  headcountBucket,
                  durationLabel
                )
              }
            />

            {/* Simple 3-Step Process + Employer FAQ */}
            <section id="how-it-works" className="py-20 lg:py-24">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold text-[#8F6812]">{copy.process.eyebrow}</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B172A] text-balance sm:text-4xl">
                    {copy.process.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {copy.process.subtitle}
                  </p>
                </div>

                <ol className="mt-12 grid grid-cols-1 gap-8 border-b border-slate-200 pb-16 md:grid-cols-3">
                  {copy.process.steps.map((step) => (
                    <li key={step.number} className="space-y-2.5">
                      <span className="font-mono text-sm font-semibold text-[#8F6812] tabular-nums">
                        {step.number}.
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#0B172A]">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">{step.body}</p>
                    </li>
                  ))}
                </ol>

                {/* Clean SEO FAQ Accordion */}
                <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B172A]">
                      {copy.process.faqTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {isAr
                        ? 'إجابات سريعة حول عقود توريد العمالة والامتثال القانوني والتغطية والاستبدال في الكويت.'
                        : 'Clear answers on dispatch timelines, Article 18 compliance, Kuwait coverage, and rapid replacement.'}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
                    {FAQ_ITEMS.map((faq) => {
                      const isOpen = openFaqId === faq.id;
                      return (
                        <div key={faq.id} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 py-1 text-left text-base font-semibold text-[#0B172A] transition-colors hover:text-[#8F6812] rtl:text-right"
                          >
                            <span>{faq.question[locale]}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                              {faq.answer[locale]}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Executive Leadership — CEO Waqas Chauhdry (Shared Across Both Visitor Modes) */}
        <section id="leadership" className="pb-20 lg:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-[#0B172A] text-white lg:grid-cols-12">
              <div className="relative aspect-[3/4] w-full bg-[#142540] sm:aspect-[4/3] lg:col-span-4 lg:aspect-auto">
                <ResilientImage
                  src={IMAGES.ceo}
                  alt={
                    isAr
                      ? 'وقاص شودري – الرئيس التنفيذي لشركة الكويت لتوريد الأيدي العاملة'
                      : 'Waqas Chauhdry, Chief Executive Officer of Kuwait Manpower Supply'
                  }
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06101F]/90 via-[#06101F]/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-xl font-bold text-white">
                    {COMPANY_CONTACT.ceoName[locale]}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#E2B649]">
                    {COMPANY_CONTACT.ceoTitle[locale]} · {copy.brand}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-8 lg:p-12">
                <p className="text-sm font-semibold text-[#E2B649]">{copy.leadership.eyebrow}</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
                  {copy.leadership.title}
                </h2>
                <blockquote className="mt-5 text-base leading-relaxed text-slate-100 sm:text-lg">
                  {copy.leadership.quote}
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {copy.leadership.bio}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E2B649] px-5 py-3 text-sm font-bold text-[#06101F] transition-colors hover:bg-[#ecc565] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.leadership.directCall}</span>
                    <span dir="ltr" className="font-mono text-xs font-semibold">
                      ({COMPANY_CONTACT.phoneDisplay})
                    </span>
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E2B649]" aria-hidden="true" />
                    {copy.leadership.whatsappDirect}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEO Blog & Kuwait Guides Section (8 Bilingual Articles Covering Employers & Visa Seekers) */}
        <section id="blog" className="border-y border-slate-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#8F6812]">{copy.blog.eyebrow}</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B172A] text-balance sm:text-4xl">
                  {copy.blog.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {copy.blog.subtitle}
                </p>
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={blogSearch}
                  onChange={(e) => setBlogSearch(e.target.value)}
                  placeholder={copy.blog.searchPlaceholder}
                  aria-label={copy.blog.searchPlaceholder}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15 rtl:pr-10 rtl:pl-4"
                />
              </div>
            </div>

            {/* Interactive Blog Category Filter Bar */}
            <div
              role="tablist"
              aria-label={isAr ? 'تصنيفات المدونة' : 'Filter blog articles'}
              className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedBlogCategory === 'All'}
                onClick={() => setSelectedBlogCategory('All')}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedBlogCategory === 'All'
                    ? 'bg-white text-[#0B172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B172A]'
                }`}
              >
                {copy.blog.allCategories}
              </button>
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedBlogCategory === category}
                  onClick={() => setSelectedBlogCategory(category)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedBlogCategory === category
                      ? 'bg-white text-[#0B172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B172A]'
                  }`}
                >
                  {copy.blog.categoryLabels[category]}
                </button>
              ))}
            </div>

            {filteredPosts.length === 0 ? (
              <div className="mt-10 rounded-xl border border-slate-200 bg-[#F8FAFC] p-10 text-center">
                <p className="text-sm text-slate-600">{copy.blog.emptyState}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBlogCategory('All');
                    setBlogSearch('');
                  }}
                  className="mt-4 rounded-lg bg-[#0B172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#142540]"
                >
                  {copy.blog.resetFilter}
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    id={`blog-${post.slug}`}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition-colors hover:border-slate-300"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B172A]">
                        <ResilientImage
                          src={post.image}
                          alt={post.imageAlt[locale]}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#8F6812]">
                            {copy.blog.categoryLabels[post.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.publishedDate}>{post.displayDate[locale]}</time>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime[locale]}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#0B172A]">
                          <button
                            type="button"
                            onClick={() => setActivePost(post)}
                            className="text-left transition-colors hover:text-[#8F6812] rtl:text-right"
                          >
                            {post.title[locale]}
                          </button>
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {post.excerpt[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 px-6 py-4 text-xs">
                      <span className="truncate font-medium text-slate-600">
                        {post.author[locale]}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="inline-flex items-center gap-1 font-semibold text-[#0B172A] transition-colors hover:text-[#8F6812] whitespace-nowrap shrink-0"
                      >
                        {copy.blog.readArticle}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Company Contact & Worker Request Form (Shown in Companies Mode) */}
        {!isWorkers && (
          <section id="contact" className="py-20 lg:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="space-y-8 lg:col-span-5">
                  <div>
                    <p className="text-sm font-semibold text-[#8F6812]">{copy.contact.eyebrow}</p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B172A] text-balance">
                      {copy.contact.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {copy.contact.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                    <p className="font-semibold text-[#0B172A]">{copy.contact.ceoOffice}</p>
                    <p className="font-medium text-slate-800">
                      {COMPANY_CONTACT.ceoName[locale]} · {COMPANY_CONTACT.ceoTitle[locale]}
                    </p>
                    <p className="text-slate-600">
                      {isAr ? 'اتصال / واتساب:' : 'Direct / WhatsApp:'}{' '}
                      <a
                        href={COMPANY_CONTACT.phoneHref}
                        dir="ltr"
                        className="font-mono font-semibold text-[#0B172A] underline decoration-[#B4861C] underline-offset-4 hover:text-[#8F6812]"
                      >
                        {COMPANY_CONTACT.phoneDisplay}
                      </a>
                    </p>
                    <p className="text-slate-600">
                      <a
                        href={`mailto:${COMPANY_CONTACT.ceoEmail}`}
                        className="font-medium text-[#0B172A] hover:text-[#8F6812]"
                      >
                        {COMPANY_CONTACT.ceoEmail}
                      </a>
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                    <p className="font-semibold text-[#0B172A]">{copy.contact.kuwaitDesk}</p>
                    <p className="text-slate-600">{copy.contact.address}</p>
                    <p className="text-slate-600">
                      <a
                        href={`mailto:${COMPANY_CONTACT.infoEmail}`}
                        className="font-medium text-[#0B172A] hover:text-[#8F6812]"
                      >
                        {COMPANY_CONTACT.infoEmail}
                      </a>
                    </p>
                    <p className="text-xs text-slate-500">{copy.contact.hours}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
                  <h3 className="font-display text-xl font-bold text-[#0B172A]">
                    {copy.contact.formTitle}
                  </h3>

                  {submittedRef ? (
                    <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                        <div>
                          <p className="font-mono text-xs font-semibold text-emerald-800">
                            {submittedRef.refId}
                          </p>
                          <h4 className="mt-1 text-base font-bold text-emerald-950">
                            {copy.contact.successTitle}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-emerald-900">
                            {copy.contact.successBody}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-3">
                            <a
                              href={`https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                                submittedRef.whatsappMessage
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-lg bg-[#0B172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#142540] whitespace-nowrap shrink-0"
                            >
                              <MessageCircle className="h-4 w-4 text-[#E2B649]" />
                              {copy.contact.sendWhatsapp}
                            </a>
                            <button
                              type="button"
                              onClick={() => {
                                setForm(INITIAL_FORM);
                                setSubmittedRef(null);
                              }}
                              className="rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0"
                            >
                              {copy.contact.newRequest}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="full-name"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {copy.contact.fullName} *
                          </label>
                          <input
                            id="full-name"
                            type="text"
                            required
                            value={form.fullName}
                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                            placeholder={isAr ? 'أحمد الصباح' : 'Khalid Al-Mutairi'}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="company-name"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {copy.contact.company} *
                          </label>
                          <input
                            id="company-name"
                            type="text"
                            required
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                            placeholder={isAr ? 'اسم الشركة أو المقاول' : 'Company or Contractor'}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="phone-input"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {copy.contact.phone} *
                          </label>
                          <input
                            id="phone-input"
                            type="tel"
                            required
                            dir="ltr"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+965 XXXX XXXX"
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email-input"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {copy.contact.email} *
                          </label>
                          <input
                            id="email-input"
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="name@company.com"
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="category-select"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {copy.contact.category}
                          </label>
                          <select
                            id="category-select"
                            value={form.category}
                            onChange={(e) => setForm({ ...form, category: e.target.value })}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                          >
                            {LABOR_CATEGORIES.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.title[locale]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="workers-count"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {copy.contact.workersCount}
                          </label>
                          <select
                            id="workers-count"
                            value={form.workersCount}
                            onChange={(e) => setForm({ ...form, workersCount: e.target.value })}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                          >
                            <option value="1–10 Workers">
                              {isAr ? '1 إلى 10 عمال' : '1–10 Workers'}
                            </option>
                            <option value="10–25 Workers">
                              {isAr ? '10 إلى 25 عاملاً' : '10–25 Workers'}
                            </option>
                            <option value="25–50 Workers">
                              {isAr ? '25 إلى 50 عاملاً' : '25–50 Workers'}
                            </option>
                            <option value="50+ Workers">
                              {isAr ? 'أكثر من 50 عاملاً' : '50+ Workers'}
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="duration-select"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {copy.contact.duration}
                          </label>
                          <select
                            id="duration-select"
                            value={form.duration}
                            onChange={(e) => setForm({ ...form, duration: e.target.value })}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                          >
                            <option value="Short-Term (Weekly)">
                              {isAr ? 'قصير الأجل (أسبوعي)' : 'Short-Term (Weekly)'}
                            </option>
                            <option value="Monthly / Project">
                              {isAr ? 'شهري / حسب المشروع' : 'Monthly / Project'}
                            </option>
                            <option value="Long-Term (Annual)">
                              {isAr ? 'طويل الأجل (سنوي)' : 'Long-Term (Annual)'}
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="request-notes"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          {copy.contact.notes} *
                        </label>
                        <textarea
                          id="request-notes"
                          rows={5}
                          required
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          placeholder={copy.contact.notesPlaceholder}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-semibold text-red-700">
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="rounded-lg bg-[#0B172A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142540] whitespace-nowrap"
                      >
                        {copy.contact.submit}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Clean Cross-Portal Switch Strip Above Footer */}
        <section className="border-t border-slate-200 bg-white py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-semibold text-[#8F6812]">
                {isWorkers
                  ? isAr
                    ? 'هل تمثل شركة أو مقاولاً في الكويت؟'
                    : 'Representing a company or contractor in Kuwait?'
                  : isAr
                  ? 'هل تبحث عن تأشيرة عمل أو وظيفة في الكويت؟'
                  : 'Looking for a Kuwait work visa or applying as manpower?'}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#0B172A]">
                {isWorkers
                  ? isAr
                    ? 'انتقل إلى بوابة الشركات لتوريد العمالة وتجهيز الطواقم.'
                    : 'Switch to the Companies Portal to hire labor and build your crew.'
                  : isAr
                  ? 'انتقل إلى بوابة الباحثين عن عمل وتأشيرات المادة 18.'
                  : 'Switch to the Visa & Work Seekers Portal to view openings and apply.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchAudience(isWorkers ? 'companies' : 'workers', 'top')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#0B172A] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B172A] transition-colors hover:bg-[#0B172A] hover:text-white whitespace-nowrap shrink-0"
            >
              {isWorkers
                ? isAr
                  ? 'الدخول لبوابة الشركات'
                  : 'Go to Companies Portal'
                : isAr
                ? 'الدخول لبوابة التأشيرات والوظائف'
                : 'Go to Visa & Work Seekers'}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#06101F] py-12 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="font-display text-lg font-bold text-white">{copy.brand}</p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
                {copy.footer.summary}
              </p>
              <p className="mt-3 text-xs text-slate-300">
                {COMPANY_CONTACT.ceoTitle[locale]}: {COMPANY_CONTACT.ceoName[locale]}{' '}
                <span aria-hidden="true">·</span>{' '}
                <a
                  href={COMPANY_CONTACT.phoneHref}
                  dir="ltr"
                  className="font-mono text-[#E2B649] hover:underline"
                >
                  {COMPANY_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-x-6 gap-y-2 text-xs font-medium text-slate-300 md:col-span-6 md:justify-end">
              <button
                type="button"
                onClick={() => switchAudience('companies', 'top')}
                className="hover:text-white whitespace-nowrap"
              >
                {isAr ? 'بوابة الشركات' : 'For Companies'}
              </button>
              <button
                type="button"
                onClick={() => switchAudience('workers', 'top')}
                className="hover:text-white whitespace-nowrap"
              >
                {isAr ? 'للتأشيرات والعمل' : 'For Visa & Work Seekers'}
              </button>
              <a href="#blog" className="hover:text-white whitespace-nowrap">
                {copy.nav.blog}
              </a>
              <button
                type="button"
                onClick={() => setProfileModalOpen(true)}
                className="text-[#E2B649] hover:underline whitespace-nowrap"
              >
                {copy.footer.downloadProfile}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p className="tabular-nums">
              © {currentYear} {copy.footer.rights}
            </p>
            <button
              type="button"
              onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
              className="font-semibold text-slate-300 transition-colors hover:text-white whitespace-nowrap"
            >
              {locale === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Single-Line Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${COMPANY_CONTACT.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.whatsappFloat}
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-lg bg-[#0B172A] px-4 py-2.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 transition-colors hover:bg-[#142540] whitespace-nowrap rtl:right-auto rtl:left-5"
      >
        <MessageCircle className="h-4 w-4 text-[#E2B649]" aria-hidden="true" />
        <span dir="ltr">{copy.whatsappFloat}</span>
      </a>

      {/* Interactive Modals */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        locale={locale}
      />

      <BlogPostModal
        post={activePost}
        locale={locale}
        onClose={() => {
          setActivePost(null);
          if (window.location.hash.startsWith('#blog-')) {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }}
        onRequestLabor={(topicTitle) => {
          if (isWorkers) {
            const el = document.getElementById('apply');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else {
            jumpToRequestForm(
              'construction-labor',
              `${isAr ? 'بخصوص المقال:' : 'Regarding article:'} ${topicTitle}`
            );
          }
        }}
      />
    </div>
  );
}
