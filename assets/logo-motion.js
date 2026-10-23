const gallery = document.querySelector('#logo-gallery');
const items = window.LOGO_MOTION_ITEMS || [];

document.querySelector('#video-count').textContent = items.length;
document.querySelector('#year').textContent = new Date().getFullYear();

items.forEach((item, index) => {
  const card = document.createElement('article');
  card.className = 'logo-card';
  const thumbnail = item.file.replace(/\.mp4$/i, '.jpg');
  card.innerHTML = `<div class="logo-player" role="button" tabindex="0" aria-label="Play ${item.title}"><video muted loop playsinline preload="none" poster="assets/thumbnails/logo-motion/${thumbnail}" controlslist="nodownload noplaybackrate" disablepictureinpicture data-src="assets/videos/logo-motion/${item.file}"></video></div><h3>${item.title}</h3><small>LOGO MOTION / ${String(index + 1).padStart(2, '0')}</small>`;
  gallery.appendChild(card);
});

const players = [...document.querySelectorAll('.logo-player')];
const toggle = (player) => {
  const video = player.querySelector('video');
  if (!video.src) video.src = video.dataset.src;
  players.forEach((other) => {
    if (other === player) return;
    const otherVideo = other.querySelector('video');
    otherVideo.pause(); otherVideo.muted = true;
    other.classList.remove('is-playing', 'sound-on');
  });
  if (video.paused) {
    video.muted = false;
    video.play().then(() => player.classList.add('is-playing', 'sound-on')).catch(() => {});
  } else {
    video.pause();
    player.classList.remove('is-playing', 'sound-on');
  }
};

players.forEach((player) => {
  player.addEventListener('click', () => toggle(player));
  player.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(player); }
  });
  player.addEventListener('contextmenu', (event) => event.preventDefault());
});

document.addEventListener('contextmenu', (event) => {
  if (event.target.closest('.logo-player')) event.preventDefault();
});
