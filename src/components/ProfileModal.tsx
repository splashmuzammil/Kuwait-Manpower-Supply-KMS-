import { useState, type FormEvent } from 'react';
import { X, Download, CheckCircle2 } from 'lucide-react';
import { type Locale, generateCompanyProfileText } from '../data/content';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
}

export function ProfileModal({ isOpen, onClose, locale }: ProfileModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const isAr = locale === 'ar';

  const triggerDownload = (requester: { name: string; email: string; company: string }) => {
    const text = generateCompanyProfileText(requester);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kuwait-Manpower-Supply-KMS-Profile.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!name.trim() || !company.trim() || !emailValid) {
      setError(
        isAr
          ? 'يرجى إدخال الاسم الكامل والبريد الإلكتروني الصحيح واسم الشركة.'
          : 'Please enter your full name, a valid work email, and your organization.'
      );
      return;
    }

    setError('');
    triggerDownload({ name: name.trim(), email: trimmedEmail, company: company.trim() });
    setDownloaded(true);
  };

  const handleClose = () => {
    setDownloaded(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A2E]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-sm p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label={isAr ? 'إغلاق' : 'Close dialog'}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#0A2540] rtl:right-auto rtl:left-4"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium text-[#A17A1A]">
          {isAr ? 'ملف القدرات والاعتمادات' : 'Corporate Dossier · KMS'}
        </p>
        <h3
          id="profile-modal-title"
          className="mt-1.5 text-xl font-bold tracking-tight text-[#0A2540]"
        >
          {isAr
            ? 'تحميل ملف شركة الكويت لتوريد الأيدي العاملة'
            : 'Download KMS Company Profile'}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {isAr
            ? 'أدخل بياناتك لتنزيل ملف القدرات الكامل وقائمة المشاريع وبيانات التواصل التنفيذي.'
            : 'Enter your work details to download our corporate capability statement, ISO credentials, and project roster.'}
        </p>

        {downloaded ? (
          <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div className="text-sm text-emerald-950">
                <p className="font-semibold">
                  {isAr ? 'بدأ تحميل ملف الشركة' : 'Your dossier download has started'}
                </p>
                <p className="mt-1 text-emerald-800">
                  {isAr
                    ? 'إذا لم يبدأ التحميل تلقائياً، يمكنك إعادة التنزيل أدناه.'
                    : 'If the file did not save automatically, click below to download again.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload({
                        name: name.trim(),
                        email: email.trim(),
                        company: company.trim(),
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#133860] whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4" />
                    {isAr ? 'تنزيل مرة أخرى' : 'Download Again'}
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    {isAr ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                {isAr ? 'الاسم الكامل *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isAr ? 'مثال: أحمد الصباح' : 'e.g., Khalid Al-Mutairi'}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                {isAr ? 'البريد الإلكتروني للعمل *' : 'Work Email *'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                {isAr ? 'الشركة أو الجهة *' : 'Company or Authority *'}
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={isAr ? 'اسم المؤسسة أو الشركة' : 'Organization name'}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#0A2540]/15"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#133860] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2540] whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              {isAr ? 'تنزيل ملف الشركة الآن' : 'Download Corporate Profile'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
