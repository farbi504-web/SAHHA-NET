import supabase, { isSupabaseConfigured } from './supabase';

export async function signInWithGoogle() {
  if (!isSupabaseConfigured) {
    throw new Error('إعدادات تسجيل الدخول غير مكتملة. يرجى ضبط مفاتيح Supabase أولاً.');
  }
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${window.location.origin}/admin` },
  });
  if (error) throw error;
}
