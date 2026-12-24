/* Weekendev landing page scripts */

// Show the floating call button after the hero, and hide it over the booking form.
(function () {
  const floatBtn = document.querySelector('.float');
  const book = document.getElementById('book');
  if (!floatBtn || !book) return;
  window.addEventListener(
    'scroll',
    function () {
      const box = book.getBoundingClientRect();
      const formVisible = box.top < window.innerHeight && box.bottom > 0;
      floatBtn.style.display = window.scrollY > 700 && !formVisible ? 'inline-flex' : 'none';
    },
    { passive: true }
  );
})();

// Send the booking form without leaving the page.
(function () {
  const form = document.querySelector('.bookform');
  if (!form) return;
  const done = document.querySelector('.formdone');
  const status = form.querySelector('.formstatus');
  const button = form.querySelector('button');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    status.textContent = '';
    button.disabled = true;
    try {
      const endpoint = form.getAttribute('action');
      if (!endpoint) throw new Error('The booking form has no action URL yet.');
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Form service replied ' + response.status);
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch (error) {
      console.error(error);
      status.textContent = 'Sorry, your details were not sent. Please try again later.';
    } finally {
      button.disabled = false;
    }
  });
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
