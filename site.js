// Updates the nav "Login / Dashboard" button based on current Supabase session (if configured).
async function syncNavAuthState() {
  var authLink = document.getElementById('navAuthLink');
  if (!authLink) return;
  var client = window.getSupabaseClient();
  if (!client) return; // Supabase not configured yet — leave default "Login" link as-is

  try {
    var res = await client.auth.getSession();
    var session = res && res.data && res.data.session;
    if (session) {
      authLink.setAttribute('href', 'dashboard.html');
      authLink.setAttribute('data-i18n', 'nav.dashboard');
      authLink.textContent = tr('nav.dashboard');
    }
  } catch (e) {
    console.warn('[Titan Club] Could not read session:', e);
  }
}

async function handleSignOut() {
  var client = window.getSupabaseClient();
  if (client) {
    try { await client.auth.signOut(); } catch (e) { /* ignore */ }
  }
  window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', syncNavAuthState);
