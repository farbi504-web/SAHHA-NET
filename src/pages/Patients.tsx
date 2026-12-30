import { Link } from 'react-router-dom';
import {
  Search,
  Building,
  CalendarPlus,
  Smartphone,
  Timer,
  CalendarCog,
  FileText,
  ArrowLeft,
  ArrowRight,
  UserRound,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { ResearchStageNotice, SectionHeading, StatusPill } from '../components/UI';

export default function Patients() {
  const { lang, isRtl } = useLang();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Search,
      title: t(lang, 'البحث عن الأطباء حسب التخصص والموقع', 'Recherche par spécialité et localisation'),
      desc: t(
        lang,
        'الوصول إلى قائمة واضحة للأطباء والعيادات حسب الولاية والبلدية والتخصص الطبي.',
        'Trouver facilement des médecins et cabinets selon la wilaya, la commune et la spécialité recherchée.'
      ),
    },
    {
      icon: Building,
      title: t(lang, 'ملفات الأطباء والعيادات الموثقة', 'Profils médecins et cabinets vérifiés'),
      desc: t(
        lang,
        'الاطلاع على أوقات العمل الدقيقة، وطريقة استقبال المرضى، والمعلومات الأساسية قبل التنقل.',
        'Consulter les horaires confirmés, les modalités d’accueil et les informations essentielles avant tout déplacement.'
      ),
    },
    {
      icon: CalendarPlus,
      title: t(lang, 'حجز المواعيد بسهولة', 'Prise de rendez-vous simplifiée'),
      desc: t(
        lang,
        'تجربة مخططة لحجز الموعد من الهاتف بخطوات واضحة ودون الحاجة إلى مكالمات متكررة.',
        'Un parcours mobile prévu pour réserver un créneau clairement, sans multiples appels téléphoniques.'
      ),
    },
    {
      icon: Smartphone,
      title: t(lang, 'قوائم الانتظار عن بُعد', 'Files d’attente à distance'),
      desc: t(
        lang,
        'إمكانية التسجيل في القائمة المتاحة عن بُعد للحد من عناء الحضور المبكر والانتظار الطويل.',
        'Possibilité envisagée de rejoindre une file d’attente ouverte à distance pour limiter les longues attentes sur place.'
      ),
    },
    {
      icon: Timer,
      title: t(lang, 'متابعة الترتيب والوقت التقديري للانتظار', 'Suivi du tour et du temps estimé'),
      desc: t(
        lang,
        'معرفة عدد المنتظرين قبلك والتقدير التقريبي للدور لتنظيم وقتك والوصول في التوقيت المناسب.',
        'Visualiser votre position dans la file et une estimation d’attente pour mieux organiser votre déplacement.'
      ),
    },
    {
      icon: CalendarCog,
      title: t(lang, 'إدارة المواعيد والتنبيهات', 'Gestion des rendez-vous et alertes'),
      desc: t(
        lang,
        'متابعة الموعد أو تعديله أو إلغاؤه مسبقاً مع استقبال إشعارات في حال التأخير.',
        'Consulter, modifier ou annuler un rendez-vous facilement et recevoir des alertes en cas de retard.'
      ),
    },
    {
      icon: FileText,
      title: t(lang, 'الوصول المستقبلي للوثائق الطبية المتاحة', 'Accès futur aux documents médicaux disponibles'),
      desc: t(
        lang,
        'ميزة مستقبلية قيد الدراسة لتمكين المريض من الوصول الآمن لوثائقه الشخصية عند توفرها قانونياً وتقنياً.',
        'Fonctionnalité future à l’étude pour accéder de façon sécurisée aux documents médicaux disponibles, selon le cadre légal.'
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
                label={t(lang, 'رؤية مستقبلية قيد الدراسة', 'Expérience planifiée')}
                tone="mint"
              />
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F38] tracking-tight leading-[1.2]">
                {t(
                  lang,
                  'تجربة انتظار وحجز أكثر وضوحاً وهدوءاً لكل مريض',
                  'Une attente plus claire et plus sereine pour chaque patient'
                )}
              </h1>
              <p className="text-base sm:text-lg text-[#48636B] leading-relaxed">
                {t(
                  lang,
                  'نعمل على تصور منصة تجعل الوصول إلى المعلومة الطبية التنظيمية ومتابعة الدور أسهل وأكثر شفافية، بدءاً من تيبازة.',
                  'Nous imaginons une plateforme qui rend l’information pratique et le suivi du temps d’attente plus transparents, dès Tipaza.'
                )}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/research/patient"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] transition-colors"
                >
                  <UserRound className="w-4 h-4 text-[#75D8C8]" />
                  {t(lang, 'شاركنا رأيك كمريض', 'Partagez votre avis de patient')}
                  <ArrowIcon className="w-4 h-4 text-[#75D8C8]" />
                </Link>
                <Link
                  to="/pilot?role=patient"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#D5E2E2] text-[#102F38] text-sm font-medium hover:border-[#102F38] transition-colors"
                >
                  {t(lang, 'إعلامي عند الإطلاق التجريبي', 'Être informé du pilote')}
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
                {t(lang, 'ملاحظة مهمة: ', 'Information importante : ')}
              </strong>
              {t(
                lang,
                'صحة نت لا تقدم حالياً خدمات حجز مواعيد أو استشارات طبية. الصفحات الحالية تهدف لعرض الرؤية المخططة وجمع آراء المواطنين.',
                'SAHHA NET ne propose pas encore de réservation en ligne ni de services médicaux. Ces fonctionnalités sont planifiées et soumises à validation.'
              )}
            </ResearchStageNotice>
          </div>
        </div>
      </section>

      {/* Planned Patient Features */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(lang, 'الميزات المخططة', 'Parcours envisagé')}
            title={t(lang, 'ما الذي نطمح إلى تسهيله مستقبلاً؟', 'Ce que nous souhaitons simplifier')}
            subtitle={t(
              lang,
              'كل ميزة هنا مطروحة للتقييم عبر استبيان المرضى لتحديد ما يهمكم أولاً.',
              'Chaque fonctionnalité ci-dessous est évaluée via notre questionnaire afin de prioriser l’essentiel.'
            )}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feat, idx) => (
              <div
                key={feat.title}
                className="flex flex-col rounded-2xl border border-[#D5E2E2] bg-white p-6 hover:border-[#75D8C8] transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="w-10 h-10 rounded-xl bg-[#E5F6F3] text-[#102F38] flex items-center justify-center">
                    <feat.icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EAF2F2] text-[#48636B]">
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

      {/* Bottom Patient CTA */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#EAF2F2] border border-[#D5E2E2] p-8 sm:p-12 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#102F38] tracking-tight">
            {t(lang, 'تجربتك اليومية تساعدنا على تحسين الرعاية للجميع', 'Votre expérience aide à améliorer le parcours de chacun')}
          </h2>
          <p className="text-sm sm:text-base text-[#48636B] max-w-2xl mx-auto leading-relaxed">
            {t(
              lang,
              'استبيان خفيف ومناسب للهاتف، يستغرق حوالي 3 دقائق ولا يطلب أي معلومات طبية أو شخصية.',
              'Un questionnaire rapide et adapté au smartphone, sans aucune donnée médicale ni personnelle demandée.'
            )}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/research/patient"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] transition-colors"
            >
              {t(lang, 'شاركنا رأيك كمريض', 'Partagez votre avis de patient')}
              <ArrowIcon className="w-4 h-4 text-[#75D8C8]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
