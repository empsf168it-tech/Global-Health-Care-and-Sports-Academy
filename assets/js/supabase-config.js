/**
 * GLOBAL HEALTH CARE & SPORTS ACADEMY
 * Centralized Supabase Client Configuration (GitHub Pages + Cross-Device Cloud DB)
 */
(function (window) {
  'use strict';

  var SUPABASE_URL = 'https://wxhftsvadrarysxukmyg.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_6ZSd7dpgGkSQikuoZ4c4jQ_xqKHa81E';

  var clientInstance = null;

  window.GHCSA_SUPABASE_CONFIG = {
    url: SUPABASE_URL,
    anonKey: SUPABASE_ANON_KEY
  };

  window.getGhcsaSupabase = function () {
    if (clientInstance) return clientInstance;
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      return null;
    }
    clientInstance = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });
    return clientInstance;
  };
})(window);
