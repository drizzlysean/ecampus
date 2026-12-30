// RBAC auth using Supabase (RPC app_login) with local session storage.
(function () {
  const SESSION_KEY = 'academix_session';

  function getClient() {
    if (window.__supabaseClient) return window.__supabaseClient;
    if (!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return null;
    window.__supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    return window.__supabaseClient;
  }

  async function login(identifier, password) {
    const client = getClient();
    if (!client) {
      return { ok: false, message: 'Supabase client not available. Check configuration.' };
    }
    const { data, error } = await client.rpc('app_login', {
      p_identifier: identifier,
      p_password: password
    });
    if (error) {
      console.error('Login error', error);
      return { ok: false, message: 'Login failed. Please try again.' };
    }
    const user = Array.isArray(data) ? data[0] : data;
    if (!user) {
      return { ok: false, message: 'Invalid email/student ID or password.' };
    }
    const session = {
      id: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
      studentId: user.student_id,
      photo_url: user.photo_url || '',
      programme: user.programme || '',
      school_name: user.school_name || '',
      academic_level: user.academic_level || '',
      cgpa: user.cgpa || 0,
      loginAt: new Date().toISOString()
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, user: session };
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'index.html';
  }

  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
  }

  function requireAuth(allowedRoles) {
    const session = getSession();
    if (!session) { window.location.href = 'index.html'; return null; }
    if (allowedRoles && allowedRoles.length && !allowedRoles.includes(session.role)) {
      window.location.href = session.role === 'admin' ? 'admin.html' : 'dashboard.html';
      return null;
    }
    return session;
  }

  // Admin helpers (local view only; real source of truth is Supabase)
  async function listUsers() {
    const client = getClient();
    if (!client) return [];
    // app_users is protected by RLS; for admin view we use RPC-free fallback: show session + seeded info
    // (Full admin CRUD would use service-side / edge function; not needed for this assignment)
    return [];
  }

  window.EduAuth = { login, logout, getSession, requireAuth, listUsers, getClient };
})();
