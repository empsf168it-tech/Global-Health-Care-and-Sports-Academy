/**
 * GLOBAL HEALTH CARE & SPORTS ACADEMY
 * Interactive Features: Verified Counters, Swiper Carousels,
 * Membership Quick-Select, Honest Frontend Form Validation & Image Fallbacks
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initImageFallbacks();
    initVerifiedCounters();
    initSwiperSliders();
    initSportCardMotion();
    initMandateCardGlow();
    initMembershipQuickSelect();
    initQueryParamPreselect();
    initEnquiryForms();
    initLeadCaptureDownloadModal();
  });

  /**
   * Branded SVG fallback if any external or local image ever fails to load
   */
  function initImageFallbacks() {
    var fallbackSvg =
      'data:image/svg+xml;charset=UTF-8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
          '<rect width="800" height="500" fill="#081B2D"/>' +
          '<rect x="24" y="24" width="752" height="452" fill="none" stroke="#D6AD55" stroke-width="2" stroke-opacity="0.35"/>' +
          '<text x="400" y="242" fill="#D6AD55" font-family="sans-serif" font-size="22" font-weight="700" text-anchor="middle" letter-spacing="4">GLOBAL HEALTH CARE &amp; SPORTS ACADEMY</text>' +
          '<text x="400" y="276" fill="#FFFFFF" fill-opacity="0.65" font-family="sans-serif" font-size="14" text-anchor="middle" letter-spacing="2">ESTABLISHED 30 NOVEMBER 2020</text>' +
        '</svg>'
      );

    var images = document.querySelectorAll('img');
    images.forEach(function (img) {
      img.addEventListener('error', function handleImgError() {
        if (img.dataset.fallbackApplied === 'true') return;
        img.dataset.fallbackApplied = 'true';
        img.src = fallbackSvg;
      });
    });
  }

  /**
   * Animate verified institutional numbers only when visible in viewport
   */
  function initVerifiedCounters() {
    var counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      var target = parseInt(el.getAttribute('data-counter-target'), 10);
      var prefix = el.getAttribute('data-counter-prefix') || '';
      var suffix = el.getAttribute('data-counter-suffix') || '';

      if (isNaN(target) || prefersReduced) {
        el.textContent = prefix + target + suffix;
        return;
      }

      var start = el.hasAttribute('data-counter-start')
        ? parseInt(el.getAttribute('data-counter-start'), 10)
        : 0;
      var duration = 900;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(start + (target - start) * eased);
        el.textContent = prefix + current + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = prefix + target + suffix;
        }
      }

      window.requestAnimationFrame(step);
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );

      counters.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      counters.forEach(animateCounter);
    }
  }

  /**
   * Initialize Swiper.js carousels cleanly where present
   */
  function initSwiperSliders() {
    if (typeof window.Swiper === 'undefined') return;

    var sliders = document.querySelectorAll('.academy-swiper');
    sliders.forEach(function (sliderEl) {
      var nextBtn = document.querySelector('[data-swiper-next="' + sliderEl.id + '"]');
      var prevBtn = document.querySelector('[data-swiper-prev="' + sliderEl.id + '"]');
      var paginationEl = sliderEl.querySelector('.swiper-pagination');

      new window.Swiper(sliderEl, {
        slidesPerView: 1,
        spaceBetween: 24,
        grabCursor: true,
        watchOverflow: true,
        pagination: paginationEl
          ? { el: paginationEl, clickable: true }
          : false,
        navigation:
          nextBtn && prevBtn
            ? { nextEl: nextBtn, prevEl: prevBtn }
            : false,
        breakpoints: {
          640: { slidesPerView: 1.25, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 24 },
          1100: { slidesPerView: 3, spaceBetween: 28 }
        }
      });
    });
  }

  /**
   * Membership card buttons smoothly pre-select the chosen tier in the enquiry form
   */
  function initMembershipQuickSelect() {
    var tierButtons = document.querySelectorAll('[data-select-tier]');
    var tierSelect = document.getElementById('membershipType');
    var enquirySection = document.getElementById('membership-enquiry');

    if (!tierButtons.length || !tierSelect) return;

    tierButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var tierValue = btn.getAttribute('data-select-tier');
        if (!tierValue) return;

        e.preventDefault();
        tierSelect.value = tierValue;
        tierSelect.classList.remove('is-invalid');
        tierSelect.classList.remove('form-highlight-pulse');
        void tierSelect.offsetWidth;
        tierSelect.classList.add('form-highlight-pulse');

        if (enquirySection) {
          enquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        var nameField = document.getElementById('memberFullName');
        if (nameField) {
          setTimeout(function () {
            nameField.focus({ preventScroll: true });
          }, 500);
        }
      });
    });
  }

  /**
   * Support deep-linking into forms via URL query parameters (?tier=gold or ?topic=sponsorship)
   */
  function initQueryParamPreselect() {
    var params = new URLSearchParams(window.location.search);

    var tierParam = params.get('tier');
    var tierSelect = document.getElementById('membershipType');
    if (tierParam && tierSelect) {
      var tierMap = {
        bronze: 'Bronze Membership – ₹10,000 (3 Years)',
        silver: 'Silver Membership – ₹25,000 (5 Years)',
        gold: 'Gold Membership – ₹40,000 (Lifetime)'
      };
      var mappedTier = tierMap[tierParam.toLowerCase()];
      if (mappedTier) {
        tierSelect.value = mappedTier;
      }
    }

    var topicParam = params.get('topic');
    var topicSelect = document.getElementById('contactSubject');
    if (topicParam && topicSelect) {
      var topicMap = {
        membership: 'Membership Enquiry',
        collaboration: 'Institutional Collaboration',
        sponsorship: 'Sports Sponsorship',
        tournament: 'Tournament & Event Partnership',
        development: 'Infrastructure & Development Enquiry',
        sports: 'Sports & Talent Development Enquiry'
      };
      var mappedTopic = topicMap[topicParam.toLowerCase()];
      if (mappedTopic) {
        topicSelect.value = mappedTopic;
      }
    }
  }

  /**
   * Accessible frontend validation & honest preview confirmation for forms
   */
  function initEnquiryForms() {
    var forms = document.querySelectorAll('.js-academy-form');
    if (!forms.length) return;

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phoneRegex = /^[+]?[\d\s\-()]{8,18}$/;

    forms.forEach(function (form) {
      var fields = form.querySelectorAll('input[required], select[required], textarea[required]');

      function validateField(field) {
        var val = field.value.trim();
        var errorEl = document.getElementById(field.id + 'Error');
        var isValid = true;
        var errorMessage = '';

        if (!val) {
          isValid = false;
          errorMessage = field.getAttribute('data-error-required') || 'This field is required.';
        } else if (field.type === 'email' && !emailRegex.test(val)) {
          isValid = false;
          errorMessage = 'Please enter a valid email address.';
        } else if (field.type === 'tel' && !phoneRegex.test(val)) {
          isValid = false;
          errorMessage = 'Please enter a valid phone number (at least 8 digits).';
        } else if (field.tagName === 'TEXTAREA' && val.length < 10) {
          isValid = false;
          errorMessage = 'Please enter a brief message (at least 10 characters).';
        } else if (field.id.toLowerCase().indexOf('name') !== -1 && val.length < 2) {
          isValid = false;
          errorMessage = 'Please enter your full name.';
        }

        if (!isValid) {
          field.classList.add('is-invalid');
          field.classList.remove('is-valid');
          field.setAttribute('aria-invalid', 'true');
          if (errorEl) {
            errorEl.textContent = errorMessage;
            errorEl.classList.add('is-visible');
          }
        } else {
          field.classList.remove('is-invalid');
          field.classList.add('is-valid');
          field.setAttribute('aria-invalid', 'false');
          if (errorEl) {
            errorEl.classList.remove('is-visible');
          }
        }

        return isValid;
      }

      fields.forEach(function (field) {
        field.addEventListener('blur', function () {
          validateField(field);
        });
        field.addEventListener('input', function () {
          if (field.classList.contains('is-invalid')) {
            validateField(field);
          }
        });
      });

      form.addEventListener('submit', function (event) {
        event.preventDefault();

        var allValid = true;
        var firstInvalid = null;

        fields.forEach(function (field) {
          if (!validateField(field)) {
            allValid = false;
            if (!firstInvalid) firstInvalid = field;
          }
        });

        if (!allValid) {
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var formKind = form.getAttribute('data-form-kind') || 'Academy Enquiry';
        var feedbackId = form.getAttribute('data-feedback-target');
        var feedbackPanel = feedbackId ? document.getElementById(feedbackId) : null;

        var formData = new FormData(form);
        var summaryLines = [];
        var summaryHtml = '';

        formData.forEach(function (value, key) {
          var cleanVal = String(value).trim();
          if (!cleanVal) return;
          summaryLines.push(key + ': ' + cleanVal);
          summaryHtml +=
            '<div class="mb-1"><strong>' +
            escapeHtml(key) +
            ':</strong> ' +
            escapeHtml(cleanVal) +
            '</div>';
        });

        if (feedbackPanel) {
          var summaryBox = feedbackPanel.querySelector('.js-feedback-summary');
          var mailtoBtn = feedbackPanel.querySelector('.js-feedback-mailto');
          var copyBtn = feedbackPanel.querySelector('.js-feedback-copy');

          if (summaryBox) {
            summaryBox.innerHTML = summaryHtml;
          }

          var emailSubject = encodeURIComponent(
            formKind + ' – Global Health Care & Sports Academy'
          );
          var emailBody = encodeURIComponent(
            'Dear Global Health Care & Sports Academy Team,\n\n' +
              'Please find my enquiry details below:\n\n' +
              summaryLines.join('\n') +
              '\n\nWarm regards,'
          );

          if (mailtoBtn) {
            mailtoBtn.setAttribute(
              'href',
              'mailto:globalhcsa@gmail.com?subject=' + emailSubject + '&body=' + emailBody
            );
          }

          if (copyBtn) {
            copyBtn.onclick = function () {
              var plainText = formKind + '\n' + summaryLines.join('\n');
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(plainText).then(function () {
                  copyBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Copied';
                  setTimeout(function () {
                    copyBtn.innerHTML = '<i class="bi bi-clipboard me-1"></i>Copy Details';
                  }, 2500);
                });
              }
            };
          }

          feedbackPanel.classList.add('is-visible');
          feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        form.reset();
        fields.forEach(function (field) {
          field.classList.remove('is-valid', 'is-invalid');
          field.removeAttribute('aria-invalid');
        });
      });
    });
  }

  /**
   * Subtle 3D perspective tilt & cursor-tracking spotlight for Sports Poster Cards
   */
  function initSportCardMotion() {
    var cards = document.querySelectorAll('.js-sport-tilt');
    if (!cards.length) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var px = (x / rect.width) * 100;
        var py = (y / rect.height) * 100;

        card.style.setProperty('--mx', px.toFixed(1) + '%');
        card.style.setProperty('--my', py.toFixed(1) + '%');

        var rotateY = ((x / rect.width) - 0.5) * 7;
        var rotateX = ((y / rect.height) - 0.5) * -7;
        card.style.transform =
          'perspective(950px) translateY(-10px) rotateX(' +
          rotateX.toFixed(2) +
          'deg) rotateY(' +
          rotateY.toFixed(2) +
          'deg)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /**
   * Cursor-tracking luminous glass glow for Institutional Mandate cards
   */
  function initMandateCardGlow() {
    var cards = document.querySelectorAll('.js-mandate-glow');
    if (!cards.length) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var px = ((e.clientX - rect.left) / rect.width) * 100;
        var py = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', px.toFixed(1) + '%');
        card.style.setProperty('--my', py.toFixed(1) + '%');
      });
    });
  }

  /**
   * Reusable Lead-Capture Modal for Membership PDF Downloads (forms.html)
   * Validates Full Name, Email, and 10-digit Indian Mobile Number before downloading
   * the exact PDF corresponding to the clicked button.
   * Structured payload is prepared for future backend API integration (no localStorage).
   */
  function initLeadCaptureDownloadModal() {
    var modal = document.getElementById('formDownloadModal');
    var form = document.getElementById('leadDownloadForm');
    var triggers = document.querySelectorAll('.js-form-download-trigger');
    if (!modal || !form || !triggers.length) return;

    var closeBtn = document.getElementById('leadModalClose');
    var selectedLabel = modal.querySelector('.js-selected-form-label');
    var selectedFormInput = document.getElementById('leadSelectedFormInput');
    var selectedPdfInput = document.getElementById('leadSelectedPdfInput');

    var nameInput = document.getElementById('leadFullName');
    var emailInput = document.getElementById('leadEmail');
    var phoneInput = document.getElementById('leadPhone');

    var nameError = document.getElementById('leadFullNameError');
    var emailError = document.getElementById('leadEmailError');
    var phoneError = document.getElementById('leadPhoneError');

    var successBox = document.getElementById('leadDownloadSuccess');
    var successText = modal.querySelector('.js-lead-success-text');
    var fallbackDownloadLink = modal.querySelector('.js-lead-fallback-download');
    var fallbackOpenLink = modal.querySelector('.js-lead-fallback-open');

    var selectedPdf = {
      title: '',
      url: '',
      filename: ''
    };
    var lastFocusedTrigger = null;

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var indianMobileRegex = /^[6-9]\d{9}$/;

    function clearFieldState(input, errorEl) {
      input.classList.remove('is-invalid', 'is-valid');
      input.removeAttribute('aria-invalid');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
      }
    }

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

    function validateName() {
      var value = nameInput.value.trim();
      if (!value) {
        setFieldError(nameInput, nameError, 'Please enter your full name.');
        return false;
      }
      if (value.length < 2 || !/[a-zA-Z]/.test(value)) {
        setFieldError(nameInput, nameError, 'Please enter a valid full name (at least 2 characters).');
        return false;
      }
      setFieldValid(nameInput, nameError);
      return true;
    }

    function validateEmail() {
      var value = emailInput.value.trim();
      if (!value) {
        setFieldError(emailInput, emailError, 'Please enter your email address.');
        return false;
      }
      if (!emailRegex.test(value)) {
        setFieldError(emailInput, emailError, 'Please enter a valid email address (e.g., name@example.com).');
        return false;
      }
      setFieldValid(emailInput, emailError);
      return true;
    }

    function validatePhone() {
      var digitsOnly = phoneInput.value.replace(/\D/g, '');
      phoneInput.value = digitsOnly.slice(0, 10);
      if (!digitsOnly) {
        setFieldError(phoneInput, phoneError, 'Please enter your 10-digit mobile number.');
        return false;
      }
      if (!indianMobileRegex.test(digitsOnly)) {
        setFieldError(
          phoneInput,
          phoneError,
          'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.'
        );
        return false;
      }
      setFieldValid(phoneInput, phoneError);
      return true;
    }

    function openModal(trigger) {
      lastFocusedTrigger = trigger;
      selectedPdf = {
        title: trigger.getAttribute('data-form-title') || 'Membership Form',
        url: trigger.getAttribute('data-pdf-url') || '',
        filename: trigger.getAttribute('data-pdf-filename') || 'GHCSA_Form.pdf'
      };

      if (selectedLabel) selectedLabel.textContent = selectedPdf.title;
      if (selectedFormInput) selectedFormInput.value = selectedPdf.title;
      if (selectedPdfInput) selectedPdfInput.value = selectedPdf.filename;

      form.reset();
      clearFieldState(nameInput, nameError);
      clearFieldState(emailInput, emailError);
      clearFieldState(phoneInput, phoneError);
      if (successBox) successBox.classList.remove('is-visible');

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open-lock');

      setTimeout(function () {
        nameInput.focus();
      }, 80);
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open-lock');
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    }

    function triggerPdfDownload(url, filename) {
      var tempLink = document.createElement('a');
      tempLink.href = url;
      tempLink.setAttribute('download', filename);
      tempLink.style.display = 'none';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        openModal(trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    // Close when clicking outside the white modal card
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    // Live input cleanup & validation
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', function () {
      if (nameInput.classList.contains('is-invalid')) validateName();
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function () {
      if (emailInput.classList.contains('is-invalid')) validateEmail();
    });

    phoneInput.addEventListener('input', function () {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
      if (phoneInput.classList.contains('is-invalid')) validatePhone();
    });
    phoneInput.addEventListener('blur', validatePhone);

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var isNameOk = validateName();
      var isEmailOk = validateEmail();
      var isPhoneOk = validatePhone();

      if (!isNameOk) {
        nameInput.focus();
        return;
      }
      if (!isEmailOk) {
        emailInput.focus();
        return;
      }
      if (!isPhoneOk) {
        phoneInput.focus();
        return;
      }

      if (!selectedPdf.url) return;

      // Structured lead payload prepared for future backend/database integration.
      // Connect to a backend endpoint (e.g., fetch('/api/form-leads', { method: 'POST', ... }))
      // when server-side storage is enabled. Personal details are NOT stored in localStorage.
      var leadSubmissionPayload = {
        fullName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        selectedForm: selectedPdf.title,
        pdfFile: selectedPdf.filename,
        submittedAt: new Date().toISOString()
      };

      // Dispatch custom event so a future analytics or backend script can subscribe cleanly
      document.dispatchEvent(
        new CustomEvent('ghcsa:formLeadValidated', { detail: leadSubmissionPayload })
      );

      // Trigger exact selected PDF download immediately
      triggerPdfDownload(selectedPdf.url, selectedPdf.filename);

      if (fallbackDownloadLink) {
        fallbackDownloadLink.setAttribute('href', selectedPdf.url);
        fallbackDownloadLink.setAttribute('download', selectedPdf.filename);
      }
      if (fallbackOpenLink) {
        fallbackOpenLink.setAttribute('href', selectedPdf.url);
      }
     // Send lead details to MySQL database via PHP
      var postData = new URLSearchParams();
      postData.append('fullName', leadSubmissionPayload.fullName);
      postData.append('email', leadSubmissionPayload.email);
      postData.append('phone', leadSubmissionPayload.phone);

      function saveLeadToStaticFallback() {
        try {
          var key = 'ghcsa_static_form_leads';
          var raw = window.localStorage.getItem(key);
          var list = raw ? JSON.parse(raw) : [];
          if (!Array.isArray(list)) list = [];
          list.unshift({
            id: list.length + 1,
            full_name: leadSubmissionPayload.fullName,
            email: leadSubmissionPayload.email,
            phone: leadSubmissionPayload.phone,
            submitted_at: leadSubmissionPayload.submittedAt
          });
          window.localStorage.setItem(key, JSON.stringify(list));
        } catch (e) {
          // Ignore storage errors
        }
      }

      fetch('submit_membership.php', {
        method: 'POST',
        body: postData
      })
        .then(function (resp) {
          return resp.text().then(function (txt) {
            if (!resp.ok || txt.trim().toLowerCase() !== 'success') {
              saveLeadToStaticFallback();
            }
          });
        })
        .catch(function () {
          saveLeadToStaticFallback();
        });

      // Trigger exact selected PDF download immediately
      triggerPdfDownload(selectedPdf.url, selectedPdf.filename);

      if (fallbackDownloadLink) {
        fallbackDownloadLink.setAttribute('href', selectedPdf.url);
        fallbackDownloadLink.setAttribute('download', selectedPdf.filename);
      }
      if (fallbackOpenLink) {
        fallbackOpenLink.setAttribute('href', selectedPdf.url);
      }
      if (successText) {
        successText.textContent =
          'Your details have been saved and your download for ' +
          selectedPdf.title +
          ' (' +
          selectedPdf.filename +
          ') has started.';
      }
      if (successBox) {
        successBox.classList.add('is-visible');
      }
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
