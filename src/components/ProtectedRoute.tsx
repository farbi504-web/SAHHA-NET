import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLang, t } from '../lib/i18n';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const { lang } = useLang();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#D5E2E2] border-t-[#102F38] animate-spin" />
          <p className="text-sm text-[#48636B]">
            {t(lang, 'جارٍ التحقق من الجلسة...', 'Vérification de la session...')}
          </p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
