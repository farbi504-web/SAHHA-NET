import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  UserRound,
  ShieldCheck,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { WILAYAS } from '../lib/algeriaLocations';
import {
  PATIENT_FIND_DOCTOR_OPTIONS,
  PATIENT_BOOKING_METHOD_OPTIONS,
  PATIENT_WAITING_DIFFICULTIES,
  CANCELLATION_ISSUES_OPTIONS,
  APPOINTMENT_PREFERENCE_OPTIONS,
  DIGITAL_USAGE_OPTIONS,
  PATIENT_IMPROVEMENTS_OPTIONS,
} from '../lib/surveyOptions';
import {
  CheckboxCard,
  PrivacyNotice,
  RadioCard,
  ScaleSelector,
  StatusPill,
} from '../components/UI';

const TOTAL_STEPS = 4;

interface PatientForm {
  wilaya: string;
  municipality: string;
  find_doctor_method: string[];
  booking_method: string;
  waiting_difficulties: string[];
  cancellation_issues: string;
  appointment_preference: string;
  digital_platform_usage: string;
  remote_queue_interest: number | null;
  verified_profile_interest: number | null;
  desired_improvements: string[];
  suggestions: string;
}

const initialForm: PatientForm = {
  wilaya: '42 - Tipaza',
  municipality: '',
  find_doctor_method: [],
  booking_method: '',
  waiting_difficulties: [],
  cancellation_issues: '',
  appointment_preference: '',
  digital_platform_usage: '',
  remote_queue_interest: null,
  verified_profile_interest: null,
  desired_improvements: [],
  suggestions: '',
};

