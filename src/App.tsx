import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  COMPANY_CONTACT,
  CONTRACT_MODELS,
  FAQ_ITEMS,
  IMAGES,
  KUWAIT_ZONES,
  LABOR_CATEGORIES,
  UI_COPY,
  type Locale,
} from './data/content';
import { getArticleBySlug } from './data/blogPosts';
import { ResilientImage } from './components/ResilientImage';
import { ProfileModal } from './components/ProfileModal';
import { CrewBuilder } from './components/CrewBuilder';
import { WorkerPortal } from './components/WorkerPortal';
import { WelcomeGateway } from './components/WelcomeGateway';
import { BlogPage } from './components/BlogPage';

type PageRoute =
  | { view: 'welcome' }
  | { view: 'companies' }
  | { view: 'workers' }
  | { view: 'blog'; slug: string | null };

function resolveRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') return { view: 'welcome' };
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;

  if (pathname === '/blog') {
    return { view: 'blog', slug: null };
  }
  if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.slice('/blog/'.length));
    return { view: 'blog', slug: slug || null };
  }
  if (hash === '#blog') {
    return { view: 'blog', slug: null };
  }
  if (hash.startsWith('#blog-')) {
    return { view: 'blog', slug: hash.replace('#blog-', '') || null };
  }

  if (
    pathname === '/workers' ||
    hash === '#for-workers' ||
    hash === '#apply' ||
    hash === '#open-roles' ||
    hash === '#visa-process' ||
    hash === '#requirements'
  ) {
    return { view: 'workers' };
  }

  if (
    pathname === '/companies' ||
    hash === '#for-companies' ||
    hash === '#crew-builder' ||
    hash === '#labor-categories' ||
    hash === '#how-it-works' ||
    hash === '#contact'
  ) {
    return { view: 'companies' };
  }

  return { view: 'welcome' };
}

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

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('kms-locale') === 'ar' ? 'ar' : 'en';
  });

  const [route, setRoute] = useState<PageRoute>(resolveRouteFromLocation);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const [form, setForm] = useState<WorkerRequestForm>(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<{
    refId: string;
    whatsappMessage: string;
  } | null>(null);

  const copy = UI_COPY[locale];
  const isAr = locale === 'ar';
  const isWorkers = route.view === 'workers';
  const isBlog = route.view === 'blog';
  const activeArticle = isBlog && route.slug ? getArticleBySlug(route.slug) : null;

  // Sync HTML lang/dir, dynamic SEO title/description, canonical URL, and OpenGraph URL
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('kms-locale', locale);

    let nextTitle = copy.pageTitle;
    let nextDescription =
      isAr
        ? 'شركة الكويت لتوريد الأيدي العاملة (KMS) – توريد عمالة ماهرة ومساعدة للشركات وتأشيرات عمل مادة 18 في الكويت.'
        : 'Kuwait Manpower Supply (KMS) — Reliable skilled & general labor supply for Kuwait companies, plus Article 18 work visas and manpower jobs.';

    if (route.view === 'workers') {
      nextTitle = isAr
        ? 'تأشيرات العمل والوظائف في الكويت | شركة الكويت لتوريد الأيدي العاملة'
        : 'Kuwait Work Visas & Manpower Jobs – Kuwait Manpower Supply';
      nextDescription = isAr
        ? 'قدّم لتأشيرة عمل في الكويت (مادة 18) أو تحويل إقامة ووظائف البناء والمستودعات والنظافة والفنيين لدى KMS.'
        : 'Apply for Kuwait Article 18 work visas, local residency transfers, and open manpower trades across Kuwait with KMS.';
    } else if (route.view === 'blog') {
      if (activeArticle) {
        nextTitle = `${activeArticle.title[locale]} | ${copy.brand}`;
        nextDescription = activeArticle.excerpt[locale];
      } else {
        nextTitle = isAr
          ? 'المدونة ودليل قانون العمل والتأشيرات في الكويت | KMS'
          : 'Kuwait Labor Supply & Work Visa Blog | Kuwait Manpower Supply';
        nextDescription = isAr
          ? 'مقالات متجددة حول توريد العمالة في الكويت وقانون العمل الكويتي وتأشيرات المادة 18 للباحثين عن عمل.'
          : 'Regularly updated guides on Kuwait labor supply contracts, Kuwait Labor Law compliance, and Article 18 work visas.';
      }
    }

    document.title = nextTitle;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) metaDesc.content = nextDescription;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = nextTitle;

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = nextDescription;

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
  }, [locale, route, isAr, activeArticle, copy.brand, copy.pageTitle]);

  // Keep browser Back/Forward and direct links synced
  useEffect(() => {
    const syncRoute = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigateTo = (nextRoute: PageRoute, sectionId?: string) => {
    setRoute(nextRoute);
    setMobileNavOpen(false);

    let targetPath = '/';
    if (nextRoute.view === 'companies') {
      targetPath = sectionId && sectionId !== 'top' ? `/companies#${sectionId}` : '/companies';
    } else if (nextRoute.view === 'workers') {
      targetPath = sectionId && sectionId !== 'top' ? `/workers#${sectionId}` : '/workers';
    } else if (nextRoute.view === 'blog') {
      targetPath = nextRoute.slug ? `/blog/${nextRoute.slug}` : '/blog';
    }

    const currentFull = `${window.location.pathname}${window.location.hash}`;
    if (currentFull !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }

    if (sectionId && sectionId !== 'top') {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const jumpToRequestForm = (
    categoryId: string,
    noteText?: string,
    headcountBucket?: string,
    durationLabel?: string
  ) => {
    setForm((prev) => ({
      ...prev,
      category: categoryId,
      workersCount: headcountBucket || prev.workersCount,
      duration: durationLabel || prev.duration,
      notes: noteText ?? prev.notes,
    }));
    setSubmittedRef(null);
    navigateTo({ view: 'companies' }, 'contact');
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

  type NavItem = {
    label: string;
    href: string;
    active?: boolean;
    onClick?: () => void;
  };

  const navLinks: NavItem[] = isBlog
    ? [
        {
          label: isAr ? 'بوابة الشركات' : 'For Companies',
          href: '/companies',
          onClick: () => navigateTo({ view: 'companies' }),
        },
        {
          label: isAr ? 'للتأشيرات والعمل' : 'Visa & Jobs',
          href: '/workers',
          onClick: () => navigateTo({ view: 'workers' }),
        },
        {
          label: copy.nav.blog,
          href: '/blog',
          active: true,
          onClick: () => navigateTo({ view: 'blog', slug: null }),
        },
        {
          label: copy.nav.contact,
          href: '/companies#contact',
          onClick: () => navigateTo({ view: 'companies' }, 'contact'),
        },
      ]
    : isWorkers
    ? [
        { href: '#open-roles', label: isAr ? 'الوظائف المتاحة' : 'Open Trades' },
        { href: '#visa-process', label: isAr ? 'إجراءات التأشيرة' : 'Visa Process' },
        { href: '#requirements', label: isAr ? 'المستندات' : 'Requirements' },
        {
          href: '/blog',
          label: copy.nav.blog,
          onClick: () => navigateTo({ view: 'blog', slug: null }),
        },
        { href: '#apply', label: isAr ? 'تقديم الطلب' : 'Apply' },
      ]
    : [
        { href: '#labor-categories', label: copy.nav.categories },
        { href: '#crew-builder', label: copy.nav.builder },
        { href: '#how-it-works', label: copy.nav.process },
        {
          href: '/blog',
          label: copy.nav.blog,
          onClick: () => navigateTo({ view: 'blog', slug: null }),
        },
        { href: '#contact', label: copy.nav.contact },
      ];

  const headerPrimaryCta = isBlog
    ? {
        href: '/companies#contact',
        label: copy.nav.cta,
        onClick: () => navigateTo({ view: 'companies' }, 'contact'),
      }
    : isWorkers
    ? { href: '#apply', label: isAr ? 'قدّم الآن' : 'Apply Now' }
    : { href: '#contact', label: copy.nav.cta };

  const workerHeroStats = [
    { value: '500+', label: isAr ? 'عامل نشط تحت كفالة KMS' : 'Active KMS workforce' },
    { value: isAr ? 'مادة 18' : 'Art. 18', label: isAr ? 'إقامة عمل قانونية في الكويت' : 'Legal Kuwait work visa' },
    { value: '100%', label: isAr ? 'رواتب بنكية في موعدها' : 'On-time bank salary' },
    { value: isAr ? 'مشمول' : 'Included', label: isAr ? 'سكن عمال ونقل يومي' : 'Housing & daily transport' },
  ];

  const currentYear = new Date().getFullYear();

  if (route.view === 'welcome') {
    return (
      <WelcomeGateway
        locale={locale}
        onSelectLocale={setLocale}
        onSelectPortal={(portal) => navigateTo({ view: portal })}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigateTo({ view: 'welcome' })}
            className="font-display text-lg font-bold tracking-tight text-[#0A2540] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A2540]"
          >
            {copy.brand}
          </button>

          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                aria-current={link.active ? 'page' : undefined}
                className={`py-1 transition-colors hover:text-[#0A2540] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0 ${
                  link.active ? 'font-semibold text-[#0A2540] underline underline-offset-8' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={headerPrimaryCta.href}
              onClick={(e) => {
                if ('onClick' in headerPrimaryCta && headerPrimaryCta.onClick) {
                  e.preventDefault();
                  headerPrimaryCta.onClick();
                }
              }}
              className="hidden rounded-lg bg-[#0A2540] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#133860] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              {headerPrimaryCta.label}
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-label={isAr ? 'فتح القائمة' : 'Toggle menu'}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0A2540] hover:bg-slate-100 lg:hidden"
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
                  onClick={(e) => {
                    if (item.onClick) {
                      e.preventDefault();
                      item.onClick();
                    } else {
                      setMobileNavOpen(false);
                    }
                  }}
                  className="rounded-lg px-3 py-2.5 hover:bg-slate-100 hover:text-[#0A2540]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href={headerPrimaryCta.href}
                  onClick={(e) => {
                    if ('onClick' in headerPrimaryCta && headerPrimaryCta.onClick) {
                      e.preventDefault();
                      headerPrimaryCta.onClick();
                    } else {
                      setMobileNavOpen(false);
                    }
                  }}
                  className="flex w-full items-center justify-center rounded-lg bg-[#0A2540] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  {headerPrimaryCta.label}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {isBlog ? (
          <BlogPage
            locale={locale}
            activeSlug={route.slug}
            onSelectLocale={setLocale}
            onOpenArticle={(slug) => navigateTo({ view: 'blog', slug })}
            onBackToBlogIndex={() => navigateTo({ view: 'blog', slug: null })}
            onNavigatePortal={(portal, sectionId) =>
              navigateTo({ view: portal }, sectionId)
            }
          />
        ) : (
          <>
        {/* 12-Column Split Framed Hero (TTM HR360 Aesthetic Adapted for KMS) */}
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0A2540] via-[#0F3559] to-[#071A2E] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.1),transparent_55%)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-8 lg:pb-20">
            {/* Hero Utility Row: Change Portal + Direct Desk + EN/AR Switcher */}
            <div
              id={isWorkers ? 'for-workers' : 'for-companies'}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-200 sm:text-sm">
                <button
                  type="button"
                  onClick={() => navigateTo({ view: 'welcome' })}
                  className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                  {isAr ? 'العودة لاختيار البوابة' : 'Change Portal'}
                </button>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span>
                  {isWorkers
                    ? isAr
                      ? 'بوابة التوظيف وتأشيرات العمل في الكويت (مادة 18)'
                      : 'Kuwait Work Visas & Manpower Recruitment'
                    : copy.hero.eyebrow}
                </span>
              </div>

              <div
                role="group"
                aria-label={isAr ? 'تبديل اللغة' : 'Language selector'}
                className="inline-flex items-center rounded-lg border border-white/20 bg-white/10 p-0.5 backdrop-blur-sm"
              >
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    locale === 'en' ? 'bg-white text-[#0A2540]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('ar')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    locale === 'ar' ? 'bg-white text-[#0A2540]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            {/* 12-Column Split Grid: Copy & Actions Left | Framed Showcase Right */}
            <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-6">
                <h1
                  className="font-display font-extrabold tracking-tight text-white text-balance"
                  style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)', lineHeight: 1.12 }}
                >
                  {isWorkers
                    ? isAr
                      ? 'تقدّم لتأشيرات العمل والوظائف المهنية في الكويت (مادة 18).'
                      : 'Apply for Kuwait work visas and active manpower jobs.'
                    : copy.hero.headline}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  {isWorkers
                    ? isAr
                      ? 'انضم إلى شركة الكويت لتوريد الأيدي العاملة (KMS) بإقامة مادة 18 نظامية، راتب بنكي منتظم، سكن عمال مكيف، ونقل يومي إلى مواقع العمل في الكويت.'
                      : 'Join Kuwait Manpower Supply (KMS) under legal Article 18 sponsorship with on-time bank salary transfers, air-conditioned housing, and daily transport across Kuwait.'
                    : copy.hero.description}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  {isWorkers ? (
                    <>
                      <a
                        href="#apply"
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-[#0A2540] shadow-lg transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
                      >
                        {isAr ? 'قدّم طلب العمل والتأشيرة' : 'Apply for Visa / Work Now'}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href="#open-roles"
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                      >
                        {isAr ? 'استعرض الوظائف المتاحة' : 'Browse Open Trades'}
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href="#crew-builder"
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-[#0A2540] shadow-lg transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0"
                      >
                        {copy.hero.primaryCta}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setProfileModalOpen(true)}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                      >
                        <Download className="h-4 w-4 text-amber-300" aria-hidden="true" />
                        {copy.hero.secondaryCta}
                      </button>
                    </>
                  )}
                </div>

                {/* Inline Legal & Compliance Trust Bar */}
                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-300 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>
                      {isAr ? 'امتثال كامل للمادة 18' : 'Kuwait Article 18 Compliant'}
                    </span>
                  </span>
                  <span className="text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {isWorkers
                      ? isAr
                        ? 'راتب بنكي منتظم وسكن مكيف'
                        : 'On-Time Bank Salary & Housing'
                      : isAr
                      ? 'توجيه خلال 24–48 ساعة'
                      : '24–48 Hr Site Mobilization'}
                  </span>
                  <span className="text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {isWorkers
                      ? isAr
                        ? 'تقديم مباشر بدون وسطاء'
                        : 'Direct Official Recruitment'
                      : isAr
                      ? 'تغطية جميع محافظات الكويت'
                      : 'All 6 Kuwait Governorates'}
                  </span>
                </div>
              </div>

              {/* Right: Framed Showcase Media Card with Dark Hub Caption Bar */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#071A2E] shadow-2xl">
                  <div className="aspect-[16/10] w-full overflow-hidden">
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
                      className="block h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#071A2E]/95 px-5 py-3.5 text-xs text-slate-300">
                    <span className="font-semibold text-white">
                      {isWorkers
                        ? isAr
                          ? 'الكويت وباكستان (يزمان، بهاولبور) · توظيف مباشر'
                          : 'Kuwait & Pakistan (Yazman, Bahawalpur) · Direct Hiring'
                        : isAr
                        ? 'مكتب الكويت ومكتب باكستان · الرئيس التنفيذي وقاص شودري'
                        : 'Kuwait HQ & Pakistan Office · CEO Waqas Chauhdry'}
                    </span>
                    <span dir="ltr" className="inline-flex flex-wrap items-center gap-2 font-mono font-semibold text-amber-300 tabular-nums">
                      <a href={COMPANY_CONTACT.phoneHref} className="hover:underline">
                        {COMPANY_CONTACT.phoneDisplay}
                      </a>
                      <span className="text-white/30" aria-hidden="true">
                        ·
                      </span>
                      <a
                        href={COMPANY_CONTACT.pakistanOffice.phoneHref}
                        className="hover:underline"
                      >
                        {COMPANY_CONTACT.pakistanOffice.phoneDisplay}
                      </a>
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Navy Milestones & Metrics Band */}
        <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-r from-[#0A2540] via-[#0F3559] to-[#0A2540] py-12 text-white sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.12),transparent_70%)]"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold text-amber-300 sm:text-sm">
                {isWorkers
                  ? isAr
                    ? 'معايير التوظيف والرعاية في KMS'
                    : 'KMS Recruitment & Worker Welfare Standards'
                  : isAr
                  ? 'أرقام ومؤشرات الأداء الميداني'
                  : 'Proven Kuwait Manpower Mobilization Metrics'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white text-balance sm:text-3xl">
                {isWorkers
                  ? isAr
                    ? 'بيئة عمل نظامية وحقوق محفوظة في دولة الكويت.'
                    : 'Transparent sponsorship, housing, and payroll across Kuwait.'
                  : isAr
                  ? 'جاهزية ميدانية وسجل التزام موثق في جميع المحافظات.'
                  : 'Reliable workforce readiness backed by Kuwait compliance.'}
              </h2>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {(isWorkers ? workerHeroStats : copy.hero.stats).map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-xl backdrop-blur-md transition-colors duration-200 hover:bg-white/10 sm:p-7"
                >
                  <dd className="font-mono text-2xl font-extrabold text-amber-300 tabular-nums sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 text-xs font-semibold text-slate-100 sm:text-sm">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Kuwait Service Zones Local SEO Strip */}
        <section className="border-b border-slate-200 bg-white py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium text-slate-500">
              {isWorkers
                ? isAr
                  ? 'مواقع العمل النشطة للمرشحين والعمال في أنحاء الكويت'
                  : 'Active placement areas across Kuwait for KMS workforce teams'
                : copy.zonesStrip.label}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#0A2540] sm:text-sm">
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
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold text-[#A17A1A]">{copy.categories.eyebrow}</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540] text-balance sm:text-4xl">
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
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-slate-300"
                    >
                      <div>
                        {cat.image && (
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A2540]">
                            <ResilientImage
                              src={cat.image}
                              alt={cat.imageAlt ? cat.imageAlt[locale] : cat.title[locale]}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className="p-6">
                          <p className="font-mono text-xs font-semibold text-[#A17A1A] tabular-nums">
                            {cat.number}. {cat.availability[locale]}
                          </p>
                          <h3 className="mt-2 font-display text-lg font-bold text-[#0A2540]">
                            {cat.title[locale]}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {cat.summary[locale]}
                          </p>
                          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                            {cat.roles[locale].map((role, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A17A1A]"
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
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] transition-colors hover:text-[#A17A1A] whitespace-nowrap"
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
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-sm p-6 transition-colors hover:border-slate-300 sm:p-7"
                    >
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#A17A1A] tabular-nums">
                          {cat.number}. {cat.availability[locale]}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-bold text-[#0A2540]">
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
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] transition-colors hover:text-[#A17A1A] whitespace-nowrap"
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
                    <p className="text-sm font-semibold text-[#A17A1A]">{copy.contracts.eyebrow}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
                      {copy.contracts.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {copy.contracts.subtitle}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {CONTRACT_MODELS.map((model, idx) => (
                      <div key={model.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
                        <p className="font-mono text-xs font-semibold text-[#A17A1A] tabular-nums">
                          0{idx + 1}.
                        </p>
                        <h4 className="mt-2 font-display text-lg font-bold text-[#0A2540]">
                          {model.title[locale]}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                          {model.idealFor[locale]}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                          {model.highlights[locale].map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#A17A1A]"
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
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold text-[#A17A1A]">{copy.process.eyebrow}</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540] text-balance sm:text-4xl">
                    {copy.process.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {copy.process.subtitle}
                  </p>
                </div>

                <ol className="mt-12 grid grid-cols-1 gap-8 border-b border-slate-200 pb-16 md:grid-cols-3">
                  {copy.process.steps.map((step) => (
                    <li key={step.number} className="space-y-2.5">
                      <span className="font-mono text-sm font-semibold text-[#A17A1A] tabular-nums">
                        {step.number}.
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#0A2540]">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">{step.body}</p>
                    </li>
                  ))}
                </ol>

                {/* Clean SEO FAQ Accordion */}
                <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A2540]">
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
                            className="flex w-full items-center justify-between gap-4 py-1 text-left text-base font-semibold text-[#0A2540] transition-colors hover:text-[#A17A1A] rtl:text-right"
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
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A2540] via-[#0F3559] to-[#071A2E] shadow-xl text-white lg:grid-cols-12">
              <div className="relative aspect-[3/4] w-full bg-[#133860] sm:aspect-[4/3] lg:col-span-4 lg:aspect-auto">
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
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071A2E]/90 via-[#071A2E]/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-xl font-bold text-white">
                    {COMPANY_CONTACT.ceoName[locale]}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#FBBF24]">
                    {COMPANY_CONTACT.ceoTitle[locale]} · {copy.brand}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-8 lg:p-12">
                <p className="text-sm font-semibold text-[#FBBF24]">{copy.leadership.eyebrow}</p>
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
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#071A2E] transition-colors hover:bg-[#FCD34D] whitespace-nowrap shrink-0"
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
                    <MessageCircle className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    {copy.leadership.whatsappDirect}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Contact & Worker Request Form (Shown in Companies Mode) */}
        {!isWorkers && (
          <section id="contact" className="py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="space-y-8 lg:col-span-5">
                  <div>
                    <p className="text-sm font-semibold text-[#A17A1A]">{copy.contact.eyebrow}</p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540] text-balance">
                      {copy.contact.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {copy.contact.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                    <p className="font-semibold text-[#0A2540]">{copy.contact.ceoOffice}</p>
                    <p className="font-medium text-slate-800">
                      {COMPANY_CONTACT.ceoName[locale]} · {COMPANY_CONTACT.ceoTitle[locale]}
                    </p>
                    <p className="text-slate-600">
                      {isAr ? 'اتصال / واتساب:' : 'Direct / WhatsApp:'}{' '}
                      <a
                        href={COMPANY_CONTACT.phoneHref}
                        dir="ltr"
                        className="font-mono font-semibold text-[#0A2540] underline decoration-[#C59B27] underline-offset-4 hover:text-[#A17A1A]"
                      >
                        {COMPANY_CONTACT.phoneDisplay}
                      </a>
                    </p>
                    <p className="text-slate-600">
                      <a
                        href={`mailto:${COMPANY_CONTACT.ceoEmail}`}
                        className="font-medium text-[#0A2540] hover:text-[#A17A1A]"
                      >
                        {COMPANY_CONTACT.ceoEmail}
                      </a>
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                    <p className="font-semibold text-[#0A2540]">{copy.contact.kuwaitDesk}</p>
                    <p className="text-slate-600">{copy.contact.address}</p>
                    <p className="text-slate-600">
                      <a
                        href={`mailto:${COMPANY_CONTACT.infoEmail}`}
                        className="font-medium text-[#0A2540] hover:text-[#A17A1A]"
                      >
                        {COMPANY_CONTACT.infoEmail}
                      </a>
                    </p>
                    <p className="text-xs text-slate-500">{copy.contact.hours}</p>
                  </div>

                  <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                    <p className="font-semibold text-[#0A2540]">
                      {COMPANY_CONTACT.pakistanOffice.title[locale]}
                    </p>
                    <p className="text-slate-600">
                      {COMPANY_CONTACT.pakistanOffice.address[locale]}
                    </p>
                    <p className="text-slate-600">
                      {isAr ? 'اتصال / واتساب:' : 'Direct / WhatsApp:'}{' '}
                      <a
                        href={COMPANY_CONTACT.pakistanOffice.phoneHref}
                        dir="ltr"
                        className="font-mono font-semibold text-[#0A2540] underline decoration-[#C59B27] underline-offset-4 hover:text-[#A17A1A]"
                      >
                        {COMPANY_CONTACT.pakistanOffice.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 lg:col-span-7">
                  <h3 className="font-display text-xl font-bold text-[#0A2540]">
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
                              className="inline-flex items-center gap-2 rounded-lg bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133860] whitespace-nowrap shrink-0"
                            >
                              <MessageCircle className="h-4 w-4 text-[#FBBF24]" />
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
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
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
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
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-semibold text-red-700">
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="rounded-lg bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#133860] whitespace-nowrap"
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
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-semibold text-[#A17A1A]">
                {isWorkers
                  ? isAr
                    ? 'هل تمثل شركة أو مقاولاً في الكويت؟'
                    : 'Representing a company or contractor in Kuwait?'
                  : isAr
                  ? 'هل تبحث عن تأشيرة عمل أو وظيفة في الكويت؟'
                  : 'Looking for a Kuwait work visa or applying as manpower?'}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#0A2540]">
                {isWorkers
                  ? isAr
                    ? 'انتقل إلى بوابة الشركات لتوريد العمالة وتجهيز الطواقم.'
                    : 'Switch to the Companies Portal to hire labor and build your crew.'
                  : isAr
                  ? 'انتقل إلى بوابة الباحثين عن عمل وتأشيرات المادة 18.'
                  : 'Switch to the Visa & Work Seekers Portal to view openings and apply.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigateTo({ view: 'blog', slug: null })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                {copy.nav.blog}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateTo({ view: isWorkers ? 'companies' : 'workers' })
                }
                className="inline-flex items-center gap-2 rounded-lg border border-[#0A2540] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-[#0A2540] hover:text-white whitespace-nowrap shrink-0"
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
          </div>
        </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#071A2E] py-12 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                  className="font-mono text-[#FBBF24] hover:underline"
                >
                  {COMPANY_CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="mt-1.5 text-xs text-slate-300">
                {COMPANY_CONTACT.pakistanOffice.title[locale]} (
                {COMPANY_CONTACT.pakistanOffice.address[locale]}){' '}
                <span aria-hidden="true">·</span>{' '}
                <a
                  href={COMPANY_CONTACT.pakistanOffice.phoneHref}
                  dir="ltr"
                  className="font-mono text-[#FBBF24] hover:underline"
                >
                  {COMPANY_CONTACT.pakistanOffice.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-x-6 gap-y-2 text-xs font-medium text-slate-300 md:col-span-6 md:justify-end">
              <button
                type="button"
                onClick={() => navigateTo({ view: 'companies' })}
                className="hover:text-white whitespace-nowrap"
              >
                {isAr ? 'بوابة الشركات' : 'For Companies'}
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ view: 'workers' })}
                className="hover:text-white whitespace-nowrap"
              >
                {isAr ? 'للتأشيرات والعمل' : 'For Visa & Work Seekers'}
              </button>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo({ view: 'blog', slug: null });
                }}
                className="hover:text-white whitespace-nowrap"
              >
                {copy.nav.blog}
              </a>
              <button
                type="button"
                onClick={() => setProfileModalOpen(true)}
                className="text-[#FBBF24] hover:underline whitespace-nowrap"
              >
                {copy.footer.downloadProfile}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
              <span>
                © {currentYear} {copy.footer.rights}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-300">
                {isAr ? 'تطوير Splash Studio USA' : 'Developed by Splash Studio USA'}
              </span>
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
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-lg bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 transition-colors hover:bg-[#133860] whitespace-nowrap rtl:right-auto rtl:left-5"
      >
        <MessageCircle className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
        <span dir="ltr">{copy.whatsappFloat}</span>
      </a>

      {/* Company Profile Modal */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        locale={locale}
      />
    </div>
  );
}
