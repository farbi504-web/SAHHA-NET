import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Stethoscope,
  ShieldCheck,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { WILAYAS } from '../lib/algeriaLocations';
import {
  DOCTOR_SPECIALTIES,
  APPOINTMENT_ORG_OPTIONS,
  CURRENT_TOOLS_OPTIONS,
  DOCTOR_DIFFICULTIES_OPTIONS,
  MISSED_FREQ_OPTIONS,
  WALKIN_POLICY_OPTIONS,
  DASHBOARD_TOOLS_OPTIONS,
} from '../lib/surveyOptions';
import {
  CheckboxCard,
  PrivacyNotice,
  RadioCard,
  ScaleSelector,
  StatusPill,
} from '../components/UI';

const TOTAL_STEPS = 4;

interface DoctorForm {
  wilaya: string;
  municipality: string;
  specialty: string;
  practice_type: 'independent' | 'clinic' | '';
  appointment_org: string;
  current_tools: string[];
  difficulties: string[];
  missed_appointments_freq: string;
  accepts_walkins: string;
  queue_mgmt_interest: number | null;
  remote_queue_interest: number | null;
  important_dashboard_tools: string[];
  pilot_willingness: 'yes' | 'maybe' | 'no' | '';
  suggestions: string;
}

const initialForm: DoctorForm = {
  wilaya: '42 - Tipaza',
  municipality: '',
  specialty: '',
  practice_type: '',
  appointment_org: '',
  current_tools: [],
  difficulties: [],
  missed_appointments_freq: '',
  accepts_walkins: '',
  queue_mgmt_interest: null,
  remote_queue_interest: null,
  important_dashboard_tools: [],
  pilot_willingness: '',
  suggestions: '',
};

