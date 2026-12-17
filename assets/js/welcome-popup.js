/**
 * GLOBAL HEALTH CARE & SPORTS ACADEMY
 * Isolated Welcome / Registration Enquiry Popup Controller (Homepage Only)
 */
(function () {
  'use strict';

  function initWelcomeEnquiryPopup() {
    var overlay = document.getElementById('ghcsaWelcomePopup');
    var form = document.getElementById('ghcsaWelcomeForm');
    if (!overlay || !form) return;

    var closeBtn = document.getElementById('ghcsaWelcomeClose');
    var continueBtn = document.getElementById('ghcsaWelcomeContinueBtn');
    var submitBtn = document.getElementById('ghcsaWelcomeSubmitBtn');
    var submitErrorEl = document.getElementById('ghcsaWelcomeSubmitError');
    var successPanel = document.getElementById('ghcsaWelcomeSuccess');
    var successTitleEl = successPanel ? successPanel.querySelector('.ghcsa-welcome-success-title') : null;
    var successTextEl = successPanel ? successPanel.querySelector('.ghcsa-welcome-success-text') : null;
    var summaryContainer = document.getElementById('ghcsaWelcomeSummary');
    var mailtoLink = document.getElementById('ghcsaWelcomeMailto');
    var copyBtn = document.getElementById('ghcsaWelcomeCopyBtn');

    var nameInput = document.getElementById('welcomeFullName');
    var ageInput = document.getElementById('welcomeAge');
    var mobileInput = document.getElementById('welcomeMobile');
    var emailInput = document.getElementById('welcomeEmail');
    var sportInput = document.getElementById('welcomeSportCategory');

    var nameError = document.getElementById('welcomeFullNameError');
    var ageError = document.getElementById('welcomeAgeError');
    var mobileError = document.getElementById('welcomeMobileError');
    var emailError = document.getElementById('welcomeEmailError');
    var sportError = document.getElementById('welcomeSportCategoryError');

    var sportChips = overlay.querySelectorAll('.ghcsa-welcome-chip');

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var mobileAllowedCharsRegex = /^[+]?[\d\s\-()]+$/;
    var lastFocusedElement = null;
    var lastSubmittedPlainText = '';
    var isSubmitting = false;
    var defaultSubmitHtml = submitBtn ? submitBtn.innerHTML : 'SUBMIT YOUR INTEREST';

    function setFieldError(input, errorEl, message) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('is-visible');
      }
    }

    function setFieldValid(input, errorEl) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      input.setAttribute('aria-invalid', 'false');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
      }
    }

    function validateFullName() {
      var val = nameInput.value.trim();
      if (!val) {
        setFieldError(nameInput, nameError, 'Please enter your full name.');
        return false;
      }
      if (val.length < 2 || !/[a-zA-Z]/.test(val)) {
        setFieldError(nameInput, nameError, 'Please enter a valid full name (at least 2 letters).');
        return false;
      }
      setFieldValid(nameInput, nameError);
      return true;
    }

    function validateAge() {
      if (!ageInput) return true;
      var raw = ageInput.value.trim();
      if (!raw) {
        setFieldError(ageInput, ageError, 'Please enter your age.');
        return false;
      }
      var ageNum = Number(raw);
      if (!/^\d+$/.test(raw) || isNaN(ageNum) || ageNum < 4 || ageNum > 100) {
        setFieldError(ageInput, ageError, 'Enter a valid age (4–100).');
        return false;
      }
      setFieldValid(ageInput, ageError);
      return true;
    }

    function validateMobile() {
      var raw = mobileInput.value.trim();
      if (!raw) {
        setFieldError(mobileInput, mobileError, 'Please enter your mobile number.');
        return false;
      }
      if (!mobileAllowedCharsRegex.test(raw)) {
        setFieldError(mobileInput, mobileError, 'Please enter digits only (optional + country code).');
        return false;
      }
      var digits = raw.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        setFieldError(mobileInput, mobileError, 'Please enter a valid 10-digit mobile number.');
        return false;
      }
      if (/^(\d)\1{9,}$/.test(digits)) {
        setFieldError(mobileInput, mobileError, 'Please enter a valid active mobile number.');
        return false;
      }
      if (digits.length === 10 && !/^[6-9]\d{9}$/.test(digits)) {
        setFieldError(mobileInput, mobileError, 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
        return false;
      }
      setFieldValid(mobileInput, mobileError);
      return true;
    }

    function validateEmail() {
      var val = emailInput.value.trim();
      if (!val) {
        setFieldError(emailInput, emailError, 'Please enter your email address.');
        return false;
      }
      if (!emailRegex.test(val)) {
        setFieldError(emailInput, emailError, 'Please enter a valid email address (e.g., name@example.com).');
        return false;
      }
      setFieldValid(emailInput, emailError);
      return true;
    }

    function validateSportCategory() {
      var val = sportInput.value.trim();
      if (!val) {
        setFieldError(sportInput, sportError, 'Please type your interested sport category.');
        return false;
      }
      if (val.length < 2 || !/[a-zA-Z]/.test(val)) {
        setFieldError(sportInput, sportError, 'Please enter a valid sport category name.');
        return false;
      }
      setFieldValid(sportInput, sportError);
      return true;
    }

    function syncSelectedChips() {
      var typed = sportInput.value.trim().toLowerCase();
      sportChips.forEach(function (chip) {
        var chipVal = (chip.getAttribute('data-sport-value') || '').trim().toLowerCase();
        chip.classList.toggle('is-selected', Boolean(typed) && typed === chipVal);
      });
    }

    function openPopup() {
      if (overlay.classList.contains('is-open')) return;
      lastFocusedElement = document.activeElement;
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('ghcsa-welcome-open');

      setTimeout(function () {
        if (nameInput && form.style.display !== 'none') {
          nameInput.focus({ preventScroll: true });
        } else if (closeBtn) {
          closeBtn.focus({ preventScroll: true });
        }
      }, 120);
    }

    function closePopup() {
      if (!overlay.classList.contains('is-open')) return;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('ghcsa-welcome-open');

      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus({ preventScroll: true });
      }
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    // Close triggers
    if (closeBtn) {
      closeBtn.addEventListener('click', closePopup);
    }
    if (continueBtn) {
      continueBtn.addEventListener('click', closePopup);
    }
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) {
        closePopup();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && overlay.classList.contains('is-open')) {
        closePopup();
      }
    });

    // Clickable sport suggestion chips (free-text input remains fully editable for any custom sport)
    sportChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var sportValue = chip.getAttribute('data-sport-value') || '';
        sportInput.value = sportValue;
        syncSelectedChips();
        validateSportCategory();
        sportInput.focus();
      });
    });

    // Live field validation
    nameInput.addEventListener('blur', validateFullName);
    nameInput.addEventListener('input', function () {
      if (nameInput.classList.contains('is-invalid')) validateFullName();
    });

    if (ageInput) {
      ageInput.addEventListener('blur', validateAge);
      ageInput.addEventListener('input', function () {
        if (ageInput.classList.contains('is-invalid')) validateAge();
      });
    }

    mobileInput.addEventListener('blur', validateMobile);
    mobileInput.addEventListener('input', function () {
      if (mobileInput.classList.contains('is-invalid')) validateMobile();
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function () {
      if (emailInput.classList.contains('is-invalid')) validateEmail();
    });

    sportInput.addEventListener('blur', validateSportCategory);
    sportInput.addEventListener('input', function () {
      syncSelectedChips();
      if (sportInput.classList.contains('is-invalid')) validateSportCategory();
    });

    // Copy summary button
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!lastSubmittedPlainText) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastSubmittedPlainText).then(function () {
            copyBtn.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i> Copied';
            setTimeout(function () {
              copyBtn.innerHTML = '<i class="bi bi-clipboard" aria-hidden="true"></i> Copy Details';
            }, 2500);
          });
        }
      });
    }

    // Form submission handler
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (isSubmitting) return;

      if (submitErrorEl) {
        submitErrorEl.textContent = '';
        submitErrorEl.classList.remove('is-visible');
      }

      var isNameOk = validateFullName();
      var isAgeOk = validateAge();
      var isMobileOk = validateMobile();
      var isEmailOk = validateEmail();
      var isSportOk = validateSportCategory();

      if (!isNameOk) {
        nameInput.focus();
        return;
      }
      if (!isAgeOk) {
        ageInput.focus();
        return;
      }
      if (!isMobileOk) {
        mobileInput.focus();
        return;
      }
      if (!isEmailOk) {
        emailInput.focus();
        return;
      }
      if (!isSportOk) {
        sportInput.focus();
        return;
      }

      var payload = {
        fullName: nameInput.value.trim(),
        age: ageInput ? ageInput.value.trim() : '',
        mobile: mobileInput.value.trim(),
        email: emailInput.value.trim(),
        sportCategory: sportInput.value.trim(),
        submittedAt: new Date().toISOString()
      };

      var postData = new URLSearchParams();
      postData.append('fullName', payload.fullName);
      postData.append('age', payload.age);
      postData.append('mobile', payload.mobile);
      postData.append('email', payload.email);
      postData.append('sportCategory', payload.sportCategory);

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'SAVING... <i class="bi bi-hourglass-split" aria-hidden="true"></i>';
      }

      function saveToStaticFallbackStorage() {
        try {
          var key = 'ghcsa_static_sport_registrations';
          var raw = window.localStorage.getItem(key);
          var list = raw ? JSON.parse(raw) : [];
          if (!Array.isArray(list)) list = [];
          list.unshift({
            id: list.length + 1,
            full_name: payload.fullName,
            age: payload.age,
            phone: payload.mobile,
            email: payload.email,
            sport_category: payload.sportCategory,
            submitted_at: payload.submittedAt
          });
          window.localStorage.setItem(key, JSON.stringify(list));
        } catch (e) {
          // Ignore storage quota or private-mode errors
        }
      }

      function showConfirmationPanel(savedToServer) {
        if (!savedToServer) {
          saveToStaticFallbackStorage();
        }
        // Dispatch custom event for analytics or future hooks
        document.dispatchEvent(
          new CustomEvent('ghcsa:welcomeEnquirySubmitted', {
            detail: Object.assign({ savedToServer: savedToServer }, payload)
          })
        );

        if (successTitleEl) {
          successTitleEl.textContent = savedToServer
            ? 'Registration Saved Successfully'
            : 'Details Validated (Static Preview)';
        }
        if (successTextEl) {
          successTextEl.innerHTML = savedToServer
            ? 'Thank you for registering your sporting interest! Your details have been successfully saved to our academy database, and our team will reach out to you soon. You can also copy your summary below.'
            : 'Your sporting interest details are validated below. Because this static host does not run PHP/MySQL, your submission was not saved to a database—please copy your details below and share them via <strong>globalhcsa@gmail.com</strong> or call <strong>98410 25254</strong>.';
        }

        if (summaryContainer) {
          summaryContainer.innerHTML =
            '<div class="ghcsa-welcome-summary-row">' +
              '<span class="ghcsa-welcome-summary-label">Full Name</span>' +
              '<span class="ghcsa-welcome-summary-value">' + escapeHtml(payload.fullName) + '</span>' +
            '</div>' +
            '<div class="ghcsa-welcome-summary-row">' +
              '<span class="ghcsa-welcome-summary-label">Age</span>' +
              '<span class="ghcsa-welcome-summary-value">' + escapeHtml(payload.age) + '</span>' +
            '</div>' +
            '<div class="ghcsa-welcome-summary-row">' +
              '<span class="ghcsa-welcome-summary-label">Mobile Number</span>' +
              '<span class="ghcsa-welcome-summary-value">' + escapeHtml(payload.mobile) + '</span>' +
            '</div>' +
            '<div class="ghcsa-welcome-summary-row">' +
              '<span class="ghcsa-welcome-summary-label">Email Address</span>' +
              '<span class="ghcsa-welcome-summary-value">' + escapeHtml(payload.email) + '</span>' +
            '</div>' +
            '<div class="ghcsa-welcome-summary-row">' +
              '<span class="ghcsa-welcome-summary-label">Sport Category</span>' +
              '<span class="ghcsa-welcome-summary-value">' + escapeHtml(payload.sportCategory) + '</span>' +
            '</div>';
        }

        lastSubmittedPlainText =
          'Sports Interest Registration - Global Health Care & Sports Academy\n' +
          'Full Name: ' + payload.fullName + '\n' +
          'Age: ' + payload.age + '\n' +
          'Mobile Number: ' + payload.mobile + '\n' +
          'Email Address: ' + payload.email + '\n' +
          'Sport Category: ' + payload.sportCategory;

        if (mailtoLink) {
          var subject = encodeURIComponent(
            'Sports Interest Enquiry (' + payload.sportCategory + ') – Global Health Care & Sports Academy'
          );
          var body = encodeURIComponent(
            'Dear Global Health Care & Sports Academy Team,\n\n' +
            'I would like to register my interest in joining the academy. Here are my details:\n\n' +
            'Full Name: ' + payload.fullName + '\n' +
            'Age: ' + payload.age + '\n' +
            'Mobile Number: ' + payload.mobile + '\n' +
            'Email Address: ' + payload.email + '\n' +
            'Sport Category: ' + payload.sportCategory + '\n\n' +
            'Warm regards,\n' + payload.fullName
          );
          mailtoLink.setAttribute('href', 'mailto:globalhcsa@gmail.com?subject=' + subject + '&body=' + body);
        }

        form.style.display = 'none';
        if (successPanel) {
          successPanel.classList.add('is-visible');
        }
      }

      fetch('submit_sport_interest.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
        },
        body: postData.toString()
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
            return {
              ok: response.ok,
              status: response.status,
              data: parsed
            };
          });
        })
        .then(function (result) {
          // Non-JSON response (e.g. GitHub Pages 405 HTML page or raw PHP source when PHP is unavailable)
          if (!result.data) {
            showConfirmationPanel(false);
            return;
          }

          if (!result.ok || result.data.status !== 'success') {
            var errMsg =
              result.data.message ||
              'Unable to save your registration right now. Please try again.';
            throw new Error(errMsg);
          }

          showConfirmationPanel(true);
        })
        .catch(function (error) {
          // Network/offline error where PHP endpoint cannot be reached
          if (error && error.name === 'TypeError') {
            showConfirmationPanel(false);
            return;
          }
          if (submitErrorEl) {
            submitErrorEl.textContent =
              error && error.message
                ? error.message
                : 'Unable to save your registration right now. Please try again.';
            submitErrorEl.classList.add('is-visible');
          }
        })
        .finally(function () {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = defaultSubmitHtml;
          }
        });
    });

    // Display automatically after the homepage finishes loading
    function scheduleAutoOpen() {
      setTimeout(openPopup, 500);
    }

    if (document.readyState === 'complete') {
      scheduleAutoOpen();
    } else {
      window.addEventListener('load', scheduleAutoOpen, { once: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWelcomeEnquiryPopup);
  } else {
    initWelcomeEnquiryPopup();
  }
})();
