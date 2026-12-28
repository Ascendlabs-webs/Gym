(function () {
  var onBookingPage = !!document.getElementById('book-trial');
  var params = new URLSearchParams(window.location.search);

  // Mobile menu
  var menuBtn = document.getElementById('mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    var setMenu = function (open) {
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      var icon = menuBtn.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = open ? 'close' : 'menu';
    };
    menuBtn.addEventListener('click', function () {
      setMenu(mobileNav.hidden);
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setMenu(false);
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && !mobileNav.hidden) setMenu(false);
    });
  }

  // Gym floor zone tabs
  var zoneTabs = document.querySelectorAll('[data-zone-tab]');
  var zonePanels = document.querySelectorAll('[data-zone-panel]');
  zoneTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-zone-tab');
      zoneTabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.tabIndex = active ? 0 : -1;
        t.classList.toggle('bg-light-primary', active);
        t.classList.toggle('text-light-on-primary', active);
        t.classList.toggle('text-light-on-surface-variant', !active);
      });
      zonePanels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-zone-panel') !== target;
      });
    });
  });

  // Program category filters
  var filterTabs = document.querySelectorAll('[data-program-filter]');
  var programCards = document.querySelectorAll('#program-grid [data-category]');
  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-program-filter');
      filterTabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('bg-light-primary', active);
        t.classList.toggle('text-light-on-primary', active);
        t.classList.toggle('text-light-on-surface-variant', !active);
      });
      programCards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !match;
      });
    });
  });

  // Coach bio expanders
  document.querySelectorAll('[data-bio-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-bio-toggle'));
      if (!target) return;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      target.hidden = expanded;
    });
  });

  // Trial booking stepper state
  var state = {
    program: params.get('program') || 'Strength Mastery',
    coach: params.get('coach') || 'Marcus Steel',
    slot: 'Tomorrow · 06:30'
  };
  var sumProg = document.getElementById('summary-program');
  var sumCoach = document.getElementById('summary-coach');
  var sumSlot = document.getElementById('summary-slot');

  function syncSummary() {
    if (sumProg) sumProg.textContent = state.program;
    if (sumCoach) sumCoach.textContent = state.coach;
    if (sumSlot) sumSlot.textContent = state.slot;
  }

  function selectOption(selector, attr, value) {
    var buttons = document.querySelectorAll(selector);
    var matched = false;
    buttons.forEach(function (b) {
      var active = b.getAttribute(attr) === value;
      if (active) matched = true;
      b.classList.toggle('border-light-primary', active);
      b.classList.toggle('bg-light-surface-container-low', active);
      b.classList.toggle('border-light-outline-variant', !active);
    });
    return matched;
  }

  function showStep(n) {
    [1, 2, 3].forEach(function (i) {
      var el = document.getElementById('booking-step-' + i);
      var badge = document.getElementById('step-badge-' + i);
      if (el) el.hidden = i !== n;
      if (badge) {
        badge.classList.toggle('bg-light-primary', i === n);
        badge.classList.toggle('text-light-on-primary', i === n);
        badge.classList.toggle('bg-light-surface-container', i !== n);
        badge.classList.toggle('text-light-on-surface-variant', i !== n);
      }
    });
    var confirmed = document.getElementById('booking-confirmed');
    if (confirmed) confirmed.hidden = true;
  }

  function bookingUrl(param, value) {
    return 'book-trial.html?' + param + '=' + encodeURIComponent(value);
  }

  document.querySelectorAll('[data-step-jump]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showStep(Number(btn.getAttribute('data-step-jump')));
    });
  });
  var to2 = document.getElementById('to-step-2');
  var to3 = document.getElementById('to-step-3');
  var back1 = document.getElementById('back-to-1');
  var back2 = document.getElementById('back-to-2');
  if (to2) to2.addEventListener('click', function () { showStep(2); });
  if (to3) to3.addEventListener('click', function () { showStep(3); });
  if (back1) back1.addEventListener('click', function () { showStep(1); });
  if (back2) back2.addEventListener('click', function () { showStep(2); });

  document.querySelectorAll('[data-goal-opt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.program = btn.getAttribute('data-goal-opt');
      selectOption('[data-goal-opt]', 'data-goal-opt', state.program);
      syncSummary();
    });
  });

  document.querySelectorAll('[data-coach-opt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.coach = btn.getAttribute('data-coach-opt');
      selectOption('[data-coach-opt]', 'data-coach-opt', state.coach);
      syncSummary();
    });
  });

  document.querySelectorAll('[data-slot-opt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.slot = btn.getAttribute('data-slot-opt');
      selectOption('[data-slot-opt]', 'data-slot-opt', state.slot);
      syncSummary();
    });
  });

  // Program cards
  document.querySelectorAll('[data-select-program]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var program = btn.getAttribute('data-select-program');
      if (!onBookingPage) {
        window.location.href = bookingUrl('program', program);
        return;
      }
      state.program = program;
      selectOption('[data-goal-opt]', 'data-goal-opt', state.program);
      syncSummary();
      showStep(2);
      document.getElementById('book-trial').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Coach cards
  document.querySelectorAll('[data-select-coach]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var coach = btn.getAttribute('data-select-coach');
      if (!onBookingPage) {
        window.location.href = bookingUrl('coach', coach);
        return;
      }
      state.coach = coach;
      selectOption('[data-coach-opt]', 'data-coach-opt', state.coach);
      syncSummary();
      showStep(2);
      document.getElementById('book-trial').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Prefill selections from the URL on the booking page
  if (onBookingPage) {
    selectOption('[data-goal-opt]', 'data-goal-opt', state.program);
    selectOption('[data-coach-opt]', 'data-coach-opt', state.coach);
    syncSummary();
    if (params.has('coach')) showStep(2);
  }

  var form = document.getElementById('booking-step-3');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('trial-name').value || 'Athlete').trim();
      var msg = document.getElementById('confirm-message');
      if (msg) {
        msg.textContent = name + ', your ' + state.program + ' trial with ' + state.coach + ' is reserved for ' + state.slot + ' at Performance Drive, Downtown District.';
      }
      [1, 2, 3].forEach(function (i) {
        var el = document.getElementById('booking-step-' + i);
        if (el) el.hidden = true;
      });
      document.getElementById('booking-confirmed').hidden = false;
    });
  }

  var resetBtn = document.getElementById('reset-booking');
  if (resetBtn) resetBtn.addEventListener('click', function () { showStep(1); });
})();
