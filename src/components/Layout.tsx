import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Globe, ArrowUpRight, MapPin } from 'lucide-react';
import { useLang, t } from '../lib/i18n';

export default function Layout({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: t(lang, 'الرئيسية', 'Accueil'), end: true },
    { to: '/doctors', label: t(lang, 'للأطباء', 'Pour les médecins') },
    { to: '/patients', label: t(lang, 'للمرضى', 'Pour les patients') },
    { to: '/how-it-works', label: t(lang, 'كيف تعمل المنصة', 'Comment ça marche') },
    { to: '/feedback', label: t(lang, 'شاركنا رأيك', 'Partagez votre avis') },
    { to: '/contact', label: t(lang, 'تواصل معنا', 'Contact') },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102F38]">
      {/* Subtle Top R&D Transparency Bar */}
      <div className="bg-[#102F38] text-white/90 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#75D8C8] shrink-0" />
            <span>
              {t(
                lang,
                'مشروع صحة نت في مرحلة البحث والتطوير — لا تتوفر حجوزات طبية مباشرة حالياً.',
                'SAHHA NET est en phase de recherche et de développement — aucune prise de rendez-vous réelle n’est active.'
              )}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-white/70">
            <MapPin className="w-3.5 h-3.5 text-[#75D8C8]" />
            <span>{t(lang, 'تيبازة، الجزائر', 'Tipaza, Algérie')}</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D5E2E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Official Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="SAHHA NET"
          >
            <img
              src="/images/sahha-net-logo.png"
              alt="SAHHA NET — صحة نت — Healthcare. Connected."
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#102F38] bg-[#EAF2F2]'
                      : 'text-[#48636B] hover:text-[#102F38] hover:bg-[#EAF2F2]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right/End Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div
              className="flex items-center rounded-lg border border-[#D5E2E2] bg-[#EAF2F2]/60 p-0.5"
              role="group"
              aria-label={t(lang, 'تغيير اللغة', 'Changer de langue')}
            >
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  lang === 'ar'
                    ? 'bg-white text-[#102F38] shadow-xs'
                    : 'text-[#48636B] hover:text-[#102F38]'
                }`}
              >
                عربي
              </button>
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold font-latin-display transition-all ${
                  lang === 'fr'
                    ? 'bg-white text-[#102F38] shadow-xs'
                    : 'text-[#48636B] hover:text-[#102F38]'
                }`}
              >
                FR
              </button>
            </div>

            {/* Primary CTA */}
            <Link
              to="/feedback"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F] transition-colors whitespace-nowrap"
            >
              {t(lang, 'شارك في البحث', 'Participer à la recherche')}
              <ArrowUpRight className="w-4 h-4 text-[#75D8C8]" />
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden p-2 rounded-lg border border-[#D5E2E2] text-[#102F38] hover:bg-[#EAF2F2]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#D5E2E2] bg-white px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-[#EAF2F2] text-[#102F38]'
                      : 'text-[#48636B] hover:bg-[#EAF2F2]/50 hover:text-[#102F38]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <Link
                to="/feedback"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#102F38] text-white text-sm font-medium"
              >
                {t(lang, 'شارك في البحث', 'Participer à la recherche')}
                <ArrowUpRight className="w-4 h-4 text-[#75D8C8]" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-[#102F38] text-white border-t border-[#1B434F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand column */}
            <div className="lg:col-span-1 space-y-4">
              <img
                src="/images/sahha-net-logo-light.png"
                alt="SAHHA NET — صحة نت"
                className="h-14 w-auto object-contain"
              />
              <p className="text-sm text-white/75 leading-relaxed">
                {t(
                  lang,
                  'منصة رقمية صحية قيد البحث والتطوير، تبدأ من تيبازة نحو عموم الجزائر والتوسع الدولي.',
                  'Initiative HealthTech en phase de recherche et de développement, initiée à Tipaza avec une ambition nationale et internationale.'
                )}
              </p>
              <p
                dir="ltr"
                className="text-xs font-medium text-[#75D8C8] font-latin-display tracking-wide inline-block"
              >
                Healthcare. Connected.
              </p>
            </div>

            {/* Platform Links */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">
                {t(lang, 'اكتشف المشروع', 'Découvrir')}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li>
                  <Link to="/" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'الرئيسية', 'Accueil')}
                  </Link>
                </li>
                <li>
                  <Link to="/doctors" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'للأطباء والعيادات', 'Pour les médecins')}
                  </Link>
                </li>
                <li>
                  <Link to="/patients" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'للمرضى', 'Pour les patients')}
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'كيف تعمل المنصة', 'Comment ça marche')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Research Links */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">
                {t(lang, 'البحث الميداني', 'Recherche terrain')}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li>
                  <Link to="/research/doctor" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'استبيان الأطباء', 'Questionnaire médecins')}
                  </Link>
                </li>
                <li>
                  <Link to="/research/patient" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'استبيان المرضى', 'Questionnaire patients')}
                  </Link>
                </li>
                <li>
                  <Link to="/pilot" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'التسجيل الاختياري للمرحلة التجريبية', 'Inscription pilote facultative')}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#75D8C8] transition-colors">
                    {t(lang, 'تواصل معنا', 'Contact')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Transparency & Scope */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-white">
                {t(lang, 'النطاق والشفافية', 'Périmètre & transparence')}
              </h3>
              <div className="rounded-xl bg-[#0B2229] border border-[#1B434F] p-4 text-xs text-white/75 leading-relaxed space-y-2">
                <div className="flex items-center gap-2 text-[#75D8C8] font-medium">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{t(lang, 'تيبازة، الجزائر', 'Tipaza, Algérie')}</span>
                </div>
                <p>
                  {t(
                    lang,
                    'هذا الموقع مخصص لعرض الرؤية وجمع آراء البحث الميداني فقط، ولا يقدم خدمات طبية أو استشارات أو حجوزات فورية.',
                    'Ce site présente notre vision et recueille des retours d’étude uniquement. Il ne fournit ni consultations médicales ni réservations en ligne.'
                  )}
                </p>
                <div className="pt-1 flex items-center justify-end border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {lang === 'ar' ? 'Français' : 'العربية'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
            <p>
              © {new Date().getFullYear()} SAHHA NET (صحة نت).{' '}
              {t(lang, 'جميع الحقوق محفوظة.', 'Tous droits réservés.')}
            </p>
            <p>
              {t(
                lang,
                'مرحلة البحث والتحقق من السوق — لا تُجمع أي بيانات صحية حساسة.',
                'Phase de recherche & validation — aucune donnée médicale sensible collectée.'
              )}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
