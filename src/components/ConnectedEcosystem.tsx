import { useState } from 'react';
import { Stethoscope, UserRound, Building2, Network } from 'lucide-react';
import { useLang, t } from '../lib/i18n';

type NodeKey = 'doctor' | 'patient' | 'clinic' | 'platform';

export default function ConnectedEcosystem() {
  const { lang } = useLang();
  const [active, setActive] = useState<NodeKey>('platform');

  const nodes: Record<
    NodeKey,
    {
      title: string;
      subtitle: string;
      detail: string;
      icon: typeof Stethoscope;
      badge: string;
    }
  > = {
    platform: {
      title: t(lang, 'الربط الرقمي', 'Connectivité numérique'),
      subtitle: 'SAHHA NET Core',
      detail: t(
        lang,
        'طبقة تنسيق رقمية موحدة مخططة لربط الجداول الزمنية وحالة قوائم الانتظار وتدفق المواعيد بوضوح.',
        'Une couche de coordination numérique planifiée pour relier plannings, files d’attente et flux de rendez-vous.'
      ),
      icon: Network,
      badge: t(lang, 'قيد التصميم', 'En conception'),
    },
    doctor: {
      title: t(lang, 'الطبيب', 'Médecin'),
      subtitle: t(lang, 'جدول وتدفق منظم', 'Planning structuré'),
      detail: t(
        lang,
        'رؤية أوضح للمواعيد اليومية، وتقليل الغياب غير المبرر، وضبط التوازن بين المواعيد والحضور المباشر.',
        'Une meilleure visibilité quotidienne, moins d’absences imprévues et un équilibre maîtrisé entre rendez-vous et sans rendez-vous.'
      ),
      icon: Stethoscope,
      badge: t(lang, 'ممارسون', 'Praticiens'),
    },
    patient: {
      title: t(lang, 'المريض', 'Patient'),
      subtitle: t(lang, 'وضوح قبل التنقل', 'Visibilité avant déplacement'),
      detail: t(
        lang,
        'إمكانية معرفة التخصصات والأوقات ومتابعة الترتيب وتقدير الانتظار قبل مغادرة المنزل.',
        'Accès prévu aux spécialités, horaires, position dans la file et estimation d’attente avant de se déplacer.'
      ),
      icon: UserRound,
      badge: t(lang, 'وصول أسهل', 'Accès fluide'),
    },
    clinic: {
      title: t(lang, 'العيادة', 'Cabinet & Clinique'),
      subtitle: t(lang, 'تشغيل متناسق', 'Coordination opérationnelle'),
      detail: t(
        lang,
        'إدارة متعددة الأطباء، وتخفيف ضغط الاتصالات على الاستقبال، وتحسين تجربة قاعة الانتظار.',
        'Gestion multi-médecins, réduction de la charge téléphonique à l’accueil et salle d’attente apaisée.'
      ),
      icon: Building2,
      badge: t(lang, 'إدارة', 'Administration'),
    },
  };

  const activeInfo = nodes[active];

  return (
    <div className="relative rounded-2xl border border-[#D5E2E2] bg-white p-5 sm:p-7 shadow-[0_12px_40px_-20px_rgba(16,47,56,0.12)]">
      {/* Subtle top status header */}
      <div className="flex items-center justify-between border-b border-[#EAF2F2] pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/sahha-net-mark.png"
            alt="SAHHA NET"
            className="w-6 h-6 object-contain"
          />
          <span className="text-xs font-semibold text-[#102F38] font-latin-display tracking-wide">
            SAHHA NET
          </span>
        </div>
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#EAF2F2] text-[#48636B]">
          {t(lang, 'تصور المنظومة المقترحة', 'Schéma de vision')}
        </span>
      </div>

      {/* Connected Node Diagram */}
      <div className="relative h-[280px] sm:h-[300px] w-full">
        {/* SVG Connection Lines */}
        <svg
          viewBox="0 0 400 280"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Doctor to Center */}
          <line
            x1="200"
            y1="44"
            x2="200"
            y2="140"
            stroke={active === 'doctor' || active === 'platform' ? '#3FB3A1' : '#D5E2E2'}
            strokeWidth={active === 'doctor' || active === 'platform' ? '2.2' : '1.5'}
            className={active === 'doctor' || active === 'platform' ? 'flow-line' : ''}
          />
          {/* Patient to Center */}
          <line
            x1="68"
            y1="226"
            x2="200"
            y2="140"
            stroke={active === 'patient' || active === 'platform' ? '#3FB3A1' : '#D5E2E2'}
            strokeWidth={active === 'patient' || active === 'platform' ? '2.2' : '1.5'}
            className={active === 'patient' || active === 'platform' ? 'flow-line' : ''}
          />
          {/* Clinic to Center */}
          <line
            x1="332"
            y1="226"
            x2="200"
            y2="140"
            stroke={active === 'clinic' || active === 'platform' ? '#3FB3A1' : '#D5E2E2'}
            strokeWidth={active === 'clinic' || active === 'platform' ? '2.2' : '1.5'}
            className={active === 'clinic' || active === 'platform' ? 'flow-line' : ''}
          />
          {/* Outer faint triangle */}
          <path
            d="M200 44 L332 226 L68 226 Z"
            fill="none"
            stroke="#EAF2F2"
            strokeWidth="1.2"
          />
        </svg>

        {/* Center Node: Digital Connectivity */}
        <button
          type="button"
          onClick={() => setActive('platform')}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
        >
          <span
            className={`absolute inset-0 rounded-full bg-[#75D8C8]/40 ${
              active === 'platform' ? 'pulse-ring' : 'opacity-0'
            }`}
          />
          <span
            className={`relative flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 transition-all ${
              active === 'platform'
                ? 'bg-[#102F38] border-[#75D8C8] text-white shadow-lg scale-105'
                : 'bg-white border-[#D5E2E2] text-[#102F38] hover:border-[#75D8C8]'
            }`}
          >
            <Network
              className={`w-6 h-6 mb-1 ${
                active === 'platform' ? 'text-[#75D8C8]' : 'text-[#102F38]'
              }`}
            />
            <span className="text-[11px] font-semibold leading-tight text-center px-2">
              {t(lang, 'الربط الرقمي', 'Connectivité')}
            </span>
          </span>
        </button>

        {/* Top Node: Doctor */}
        <button
          type="button"
          onClick={() => setActive('doctor')}
          className={`absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all bg-white ${
            active === 'doctor'
              ? 'border-[#102F38] shadow-md bg-[#E5F6F3]/60'
              : 'border-[#D5E2E2] hover:border-[#75D8C8]'
          }`}
        >
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              active === 'doctor' ? 'bg-[#102F38] text-[#75D8C8]' : 'bg-[#EAF2F2] text-[#102F38]'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
          </span>
          <span className="text-start">
            <span className="block text-xs font-semibold text-[#102F38]">
              {nodes.doctor.title}
            </span>
            <span className="block text-[10px] text-[#657F87]">
              {nodes.doctor.subtitle}
            </span>
          </span>
        </button>

        {/* Bottom Left Node: Patient */}
        <button
          type="button"
          onClick={() => setActive('patient')}
          className={`absolute bottom-2 left-1 sm:left-3 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border transition-all bg-white ${
            active === 'patient'
              ? 'border-[#102F38] shadow-md bg-[#E5F6F3]/60'
              : 'border-[#D5E2E2] hover:border-[#75D8C8]'
          }`}
        >
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              active === 'patient' ? 'bg-[#102F38] text-[#75D8C8]' : 'bg-[#EAF2F2] text-[#102F38]'
            }`}
          >
            <UserRound className="w-4 h-4" />
          </span>
          <span className="text-start">
            <span className="block text-xs font-semibold text-[#102F38]">
              {nodes.patient.title}
            </span>
            <span className="block text-[10px] text-[#657F87] hidden sm:block">
              {nodes.patient.subtitle}
            </span>
          </span>
        </button>

        {/* Bottom Right Node: Clinic */}
        <button
          type="button"
          onClick={() => setActive('clinic')}
          className={`absolute bottom-2 right-1 sm:right-3 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border transition-all bg-white ${
            active === 'clinic'
              ? 'border-[#102F38] shadow-md bg-[#E5F6F3]/60'
              : 'border-[#D5E2E2] hover:border-[#75D8C8]'
          }`}
        >
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              active === 'clinic' ? 'bg-[#102F38] text-[#75D8C8]' : 'bg-[#EAF2F2] text-[#102F38]'
            }`}
          >
            <Building2 className="w-4 h-4" />
          </span>
          <span className="text-start">
            <span className="block text-xs font-semibold text-[#102F38]">
              {nodes.clinic.title}
            </span>
            <span className="block text-[10px] text-[#657F87] hidden sm:block">
              {nodes.clinic.subtitle}
            </span>
          </span>
        </button>
      </div>

      {/* Active Node Description Footer */}
      <div className="mt-5 rounded-xl bg-[#EAF2F2]/70 border border-[#D5E2E2] p-4 transition-all">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <activeInfo.icon className="w-4 h-4 text-[#102F38]" />
            <h3 className="text-sm font-semibold text-[#102F38]">{activeInfo.title}</h3>
          </div>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white text-[#48636B] border border-[#D5E2E2]">
            {activeInfo.badge}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#48636B] leading-relaxed">{activeInfo.detail}</p>
      </div>
    </div>
  );
}
