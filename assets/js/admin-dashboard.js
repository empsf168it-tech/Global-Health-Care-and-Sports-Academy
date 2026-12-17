/**
 * GLOBAL HEALTH CARE & SPORTS ACADEMY
 * Admin Dashboard Controller (Works on both PHP/MySQL XAMPP and Static GitHub Pages)
 */
(function () {
  'use strict';

  var ADMIN_PASS = 'ghcsa2026';
  var STORAGE_LEADS_KEY = 'ghcsa_static_form_leads';
  var STORAGE_REG_KEY = 'ghcsa_static_sport_registrations';

  document.addEventListener('DOMContentLoaded', function () {
    var loginSection = document.getElementById('adminLoginSection');
    var dashboardSection = document.getElementById('adminDashboardSection');
    var loginForm = document.getElementById('adminLoginForm');
    var passwordInput = document.getElementById('adminPassword');
    var loginError = document.getElementById('adminLoginError');
    var loginSubmit = document.getElementById('adminLoginSubmit');
    var logoutBtn = document.getElementById('adminLogoutBtn');
    var staticNotice = document.getElementById('adminStaticNotice');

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

    function readLocalList(key) {
      try {
        var raw = window.localStorage.getItem(key);
        var parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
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

    function showDashboard(leads, registrations, isStaticMode) {
      renderLeads(leads);
      renderRegistrations(registrations);

      if (staticNotice) {
        staticNotice.classList.toggle('d-none', !isStaticMode);
      }
      if (loginSection) loginSection.classList.add('d-none');
      if (dashboardSection) dashboardSection.classList.remove('d-none');
      if (logoutBtn) logoutBtn.classList.remove('d-none');
    }

    function showLogin() {
      if (dashboardSection) dashboardSection.classList.add('d-none');
      if (loginSection) loginSection.classList.remove('d-none');
      if (logoutBtn) logoutBtn.classList.add('d-none');
      if (loginError) {
        loginError.textContent = '';
        loginError.classList.add('d-none');
      }
      if (passwordInput) {
        passwordInput.value = '';
        passwordInput.focus();
      }
    }

    function showLoginError(msg) {
      if (loginError) {
        loginError.textContent = msg;
        loginError.classList.remove('d-none');
      }
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', showLogin);
    }

    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (loginError) loginError.classList.add('d-none');

      var enteredPassword = passwordInput ? passwordInput.value : '';
      if (!enteredPassword) {
        showLoginError('Please enter the admin password.');
        if (passwordInput) passwordInput.focus();
        return;
      }

      var defaultBtnHtml = loginSubmit ? loginSubmit.innerHTML : '';
      if (loginSubmit) {
        loginSubmit.disabled = true;
        loginSubmit.innerHTML = '<i class="bi bi-hourglass-split" aria-hidden="true"></i> VERIFYING...';
      }

      var body = new URLSearchParams();
      body.append('password', enteredPassword);

      fetch('admin_api.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
        },
        body: body.toString()
      })
        .then(function (response) {
          var contentType = (response.headers.get('content-type') || '').toLowerCase();
          return response.text().then(function (rawText) {
            var trimmed = (rawText || '').trim();
            var parsed = null;
            if (trimmed && (contentType.indexOf('application/json') !== -1 || trimmed.charAt(0) === '{')) {
              try {
                parsed = JSON.parse(trimmed);
              } catch (e) {
                parsed = null;
              }
            }
            return { ok: response.ok, status: response.status, data: parsed };
          });
        })
        .then(function (result) {
          // Live PHP/MySQL server response
          if (result.data) {
            if (!result.ok || result.data.status !== 'success') {
              showLoginError(result.data.message || 'Wrong password! Please try again.');
              if (passwordInput) passwordInput.focus();
              return;
            }
            showDashboard(result.data.leads, result.data.registrations, false);
            return;
          }

          // Static host fallback (GitHub Pages where PHP does not run)
          if (enteredPassword !== ADMIN_PASS) {
            showLoginError('Wrong password! Please try again.');
            if (passwordInput) passwordInput.focus();
            return;
          }
          showDashboard(
            readLocalList(STORAGE_LEADS_KEY),
            readLocalList(STORAGE_REG_KEY),
            true
          );
        })
        .catch(function () {
          // Offline / static fallback
          if (enteredPassword !== ADMIN_PASS) {
            showLoginError('Wrong password! Please try again.');
            if (passwordInput) passwordInput.focus();
            return;
          }
          showDashboard(
            readLocalList(STORAGE_LEADS_KEY),
            readLocalList(STORAGE_REG_KEY),
            true
          );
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
