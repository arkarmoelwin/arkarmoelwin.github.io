const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    projects.forEach((project) => {
      project.classList.toggle('hidden', category !== 'all' && project.dataset.category !== category);
    });
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelectorAll('.cover-video').forEach((cover) => {
  const videos = [...cover.querySelectorAll('video')];
  const video = cover.querySelector('.video-main') || videos[0];
  const play = () => {
    document.querySelectorAll('.cover-video video').forEach((other) => {
      if (other !== video) {
        other.pause();
        other.closest('.cover-video').classList.remove('is-playing');
      }
    });
    videos.forEach((item) => item.play().catch(() => {}));
    video.play().then(() => cover.classList.add('is-playing')).catch(() => {});
  };
  const pause = () => {
    videos.forEach((item) => item.pause());
    video.muted = true;
    cover.classList.remove('is-playing');
    cover.classList.remove('sound-on');
  };

  cover.addEventListener('mouseenter', play);
  cover.addEventListener('mouseleave', pause);
  cover.addEventListener('click', () => {
    if (video.paused) play();
    video.muted = !video.muted;
    cover.classList.toggle('sound-on', !video.muted);
  });
  video.addEventListener('ended', () => cover.classList.remove('is-playing'));
});


// One-time entrances keep the work readable and leave content visible if JS fails.
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const running = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (preference.matches) return;
      const animation = entry.target.animate([
        { opacity: 0, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 650, delay: Number(entry.target.dataset.entranceDelay || 0), easing: 'cubic-bezier(.22,1,.36,1)' });
      running.add(animation);
      animation.finished.then(() => running.delete(animation), () => running.delete(animation));
    });
  }, { threshold: 0.08 });
  const groups = [
    '.hero-copy > *', '.specialties > article', '.work .section-head',
    '.project-grid > .project', '.vertical-showcase .section-head',
    '.vertical-grid > article', '.about-grid > *', '.job-card', '.toolkit',
    '.contact > h2', '.contact-intro', '.enquiry-card'
  ];
  groups.forEach((selector) => document.querySelectorAll(selector).forEach((element, index) => {
    element.dataset.entranceDelay = String(Math.min(index % 3, 2) * 75);
    observer.observe(element);
  }));
  preference.addEventListener('change', () => {
    if (!preference.matches) return;
    observer.disconnect();
    running.forEach((animation) => animation.cancel());
    running.clear();
  });
})();
