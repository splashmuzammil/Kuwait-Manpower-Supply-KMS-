import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  COMPANY_CONTACT,
  CREW_ROLES,
  KUWAIT_ZONES,
  type Locale,
} from '../data/content';

interface CrewBuilderProps {
  locale: Locale;
  onApplyToQuote: (payload: {
    primaryCategoryId: string;
    headcountBucket: string;
    durationLabel: string;
    summaryNote: string;
  }) => void;
}

type ContractDuration = 'Short-Term (Weekly)' | 'Monthly / Project' | 'Long-Term (Annual)';

const DURATION_OPTIONS: { value: ContractDuration; label: Record<Locale, string> }[] = [
  { value: 'Short-Term (Weekly)', label: { en: 'Short-Term (Weekly)', ar: 'قصير الأجل (أسبوعي)' } },
  { value: 'Monthly / Project', label: { en: 'Monthly / Project', ar: 'شهري / مشروع' } },
  { value: 'Long-Term (Annual)', label: { en: 'Annual Managed', ar: 'سنوي مدار' } },
];

export function CrewBuilder({ locale, onApplyToQuote }: CrewBuilderProps) {
  const isAr = locale === 'ar';

  const [counts, setCounts] = useState<Record<string, number>>({
    'general-helper': 6,
    'mason-plasterer': 4,
    'warehouse-loader': 0,
  });
  const [zoneId, setZoneId] = useState<string>('shuwaikh');
  const [duration, setDuration] = useState<ContractDuration>('Monthly / Project');
  const [includeTransport, setIncludeTransport] = useState<boolean>(true);
  const [includeHousing, setIncludeHousing] = useState<boolean>(true);
  const [includePpe, setIncludePpe] = useState<boolean>(true);

  const adjustRole = (roleId: string, delta: number) => {
    setCounts((prev) => {
      const next = Math.max(0, Math.min(200, (prev[roleId] || 0) + delta));
      return { ...prev, [roleId]: next };
    });
  };

  const resetCrew = () => {
    setCounts({});
  };

  const summary = useMemo(() => {
    const activeRoles = CREW_ROLES.filter((role) => (counts[role.id] || 0) > 0).map((role) => ({
      ...role,
      qty: counts[role.id] || 0,
    }));

    const totalWorkers = activeRoles.reduce((sum, item) => sum + item.qty, 0);
    const hasSkilled = activeRoles.some((item) => item.tier === 'skilled');

    let dispatchWindow: Record<Locale, string> = {
      en: '24–48 hours',
      ar: '24–48 ساعة',
    };

    if (totalWorkers === 0) {
      dispatchWindow = { en: 'Select trades', ar: 'اختر التخصصات' };
    } else if (totalWorkers > 60) {
      dispatchWindow = { en: '3–5 business days', ar: '3–5 أيام عمل' };
    } else if (totalWorkers > 25 || (hasSkilled && totalWorkers > 15)) {
      dispatchWindow = { en: '48–72 hours', ar: '48–72 ساعة' };
    }

    const dominantRole = activeRoles.slice().sort((a, b) => b.qty - a.qty)[0];
    const primaryCategoryId = dominantRole ? dominantRole.categoryId : 'construction-labor';

    const headcountBucket =
      totalWorkers <= 10
        ? '1–10 Workers'
        : totalWorkers <= 25
        ? '10–25 Workers'
        : totalWorkers <= 50
        ? '25–50 Workers'
        : '50+ Workers';

    const zoneObj = KUWAIT_ZONES.find((z) => z.id === zoneId) || KUWAIT_ZONES[0];

    const addons: string[] = [];
    if (includeHousing) addons.push('Worker Housing');
    if (includeTransport) addons.push('Daily Site Transport');
    if (includePpe) addons.push('Basic Safety PPE');

    const lineItemsEn = activeRoles.map((r) => `- ${r.qty}x ${r.label.en}`).join('\n');
    const noteText = [
      `Custom Crew Plan (${totalWorkers} Workers total)`,
      `Kuwait Zone: ${zoneObj.label.en}`,
      `Contract: ${duration}`,
      `Included Logistics: ${addons.length ? addons.join(', ') : 'Standard supply only'}`,
      'Trades:',
      lineItemsEn || '- (No specific trade selected yet)',
    ].join('\n');

    return {
      activeRoles,
      totalWorkers,
      dispatchWindow,
      primaryCategoryId,
      headcountBucket,
      zoneLabel: zoneObj.label[locale],
      noteText,
    };
  }, [counts, zoneId, duration, includeHousing, includeTransport, includePpe, locale]);

  const whatsappHref = `https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello Kuwait Manpower Supply (CEO Waqas Chauhdry Office),\n\nI would like a quote for this labor crew:\n${summary.noteText}`
  )}`;

  return (
    <section id="crew-builder" className="border-y border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A17A1A]">
              {isAr ? 'مخطط الطاقم التفاعلي' : 'Interactive Crew & Mobilization Planner'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540] text-balance sm:text-4xl">
              {isAr
                ? 'صمّم فريق العمالة المطلوب واحصل على عرض فوري.'
                : 'Build your exact labor crew in 30 seconds.'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {isAr
                ? 'اختر التخصصات والأعداد والمنطقة وخيارات النقل والسكن لإرسال خطة جاهزة إلى مكتب التعبئة أو الواتساب.'
                : 'Select your trades, headcount, Kuwait work zone, and logistics options to generate an instant crew brief for quote or WhatsApp dispatch.'}
            </p>
          </div>

          {summary.totalWorkers > 0 && (
            <button
              type="button"
              onClick={resetCrew}
              className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-slate-500 transition-colors hover:text-[#0A2540] sm:self-auto whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {isAr ? 'إعادة ضبط الأعداد' : 'Clear counts'}
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Trade Counters & Options */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CREW_ROLES.map((role) => {
                const qty = counts[role.id] || 0;
                return (
                  <div
                    key={role.id}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 transition-colors ${
                      qty > 0
                        ? 'border-[#0A2540] bg-[#F8FAFC]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0A2540]">
                        {role.label[locale]}
                      </p>
                      <p className="text-xs text-slate-500">
                        {role.tier === 'skilled'
                          ? isAr
                            ? 'تخصص مهني مفحوص'
                            : 'Trade-tested skilled'
                          : isAr
                          ? 'عمالة عامة / مساعدة'
                          : 'General / support crew'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => adjustRole(role.id, -1)}
                        disabled={qty === 0}
                        aria-label={`${isAr ? 'تقليل' : 'Decrease'} ${role.label[locale]}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center font-mono text-sm font-semibold text-[#0A2540] tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustRole(role.id, 1)}
                        aria-label={`${isAr ? 'زيادة' : 'Increase'} ${role.label[locale]}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-[#0A2540] bg-[#0A2540] text-white transition-colors hover:bg-[#133860]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Contract & Zone Controls */}
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="builder-zone"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  {isAr ? 'منطقة العمل في الكويت' : 'Kuwait Work Zone'}
                </label>
                <select
                  id="builder-zone"
                  value={zoneId}
                  onChange={(e) => setZoneId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                >
                  {KUWAIT_ZONES.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.label[locale]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                  {isAr ? 'نوع العقد' : 'Contract Type'}
                </span>
                <div className="grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
                  {DURATION_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setDuration(opt.value)}
                      className={`truncate rounded-md px-2 py-2 text-[11px] font-semibold transition-colors ${
                        duration === opt.value
                          ? 'bg-white text-[#0A2540] shadow-sm'
                          : 'text-slate-600 hover:text-[#0A2540]'
                      }`}
                    >
                      {opt.label[locale]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <span className="mb-2 block text-xs font-semibold text-slate-700">
                  {isAr ? 'الخدمات اللوجستية المشمولة' : 'Logistics & Site Inclusions'}
                </span>
                <div className="flex flex-wrap gap-4 text-sm text-slate-700">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeHousing}
                      onChange={(e) => setIncludeHousing(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 accent-[#0A2540]"
                    />
                    <span>{isAr ? 'سكن العمال' : 'Worker Accommodation'}</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeTransport}
                      onChange={(e) => setIncludeTransport(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 accent-[#0A2540]"
                    />
                    <span>{isAr ? 'نقل يومي للموقع' : 'Daily Site Transport'}</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includePpe}
                      onChange={(e) => setIncludePpe(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 accent-[#0A2540]"
                    />
                    <span>{isAr ? 'معدات السلامة (PPE)' : 'Safety PPE Kit'}</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Mobilization Summary */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0A2540] via-[#0F3559] to-[#071A2E] shadow-xl p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#FBBF24]">
                {isAr ? 'ملخص التعبئة المباشر' : 'Live Mobilization Summary'}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-4 border-b border-white/15 pb-6">
                <div>
                  <dt className="text-xs text-slate-300">
                    {isAr ? 'إجمالي العمالة' : 'Total Headcount'}
                  </dt>
                  <dd className="mt-1 font-mono text-3xl font-semibold text-[#FBBF24] tabular-nums">
                    {summary.totalWorkers}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-300">
                    {isAr ? 'وقت التوجيه المتوقع' : 'Est. Dispatch'}
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                    {summary.dispatchWindow[locale]}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2 text-xs text-slate-300">
                <p>
                  <span className="text-slate-400">{isAr ? 'المنطقة:' : 'Zone:'}</span>{' '}
                  <span className="font-semibold text-white">{summary.zoneLabel}</span>
                </p>
                <p>
                  <span className="text-slate-400">{isAr ? 'العقد:' : 'Contract:'}</span>{' '}
                  <span className="font-semibold text-white">
                    {DURATION_OPTIONS.find((d) => d.value === duration)?.label[locale]}
                  </span>
                </p>
              </div>

              {summary.activeRoles.length > 0 ? (
                <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-sm">
                  {summary.activeRoles.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-3">
                      <span className="text-slate-200">{item.label[locale]}</span>
                      <span className="font-mono font-semibold text-[#FBBF24] tabular-nums">
                        ×{item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 border-t border-white/15 pt-5 text-sm text-slate-400">
                  {isAr
                    ? 'استخدم أزرار (+) لاختيار التخصصات المطلوبة لمشروعك.'
                    : 'Use the (+) buttons to add trades and build your custom crew list.'}
                </p>
              )}

              <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
                  <span>
                    {isAr
                      ? 'إقامة مادة 18 سارية ورواتب بنكية نظامية'
                      : 'Active Article 18 residency & managed bank payroll'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
                  <span>
                    {isAr
                      ? 'ضمان استبدال مجاني خلال 24–48 ساعة'
                      : '24–48 hr rapid worker replacement guarantee'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                disabled={summary.totalWorkers === 0}
                onClick={() =>
                  onApplyToQuote({
                    primaryCategoryId: summary.primaryCategoryId,
                    headcountBucket: summary.headcountBucket,
                    durationLabel: duration,
                    summaryNote: summary.noteText,
                  })
                }
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#071A2E] transition-colors hover:bg-[#FCD34D] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
              >
                {isAr ? 'إرسال الخطة إلى نموذج السعر' : 'Pre-Fill Quote Form With This Crew'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                {isAr ? 'إرسال الطاقم فوراً عبر واتساب' : 'Send Crew Plan on WhatsApp'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
