/* Weekendev landing page scripts */

// Show the floating call button once the visitor has scrolled past the hero.
(function () {
  const floatBtn = document.querySelector('.float');
  if (!floatBtn) return;
  window.addEventListener(
    'scroll',
    function () {
      floatBtn.style.display = window.scrollY > 700 ? 'inline-flex' : 'none';
    },
    { passive: true }
  );
})();

// Draw the guarantee chart line when it scrolls into view.
(function () {
  const section = document.getElementById('guarantee');
  if (!section || !('IntersectionObserver' in window)) return;
  section.classList.add('anim');
  new IntersectionObserver(
    function (entries, observer) {
      if (entries.some((entry) => entry.isIntersecting)) {
        section.classList.add('in');
        observer.disconnect();
      }
    },
    { threshold: 0.3 }
  ).observe(section.querySelector('.gxcard'));
})();
