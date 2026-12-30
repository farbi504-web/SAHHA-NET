import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  UserRound,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Clock,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { ResearchStageNotice, SectionHeading, StatusPill } from '../components/UI';

export default function HowItWorks() {
  const { lang, isRtl } = useLang();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [view, setView] = useState<'patient' | 'doctor'>('patient');

  const patientSteps = [
    {
      step: '01',
      title: t(lang, 'البحث عن التخصص والعيادة', 'Rechercher une spécialité'),
      desc: t(
        lang,
        'اختيار الولاية والبلدية والتخصص للاطلاع على الملفات الموثقة وأوقات الاستقبال.',
        'Filtrer par wilaya, commune et spécialité pour consulter des profils vérifiés et horaires clairs.'
      ),
    },
    {
      step: '02',
      title: t(lang, 'اختيار الموعد أو الدور المتاح', 'Choisir un créneau ou la file'),
      desc: t(
        lang,
        'تقديم طلب موعد مسبق أو التسجيل في قائمة الانتظار الرقمية حسب نظام كل عيادة.',
        'Sélectionner un créneau de rendez-vous ou rejoindre la file numérique selon la politique du cabinet.'
      ),
    },
    {
      step: '03',
      title: t(lang, 'متابعة التوقيت والتنبيهات', 'Suivre sa position et les alertes'),
      desc: t(
        lang,
        'مراقبة الترتيب والوقت التقديري من الهاتف وتلقي تنبيه في حال حدوث تأخير أو تعديل.',
        'Suivre son tour estimé à distance et recevoir une notification en cas de retard ou de modification.'
      ),
    },
    {
      step: '04',
      title: t(lang, 'الحضور في الوقت المناسب', 'Se présenter au bon moment'),
      desc: t(
        lang,
        'تقليل مدة الجلوس الطويل داخل القاعة مع تجربة أكثر تنظيماً للمريض والعيادة معاً.',
        'Réduire l’attente inutile sur place pour une visite plus fluide et plus sereine.'
      ),
    },
  ];

  const doctorSteps = [
    {
      step: '01',
      title: t(lang, 'ضبط إعدادات العيادة والجداول', 'Configurer le cabinet et les horaires'),
      desc: t(
        lang,
        'تحديد أيام العمل، ومتوسط مدة الفحص، وسياسة قبول الحضور المباشر أو الحالات المستعجلة.',
        'Définir les plages d’ouverture, les durées moyennes et les règles d’accueil sans rendez-vous.'
      ),
    },
    {
      step: '02',
      title: t(lang, 'تنظيم الطلبات وقائمة الانتظار', 'Organiser les demandes et la file'),
      desc: t(
        lang,
        'استقبال المواعيد المؤكدة وإدماج المرضى الحاضرين في لوحة واحدة واضحة للسكرتارية والطبيب.',
        'Centraliser rendez-vous confirmés et patients présents dans un écran unifié pour l’équipe.'
      ),
    },
    {
      step: '03',
      title: t(lang, 'تحديث فوري لحالة الحصة', 'Mettre à jour le flux en direct'),
      desc: t(
        lang,
        'تحديث ترتيب الانتظار بنقرة بسيطة ليظهر للمرضى عن بُعد وتنخفض المكالمات المتكررة.',
        'Actualiser l’avancement en un clic afin d’informer les patients et réduire les appels répétés.'
      ),
    },
    {
      step: '04',
      title: t(lang, 'مؤشرات تشغيلية واضحة', 'Piloter grâce aux indicateurs'),
      desc: t(
        lang,
        'متابعة نسب الغياب وأوقات الذروة لتحسين توزيع الحصص وتجربة الفريق الطبي.',
        'Suivre les taux de présence et les périodes d’affluence pour optimiser l’organisation.'
      ),
    },
  ];

  const activeSteps = view === 'patient' ? patientSteps : doctorSteps;

  return (
    <div>
      {/* Header */}
      <section className="bg-[#EAF2F2]/55 border-b border-[#D5E2E2] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <StatusPill label={t(lang, 'تصور آلية العمل', 'Concept de fonctionnement')} tone="navy" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F38] tracking-tight max-w-3xl leading-[1.2]">
            {t(
              lang,
              'كيف نخطط لربط المريض والطبيب والعيادة في تجربة واحدة؟',
              'Comment relier patient, médecin et cabinet en un parcours fluide ?'
            )}
          </h1>
          <p className="text-base sm:text-lg text-[#48636B] max-w-2xl leading-relaxed">
            {t(
              lang,
              'يوضح هذا المخطط المسار المقترح للمنصة بعد استكمال مرحلة البحث والتحقق الميداني.',
              'Ce parcours décrit le fonctionnement envisagé de la plateforme à l’issue de la phase d’étude terrain.'
            )}
          </p>
          <ResearchStageNotice />
        </div>
      </section>

      {/* Interactive Flow Switcher */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
            <SectionHeading
              title={t(lang, 'استعرض المسار حسب الدور', 'Explorer le parcours par rôle')}
            />
            <div className="inline-flex rounded-xl border border-[#D5E2E2] bg-[#EAF2F2]/60 p-1 self-start">
              <button
                type="button"
                onClick={() => setView('patient')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  view === 'patient'
                    ? 'bg-white text-[#102F38] shadow-xs'
                    : 'text-[#48636B] hover:text-[#102F38]'
                }`}
              >
                <UserRound className="w-4 h-4" />
                {t(lang, 'مسار المريض', 'Parcours patient')}
              </button>
              <button
                type="button"
                onClick={() => setView('doctor')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  view === 'doctor'
                    ? 'bg-white text-[#102F38] shadow-xs'
                    : 'text-[#48636B] hover:text-[#102F38]'
                }`}
              >
                <Stethoscope className="w-4 h-4" />
                {t(lang, 'مسار الطبيب والعيادة', 'Parcours médecin')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {activeSteps.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-[#D5E2E2] bg-white p-6 flex flex-col"
              >
                <span className="text-3xl font-bold font-latin-display text-[#75D8C8] mb-5">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#102F38] mb-2">{item.title}</h3>
                <p className="text-sm text-[#48636B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 sm:py-20 bg-[#EAF2F2]/55 border-y border-[#D5E2E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(lang, 'مبادئ التصميم', 'Principes directeurs')}
            title={t(lang, 'الأسس التي نلتزم بها منذ اليوم الأول', 'Les engagements fondateurs de SAHHA NET')}
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-6 space-y-3">
              <ShieldCheck className="w-6 h-6 text-[#102F38]" />
              <h3 className="text-base font-semibold text-[#102F38]">
                {t(lang, 'فصل البيانات وحماية الخصوصية', 'Séparation des données')}
              </h3>
              <p className="text-sm text-[#48636B] leading-relaxed">
                {t(
                  lang,
                  'في مرحلة البحث، تبقى الإجابات المجهولة في قواعد بيانات منفصلة عن أي معلومات تواصل اختيارية.',
                  'Pendant l’étude, les réponses anonymes sont stockées indépendamment des coordonnées facultatives.'
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-6 space-y-3">
              <Clock className="w-6 h-6 text-[#102F38]" />
              <h3 className="text-base font-semibold text-[#102F38]">
                {t(lang, 'تقديرات واقعية غير مبالغ فيها', 'Transparence sur l’attente')}
              </h3>
              <p className="text-sm text-[#48636B] leading-relaxed">
                {t(
                  lang,
                  'الحالات الطبية تختلف بطبيعتها، لذلك تُصمم مؤشرات الانتظار كتقديرات مرنة وقابلة للتحديث من العيادة.',
                  'Chaque consultation étant unique, les temps d’attente sont pensés comme des estimations dynamiques.'
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-6 space-y-3">
              <MapPin className="w-6 h-6 text-[#102F38]" />
              <h3 className="text-base font-semibold text-[#102F38]">
                {t(lang, 'ملاءمة محلية من تيبازة إلى العالم', 'Ancrage local, ambition globale')}
              </h3>
              <p className="text-sm text-[#48636B] leading-relaxed">
                {t(
                  lang,
                  'واجهة عربية وفرنسية متكاملة، ومبسطة للعمل السلس على الهواتف وشبكات الإنترنت المتنوعة.',
                  'Une interface arabe et française pensée pour une utilisation fluide sur mobile dans tout contexte.'
                )}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/feedback"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-[#75D8C8]" />
              {t(lang, 'شارك في البحث الآن', 'Participer à la recherche')}
              <ArrowIcon className="w-4 h-4 text-[#75D8C8]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
