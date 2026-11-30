/* ============================================================
   Mouras-World — animações compartilhadas (anim.js)
   - Revela cards de seção ao rolar (sem esconder o que já está visível)
   - Dá hover de elevação aos cards
   - Coloca brilho nos botões primários
   Seguro: se algo falhar, o conteúdo continua visível.
   ============================================================ */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealAll(els) {
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (e) { e.classList.remove('anim-prep'); e.classList.add('anim-in'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('anim-in');
          en.target.classList.remove('anim-prep');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { obs.observe(e); });
  }

  function init() {
    var vh = window.innerHeight || 800;

    // 1) cards de seção: entrada ao rolar + hover de elevação
    var cards = Array.prototype.slice.call(document.querySelectorAll('section .glass-card'));
    var toReveal = [];
    cards.forEach(function (c) {
      if (c.closest('header')) return;                 // nunca o header fixo
      if (c.classList.contains('mw-lift')) { /* já tem */ } else { c.classList.add('mw-lift'); }
      if (c.classList.contains('reveal')) return;      // já é controlado pela própria página
      // só prepara (esconde) o que está bem abaixo da dobra
      var top = c.getBoundingClientRect().top;
      if (top > vh * 0.85) { c.classList.add('anim-prep'); toReveal.push(c); }
    });
    revealAll(toReveal);

    // 2) brilho nos botões/links primários (os com gradiente roxo)
    Array.prototype.slice.call(document.querySelectorAll('a,button')).forEach(function (b) {
      var cls = b.className && b.className.baseVal !== undefined ? b.className.baseVal : (b.className || '');
      if (typeof cls === 'string' && /from-brand-primary/.test(cls) && !/btn-shine/.test(cls)) {
        b.classList.add('btn-shine');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
