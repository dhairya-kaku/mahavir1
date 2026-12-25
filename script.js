/* Mahavir Khakhra Gruh Udyog — Shared Vanilla JS */
(function () {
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
      '130': ['₹130 – ₹260 Range', 'Showing flavors priced ₹130 (500g) • ₹260 (1kg).'],
      '150': ['₹150 – ₹300 Range', 'Showing flavors priced ₹150 (500g) • ₹300 (1kg).']
    };
    var currentTier = 'All';
    function updateFilterHeading(tier) {
      var localized = window.MK_I18N && window.MK_I18N.getMenuFilterCopy && window.MK_I18N.getMenuFilterCopy(tier);
      var pair = localized || copy[tier];
      if (pair && heading && subtitle) {
        heading.textContent = pair[0];
        subtitle.textContent = pair[1];
      }
    }
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tier = btn.dataset.tier;
        currentTier = tier;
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
        updateFilterHeading(tier);
      });
    });
    document.addEventListener('mk:langchange', function () {
      updateFilterHeading(currentTier);
    });
    updateFilterHeading(currentTier);
  }

  // 6. Contact Form ?flavor= Pre-fill & Mailto Handoff (Contact page)
  var form = document.getElementById('inquiry-form');
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var flavor = params.get('flavor');
    var varietyInput = document.getElementById('variety');
    if (flavor && varietyInput) {
      varietyInput.value = flavor + ' (500g / 1kg)';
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

  // 8. WhatsApp Quick Inquiry Pre-fill (Contact page)
  var waBtn = document.getElementById('whatsapp-inquiry');
  if (waBtn) {
    var waParams = new URLSearchParams(window.location.search);
    var waFlavor = waParams.get('flavor');
    function updateWaLink() {
      var isGu = window.MK_I18N && window.MK_I18N.getLang && window.MK_I18N.getLang() === 'gu';
      var flavorLabel = waFlavor && window.MK_I18N && window.MK_I18N.getFlavorLabel ? window.MK_I18N.getFlavorLabel(waFlavor) : waFlavor;
      var msg;
      if (waFlavor) {
        msg = isGu
          ? 'નમસ્તે મહાવીર ખાખરા ગૃહ ઉદ્યોગ, મને ' + flavorLabel + ' (500g / 1kg) વિશે પૂછપરછ કરવી છે.'
          : 'Hello Mahavir Khakhra Gruh Udyog, I would like to inquire about ' + waFlavor + ' (500g / 1kg).';
      } else {
        msg = isGu
          ? 'નમસ્તે મહાવીર ખાખરા ગૃહ ઉદ્યોગ, મને તાજા ખાખરા પેક વિશે પૂછપરછ કરવી છે.'
          : 'Hello Mahavir Khakhra Gruh Udyog, I would like to inquire about fresh khakhra packs.';
      }
      waBtn.href = 'https://wa.me/919428125019?text=' + encodeURIComponent(msg);
    }
    document.addEventListener('mk:langchange', updateWaLink);
    updateWaLink();
  }

  // 9. Register Service Worker (required for offline support & Android APK / TWA)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker
        .register('/sw.js', { updateViaCache: 'none' })
        .then(function (reg) {
          reg.update().catch(function () {});
        })
        .catch(function () {});
    });
  }

  // 10. Mobile & Tablet Header APK Install / Download + PWA Prompt
  var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  if (isStandalone) {
    document.documentElement.classList.add('is-standalone');
  }

  var deferredPrompt = null;
  var heroInstallBtn = document.getElementById('pwa-install-btn');
  var headerInstallBtn = document.getElementById('header-apk-install');
  var APK_URL = '/mahavir-khakhra.apk';
  var apkModal = null;

  function tr(key, fallback) {
    return window.MK_I18N && window.MK_I18N.t ? window.MK_I18N.t(key, fallback) : fallback;
  }

  function closeApkModal() {
    if (!apkModal) return;
    apkModal.hidden = true;
  }

  function renderApkModalCopy() {
    if (!apkModal) return;
    apkModal.querySelector('.apk-modal-close').setAttribute('aria-label', tr('hinstall.closeAria', 'Close install instructions'));
    apkModal.querySelector('.apk-modal-title').textContent = tr('hinstall.modalTitle', 'Install Mahavir Khakhra App');
    apkModal.querySelector('.apk-modal-intro').textContent = tr('hinstall.modalIntro', 'Add Mahavir Khakhra to your home screen for quick menu and contact access.');
    apkModal.querySelector('[data-step="android-title"]').textContent = tr('hinstall.androidTitle', 'Android (Chrome)');
    apkModal.querySelector('[data-step="android-body"]').textContent = tr('hinstall.androidStep', "Tap the menu icon (⋮) at the top right, then choose 'Install app' or 'Add to Home screen'.");
    apkModal.querySelector('[data-step="ios-title"]').textContent = tr('hinstall.iosTitle', 'iPhone / iPad (Safari)');
    apkModal.querySelector('[data-step="ios-body"]').textContent = tr('hinstall.iosStep', "Tap the Share button, then choose 'Add to Home Screen'.");
    apkModal.querySelector('.apk-modal-note').textContent = tr('hinstall.apkNote', 'Once the direct APK package is uploaded, tapping this button will download it directly.');
    apkModal.querySelector('.apk-modal-btn').textContent = tr('hinstall.closeBtn', 'Got it');
  }

  function openApkModal() {
    if (!apkModal) {
      apkModal = document.createElement('div');
      apkModal.className = 'apk-modal-backdrop';
      apkModal.setAttribute('role', 'dialog');
      apkModal.setAttribute('aria-modal', 'true');
      apkModal.setAttribute('aria-labelledby', 'apk-modal-heading');
      apkModal.innerHTML =
        '<div class="apk-modal-card">' +
          '<button type="button" class="apk-modal-close">&times;</button>' +
          '<h2 id="apk-modal-heading" class="apk-modal-title"></h2>' +
          '<p class="apk-modal-intro"></p>' +
          '<div class="apk-modal-steps">' +
            '<div class="apk-modal-step"><strong data-step="android-title"></strong><p data-step="android-body"></p></div>' +
            '<div class="apk-modal-step"><strong data-step="ios-title"></strong><p data-step="ios-body"></p></div>' +
          '</div>' +
          '<p class="apk-modal-note"></p>' +
          '<button type="button" class="apk-modal-btn"></button>' +
        '</div>';
      document.body.appendChild(apkModal);
      apkModal.querySelector('.apk-modal-close').addEventListener('click', closeApkModal);
      apkModal.querySelector('.apk-modal-btn').addEventListener('click', closeApkModal);
      apkModal.addEventListener('click', function (ev) {
        if (ev.target === apkModal) closeApkModal();
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && apkModal && !apkModal.hidden) closeApkModal();
      });
      document.addEventListener('mk:langchange', renderApkModalCopy);
    }
    renderApkModalCopy();
    apkModal.hidden = false;
  }

  function triggerApkDownload() {
    var a = document.createElement('a');
    a.href = APK_URL;
    a.download = 'mahavir-khakhra.apk';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      if (a.parentNode) a.parentNode.removeChild(a);
    }, 100);
  }

  function runInstallFallback() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () {
        deferredPrompt = null;
        if (heroInstallBtn) heroInstallBtn.hidden = true;
      });
      return;
    }
    openApkModal();
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (heroInstallBtn && !isStandalone) heroInstallBtn.hidden = false;
  });

  if (heroInstallBtn) {
    heroInstallBtn.addEventListener('click', runInstallFallback);
  }

  if (headerInstallBtn) {
    headerInstallBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (location.protocol !== 'https:' && location.protocol !== 'http:') {
        openApkModal();
        return;
      }
      fetch(APK_URL, { method: 'HEAD', cache: 'no-store' })
        .then(function (res) {
          var ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res.ok && ct.indexOf('text/html') === -1) {
            triggerApkDownload();
          } else {
            runInstallFallback();
          }
        })
        .catch(function () {
          runInstallFallback();
        });
    });
  }

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    document.documentElement.classList.add('is-standalone');
    if (heroInstallBtn) heroInstallBtn.hidden = true;
    closeApkModal();
  });
})();
