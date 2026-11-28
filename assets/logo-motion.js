const gallery = document.querySelector('#logo-gallery');
const items = window.LOGO_MOTION_ITEMS || [];
const previewCount = 8;

document.querySelector('#video-count').textContent = items.length;
document.querySelector('#year').textContent = new Date().getFullYear();

items.forEach((item, index) => {
  const card = document.createElement('article');
  card.className = 'logo-card';
  card.hidden = index >= previewCount;
  const thumbnail = item.file.replace(/\.mp4$/i, '.jpg');
  card.innerHTML = `<div class="logo-player" role="button" tabindex="0" aria-label="Play ${item.title}"><video muted loop playsinline preload="none" poster="assets/thumbnails/logo-motion/${thumbnail}" controlslist="nodownload noplaybackrate" disablepictureinpicture data-src="assets/videos/logo-motion/${item.file}"></video></div><h3>${item.title}</h3><small>LOGO MOTION / ${String(index + 1).padStart(2, '0')}</small>`;
  gallery.appendChild(card);
});

if (items.length > previewCount) {
  const controls = document.createElement('div');
  controls.className = 'archive-controls';
  const status = document.createElement('p');
  status.setAttribute('aria-live', 'polite');
  const button = document.createElement('button');
  button.className = 'archive-toggle';
  button.type = 'button';
  button.setAttribute('aria-controls', 'logo-gallery');
  const update = (expanded) => {
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Show fewer projects' : `View all ${items.length} projects`;
    status.textContent = `Showing ${expanded ? items.length : previewCount} of ${items.length} projects`;
  };
  update(false);
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    [...gallery.children].forEach((card, index) => {
      card.hidden = !expanded && index >= previewCount;
      if (card.hidden) {
        const video = card.querySelector('video');
        video.pause();
        video.muted = true;
        card.querySelector('.logo-player').classList.remove('is-playing', 'sound-on');
      }
    });
    update(expanded);
  });
  controls.append(button, status);
  gallery.after(controls);
}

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
