(function () {
  var doc = document.documentElement, body = document.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Phone menu: open and close, with Close label, Escape, link tap and scroll lock
  var t = document.querySelector('.menu-toggle'), n = document.getElementById('nav');
  function setMenu(open) {
    n.classList.toggle('open', open);
    t.setAttribute('aria-expanded', open);
    t.textContent = open ? 'Close ✕' : 'Menu';
    body.classList.toggle('menu-open', open);
  }
  if (t && n) {
    t.addEventListener('click', function () { setMenu(!n.classList.contains('open')); });
    n.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && n.classList.contains('open')) { setMenu(false); t.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 860 && n.classList.contains('open')) setMenu(false); });
  }

  // Orbit animation pauses for people who prefer less motion
  document.querySelectorAll('svg.orbit').forEach(function (o) { if (reduce && o.pauseAnimations) o.pauseAnimations(); });

  // WhatsApp button: on phones, wait until the hero has scrolled past
  var wa = document.querySelector('.wa-float'), hero = document.querySelector('.hero');
  if (wa && hero && 'IntersectionObserver' in window) {
    var mq = window.matchMedia('(max-width: 860px)');
    new IntersectionObserver(function (entries) {
      wa.classList.toggle('hide', mq.matches && entries[0].isIntersecting);
    }, { threshold: 0.35 }).observe(hero);
  }

  // Gentle reveal for blocks further down the page
  if (!reduce && 'IntersectionObserver' in window) {
    doc.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main section .section-head, main section .cards, main section .work, main section .steps, main section .faq details, main section .group, main section .about-grid')
      .forEach(function (el) {
        if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('reveal'); io.observe(el); }
      });
  }

  // Quote form: fill a WhatsApp message or an email
  var form = document.getElementById('quote');
  if (form) {
    var q = new URLSearchParams(location.search).get('service');
    if (q) { var sel = form.querySelector('select'); for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === q) sel.selectedIndex = i; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form), lines = [];
      d.forEach(function (v, k) { if (v) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + ': ' + v); });
      var subject = 'Website enquiry from ' + (d.get('business') || d.get('name'));
      if (e.submitter && e.submitter.value === 'wa') {
        window.open(form.dataset.wa + '?text=' + encodeURIComponent('Hi DaoLabz, I\'d like a quote.\n\n' + lines.join('\n')), '_blank', 'noopener');
        return;
      }
      location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
