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

  function hydrateUserUI() {
    const s = getSession();
    if (!s) return;
    // Replace placeholder name/email/id text nodes commonly used in captured layout
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const replacements = [
      ['Student Name', s.name || 'Student'],
      ['student@edenuniversity.edu.zm', s.email || ''],
      ['2024062995', s.studentId || s.student_id || '']
    ];
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      let v = n.nodeValue;
      if (!v) return;
      replacements.forEach(([from,to]) => { if (to && v.includes(from)) v = v.replaceAll(from,to); });
      if (v !== n.nodeValue) n.nodeValue = v;
    });
    // avatar initial (small circle with single char/number)
    document.querySelectorAll('div,span').forEach(el => {
      if (el.children.length === 0) {
        const t = el.textContent.trim();
        if (t === '2' && el.className.includes('rounded-full')) {
          el.textContent = (s.name || s.email || 'U').trim().charAt(0).toUpperCase();
        }
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hydrateUserUI);
  else hydrateUserUI();

  window.EduAuth = { login, logout, getSession, requireAuth, listUsers, getClient, hydrateUserUI };
})();
