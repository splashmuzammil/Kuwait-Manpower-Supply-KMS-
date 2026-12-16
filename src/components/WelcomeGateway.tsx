import { ArrowUpRight, Building2, UserCheck } from 'lucide-react';
import { IMAGES, UI_COPY, type Locale } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface WelcomeGatewayProps {
  locale: Locale;
  onSelectLocale: (locale: Locale) => void;
  onSelectPortal: (portal: 'companies' | 'workers') => void;
}

export function WelcomeGateway({
  locale,
  onSelectLocale,
  onSelectPortal,
}: WelcomeGatewayProps) {
  const isAr = locale === 'ar';
  const copy = UI_COPY[locale];

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0A2540] text-white">
      {/* Minimal Top Bar Overlay: Brand Wordmark + EN/AR Toggle Only */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <span className="pointer-events-auto font-display text-base font-extrabold tracking-tight text-white drop-shadow-sm whitespace-nowrap shrink-0 sm:text-lg">
            {copy.brand}
          </span>

          <div
            role="group"
            aria-label={isAr ? 'تبديل اللغة' : 'Language selector'}
            className="pointer-events-auto inline-flex items-center rounded-lg border border-white/20 bg-[#0A2540]/80 p-0.5 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => onSelectLocale('en')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                locale === 'en'
                  ? 'bg-white text-[#0A2540]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onSelectLocale('ar')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                locale === 'ar'
                  ? 'bg-white text-[#0A2540]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              العربية
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport 2-Option Split Gateway (Nothing Else on Screen) */}
      <main
        aria-label={isAr ? 'اختر بوابة الدخول' : 'Choose your visitor portal'}
        className="grid flex-1 grid-cols-1 divide-y divide-white/15 lg:grid-cols-2 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse"
      >
        {/* Option 1: For Companies & Businesses */}
        <button
          type="button"
          onClick={() => onSelectPortal('companies')}
          className="group relative flex min-h-[50vh] w-full flex-col justify-end overflow-hidden p-8 text-left transition-colors focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-amber-400 sm:p-12 lg:min-h-screen lg:p-16 rtl:text-right"
        >
          <div className="absolute inset-0">
            <ResilientImage
              src={IMAGES.hero}
              alt={
                isAr
                  ? 'عمالة بناء ومقاولات للشركات في الكويت'
                  : 'Construction and skilled manpower teams for Kuwait companies'
              }
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071A2E]/96 via-[#0A2540]/78 to-[#0A2540]/55 transition-opacity duration-300 group-hover:opacity-90"
            />
          </div>

          <div className="relative z-10 max-w-lg pt-16">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-amber-300 backdrop-blur-sm transition-colors duration-200 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-[#0A2540]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>

            <p className="mt-6 font-mono text-xs font-semibold text-amber-300 tabular-nums">
              {isAr
                ? '01 · للشركات والمقاولين والأعمال'
                : '01 · For Companies & Businesses'}
            </p>

            <h1
              className="mt-2 font-display font-extrabold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', lineHeight: 1.14 }}
            >
              {isAr
                ? 'توريد عمالة وشراكة أعمال في الكويت'
                : 'Hire Labor & Business Partnership'}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {isAr
                ? 'عمالة بناء ومستودعات ونظافة وفنيون بعقود مرنة مع إقامة مادة 18 وسكن ونقل.'
                : 'Skilled trades, construction, warehouse, and cleaning crews on flexible Kuwait contracts.'}
            </p>

            <span className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-[#0A2540] whitespace-nowrap">
              <span>
                {isAr ? 'الدخول لبوابة الشركات' : 'Enter Companies Portal'}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </button>

        {/* Option 2: For Visa & Work Seekers */}
        <button
          type="button"
          onClick={() => onSelectPortal('workers')}
          className="group relative flex min-h-[50vh] w-full flex-col justify-end overflow-hidden p-8 text-left transition-colors focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-amber-400 sm:p-12 lg:min-h-screen lg:p-16 rtl:text-right"
        >
          <div className="absolute inset-0">
            <ResilientImage
              src={IMAGES.engineers}
              alt={
                isAr
                  ? 'كوادر فنية وعمال يبحثون عن تأشيرات عمل في الكويت'
                  : 'Skilled manpower and technicians applying for Kuwait work visas'
              }
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071A2E]/96 via-[#0A2540]/78 to-[#0A2540]/55 transition-opacity duration-300 group-hover:opacity-90"
            />
          </div>

          <div className="relative z-10 max-w-lg pt-16">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-amber-300 backdrop-blur-sm transition-colors duration-200 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-[#0A2540]">
              <UserCheck className="h-5 w-5" aria-hidden="true" />
            </div>

            <p className="mt-6 font-mono text-xs font-semibold text-amber-300 tabular-nums">
              {isAr
                ? '02 · للعمال وطالبي التأشيرة والوظائف'
                : '02 · For Visa & Work Seekers'}
            </p>

            <h2
              className="mt-2 font-display font-extrabold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', lineHeight: 1.14 }}
            >
              {isAr
                ? 'تأشيرة عمل في الكويت أو التقديم كعمالة'
                : 'Kuwait Work Visa & Manpower Jobs'}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {isAr
                ? 'تقدّم لإقامة مادة 18 وتحويل الإقامة داخل الكويت والوظائف المتاحة برواتب منتظمة وسكن.'
                : 'Apply for legal Article 18 work visas, local Kuwait transfers, and open trade positions.'}
            </p>

            <span className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-[#0A2540] whitespace-nowrap">
              <span>
                {isAr ? 'الدخول لبوابة التأشيرات والعمل' : 'Enter Visa & Jobs Portal'}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </button>
      </main>
    </div>
  );
}
