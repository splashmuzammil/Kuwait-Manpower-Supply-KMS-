import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  CAPABILITIES,
  COMPANY_CONTACT,
  IMAGES,
  ISO_STANDARDS,
  PROJECTS,
  UI_COPY,
  type Locale,
  type ProjectItem,
} from './data/content';
import { ResilientImage } from './components/ResilientImage';
import { ProfileModal } from './components/ProfileModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';

interface RequisitionFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  headcount: string;
  details: string;
}

const INITIAL_FORM: RequisitionFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  service: 'manpower-supply',
  headcount: '10–25 Personnel',
  details: '',
};

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('kms-locale');
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [form, setForm] = useState<RequisitionFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<{
    refId: string;
    summaryText: string;
  } | null>(null);

  const copy = UI_COPY[locale];
  const isAr = locale === 'ar';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('kms-locale', locale);
  }, [locale]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesFilter =
        activeFilter === 'All' ||
        project.status === activeFilter ||
        project.sector === activeFilter;

      if (!matchesFilter) return false;
      if (!query) return true;

      const haystack = [
        project.title.en,
        project.title.ar,
        project.client.en,
        project.client.ar,
        project.location.en,
        project.location.ar,
        project.sector,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeFilter, searchQuery]);

  const scrollToContactWithContext = (serviceId: string, note?: string) => {
    setForm((prev) => ({
      ...prev,
      service: serviceId,
      details: note
        ? prev.details
          ? `${note}\n${prev.details}`
          : note
        : prev.details,
    }));
    setSubmittedRef(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    const phoneOk = phoneDigits.length >= 7;

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !emailOk ||
      !phoneOk ||
      !form.details.trim()
    ) {
      setFormError(copy.contact.validationError);
      return;
    }

    setFormError('');
    const serviceObj = CAPABILITIES.find((c) => c.id === form.service);
    const serviceName = serviceObj ? serviceObj.title.en : form.service;
    const refId = `KMS-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const summaryText = [
      `Kuwait Manpower Supply Inquiry (${refId})`,
      `Name: ${form.firstName.trim()} ${form.lastName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${serviceName}`,
      `Scope / Headcount: ${form.headcount}`,
      `Details: ${form.details.trim()}`,
    ].join('\n');

    setSubmittedRef({ refId, summaryText });
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0B172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B172A]"
          >
            {copy.brand}
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex"
          >
            <a
              href="#capabilities"
              className="py-1 transition-colors hover:text-[#0B172A] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
            >
              {copy.nav.capabilities}
            </a>
            <a
              href="#leadership"
              className="py-1 transition-colors hover:text-[#0B172A] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
            >
              {copy.nav.leadership}
            </a>
            <a
              href="#projects"
              className="py-1 transition-colors hover:text-[#0B172A] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
            >
              {copy.nav.projects}
            </a>
            <a
              href="#standards"
              className="py-1 transition-colors hover:text-[#0B172A] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
            >
              {copy.nav.standards}
            </a>
            <a
              href="#contact"
              className="py-1 transition-colors hover:text-[#0B172A] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
            >
              {copy.nav.contact}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden rounded-lg bg-[#0B172A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#142540] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B172A] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              {copy.nav.cta}
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-expanded={mobileNavOpen}
              aria-label={isAr ? 'فتح القائمة' : 'Toggle navigation menu'}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B172A] transition-colors hover:bg-slate-100 lg:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col space-y-1 text-sm font-medium text-slate-700">
              {[
                { href: '#capabilities', label: copy.nav.capabilities },
                { href: '#leadership', label: copy.nav.leadership },
                { href: '#projects', label: copy.nav.projects },
                { href: '#standards', label: copy.nav.standards },
                { href: '#contact', label: copy.nav.contact },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-100 hover:text-[#0B172A]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href="#contact"
                  onClick={() => setMobileNavOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg bg-[#0B172A] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  {copy.nav.cta}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#06101F] text-white">
          <div className="absolute inset-0">
            <ResilientImage
              src={IMAGES.hero}
              alt={
                isAr
                  ? 'مشاريع البنية التحتية والإنشاءات الحديثة في دولة الكويت'
                  : 'Large-scale civil engineering and infrastructure construction in Kuwait City at golden hour'
              }
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#06101F]/95 via-[#0B172A]/85 to-[#06101F]/55 rtl:bg-gradient-to-l"
            />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14 lg:pb-24">
            {/* Hero Utility Row: Regional Marker + EN/AR Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <p className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">
                {copy.hero.locationLine}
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
                aria-label={isAr ? 'اختيار اللغة' : 'Language selector'}
                className="inline-flex items-center rounded-lg border border-white/20 bg-white/10 p-0.5 backdrop-blur-sm"
              >
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    locale === 'en'
                      ? 'bg-white text-[#0B172A]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('ar')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    locale === 'ar'
                      ? 'bg-white text-[#0B172A]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            {/* Dominant Hero Proposition */}
            <div className="mt-12 max-w-3xl lg:mt-16">
              <h1
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  lineHeight: 1.1,
                }}
              >
                {copy.hero.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {copy.hero.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E2B649] px-6 py-3.5 text-sm font-bold text-[#06101F] transition-colors hover:bg-[#ecc565] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B649] whitespace-nowrap shrink-0"
                >
                  {copy.hero.primaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {copy.hero.secondaryCta}
                </button>
              </div>
            </div>

            {/* Full-Width 4-Column KPI Row */}
            <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-white/15 pt-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {copy.hero.stats.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <dt className="text-xs font-medium text-slate-300">{stat.label}</dt>
                  <dd className="font-mono text-3xl font-semibold tracking-tight text-[#E2B649] tabular-nums">
                    {stat.value}
                  </dd>
                  <p className="text-xs leading-relaxed text-slate-300/90">{stat.context}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Authorities & Sector Alignment Strip (Zero-Pill Clean Typographic Strip) */}
        <section className="border-b border-slate-200 bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium text-slate-500">{copy.sectorsStrip.label}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#0B172A]">
              {copy.sectorsStrip.entities.map((entity, idx) => (
                <span key={idx} className="inline-flex items-center gap-4">
                  <span>{entity}</span>
                  {idx < copy.sectorsStrip.entities.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities — Asymmetric Editorial Bento Grid */}
        <section id="capabilities" className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#8F6812]">
                {copy.capabilities.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B172A] text-balance sm:text-4xl">
                {copy.capabilities.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {copy.capabilities.subtitle}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {CAPABILITIES.map((cap, idx) => {
                const isFeatured = idx === 0;
                const colClass = isFeatured
                  ? 'lg:col-span-8'
                  : idx === 1
                  ? 'lg:col-span-4'
                  : 'lg:col-span-6';

                return (
                  <article
                    key={cap.id}
                    className={`flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300 ${colClass}`}
                  >
                    {isFeatured && cap.image ? (
                      <div className="grid h-full grid-cols-1 items-stretch md:grid-cols-12">
                        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                          <div>
                            <p className="font-mono text-xs font-semibold text-[#8F6812] tabular-nums">
                              {cap.number}. {isAr ? 'الخدمة الرئيسية' : 'Flagship Service'}
                            </p>
                            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B172A]">
                              {cap.title[locale]}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                              {cap.summary[locale]}
                            </p>
                            <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                              {cap.deliverables[locale].map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-sm text-slate-700"
                                >
                                  <Check
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6812]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-6 pt-2">
                            <button
                              type="button"
                              onClick={() =>
                                scrollToContactWithContext(
                                  cap.id,
                                  `${isAr ? 'الخدمة المختارة:' : 'Selected capability:'} ${cap.title[locale]}`
                                )
                              }
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B172A] underline decoration-[#B4861C] decoration-2 underline-offset-4 transition-colors hover:text-[#8F6812] whitespace-nowrap"
                            >
                              {copy.capabilities.actionLabel}
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="aspect-[4/3] w-full md:col-span-5 md:aspect-auto">
                          <ResilientImage
                            src={cap.image}
                            alt={cap.imageAlt ? cap.imageAlt[locale] : cap.title[locale]}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                        <div>
                          <p className="font-mono text-xs font-semibold text-[#8F6812] tabular-nums">
                            {cap.number}.
                          </p>
                          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0B172A]">
                            {cap.title[locale]}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {cap.summary[locale]}
                          </p>
                          <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                            {cap.deliverables[locale].map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-slate-700"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              scrollToContactWithContext(
                                cap.id,
                                `${isAr ? 'الخدمة المختارة:' : 'Selected capability:'} ${cap.title[locale]}`
                              )
                            }
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B172A] transition-colors hover:text-[#8F6812] whitespace-nowrap"
                          >
                            {copy.capabilities.actionLabel}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Executive Leadership Spotlight — CEO Waqas Chauhdry */}
        <section id="leadership" className="border-y border-slate-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-[#0B172A] text-white lg:grid-cols-12">
              {/* Executive Portrait */}
              <div className="relative aspect-[3/4] w-full bg-[#142540] sm:aspect-[4/3] lg:col-span-4 lg:aspect-auto">
                <ResilientImage
                  src={IMAGES.ceo}
                  alt={
                    isAr
                      ? 'وقاص شودري - الرئيس التنفيذي لشركة الكويت لتوريد الأيدي العاملة'
                      : 'Waqas Chauhdry, Chief Executive Officer of Kuwait Manpower Supply'
                  }
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06101F]/90 via-[#06101F]/45 to-transparent"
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

              {/* Executive Message & Direct Contact */}
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-8 lg:p-12">
                <div>
                  <p className="text-sm font-semibold text-[#E2B649]">
                    {copy.leadership.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
                    {copy.leadership.title}
                  </h2>

                  <blockquote className="mt-6 text-base leading-relaxed text-slate-100 sm:text-lg">
                    {copy.leadership.quote}
                  </blockquote>

                  <p className="mt-5 text-sm leading-relaxed text-slate-300">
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

                <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
                  {copy.leadership.commitments.map((item, idx) => (
                    <div key={idx}>
                      <dt className="font-mono text-lg font-semibold text-[#E2B649] tabular-nums">
                        {item.metric}
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-slate-300">
                        {item.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Project Track Record */}
        <section id="projects" className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#8F6812]">
                  {copy.projects.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B172A] text-balance sm:text-4xl">
                  {copy.projects.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {copy.projects.subtitle}
                </p>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.projects.searchPlaceholder}
                  aria-label={copy.projects.searchPlaceholder}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15 rtl:pr-10 rtl:pl-4"
                />
              </div>
            </div>

            {/* Interactive Segmented Filter Bar */}
            <div
              role="tablist"
              aria-label={isAr ? 'تصفية المشاريع' : 'Filter projects'}
              className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              {copy.projects.filters.map((tab) => {
                const active = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#0B172A] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Filtered Results Grid */}
            {filteredProjects.length === 0 ? (
              <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-sm text-slate-600">{copy.projects.emptyState}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-lg bg-[#0B172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#142540]"
                >
                  {copy.projects.resetFilter}
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
                  >
                    <div>
                      {project.image && (
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B172A]">
                          <ResilientImage
                            src={project.image}
                            alt={project.title[locale]}
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                          />
                        </div>
                      )}

                      <div className="p-6">
                        {/* Unboxed Typographic Metadata Row */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span
                            className={
                              project.status === 'Ongoing'
                                ? 'font-semibold text-[#8F6812]'
                                : 'font-semibold text-emerald-700'
                            }
                          >
                            {copy.projects.statusLabels[project.status]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{copy.projects.sectorLabels[project.sector]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#0B172A]">
                          {project.title[locale]}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {project.summary[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-slate-100 px-6 py-4 text-xs">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-800">
                          {project.client[locale]}
                        </p>
                        <p className="mt-0.5 font-mono text-slate-500 tabular-nums">
                          {project.workforceDeployed}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 font-semibold text-[#0B172A] transition-colors hover:text-[#8F6812] whitespace-nowrap shrink-0"
                      >
                        {copy.projects.viewBrief}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Compliance & QHSE Standards */}
        <section id="standards" className="bg-[#0B172A] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Column: ISO Management Frameworks */}
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold text-[#E2B649]">
                  {copy.standards.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance">
                  {copy.standards.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {copy.standards.subtitle}
                </p>

                <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
                  {ISO_STANDARDS.map((iso) => (
                    <div
                      key={iso.code}
                      className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <span className="w-32 shrink-0 font-mono text-sm font-semibold text-[#E2B649] tabular-nums">
                        {iso.code}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {iso.title[locale]}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">
                          {iso.description[locale]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Workforce Governance & Readiness */}
              <div className="lg:col-span-6">
                <div className="rounded-xl border border-white/15 bg-[#142540] p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-white">
                    {copy.standards.readinessTitle}
                  </h3>

                  <div className="mt-6 space-y-6">
                    {copy.standards.readinessItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
                      >
                        <p className="font-mono text-xs text-[#E2B649] tabular-nums">
                          0{idx + 1}.
                        </p>
                        <h4 className="mt-1 text-base font-semibold text-white">
                          {item.heading}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-white/15 pt-6">
                    <button
                      type="button"
                      onClick={() => setProfileModalOpen(true)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E2B649] transition-colors hover:text-white whitespace-nowrap"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {copy.hero.secondaryCta}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Contact & Workforce Requisition Section */}
        <section id="contact" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Contact Information */}
              <div className="space-y-8 lg:col-span-5">
                <div>
                  <p className="text-sm font-semibold text-[#8F6812]">
                    {copy.contact.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B172A] text-balance">
                    {copy.contact.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {copy.contact.subtitle}
                  </p>
                </div>

                {/* Executive Office Details */}
                <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                  <p className="font-semibold text-[#0B172A]">
                    {copy.contact.ceoOfficeTitle}
                  </p>
                  <p className="font-medium text-slate-800">
                    {COMPANY_CONTACT.ceoName[locale]} · {COMPANY_CONTACT.ceoTitle[locale]}
                  </p>
                  <p className="text-slate-600">
                    {isAr ? 'هاتف مباشر / واتساب:' : 'Direct / WhatsApp:'}{' '}
                    <a
                      href={COMPANY_CONTACT.phoneHref}
                      dir="ltr"
                      className="font-mono font-semibold text-[#0B172A] underline decoration-[#B4861C] underline-offset-4 hover:text-[#8F6812]"
                    >
                      {COMPANY_CONTACT.phoneDisplay}
                    </a>
                  </p>
                  <p className="text-slate-600">
                    {isAr ? 'البريد الإلكتروني:' : 'Email:'}{' '}
                    <a
                      href={`mailto:${COMPANY_CONTACT.ceoEmail}`}
                      className="font-medium text-[#0B172A] hover:text-[#8F6812]"
                    >
                      {COMPANY_CONTACT.ceoEmail}
                    </a>
                  </p>
                </div>

                {/* Operations Office Details */}
                <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                  <p className="font-semibold text-[#0B172A]">
                    {copy.contact.opsOfficeTitle}
                  </p>
                  <p className="text-slate-600">{copy.contact.opsAddress}</p>
                  <p className="text-slate-600">
                    {isAr ? 'العمليات والمناقصات:' : 'Tenders & Mobilization:'}{' '}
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

              {/* Validated Requisition Form */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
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

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <a
                            href={`https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                              submittedRef.summaryText
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-[#0B172A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#142540] whitespace-nowrap shrink-0"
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
                            className="rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0"
                          >
                            {copy.contact.newRequest}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="first-name"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          {copy.contact.firstName} *
                        </label>
                        <input
                          id="first-name"
                          type="text"
                          required
                          value={form.firstName}
                          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                          placeholder={isAr ? 'أحمد' : 'Ahmed'}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="last-name"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          {copy.contact.lastName} *
                        </label>
                        <input
                          id="last-name"
                          type="text"
                          required
                          value={form.lastName}
                          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                          placeholder={isAr ? 'الصباح' : 'Al-Sabah'}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="work-email"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          {copy.contact.email} *
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone-number"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          {copy.contact.phone} *
                        </label>
                        <input
                          id="phone-number"
                          type="tel"
                          required
                          dir="ltr"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+965 XXXX XXXX"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="service-select"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          {copy.contact.service}
                        </label>
                        <select
                          id="service-select"
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                        >
                          {CAPABILITIES.map((cap) => (
                            <option key={cap.id} value={cap.id}>
                              {cap.number}. {cap.title[locale]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="headcount-select"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          {copy.contact.headcount}
                        </label>
                        <select
                          id="headcount-select"
                          value={form.headcount}
                          onChange={(e) => setForm({ ...form, headcount: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B172A] focus:outline-none focus:ring-2 focus:ring-[#0B172A]/15"
                        >
                          <option value="1–10 Personnel">
                            {isAr ? '1 إلى 10 أفراد' : '1–10 Personnel'}
                          </option>
                          <option value="10–25 Personnel">
                            {isAr ? '10 إلى 25 فرداً' : '10–25 Personnel'}
                          </option>
                          <option value="25–75 Personnel">
                            {isAr ? '25 إلى 75 فرداً' : '25–75 Personnel'}
                          </option>
                          <option value="75+ Personnel / Turnkey Contract">
                            {isAr
                              ? 'أكثر من 75 فرداً / عقد مشروع متكامل'
                              : '75+ Personnel / Turnkey Contract'}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="project-details"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {copy.contact.details} *
                      </label>
                      <textarea
                        id="project-details"
                        rows={4}
                        required
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        placeholder={copy.contact.detailsPlaceholder}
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
                      className="rounded-lg bg-[#0B172A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142540] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B172A] whitespace-nowrap"
                    >
                      {copy.contact.submit}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#06101F] py-12 text-slate-300">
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
                  className="font-mono text-[#E2B649] hover:underline"
                >
                  {COMPANY_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-x-6 gap-y-2 text-xs font-medium text-slate-300 md:col-span-6 md:justify-end">
              <a href="#capabilities" className="hover:text-white whitespace-nowrap">
                {copy.nav.capabilities}
              </a>
              <a href="#leadership" className="hover:text-white whitespace-nowrap">
                {copy.nav.leadership}
              </a>
              <a href="#projects" className="hover:text-white whitespace-nowrap">
                {copy.nav.projects}
              </a>
              <a href="#standards" className="hover:text-white whitespace-nowrap">
                {copy.nav.standards}
              </a>
              <a href="#contact" className="hover:text-white whitespace-nowrap">
                {copy.nav.contact}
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

      {/* Compact Floating WhatsApp Action */}
      <a
        href={`https://wa.me/${COMPANY_CONTACT.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.whatsappFloat}
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-lg bg-[#0B172A] px-4 py-2.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 transition-colors hover:bg-[#142540] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B172A] whitespace-nowrap rtl:right-auto rtl:left-5"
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

      <ProjectDetailModal
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={(projectTitle) =>
          scrollToContactWithContext(
            'manpower-supply',
            `${isAr ? 'استفسار عن نطاق مشابه لمشروع:' : 'Inquiry regarding scope similar to:'} ${projectTitle}`
          )
        }
      />
    </div>
  );
}
