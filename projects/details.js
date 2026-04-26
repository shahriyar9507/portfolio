// ========== REVEAL OBSERVER ==========
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ========== DRAG-TO-SCROLL VIEWER ==========
const viewer = document.querySelector('.viewer-content');
if (viewer) {
  let isDown = false, startX, startY, scrollL, scrollT;
  viewer.addEventListener('mousedown', (e) => {
    isDown = true; viewer.style.cursor = 'grabbing';
    startX = e.pageX - viewer.offsetLeft;
    startY = e.pageY - viewer.offsetTop;
    scrollL = viewer.scrollLeft; scrollT = viewer.scrollTop;
  });
  viewer.addEventListener('mouseleave', () => { isDown = false; viewer.style.cursor = 'grab'; });
  viewer.addEventListener('mouseup', () => { isDown = false; viewer.style.cursor = 'grab'; });
  viewer.addEventListener('mousemove', (e) => {
    if (!isDown) return; e.preventDefault();
    viewer.scrollLeft = scrollL - ((e.pageX - viewer.offsetLeft) - startX) * 2;
    viewer.scrollTop = scrollT - ((e.pageY - viewer.offsetTop) - startY) * 2;
  });
}

// ========== LIGHTBOX ==========
(function() {
  const overlay = document.getElementById('lightboxOverlay');
  const lightImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  if (!overlay || !lightImg) return;

  const items = Array.from(document.querySelectorAll('.gallery-item'));
  let currentIdx = 0;

  function openLightbox(idx) {
    currentIdx = idx;
    const img = items[idx].querySelector('img');
    lightImg.src = img.src;
    lightImg.alt = img.alt;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLightbox(); });

  if (prevBtn) prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIdx = (currentIdx - 1 + items.length) % items.length;
    openLightbox(currentIdx);
  });
  if (nextBtn) nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIdx = (currentIdx + 1) % items.length;
    openLightbox(currentIdx);
  });

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
  });
})();

// ========== ANIMATED COUNTERS ==========
const counterEls = document.querySelectorAll('.counter-num[data-target]');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const step = Math.max(1, Math.floor(target / 60));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current.toLocaleString() + suffix;
      }, 25);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.3 });
counterEls.forEach(el => counterObs.observe(el));
