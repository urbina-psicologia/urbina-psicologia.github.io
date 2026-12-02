// Movimiento de la navegación y entradas suaves al hacer scroll
(function () {
  var header = document.querySelector('.header');
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  var links = nav ? nav.querySelectorAll('a') : [];

  // Encabezado compacto al bajar
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menú móvil
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  btn.addEventListener('click', function () { setMenu(!header.classList.contains('menu-open')); });
  links.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Enlace activo según la sección visible
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.classList.remove('is-active'); });
          map[en.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    // Entradas al hacer scroll
    var items = document.querySelectorAll('.areas-band .wrap > *, .section .eyebrow, .section .title, .section .intro, .about__photo, .about__text, .card--soft, .service, .steps li, .tools > *, .closing__inner > *');
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); reveal.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) {
      var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(sibs, 5) * 80 + 'ms';
      reveal.observe(el);
    });
  }
})();
