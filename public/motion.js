// Scroll reveal for the portfolio site. No libraries, no network calls.
// Without this file (or with reduced motion) every element stays visible:
// the hidden "before reveal" state only applies once the .motion class is set.
(function () {
  var root = document.documentElement;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('motion');

  function start() {
    var pending = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    var queued = false;

    function show(el) {
      el.classList.add('is-in');
      io.unobserve(el);
      // Once settled, drop the stagger delay so hover effects respond at once.
      setTimeout(function () {
        el.classList.add('settled');
      }, 1300);
    }

    // A fast jump (End key, scrollbar drag, link to an anchor) can skip past
    // an element before the observer sees it. Show anything already above.
    function sweep() {
      queued = false;
      pending = pending.filter(function (el) {
        if (el.classList.contains('is-in')) return false;
        if (el.getBoundingClientRect().bottom < 0) {
          show(el);
          return false;
        }
        return true;
      });
      if (!pending.length) window.removeEventListener('scroll', onScroll);
    }

    function onScroll() {
      if (!queued) {
        queued = true;
        requestAnimationFrame(sweep);
      }
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) show(e.target);
        });
        sweep();
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    pending.forEach(function (el) {
      io.observe(el);
    });
    window.addEventListener('scroll', onScroll, { passive: true });

    // Before printing, show everything that has not been revealed yet.
    window.addEventListener('beforeprint', function () {
      root.classList.remove('motion');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
