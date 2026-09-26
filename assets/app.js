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
