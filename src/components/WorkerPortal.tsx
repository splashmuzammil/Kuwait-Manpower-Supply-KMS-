import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_CONTACT, type Locale } from '../data/content';
import {
  DOCUMENT_CHECKLIST,
  OPEN_ROLES,
  VISA_STEPS,
  type RoleGroup,
} from '../data/workerContent';

interface WorkerPortalProps {
  locale: Locale;
}

interface CandidateFormState {
  fullName: string;
  phone: string;
  nationality: string;
  currentStatus: string;
  role: string;
  experience: string;
  availability: string;
  notes: string;
}

const INITIAL_CANDIDATE_FORM: CandidateFormState = {
  fullName: '',
  phone: '',
  nationality: '',
  currentStatus: 'Inside Kuwait – Article 18 Transfer',
  role: OPEN_ROLES[0].title.en,
  experience: '2–5 Years',
  availability: 'Immediate',
  notes: '',
};

const ROLE_GROUPS: ('All' | RoleGroup)[] = [
  'All',
  'Construction',
  'Logistics',
  'MEP',
  'Cleaning',
];

const GROUP_LABELS: Record<'All' | RoleGroup, Record<Locale, string>> = {
  All: { en: 'All Openings', ar: 'جميع الوظائف' },
  Construction: { en: 'Construction', ar: 'البناء والإنشاءات' },
  Logistics: { en: 'Warehouse & Logistics', ar: 'المستودعات واللوجستيات' },
  MEP: { en: 'MEP & Technical', ar: 'الكهرباء والتكييف (MEP)' },
  Cleaning: { en: 'Cleaning & Hospitality', ar: 'النظافة والضيافة' },
};

const VISA_TRACK_LABELS: Record<string, Record<Locale, string>> = {
  Both: { en: 'Local Transfer or New Visa', ar: 'تحويل داخلي أو تأشيرة جديدة' },
  'Local Transfer': { en: 'Kuwait Transfer (Art. 18)', ar: 'تحويل داخلي بالكويت (مادة 18)' },
  'New Visa': { en: 'New Work Visa (Art. 18)', ar: 'تأشيرة عمل جديدة (مادة 18)' },
};