export default function PatientSurvey() {
  const { lang, isRtl } = useLang();
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<PatientForm>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const selectedWilaya = WILAYAS.find((w) => w.value === form.wilaya);
  const hasMunicipalities = Boolean(selectedWilaya?.municipalities?.length);

  const toggleMulti = (
    field: 'find_doctor_method' | 'waiting_difficulties' | 'desired_improvements',
    value: string
  ) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((v) => v !== value) : [...prev[field], value],
      };
    });
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateStep = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!form.wilaya) e.wilaya = t(lang, 'يرجى اختيار الولاية.', 'Veuillez choisir une wilaya.');
      if (!form.municipality.trim())
        e.municipality = t(lang, 'يرجى تحديد البلدية.', 'Veuillez préciser la commune.');
      if (form.find_doctor_method.length === 0)
        e.find_doctor_method = t(lang, 'يرجى اختيار طريقة واحدة على الأقل.', 'Sélectionnez au moins un moyen.');
    }
    if (s === 2) {
      if (!form.booking_method)
        e.booking_method = t(lang, 'يرجى اختيار كيفية حجز الموعد.', 'Veuillez choisir votre méthode de prise de rendez-vous.');
      if (form.waiting_difficulties.length === 0)
        e.waiting_difficulties = t(lang, 'يرجى اختيار خيار واحد على الأقل.', 'Sélectionnez au moins une réponse.');
      if (!form.cancellation_issues)
        e.cancellation_issues = t(lang, 'يرجى الإجابة على هذا السؤال.', 'Veuillez répondre à cette question.');
    }
    if (s === 3) {
      if (!form.appointment_preference)
        e.appointment_preference = t(lang, 'يرجى اختيار تفضيلك.', 'Veuillez indiquer votre préférence.');
      if (!form.digital_platform_usage)
        e.digital_platform_usage = t(lang, 'يرجى اختيار مستوى الاستخدام.', 'Veuillez indiquer votre expérience.');
      if (form.remote_queue_interest === null)
        e.remote_queue_interest = t(lang, 'يرجى اختيار تقييم من 1 إلى 5.', 'Veuillez choisir une note de 1 à 5.');
      if (form.verified_profile_interest === null)
        e.verified_profile_interest = t(lang, 'يرجى اختيار تقييم من 1 إلى 5.', 'Veuillez choisir une note de 1 à 5.');
    }
    if (s === 4) {
      if (form.desired_improvements.length === 0)
        e.desired_improvements = t(lang, 'يرجى اختيار تحسين واحد على الأقل.', 'Sélectionnez au moins une amélioration.');
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(TOTAL_STEPS, prev + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/patient-survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, language: lang, website: honeypot }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error || t(lang, 'تعذر حفظ الاستبيان حالياً.', 'Impossible d’enregistrer vos réponses.')
        );
      }
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : t(lang, 'حدث خطأ أثناء الإرسال. يرجى المحاولة مجدداً.', 'Erreur lors de l’envoi. Veuillez réessayer.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto rounded-3xl border border-[#D5E2E2] bg-white p-8 sm:p-12 text-center shadow-xs space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#E5F6F3] text-[#102F38] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-[#3FB3A1]" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#102F38]">
              {t(lang, 'شكراً لمشاركتك رأيك!', 'Merci pour votre participation !')}
            </h1>
            <p className="text-sm sm:text-base text-[#48636B] leading-relaxed">
              {t(
                lang,
                'تم تسجيل إجاباتك بشكل مجهول تماماً في قاعدة بيانات البحث. مساهمتك تساعد في تصميم خدمة صحية رقمية أسهل وأكثر وضوحاً.',
                'Vos réponses anonymes ont été enregistrées avec succès. Votre avis aide à imaginer un parcours de soins plus simple.'
              )}
            </p>
          </div>

          <div className="rounded-2xl bg-[#EAF2F2]/70 border border-[#D5E2E2] p-5 text-start space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#102F38]">
              <ShieldCheck className="w-4 h-4 text-[#3FB3A1]" />
              <span>{t(lang, 'إشعار اختياري عند الإطلاق', 'Notification facultative au lancement')}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#48636B] leading-relaxed">
              {t(
                lang,
                'إذا أردت أن نبلغك عند انطلاق المرحلة التجريبية في منطقتك، يمكنك التسجيل في النموذج المستقل والاختياري.',
                'Si vous souhaitez être informé du futur pilote, vous pouvez remplir le formulaire indépendant et facultatif.'
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/pilot?role=patient"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F]"
              >
                {t(lang, 'إبلاغي بالمرحلة التجريبية', 'Être informé du pilote')}
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#D5E2E2] text-[#102F38] text-sm font-medium hover:border-[#102F38]"
              >
                {t(lang, 'العودة للرئيسية', 'Retour à l’accueil')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <div className="py-8 sm:py-16 bg-[#EAF2F2]/35 min-h-[80vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="mb-7 space-y-3">
          <StatusPill label={t(lang, 'استبيان سريع ومجهول • مرضى', 'Étude anonyme • Patients')} />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#102F38] tracking-tight flex items-center gap-2.5">
            <UserRound className="w-7 h-7 text-[#3FB3A1] shrink-0" />
            <span>{t(lang, 'استبيان المرضى والمواطنين', 'Questionnaire patients')}</span>
          </h1>
          <p className="text-sm text-[#48636B]">
            {t(
              lang,
              'مصمم لسهولة الاستخدام من الهاتف. لا نطلب أي اسم، أو رقم هاتف، أو معلومات طبية شخصية.',
              'Pensé pour une saisie rapide sur smartphone. Aucun nom, téléphone ni donnée médicale demandée.'
            )}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#D5E2E2] bg-white p-5 sm:p-7 shadow-xs space-y-7"
        >
          <input aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" />
          {/* Progress */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#48636B] mb-2">
              <span>{t(lang, `الخطوة ${step} من ${TOTAL_STEPS}`, `Étape ${step} sur ${TOTAL_STEPS}`)}</span>
              <span className="font-latin-display text-[#102F38]">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#EAF2F2] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#75D8C8] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {submitError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#102F38]">
                {t(lang, 'الموقع وكيفية البحث عن طبيب', 'Localisation et recherche de médecin')}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                    {t(lang, 'الولاية *', 'Wilaya *')}
                  </label>
                  <select
                    value={form.wilaya}
                    onChange={(e) => {
                      setForm({ ...form, wilaya: e.target.value, municipality: '' });
                      setErrors((p) => ({ ...p, wilaya: '' }));
                    }}
                    className="w-full h-12 rounded-xl border border-[#D5E2E2] bg-white px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                  >
                    {WILAYAS.map((w) => (
                      <option key={w.value} value={w.value}>
                        {t(lang, w.ar, w.fr)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                    {t(lang, 'البلدية *', 'Commune *')}
                  </label>
                  {hasMunicipalities ? (
                    <select
                      value={form.municipality}
                      onChange={(e) => {
                        setForm({ ...form, municipality: e.target.value });
                        setErrors((p) => ({ ...p, municipality: '' }));
                      }}
                      className="w-full h-12 rounded-xl border border-[#D5E2E2] bg-white px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                    >
                      <option value="">{t(lang, 'اختر البلدية', 'Choisir la commune')}</option>
                      {selectedWilaya!.municipalities!.map((m) => (
                        <option key={m.fr} value={m.fr}>
                          {t(lang, m.ar, m.fr)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={form.municipality}
                      onChange={(e) => {
                        setForm({ ...form, municipality: e.target.value });
                        setErrors((p) => ({ ...p, municipality: '' }));
                      }}
                      placeholder={t(lang, 'اكتب اسم البلدية', 'Nom de la commune')}
                      className="w-full h-12 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                    />
                  )}
                  {errors.municipality && (
                    <p className="text-xs text-red-600 mt-1">{errors.municipality}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'كيف تجد طبيباً عادةً؟ (يمكن اختيار أكثر من خيار) *', 'Comment trouvez-vous un médecin habituellement ? *')}
                </label>
                <div className="space-y-2.5">
                  {PATIENT_FIND_DOCTOR_OPTIONS.map((opt) => (
                    <CheckboxCard
                      key={opt.value}
                      checked={form.find_doctor_method.includes(opt.value)}
                      label={t(lang, opt.ar, opt.fr)}
                      onChange={() => toggleMulti('find_doctor_method', opt.value)}
                    />
                  ))}
                </div>
                {errors.find_doctor_method && (
                  <p className="text-xs text-red-600 mt-1">{errors.find_doctor_method}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#102F38]">
                {t(lang, 'حجز المواعيد وتجربة الانتظار', 'Prise de rendez-vous et attente')}
              </h2>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'كيف تحصل على موعد في أغلب الأحيان؟ *', 'Comment obtenez-vous un rendez-vous le plus souvent ? *')}
                </label>
                <div className="space-y-2.5">
                  {PATIENT_BOOKING_METHOD_OPTIONS.map((opt) => (
                    <RadioCard
                      key={opt.value}
                      selected={form.booking_method === opt.value}
                      label={t(lang, opt.ar, opt.fr)}
                      onClick={() => {
                        setForm({ ...form, booking_method: opt.value });
                        setErrors((p) => ({ ...p, booking_method: '' }));
                      }}
                    />
                  ))}
                </div>
                {errors.booking_method && (
                  <p className="text-xs text-red-600 mt-1">{errors.booking_method}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'ما أبرز الصعوبات التي تواجهك أثناء الانتظار؟ *', 'Quelles difficultés rencontrez-vous pendant l’attente ? *')}
                </label>
                <div className="space-y-2.5">
                  {PATIENT_WAITING_DIFFICULTIES.map((opt) => (
                    <CheckboxCard
                      key={opt.value}
                      checked={form.waiting_difficulties.includes(opt.value)}
                      label={t(lang, opt.ar, opt.fr)}
                      onChange={() => toggleMulti('waiting_difficulties', opt.value)}
                    />
                  ))}
                </div>
                {errors.waiting_difficulties && (
                  <p className="text-xs text-red-600 mt-1">{errors.waiting_difficulties}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'هل تواجه تأخيرات أو إلغاءات مفاجئة للمواعيد؟ *', 'Rencontrez-vous des retards ou annulations imprévus ? *')}
                </label>
                <div className="space-y-2.5">
                  {CANCELLATION_ISSUES_OPTIONS.map((opt) => (
                    <RadioCard
                      key={opt.value}
                      selected={form.cancellation_issues === opt.value}
                      label={t(lang, opt.ar, opt.fr)}
                      onClick={() => {
                        setForm({ ...form, cancellation_issues: opt.value });
                        setErrors((p) => ({ ...p, cancellation_issues: '' }));
                      }}
                    />
                  ))}
                </div>
                {errors.cancellation_issues && (
                  <p className="text-xs text-red-600 mt-1">{errors.cancellation_issues}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-7">
              <h2 className="text-lg font-semibold text-[#102F38]">
                {t(lang, 'تفضيلاتك واهتمامك بالخدمات الرقمية', 'Vos préférences numériques')}
              </h2>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'ماذا تفضل عادةً عند زيارة الطبيب؟ *', 'Que préférez-vous habituellement ? *')}
                </label>
                <div className="space-y-2.5">
                  {APPOINTMENT_PREFERENCE_OPTIONS.map((opt) => (
                    <RadioCard
                      key={opt.value}
                      selected={form.appointment_preference === opt.value}
                      label={t(lang, opt.ar, opt.fr)}
                      onClick={() => {
                        setForm({ ...form, appointment_preference: opt.value });
                        setErrors((p) => ({ ...p, appointment_preference: '' }));
                      }}
                    />
                  ))}
                </div>
                {errors.appointment_preference && (
                  <p className="text-xs text-red-600 mt-1">{errors.appointment_preference}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'هل سبق لك استخدام منصة رقمية لحجز مواعيد طبية؟ *', 'Avez-vous déjà utilisé une plateforme numérique de rendez-vous ? *')}
                </label>
                <div className="space-y-2.5">
                  {DIGITAL_USAGE_OPTIONS.map((opt) => (
                    <RadioCard
                      key={opt.value}
                      selected={form.digital_platform_usage === opt.value}
                      label={t(lang, opt.ar, opt.fr)}
                      onClick={() => {
                        setForm({ ...form, digital_platform_usage: opt.value });
                        setErrors((p) => ({ ...p, digital_platform_usage: '' }));
                      }}
                    />
                  ))}
                </div>
                {errors.digital_platform_usage && (
                  <p className="text-xs text-red-600 mt-1">{errors.digital_platform_usage}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-3">
                  {t(
                    lang,
                    'ما مدى اهتمامك بمتابعة ترتيبك في قائمة الانتظار عن بُعد؟ *',
                    'Quel est votre intérêt pour suivre votre position dans la file à distance ? *'
                  )}
                </label>
                <ScaleSelector
                  value={form.remote_queue_interest}
                  onChange={(n) => {
                    setForm({ ...form, remote_queue_interest: n });
                    setErrors((p) => ({ ...p, remote_queue_interest: '' }));
                  }}
                  lowLabel={t(lang, '1 — غير مهتم', '1 — Pas intéressé')}
                  highLabel={t(lang, '5 — مهم جداً', '5 — Très utile')}
                />
                {errors.remote_queue_interest && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.remote_queue_interest}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-3">
                  {t(
                    lang,
                    'ما مدى اهتمامك بملفات أطباء موثقة تتضمن أوقات العمل والتخصصات بدقة؟ *',
                    'Quel est votre intérêt pour des profils médecins vérifiés (horaires, spécialités) ? *'
                  )}
                </label>
                <ScaleSelector
                  value={form.verified_profile_interest}
                  onChange={(n) => {
                    setForm({ ...form, verified_profile_interest: n });
                    setErrors((p) => ({ ...p, verified_profile_interest: '' }));
                  }}
                  lowLabel={t(lang, '1 — غير مهتم', '1 — Pas intéressé')}
                  highLabel={t(lang, '5 — مهم جداً', '5 — Très utile')}
                />
                {errors.verified_profile_interest && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.verified_profile_interest}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#102F38]">
                {t(lang, 'أهم التحسينات التي تتمنى توفرها', 'Améliorations prioritaires')}
              </h2>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(
                    lang,
                    'اختر أكثر التحسينات أهمية بالنسبة لك: *',
                    'Sélectionnez les améliorations les plus importantes pour vous : *'
                  )}
                </label>
                <div className="space-y-2.5">
                  {PATIENT_IMPROVEMENTS_OPTIONS.map((opt) => (
                    <CheckboxCard
                      key={opt.value}
                      checked={form.desired_improvements.includes(opt.value)}
                      label={t(lang, opt.ar, opt.fr)}
                      onChange={() => toggleMulti('desired_improvements', opt.value)}
                    />
                  ))}
                </div>
                {errors.desired_improvements && (
                  <p className="text-xs text-red-600 mt-1">{errors.desired_improvements}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                  {t(lang, 'أي اقتراح إضافي؟ (اختياري)', 'Une suggestion supplémentaire ? (facultatif)')}
                </label>
                <textarea
                  rows={4}
                  maxLength={1500}
                  value={form.suggestions}
                  onChange={(e) => setForm({ ...form, suggestions: e.target.value })}
                  placeholder={t(
                    lang,
                    'يرجى عدم ذكر أي حالات طبية أو تشخيصات أو معلومات شخصية.',
                    'Merci de ne mentionner aucun diagnostic ni donnée de santé personnelle.'
                  )}
                  className="w-full rounded-xl border border-[#D5E2E2] p-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="pt-4 border-t border-[#EAF2F2] flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D5E2E2] bg-white text-sm font-medium text-[#102F38] hover:border-[#102F38]"
              >
                <PrevIcon className="w-4 h-4" />
                {t(lang, 'السابق', 'Précédent')}
              </button>
            ) : (
              <Link to="/feedback" className="text-sm font-medium text-[#657F87] hover:text-[#102F38]">
                {t(lang, 'إلغاء', 'Annuler')}
              </Link>
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F]"
              >
                {t(lang, 'التالي', 'Suivant')}
                <NextIcon className="w-4 h-4 text-[#75D8C8]" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#75D8C8]" />
                    {t(lang, 'جارٍ الإرسال...', 'Envoi...')}
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#75D8C8]" />
                    {t(lang, 'إرسال الإجابات بشكل مجهول', 'Envoyer anonymement')}
                  </>
                )}
              </button>
            )}
          </div>
        </form>

        <div className="mt-6">
          <PrivacyNotice compact />
        </div>
      </div>
    </div>
  );
}
