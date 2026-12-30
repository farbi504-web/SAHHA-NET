import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Stethoscope,
  UserRound,
  ArrowLeft,
  ArrowRight,
  Clock,
  CalendarCheck2,
  Building2,
  ShieldCheck,
  MapPin,
  ClipboardList,
  Layers,
  Activity,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import ConnectedEcosystem from '../components/ConnectedEcosystem';
import { SectionHeading, StatusPill, PrivacyNotice } from '../components/UI';

interface Stats {
  doctorCount: number;
  patientCount: number;
  tipazaCount: number;
}

export default function Home() {
  const { lang, isRtl } = useLang();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [stats, setStats] = useState<Stats | null>(null);
  const [statsError, setStatsError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/stats')
      .then((res) => {
        if (!res.ok) throw new Error('stats failed');
        return res.json();
      })
      .then((data) => {
        if (active) setStats(data);
      })
      .catch(() => {
        if (active) setStatsError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const pillars = [
    {
      icon: CalendarCheck2,
      title: t(lang, 'تنظيم أوضح للمواعيد', 'Organisation des rendez-vous'),
      desc: t(
        lang,
        'تقليل الاعتماد على السجلات الورقية وتقليص ضغط الاتصالات الهاتفية اليومية.',
        'Réduire la dépendance aux registres papier et la surcharge d’appels téléphoniques.'
      ),
    },
    {
      icon: Clock,
      title: t(lang, 'رؤية واقعية للانتظار', 'Visibilité sur l’attente'),
      desc: t(
        lang,
        'تصميم قوائم انتظار رقمية تساعد المريض والعيادة على تنظيم التوقيت وتخفيف الاكتظاظ.',
        'Des files d’attente numériques pensées pour réduire l’incertitude et l’encombrement.'
      ),
    },
    {
      icon: Building2,
      title: t(lang, 'مهيأة للطبيب والعيادة', 'Adaptée aux cabinets'),
      desc: t(
        lang,
        'سواء لممارس مستقل أو عيادة تضم عدة أطباء وفريق استقبال.',
        'Conçue autant pour le praticien indépendant que pour les cabinets multi-médecins.'
      ),
    },
    {
      icon: ShieldCheck,
      title: t(lang, 'الخصوصية والامتثال أولاً', 'Confidentialité dès la conception'),
      desc: t(
        lang,
        'أي تطوير مستقبلي للملفات الطبية سيخضع للمتطلبات القانونية ومعايير الأمن المعتمدة.',
        'Toute évolution future liée aux dossiers médicaux respectera strictement le cadre légal et sécuritaire.'
      ),
    },
  ];

  const roadmap = [
    {
      phase: t(lang, 'المرحلة 01 — حالياً', 'Phase 01 — En cours'),
      title: t(lang, 'البحث والتحقق الميداني', 'Recherche et validation terrain'),
      place: t(lang, 'ولاية تيبازة، الجزائر', 'Wilaya de Tipaza, Algérie'),
      desc: t(
        lang,
        'جمع احتياجات الأطباء والعيادات والمرضى لبناء منتج يعكس واقع الممارسة اليومية.',
        'Recueillir les besoins réels des médecins et patients pour bâtir une solution ancrée dans le quotidien.'
      ),
      active: true,
    },
    {
      phase: t(lang, 'المرحلة 02 — لاحقاً', 'Phase 02 — À venir'),
      title: t(lang, 'الإطلاق التجريبي المحدود', 'Pilote contrôlé'),
      place: t(lang, 'عيادات مختارة في تيبازة', 'Cabinets pilotes à Tipaza'),
      desc: t(
        lang,
        'اختبار المواعيد وقوائم الانتظار الرقمية مع مجموعة صغيرة من العيادات الشريكة.',
        'Tester la gestion de file et de rendez-vous avec un groupe restreint de cabinets partenaires.'
      ),
      active: false,
    },
    {
      phase: t(lang, 'المرحلة 03 — الرؤية', 'Phase 03 — Vision'),
      title: t(lang, 'التوسع الوطني والدولي', 'Expansion nationale et internationale'),
      place: t(lang, 'الجزائر ثم أسواق إقليمية', 'Algérie puis international'),
      desc: t(
        lang,
        'توسيع البنية التقنية تدريجياً لتغطية ولايات الجزائر والانفتاح على أسواق أخرى.',
        'Déployer progressivement l’infrastructure vers d’autres wilayas et à l’international.'
      ),
      active: false,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#EAF2F2] bg-gradient-to-b from-[#EAF2F2]/55 via-white to-white">
        <div className="absolute inset-0 subtle-grid-bg opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusPill
                  label={t(lang, 'مرحلة البحث والتطوير', 'En recherche & développement')}
                  tone="mint"
                />
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#48636B]">
                  <MapPin className="w-3.5 h-3.5 text-[#3FB3A1]" />
                  {t(lang, 'تيبازة، الجزائر', 'Tipaza, Algérie')}
                </span>
              </div>

              <div className="space-y-3">
                <p
                  dir="ltr"
                  className="text-sm font-semibold tracking-wider text-[#3FB3A1] font-latin-display uppercase w-fit"
                >
                  Healthcare. Connected.
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#102F38] tracking-tight leading-[1.18]">
                  {t(lang, 'الرعاية الصحية أقرب إليك.', 'La santé, plus proche de vous.')}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#48636B] leading-relaxed max-w-xl">
                {t(
                  lang,
                  'نعمل على تطوير تجربة رقمية تربط المرضى بالأطباء والعيادات، وتسهل تنظيم المواعيد والانتظار.',
                  'Nous développons une expérience numérique qui relie les patients aux médecins et aux cabinets, et simplifie l’organisation des rendez-vous et de l’attente.'
                )}
              </p>

              {/* Prominent Entry Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <Link
                  to="/doctors"
                  className="group flex items-center justify-between gap-3 p-4 rounded-xl bg-[#102F38] text-white border border-[#102F38] hover:bg-[#1B434F] transition-all shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Stethoscope className="w-5 h-5 text-[#75D8C8]" />
                    </span>
                    <div className="text-start">
                      <span className="block text-sm font-semibold">
                        {t(lang, 'أنا طبيب', 'Je suis médecin')}
                      </span>
                      <span className="block text-xs text-white/70">
                        {t(lang, 'اكتشف رؤية العيادات', 'Voir la vision cabinet')}
                      </span>
                    </div>
                  </div>
                  <ArrowIcon
                    className={`w-4 h-4 text-[#75D8C8] transition-transform ${
                      isRtl ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
                    }`}
                  />
                </Link>

                <Link
                  to="/patients"
                  className="group flex items-center justify-between gap-3 p-4 rounded-xl bg-white text-[#102F38] border border-[#D5E2E2] hover:border-[#102F38] hover:bg-[#EAF2F2]/40 transition-all shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-[#E5F6F3] flex items-center justify-center shrink-0">
                      <UserRound className="w-5 h-5 text-[#102F38]" />
                    </span>
                    <div className="text-start">
                      <span className="block text-sm font-semibold">
                        {t(lang, 'أنا مريض', 'Je suis patient')}
                      </span>
                      <span className="block text-xs text-[#657F87]">
                        {t(lang, 'اكتشف الميزات المخططة', 'Découvrir l’expérience')}
                      </span>
                    </div>
                  </div>
                  <ArrowIcon
                    className={`w-4 h-4 text-[#102F38] transition-transform ${
                      isRtl ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
                    }`}
                  />
                </Link>
              </div>

              <p className="text-xs text-[#657F87] leading-relaxed pt-1">
                {t(
                  lang,
                  'ملاحظة: هذه المنصة حالياً في مرحلة دراسة السوق والتحقق من الاحتياجات؛ لا يتم حجز مواعيد طبية أو تقديم استشارات من خلالها الآن.',
                  'Note : ce site est actuellement dédié à l’étude de marché et à la validation des besoins ; aucun rendez-vous ni service médical n’y est actif.'
                )}
              </p>
            </motion.div>

            {/* Connected Healthcare Ecosystem Diagram */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <ConnectedEcosystem />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Research Participation Strip (real DB counts) */}
      <section className="border-b border-[#EAF2F2] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-md">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#3FB3A1] mb-1.5">
                <Activity className="w-4 h-4" />
                <span>{t(lang, 'مشاركة البحث الميداني المباشرة', 'Participation à l’étude en direct')}</span>
              </div>
              <p className="text-sm text-[#48636B] leading-relaxed">
                {t(
                  lang,
                  'أرقام فعلية ومحدثة لإجمالي الاستبيانات المجهولة المسجلة في قاعدة بيانات المشروع.',
                  'Données réelles et actualisées des questionnaires anonymes enregistrés dans notre base d’étude.'
                )}
              </p>
            </div>

            {statsError ? (
              <p className="text-xs text-[#657F87]">
                {t(lang, 'تعذر تحميل الإحصائيات اللحظية حالياً.', 'Statistiques temporairement indisponibles.')}
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-4 sm:gap-8">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#102F38] font-latin-display">
                    {stats ? stats.doctorCount : '—'}
                  </p>
                  <p className="text-xs text-[#657F87] mt-1">
                    {t(lang, 'ردود الأطباء', 'Retours médecins')}
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#102F38] font-latin-display">
                    {stats ? stats.patientCount : '—'}
                  </p>
                  <p className="text-xs text-[#657F87] mt-1">
                    {t(lang, 'ردود المرضى', 'Retours patients')}
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#102F38] font-latin-display">
                    {stats ? stats.tipazaCount : '—'}
                  </p>
                  <p className="text-xs text-[#657F87] mt-1">
                    {t(lang, 'مشاركات من تيبازة', 'Réponses à Tipaza')}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why We Are Starting with Research */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(lang, 'رؤيتنا الصحية', 'Notre approche')}
            title={t(
              lang,
              'نبني الحل انطلاقاً من واقع العيادات والمرضى في الجزائر',
              'Construire à partir des réalités des cabinets et des patients'
            )}
            subtitle={t(
              lang,
              'قبل إطلاق أي منتج تقني، نستمع إلى الأطباء وموظفي الاستقبال والمرضى لتحديد الصعوبات الفعلية في الحجز والانتظار.',
              'Avant de déployer un outil numérique, nous écoutons praticiens, équipes d’accueil et patients afin d’identifier les véritables points de friction.'
            )}
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#D5E2E2] bg-white p-6 hover:border-[#75D8C8] transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#EAF2F2] text-[#102F38] flex items-center justify-center mb-5">
                  <item.icon className="w-5 h-5" />
                </span>
                <h3 className="text-base font-semibold text-[#102F38] mb-2">{item.title}</h3>
                <p className="text-sm text-[#48636B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Survey Spotlight */}
      <section className="py-16 sm:py-24 bg-[#EAF2F2]/60 border-y border-[#D5E2E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(lang, 'التحقق من السوق', 'Validation de marché')}
            title={t(
              lang,
              'صوتك يحدد أولويات المرحلة القادمة',
              'Votre avis façonne les priorités du projet'
            )}
            subtitle={t(
              lang,
              'استبيانان منفصلان وسريعان — يمكن المشاركة فيهما بشكل مجهول تماماً دون إدخال أي بيانات شخصية.',
              'Deux questionnaires distincts et rapides — entièrement accessibles de manière anonyme, sans coordonnées obligatoires.'
            )}
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Doctor Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#D5E2E2] bg-white p-7 sm:p-8 shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-12 h-12 rounded-xl bg-[#102F38] text-[#75D8C8] flex items-center justify-center">
                    <Stethoscope className="w-6 h-6" />
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#EAF2F2] text-[#48636B]">
                    {t(lang, '4–5 دقائق', '4–5 min')}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#102F38] mb-2">
                  {t(lang, 'استبيان الأطباء والعيادات', 'Questionnaire médecins & cabinets')}
                </h3>
                <p className="text-sm text-[#48636B] leading-relaxed mb-6">
                  {t(
                    lang,
                    'شاركنا طريقة تنظيم المواعيد الحالية، وتحديات الغياب وقاعات الانتظار، وأكثر أدوات الإدارة التي تهم عيادتك.',
                    'Partagez votre organisation actuelle, les défis liés aux absences et à l’attente, et les outils les plus utiles pour votre pratique.'
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/research/doctor"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F] transition-colors"
                >
                  {t(lang, 'شاركنا رأيك كطبيب', 'Participer en tant que médecin')}
                  <ArrowIcon className="w-4 h-4 text-[#75D8C8]" />
                </Link>
                <Link
                  to="/doctors"
                  className="text-sm font-medium text-[#48636B] hover:text-[#102F38] underline-offset-4 hover:underline px-2 py-1"
                >
                  {t(lang, 'عرض التفاصيل', 'Voir le détail')}
                </Link>
              </div>
            </div>

            {/* Patient Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#D5E2E2] bg-white p-7 sm:p-8 shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-12 h-12 rounded-xl bg-[#E5F6F3] text-[#102F38] flex items-center justify-center">
                    <UserRound className="w-6 h-6" />
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#EAF2F2] text-[#48636B]">
                    {t(lang, '2–3 دقائق • متوافق مع الهاتف', '2–3 min • Mobile')}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#102F38] mb-2">
                  {t(lang, 'استبيان المرضى والمراجعين', 'Questionnaire patients')}
                </h3>
                <p className="text-sm text-[#48636B] leading-relaxed mb-6">
                  {t(
                    lang,
                    'أخبرنا كيف تبحث عن طبيب، وكيف تحجز مواعيدك اليوم، وما الصعوبات التي تواجهك أثناء الانتظار.',
                    'Expliquez comment vous trouvez un médecin, obtenez un rendez-vous et quelles difficultés vous rencontrez pendant l’attente.'
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/research/patient"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#75D8C8] text-[#102F38] text-sm font-semibold hover:bg-[#5ecbb9] transition-colors"
                >
                  {t(lang, 'شاركنا رأيك كمريض', 'Participer en tant que patient')}
                  <ArrowIcon className="w-4 h-4" />
                </Link>
                <Link
                  to="/patients"
                  className="text-sm font-medium text-[#48636B] hover:text-[#102F38] underline-offset-4 hover:underline px-2 py-1"
                >
                  {t(lang, 'عرض التفاصيل', 'Voir le détail')}
                </Link>
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto mt-6">
            <PrivacyNotice />
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow={t(lang, 'خارطة الطريق', 'Feuille de route')}
              title={t(lang, 'نبدأ من تيبازة برؤية قابلة للتوسع', 'Un départ local à Tipaza, une vision durable')}
              subtitle={t(
                lang,
                'خطوات مرحلية تضمن موثوقية الحل وملاءمته للأنظمة الصحية المحلية قبل التوسع.',
                'Une approche progressive garantissant fiabilité et adéquation terrain avant tout élargissement.'
              )}
            />
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#102F38] hover:text-[#3FB3A1] shrink-0"
            >
              <Layers className="w-4 h-4" />
              {t(lang, 'استكشف كيف ستعمل المنصة', 'Découvrir le fonctionnement prévu')}
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roadmap.map((step) => (
              <div
                key={step.phase}
                className={`rounded-2xl p-6 sm:p-7 border ${
                  step.active
                    ? 'border-[#102F38] bg-[#102F38] text-white'
                    : 'border-[#D5E2E2] bg-[#EAF2F2]/35 text-[#102F38]'
                }`}
              >
                <span
                  className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-5 ${
                    step.active
                      ? 'bg-[#75D8C8]/20 text-[#75D8C8]'
                      : 'bg-white text-[#48636B] border border-[#D5E2E2]'
                  }`}
                >
                  {step.phase}
                </span>
                <h3 className="text-lg font-semibold mb-1.5">{step.title}</h3>
                <p
                  className={`text-xs font-medium mb-4 flex items-center gap-1.5 ${
                    step.active ? 'text-[#75D8C8]' : 'text-[#657F87]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {step.place}
                </p>
                <p
                  className={`text-sm leading-relaxed ${
                    step.active ? 'text-white/80' : 'text-[#48636B]'
                  }`}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Clean CTA Banner */}
      <section className="pb-20 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#EAF2F2] border border-[#D5E2E2] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#102F38]">
              <ClipboardList className="w-4 h-4 text-[#3FB3A1]" />
              <span>{t(lang, 'التسجيل الاختياري للمرحلة التجريبية', 'Intérêt pour la phase pilote')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#102F38] tracking-tight">
              {t(
                lang,
                'هل ترغب في المشاركة عند إطلاق النسخة التجريبية في تيبازة؟',
                'Souhaitez-vous être informé du futur pilote à Tipaza ?'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#48636B] leading-relaxed">
              {t(
                lang,
                'التسجيل في قائمة التواصل التجريبية منفصل تماماً عن الاستبيان المجهول واختياري بالكامل.',
                'L’inscription au futur pilote est facultative et strictement séparée des réponses anonymes au questionnaire.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/pilot"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F] transition-colors"
            >
              {t(lang, 'تسجيل الاهتمام التجريبي', 'S’inscrire au pilote')}
              <ArrowIcon className="w-4 h-4 text-[#75D8C8]" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#D5E2E2] text-[#102F38] text-sm font-medium hover:border-[#102F38] transition-colors"
            >
              {t(lang, 'تواصل مع الفريق', 'Contacter l’équipe')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
