import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  Search,
} from 'lucide-react';
import {
  COMPANY_CONTACT,
  UI_COPY,
  type BlogCategory,
  type Locale,
} from '../data/content';
import {
  ALL_BLOG_ARTICLES,
  type BlogArticle,
  type BlogAudience,
} from '../data/blogPosts';
import { ResilientImage } from './ResilientImage';

interface BlogPageProps {
  locale: Locale;
  activeSlug: string | null;
  onSelectLocale: (locale: Locale) => void;
  onOpenArticle: (slug: string) => void;
  onBackToBlogIndex: () => void;
  onNavigatePortal: (portal: 'welcome' | 'companies' | 'workers', sectionId?: string) => void;
}

const BLOG_CATEGORIES: BlogCategory[] = ['Hiring Guides', 'Labor Law', 'Operations'];
const POSTS_PER_PAGE = 6;

export function BlogPage({
  locale,
  activeSlug,
  onSelectLocale,
  onOpenArticle,
  onBackToBlogIndex,
  onNavigatePortal,
}: BlogPageProps) {
  const isAr = locale === 'ar';
  const copy = UI_COPY[locale];

  const [audienceFilter, setAudienceFilter] = useState<'all' | BlogAudience>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeArticle: BlogArticle | null = useMemo(
    () => (activeSlug ? ALL_BLOG_ARTICLES.find((p) => p.slug === activeSlug) ?? null : null),
    [activeSlug]
  );

  // Reset pagination whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [audienceFilter, categoryFilter, searchQuery]);

  // Dynamic per-article BlogPosting JSON-LD for SEO when reading a full post
  useEffect(() => {
    const scriptId = 'kms-active-article-jsonld';
    const existing = document.getElementById(scriptId);
    if (!activeArticle) {
      if (existing) existing.remove();
      return;
    }

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: activeArticle.title[locale],
      description: activeArticle.excerpt[locale],
      datePublished: activeArticle.publishedDate,
      dateModified: activeArticle.publishedDate,
      inLanguage: locale,
      author: {
        '@type': 'Person',
        name: activeArticle.author.en,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Kuwait Manpower Supply (KMS)',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${window.location.origin}/blog/${activeArticle.slug}`,
      },
    };

    const script = existing || document.createElement('script');
    script.id = scriptId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(articleSchema);
    if (!existing) document.head.appendChild(script);

    return () => {
      const node = document.getElementById(scriptId);
      if (node) node.remove();
    };
  }, [activeArticle, locale]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_BLOG_ARTICLES.filter((post) => {
      if (audienceFilter !== 'all' && post.audience !== audienceFilter) return false;
      if (categoryFilter !== 'All' && post.category !== categoryFilter) return false;
      if (!q) return true;
      const haystack = [
        post.title.en,
        post.title.ar,
        post.excerpt.en,
        post.excerpt.ar,
        post.category,
        post.author.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [audienceFilter, categoryFilter, searchQuery]);

  const showFeatured =
    !activeArticle &&
    audienceFilter === 'all' &&
    categoryFilter === 'All' &&
    !searchQuery.trim() &&
    currentPage === 1 &&
    filteredArticles.length > 0;

  const featuredArticle = showFeatured ? filteredArticles[0] : null;
  const gridSource = showFeatured ? filteredArticles.slice(1) : filteredArticles;

  const totalPages = Math.max(1, Math.ceil(gridSource.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = gridSource.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return ALL_BLOG_ARTICLES.filter((post) => post.id !== activeArticle.id)
      .sort((a, b) => {
        const aScore =
          (a.audience === activeArticle.audience ? 2 : 0) +
          (a.category === activeArticle.category ? 1 : 0);
        const bScore =
          (b.audience === activeArticle.audience ? 2 : 0) +
          (b.category === activeArticle.category ? 1 : 0);
        return bScore - aScore;
      })
      .slice(0, 3);
  }, [activeArticle]);

  const handleCopyArticleLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const audienceLabel = (aud: BlogAudience) =>
    aud === 'workers'
      ? isAr
        ? 'للباحثين عن عمل وتأشيرة'
        : 'Visa & Work Seekers'
      : isAr
      ? 'للشركات وأصحاب العمل'
      : 'For Companies';

  // Full-Page Article View (/blog/<slug>)
  if (activeArticle) {
    const shareText = `${activeArticle.title[locale]} — ${window.location.href}`;
    const isWorkerArticle = activeArticle.audience === 'workers';

    return (
      <div className="bg-[#F8FAFC] text-[#0F172A]">
        {/* Top Utility Bar */}
        <section className="border-b border-slate-200 bg-white py-5">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={onBackToBlogIndex}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540] transition-colors hover:text-[#A17A1A] whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              {isAr ? 'العودة إلى جميع المقالات' : 'Back to All Articles'}
            </button>

            <div
              role="group"
              aria-label={isAr ? 'تبديل اللغة' : 'Language selector'}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectLocale('en')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'en'
                    ? 'bg-white text-[#0A2540] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onSelectLocale('ar')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'ar'
                    ? 'bg-white text-[#0A2540] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </section>

        {/* Full Article Prose */}
        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
              <span className="font-semibold text-[#A17A1A]">
                {copy.blog.categoryLabels[activeArticle.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{audienceLabel(activeArticle.audience)}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={activeArticle.publishedDate}>
                {activeArticle.displayDate[locale]}
              </time>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime[locale]}</span>
            </div>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-[#0A2540] text-balance"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.95rem)', lineHeight: 1.15 }}
            >
              {activeArticle.title[locale]}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {activeArticle.excerpt[locale]}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-4">
              <p className="text-sm font-medium text-slate-700">
                {isAr ? 'بقلم:' : 'By'}{' '}
                <span className="font-semibold text-[#0A2540]">
                  {activeArticle.author[locale]}
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyArticleLink}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-slate-100 whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      {isAr ? 'تم نسخ الرابط' : 'Link Copied'}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {isAr ? 'نسخ الرابط' : 'Copy Link'}
                    </>
                  )}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-slate-100 whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#A17A1A]" aria-hidden="true" />
                  {isAr ? 'مشاركة عبر واتساب' : 'Share'}
                </a>
              </div>
            </div>
          </header>

          <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A2540] via-[#0F3559] to-[#071A2E] shadow-xl">
            <div className="aspect-[16/9] w-full">
              <ResilientImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt[locale]}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          <div className="mt-10 space-y-8">
            {activeArticle.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-xl font-bold text-[#0A2540] sm:text-2xl">
                  {section.heading[locale]}
                </h2>
                <p className="text-base leading-relaxed text-slate-700">
                  {section.body[locale]}
                </p>
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8">
            <h2 className="font-display text-base font-bold text-[#0A2540] sm:text-lg">
              {isAr ? 'أهم النقاط العملية' : 'Key Takeaways'}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {activeArticle.keyTakeaways[locale].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A17A1A]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contextual Conversion Strip */}
          <div className="mt-10 rounded-2xl bg-gradient-to-br from-[#0A2540] via-[#0F3559] to-[#071A2E] shadow-xl p-6 text-white sm:p-8">
            <p className="text-xs font-semibold text-[#FBBF24]">
              {isWorkerArticle
                ? isAr
                  ? 'هل تبحث عن تأشيرة عمل (مادة 18) أو وظيفة في الكويت؟'
                  : 'Looking for a Kuwait Article 18 work visa or open trade?'
                : isAr
                ? 'هل تحتاج لتوريد عمالة موثوقة لمشروعك في الكويت؟'
                : 'Need reliable manpower deployed to your Kuwait site?'}
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
              {isWorkerArticle
                ? isAr
                  ? 'قدّم طلبك مباشرة عبر بوابة التأشيرات والوظائف في KMS.'
                  : 'Submit your application through the KMS Visa & Work Seekers Portal.'
                : isAr
                ? 'تواصل مع مكتب العمليات في KMS للحصول على عرض سعر خلال 24 ساعة.'
                : 'Request a tailored labor quote from the KMS Kuwait operations desk.'}
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigatePortal(
                    isWorkerArticle ? 'workers' : 'companies',
                    isWorkerArticle ? 'apply' : 'contact'
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#071A2E] transition-colors hover:bg-[#FCD34D] whitespace-nowrap shrink-0"
              >
                {isWorkerArticle
                  ? isAr
                    ? 'الانتقال إلى نموذج التقديم'
                    : 'Go to Visa & Job Application'
                  : isAr
                  ? 'طلب عرض سعر للعمالة'
                  : 'Request Labor Quote'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span dir="ltr">{COMPANY_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="border-t border-slate-200 bg-white py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-bold text-[#0A2540]">
                  {isAr ? 'مقالات ذات صلة' : 'Related Kuwait Guides'}
                </h2>
                <button
                  type="button"
                  onClick={onBackToBlogIndex}
                  className="text-sm font-semibold text-[#A17A1A] hover:underline whitespace-nowrap"
                >
                  {isAr ? 'عرض جميع المقالات' : 'View all articles'}
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedArticles.map((post) => (
                  <article
                    key={post.id}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition-colors hover:border-slate-300"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A2540]">
                        <ResilientImage
                          src={post.image}
                          alt={post.imageAlt[locale]}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#A17A1A]">
                            {copy.blog.categoryLabels[post.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.publishedDate}>
                            {post.displayDate[locale]}
                          </time>
                        </div>
                        <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#0A2540]">
                          <button
                            type="button"
                            onClick={() => onOpenArticle(post.slug)}
                            className="text-left transition-colors hover:text-[#A17A1A] rtl:text-right"
                          >
                            {post.title[locale]}
                          </button>
                        </h3>
                      </div>
                    </div>
                    <div className="border-t border-slate-200/80 px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(post.slug)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A2540] hover:text-[#A17A1A] whitespace-nowrap"
                      >
                        {copy.blog.readArticle}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    );
  }

  // Dedicated Blog Index Page (/blog)
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* Dark Navy Editorial Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A2540] via-[#0F3559] to-[#071A2E] py-14 text-white lg:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.1),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-200 sm:text-sm">
              <button
                type="button"
                onClick={() => onNavigatePortal('welcome')}
                className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                {isAr ? 'العودة للشاشة الرئيسية' : 'Portal Selection'}
              </button>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-xs text-[#FBBF24] tabular-nums">
                {ALL_BLOG_ARTICLES.length}{' '}
                {isAr ? 'مقالاً منشوراً' : 'Published Articles'}
              </span>
            </div>

            <div
              role="group"
              aria-label={isAr ? 'تبديل اللغة' : 'Language selector'}
              className="inline-flex items-center rounded-lg border border-white/20 bg-white/10 p-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectLocale('en')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'en' ? 'bg-white text-[#0A2540]' : 'text-slate-200 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onSelectLocale('ar')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'ar' ? 'bg-white text-[#0A2540]' : 'text-slate-200 hover:text-white'
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#FBBF24]">{copy.blog.eyebrow}</p>
              <h1
                className="mt-2 font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)', lineHeight: 1.12 }}
              >
                {copy.blog.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {isAr
                  ? 'مدونة مخصصة ومحدّثة باستمرار تغطي قانون العمل الكويتي، عقود توريد العمالة للشركات، وإجراءات تأشيرة العمل (مادة 18) للباحثين عن وظائف.'
                  : 'Our dedicated Kuwait manpower journal—regularly updated with employer hiring guides, Kuwait Labor Law updates, and Article 18 visa & career articles.'}
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.blog.searchPlaceholder}
                aria-label={copy.blog.searchPlaceholder}
                className="w-full rounded-lg border border-white/20 bg-white/10 py-3 pr-4 pl-10 text-sm text-white placeholder:text-slate-300 focus:border-[#FBBF24] focus:bg-[#0A2540] focus:outline-none rtl:pr-10 rtl:pl-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="border-b border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Audience Filter */}
          <div
            role="tablist"
            aria-label={isAr ? 'تصفية حسب الجمهور' : 'Filter by reader type'}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            {(
              [
                { id: 'all', label: isAr ? 'الكل' : 'All Readers' },
                { id: 'companies', label: isAr ? 'للشركات' : 'For Companies' },
                { id: 'workers', label: isAr ? 'للتأشيرات والعمل' : 'Visa & Work Seekers' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={audienceFilter === tab.id}
                onClick={() => setAudienceFilter(tab.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  audienceFilter === tab.id
                    ? 'bg-white text-[#0A2540] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Topic Category Filter */}
          <div
            role="tablist"
            aria-label={isAr ? 'تصنيفات المدونة' : 'Filter by topic'}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'All'}
              onClick={() => setCategoryFilter('All')}
              className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === 'All'
                  ? 'bg-white text-[#0A2540] shadow-sm'
                  : 'text-slate-600 hover:text-[#0A2540]'
              }`}
            >
              {copy.blog.allCategories}
            </button>
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={categoryFilter === category}
                onClick={() => setCategoryFilter(category)}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === category
                    ? 'bg-white text-[#0A2540] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {copy.blog.categoryLabels[category]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Feed */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured Latest Article */}
          {featuredArticle && (
            <article className="mb-12 grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A2540] lg:col-span-6 lg:aspect-auto">
                <ResilientImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt[locale]}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#A17A1A]">
                      {isAr ? 'أحدث مقال' : 'Latest Article'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{copy.blog.categoryLabels[featuredArticle.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{audienceLabel(featuredArticle.audience)}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={featuredArticle.publishedDate}>
                      {featuredArticle.displayDate[locale]}
                    </time>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-[#0A2540] sm:text-3xl">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(featuredArticle.slug)}
                      className="text-left transition-colors hover:text-[#A17A1A] rtl:text-right"
                    >
                      {featuredArticle.title[locale]}
                    </button>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {featuredArticle.excerpt[locale]}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <span className="text-xs font-medium text-slate-500">
                    {featuredArticle.author[locale]} · {featuredArticle.readTime[locale]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(featuredArticle.slug)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#133860] whitespace-nowrap shrink-0"
                  >
                    {copy.blog.readArticle}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Articles Grid or Empty State */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-12 text-center">
              <p className="text-sm text-slate-600">{copy.blog.emptyState}</p>
              <button
                type="button"
                onClick={() => {
                  setAudienceFilter('all');
                  setCategoryFilter('All');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133860]"
              >
                {copy.blog.resetFilter}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedArticles.map((post) => (
                  <article
                    key={post.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-slate-300"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A2540]">
                        <ResilientImage
                          src={post.image}
                          alt={post.imageAlt[locale]}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#A17A1A]">
                            {copy.blog.categoryLabels[post.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{audienceLabel(post.audience)}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.publishedDate}>
                            {post.displayDate[locale]}
                          </time>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#0A2540]">
                          <button
                            type="button"
                            onClick={() => onOpenArticle(post.slug)}
                            className="text-left transition-colors hover:text-[#A17A1A] rtl:text-right"
                          >
                            {post.title[locale]}
                          </button>
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {post.excerpt[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-6 py-4 text-xs">
                      <span className="truncate font-medium text-slate-500">
                        {post.readTime[locale]}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(post.slug)}
                        className="inline-flex items-center gap-1 font-semibold text-[#0A2540] transition-colors hover:text-[#A17A1A] whitespace-nowrap shrink-0"
                      >
                        {copy.blog.readArticle}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination Controls (Scales Cleanly as Regular Posts Are Added) */}
              {totalPages > 1 && (
                <nav
                  aria-label={isAr ? 'ترقيم صفحات المدونة' : 'Blog pagination'}
                  className="mt-12 flex items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => {
                      setCurrentPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                  >
                    <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    {isAr ? 'السابق' : 'Previous'}
                  </button>

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      aria-current={pageNum === safePage ? 'page' : undefined}
                      onClick={() => {
                        setCurrentPage(pageNum);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`h-9 min-w-9 rounded-lg px-3 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        pageNum === safePage
                          ? 'bg-[#0A2540] text-white'
                          : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setCurrentPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                  >
                    {isAr ? 'التالي' : 'Next'}
                    <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