export default function DoctorSurvey() {
  const { lang, isRtl } = useLang();
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<DoctorForm>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const selectedWilaya = WILAYAS.find((w) => w.value === form.wilaya);
  const hasMunicipalities = Boolean(selectedWilaya?.municipalities?.length);

  const toggleMulti = (field: 'current_tools' | 'difficulties' | 'important_dashboard_tools', value: string) => {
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
      if (!form.specialty) e.specialty = t(lang, 'يرجى اختيار التخصص الطبي.', 'Veuillez choisir une spécialité.');
      if (!form.practice_type)
        e.practice_type = t(lang, 'يرجى تحديد نمط الممارسة.', 'Veuillez indiquer votre type d’exercice.');
    }
    if (s === 2) {
      if (!form.appointment_org)
        e.appointment_org = t(lang, 'يرجى اختيار طريقة التنظيم الحالية.', 'Veuillez sélectionner votre organisation actuelle.');
      if (form.difficulties.length === 0)
        e.difficulties = t(lang, 'يرجى اختيار صعوبة واحدة على الأقل.', 'Sélectionnez au moins une difficulté.');
      if (!form.missed_appointments_freq)
        e.missed_appointments_freq = t(lang, 'يرجى تقدير تكرار الغياب.', 'Veuillez estimer la fréquence des absences.');
    }
    if (s === 3) {
      if (!form.accepts_walkins)
        e.accepts_walkins = t(lang, 'يرجى تحديد سياسة الحضور المباشر.', 'Veuillez indiquer votre accueil sans rendez-vous.');
      if (form.queue_mgmt_interest === null)
        e.queue_mgmt_interest = t(lang, 'يرجى اختيار تقييم من 1 إلى 5.', 'Veuillez choisir une note de 1 à 5.');
      if (form.remote_queue_interest === null)
        e.remote_queue_interest = t(lang, 'يرجى اختيار تقييم من 1 إلى 5.', 'Veuillez choisir une note de 1 à 5.');
    }
    if (s === 4) {
      if (form.important_dashboard_tools.length === 0)
        e.important_dashboard_tools = t(lang, 'يرجى اختيار أداة واحدة على الأقل.', 'Sélectionnez au moins un outil important.');
      if (!form.pilot_willingness)
        e.pilot_willingness = t(lang, 'يرجى تحديد مدى استعدادك.', 'Veuillez indiquer votre intérêt pour un pilote.');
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
      const res = await fetch('/api/doctor-survey', {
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
              {t(lang, 'شكراً لمشاركتك القيمة دكتور!', 'Merci pour votre précieuse contribution !')}
            </h1>
            <p className="text-sm sm:text-base text-[#48636B] leading-relaxed">
              {t(
                lang,
                'تم حفظ إجاباتك البحثية بنجاح وبشكل مجهول تماماً في قاعدة بيانات الدراسة دون أي ربط ببيانات شخصية.',
                'Vos réponses anonymes ont bien été enregistrées dans notre base d’étude, sans aucune donnée personnelle associée.'
              )}
            </p>
          </div>

          <div className="rounded-2xl bg-[#EAF2F2]/70 border border-[#D5E2E2] p-5 text-start space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#102F38]">
              <ShieldCheck className="w-4 h-4 text-[#3FB3A1]" />
              <span>{t(lang, 'خطوة اختيارية ومنفصلة', 'Étape facultative et indépendante')}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#48636B] leading-relaxed">
              {t(
                lang,
                'إذا كنت مهتماً بتلقي تواصل مستقبلي حول المرحلة التجريبية، يمكنك الانتقال إلى نموذج التسجيل الاختياري المنفصل.',
                'Si vous souhaitez être contacté pour un futur pilote, vous pouvez remplir le formulaire indépendant ci-dessous.'
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/pilot?role=doctor"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F]"
              >
                {t(lang, 'التسجيل الاختياري في التجربة', 'Inscription pilote facultative')}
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
    <div className="py-10 sm:py-16 bg-[#EAF2F2]/35 min-h-[80vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Top Heading */}
        <div className="mb-8 space-y-3">
          <div className="flex items-center gap-2.5">
            <StatusPill label={t(lang, 'استبيان بحثي مجهول • أطباء', 'Étude anonyme • Médecins')} tone="navy" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#102F38] tracking-tight flex items-center gap-2.5">
            <Stethoscope className="w-7 h-7 text-[#3FB3A1] shrink-0" />
            <span>{t(lang, 'استبيان الأطباء والعيادات', 'Questionnaire médecins & cabinets')}</span>
          </h1>
          <p className="text-sm text-[#48636B]">
            {t(
              lang,
              'لا يُطلب منك ذكر اسمك أو رقم هاتفك. جميع الإجابات تُستخدم فقط لتحليل الاحتياجات وتصميم المنصة.',
              'Aucun nom ni numéro de téléphone requis. Vos réponses servent uniquement à concevoir une plateforme adaptée.'
            )}
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#D5E2E2] bg-white p-5 sm:p-8 shadow-xs space-y-7"
        >
          <input aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" />
          {/* Progress Indicator */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#48636B] mb-2">
              <span>
                {t(lang, `الخطوة ${step} من ${TOTAL_STEPS}`, `Étape ${step} sur ${TOTAL_STEPS}`)}
              </span>
              <span className="font-latin-display text-[#102F38]">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#EAF2F2] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#102F38] transition-all duration-300"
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
                {t(lang, 'الموقع والتخصص ونمط الممارسة', 'Localisation, spécialité et exercice')}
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
                    {t(lang, 'البلدية *', 'Commune *')}
                  </label>
                  {hasMunicipalities ? (
                    <select
                      value={form.municipality}
                      onChange={(e) => {
                        setForm({ ...form, municipality: e.target.value });
                        setErrors((p) => ({ ...p, municipality: '' }));
                      }}
                      className="w-full h-11 rounded-xl border border-[#D5E2E2] bg-white px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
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
                      className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                    />
                  )}
                  {errors.municipality && (
                    <p className="text-xs text-red-600 mt-1">{errors.municipality}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                  {t(lang, 'التخصص الطبي *', 'Spécialité médicale *')}
                </label>
                <select
                  value={form.specialty}
                  onChange={(e) => {
                    setForm({ ...form, specialty: e.target.value });
                    setErrors((p) => ({ ...p, specialty: '' }));
                  }}
                  className="w-full h-11 rounded-xl border border-[#D5E2E2] bg-white px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                >
                  <option value="">{t(lang, 'اختر التخصص', 'Sélectionner la spécialité')}</option>
                  {DOCTOR_SPECIALTIES.map((sp) => (
                    <option key={sp.value} value={sp.value}>
                      {t(lang, sp.ar, sp.fr)}
                    </option>
                  ))}
                </select>
                {errors.specialty && <p className="text-xs text-red-600 mt-1">{errors.specialty}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2.5">
                  {t(lang, 'طبيعة النشاط *', 'Type de structure *')}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <RadioCard
                    selected={form.practice_type === 'independent'}
                    label={t(lang, 'طبيب مستقل', 'Médecin indépendant')}
                    description={t(lang, 'عيادة فردية خاصة', 'Cabinet individuel')}
                    onClick={() => {
                      setForm({ ...form, practice_type: 'independent' });
                      setErrors((p) => ({ ...p, practice_type: '' }));
                    }}
                  />
                  <RadioCard
                    selected={form.practice_type === 'clinic'}
                    label={t(lang, 'عيادة أو مركز متعدد الأطباء', 'Clinique / Cabinet de groupe')}
                    description={t(lang, 'يضم طبيبين أو أكثر أو طاقم استقبال', 'Plusieurs praticiens ou équipe d’accueil')}
                    onClick={() => {
                      setForm({ ...form, practice_type: 'clinic' });
                      setErrors((p) => ({ ...p, practice_type: '' }));
                    }}
                  />
                </div>
                {errors.practice_type && (
                  <p className="text-xs text-red-600 mt-1">{errors.practice_type}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#102F38]">
                {t(lang, 'تنظيم المواعيد الحالي والتحديات', 'Organisation actuelle et difficultés')}
              </h2>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'كيف تنظم المواعيد حالياً؟ *', 'Comment organisez-vous les rendez-vous actuellement ? *')}
                </label>
                <div className="space-y-2.5">
                  {APPOINTMENT_ORG_OPTIONS.map((opt) => (
                    <RadioCard
                      key={opt.value}
                      selected={form.appointment_org === opt.value}
                      label={t(lang, opt.ar, opt.fr)}
                      onClick={() => {
                        setForm({ ...form, appointment_org: opt.value });
                        setErrors((p) => ({ ...p, appointment_org: '' }));
                      }}
                    />
                  ))}
                </div>
                {errors.appointment_org && (
                  <p className="text-xs text-red-600 mt-1">{errors.appointment_org}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(
                    lang,
                    'ما الأدوات المستخدمة حالياً لإدارة المواعيد؟ (يمكن اختيار أكثر من خيار)',
                    'Quels outils utilisez-vous actuellement ? (Choix multiples)'
                  )}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CURRENT_TOOLS_OPTIONS.map((opt) => (
                    <CheckboxCard
                      key={opt.value}
                      checked={form.current_tools.includes(opt.value)}
                      label={t(lang, opt.ar, opt.fr)}
                      onChange={() => toggleMulti('current_tools', opt.value)}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(
                    lang,
                    'ما أبرز الصعوبات التي تواجهكم في إدارة العيادة؟ *',
                    'Quelles sont vos principales difficultés de gestion ? *'
                  )}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DOCTOR_DIFFICULTIES_OPTIONS.map((opt) => (
                    <CheckboxCard
                      key={opt.value}
                      checked={form.difficulties.includes(opt.value)}
                      label={t(lang, opt.ar, opt.fr)}
                      onChange={() => toggleMulti('difficulties', opt.value)}
                    />
                  ))}
                </div>
                {errors.difficulties && (
                  <p className="text-xs text-red-600 mt-1">{errors.difficulties}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'ما مدى تكرار غياب المرضى عن مواعيدهم؟ *', 'À quelle fréquence observez-vous des absences ? *')}
                </label>
                <select
                  value={form.missed_appointments_freq}
                  onChange={(e) => {
                    setForm({ ...form, missed_appointments_freq: e.target.value });
                    setErrors((p) => ({ ...p, missed_appointments_freq: '' }));
                  }}
                  className="w-full h-11 rounded-xl border border-[#D5E2E2] bg-white px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                >
                  <option value="">{t(lang, 'اختر إجابة', 'Sélectionner une option')}</option>
                  {MISSED_FREQ_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {t(lang, opt.ar, opt.fr)}
                    </option>
                  ))}
                </select>
                {errors.missed_appointments_freq && (
                  <p className="text-xs text-red-600 mt-1">{errors.missed_appointments_freq}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-7">
              <h2 className="text-lg font-semibold text-[#102F38]">
                {t(lang, 'سياسة الانتظار والاهتمام بالحلول الرقمية', 'Accueil et intérêt numérique')}
              </h2>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(lang, 'هل تقبلون المرضى بالحضور المباشر دون موعد؟ *', 'Acceptez-vous les patients sans rendez-vous ? *')}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {WALKIN_POLICY_OPTIONS.map((opt) => (
                    <RadioCard
                      key={opt.value}
                      selected={form.accepts_walkins === opt.value}
                      label={t(lang, opt.ar, opt.fr)}
                      onClick={() => {
                        setForm({ ...form, accepts_walkins: opt.value });
                        setErrors((p) => ({ ...p, accepts_walkins: '' }));
                      }}
                    />
                  ))}
                </div>
                {errors.accepts_walkins && (
                  <p className="text-xs text-red-600 mt-1">{errors.accepts_walkins}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-3">
                  {t(
                    lang,
                    'ما مدى اهتمامك بنظام رقمي لإدارة قائمة الانتظار داخل العيادة؟ *',
                    'Quel est votre intérêt pour une gestion numérique de la file d’attente ? *'
                  )}
                </label>
                <ScaleSelector
                  value={form.queue_mgmt_interest}
                  onChange={(n) => {
                    setForm({ ...form, queue_mgmt_interest: n });
                    setErrors((p) => ({ ...p, queue_mgmt_interest: '' }));
                  }}
                  lowLabel={t(lang, '1 — غير مهتم', '1 — Pas intéressé')}
                  highLabel={t(lang, '5 — مهتم جداً', '5 — Très intéressé')}
                />
                {errors.queue_mgmt_interest && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.queue_mgmt_interest}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-3">
                  {t(
                    lang,
                    'ما مدى اهتمامك بإتاحة التسجيل عن بُعد في قائمة الانتظار للمرضى؟ *',
                    'Quel est votre intérêt pour l’inscription à distance en file d’attente ? *'
                  )}
                </label>
                <ScaleSelector
                  value={form.remote_queue_interest}
                  onChange={(n) => {
                    setForm({ ...form, remote_queue_interest: n });
                    setErrors((p) => ({ ...p, remote_queue_interest: '' }));
                  }}
                  lowLabel={t(lang, '1 — غير مهتم', '1 — Pas intéressé')}
                  highLabel={t(lang, '5 — مهتم جداً', '5 — Très intéressé')}
                />
                {errors.remote_queue_interest && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.remote_queue_interest}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#102F38]">
                {t(lang, 'أولويات لوحة التحكم والمقترحات', 'Outils prioritaires et suggestions')}
              </h2>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(
                    lang,
                    'ما أهم الأدوات التي ترغب في توفرها ضمن لوحة تحكم العيادة؟ *',
                    'Quels sont les outils les plus importants dans un tableau de bord ? *'
                  )}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DASHBOARD_TOOLS_OPTIONS.map((opt) => (
                    <CheckboxCard
                      key={opt.value}
                      checked={form.important_dashboard_tools.includes(opt.value)}
                      label={t(lang, opt.ar, opt.fr)}
                      onChange={() => toggleMulti('important_dashboard_tools', opt.value)}
                    />
                  ))}
                </div>
                {errors.important_dashboard_tools && (
                  <p className="text-xs text-red-600 mt-1">{errors.important_dashboard_tools}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-2">
                  {t(
                    lang,
                    'هل ترغب في اختبار نسخة تجريبية مستقبلية من صحة نت؟ *',
                    'Seriez-vous disposé à tester un futur pilote SAHHA NET ? *'
                  )}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <RadioCard
                    selected={form.pilot_willingness === 'yes'}
                    label={t(lang, 'نعم، مهتم', 'Oui, intéressé')}
                    onClick={() => {
                      setForm({ ...form, pilot_willingness: 'yes' });
                      setErrors((p) => ({ ...p, pilot_willingness: '' }));
                    }}
                  />
                  <RadioCard
                    selected={form.pilot_willingness === 'maybe'}
                    label={t(lang, 'ربما لاحقاً', 'Peut-être plus tard')}
                    onClick={() => {
                      setForm({ ...form, pilot_willingness: 'maybe' });
                      setErrors((p) => ({ ...p, pilot_willingness: '' }));
                    }}
                  />
                  <RadioCard
                    selected={form.pilot_willingness === 'no'}
                    label={t(lang, 'لا في الوقت الحالي', 'Pas pour le moment')}
                    onClick={() => {
                      setForm({ ...form, pilot_willingness: 'no' });
                      setErrors((p) => ({ ...p, pilot_willingness: '' }));
                    }}
                  />
                </div>
                {errors.pilot_willingness && (
                  <p className="text-xs text-red-600 mt-1">{errors.pilot_willingness}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                  {t(lang, 'مقترحات أو ملاحظات إضافية (اختياري)', 'Suggestions complémentaires (facultatif)')}
                </label>
                <textarea
                  rows={4}
                  maxLength={1500}
                  value={form.suggestions}
                  onChange={(e) => setForm({ ...form, suggestions: e.target.value })}
                  placeholder={t(
                    lang,
                    'يرجى عدم إدخال أي بيانات مرضى أو معلومات شخصية حساسة.',
                    'Merci de ne saisir aucune donnée médicale ni information personnelle sensible.'
                  )}
                  className="w-full rounded-xl border border-[#D5E2E2] p-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="pt-4 border-t border-[#EAF2F2] flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D5E2E2] bg-white text-sm font-medium text-[#102F38] hover:border-[#102F38] transition-colors"
              >
                <PrevIcon className="w-4 h-4" />
                {t(lang, 'السابق', 'Précédent')}
              </button>
            ) : (
              <Link
                to="/feedback"
                className="text-sm font-medium text-[#657F87] hover:text-[#102F38]"
              >
                {t(lang, 'إلغاء', 'Annuler')}
              </Link>
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] transition-colors"
              >
                {t(lang, 'التالي', 'Suivant')}
                <NextIcon className="w-4 h-4 text-[#75D8C8]" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] disabled:opacity-60 transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#75D8C8]" />
                    {t(lang, 'جارٍ الإرسال...', 'Envoi en cours...')}
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#75D8C8]" />
                    {t(lang, 'إرسال الاستبيان بشكل مجهول', 'Envoyer de façon anonyme')}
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
