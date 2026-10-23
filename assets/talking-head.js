const gallery = document.querySelector('#talking-gallery');
const items = window.TALKING_HEAD_ITEMS || [];

document.querySelector('#video-count').textContent = items.length;
document.querySelector('#year').textContent = new Date().getFullYear();

items.forEach((item, index) => {
  const card = document.createElement('article');
  card.className = item.ratio === '16 / 9' ? 'talking-card is-landscape' : 'talking-card';
  const thumbnail = item.file.replace(/\.mp4$/i, '.jpg');
  card.innerHTML = `<div class="talking-player" style="--ratio:${item.ratio}" role="button" tabindex="0" aria-label="Play ${item.title}"><video muted loop playsinline preload="none" poster="assets/thumbnails/talking-head/${thumbnail}" controlslist="nodownload noplaybackrate" disablepictureinpicture data-src="assets/videos/talking-head/${item.file}"></video></div><div class="card-meta"><div><h3>${item.title}</h3><small>VIDEO EDITING / ${String(index + 1).padStart(2, '0')}</small></div><span>↗</span></div>`;
  gallery.appendChild(card);
});

const players = [...document.querySelectorAll('.talking-player')];
const toggle = (player) => {
  const video = player.querySelector('video');
  if (!video.src) video.src = video.dataset.src;
  players.forEach((other) => {
    if (other === player) return;
    const otherVideo = other.querySelector('video');
    otherVideo.pause(); otherVideo.muted = true;
    other.classList.remove('is-playing');
  });
  if (video.paused) {
    video.muted = false;
    video.play().then(() => player.classList.add('is-playing')).catch(() => {});
  } else {
    video.pause(); player.classList.remove('is-playing');
  }
};

players.forEach((player) => {
  player.addEventListener('click', () => toggle(player));
  player.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(player); }
  });
  player.addEventListener('contextmenu', (event) => event.preventDefault());
});
