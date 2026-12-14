import { X, ArrowUpRight, Check } from 'lucide-react';
import { type Locale, type ProjectItem, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
  onInquireSimilar: (projectTitle: string) => void;
}

export function ProjectDetailModal({
  project,
  locale,
  onClose,
  onInquireSimilar,
}: ProjectDetailModalProps) {
  if (!project) return null;

  const isAr = locale === 'ar';
  const copy = UI_COPY[locale].projects;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101F]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-brief-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isAr ? 'إغلاق' : 'Close project brief'}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-slate-700 shadow-sm transition-colors hover:bg-white hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-[#0B172A] rtl:right-auto rtl:left-4"
        >
          <X className="h-5 w-5" />
        </button>

        {project.image && (
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B172A]">
            <ResilientImage
              src={project.image}
              alt={project.title[locale]}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span
              className={
                project.status === 'Ongoing' ? 'font-semibold text-[#8F6812]' : 'font-semibold text-emerald-700'
              }
            >
              {copy.statusLabels[project.status]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.sectorLabels[project.sector]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <h3
            id="project-brief-title"
            className="mt-2 text-2xl font-bold tracking-tight text-[#0B172A] text-balance"
          >
            {project.title[locale]}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {project.summary[locale]}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-slate-500">
                {isAr ? 'الجهة / العميل' : 'Client Authority'}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0B172A]">
                {project.client[locale]}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">
                {isAr ? 'الموقع' : 'Location'}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0B172A]">
                {project.location[locale]}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">
                {isAr ? 'حجم الكوادر المعبأة' : 'Workforce Deployed'}
              </dt>
              <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#0B172A]">
                {project.workforceDeployed}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-[#0B172A]">
              {isAr ? 'أبرز نطاقات التنفيذ' : 'Scope & Execution Highlights'}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.scopeHighlights[locale].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6812]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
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
                onInquireSimilar(project.title[locale]);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142540] whitespace-nowrap shrink-0"
            >
              {isAr ? 'طلب نطاق عمل مماثل' : 'Inquire About Similar Scope'}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
