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

  // 11. APK / Installed PWA Launch Welcome Notification (With Brand Logo)
  (function initWelcomeNotification() {
    if (document.body && document.body.getAttribute('data-page') === 'offline') return;

    var WELCOME_SESSION_KEY = 'mk_welcome_shown';
    var urlParams = new URLSearchParams(window.location.search);
    var isPreview = urlParams.get('preview-welcome') === '1';
    var isPwaStart = urlParams.get('source') === 'pwa';
    var isAppLaunch = isStandalone || isPwaStart || isPreview;

    if (!isAppLaunch) return;

    if (!isPreview) {
      try {
        if (window.sessionStorage.getItem(WELCOME_SESSION_KEY) === '1') return;
        window.sessionStorage.setItem(WELCOME_SESSION_KEY, '1');
      } catch (e) {}
    }

    var toastEl = null;
    var dismissTimer = null;
    var remainingMs = 6200;
    var timerStart = 0;
    var isPaused = false;
    var closed = false;

    function fireSystemWelcomeNotification() {
      if (!('Notification' in window) || !('serviceWorker' in navigator)) return;
      if (Notification.permission !== 'granted') return;

      var title = tr('welcome.sysTitle', 'Welcome to Mahavir Khakhra Gruh Udyog!');
      var body = tr('welcome.body', 'Fresh 99% wheat Gujarati khakhra from Jamnagar.');

      navigator.serviceWorker.ready
        .then(function (reg) {
          if (!reg || !reg.showNotification) return;
          return reg.showNotification(title, {
            body: body,
            icon: '/icon-192.png',
            badge: '/notification-badge.png',
            tag: 'mk-welcome',
            renotify: false,
            lang: (window.MK_I18N && window.MK_I18N.getLang && window.MK_I18N.getLang() === 'gu') ? 'gu' : 'en-IN',
            data: { url: '/' }
          });
        })
        .catch(function () {});
    }

    function renderWelcomeCopy() {
      if (!toastEl) return;
      toastEl.querySelector('.mk-welcome-meta').textContent = tr('welcome.meta', 'Mahavir Khakhra • Welcome');
      toastEl.querySelector('.mk-welcome-title').textContent = tr('welcome.title', 'Welcome to Mahavir Khakhra!');
      toastEl.querySelector('.mk-welcome-body').textContent = tr('welcome.body', 'Fresh 99% wheat Gujarati khakhra from Jamnagar.');
      toastEl.querySelector('.mk-welcome-close').setAttribute('aria-label', tr('welcome.closeAria', 'Dismiss welcome notification'));
      var allowBtn = toastEl.querySelector('.mk-welcome-allow-btn');
      if (allowBtn) {
        allowBtn.querySelector('.mk-welcome-allow-text').textContent = tr('welcome.allowBtn', 'Turn on alerts');
        var canAsk = ('Notification' in window) && ('serviceWorker' in navigator) && Notification.permission === 'default';
        allowBtn.hidden = !canAsk;
      }
    }

    function clearDismissTimer() {
      if (dismissTimer !== null) {
        window.clearTimeout(dismissTimer);
        dismissTimer = null;
      }
    }

    function closeToast() {
      if (closed || !toastEl) return;
      closed = true;
      clearDismissTimer();
      toastEl.classList.remove('is-open', 'is-running');
      window.setTimeout(function () {
        if (toastEl && toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
      }, 450);
    }

    function startDismissTimer() {
      if (closed || isPaused) return;
      clearDismissTimer();
      timerStart = Date.now();
      dismissTimer = window.setTimeout(closeToast, remainingMs);
    }

    function pauseTimer() {
      if (closed || isPaused || !toastEl) return;
      isPaused = true;
      clearDismissTimer();
      remainingMs = Math.max(800, remainingMs - (Date.now() - timerStart));
      toastEl.classList.add('is-paused');
    }

    function resumeTimer() {
      if (closed || !isPaused || !toastEl) return;
      isPaused = false;
      toastEl.classList.remove('is-paused');
      startDismissTimer();
    }

    function showToast() {
      if (toastEl) return;
      toastEl = document.createElement('div');
      toastEl.className = 'mk-welcome-toast no-print';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.innerHTML =
        '<div class="mk-welcome-row">' +
          '<div class="mk-welcome-logo-wrap">' +
            '<img src="/logo.png" alt="" width="44" height="44" class="mk-welcome-logo" />' +
            '<span class="mk-welcome-fallback" aria-hidden="true">MK</span>' +
          '</div>' +
          '<div class="mk-welcome-content">' +
            '<p class="mk-welcome-meta"></p>' +
            '<p class="mk-welcome-title"></p>' +
            '<p class="mk-welcome-body"></p>' +
            '<div class="mk-welcome-actions">' +
              '<button type="button" class="mk-welcome-allow-btn" hidden>' +
                '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' +
                '<span class="mk-welcome-allow-text"></span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="mk-welcome-close">&times;</button>' +
        '</div>' +
        '<div class="mk-welcome-progress" aria-hidden="true"><div class="mk-welcome-progress-bar"></div></div>';

      var logoImg = toastEl.querySelector('.mk-welcome-logo');
      var logoFb = toastEl.querySelector('.mk-welcome-fallback');
      logoImg.addEventListener('error', function () {
        logoImg.style.display = 'none';
        logoFb.style.display = 'flex';
      });

      toastEl.querySelector('.mk-welcome-close').addEventListener('click', closeToast);

      var allowBtn = toastEl.querySelector('.mk-welcome-allow-btn');
      allowBtn.addEventListener('click', function () {
        if (!('Notification' in window)) return;
        pauseTimer();
        Notification.requestPermission()
          .then(function (result) {
            if (result === 'granted') {
              allowBtn.hidden = true;
              fireSystemWelcomeNotification();
            } else {
              allowBtn.hidden = true;
            }
          })
          .catch(function () {})
          .finally(function () {
            remainingMs = 2600;
            resumeTimer();
          });
      });

      toastEl.addEventListener('mouseenter', pauseTimer);
      toastEl.addEventListener('mouseleave', resumeTimer);
      toastEl.addEventListener('focusin', pauseTimer);
      toastEl.addEventListener('focusout', function (ev) {
        if (!toastEl.contains(ev.relatedTarget)) resumeTimer();
      });

      document.addEventListener('mk:langchange', renderWelcomeCopy);
      renderWelcomeCopy();
      document.body.appendChild(toastEl);

      // Animate in on next frame
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (closed || !toastEl) return;
          toastEl.classList.add('is-open', 'is-running');
          startDismissTimer();
        });
      });

      // If OS permission was already granted previously, also show the Android status-bar notification
      if (('Notification' in window) && Notification.permission === 'granted' && !isPreview) {
        fireSystemWelcomeNotification();
      }
    }

    function launchWhenReady() {
      var overlay = document.getElementById('lrOverlay');
      var overlayVisible = overlay && !document.documentElement.classList.contains('lr-seen');
      if (overlayVisible) {
        document.addEventListener('mk:introdone', function () {
          window.setTimeout(showToast, 280);
        }, { once: true });
      } else {
        window.setTimeout(showToast, 450);
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', launchWhenReady);
    } else {
      launchWhenReady();
    }
  })();

  // 12. Share Menu Button (Web Share API with clipboard fallback)
  var shareMenuBtn = document.getElementById('share-menu-btn');
  if (shareMenuBtn) {
    shareMenuBtn.addEventListener('click', function () {
      var url = window.location.origin + '/menu';
      var title = 'Mahavir Khakhra Gruh Udyog — Menu Card';
      var text = 'Check out all 6 homemade 99% wheat khakhra flavors & prices in Jamnagar!';
      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          var span = shareMenuBtn.querySelector('span');
          if (!span) return;
          var orig = span.textContent;
          span.textContent = tr('contact.copied', 'Copied!');
          setTimeout(function () { span.textContent = orig; }, 1800);
        }).catch(function () {});
      }
    });
  }

  // 13. WhatsApp Inquiry List Builder (Menu page)
  var waBuilderList = document.getElementById('wa-builder-list');
  var waBuilderTotal = document.getElementById('wa-builder-total');
  var waBuilderSend = document.getElementById('wa-builder-send');
  var waBuilderClear = document.getElementById('wa-builder-clear');
  if (waBuilderList && waBuilderTotal && waBuilderSend) {
    function updateWaBuilder() {
      var isGu = window.MK_I18N && window.MK_I18N.getLang && window.MK_I18N.getLang() === 'gu';
      var items = waBuilderList.querySelectorAll('.wa-item');
      var total = 0;
      var lines = [];
      items.forEach(function (item) {
        var flavorEn = item.getAttribute('data-flavor');
        var flavorLabel = (window.MK_I18N && window.MK_I18N.getFlavorLabel) ? window.MK_I18N.getFlavorLabel(flavorEn) : flavorEn;
        var p500 = parseInt(item.getAttribute('data-price500'), 10) || 0;
        var p1000 = parseInt(item.getAttribute('data-price1000'), 10) || 0;
        var q500 = Math.max(0, parseInt(item.querySelector('input[data-size="500g"]').value, 10) || 0);
        var q1000 = Math.max(0, parseInt(item.querySelector('input[data-size="1kg"]').value, 10) || 0);
        if (q500 > 0) {
          total += q500 * p500;
          lines.push('• ' + flavorLabel + ' (500g) x ' + q500 + ' = ₹' + (q500 * p500));
        }
        if (q1000 > 0) {
          total += q1000 * p1000;
          lines.push('• ' + flavorLabel + ' (1kg) x ' + q1000 + ' = ₹' + (q1000 * p1000));
        }
      });
      var strongEl = waBuilderTotal.querySelector('strong');
      if (strongEl) strongEl.textContent = '₹' + total;
      var msg;
      if (lines.length === 0) {
        msg = isGu
          ? 'નમસ્તે મહાવીર ખાખરા ગૃહ ઉદ્યોગ, મને તાજા ખાખરા પેક વિશે પૂછપરછ કરવી છે.'
          : 'Hello Mahavir Khakhra Gruh Udyog, I would like to inquire about fresh khakhra packs.';
      } else {
        msg = isGu
          ? 'નમસ્તે મહાવીર ખાખરા ગૃહ ઉદ્યોગ, મારી પૂછપરછ યાદી:\n' + lines.join('\n') + '\nઅંદાજિત કુલ: ₹' + total + '\n(જામનગર ડિલિવરી: +₹20 | અન્ય શહેર: ટ્રાન્સપોર્ટ મુજબ)'
          : 'Hello Mahavir Khakhra Gruh Udyog, here is my khakhra inquiry list:\n' + lines.join('\n') + '\nEstimated Total: ₹' + total + '\n(Delivery: +₹20 in Jamnagar | Other cities: depends on transport)';
      }
      waBuilderSend.href = 'https://wa.me/919428125019?text=' + encodeURIComponent(msg);
    }
    waBuilderList.addEventListener('input', updateWaBuilder);
    waBuilderList.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('.wa-step-btn') : null;
      if (!btn || !waBuilderList.contains(btn)) return;
      var stepper = btn.closest('.wa-stepper');
      var inp = stepper ? stepper.querySelector('input[type="number"]') : null;
      if (!inp) return;
      var delta = parseInt(btn.getAttribute('data-step'), 10) || 0;
      var cur = parseInt(inp.value, 10) || 0;
      var minVal = parseInt(inp.getAttribute('min'), 10);
      var maxVal = parseInt(inp.getAttribute('max'), 10);
      if (isNaN(minVal)) minVal = 0;
      if (isNaN(maxVal)) maxVal = 50;
      var next = Math.max(minVal, Math.min(maxVal, cur + delta));
      inp.value = String(next);
      updateWaBuilder();
    });
    if (waBuilderClear) {
      waBuilderClear.addEventListener('click', function () {
        waBuilderList.querySelectorAll('input[type="number"]').forEach(function (inp) { inp.value = '0'; });
        updateWaBuilder();
      });
    }
    document.addEventListener('mk:langchange', updateWaBuilder);
    updateWaBuilder();
  }

  // 14. Copy Address Button (Contact page)
  var copyAddrBtn = document.getElementById('copy-address-btn');
  var copyAddrStatus = document.getElementById('copy-address-status');
  if (copyAddrBtn) {
    copyAddrBtn.addEventListener('click', function () {
      var addr = 'Mahavir Khakhra Gruh Udyog, 1st Floor, Bhuva Ni Deli, Near Ratan Bai Masjid, Behind the Kamal Jeweller Showroom, Jamnagar, Gujarat 361001';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(function () {
          if (copyAddrStatus) {
            copyAddrStatus.hidden = false;
            setTimeout(function () { copyAddrStatus.hidden = true; }, 2200);
          }
        }).catch(function () {});
      }
    });
  }

  // 15. Live Open / Closed Status Badge (IST: Mon-Sat 11:00 AM - 8:00 PM)
  var statusBadge = document.getElementById('shop-status-badge');
  if (statusBadge) {
    function updateShopStatus() {
      var now = new Date();
      var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      var ist = new Date(utcMs + 5.5 * 3600000);
      var day = ist.getDay(); // 0=Sun, 1=Mon..6=Sat
      var hour = ist.getHours();
      var isOpen = day >= 1 && day <= 6 && hour >= 11 && hour < 20;
      statusBadge.className = 'shop-status-badge ' + (isOpen ? 'is-open' : 'is-closed');
      statusBadge.textContent = isOpen
        ? tr('status.open', 'Open Now')
        : tr('status.closed', 'Closed Now');
    }
    document.addEventListener('mk:langchange', updateShopStatus);
    updateShopStatus();
  }
})();
