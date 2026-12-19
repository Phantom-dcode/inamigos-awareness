(function () {
  'use strict';

  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  var stackControllers = [];

  function initPhotoStack(stack, holdMs) {
    var selector = '.stack__card, .about-card, .prakriti-card';
    var cards = Array.prototype.slice.call(stack.querySelectorAll(selector));
    var count = cards.length;
    var active = 0;
    var timer = null;

    if (!count) {
      return null;
    }

    function layout() {
      cards.forEach(function (card, index) {
        card.setAttribute('data-pos', String((index - active + count) % count));
      });
    }

    function advance() {
      active = (active + 1) % count;
      layout();
    }

    function start() {
      if (!reduceMotionQuery.matches && !timer && count > 1) {
        timer = window.setInterval(advance, holdMs);
      }
    }

    function stop() {
      window.clearInterval(timer);
      timer = null;
    }

    layout();
    start();

    return {
      start: start,
      stop: stop
    };
  }

  function initPhotoStacks() {
    var heroStack = document.querySelector('[data-stack]');
    var groupedStacks = document.querySelectorAll('[data-photo-stack]');

    if (heroStack) {
      stackControllers.push(initPhotoStack(heroStack, 4200));
    }

    groupedStacks.forEach(function (stack) {
      var holdMs = stack.classList.contains('prakriti-stage') ? 5200 : 4600;
      stackControllers.push(initPhotoStack(stack, holdMs));
    });
  }

  function resetPhotoStackTimers() {
    stackControllers.forEach(function (controller) {
      if (controller) {
        controller.stop();
        controller.start();
      }
    });
  }

  function initPhotoReveal() {
    var photos = document.querySelectorAll('.reveal-media, .tile');

    if (!('IntersectionObserver' in window)) {
      photos.forEach(function (photo) {
        photo.classList.add('in');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -10%',
      threshold: 0.12
    });

    photos.forEach(function (photo) {
      if (photo.classList.contains('tile')) {
        photo.setAttribute('data-photo-reveal', '');
      }
      observer.observe(photo);
    });
  }

  function markLoadedPhotos() {
    document.querySelectorAll('img[data-photo]').forEach(function (image) {
      function mark() {
        var media = image.closest('.media');
        if (media) {
          media.classList.add('has-photo');
        }
      }

      if (image.complete && image.naturalWidth > 0) {
        mark();
      } else {
        image.addEventListener('load', mark, { once: true });
      }
    });
  }

  function initPhotoTilts() {
    if (!finePointerQuery.matches) {
      return;
    }

    document.querySelectorAll('.media').forEach(function (media) {
      if (!media.querySelector('img[data-photo]')) {
        return;
      }

      var frame = null;
      media.setAttribute('data-photo-tilt', '');

      media.addEventListener('pointermove', function (event) {
        var rect = media.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;

        if (frame) {
          window.cancelAnimationFrame(frame);
        }

        frame = window.requestAnimationFrame(function () {
          media.style.setProperty('--photo-rx', (-y * 5).toFixed(2) + 'deg');
          media.style.setProperty('--photo-ry', (x * 7).toFixed(2) + 'deg');
          media.style.setProperty('--photo-x', (x * 5).toFixed(2) + 'px');
          media.style.setProperty('--photo-y', (y * 5).toFixed(2) + 'px');
        });
      });

      media.addEventListener('pointerleave', function () {
        if (frame) {
          window.cancelAnimationFrame(frame);
        }
        media.style.setProperty('--photo-rx', '0deg');
        media.style.setProperty('--photo-ry', '0deg');
        media.style.setProperty('--photo-x', '0px');
        media.style.setProperty('--photo-y', '0px');
      });
    });
  }

  function initVisionTilt() {
    var box = document.querySelector('.pull');

    if (!box || !finePointerQuery.matches) {
      return;
    }

    var frame = null;

    box.addEventListener('pointermove', function (event) {
      var rect = box.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;

      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      frame = window.requestAnimationFrame(function () {
        box.style.setProperty('--pull-rx', (-y * 5).toFixed(2) + 'deg');
        box.style.setProperty('--pull-ry', (x * 7).toFixed(2) + 'deg');
        box.style.setProperty('--pull-x', (x * 5).toFixed(2) + 'px');
        box.style.setProperty('--pull-y', (y * 5).toFixed(2) + 'px');
      });
    });

    box.addEventListener('pointerleave', function () {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      box.style.setProperty('--pull-rx', '0deg');
      box.style.setProperty('--pull-ry', '0deg');
      box.style.setProperty('--pull-x', '0px');
      box.style.setProperty('--pull-y', '0px');
    });
  }

  document.addEventListener('visibilitychange', function () {
    stackControllers.forEach(function (controller) {
      if (!controller) {
        return;
      }
      if (document.hidden) {
        controller.stop();
      } else {
        controller.start();
      }
    });
  });

  reduceMotionQuery.addEventListener('change', resetPhotoStackTimers);

  initPhotoStacks();
  initPhotoReveal();
  markLoadedPhotos();
  initPhotoTilts();
  initVisionTilt();
})();
