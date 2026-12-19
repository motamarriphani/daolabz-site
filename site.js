(function () {
  var t = document.querySelector('.menu-toggle'), n = document.getElementById('nav');
  if (t && n) t.addEventListener('click', function () {
    var open = n.classList.toggle('open'); t.setAttribute('aria-expanded', open);
  });
  var orbit = document.getElementById('orbit');
  if (orbit && window.matchMedia('(prefers-reduced-motion: reduce)').matches && orbit.pauseAnimations) orbit.pauseAnimations();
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
