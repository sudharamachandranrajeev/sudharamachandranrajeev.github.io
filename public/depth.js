// Pointer and scroll depth for the Architect 3D hero. No libraries, no network
// calls. It only sets three numbers on the hero ([data-stage]): --px and --py
// (pointer position, -1 to 1) and --sy (scroll, in px). The CSS turns them into
// small transforms. Without this file, or with reduced motion, the hero is still.
(function () {
  if (!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function start() {
    var stage = document.querySelector('[data-stage]');
    if (!stage) return;
    var tx = 0, ty = 0, x = 0, y = 0, lastSy = -1, raf = 0;
    var height = stage.offsetHeight;

    function frame() {
      raf = 0;
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      stage.style.setProperty('--px', x.toFixed(4));
      stage.style.setProperty('--py', y.toFixed(4));
      // Only while the hero is on screen; past it, nothing needs to move.
      var sy = Math.min(window.scrollY, height);
      if (sy !== lastSy) {
        lastSy = sy;
        stage.style.setProperty('--sy', sy.toFixed(1));
      }
      if (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001) raf = requestAnimationFrame(frame);
    }

    function kick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    // Pointer parallax only for a mouse or pen; touch screens get scroll depth only.
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener(
        'pointermove',
        function (e) {
          tx = (e.clientX / window.innerWidth) * 2 - 1;
          ty = (e.clientY / window.innerHeight) * 2 - 1;
          kick();
        },
        { passive: true }
      );
      document.documentElement.addEventListener('pointerleave', function () {
        tx = 0;
        ty = 0;
        kick();
      });
    }
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', function () {
      height = stage.offsetHeight;
      kick();
    });
    kick();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
