import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Building2,
  Users,
  ListOrdered,
  Smartphone,
  UserCheck,
  FileLock2,
  BarChart3,
  ArrowLeft,
  ArrowRight,
  Stethoscope,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { ResearchStageNotice, SectionHeading, StatusPill } from '../components/UI';

export default function Doctors() {
  const { lang, isRtl } = useLang();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: CalendarDays,
      title: t(lang, 'إدارة المواعيد الرقمية', 'Gestion numérique des rendez-vous'),
      desc: t(
        lang,
        'جدول زمني منظم يتيح تحديد فترات العمل، والتمييز بين الحالات، وتقليص ضغط الاتصالات الهاتفية.',
        'Un agenda structuré permettant de définir vos créneaux, qualifier les motifs et alléger la charge téléphonique.'
      ),
    },
    {
      icon: Building2,
      title: t(lang, 'إدارة العيادة اليومية', 'Administration du cabinet'),
      desc: t(
        lang,
        'أدوات تشغيلية مبسطة لفريق الاستقبال والسكرتارية لمتابعة الحضور والتعديلات اليومية بسلاسة.',
        'Des outils opérationnels clairs pour le secrétariat afin de suivre arrivées, reports et changements en toute fluidité.'
      ),
    },
    {
      icon: Users,
      title: t(lang, 'إدارة عدة أطباء في عيادة واحدة', 'Gestion multi-médecins'),
      desc: t(
        lang,
        'تنسيق مركزي للجداول والغرف الطبية داخل المراكز والعيادات متعددة التخصصات.',
        'Une coordination centralisée des plannings et salles de consultation pour les cliniques et cabinets de groupe.'
      ),
    },
    {
      icon: ListOrdered,
      title: t(lang, 'إدارة قائمة الانتظار المباشرة', 'Gestion de file d’attente en direct'),
      desc: t(
        lang,
        'لوحة تحكم واضحة تتابع ترتيب المرضى في القاعة مع إمكانية دمج الحضور المباشر والحالات المستعجلة.',
        'Un suivi structuré de l’ordre de passage intégrant sans rendez-vous et urgences selon vos règles.'
      ),
    },
    {
      icon: Smartphone,
      title: t(lang, 'التسجيل عن بُعد في قائمة الانتظار', 'Inscription à distance en file d’attente'),
      desc: t(
        lang,
        'إمكانية تمكين المرضى من حجز دورهم عن بُعد لتفادي الاكتظاظ المبكر في قاعة الانتظار.',
        'Permettre aux patients de rejoindre la file à distance afin d’éviter l’encombrement matinal de la salle d’attente.'
      ),
    },
    {
      icon: UserCheck,
      title: t(lang, 'إدارة بيانات المرضى الإدارية', 'Gestion administrative des patients'),
      desc: t(
        lang,
        'تنظيم سجل المواعيد السابقة والتذكيرات لتقليص نسب الغياب غير المعلن عنه.',
        'Suivi clair de l’historique de rendez-vous et des confirmations afin de réduire les absences non signalées.'
      ),
    },
    {
      icon: FileLock2,
      title: t(lang, 'ملفات طبية رقمية وفق الأطر القانونية', 'Dossiers médicaux numériques encadrés'),
      desc: t(
        lang,
        'إمكانية مستقبلية لإدارة الملفات الطبية الرقمية بما يخضع تماماً للقوانين المعمول بها ومعايير الأمن وحماية المعطيات.',
        'Évolution future envisagée, strictement soumise aux lois applicables, aux exigences de sécurité et à la protection des données.'
      ),
    },
    {
      icon: BarChart3,
      title: t(lang, 'لوحة قيادة تشغيلية للعيادة', 'Tableau de bord opérationnel'),
      desc: t(
        lang,
        'مؤشرات عملية حول أوقات الذروة ومعدلات الحضور والغياب ومتوسط الانتظار لدعم قرارات التنظيم.',
        'Indicateurs utiles sur les pics d’affluence, les taux de présence et les temps d’attente moyens.'
      ),
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#EAF2F2]/55 border-b border-[#D5E2E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <StatusPill
                label={t(lang, 'ميزات مخططة قيد البحث', 'Fonctionnalités planifiées')}
                tone="navy"
              />
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F38] tracking-tight leading-[1.2]">
                {t(
                  lang,
                  'مساحة عمل رقمية مصممة لاحتياجات الأطباء والعيادات',
                  'Un espace de travail numérique pensé pour les médecins et cabinets'
                )}
              </h1>
              <p className="text-base sm:text-lg text-[#48636B] leading-relaxed">
                {t(
                  lang,
                  'ندرس تطوير أدوات عملية تقلل الفوضى الإدارية، وتحسن انسيابية قاعة الانتظار، وتراعي خصوصية الممارسة الطبية في الجزائر.',
                  'Nous concevons des outils concrets pour alléger la charge administrative, fluidifier la salle d’attente et respecter les pratiques médicales locales.'
                )}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/research/doctor"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] transition-colors"
                >
                  <Stethoscope className="w-4 h-4 text-[#75D8C8]" />
                  {t(lang, 'شاركنا رأيك كطبيب', 'Partagez votre avis de médecin')}
                  <ArrowIcon className="w-4 h-4 text-[#75D8C8]" />
                </Link>
                <Link
                  to="/pilot?role=doctor"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#D5E2E2] text-[#102F38] text-sm font-medium hover:border-[#102F38] transition-colors"
                >
                  {t(lang, 'تسجيل اهتمام تجريبي', 'Intérêt pilote')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#D5E2E2] bg-white shadow-sm">
                <div className="w-full h-64 sm:h-80 lg:h-96 flex items-center justify-center bg-[#EAF2F2]">
                  <img src="/images/sahha-net-mark.png" alt="" className="w-32 sm:w-40 h-auto" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ResearchStageNotice>
              <strong className="font-semibold">
                {t(lang, 'تنبيه واضح: ', 'Clarification importante : ')}
              </strong>
              {t(
                lang,
                'جميع الأدوات المعروضة أدناه هي ميزات مخططة ضمن مشروع البحث والتطوير، ولا تمثل برمجيات متاحة أو خدمات طبية مفعلة حالياً.',
                'L’ensemble des outils ci-dessous sont des fonctionnalités planifiées dans le cadre de notre étude et ne constituent pas un service actuellement opérationnel.'
              )}
            </ResearchStageNotice>
          </div>
        </div>
      </section>

      {/* Planned Capabilities Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(lang, 'الأدوات المقترحة', 'Capacités envisagées')}
            title={t(lang, 'ثمانية محاور نعمل على تقييمها مع الممارسين', 'Huit modules évalués avec les praticiens')}
            subtitle={t(
              lang,
              'هدفنا معرفة الأولوية الحقيقية لكل أداة في عيادتك قبل بدء التطوير الهندسي.',
              'Notre objectif est de prioriser chaque fonctionnalité selon les besoins concrets de votre activité.'
            )}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feat, idx) => (
              <div
                key={feat.title}
                className="flex flex-col rounded-2xl border border-[#D5E2E2] bg-white p-6 hover:border-[#75D8C8] transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="w-10 h-10 rounded-xl bg-[#EAF2F2] text-[#102F38] flex items-center justify-center">
                    <feat.icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#E5F6F3] text-[#102F38]">
                    {t(lang, 'مخطط', 'Planifié')} • 0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#102F38] mb-2 leading-snug">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#48636B] leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Doctor CTA */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#102F38] text-white p-8 sm:p-12 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {t(lang, 'خبرتك الميدانية تساعدنا على بناء الأداة الصحيحة', 'Votre expérience terrain guide la conception')}
          </h2>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl mx-auto leading-relaxed">
            {t(
              lang,
              'الاستبيان يستغرق أقل من 5 دقائق، ويمكن إرساله بشكل مجهول تماماً دون الحاجة إلى ذكر الاسم أو اسم العيادة.',
              'Le questionnaire prend moins de 5 minutes et peut être soumis de manière strictement anonyme.'
            )}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/research/doctor"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#75D8C8] text-[#102F38] text-sm font-semibold hover:bg-[#61ccba] transition-colors"
            >
              {t(lang, 'شاركنا رأيك كطبيب', 'Partagez votre avis de médecin')}
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
