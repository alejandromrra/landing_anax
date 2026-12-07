/*
 * ANAX · Portada de la empresa.
 * Carrusel de productos, apariciones al hacer scroll, contadores de la ficha del hero,
 * formulario que abre WhatsApp con el mensaje escrito y botón flotante en móvil.
 * Sin dependencias.
 */
(function () {
  'use strict';

  var WHATSAPP = '34640741808';
  var menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();

  /* ── Apariciones al hacer scroll ─────────────────────────── */
  var revelar = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !menosMovimiento) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visto');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    // Escalonado entre hermanos para que no aparezca todo de golpe
    revelar.forEach(function (el) {
      var hermanos = Array.prototype.filter.call(el.parentElement.children, function (h) { return h.classList.contains('rv'); });
      var i = hermanos.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
      io.observe(el);
    });
  } else {
    revelar.forEach(function (el) { el.classList.add('is-visto'); });
  }

  /* ── Contadores de la ficha del hero ─────────────────────── */
  if (!menosMovimiento) {
    document.querySelectorAll('[data-contar]').forEach(function (el) {
      var fin = parseInt(el.getAttribute('data-contar'), 10);
      var sufijo = el.textContent.replace(/^[\d.]+/, '');
      var inicio = null;
      var dur = 1400;
      el.textContent = '0' + sufijo;
      setTimeout(function () {
        requestAnimationFrame(function paso(t) {
          if (!inicio) inicio = t;
          var p = Math.min((t - inicio) / dur, 1);
          var suave = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(fin * suave) + sufijo;
          if (p < 1) requestAnimationFrame(paso);
        });
      }, 2600);
    });
  }

  /* ── Carrusel de productos ───────────────────────────────── */
  var pc = document.querySelector('.pc');
  if (pc) {
    var pista = pc.querySelector('.pc-pista');
    var ventana = pc.querySelector('.pc-ventana');
    var slides = Array.prototype.slice.call(pc.querySelectorAll('.pc-slide'));
    var tabs = Array.prototype.slice.call(pc.querySelectorAll('.pc-tab'));
    var anuncio = document.getElementById('pc-anuncio');
    var flechas = document.querySelectorAll('[data-pc]');
    var actual = 0;
    var TIEMPO = 8000;
    var auto = !menosMovimiento;
    var visible = false;

    pc.style.setProperty('--pc-tiempo', TIEMPO + 'ms');

    function ir(n, anunciar) {
      n = (n + slides.length) % slides.length;
      actual = n;
      pista.style.transform = 'translateX(' + (-n * 100) + '%)';
      slides.forEach(function (s, i) {
        var activo = i === n;
        // Quitar y volver a poner la clase reinicia las animaciones de la diapositiva
        s.classList.remove('is-active');
        if (activo) { void s.offsetWidth; s.classList.add('is-active'); }
        s.setAttribute('aria-hidden', activo ? 'false' : 'true');
        if ('inert' in s) s.inert = !activo;
      });
      tabs.forEach(function (t, i) {
        var activo = i === n;
        t.setAttribute('aria-selected', activo ? 'true' : 'false');
        t.tabIndex = activo ? 0 : -1;
        // Reinicia la barra de progreso de la pestaña activa
        var barra = t.querySelector('.pc-progreso');
        barra.style.animation = 'none';
        void barra.offsetWidth;
        barra.style.animation = '';
      });
      if (anunciar && anuncio) anuncio.textContent = slides[n].getAttribute('aria-label');
    }

    function pararAuto() {
      auto = false;
      pc.classList.remove('is-auto');
    }

    // La barra de la pestaña activa marca el tiempo: al llenarse, pasa a la siguiente
    tabs.forEach(function (t) {
      t.querySelector('.pc-progreso').addEventListener('animationend', function () {
        if (auto && visible) ir(actual + 1, false);
      });
    });

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pararAuto(); ir(i, true); });
      t.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k !== 'ArrowRight' && k !== 'ArrowLeft' && k !== 'Home' && k !== 'End') return;
        e.preventDefault();
        pararAuto();
        var n = k === 'ArrowRight' ? actual + 1 : k === 'ArrowLeft' ? actual - 1 : k === 'Home' ? 0 : slides.length - 1;
        ir(n, true);
        tabs[(n + slides.length) % slides.length].focus();
      });
    });

    flechas.forEach(function (b) {
      b.addEventListener('click', function () {
        pararAuto();
        ir(actual + (b.getAttribute('data-pc') === 'next' ? 1 : -1), true);
      });
    });

    // Pausa mientras el ratón o el foco están dentro
    pc.addEventListener('mouseenter', function () { pc.classList.add('is-pausa'); });
    pc.addEventListener('mouseleave', function () { pc.classList.remove('is-pausa'); });
    pc.addEventListener('focusin', function () { pc.classList.add('is-pausa'); });
    pc.addEventListener('focusout', function (e) { if (!pc.contains(e.relatedTarget)) pc.classList.remove('is-pausa'); });

    // Deslizar con el dedo
    var x0 = null, y0 = null;
    ventana.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      x0 = e.clientX; y0 = e.clientY;
    });
    ventana.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        pararAuto();
        ir(actual + (dx < 0 ? 1 : -1), true);
      }
    });
    ventana.addEventListener('pointercancel', function () { x0 = null; });

    // Solo corre (y reinicia las animaciones) cuando el carrusel se ve
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          var antes = visible;
          visible = e.isIntersecting;
          if (visible && !antes) {
            if (auto) pc.classList.add('is-auto');
            ir(actual, false);
          }
          if (!visible) pc.classList.add('is-pausa');
          else if (!pc.matches(':hover') && !pc.contains(document.activeElement)) pc.classList.remove('is-pausa');
        });
      }, { threshold: 0.35 }).observe(pc);
    } else {
      visible = true;
      if (auto) pc.classList.add('is-auto');
    }

    ir(0, false);
  }

  /* ── Formulario → WhatsApp ───────────────────────────────── */
  var form = document.getElementById('form-contacto');
  if (form) {
    var error = form.querySelector('.cf-error');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var negocio = form.negocio.value.trim();
      var tipo = (form.querySelector('[name=tipo]:checked') || {}).value || 'un software a medida';
      var mensaje = form.mensaje.value.trim();
      form.nombre.setAttribute('aria-invalid', nombre ? 'false' : 'true');
      form.negocio.setAttribute('aria-invalid', negocio ? 'false' : 'true');
      if (!nombre || !negocio) {
        error.hidden = false;
        (nombre ? form.negocio : form.nombre).focus();
        return;
      }
      error.hidden = true;
      var texto = 'Hola, soy ' + nombre + ' de ' + negocio + '. Me interesa ' + tipo + '.' + (mensaje ? ' ' + mensaje : '');
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
  }

  /* ── Botón flotante en móvil ─────────────────────────────── */
  var flota = document.querySelector('.ax-flota');
  var hero = document.querySelector('.ax-hero');
  var contacto = document.getElementById('contacto');
  if (flota && hero && 'IntersectionObserver' in window) {
    var heroVisible = true, contactoVisible = false;
    var pintar = function () { flota.classList.toggle('is-visible', !heroVisible && !contactoVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; pintar(); }).observe(hero);
    if (contacto) new IntersectionObserver(function (e) { contactoVisible = e[0].isIntersecting; pintar(); }).observe(contacto);
  }
})();
