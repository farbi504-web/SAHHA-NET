import type { ReactNode } from 'react';
import { Check, ShieldCheck, Info } from 'lucide-react';
import { useLang, t } from '../lib/i18n';

export function StatusPill({
  label,
  tone = 'mint',
}: {
  label: string;
  tone?: 'mint' | 'navy' | 'grey';
}) {
  const styles =
    tone === 'navy'
      ? 'bg-[#102F38] text-white border-[#102F38]'
      : tone === 'grey'
      ? 'bg-[#EAF2F2] text-[#102F38] border-[#D5E2E2]'
      : 'bg-[#E5F6F3] text-[#102F38] border-[#75D8C8]/60';
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${styles}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          tone === 'navy' ? 'bg-[#75D8C8]' : tone === 'grey' ? 'bg-[#48636B]' : 'bg-[#3FB3A1]'
        }`}
      />
      {label}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
  dark?: boolean;
}) {
  return (
    <div
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-start'}`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-semibold tracking-wider uppercase mb-3 ${
            dark ? 'text-[#75D8C8]' : 'text-[#3FB3A1]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.25] ${
          dark ? 'text-white' : 'text-[#102F38]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-white/75' : 'text-[#48636B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PrivacyNotice({ compact = false }: { compact?: boolean }) {
  const { lang } = useLang();
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-[#D5E2E2] bg-[#EAF2F2]/60 text-[#102F38] ${
        compact ? 'p-3.5 text-xs' : 'p-4 sm:p-5 text-sm'
      }`}
    >
      <ShieldCheck className="w-5 h-5 text-[#102F38] shrink-0 mt-0.5" />
      <p className="leading-relaxed text-[#48636B]">
        <strong className="text-[#102F38] font-semibold">
          {t(lang, 'حماية الخصوصية: ', 'Confidentialité : ')}
        </strong>
        {t(
          lang,
          'لا نجمع أي تشخيصات طبية، أو وثائق صحية، أو أرقام تعريف وطنية، أو بيانات حساسة. تبقى إجابات الاستبيان البحثية منفصلة تماماً عن أي بيانات تواصل اختيارية.',
          'Nous ne collectons aucun diagnostic médical, document de santé, numéro d’identité national ni donnée sensible. Les réponses anonymes restent strictement séparées des coordonnées facultatives.'
        )}
      </p>
    </div>
  );
}

export function ResearchStageNotice({ children }: { children?: ReactNode }) {
  const { lang } = useLang();
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#75D8C8]/50 bg-[#E5F6F3]/60 p-4 text-sm text-[#102F38]">
      <Info className="w-5 h-5 text-[#102F38] shrink-0 mt-0.5" />
      <div className="leading-relaxed">
        {children ||
          t(
            lang,
            'الخدمات المذكورة في هذه الصفحة هي ميزات قيد التخطيط والتطوير ضمن مشروع صحة نت، وليست خدمات طبية أو حجوزات متاحة حالياً.',
            'Les services présentés sur cette page sont des fonctionnalités planifiées en cours de recherche et de développement, et non des services médicaux actuellement disponibles.'
          )}
      </div>
    </div>
  );
}

export function CheckboxCard({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-pressed={checked}
      className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-start transition-all ${
        checked
          ? 'border-[#102F38] bg-[#E5F6F3]/70 text-[#102F38] shadow-xs'
          : 'border-[#D5E2E2] bg-white text-[#48636B] hover:border-[#75D8C8] hover:bg-[#EAF2F2]/40'
      }`}
    >
      <span
        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
          checked
            ? 'bg-[#102F38] border-[#102F38] text-[#75D8C8]'
            : 'border-[#B9CCCC] bg-white'
        }`}
      >
        {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
      </span>
      <span className="text-sm font-medium leading-snug">{label}</span>
    </button>
  );
}

export function RadioCard({
  selected,
  label,
  description,
  onClick,
}: {
  selected: boolean;
  label: string;
  description?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full flex items-start gap-3 p-4 rounded-xl border text-start transition-all ${
        selected
          ? 'border-[#102F38] bg-[#E5F6F3]/70 text-[#102F38] shadow-xs'
          : 'border-[#D5E2E2] bg-white text-[#48636B] hover:border-[#75D8C8] hover:bg-[#EAF2F2]/40'
      }`}
    >
      <span
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
          selected ? 'border-[#102F38] bg-[#102F38]' : 'border-[#B9CCCC] bg-white'
        }`}
      >
        {selected && <span className="w-2 h-2 rounded-full bg-[#75D8C8]" />}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold leading-snug text-[#102F38]">{label}</span>
        {description && <span className="text-xs text-[#657F87] leading-relaxed">{description}</span>}
      </span>
    </button>
  );
}

export function ScaleSelector({
  value,
  onChange,
  lowLabel,
  highLabel,
}: {
  value: number | null;
  onChange: (n: number) => void;
  lowLabel: string;
  highLabel: string;
}) {
  return (
    <div>
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {[1, 2, 3, 4, 5].map((n) => {
          const active = value === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-pressed={active}
              className={`h-12 sm:h-13 rounded-xl border text-base font-semibold font-latin-display transition-all ${
                active
                  ? 'border-[#102F38] bg-[#102F38] text-[#75D8C8] shadow-sm'
                  : 'border-[#D5E2E2] bg-white text-[#102F38] hover:border-[#75D8C8] hover:bg-[#EAF2F2]/50'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-between text-xs text-[#657F87] mt-2.5">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  );
}
