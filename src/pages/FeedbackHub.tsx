import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  UserRound,
  MailCheck,
  ArrowLeft,
  ArrowRight,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { PrivacyNotice, SectionHeading, StatusPill } from '../components/UI';

export default function FeedbackHub() {
  const { lang, isRtl } = useLang();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [counts, setCounts] = useState<{ doctorCount: number; patientCount: number } | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setCounts(d))
      .catch(() => {});
  }, []);

  return (
    <div className="py-12 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <StatusPill label={t(lang, 'التحقق من السوق — تيبازة، الجزائر', 'Validation de marché — Tipaza, Algérie')} />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F38] tracking-tight leading-[1.2]">
            {t(lang, 'شارك في تشكيل مستقبل صحة نت', 'Participez à la recherche SAHHA NET')}
          </h1>
          <p className="text-base sm:text-lg text-[#48636B] leading-relaxed">
            {t(
              lang,
              'اختر المسار المناسب لك أدناه. الاستبيانات البحثية مجهولة تماماً ولا تتطلب أي بيانات اتصال.',
              'Choisissez le parcours correspondant à votre profil. Les questionnaires sont anonymes et ne demandent aucune coordonnée.'
            )}
          </p>
        </div>

        {/* Two Anonymous Survey Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border-2 border-[#102F38]/15 hover:border-[#102F38] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-xl bg-[#102F38] text-[#75D8C8] flex items-center justify-center">
                  <Stethoscope className="w-6 h-6" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#48636B] bg-[#EAF2F2] px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  {t(lang, '4–5 دقائق', '4–5 min')}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-[#102F38] mb-2">
                {t(lang, 'استبيان الأطباء والعيادات', 'Questionnaire pour médecins')}
              </h2>
              <p className="text-sm text-[#48636B] leading-relaxed mb-6">
                {t(
                  lang,
                  'موجه للأطباء المستقلين وأصحاب العيادات لدراسة أدوات تنظيم المواعيد، وحالات الغياب، وقوائم الانتظار الرقمية.',
                  'Destiné aux médecins indépendants et cliniques afin d’évaluer l’organisation des rendez-vous, les absences et les files d’attente.'
                )}
              </p>
              {counts && (
                <p className="text-xs text-[#657F87] mb-5">
                  {t(
                    lang,
                    `عدد المشاركات المسجلة حتى الآن: ${counts.doctorCount}`,
                    `Réponses enregistrées à ce jour : ${counts.doctorCount}`
                  )}
                </p>
              )}
            </div>
            <Link
              to="/research/doctor"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] transition-colors"
            >
              {t(lang, 'بدء استبيان الأطباء (مجهول)', 'Démarrer le questionnaire médecin')}
              <ArrowIcon className="w-4 h-4 text-[#75D8C8]" />
            </Link>
          </div>

          <div className="rounded-2xl border-2 border-[#D5E2E2] hover:border-[#3FB3A1] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-xl bg-[#E5F6F3] text-[#102F38] flex items-center justify-center">
                  <UserRound className="w-6 h-6" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#48636B] bg-[#EAF2F2] px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  {t(lang, '2–3 دقائق', '2–3 min')}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-[#102F38] mb-2">
                {t(lang, 'استبيان المرضى والمواطنين', 'Questionnaire pour patients')}
              </h2>
              <p className="text-sm text-[#48636B] leading-relaxed mb-6">
                {t(
                  lang,
                  'موجه للمواطنين لفهم كيف يجدون الطبيب، ويديرون الانتظار، وما التحسينات التي يرونها الأكثر أهمية.',
                  'Destiné aux patients pour comprendre comment ils trouvent un médecin, gèrent l’attente et quelles améliorations comptent le plus.'
                )}
              </p>
              {counts && (
                <p className="text-xs text-[#657F87] mb-5">
                  {t(
                    lang,
                    `عدد المشاركات المسجلة حتى الآن: ${counts.patientCount}`,
                    `Réponses enregistrées à ce jour : ${counts.patientCount}`
                  )}
                </p>
              )}
            </div>
            <Link
              to="/research/patient"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#75D8C8] text-[#102F38] text-sm font-semibold hover:bg-[#5ecbb9] transition-colors"
            >
              {t(lang, 'بدء استبيان المرضى (مجهول)', 'Démarrer le questionnaire patient')}
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Separate Optional Pilot Registration Block */}
        <div className="rounded-2xl border border-[#D5E2E2] bg-[#EAF2F2]/65 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#102F38]">
                <MailCheck className="w-4 h-4 text-[#3FB3A1]" />
                <span>{t(lang, 'نموذج منفصل تماماً عن البحث المجهول', 'Formulaire séparé des réponses anonymes')}</span>
              </div>
              <SectionHeading
                title={t(lang, 'التسجيل الاختياري للمرحلة التجريبية المستقبلية', 'Inscription facultative au futur pilote')}
              />
              <p className="text-sm text-[#48636B] leading-relaxed">
                {t(
                  lang,
                  'إذا رغبت أن يتواصل معك فريق صحة نت عند جاهزية النسخة التجريبية في تيبازة، يمكنك ترك بيانات تواصل اختيارية في نموذج مستقل لا يرتبط بأي إجابة بحثية.',
                  'Si vous souhaitez être contacté lors du lancement pilote à Tipaza, laissez vos coordonnées dans un formulaire indépendant, sans lien avec vos réponses anonymes.'
                )}
              </p>
            </div>
            <Link
              to="/pilot"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#102F38] text-[#102F38] text-sm font-semibold hover:bg-[#102F38] hover:text-white transition-colors shrink-0"
            >
              <ShieldCheck className="w-4 h-4" />
              {t(lang, 'التوجه للتسجيل التجريبي', 'Accéder à l’inscription pilote')}
            </Link>
          </div>
        </div>

        <PrivacyNotice />
      </div>
    </div>
  );
}
