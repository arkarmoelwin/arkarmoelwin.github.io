const collection = window.MOTION_COLLECTION;
const gallery = document.querySelector('#motion-gallery');
const pageSize = 12;
let visibleCount = Math.min(pageSize, collection.items.length);
const players = [];

document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#video-count').textContent = collection.items.length;

collection.items.forEach((item, index) => {
  const card = document.createElement('article');
  card.className = 'motion-card';
  card.hidden = index >= visibleCount;
  const frame = document.createElement('div');
  frame.className = 'motion-player';
  frame.style.setProperty('--ratio', item.ratio || '9 / 16');
  const video = document.createElement('video');
  video.dataset.poster = `assets/thumbnails/${collection.category}/${item.file.replace(/\.mp4$/i, '.jpg')}`;
  if (index < visibleCount) video.poster = video.dataset.poster;
  video.preload = 'none';
  video.playsInline = true;
  video.setAttribute('controlslist', 'nodownload');
  video.setAttribute('aria-label', `${collection.label} video ${index + 1}`);
  const play = document.createElement('button');
  play.type = 'button';
  play.className = 'motion-play';
  play.setAttribute('aria-label', `Play ${collection.label.toLowerCase()} video ${index + 1}`);
  play.innerHTML = '<span aria-hidden="true">▶</span>';
  play.addEventListener('click', async () => {
    if (!video.getAttribute('src')) video.src = `assets/videos/${collection.category}/${item.file}`;
    video.controls = true;
    try {
      await video.play();
      play.hidden = true;
    } catch {
      video.controls = false;
      play.setAttribute('aria-label', `Retry ${collection.label.toLowerCase()} video ${index + 1}`);
    }
  });
  video.addEventListener('play', () => players.forEach(other => { if (other !== video) other.pause(); }));
  players.push(video);
  frame.append(video, play);
  const caption = document.createElement('p');
  caption.className = 'motion-caption';
  caption.textContent = `${collection.label} / ${String(index + 1).padStart(2, '0')}`;
  card.append(frame, caption);
  gallery.append(card);
});

const more = document.querySelector('#show-more');
const status = document.querySelector('#collection-status');
function update() {
  status.textContent = `Showing ${visibleCount} of ${collection.items.length} videos`;
  more.hidden = visibleCount >= collection.items.length;
  more.textContent = `Show ${Math.min(pageSize, collection.items.length - visibleCount)} more videos`;
}
more.addEventListener('click', () => {
  visibleCount = Math.min(visibleCount + pageSize, collection.items.length);
  [...gallery.children].forEach((card, index) => {
    card.hidden = index >= visibleCount;
    const video = card.querySelector('video');
    if (!card.hidden && !video.poster) video.poster = video.dataset.poster;
  });
  update();
});
update();