export function WorkerPortal({ locale }: WorkerPortalProps) {
  const isAr = locale === 'ar';

  const [roleGroup, setRoleGroup] = useState<'All' | RoleGroup>('All');
  const [roleSearch, setRoleSearch] = useState('');
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({
    'doc-passport': true,
    'doc-cv-experience': true,
  });

  const [form, setForm] = useState<CandidateFormState>(INITIAL_CANDIDATE_FORM);
  const [formError, setFormError] = useState('');
  const [submittedApp, setSubmittedApp] = useState<{
    appId: string;
    whatsappMessage: string;
  } | null>(null);

  const filteredRoles = useMemo(() => {
    const query = roleSearch.trim().toLowerCase();
    return OPEN_ROLES.filter((item) => {
      const matchesGroup = roleGroup === 'All' || item.group === roleGroup;
      if (!matchesGroup) return false;
      if (!query) return true;
      const haystack = [
        item.title.en,
        item.title.ar,
        item.location.en,
        item.location.ar,
        item.group,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [roleGroup, roleSearch]);

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const readinessSummary = useMemo(() => {
    const hasPassport = Boolean(checkedDocs['doc-passport']);
    const hasCivilId = Boolean(checkedDocs['doc-civil-id']);
    const hasMedical = Boolean(checkedDocs['doc-medical-pcc']);
    const count = Object.values(checkedDocs).filter(Boolean).length;

    if (hasPassport && hasCivilId) {
      return {
        count,
        status: isAr
          ? 'جاهز لإجراءات التحويل السريع داخل الكويت (مادة 18)'
          : 'Ready for Fast-Track Kuwait Local Transfer (Article 18)',
      };
    }
    if (hasPassport && hasMedical) {
      return {
        count,
        status: isAr
          ? 'جاهز لتقييم تأشيرة العمل الجديدة من خارج الكويت'
          : 'Ready for New Overseas Kuwait Work Visa Review',
      };
    }
    return {
      count,
      status: isAr
        ? 'أكمل المستندات الأساسية (جواز السفر + البطاقة المدنية أو جاهزية الفحص الطبي)'
        : 'Select passport + Civil ID (in Kuwait) or medical readiness (overseas) to fast-track',
    };
  }, [checkedDocs, isAr]);

  const applyForRole = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, role: roleTitle }));
    setSubmittedApp(null);
    const el = document.getElementById('apply');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    const phoneOk = form.phone.replace(/[^\d]/g, '').length >= 7;

    if (!form.fullName.trim() || !phoneOk || !form.nationality.trim()) {
      setFormError(
        isAr
          ? 'يرجى إدخال الاسم الكامل، رقم الواتساب/الهاتف الصحيح، والجنسية.'
          : 'Please enter your full name, a valid phone/WhatsApp number, and your nationality.'
      );
      return;
    }

    setFormError('');
    const appId = `KMS-APP-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const whatsappMessage = [
      `Kuwait Manpower Supply – Job & Visa Application (${appId})`,
      `Full Name: ${form.fullName.trim()}`,
      `WhatsApp / Phone: ${form.phone.trim()}`,
      `Nationality: ${form.nationality.trim()}`,
      `Current Status: ${form.currentStatus}`,
      `Applying For: ${form.role}`,
      `Experience: ${form.experience}`,
      `Availability: ${form.availability}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedApp({ appId, whatsappMessage });
  };

  return (
    <>
      {/* Open Manpower Roles & Visa Openings */}
      <section id="open-roles" className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#A17A1A]">
                {isAr ? 'الوظائف المتاحة والتأشيرات النشطة' : 'Open Trades & Kuwait Visa Roles'}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540] text-balance sm:text-4xl">
                {isAr
                  ? 'اختر تخصصك وتقدّم للعمل في الكويت.'
                  : 'Apply directly for active Kuwait manpower roles.'}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {isAr
                  ? 'نستقبل طلبات التحويل الداخلي في الكويت (مادة 18) وطلبات تأشيرات العمل الجديدة للكوادر الماهرة والعمالة العامة.'
                  : 'We accept both Kuwait local residency transfers (Article 18) and overseas work visa applications across construction, logistics, MEP, and cleaning.'}
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto"
                aria-hidden="true"
              />
              <input
                type="search"
                value={roleSearch}
                onChange={(e) => setRoleSearch(e.target.value)}
                placeholder={isAr ? 'ابحث عن مهنة أو منطقة...' : 'Search trade or area...'}
                aria-label={isAr ? 'ابحث عن مهنة أو منطقة' : 'Search trade or area'}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15 rtl:pr-10 rtl:pl-4"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label={isAr ? 'تصفية الوظائف' : 'Filter job openings'}
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            {ROLE_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={roleGroup === group}
                onClick={() => setRoleGroup(group)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  roleGroup === group
                    ? 'bg-white text-[#0A2540] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {GROUP_LABELS[group][locale]}
              </button>
            ))}
          </div>

          {filteredRoles.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm p-10 text-center">
              <p className="text-sm text-slate-600">
                {isAr
                  ? 'لا توجد وظائف مطابقة لبحثك. يمكنك التقديم مباشرة عبر النموذج أدناه.'
                  : 'No openings match your search. You can still submit a general manpower application below.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRoleGroup('All');
                  setRoleSearch('');
                }}
                className="mt-4 rounded-lg bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white hover:bg-[#133860]"
              >
                {isAr ? 'عرض جميع الوظائف' : 'Show all openings'}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredRoles.map((role) => (
                <article
                  key={role.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-sm p-6 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#A17A1A]">
                        {VISA_TRACK_LABELS[role.visaTrack][locale]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location[locale]}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-[#0A2540]">
                      {role.title[locale]}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-slate-600">
                      {role.contractType[locale]} <span aria-hidden="true">·</span>{' '}
                      <span className="text-emerald-700">{role.benefits[locale]}</span>
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {role.requirements[locale].map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#A17A1A]"
                            aria-hidden="true"
                          />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => applyForRole(role.title.en)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] transition-colors hover:text-[#A17A1A] whitespace-nowrap"
                    >
                      {isAr ? 'التقديم على هذه الوظيفة' : 'Apply for this role'}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Visa Process & Interactive Document Readiness Checklist */}
      <section id="visa-process" className="border-y border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A17A1A]">
              {isAr ? 'إجراءات التأشيرة والانضمام' : 'Kuwait Visa & Onboarding Process'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540] text-balance sm:text-4xl">
              {isAr
                ? 'خطوات واضحة للعمل القانوني في الكويت (مادة 18).'
                : 'Clear steps from application to Kuwait placement.'}
            </h2>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 border-b border-slate-200 pb-16 sm:grid-cols-2 lg:grid-cols-4">
            {VISA_STEPS.map((step) => (
              <li key={step.number} className="space-y-2">
                <span className="font-mono text-sm font-semibold text-[#A17A1A] tabular-nums">
                  {step.number}.
                </span>
                <h3 className="font-display text-base font-bold text-[#0A2540]">
                  {step.title[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{step.body[locale]}</p>
              </li>
            ))}
          </ol>

          {/* Interactive Document Checklist + Official Welfare Notice */}
          <div id="requirements" className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#0A2540]">
                  {isAr ? 'فحص جاهزية مستندات التأشيرة' : 'Visa & Transfer Document Checklist'}
                </h3>
                <span className="font-mono text-xs font-semibold text-[#A17A1A] tabular-nums">
                  {readinessSummary.count}/{DOCUMENT_CHECKLIST.length}{' '}
                  {isAr ? 'مكتمل' : 'checked'}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {isAr
                  ? 'حدد المستندات المتوفرة لديك لمعرفة مسار التقديم الأنسب.'
                  : 'Check off the documents you currently have ready to see your fastest application path.'}
              </p>

              <div className="mt-5 space-y-3">
                {DOCUMENT_CHECKLIST.map((doc) => (
                  <label
                    key={doc.id}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 transition-colors hover:border-slate-300"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedDocs[doc.id])}
                      onChange={() => toggleDoc(doc.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#0A2540]"
                    />
                    <span>{doc.label[locale]}</span>
                  </label>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#0A2540]">
                {readinessSummary.status}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0A2540] via-[#0F3559] to-[#071A2E] shadow-xl p-6 text-white sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#FBBF24]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span>
                    {isAr ? 'ضمان التوظيف الرسمي ورعاية العمال' : 'Official Recruitment & Welfare'}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {isAr
                    ? 'تقديم مباشر وآمن مع شركة الكويت لتوريد الأيدي العاملة'
                    : 'Direct, transparent hiring with KMS Kuwait'}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                    <span>
                      {isAr
                        ? 'رواتب شهرية منتظمة عبر التحويل البنكي وفق قانون العمل الكويتي'
                        : 'On-time monthly bank salary transfers under Kuwait Labor Law'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                    <span>
                      {isAr
                        ? 'سكن عمال مكيف ونقل يومي من وإلى موقع العمل'
                        : 'Air-conditioned staff accommodation & daily site transport'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                    <span>
                      {isAr
                        ? 'الالتزام الكامل بقرار حظر العمل الصيفي وتوفير معدات السلامة'
                        : 'Full summer midday heat-ban compliance & safety PPE'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                    <span>
                      {isAr
                        ? 'أرقام التواصل الرسمية فقط: الكويت ‎+965 4102 8255 · باكستان (يزمان، بهاولبور) ‎+92 321 7573714'
                        : 'Verify all offers only via official lines: Kuwait +965 4102 8255 · Pakistan (Yazman, Bahawalpur) +92 321 7573714'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5">
                <a
                  href="#apply"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FBBF24] px-5 py-3 text-sm font-bold text-[#071A2E] transition-colors hover:bg-[#FCD34D] whitespace-nowrap"
                >
                  {isAr ? 'ابدأ التقديم الآن' : 'Proceed to Application Form'}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Worker & Visa Application Form */}
      <section id="apply" className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-sm font-semibold text-[#A17A1A]">
                  {isAr ? 'تقديم طلب عمل أو تأشيرة' : 'Apply as Manpower / Work Visa'}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540] text-balance">
                  {isAr
                    ? 'سجّل بياناتك للعمل في الكويت.'
                    : 'Submit your worker & visa application.'}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {isAr
                    ? 'أدخل بياناتك وتخصصك أدناه، ثم أرسل ملخص الطلب مع صورة البطاقة المدنية أو جواز السفر عبر الواتساب لتسريع المراجعة.'
                    : 'Fill in your trade details below, then send your structured summary and CV or Civil ID directly to our recruitment desk on WhatsApp.'}
                </p>
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                <p className="font-semibold text-[#0A2540]">
                  {isAr ? 'مكتب الكويت الرئيسي – KMS' : 'Kuwait Recruitment & Visa Desk'}
                </p>
                <p className="text-slate-600">
                  {COMPANY_CONTACT.ceoName[locale]} · {COMPANY_CONTACT.ceoTitle[locale]}
                </p>
                <p className="text-slate-600">
                  {isAr ? 'واتساب الكويت:' : 'Kuwait WhatsApp:'}{' '}
                  <a
                    href={COMPANY_CONTACT.phoneHref}
                    dir="ltr"
                    className="font-mono font-semibold text-[#0A2540] underline decoration-[#C59B27] underline-offset-4 hover:text-[#A17A1A]"
                  >
                    {COMPANY_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="text-xs text-slate-500">
                  {isAr
                    ? 'الأحد – الخميس: 7:00 ص – 3:00 م · السبت: 8:30 ص – 12:30 م'
                    : 'Sun–Thu: 7:00 AM – 3:00 PM · Sat: 8:30 AM – 12:30 PM (Kuwait Time)'}
                </p>
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
                <p className="font-semibold text-[#0A2540]">
                  {COMPANY_CONTACT.pakistanOffice.title[locale]}
                </p>
                <p className="text-slate-600">
                  {COMPANY_CONTACT.pakistanOffice.address[locale]}
                </p>
                <p className="text-slate-600">
                  {isAr ? 'اتصال / واتساب باكستان:' : 'Pakistan Call / WhatsApp:'}{' '}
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
                {isAr ? 'نموذج التقديم للعمل والتأشيرة' : 'Candidate & Visa Application Form'}
              </h3>

              {submittedApp ? (
                <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-mono text-xs font-semibold text-emerald-800">
                        {submittedApp.appId}
                      </p>
                      <h4 className="mt-1 text-base font-bold text-emerald-950">
                        {isAr ? 'تم تسجيل طلبك بنجاح' : 'Application Logged With KMS Recruitment'}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-emerald-900">
                        {isAr
                          ? 'اضغط أدناه لإرسال ملخص طلبك مباشرة إلى مكتب الكويت أو مكتب باكستان (يزمان، بهاولبور) عبر الواتساب مع إرفاق السيرة الذاتية أو جواز السفر / البطاقة المدنية.'
                          : 'Send your application summary directly via WhatsApp to our Kuwait Desk or Pakistan Office (Yazman, Bahawalpur) and attach your CV, passport copy, or Kuwait Civil ID.'}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={`https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                            submittedApp.whatsappMessage
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133860] whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="h-4 w-4 text-[#FBBF24]" />
                          {isAr ? 'واتساب مكتب الكويت' : 'WhatsApp Kuwait Desk'}
                        </a>
                        <a
                          href={`https://wa.me/${COMPANY_CONTACT.pakistanOffice.whatsappNumber}?text=${encodeURIComponent(
                            submittedApp.whatsappMessage
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-[#0A2540] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A2540] hover:bg-slate-50 whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="h-4 w-4 text-[#A17A1A]" />
                          {isAr ? 'واتساب مكتب باكستان' : 'WhatsApp Pakistan Office'}
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setForm(INITIAL_CANDIDATE_FORM);
                            setSubmittedApp(null);
                          }}
                          className="rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0"
                        >
                          {isAr ? 'تقديم طلب آخر' : 'Submit another application'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cand-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                      </label>
                      <input
                        id="cand-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder={isAr ? 'الاسم كما في جواز السفر' : 'Full name as on passport'}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cand-phone"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {isAr ? 'رقم الواتساب / الهاتف *' : 'WhatsApp / Phone Number *'}
                      </label>
                      <input
                        id="cand-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+965 / +92 / +91 ..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cand-nationality"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {isAr ? 'الجنسية *' : 'Nationality *'}
                      </label>
                      <input
                        id="cand-nationality"
                        type="text"
                        required
                        value={form.nationality}
                        onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                        placeholder={isAr ? 'مثال: باكستاني، هندي، مصري...' : 'e.g., Pakistan, India, Nepal, Egypt'}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cand-status"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {isAr ? 'الوضع الحالي والتأشيرة' : 'Current Location & Visa Status'}
                      </label>
                      <select
                        id="cand-status"
                        value={form.currentStatus}
                        onChange={(e) => setForm({ ...form, currentStatus: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                      >
                        <option value="Inside Kuwait – Article 18 Transfer">
                          {isAr
                            ? 'داخل الكويت – تحويل إقامة مادة 18'
                            : 'Inside Kuwait – Article 18 Transfer'}
                        </option>
                        <option value="Outside Kuwait – Need New Work Visa">
                          {isAr
                            ? 'خارج الكويت – أحتاج تأشيرة عمل جديدة'
                            : 'Outside Kuwait – Need New Work Visa'}
                        </option>
                        <option value="Inside Kuwait – Other / Seeking Sponsorship">
                          {isAr
                            ? 'داخل الكويت – أبحث عن كفالة عمل'
                            : 'Inside Kuwait – Seeking Sponsorship'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-1">
                      <label
                        htmlFor="cand-role"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {isAr ? 'التخصص المطلوب' : 'Trade / Job Role'}
                      </label>
                      <select
                        id="cand-role"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                      >
                        {OPEN_ROLES.map((r) => (
                          <option key={r.id} value={r.title.en}>
                            {r.title[locale]}
                          </option>
                        ))}
                        <option value="Other Skilled / General Role">
                          {isAr ? 'تخصص مهني أو عام آخر' : 'Other Skilled / General Role'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cand-exp"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {isAr ? 'سنوات الخبرة' : 'Experience'}
                      </label>
                      <select
                        id="cand-exp"
                        value={form.experience}
                        onChange={(e) => setForm({ ...form, experience: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                      >
                        <option value="0–2 Years">{isAr ? '0 – 2 سنة' : '0–2 Years'}</option>
                        <option value="2–5 Years">{isAr ? '2 – 5 سنوات' : '2–5 Years'}</option>
                        <option value="5+ Years">{isAr ? 'أكثر من 5 سنوات' : '5+ Years'}</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cand-avail"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        {isAr ? 'توقيت المباشرة' : 'Availability'}
                      </label>
                      <select
                        id="cand-avail"
                        value={form.availability}
                        onChange={(e) => setForm({ ...form, availability: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
                      >
                        <option value="Immediate">{isAr ? 'فوراً' : 'Immediate'}</option>
                        <option value="Within 2 Weeks">{isAr ? 'خلال أسبوعين' : 'Within 2 Weeks'}</option>
                        <option value="Within 1 Month">{isAr ? 'خلال شهر' : 'Within 1 Month'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cand-notes"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      {isAr ? 'ملاحظات إضافية (رخصة قيادة، خبرة خليجية...)' : 'Additional Skills or License Details'}
                    </label>
                    <textarea
                      id="cand-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder={
                        isAr
                          ? 'مثال: خبرة 4 سنوات في أعمال الكهرباء، أحمل رخصة قيادة كويتية...'
                          : 'Example: 4 years GCC experience, valid Kuwait forklift license, passport valid until 2029...'
                      }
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
                    {isAr ? 'تقديم طلب العمل والتأشيرة' : 'Submit Manpower & Visa Application'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
