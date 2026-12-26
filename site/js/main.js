/* =========================================================
   jrduarte.dev — interactividad (sin dependencias)
   ========================================================= */
(function () {
  'use strict';

  var WHATSAPP = '584248038384';
  var WA_DEFAULT_MSG = 'Hola Jose, vi tu portfolio en jrduarte.dev y me gustaría hablar contigo.';
  var root = document.documentElement;
  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Tema claro / oscuro ---------- */
  var themeBtn = $('#theme-toggle');
  var metaTheme = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0b0d12' : '#f7f8fb');
  }
  applyTheme(root.getAttribute('data-theme') || 'dark');

  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });


  /* ---------- Navegación ---------- */
  var nav = $('#nav');
  var burger = $('#burger');
  var menu = $('#menu');

  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menú');
  }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Resalta la sección visible en el menú
  var links = $$('.nav__links a');
  var sections = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Texto que se escribe solo ---------- */
  var typed = $('#typed');
  var roles = [
    'Desarrollador Full Stack',
    'React · Laravel · PHP · MySQL',
    'WordPress a medida',
    'Ingeniero en Telecomunicaciones',
    'Infraestructura en AWS'
  ];
  if (typed && !reduceMotion) {
    var r = 0, i = roles[0].length, deleting = true;
    (function tick() {
      var word = roles[r];
      typed.textContent = word.slice(0, i);
      var delay = deleting ? 35 : 70;
      if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      else if (!deleting && i === roles[r].length) { deleting = true; delay = 2200; }
      i += deleting ? -1 : 1;
      setTimeout(tick, delay);
    })();
  }

  /* ---------- Contadores animados ---------- */
  function countUp(el) {
    var target = +el.getAttribute('data-count');
    if (reduceMotion) { el.textContent = target; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Aparición al hacer scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el, idx) {
      el.style.transitionDelay = (idx % 3) * 80 + 'ms';
      io.observe(el);
    });

    var co = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach(function (el) { co.observe(el); });
  } else {
    root.classList.add('js-off');
    $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  /* ---------- Brillo que sigue al cursor en las tarjetas ---------- */
  $$('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Foto con efecto 3D ---------- */
  var tilt = $('#tilt');
  if (tilt && !reduceMotion && matchMedia('(hover: hover)').matches) {
    tilt.addEventListener('pointermove', function (e) {
      var r = tilt.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = 'perspective(900px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 12) + 'deg)';
    });
    tilt.addEventListener('pointerleave', function () { tilt.style.transform = ''; });
  }

  /* ---------- Filtro de proyectos ---------- */
  var filters = $$('.filter');
  var projects = $$('.project');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      projects.forEach(function (p) {
        var show = f === 'all' || p.getAttribute('data-tags').split(' ').indexOf(f) !== -1;
        p.classList.toggle('is-hidden', !show);
        if (show) p.classList.add('is-visible');
      });
    });
  });

  /* ---------- Enlaces de WhatsApp con mensaje predefinido ---------- */
  function waUrl(text) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text); }
  $$('.js-wa').forEach(function (a) { a.href = waUrl(WA_DEFAULT_MSG); });

  /* ---------- Formulario de contacto ---------- */
  var form = $('#contact-form');
  var note = $('#f-note');
  var submit = $('#f-submit');

  function setNote(msg, type) {
    note.textContent = msg;
    note.className = 'form__note' + (type ? ' ' + type : '');
  }

  function validate() {
    var ok = true;
    $$('[required]', form).forEach(function (input) {
      var valid = input.value.trim() !== '' && (input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
      input.closest('.field').classList.toggle('is-invalid', !valid);
      if (!valid && ok) { input.focus(); ok = false; }
    });
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.botcheck.checked) return;          // bot
    if (!validate()) { setNote('Revisa los campos marcados.', 'err'); return; }

    var data = new FormData(form);
    var key = (data.get('access_key') || '').trim();

    // Sin clave de Web3Forms: el mensaje se envía por WhatsApp
    if (!key) {
      var text = 'Hola Jose, te escribo desde jrduarte.dev.\n\n' +
        'Nombre: ' + data.get('name') + '\n' +
        'Correo: ' + data.get('email') + '\n' +
        'Motivo: ' + data.get('motivo') + '\n\n' +
        data.get('message');
      window.open(waUrl(text), '_blank', 'noopener');
      setNote('Abriendo WhatsApp con tu mensaje…', 'ok');
      form.reset();
      return;
    }

    submit.disabled = true;
    setNote('Enviando…');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (!json.success) throw new Error(json.message || 'Error');
        setNote('¡Gracias! Tu mensaje fue enviado. Te responderé pronto.', 'ok');
        form.reset();
      })
      .catch(function () {
        setNote('No se pudo enviar. Escríbeme por WhatsApp o correo.', 'err');
      })
      .finally(function () { submit.disabled = false; });
  });

  $$('[required]', form).forEach(function (input) {
    input.addEventListener('input', function () { input.closest('.field').classList.remove('is-invalid'); });
  });

  /* ---------- Año del pie ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
