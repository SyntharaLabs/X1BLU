(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');

  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -4% 0px' });
    reveals.forEach((el) => observer.observe(el));
  }

  const mark = document.querySelector('[data-parallax]');
  if (mark && !reduced && window.matchMedia('(pointer:fine)').matches) {
    let frame = 0;
    window.addEventListener('pointermove', (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / innerWidth - 0.5) * 8;
        const y = (event.clientY / innerHeight - 0.5) * 6;
        mark.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    }, { passive: true });
  }

  const splashVideo = document.querySelector('.hero-video');
  const splashButton = document.querySelector('.splash-button');
  const splashLabel = splashButton?.querySelector('strong');

  if (mark && splashVideo && splashButton && splashLabel) {
    splashVideo.load();

    const resetButton = () => {
      splashButton.disabled = false;
      splashLabel.textContent = 'Splash Again';
      splashButton.setAttribute('aria-label', 'Replay the BLU whale splash-down animation');
    };

    splashButton.addEventListener('click', async () => {
      splashButton.disabled = true;
      splashLabel.textContent = 'Splashing…';
      splashVideo.currentTime = 0;
      mark.classList.add('is-playing');

      try {
        await splashVideo.play();
        splashButton.disabled = false;
      } catch (_error) {
        mark.classList.remove('is-playing');
        splashLabel.textContent = 'Splash Down';
        splashButton.disabled = false;
      }
    });

    splashVideo.addEventListener('ended', resetButton);
    splashVideo.addEventListener('error', () => {
      mark.classList.remove('is-playing');
      splashLabel.textContent = 'Splash Down';
      splashButton.disabled = false;
    });
  }
})();
