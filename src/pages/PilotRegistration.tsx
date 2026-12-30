import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Stethoscope,
  UserRound,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { WILAYAS } from '../lib/algeriaLocations';
import { StatusPill } from '../components/UI';

export default function PilotRegistration() {
  const { lang } = useLang();
  const [params] = useSearchParams();
  const initialRole = params.get('role') === 'patient' ? 'patient' : 'doctor';

  const [role, setRole] = useState<'doctor' | 'patient'>(initialRole);
  const [fullName, setFullName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [wilaya, setWilaya] = useState('42 - Tipaza');
  const [contactInfo, setContactInfo] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!wilaya) nextErrors.wilaya = t(lang, 'يرجى اختيار الولاية.', 'Veuillez choisir une wilaya.');
    if (role === 'doctor' && !contactInfo.trim()) {
      nextErrors.contactInfo = t(
        lang,
        'يرجى إدخال وسيلة تواصل مهنية للتواصل معكم حول المرحلة التجريبية.',
        'Veuillez saisir un moyen de contact professionnel pour le suivi pilote.'
      );
    }
    if (!consent) {
      nextErrors.consent = t(
        lang,
        'يجب الموافقة الصريحة على التواصل المستقبلي بشأن المرحلة التجريبية.',
        'Votre consentement explicite est requis pour ce contact futur.'
      );
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/pilot-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          full_name: fullName,
          clinic_name: role === 'doctor' ? clinicName : '',
          wilaya,
          contact_info: contactInfo,
          consent_communication: consent,
          language: lang,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t(lang, 'تعذر حفظ التسجيل.', 'Impossible d’enregistrer.'));
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : t(lang, 'حدث خطأ أثناء الإرسال.', 'Une erreur est survenue.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-xl mx-auto rounded-3xl border border-[#D5E2E2] bg-white p-8 sm:p-12 text-center shadow-xs space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#E5F6F3] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-[#3FB3A1]" />
          </div>
          <h1 className="text-2xl font-bold text-[#102F38]">
            {t(lang, 'تم تسجيل اهتمامك بنجاح', 'Votre intérêt est bien enregistré')}
          </h1>
          <p className="text-sm text-[#48636B] leading-relaxed">
            {t(
              lang,
              'سنتواصل معك مستقبلاً فقط عند جاهزية المرحلة التجريبية في نطاقك. تبقى هذه البيانات منفصلة تماماً عن أي استبيان مجهول.',
              'Nous vous contacterons uniquement lorsque la phase pilote sera prête. Ces coordonnées restent séparées de toute réponse anonyme.'
            )}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="px-6 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F]"
            >
              {t(lang, 'العودة للرئيسية', 'Retour à l’accueil')}
            </Link>
            <Link
              to="/feedback"
              className="px-5 py-2.5 rounded-xl bg-white border border-[#D5E2E2] text-[#102F38] text-sm font-medium hover:border-[#102F38]"
            >
              {t(lang, 'العودة إلى صفحة البحث', 'Retour à l’étude')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-20 bg-[#EAF2F2]/35 min-h-[80vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="space-y-3">
          <StatusPill label={t(lang, 'اختياري • منفصل عن الاستبيانات', 'Facultatif • Séparé de l’étude')} />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#102F38] tracking-tight">
            {t(lang, 'التسجيل الاختياري للمرحلة التجريبية', 'Inscription facultative au futur pilote')}
          </h1>
          <p className="text-sm text-[#48636B] leading-relaxed">
            {t(
              lang,
              'هذا النموذج اختياري ومستقل تماماً عن إجابات البحث المجهولة. لا نطلب أي وثائق أو معلومات طبية حساسة.',
              'Ce formulaire est totalement facultatif et indépendant des questionnaires anonymes. Aucune donnée de santé n’est collectée.'
            )}
          </p>
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl border border-[#D5E2E2] bg-white">
          <button
            type="button"
            onClick={() => {
              setRole('doctor');
              setErrors({});
            }}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              role === 'doctor'
                ? 'bg-[#102F38] text-white shadow-xs'
                : 'text-[#48636B] hover:bg-[#EAF2F2]/60'
            }`}
          >
            <Stethoscope className={`w-4 h-4 ${role === 'doctor' ? 'text-[#75D8C8]' : ''}`} />
            {t(lang, 'طبيب أو عيادة', 'Médecin / Cabinet')}
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('patient');
              setErrors({});
            }}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              role === 'patient'
                ? 'bg-[#102F38] text-white shadow-xs'
                : 'text-[#48636B] hover:bg-[#EAF2F2]/60'
            }`}
          >
            <UserRound className={`w-4 h-4 ${role === 'patient' ? 'text-[#75D8C8]' : ''}`} />
            {t(lang, 'مريض / مواطن', 'Patient')}
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#D5E2E2] bg-white p-6 sm:p-8 shadow-xs space-y-5"
        >
          <input aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" />
          {submitError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[#102F38] mb-1.5">
              {t(lang, 'الاسم (اختياري)', 'Nom (facultatif)')}
            </label>
            <input
              type="text"
              maxLength={140}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t(
                lang,
                role === 'doctor' ? 'د. ... (اختياري)' : 'الاسم (اختياري)',
                role === 'doctor' ? 'Dr. ... (facultatif)' : 'Votre nom (facultatif)'
              )}
              className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
            />
          </div>

          {role === 'doctor' && (
            <div>
              <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                {t(lang, 'اسم العيادة أو المركز الطبي (اختياري)', 'Nom du cabinet ou clinique (facultatif)')}
              </label>
              <input
                type="text"
                maxLength={160}
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
                placeholder={t(lang, 'اسم العيادة إن وجد', 'Nom du cabinet si applicable')}
                className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[#102F38] mb-1.5">
              {t(lang, 'الولاية *', 'Wilaya *')}
            </label>
            <select
              value={wilaya}
              onChange={(e) => {
                setWilaya(e.target.value);
                setErrors((p) => ({ ...p, wilaya: '' }));
              }}
              className="w-full h-11 rounded-xl border border-[#D5E2E2] bg-white px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
            >
              {WILAYAS.map((w) => (
                <option key={w.value} value={w.value}>
                  {t(lang, w.ar, w.fr)}
                </option>
              ))}
            </select>
            {errors.wilaya && <p className="text-xs text-red-600 mt-1">{errors.wilaya}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#102F38] mb-1.5">
              {role === 'doctor'
                ? t(lang, 'وسيلة التواصل المهنية (بريد إلكتروني أو هاتف) *', 'Contact professionnel (email ou téléphone) *')
                : t(lang, 'البريد الإلكتروني أو الهاتف (اختياري)', 'Email ou téléphone (facultatif)')}
            </label>
            <input
              type="text"
              maxLength={180}
              value={contactInfo}
              onChange={(e) => {
                setContactInfo(e.target.value);
                setErrors((p) => ({ ...p, contactInfo: '' }));
              }}
              placeholder={t(
                lang,
                'بريد إلكتروني أو رقم هاتف للتواصل',
                'Adresse email ou numéro de téléphone'
              )}
              className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
            />
            {errors.contactInfo && (
              <p className="text-xs text-red-600 mt-1">{errors.contactInfo}</p>
            )}
          </div>

          {/* Consent checkbox */}
          <div>
            <button
              type="button"
              onClick={() => {
                setConsent((c) => !c);
                setErrors((p) => ({ ...p, consent: '' }));
              }}
              aria-pressed={consent}
              className={`w-full flex items-start gap-3 p-4 rounded-xl border text-start transition-all ${
                consent
                  ? 'border-[#102F38] bg-[#E5F6F3]/60'
                  : 'border-[#D5E2E2] bg-[#EAF2F2]/30 hover:border-[#75D8C8]'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                  consent
                    ? 'bg-[#102F38] border-[#102F38] text-[#75D8C8]'
                    : 'border-[#9FB6B6] bg-white'
                }`}
              >
                {consent && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
              </span>
              <span className="text-xs sm:text-sm text-[#102F38] leading-relaxed">
                {t(
                  lang,
                  'أوافق صراحةً على استخدام بياناتي المذكورة أعلاه فقط للتواصل المستقبلي حول المرحلة التجريبية لمشروع صحة نت، وأعلم أنه لن تُشارك مع أي طرف ثالث.',
                  'Je consens explicitement à être contacté uniquement au sujet de la future phase pilote de SAHHA NET. Mes coordonnées ne seront jamais cédées à des tiers.'
                )}
              </span>
            </button>
            {errors.consent && <p className="text-xs text-red-600 mt-1.5">{errors.consent}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] disabled:opacity-60 transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#75D8C8]" />
                {t(lang, 'جارٍ الحفظ...', 'Enregistrement...')}
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-[#75D8C8]" />
                {t(lang, 'تأكيد تسجيل الاهتمام التجريبي', 'Confirmer l’inscription pilote')}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
