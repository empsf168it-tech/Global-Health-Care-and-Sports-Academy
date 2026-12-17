/**
 * GLOBAL HEALTH CARE & SPORTS ACADEMY
 * Supabase-Powered Admin Dashboard Controller (GitHub Pages + Cross-Device)
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var loginSection = document.getElementById('adminLoginSection');
    var dashboardSection = document.getElementById('adminDashboardSection');
    var loginForm = document.getElementById('adminLoginForm');
    var emailInput = document.getElementById('adminEmail');
    var passwordInput = document.getElementById('adminPassword');
    var loginError = document.getElementById('adminLoginError');
    var dataError = document.getElementById('adminDataError');
    var loginSubmit = document.getElementById('adminLoginSubmit');
    var logoutBtn = document.getElementById('adminLogoutBtn');
    var refreshBtn = document.getElementById('adminRefreshBtn');

    var totalLeadsEl = document.getElementById('totalLeadsCount');
    var totalRegEl = document.getElementById('totalRegistrationsCount');
    var leadsBody = document.getElementById('leadsTableBody');
    var regBody = document.getElementById('registrationsTableBody');

    if (!loginForm) return;

    function escapeHtml(str) {
      return String(str === null || str === undefined ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatDateTime(value) {
      if (!value) return '—';
      var normalized = String(value).replace(' ', 'T');
      var date = new Date(normalized);
      if (isNaN(date.getTime())) return escapeHtml(value);
      return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    }

    function renderLeads(leads) {
      var list = Array.isArray(leads) ? leads : [];
      if (totalLeadsEl) totalLeadsEl.textContent = String(list.length);
      if (!leadsBody) return;

      if (!list.length) {
        leadsBody.innerHTML =
          '<tr><td colspan="5" class="text-center py-4">No form downloads recorded yet.</td></tr>';
        return;
      }

      leadsBody.innerHTML = list
        .map(function (row) {
          return (
            '<tr>' +
              '<td class="fw-bold">' + escapeHtml(row.id) + '</td>' +
              '<td>' + escapeHtml(row.full_name) + '</td>' +
              '<td>' + escapeHtml(row.email) + '</td>' +
              '<td>' + escapeHtml(row.phone) + '</td>' +
              '<td>' + escapeHtml(formatDateTime(row.submitted_at)) + '</td>' +
            '</tr>'
          );
        })
        .join('');
    }

    function renderRegistrations(registrations) {
      var list = Array.isArray(registrations) ? registrations : [];
      if (totalRegEl) totalRegEl.textContent = String(list.length);
      if (!regBody) return;

      if (!list.length) {
        regBody.innerHTML =
          '<tr><td colspan="7" class="text-center py-4">No sporting interest registrations recorded yet.</td></tr>';
        return;
      }

      regBody.innerHTML = list
        .map(function (row) {
          var ageText =
            row.age !== null && row.age !== undefined && String(row.age).trim() !== ''
              ? escapeHtml(row.age)
              : '&mdash;';
          return (
            '<tr>' +
              '<td class="fw-bold">' + escapeHtml(row.id) + '</td>' +
              '<td>' + escapeHtml(row.full_name) + '</td>' +
              '<td>' + ageText + '</td>' +
              '<td>' + escapeHtml(row.phone) + '</td>' +
              '<td>' + escapeHtml(row.email) + '</td>' +
              '<td><span class="badge px-3 py-2" style="background-color: #1E40AF;">' +
                escapeHtml(row.sport_category) +
              '</span></td>' +
              '<td>' + escapeHtml(formatDateTime(row.submitted_at)) + '</td>' +
            '</tr>'
          );
        })
        .join('');
    }

    function showLoginError(msg) {
      if (loginError) {
        loginError.textContent = msg;
        loginError.classList.remove('d-none');
      }
    }

    function showDataError(msg) {
      if (dataError) {
        dataError.textContent = msg;
        dataError.classList.remove('d-none');
      }
    }

    function hideDataError() {
      if (dataError) {
        dataError.textContent = '';
        dataError.classList.add('d-none');
      }
    }

    function loadDashboardData(supabaseClient) {
      hideDataError();
      if (refreshBtn) refreshBtn.disabled = true;

      return Promise.all([
        supabaseClient
          .from('membership_applications')
          .select('*')
          .order('id', { ascending: false }),
        supabaseClient
          .from('sport_interest_registrations')
          .select('*')
          .order('id', { ascending: false })
      ])
        .then(function (results) {
          var leadsRes = results[0];
          var regRes = results[1];

          var errors = [];
          if (leadsRes.error) errors.push('Form Download Leads: ' + leadsRes.error.message);
          if (regRes.error) errors.push('Sporting Interest Registrations: ' + regRes.error.message);

          if (errors.length) {
            showDataError(errors.join(' | '));
          }

          renderLeads(leadsRes.data || []);
          renderRegistrations(regRes.data || []);
        })
        .catch(function (err) {
          showDataError(
            (err && err.message) || 'Failed to load dashboard data from Supabase.'
          );
        })
        .finally(function () {
          if (refreshBtn) refreshBtn.disabled = false;
        });
    }

    function showLogin() {
      var supabaseClient =
        typeof window.getGhcsaSupabase === 'function' ? window.getGhcsaSupabase() : null;
      if (supabaseClient && supabaseClient.auth) {
        supabaseClient.auth.signOut().catch(function () {});
      }

      if (dashboardSection) dashboardSection.classList.add('d-none');
      if (loginSection) loginSection.classList.remove('d-none');
      if (logoutBtn) logoutBtn.classList.add('d-none');
      if (refreshBtn) refreshBtn.classList.add('d-none');
      hideDataError();

      if (leadsBody) {
        leadsBody.innerHTML = '<tr><td colspan="5" class="text-center py-4">Signed out.</td></tr>';
      }
      if (regBody) {
        regBody.innerHTML = '<tr><td colspan="7" class="text-center py-4">Signed out.</td></tr>';
      }
      if (loginError) {
        loginError.textContent = '';
        loginError.classList.add('d-none');
      }
      if (passwordInput) {
        passwordInput.value = '';
      }
      if (emailInput) {
        emailInput.focus();
      }
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', showLogin);
    }

    if (refreshBtn) {
      refreshBtn.addEventListener('click', function () {
        var supabaseClient =
          typeof window.getGhcsaSupabase === 'function' ? window.getGhcsaSupabase() : null;
        if (supabaseClient) {
          loadDashboardData(supabaseClient);
        }
      });
    }

    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (loginError) loginError.classList.add('d-none');

      var email = emailInput ? emailInput.value.trim() : '';
      var password = passwordInput ? passwordInput.value : '';

      if (!email || !password) {
        showLoginError('Please enter both admin email and password.');
        if (!email && emailInput) emailInput.focus();
        else if (passwordInput) passwordInput.focus();
        return;
      }

      var supabaseClient =
        typeof window.getGhcsaSupabase === 'function' ? window.getGhcsaSupabase() : null;

      if (!supabaseClient) {
        showLoginError('Supabase client failed to load. Please check your internet connection.');
        return;
      }

      var defaultBtnHtml = loginSubmit ? loginSubmit.innerHTML : '';
      if (loginSubmit) {
        loginSubmit.disabled = true;
        loginSubmit.innerHTML = '<i class="bi bi-hourglass-split" aria-hidden="true"></i> SIGNING IN...';
      }

      supabaseClient.auth
        .signInWithPassword({ email: email, password: password })
        .then(function (authRes) {
          if (authRes.error || !authRes.data || !authRes.data.session) {
            throw new Error(
              (authRes.error && authRes.error.message) || 'Invalid admin email or password.'
            );
          }

          if (loginSection) loginSection.classList.add('d-none');
          if (dashboardSection) dashboardSection.classList.remove('d-none');
          if (logoutBtn) logoutBtn.classList.remove('d-none');
          if (refreshBtn) refreshBtn.classList.remove('d-none');

          return loadDashboardData(supabaseClient);
        })
        .catch(function (err) {
          showLoginError((err && err.message) || 'Invalid admin email or password.');
          if (passwordInput) passwordInput.focus();
        })
        .finally(function () {
          if (loginSubmit) {
            loginSubmit.disabled = false;
            loginSubmit.innerHTML = defaultBtnHtml;
          }
        });
    });
  });
})();
