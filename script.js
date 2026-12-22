/* Mahavir Khakhra Gruh Udhyog — Shared Vanilla JS */
(function () {
  // 1. Mobile Navigation Drawer Toggle
  var toggle = document.getElementById('mobile-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = toggle.classList.toggle('open');
      menu.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Graceful Image Fallback (replaces inline onerror clutter & ensures CSP friendliness)
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    function showFallback() {
      img.style.display = 'none';
      var next = img.nextElementSibling;
      if (next) next.style.display = 'flex';
    }
    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });

  // 3. Scroll-Reveal Observer
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // 4. Print Button (Menu page)
  document.querySelectorAll('[data-action="print"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.print();
    });
  });

  // 5. Menu Price-Tier Filter (Menu page)
  var menuGrid = document.getElementById('menu-grid');
  if (menuGrid) {
    var buttons = document.querySelectorAll('.filter-btn');
    var cards = menuGrid.querySelectorAll('.flavor-card');
    var heading = document.getElementById('menu-range-heading');
    var subtitle = document.getElementById('menu-range-subtitle');
    var copy = {
      All: ['Khakhra Flavors', 'All 6 hand-roasted flavors — compare pack weights and prices at a glance.'],
      '65': ['₹65 – ₹260 Range', 'Showing flavors priced ₹65 (250g) • ₹130 (500g) • ₹260 (1kg).'],
      '80': ['₹80 – ₹300 Range', 'Showing flavors priced ₹80 (250g) • ₹150 (500g) • ₹300 (1kg).']
    };
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tier = btn.dataset.tier;
        buttons.forEach(function (b) {
          var active = b.dataset.tier === tier;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        cards.forEach(function (card) {
          var match = tier === 'All' || card.dataset.tier === tier;
          card.classList.toggle('is-hidden-card', !match);
          if (match) card.classList.add('is-visible');
        });
        if (copy[tier] && heading && subtitle) {
          heading.textContent = copy[tier][0];
          subtitle.textContent = copy[tier][1];
        }
      });
    });
  }

  // 6. Contact Form ?flavor= Pre-fill & Mailto Handoff (Contact page)
  var form = document.getElementById('inquiry-form');
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var flavor = params.get('flavor');
    var varietyInput = document.getElementById('variety');
    if (flavor && varietyInput) {
      varietyInput.value = flavor + ' (250g / 500g / 1kg)';
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var email = document.getElementById('email').value.trim();
      var variety = document.getElementById('variety').value.trim();
      var message = document.getElementById('message').value.trim();
      var subject = encodeURIComponent('Khakhra inquiry from ' + name);
      var body = encodeURIComponent(
        'Name: ' + name + '\nPhone: ' + phone + '\nEmail: ' + email +
        '\nKhakhra varieties: ' + (variety || 'Not specified') + '\n\nMessage:\n' + message
      );
      window.location.href = 'mailto:dhairya23012009@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  // 7. Dynamic Copyright Year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
