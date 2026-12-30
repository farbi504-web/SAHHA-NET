import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertCircle, Loader2 } from 'lucide-react';
import supabase, { isSupabaseConfigured } from '../lib/supabase';
import { signInWithGoogle } from '../lib/googleAuth';
import { useAuth } from '../contexts/AuthContext';
import { useLang, t } from '../lib/i18n';

export default function Login() {
  const { lang } = useLang();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate('/admin', { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isSupabaseConfigured) {
      setError(t(lang, 'تسجيل الدخول غير مهيأ بعد. أضف إعدادات Supabase أولاً.', 'La connexion n’est pas encore configurée. Ajoutez d’abord les paramètres Supabase.'));
      return;
    }
    if (!email.trim() || !password.trim()) {
      setError(t(lang, 'يرجى إدخال البريد الإلكتروني وكلمة المرور.', 'Veuillez saisir votre email et mot de passe.'));
      return;
    }
    setLoading(true);
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) throw err;
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t(lang, 'تعذر تسجيل الدخول.', 'Échec de l’authentification.')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 bg-[#EAF2F2]/45 min-h-[75vh] flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#D5E2E2] bg-white p-7 sm:p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <span className="w-12 h-12 rounded-xl bg-[#102F38] text-[#75D8C8] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </span>
          <h1 className="text-xl font-bold text-[#102F38]">
            {t(lang, 'بوابة إدارة البحث', 'Accès administration recherche')}
          </h1>
          <p className="text-xs text-[#657F87] leading-relaxed">
            {t(
              lang,
              'مخصصة لفريق صحة نت المخول بالوصول إلى بيانات البحث وفق الصلاحيات.',
              'Réservé à l’équipe autorisée de SAHHA NET (contrôle d’accès basé sur les rôles).'
            )}
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {!isSupabaseConfigured && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            {t(lang, 'بوابة الإدارة غير مهيأة بعد. الموقع العام يعمل، لكن الدخول يتطلب إعداد Supabase.', 'Le portail admin n’est pas encore configuré. Le site public fonctionne, mais la connexion nécessite Supabase.')}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#102F38] mb-1">
              {t(lang, 'البريد الإلكتروني', 'Email')}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#102F38] mb-1">
              {t(lang, 'كلمة المرور', 'Mot de passe')}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin text-[#75D8C8]" />}
            {t(lang, 'تسجيل الدخول', 'Se connecter')}
          </button>
        </form>

        <div className="relative text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#EAF2F2]" />
          </div>
          <span className="relative bg-white px-3 text-xs text-[#657F87]">
            {t(lang, 'أو', 'ou')}
          </span>
        </div>

        <button
          type="button"
          onClick={async () => { setError(''); setLoading(true); try { await signInWithGoogle(); } catch (err) { setError(err instanceof Error ? err.message : t(lang, 'تعذر تسجيل الدخول عبر Google.', 'Échec de la connexion Google.')); } finally { setLoading(false); } }}
          disabled={loading || !isSupabaseConfigured}
          className="w-full h-11 rounded-xl border border-[#D5E2E2] bg-white text-sm font-medium text-[#102F38] hover:bg-[#EAF2F2]/60 transition-colors disabled:opacity-50"
        >
          {t(lang, 'المتابعة باستخدام Google', 'Continuer avec Google')}
        </button>

      </div>
    </div>
  );
}
