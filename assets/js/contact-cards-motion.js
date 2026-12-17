/**
 * GLOBAL HEALTH CARE & SPORTS ACADEMY
 * Interactive 3D Perspective Tilt, Cursor Spotlight & Staggered Reveal
 * Strictly scoped to .contact-info-card (contact.html only)
 */
(function () {
  'use strict';

  function initContactCardMotion() {
    var cards = document.querySelectorAll('.contact-info-card');
    if (!cards.length) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Staggered entrance reveal when scrolling into the contact cards
    if (!prefersReduced && 'IntersectionObserver' in window) {
      cards.forEach(function (card, index) {
        card.classList.add('ghcsa-contact-reveal');
        card.style.transitionDelay = (index * 85) + 'ms';
      });

      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var card = entry.target;
            card.classList.add('is-revealed');
            setTimeout(function () {
              card.style.transitionDelay = '0ms';
              card.classList.remove('ghcsa-contact-reveal', 'is-revealed');
            }, 560);
            observer.unobserve(card);
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -24px 0px' }
      );

      cards.forEach(function (card) {
        revealObserver.observe(card);
      });
    }

    // Smooth 3D magnetic tilt + cursor-tracking crimson spotlight on desktop
    if (prefersReduced || !finePointer) return;

    cards.forEach(function (card) {
      var rafId = null;

      card.addEventListener('mouseenter', function () {
        card.style.transitionDelay = '0ms';
        card.classList.add('is-tilting');
      });

      card.addEventListener('mousemove', function (event) {
        if (rafId) window.cancelAnimationFrame(rafId);

        rafId = window.requestAnimationFrame(function () {
          var rect = card.getBoundingClientRect();
          var x = event.clientX - rect.left;
          var y = event.clientY - rect.top;
          var px = (x / rect.width) * 100;
          var py = (y / rect.height) * 100;

          card.style.setProperty('--cx', px.toFixed(1) + '%');
          card.style.setProperty('--cy', py.toFixed(1) + '%');

          var maxTilt = 6;
          var rotateY = ((x / rect.width) - 0.5) * (maxTilt * 2);
          var rotateX = ((y / rect.height) - 0.5) * -(maxTilt * 2);

          card.style.transform =
            'perspective(950px) translateY(-10px) rotateX(' +
            rotateX.toFixed(2) +
            'deg) rotateY(' +
            rotateY.toFixed(2) +
            'deg)';
        });
      });

      card.addEventListener('mouseleave', function () {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.classList.remove('is-tilting');
        card.style.transform = '';
        card.style.setProperty('--cx', '50%');
        card.style.setProperty('--cy', '18%');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactCardMotion);
  } else {
    initContactCardMotion();
  }
})();
