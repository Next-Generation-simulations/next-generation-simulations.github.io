/* ==========================================================================
   NextGeneration Simulations — script
   Vanilla JS. GSAP + ScrollTrigger are optional (CDN); everything falls back
   to CSS transitions + IntersectionObserver, and the page is complete with
   JavaScript disabled.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Reduced when the device asks for it or when Settings → Motion → Reduced was saved
  // (the pre-paint head script sets data-motion="reduce" before this file runs).
  let reduceMotion = root.getAttribute('data-motion') === 'reduce' || motionQuery.matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // Append copy while keeping every "777-300ER" on one line.
  function appendCopy(parent, text) {
    String(text).split(/(777-300ER)/g).forEach(part => {
      if (!part) return;
      if (part === '777-300ER') parent.appendChild(el('span', 'nowrap', part));
      else parent.appendChild(document.createTextNode(part));
    });
    return parent;
  }

  /* ------------------------------------------------------------------------
     Fleet data (honest content only: no invented specs, prices or dates)
     ------------------------------------------------------------------------ */
  const FLEET = {
    '777-300er': {
      slot: 'Slot 01 / 03',
      big: '777-300ER',
      title: 'Boeing 777-300ER',
      tags: [
        { label: 'In development', tone: 'warm', dot: true },
        { label: 'Freeware' }
      ],
      text: 'Our freeware flagship: a long-haul twinjet built for X-Plane 12. Cockpit and systems are furthest along, followed by 3D modeling, flight dynamics, texturing and sounds, and testing. Nothing is downloadable yet.',
      hint: 'Indicative progress · No download yet',
      specs: [
        ['Simulator', 'X-Plane 12 only'],
        ['Type', 'Freeware airliner'],
        ['Status', 'In active development'],
        ['Version', 'Pre-release — not downloadable'],
        ['Target', 'No release date announced']
      ],
      note: 'Specs and progress describe an in-development project and may change. Nothing on this page is available to download.',
      kicker: 'Aircraft · 01',
      subtitle: 'NextGeneration 777-300ER · Freeware · X-Plane 12',
      details: [
        'The NextGeneration 777-300ER is our first aircraft: a freeware long-haul twinjet in active development for X-Plane 12.',
        'Cockpit and systems are furthest along, with 3D modeling and flight dynamics following; texturing and sounds and testing are still early, so nothing is downloadable yet and no release date has been set.'
      ],
      sheet: [
        ['License', 'Freeware'],
        ['Platform', 'X-Plane 12 only', true],
        ['Status', 'In active development'],
        ['Download', 'Not available yet'],
        ['Release date', 'Not announced'],
        ['Progress figures', 'Indicative estimates']
      ],
      detailNote: 'Progress figures on this site are indicative estimates and may change as development continues. A release date is only published once it is confirmed.',
      cta: 'Ask about development updates',
      topic: '777-updates',
      slotLabel: 'Slot 01 · Freeware flagship',
      page: '777-300er.html'
    },
    'slot-02': {
      slot: 'Slot 02 / 03',
      big: 'SF50',
      title: 'Cirrus SF50 Vision Jet',
      tags: [
        { label: 'Next project', tone: 'warm', dot: true },
        { label: 'Payware' }
      ],
      text: 'The studio\'s announced next project: the Cirrus SF50 Vision Jet, a single-engine personal jet planned as a payware aircraft for X-Plane 12. It is not in development yet; features, price and timeframe have not been announced.',
      hint: 'Announced next project · Not in development yet',
      specs: [
        ['Simulator', 'X-Plane 12 (planned)'],
        ['Type', 'Payware personal jet'],
        ['Status', 'Announced — not in development yet'],
        ['Version', 'None'],
        ['Target', 'Not announced']
      ],
      note: 'The SF50 is an announced next project, not yet in development. Nothing on this page is available to download.',
      kicker: 'Aircraft · 02',
      subtitle: 'Slot 02 · Payware · Announced next project',
      details: [
        'The Cirrus SF50 Vision Jet is the studio\'s announced next project: a single-engine personal jet planned as a payware aircraft for X-Plane 12.',
        'It is not in development yet. The freeware 777-300ER remains the studio\'s current focus, and SF50 features, price, timeframe and release date have not been announced.',
        'Nothing on this page is available to download.'
      ],
      sheet: [
        ['License', 'Payware (planned)'],
        ['Platform', 'X-Plane 12 only', true],
        ['Aircraft type', 'Single-engine personal jet'],
        ['Status', 'Not in development yet'],
        ['Release date', 'Not announced'],
        ['Download', 'Not available']
      ],
      detailNote: 'The SF50 is an announced next project, not yet in development. Features, price, timeframe and release date will be published only once confirmed.',
      cta: 'Ask about future projects',
      topic: 'future-project',
      slotLabel: 'Slot 02 · Payware · Next project'
    },
    'slot-03': {
      slot: 'Slot 03 / 03',
      big: 'PROJECT 03',
      title: 'Upcoming Project 03',
      tags: [
        { label: 'Freeware' },
        { label: 'Placeholder', tone: 'muted' }
      ],
      text: 'Reserved placeholder for a future freeware aircraft for X-Plane 12. The studio\'s current focus is the freeware NextGeneration 777-300ER, with the Cirrus SF50 Vision Jet announced as the next project; anything after that will be listed here once confirmed.',
      hint: 'Reserved slot · Not announced',
      specs: [
        ['Simulator', 'X-Plane 12 (planned)'],
        ['Type', 'Freeware aircraft'],
        ['Status', 'Not announced — placeholder'],
        ['Version', 'None'],
        ['Target', 'Not announced']
      ],
      note: 'This is a reserved slot, not an announced product. Nothing on this page is available to download.',
      kicker: 'Aircraft · 03',
      subtitle: 'Reserved slot 03 · Freeware · Not announced',
      details: [
        'Upcoming Project 03 is a reserved placeholder for a future freeware aircraft for X-Plane 12. No aircraft type, features or timeframe have been announced.',
        'The studio\'s current focus is the freeware NextGeneration 777-300ER, followed by the announced Cirrus SF50 Vision Jet; anything after that will be listed here once it is confirmed.',
        'This is not an announced product, and nothing on this page is available to download.'
      ],
      sheet: [
        ['License', 'Freeware (planned)'],
        ['Platform', 'X-Plane 12 only', true],
        ['Aircraft type', 'Not announced'],
        ['Status', 'Placeholder'],
        ['Release date', 'Not announced'],
        ['Download', 'Not available']
      ],
      detailNote: 'This is not an announced product. Details will be published only once a project is confirmed.',
      cta: 'Ask about future projects',
      topic: 'future-project',
      slotLabel: 'Slot 03 · Freeware placeholder'
    }
  };

  function fillTags(container, tags) {
    if (!container) return;
    container.textContent = '';
    tags.forEach(t => {
      const tag = el('span', 'tag' + (t.tone ? ' tag--' + t.tone : ''));
      if (t.dot) {
        const dot = el('i');
        dot.setAttribute('aria-hidden', 'true');
        tag.appendChild(dot);
      }
      tag.appendChild(document.createTextNode(t.label));
      container.appendChild(tag);
    });
  }

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */
  const toast = $('#toast');
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3800);
  }

  /* ------------------------------------------------------------------------
     Dialog plumbing (animated close + focus return)
     ------------------------------------------------------------------------ */
  const drawer = $('#aircraftDrawer');
  const contactDialog = $('#contactDialog');
  const settingsDialog = $('#settingsDialog');

  function closeDialogAnimated(dialog, done) {
    if (!dialog || !dialog.open) { if (done) done(); return; }
    if (reduceMotion || dialog.classList.contains('is-closing')) {
      dialog.classList.remove('is-closing');
      if (dialog.open) dialog.close();
      if (done) done();
      return;
    }
    dialog.classList.add('is-closing');
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      dialog.removeEventListener('animationend', finish);
      dialog.classList.remove('is-closing');
      if (dialog.open) dialog.close();
      if (done) done();
    };
    dialog.addEventListener('animationend', finish);
    window.setTimeout(finish, 420);
  }

  function syncOverlayClass() {
    const anyOpen = !!((drawer && drawer.open) || (contactDialog && contactDialog.open) || (settingsDialog && settingsDialog.open));
    document.body.classList.toggle('overlay-open', anyOpen);
  }

  /* ------------------------------------------------------------------------
     Fleet showcase: swapping the selected aircraft in the #121212 panel
     ------------------------------------------------------------------------ */
  const showcase = $('#fleetShowcase');
  const showcaseSlot = $('#showcaseSlot');
  const showcaseBig = $('#showcaseBig');
  const showcaseTags = $('#showcaseTags');
  const showcaseTitle = $('#showcaseTitle');
  const showcaseText = $('#showcaseText');
  const showcaseHint = $('#showcaseHint');
  const showcaseCta = $('#showcaseCta');
  const showcaseSpecs = $('#showcaseSpecs');
  const showcaseNote = $('#showcaseNote');
  const thumbs = $$('.thumbs [data-aircraft]');
  let currentShowcase = (showcase && showcase.getAttribute('data-aircraft')) || '777-300er';
  let swapTimer = 0;

  function renderShowcase(id) {
    const item = FLEET[id];
    if (!item || !showcase) return;
    showcaseSlot.textContent = item.slot;
    showcaseBig.textContent = item.big;
    fillTags(showcaseTags, item.tags);
    showcaseTitle.textContent = item.title;
    showcaseText.textContent = item.text;
    showcaseHint.textContent = item.hint;
    showcaseCta.setAttribute('data-details', id);
    showcaseSpecs.textContent = '';
    item.specs.forEach(([label, value]) => {
      const row = el('div', 'specs__row');
      row.appendChild(el('dt', null, label));
      const dd = el('dd');
      appendCopy(dd, value);
      row.appendChild(dd);
      showcaseSpecs.appendChild(row);
    });
    showcaseNote.textContent = item.note;
    showcase.setAttribute('data-aircraft', id);
  }

  function selectShowcase(id, animate) {
    const item = FLEET[id];
    if (!item || !showcase || id === currentShowcase) return;
    currentShowcase = id;
    thumbs.forEach(btn => {
      const on = btn.getAttribute('data-aircraft') === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    window.clearTimeout(swapTimer);
    if (reduceMotion || animate === false) {
      showcase.classList.remove('is-swapping');
      renderShowcase(id);
      return;
    }
    showcase.classList.add('is-swapping');
    swapTimer = window.setTimeout(() => {
      renderShowcase(id);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => showcase.classList.remove('is-swapping'));
      });
    }, 280);
  }

  thumbs.forEach(btn => {
    btn.addEventListener('click', () => selectShowcase(btn.getAttribute('data-aircraft')));
  });

  /* ------------------------------------------------------------------------
     Aircraft drawer (full detail sheet)
     ------------------------------------------------------------------------ */
  const drawerKicker = $('#drawerKicker');
  const drawerScroll = $('#drawerScroll');
  const drawerTags = $('#drawerTags');
  const drawerTitle = $('#drawerTitle');
  const drawerSubtitle = $('#drawerSubtitle');
  const drawerText = $('#drawerText');
  const drawerSpecs = $('#drawerSpecs');
  const drawerNote = $('#drawerNote');
  const drawerCta = $('#drawerCta');
  const drawerCtaLabel = $('#drawerCtaLabel');
  const drawerSlot = $('#drawerSlot');
  const drawerPageRow = $('#drawerPageRow');
  const drawerPageLink = $('#drawerPageLink');

  let drawerOpener = null;
  let currentDrawerId = null;

  function renderDrawer(item) {
    drawerKicker.textContent = item.kicker;
    drawerTitle.textContent = item.title;
    drawerSubtitle.textContent = item.subtitle;
    fillTags(drawerTags, item.tags);

    drawerText.textContent = '';
    item.details.forEach(paragraph => {
      drawerText.appendChild(appendCopy(el('p'), paragraph));
    });

    drawerSpecs.textContent = '';
    item.sheet.forEach(([label, value, mono]) => {
      const row = el('div');
      row.appendChild(el('dt', null, label));
      const dd = el('dd', mono ? 'mono' : null);
      appendCopy(dd, value);
      row.appendChild(dd);
      drawerSpecs.appendChild(row);
    });

    drawerNote.textContent = item.detailNote;
    drawerCtaLabel.textContent = item.cta;
    drawerSlot.textContent = item.slotLabel;

    // Only aircraft with a dedicated page get the cross-link.
    if (drawerPageRow && drawerPageLink) {
      if (item.page) {
        drawerPageLink.setAttribute('href', item.page);
        drawerPageRow.hidden = false;
      } else {
        drawerPageRow.hidden = true;
      }
    }
  }

  function openDrawer(id, opener) {
    const item = FLEET[id];
    if (!item || !drawer) return;
    renderDrawer(item);
    currentDrawerId = id;
    drawerOpener = opener || document.activeElement;
    drawer.classList.remove('is-closing');
    drawer.showModal();
    document.body.classList.add('overlay-open');
    drawerScroll.scrollTop = 0;
  }

  function closeDrawer(options) {
    const opts = options || {};
    closeDialogAnimated(drawer, () => {
      const opener = drawerOpener;
      drawerOpener = null;
      currentDrawerId = null;
      syncOverlayClass();
      if (opts.restoreFocus !== false && opener && document.contains(opener) && typeof opener.focus === 'function') {
        opener.focus({ preventScroll: true });
      }
      if (typeof opts.after === 'function') opts.after(opener);
    });
  }

  if (drawer) {
    const drawerClose = $('#drawerClose');
    if (drawerClose) drawerClose.addEventListener('click', () => closeDrawer());
    drawer.addEventListener('cancel', e => { e.preventDefault(); closeDrawer(); });
    drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });
    drawer.addEventListener('close', syncOverlayClass);

    if (drawerCta) {
      drawerCta.addEventListener('click', () => {
        const item = FLEET[currentDrawerId];
        if (!item) return;
        closeDrawer({
          restoreFocus: false,
          after: opener => openContact(item.topic, opener || drawerCta)
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Contact preview (browser-only; nothing is sent)
     ------------------------------------------------------------------------ */
  const CONTACT_KEY = 'ngs_contact';
  const CONTACT_LIMIT = 3;
  const TOPIC_LABELS = {
    '777-updates': '777-300ER development updates',
    'future-project': 'Future project question',
    'general': 'General studio question'
  };

  const contactScroll = $('#contactScroll');
  const contactForm = $('#contactForm');
  const contactSuccess = $('#contactSuccess');
  const contactSuccessFlag = $('#contactSuccessFlag');
  const contactSuccessName = $('#contactSuccessName');
  const contactSuccessText = $('#contactSuccessText');
  const contactSuccessSummary = $('#contactSuccessSummary');
  const contactMessageCount = $('#contactMessageCount');
  const contactClose = $('#contactClose');
  const contactReset = $('#contactReset');

  const nameInput = $('#contactName');
  const emailInput = $('#contactEmail');
  const topicSelect = $('#contactTopic');
  const messageInput = $('#contactMessage');
  const updatesInput = $('#contactUpdates');
  const nameError = $('#contactNameError');
  const emailError = $('#contactEmailError');
  const messageError = $('#contactMessageError');

  let contactOpener = null;
  let justSaved = false;

  function setFieldError(input, errorNode, message) {
    if (!input || !errorNode) return;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorNode.textContent = message;
      errorNode.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      errorNode.textContent = '';
      errorNode.hidden = true;
    }
  }

  function updateMessageCount() {
    if (contactMessageCount && messageInput) {
      contactMessageCount.textContent = messageInput.value.length + ' / 1200';
    }
  }

  function resetContactForm() {
    if (!contactForm) return;
    contactForm.reset();
    setFieldError(nameInput, nameError, '');
    setFieldError(emailInput, emailError, '');
    setFieldError(messageInput, messageError, '');
    updateMessageCount();
  }

  function showContactFormView() {
    if (!contactForm || !contactSuccess) return;
    contactSuccess.hidden = true;
    contactForm.hidden = false;
    if (contactScroll) contactScroll.scrollTop = 0;
  }

  function openContact(topic, opener) {
    if (!contactDialog) return;
    contactOpener = opener || document.activeElement;
    if (justSaved) { resetContactForm(); justSaved = false; }
    showContactFormView();
    if (topic && topicSelect) {
      const exists = $$('option', topicSelect).some(option => option.value === topic);
      if (exists) topicSelect.value = topic;
    }
    contactDialog.classList.remove('is-closing');
    contactDialog.showModal();
    document.body.classList.add('overlay-open');
    if (contactScroll) contactScroll.scrollTop = 0;
    const desktop = window.matchMedia('(min-width: 720px)').matches;
    const target = desktop && nameInput ? nameInput : contactClose;
    if (target) window.setTimeout(() => target.focus({ preventScroll: true }), 70);
  }

  function closeContact() {
    closeDialogAnimated(contactDialog, () => {
      const opener = contactOpener;
      contactOpener = null;
      syncOverlayClass();
      if (opener && document.contains(opener) && typeof opener.focus === 'function') {
        opener.focus({ preventScroll: true });
      }
    });
  }

  function readContactRecords() {
    try {
      const raw = window.localStorage.getItem(CONTACT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter(record => record && typeof record === 'object') : [];
    } catch (err) {
      return [];
    }
  }

  function saveContactRecord(record) {
    try {
      const next = [record].concat(readContactRecords()).slice(0, CONTACT_LIMIT);
      window.localStorage.setItem(CONTACT_KEY, JSON.stringify(next));
      return true;
    } catch (err) {
      return false;
    }
  }

  function formatSavedAt(iso) {
    const date = new Date(iso);
    if (isNaN(date.getTime())) return 'Just now';
    try {
      return date.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
    } catch (err) {
      return date.toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function validateContact() {
    const invalid = [];
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let msg = '';
    if (!name) msg = 'Please enter your name.';
    else if (name.length > 80) msg = 'Please keep your name under 80 characters.';
    setFieldError(nameInput, nameError, msg);
    if (msg) invalid.push(nameInput);

    msg = '';
    if (!email) msg = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) msg = 'That email address doesn\'t look right.';
    setFieldError(emailInput, emailError, msg);
    if (msg) invalid.push(emailInput);

    msg = '';
    if (!message) msg = 'Please write a short message.';
    else if (message.length < 10) msg = 'Please add a little more detail (at least 10 characters).';
    setFieldError(messageInput, messageError, msg);
    if (msg) invalid.push(messageInput);

    return invalid;
  }

  function renderContactSuccess(record, stored) {
    if (!contactSuccess) return;
    contactForm.hidden = true;
    contactSuccess.hidden = false;

    if (contactSuccessFlag) {
      contactSuccessFlag.textContent = stored ? 'Saved in this browser only' : 'Preview only — not saved';
    }
    if (contactSuccessName) contactSuccessName.textContent = record.name;
    if (contactSuccessText) {
      contactSuccessText.textContent = stored
        ? 'Nothing was sent to the studio. This is a browser-only preview, and your message is stored on this device only — the last three are kept.'
        : 'Nothing was sent to the studio. This is a browser-only preview, and this browser would not let the preview save your message.';
    }

    if (contactSuccessSummary) {
      contactSuccessSummary.textContent = '';
      const rows = [
        ['From', record.name],
        ['Email', record.email],
        ['Topic', record.topicLabel],
        ['777-300ER updates', record.updates ? 'Interested' : 'Not requested']
      ];
      if (stored) rows.push(['Saved', formatSavedAt(record.savedAt) + ' (local)']);
      rows.push(['Status', 'Not sent — preview only']);

      rows.forEach(([label, value]) => {
        const cell = el('div');
        cell.appendChild(el('dt', null, label));
        const dd = el('dd');
        appendCopy(dd, value);
        cell.appendChild(dd);
        contactSuccessSummary.appendChild(cell);
      });

      const wide = el('div', 'summary-wide');
      wide.appendChild(el('dt', null, 'Message'));
      const messageDd = el('dd');
      messageDd.textContent = record.message;
      wide.appendChild(messageDd);
      contactSuccessSummary.appendChild(wide);
    }

    if (contactScroll) contactScroll.scrollTop = 0;
    contactSuccess.focus({ preventScroll: true });
  }

  if (contactDialog && contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const invalid = validateContact();
      if (invalid.length) { invalid[0].focus(); return; }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();
      const topic = topicSelect ? topicSelect.value : 'general';
      const record = {
        name: name,
        email: email,
        topic: topic,
        topicLabel: TOPIC_LABELS[topic] || 'General studio question',
        message: message,
        updates: !!(updatesInput && updatesInput.checked),
        savedAt: new Date().toISOString()
      };
      const stored = saveContactRecord(record);
      justSaved = true;
      renderContactSuccess(record, stored);
    });

    [[nameInput, nameError], [emailInput, emailError], [messageInput, messageError]].forEach(([input, error]) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') setFieldError(input, error, '');
        if (input === messageInput) updateMessageCount();
      });
    });

    if (contactReset) {
      contactReset.addEventListener('click', () => {
        justSaved = false;
        resetContactForm();
        showContactFormView();
        if (nameInput) nameInput.focus({ preventScroll: true });
      });
    }

    if (contactClose) contactClose.addEventListener('click', closeContact);
    const cancelBtn = $('[data-contact-cancel]', contactForm);
    if (cancelBtn) cancelBtn.addEventListener('click', closeContact);

    contactDialog.addEventListener('cancel', e => { e.preventDefault(); closeContact(); });
    contactDialog.addEventListener('click', e => { if (e.target === contactDialog) closeContact(); });
    contactDialog.addEventListener('close', syncOverlayClass);
    updateMessageCount();
  }

  /* ------------------------------------------------------------------------
     Settings: theme, pill buttons, motion (saved in this browser only)
     ------------------------------------------------------------------------ */
  const SETTINGS_KEY = 'ngs_settings';
  const SETTINGS_DEFAULTS = { theme: 'dark', pills: 'filled', motion: 'standard' };
  const settingsClose = $('#settingsClose');
  const settingsDone = $('#settingsDone');
  const settingsReset = $('#settingsReset');
  const themeColorMeta = $('meta[name="theme-color"]');

  function normalizeSettings(raw) {
    const value = raw && typeof raw === 'object' ? raw : {};
    return {
      theme: value.theme === 'light' ? 'light' : 'dark',
      pills: value.pills === 'glass' ? 'glass' : 'filled',
      motion: value.motion === 'reduced' ? 'reduced' : 'standard'
    };
  }

  function readSettings() {
    try {
      return normalizeSettings(JSON.parse(window.localStorage.getItem(SETTINGS_KEY) || '{}'));
    } catch (err) {
      return normalizeSettings(null);
    }
  }

  let settings = readSettings();
  let settingsOpener = null;
  if (themeColorMeta) themeColorMeta.setAttribute('content', settings.theme === 'light' ? '#f4eddc' : '#0A0A0A');

  function syncSettingsInputs() {
    if (!settingsDialog) return;
    $$('input[data-setting]', settingsDialog).forEach(input => {
      const key = input.getAttribute('data-setting');
      input.checked = input.value === settings[key];
    });
  }

  // Bring anything driven by JS classes (reveals, roadmap bars + counters) to its final
  // state so switching motion preference never leaves content hidden or half-drawn.
  // Targets may be fractional (e.g. 14.3), so show a decimal only when the value has one.
  function formatTargetPercent(value) {
    return (Number.isInteger(value) ? String(value) : value.toFixed(1)) + '%';
  }

  // Switching to Reduced mid-intro must stop GSAP from writing transforms after the fact;
  // clearing its inline styles lets the static reduced-motion CSS take over cleanly.
  function stopGsapMotion() {
    if (!hasGsap) return;
    try {
      if (window.ScrollTrigger && typeof window.ScrollTrigger.getAll === 'function') {
        window.ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      }
      window.gsap.globalTimeline.getChildren(true, true, true).forEach(anim => anim.kill());
      window.gsap.set('.reveal, .status, .hero__sub, .hero__actions, .hero__grid, .hero__dots, .hero__glow, .hero__title .line__inner, .horizon, .horizon__svg, .hero-strip', { clearProps: 'all' });
    } catch (err) { /* the static reduced-motion CSS still applies */ }
  }

  function settleMotionContent() {
    if (reduceMotion) stopGsapMotion();
    $$('.reveal').forEach(node => node.classList.add('is-visible'));
    if (tracker) {
      tracker.classList.add('is-filled');
      $$('.track__pct', tracker).forEach(node => {
        node.textContent = formatTargetPercent(parseFloat(node.getAttribute('data-target')) || 0);
      });
    }
  }

  function applySettings(next, options) {
    const opts = options || {};
    settings = normalizeSettings(next);
    root.setAttribute('data-theme', settings.theme);
    root.setAttribute('data-pills', settings.pills);
    if (settings.motion === 'reduced') root.setAttribute('data-motion', 'reduce');
    else root.removeAttribute('data-motion');
    if (themeColorMeta) themeColorMeta.setAttribute('content', settings.theme === 'light' ? '#f4eddc' : '#0A0A0A');
    syncSettingsInputs();

    if (opts.persist !== false) {
      try {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      } catch (err) {
        showToast('This browser wouldn\'t let the site save your settings.');
      }
    }
    if (opts.motionChange) {
      reduceMotion = settings.motion === 'reduced' || motionQuery.matches;
      settleMotionContent();
    }
  }

  function openSettings(opener) {
    if (!settingsDialog) return;
    settingsOpener = opener || document.activeElement;
    syncSettingsInputs();
    settingsDialog.classList.remove('is-closing');
    settingsDialog.showModal();
    document.body.classList.add('overlay-open');
    const desktop = window.matchMedia('(min-width: 720px)').matches;
    const checked = $('input[data-setting]:checked', settingsDialog);
    const target = desktop && checked ? checked : settingsClose;
    if (target) window.setTimeout(() => target.focus({ preventScroll: true }), 70);
  }

  function closeSettings() {
    closeDialogAnimated(settingsDialog, () => {
      const opener = settingsOpener;
      settingsOpener = null;
      syncOverlayClass();
      if (opener && document.contains(opener) && typeof opener.focus === 'function') {
        opener.focus({ preventScroll: true });
      }
    });
  }

  if (settingsDialog) {
    settingsDialog.addEventListener('change', e => {
      const input = e.target instanceof Element ? e.target.closest('input[data-setting]') : null;
      if (!input) return;
      const key = input.getAttribute('data-setting');
      const next = Object.assign({}, settings);
      next[key] = input.value;
      applySettings(next, { motionChange: next.motion !== settings.motion });
    });

    if (settingsClose) settingsClose.addEventListener('click', closeSettings);
    if (settingsDone) settingsDone.addEventListener('click', closeSettings);

    if (settingsReset) {
      settingsReset.addEventListener('click', () => {
        const motionChange = settings.motion !== SETTINGS_DEFAULTS.motion;
        try { window.localStorage.removeItem(SETTINGS_KEY); } catch (err) { /* storage blocked */ }
        applySettings(SETTINGS_DEFAULTS, { persist: false, motionChange: motionChange });
        showToast('Settings reset to defaults.');
        settingsReset.focus({ preventScroll: true });
      });
    }

    settingsDialog.addEventListener('cancel', e => { e.preventDefault(); closeSettings(); });
    settingsDialog.addEventListener('click', e => { if (e.target === settingsDialog) closeSettings(); });
    settingsDialog.addEventListener('close', syncOverlayClass);
  }

  // Follow live changes to the device's reduced-motion setting unless Reduced was chosen.
  const onMotionQueryChange = () => {
    if (settings.motion !== 'reduced') reduceMotion = motionQuery.matches;
  };
  if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', onMotionQueryChange);
  else if (typeof motionQuery.addListener === 'function') motionQuery.addListener(onMotionQueryChange);

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const mnav = $('#mobileNav');
  const menuToggle = $('#menuToggle');
  const menuClose = $('#menuClose');

  function openMenu() {
    if (!mnav || !menuToggle) return;
    mnav.classList.add('is-open');
    mnav.setAttribute('aria-hidden', 'false');
    mnav.removeAttribute('inert');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    const target = menuClose || $('a, button', mnav);
    if (target) window.setTimeout(() => target.focus({ preventScroll: true }), 60);
  }

  function closeMenu(options) {
    const opts = options || {};
    if (!mnav || !mnav.classList.contains('is-open')) return;
    mnav.classList.remove('is-open');
    mnav.setAttribute('aria-hidden', 'true');
    mnav.setAttribute('inert', '');
    document.body.classList.remove('menu-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      if (opts.restoreFocus !== false) menuToggle.focus({ preventScroll: true });
    }
  }

  if (mnav && menuToggle) {
    menuToggle.addEventListener('click', openMenu);
    if (menuClose) menuClose.addEventListener('click', () => closeMenu());

    $$('[data-mnav-link]', mnav).forEach(link => {
      link.addEventListener('click', () => closeMenu({ restoreFocus: false }));
    });

    document.addEventListener('keydown', e => {
      if (!mnav.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = $$('a[href], button:not([disabled])', mnav).filter(node => node.getClientRects().length > 0);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!mnav.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 1101px)');
    const onDesktop = e => { if (e.matches) closeMenu({ restoreFocus: false }); };
    if (typeof desktopQuery.addEventListener === 'function') desktopQuery.addEventListener('change', onDesktop);
    else if (typeof desktopQuery.addListener === 'function') desktopQuery.addListener(onDesktop);
  }

  /* ------------------------------------------------------------------------
     Global delegated clicks: details triggers, contact triggers, settings
     ------------------------------------------------------------------------ */
  document.addEventListener('click', e => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    const detailsTrigger = target.closest('[data-details]');
    if (detailsTrigger) {
      const id = detailsTrigger.getAttribute('data-details');
      if (detailsTrigger.closest('#mobileNav')) {
        closeMenu({ restoreFocus: false });
        openDrawer(id, menuToggle);
      } else {
        openDrawer(id, detailsTrigger);
      }
      return;
    }

    const contactTrigger = target.closest('[data-open-contact]');
    if (contactTrigger) {
      const topic = contactTrigger.getAttribute('data-topic') || 'general';
      if (contactTrigger.closest('#mobileNav')) {
        closeMenu({ restoreFocus: false });
        openContact(topic, menuToggle);
      } else {
        openContact(topic, contactTrigger);
      }
      return;
    }

    const settingsTrigger = target.closest('[data-open-settings]');
    if (settingsTrigger) {
      if (settingsTrigger.closest('#mobileNav')) {
        closeMenu({ restoreFocus: false });
        openSettings(menuToggle);
      } else {
        openSettings(settingsTrigger);
      }
      return;
    }

    const clearTrigger = target.closest('[data-clear-preview]');
    if (clearTrigger) {
      let cleared = true;
      try {
        window.localStorage.removeItem(CONTACT_KEY);
        window.localStorage.removeItem(SETTINGS_KEY);
      } catch (err) { cleared = false; }
      justSaved = false;
      applySettings(SETTINGS_DEFAULTS, { persist: false, motionChange: settings.motion !== SETTINGS_DEFAULTS.motion });
      showToast(cleared ? 'Preview messages and settings cleared from this browser.' : 'This browser wouldn\'t let the site clear its local data.');
      if (typeof clearTrigger.focus === 'function') clearTrigger.focus({ preventScroll: true });
      return;
    }
  });

  /* ------------------------------------------------------------------------
     FAQ accordion (numbered hairline rows, one answer open at a time)
     ------------------------------------------------------------------------ */
  const faqItems = $$('.faq-item');

  function setFaqItem(item, open) {
    const btn = $('.faq__btn', item);
    if (!btn) return;
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  }

  faqItems.forEach(item => {
    const btn = $('.faq__btn', item);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach(other => setFaqItem(other, other === item ? willOpen : false));
    });
  });
  // Sync the initial state (first answer open, the rest collapsed).
  faqItems.forEach((item, index) => setFaqItem(item, index === 0));

  /* ------------------------------------------------------------------------
     Roadmap tracker
     ------------------------------------------------------------------------ */
  const tracker = $('[data-tracker]');

  function animateCount(node, target) {
    const duration = 1500;
    const start = performance.now();
    const decimals = Number.isInteger(target) ? 0 : 1;
    const format = value => (decimals ? value.toFixed(decimals) : String(Math.round(value))) + '%';
    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = format(target * eased);
      if (t < 1) window.requestAnimationFrame(tick);
      else node.textContent = format(target);
    };
    window.requestAnimationFrame(tick);
  }

  function fillTracker() {
    if (!tracker || tracker.classList.contains('is-filled')) return;
    tracker.classList.add('is-filled');
    $$('.track__pct', tracker).forEach(node => {
      const target = parseFloat(node.getAttribute('data-target')) || 0;
      if (reduceMotion) { node.textContent = formatTargetPercent(target); return; }
      animateCount(node, target);
    });
  }

  function initTrackerObserver() {
    if (!tracker) return;
    if (!('IntersectionObserver' in window)) { fillTracker(); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          fillTracker();
          io.disconnect();
        }
      });
    }, { threshold: 0.2 });
    io.observe(tracker);
  }

  /* ------------------------------------------------------------------------
     Motion — fallback (IntersectionObserver + CSS) and GSAP path
     ------------------------------------------------------------------------ */
  function initRevealFallback() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      fillTracker();
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
    items.forEach(item => io.observe(item));
    initTrackerObserver();
  }

  function siblingDelay(node) {
    const parent = node.parentElement;
    if (!parent) return 0;
    const siblings = Array.from(parent.children).filter(child => child.classList.contains('reveal'));
    const index = siblings.indexOf(node);
    return Math.min(Math.max(index, 0), 5) * 0.07;
  }

  function initGsap() {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('gsap');

    // Hero intro + parallax only exist on the home page; sub-pages skip the timeline
    // entirely so GSAP never logs missing-target warnings.
    const hero = $('.hero');
    if (hero) {
      // Slow hero fade-in: glow and texture first, then the headline lines,
      // the horizon arc rising from the bottom edge, copy, buttons and the strip.
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .to('.hero__glow', { opacity: 1, duration: 2.4, ease: 'sine.out' }, 0)
        .to('.hero__grid, .hero__dots', { opacity: 1, duration: 2.1, ease: 'sine.out' }, 0.1)
        .to('.status', { opacity: 1, duration: 0.8 }, 0.2)
        // y: 0 is explicit: the CSS start state is translateY(114%), which GSAP
        // would otherwise parse as a pixel offset and keep after yPercent hits 0.
        .fromTo('.hero__title .line__inner', { yPercent: 114, y: 0 }, { yPercent: 0, y: 0, duration: 1.15, stagger: 0.09 }, 0.28)
        .fromTo('.horizon', { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 1.6, ease: 'power3.out' }, 0.42)
        .to('.hero__sub', { opacity: 1, duration: 0.9 }, 0.68)
        .to('.hero__actions', { opacity: 1, duration: 0.9 }, 0.8)
        .to('.hero-strip', { opacity: 1, duration: 1.0 }, 1.05);

      // Restrained scroll parallax: the top glow drifts and the arc eases down slightly slower than the page.
      const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
      const scrubFresh = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true };
      gsap.to('.hero__glow--top', { yPercent: 16, ease: 'none', scrollTrigger: Object.assign({}, scrub) });
      gsap.to('.horizon__svg', { y: () => Math.min(window.innerHeight * 0.06, 48), ease: 'none', scrollTrigger: Object.assign({}, scrubFresh) });
    }

    // Calm staggered reveals for section content.
    $$('.reveal').forEach(node => {
      const delay = siblingDelay(node);
      gsap.set(node, { opacity: 0, y: 24 });
      ScrollTrigger.create({
        trigger: node,
        start: 'top 88%',
        once: true,
        onEnter: () => gsap.to(node, {
          opacity: 1, y: 0, duration: 1.05, delay: delay, ease: 'power3.out', overwrite: true
        })
      });
    });

    // Roadmap: 2px bars + counters animate when the tracker enters view.
    if (tracker) {
      ScrollTrigger.create({ trigger: tracker, start: 'top 80%', once: true, onEnter: fillTracker });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  const yearNode = $('#year');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  // Sticky header gains a hairline + deeper glass once the page scrolls.
  const header = $('.site-header');
  let headerTick = false;
  function updateHeader() {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
    headerTick = false;
  }
  if (header) {
    window.addEventListener('scroll', () => {
      if (headerTick) return;
      headerTick = true;
      window.requestAnimationFrame(updateHeader);
    }, { passive: true });
    updateHeader();
  }

  if (reduceMotion) {
    // Static, fully visible presentation — CSS handles the reduced-motion state.
  } else if (hasGsap) {
    try {
      initGsap();
    } catch (err) {
      document.documentElement.classList.remove('gsap');
      try {
        window.gsap.set('.reveal, .status, .hero__sub, .hero__actions, .hero__grid, .hero__dots, .hero__glow, .line__inner, .horizon, .hero-strip, .horizon__svg', { clearProps: 'all' });
      } catch (ignored) { /* noop */ }
      initRevealFallback();
    }
  } else {
    initRevealFallback();
  }

  // The site is fully self-contained; nothing is exposed globally.
})();
