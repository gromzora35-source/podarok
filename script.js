/**
 * Подарок — открытие фото/видео/аудио в полноэкранном просмотрщике.
 */

document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const items = [];
  let currentIndex = 0;

  // Собираем все медиа из галереи и блока «Голоса»
  document.querySelectorAll('.memories-grid .memory-item').forEach((figure) => {
    const media = figure.querySelector('img, video');
    if (media) items.push(media);
  });

  function renderCurrent() {
    if (!items.length) return;

    const source = items[currentIndex];
    lightboxContent.innerHTML = '';

    let node;
    if (source.tagName === 'IMG') {
      node = document.createElement('img');
      node.src = source.src;
      node.alt = source.alt || 'Воспоминание';
    } else if (source.tagName === 'VIDEO') {
      node = document.createElement('video');
      node.controls = true;
      node.playsInline = true;
      node.autoplay = true;
      node.src = source.currentSrc || source.src || (source.querySelector('source') && source.querySelector('source').src);
    } else {
      return;
    }

    lightboxContent.appendChild(node);
  }

  function openLightbox(index) {
    if (!lightbox || !items.length) return;
    currentIndex = index;
    renderCurrent();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxContent.innerHTML = '';
    document.body.style.overflow = '';
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % items.length;
    renderCurrent();
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    renderCurrent();
  }

  items.forEach((media, index) => {
    media.addEventListener('click', (e) => {
      e.preventDefault();
      const videoNode = media.tagName === 'VIDEO';
      if (videoNode && media.currentTime > 0 && !media.paused) return;
      openLightbox(index);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
  if (lightboxNext) lightboxNext.addEventListener('click', showNext);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
});
