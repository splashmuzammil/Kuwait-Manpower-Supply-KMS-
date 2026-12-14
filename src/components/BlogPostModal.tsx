import { useState } from 'react';
import { X, ArrowUpRight, Check, Share2 } from 'lucide-react';
import { type BlogPost, type Locale, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface BlogPostModalProps {
  post: BlogPost | null;
  locale: Locale;
  onClose: () => void;
  onRequestLabor: (topicTitle: string) => void;
}

export function BlogPostModal({
  post,
  locale,
  onClose,
  onRequestLabor,
}: BlogPostModalProps) {
  const [copied, setCopied] = useState(false);

  if (!post) return null;

  const isAr = locale === 'ar';
  const blogCopy = UI_COPY[locale].blog;

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#blog-${post.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101F]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-article-title"
      onClick={onClose}
    >
      <article
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isAr ? 'إغلاق المقال' : 'Close article'}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-slate-700 shadow-sm transition-colors hover:bg-white hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-[#0B172A] rtl:right-auto rtl:left-4"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B172A]">
          <ResilientImage
            src={post.image}
            alt={post.imageAlt[locale]}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#8F6812]">
              {blogCopy.categoryLabels[post.category]}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedDate}>{post.displayDate[locale]}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime[locale]}</span>
            <span aria-hidden="true">·</span>
            <span>{post.author[locale]}</span>
          </div>

          <h2
            id="blog-article-title"
            className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-[#0B172A] text-balance sm:text-3xl"
          >
            {post.title[locale]}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {post.excerpt[locale]}
          </p>

          <div className="mt-8 space-y-7 border-t border-slate-200 pt-7">
            {post.sections.map((section, idx) => (
              <section key={idx}>
                <h3 className="font-display text-lg font-bold text-[#0B172A]">
                  {section.heading[locale]}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-700 sm:text-[15px]">
                  {section.body[locale]}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
            <h4 className="text-sm font-bold text-[#0B172A]">
              {isAr ? 'أهم النقاط العملية' : 'Key Takeaways for Employers'}
            </h4>
            <ul className="mt-3 space-y-2">
              {post.keyTakeaways[locale].map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6812]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              {copied
                ? isAr
                  ? 'تم نسخ الرابط'
                  : 'Link Copied'
                : isAr
                ? 'نسخ رابط المقال'
                : 'Copy Article Link'}
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onRequestLabor(post.title[locale]);
                  onClose();
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142540] whitespace-nowrap shrink-0"
              >
                {isAr ? 'اطلب العمالة الآن' : 'Request Workers Now'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
