// ==========================================================
// إعدادات Supabase — لازم تتملى قبل ما تسجيل الدخول/الحجز/الفورمات تشتغل فعليًا
// هتلاقي القيم دي في Supabase Dashboard > Project Settings > API
// ==========================================================
window.TITAN_SUPABASE_URL = 'https://YOUR_PROJECT_REF.supabase.co';
window.TITAN_SUPABASE_ANON_KEY = 'YOUR_ANON_PUBLIC_KEY';

// بيرجع عميل Supabase جاهز، أو null لو الإعدادات لسه مش متملية أو مكتبة Supabase
// ما اتحملتش (مثلاً من غير إنترنت). أي كود بينادي عليها لازم يتعامل مع احتمال إنها null.
window.getSupabaseClient = function () {
  try {
    if (!window.supabase || !window.supabase.createClient) return null;
    if (!window.TITAN_SUPABASE_URL || window.TITAN_SUPABASE_URL.indexOf('YOUR_PROJECT_REF') !== -1) return null;
    if (!window._titanClient) {
      window._titanClient = window.supabase.createClient(
        window.TITAN_SUPABASE_URL,
        window.TITAN_SUPABASE_ANON_KEY
      );
    }
    return window._titanClient;
  } catch (e) {
    console.warn('[Titan Club] Supabase init failed:', e);
    return null;
  }
};
