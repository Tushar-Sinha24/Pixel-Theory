(function () {
  // Contact settings. FORM_ENDPOINT sends form entries to the email via FormSubmit (free, no account;
  // the first entry triggers a one-time activation email to this address).
  var CONTACT = {
    email: 'pixeltheoryindia@gmail.com',
    whatsapp: '918210022797',
    FORM_ENDPOINT: 'https://formsubmit.co/ajax/pixeltheoryindia@gmail.com'
  };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Phone menu
  var menuBtn = document.getElementById('menu-btn'), menu = document.getElementById('mobile-menu');
  function setMenu(open) { menu.hidden = !open; menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  addEventListener('scroll', function () { if (!menu.hidden) setMenu(false); }, { passive: true });
  document.addEventListener('click', function (e) { if (!menu.hidden && !e.target.closest('.site-header')) setMenu(false); });

  // "measurable": tap plays the yellow wave on touch screens (hover does it with a mouse)
  var measure = document.querySelector('.measure'), playTimer;
  if (measure && !reduce) document.querySelector('.hero h1').addEventListener('click', function () {
    measure.classList.add('play'); clearTimeout(playTimer);
    playTimer = setTimeout(function () { measure.classList.remove('play'); }, 3200);
  });

  // Copy email
  var copyBtn = document.getElementById('copy'), email = CONTACT.email;
  copyBtn.addEventListener('click', function () {
    function done(ok) {
      copyBtn.textContent = ok ? 'Copied' : 'Select and copy';
      document.getElementById('copy-status').textContent = ok ? 'Email address copied' : 'Could not copy. The address is selected, copy it from there.';
      setTimeout(function () { copyBtn.textContent = 'Copy'; }, 2000);
    }
    try {
      navigator.clipboard.writeText(email).then(function () { done(true); }, function () { selectEmail(); done(false); });
    } catch (e) { selectEmail(); done(false); }
  });
  function selectEmail() { var r = document.createRange(); r.selectNodeContents(document.getElementById('email')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }

  // Enquiry form: validates, emails the entry to CONTACT.email through FormSubmit,
  // and offers WhatsApp (and email) as a second way to reach us.
  var form = document.getElementById('enquiry'), note = document.getElementById('form-note');
  var sendBtn = document.getElementById('send-btn'), alt = document.getElementById('form-alt');
  var altWa = document.getElementById('alt-wa'), altMail = document.getElementById('alt-mail');
  function waLink(text) { return 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(text); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var names = { name: 'your name', email: 'your email', message: 'a short message' };
    var fields = form.querySelectorAll('[required]');
    var missing = [].filter.call(fields, function (el) { return !el.value.trim() || !el.checkValidity(); });
    [].forEach.call(fields, function (el) { el.setAttribute('aria-invalid', missing.indexOf(el) > -1 ? 'true' : 'false'); });
    if (missing.length) {
      note.className = 'form-note err';
      note.textContent = (missing.length === 1 && missing[0].name === 'email' && missing[0].value.trim())
        ? 'Check your email address.'
        : 'Please add ' + missing.map(function (el) { return names[el.name]; }).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.';
      missing[0].focus(); return;
    }
    var v = {
      name: form.name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(),
      company: form.company.value.trim(), service: form.service.value, message: form.message.value.trim()
    };
    var summary = 'Hi Pixel Theory, I’m ' + v.name + (v.company ? ' from ' + v.company : '') + '.\n' +
      'Interested in: ' + v.service + '\n\n' + v.message + '\n\n' + v.email + (v.phone ? ' · ' + v.phone : '');
    altWa.href = waLink(summary);
    altMail.href = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Project enquiry: ' + v.service) + '&body=' + encodeURIComponent(summary);

    sendBtn.disabled = true; alt.hidden = true;
    note.className = 'form-note'; note.textContent = 'Sending…';
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(CONTACT.FORM_ENDPOINT, {
      method: 'POST', signal: ctrl ? ctrl.signal : undefined,
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: v.name, email: v.email, phone: v.phone || '-', company: v.company || '-', service: v.service, message: v.message,
        _subject: 'New website enquiry: ' + v.service + ' (' + v.name + ')',
        _template: 'table', _captcha: 'false', _honey: form._honey.value
      })
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || 'Not sent'); });
    }).then(function () {
      note.className = 'form-note ok';
      note.textContent = 'Thanks, ' + v.name.split(' ')[0] + '. Your message is with us and we’ll get back to you soon.';
      altWa.textContent = 'Also send on WhatsApp'; altMail.hidden = true; alt.hidden = false;
      form.reset();
    }).catch(function () {
      note.className = 'form-note err';
      note.textContent = 'We couldn’t send that just now. Send it on WhatsApp or by email instead, your message is ready to go.';
      altWa.textContent = 'Send on WhatsApp'; altMail.hidden = false; alt.hidden = false;
    }).then(function () { clearTimeout(timer); sendBtn.disabled = false; });
  });

  // Scroll: header progress bar and the Theory Lens turning with the page.
  var bar = document.getElementById('progress');
  var spins = [document.getElementById('logo-spin'), document.getElementById('hero-spin')];
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - innerHeight, y = scrollY;
      bar.style.setProperty('--p', (max > 0 ? Math.min(100, y / max * 100) : 0) + '%');
      if (!reduce) {
        spins[0].style.transform = 'rotate(' + (y * 0.25) + 'deg)';
        spins[1].style.transform = 'rotate(' + (y * 0.18) + 'deg)';
      }
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Hero field: a quiet dot grid. Pixels light up yellow around the cursor and now and then on their own.
  var cv = document.getElementById('field'), ctx = cv.getContext('2d');
  var gap = 26, cols = 0, rows = 0, life = [], mouse = null, dpr = 1;
  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function size() {
    var r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    cols = Math.ceil(r.width / gap) + 1; rows = Math.ceil(r.height / gap) + 1;
    life = new Float32Array(cols * rows);
  }
  var hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  hero.addEventListener('pointerleave', function () { mouse = null; });
  var line, yellow, visible = true;
  function readColors() { line = css('--line'); yellow = css('--yellow'); }
  readColors();
  var scheme = matchMedia('(prefers-color-scheme: dark)');
  if (scheme.addEventListener) scheme.addEventListener('change', readColors);
  new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (entries) {
    var was = visible; visible = entries[0].isIntersecting;
    if (visible && !was && !reduce) requestAnimationFrame(frame);
  }).observe(hero);
  function frame() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!reduce && Math.random() < 0.08) life[(Math.random() * life.length) | 0] = 1;
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
      var k = j * cols + i, x = i * gap, y = j * gap;
      if (mouse) { var dx = x - mouse.x, dy = y - mouse.y; if (dx * dx + dy * dy < 5000) life[k] = Math.max(life[k], 1 - Math.sqrt(dx * dx + dy * dy) / 71); }
      ctx.fillStyle = line; ctx.fillRect(x - 1, y - 1, 2, 2);
      if (life[k] > 0.02) {
        ctx.globalAlpha = life[k]; ctx.fillStyle = yellow;
        var s = 4 + 6 * life[k]; ctx.fillRect(x - s / 2, y - s / 2, s, s);
        ctx.globalAlpha = 1; life[k] *= 0.94;
      } else life[k] = 0;
    }
    if (!reduce && visible) requestAnimationFrame(frame);
  }
  size(); requestAnimationFrame(frame);
  addEventListener('resize', function () { size(); if (reduce) requestAnimationFrame(frame); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { size(); if (reduce) requestAnimationFrame(frame); }).observe(cv);
})();
