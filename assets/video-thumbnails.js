// Use an image layer so previews remain visible before video playback loads.
document.querySelectorAll('video[poster], video[data-poster]').forEach((video) => {
  const image = document.createElement('img');
  image.className = 'video-thumbnail';
  image.alt = '';
  image.setAttribute('aria-hidden', 'true');
  image.loading = 'lazy';
  image.decoding = 'async';
  image.src = video.poster || video.dataset.poster;
  video.after(image);
  video.addEventListener('playing', () => { image.hidden = true; });
  video.addEventListener('emptied', () => { image.hidden = false; });
  video.addEventListener('error', () => { image.hidden = false; });
  const cover = video.closest('.cover-video');
  if (cover) cover.addEventListener('mouseleave', () => { image.hidden = false; });
});
