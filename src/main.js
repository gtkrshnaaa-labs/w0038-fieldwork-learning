(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  window.Site = {
    storage: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          return false;
        }
      }
    },
    toast: function (message) {
      var node = document.getElementById('site-toast');
      if (!node) return;
      node.textContent = message;
      node.classList.add('is-visible');
      window.clearTimeout(window.__siteToastTimer);
      window.__siteToastTimer = window.setTimeout(function () {
        node.classList.remove('is-visible');
      }, 2800);
    }
  };
})();

(function () {
  'use strict';

  // Subject stage filters
  var subjectGrid = document.getElementById('subject-grid');
  if (subjectGrid) {
    var subjectCards = Array.from(subjectGrid.querySelectorAll('.subject-card'));
    var stageChips = Array.from(document.querySelectorAll('[data-stage]'));
    var subjectCount = document.getElementById('subject-count');
    var subjectEmpty = document.getElementById('subject-empty');
    function applyStage(value) {
      var shown = 0;
      subjectCards.forEach(function (card) {
        var stages = (card.dataset.stages || '').split('|');
        var match = value === 'All' || stages.indexOf(value) !== -1;
        card.hidden = !match;
        if (match) shown += 1;
      });
      stageChips.forEach(function (chip) { chip.setAttribute('aria-pressed', String(chip.dataset.stage === value)); });
      subjectCount.textContent = 'Showing ' + shown + ' of ' + subjectCards.length + ' subjects';
      subjectEmpty.hidden = shown !== 0;
      subjectGrid.hidden = shown === 0;
    }
    stageChips.forEach(function (chip) {
      chip.addEventListener('click', function () { applyStage(chip.dataset.stage); });
    });
    var resetSubjects = document.querySelector('[data-reset-subjects]');
    if (resetSubjects) resetSubjects.addEventListener('click', function () { applyStage('All'); });
    applyStage('All');
  }

  // Learning plan builder
  var planForm = document.getElementById('plan-form');
  if (planForm) {
    var subjectSelect = document.getElementById('plan-subject');
    var yearSelect = document.getElementById('plan-year');
    var formatRadios = Array.from(planForm.querySelectorAll('input[name="format"]'));
    var sessionRadios = Array.from(planForm.querySelectorAll('input[name="sessions"]'));
    var goalBoxes = Array.from(planForm.querySelectorAll('input[name="goal"]'));
    var studentInput = document.getElementById('plan-student');
    var emailInput = document.getElementById('plan-email');
    var sumSubject = document.getElementById('summary-subject');
    var sumYear = document.getElementById('summary-year');
    var sumSessions = document.getElementById('summary-sessions');
    var sumFormat = document.getElementById('summary-format');
    var sumGoals = document.getElementById('summary-goals');
    var sumTotal = document.getElementById('summary-total');
    var sumNote = document.getElementById('summary-note');
    var planStatus = document.getElementById('plan-status');
    var planResult = document.getElementById('plan-result');
    var subjectNames = {};
    Array.from(subjectSelect.options).forEach(function (opt) { subjectNames[opt.value] = opt.textContent; });

    function selectedFormat() {
      var checked = formatRadios.find(function (radio) { return radio.checked; });
      return checked || formatRadios[0];
    }
    function selectedSessions() {
      var checked = sessionRadios.find(function (radio) { return radio.checked; });
      return checked ? Number(checked.value) : Number(sessionRadios[0].value);
    }
    function selectedGoals() {
      return goalBoxes.filter(function (box) { return box.checked; }).map(function (box) { return box.value; });
    }
    function updatePlan() {
      var format = selectedFormat();
      var price = Number(format.dataset.price);
      var sessions = selectedSessions();
      var goals = selectedGoals();
      var subjectName = subjectNames[subjectSelect.value] || subjectSelect.value;
      sumSubject.textContent = subjectName;
      sumYear.textContent = yearSelect.value + ' / ' + format.value;
      sumSessions.textContent = sessions + ' sessions a month';
      sumFormat.textContent = format.value + ' / $' + price + ' per session';
      sumGoals.textContent = goals.length ? goals.join(', ') : 'None selected yet';
      sumTotal.textContent = '$' + (price * sessions);
      if (sessions === 4) sumNote.textContent = 'Four weekly sessions is a steady start. Most families begin here and review after half a term.';
      else if (sessions === 6) sumNote.textContent = 'Six sessions adds a second weekly check-in. Good for catching up on a specific gap.';
      else sumNote.textContent = 'Eight sessions is an intensive pace. Keep an eye on energy and leave room for a life outside school.';
    }
    function renderPlan(plan) {
      planResult.hidden = false;
      planResult.innerHTML = '<div class="plan-result__inner"><p class="note-label">Plan request received / ' + plan.reference + '</p>' +
        '<h2>Thanks, ' + plan.student + ' is on the list.</h2>' +
        '<p>We have noted <strong>' + plan.subjectName + '</strong> for <strong>' + plan.year + '</strong>, <strong>' + plan.sessions + ' sessions a month</strong>, <strong>' + plan.format + '</strong>.</p>' +
        '<p>Estimated monthly fee: <strong>$' + plan.total + '</strong>. Goals: ' + plan.goals.join(', ') + '. We will reply to ' + plan.email + ' within one working day with a tutor suggestion and a free intro call slot.</p></div>';
    }
    planForm.addEventListener('input', updatePlan);
    planForm.addEventListener('change', updatePlan);
    planForm.addEventListener('submit', function (event) {
      event.preventDefault();
      planStatus.classList.remove('is-error');
      var goals = selectedGoals();
      if (!planForm.checkValidity()) {
        planStatus.textContent = 'Add the learner first name and a valid parent or carer email.';
        planStatus.classList.add('is-error');
        planForm.reportValidity();
        return;
      }
      if (!goals.length) {
        planStatus.textContent = 'Pick at least one goal so the tutor knows what to aim for.';
        planStatus.classList.add('is-error');
        goalBoxes[0].focus();
        return;
      }
      var format = selectedFormat();
      var price = Number(format.dataset.price);
      var sessions = selectedSessions();
      var digest = 0;
      var combined = studentInput.value + emailInput.value + subjectSelect.value + goals.join('');
      for (var i = 0; i < combined.length; i++) digest = (digest + combined.charCodeAt(i) * (i + 5)) % 9000;
      var plan = {
        reference: 'FW-2026-' + String(1000 + digest),
        subject: subjectSelect.value,
        subjectName: subjectNames[subjectSelect.value],
        year: yearSelect.value,
        format: format.value,
        sessions: sessions,
        goals: goals,
        total: price * sessions,
        student: studentInput.value.trim(),
        email: emailInput.value.trim()
      };
      Site.storage.set('fw-plan', plan);
      renderPlan(plan);
      planStatus.textContent = 'Plan request saved on this device. We reply within one working day.';
      Site.toast('Plan request sent: ' + plan.reference);
      planResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    var params = new URLSearchParams(window.location.search);
    var preset = params.get('subject');
    if (preset && subjectNames[preset]) subjectSelect.value = preset;
    updatePlan();
    var saved = Site.storage.get('fw-plan', null);
    if (saved && saved.reference) renderPlan(saved);
  }
})();
