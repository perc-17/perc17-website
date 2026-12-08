(function () {
  'use strict';

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbVideo = document.getElementById('lightbox-video');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');

  function openLightbox(type, src, poster, caption) {
    if (!lightbox) return;
    lbCaption.textContent = caption || '';

    if (type === 'video') {
      lbImg.classList.add('is-hidden');
      lbVideo.classList.remove('is-hidden');
      lbVideo.src = src;
      if (poster) lbVideo.poster = poster;
      lbVideo.play().catch(() => {});
    } else {
      lbVideo.pause();
      lbVideo.removeAttribute('src');
      lbVideo.classList.add('is-hidden');
      lbImg.classList.remove('is-hidden');
      lbImg.src = src;
      lbImg.alt = caption || '';
    }

    if (typeof lightbox.showModal === 'function') {
      lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    lbVideo.pause();
    lbVideo.removeAttribute('src');
    if (typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute('open');
    }
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (evt) => {
      if (evt.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('cancel', () => lbVideo.pause());
  }

  document.querySelectorAll('.media-unit').forEach((unit) => {
    const type = unit.dataset.type || 'image';
    const src = unit.dataset.src || '';
    const poster = unit.dataset.poster || '';
    const caption = unit.dataset.caption || '';
    const mediaEl = unit.querySelector('.media-main');

    if (mediaEl) {
      mediaEl.addEventListener('click', () => openLightbox(type, src, poster, caption));
    }
  });
})();
