(() => {
  const shots = [...document.querySelectorAll('.shot img')];
  const dialog = document.getElementById('screenshot-lightbox');
  const preview = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  if (!shots.length || !dialog || !preview || !caption) return;
  const language = document.documentElement.lang.toLowerCase();
  const enlargeLabel = language.startsWith('en') ? 'Enlarge: ' : language.startsWith('tg') ? 'Калон кардан: ' : 'Увеличить: ';
  let current = 0;
  function show(index) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    preview.src = shot.src;
    preview.alt = shot.alt;
    caption.textContent = shot.closest('figure').querySelector('figcaption').innerText;
  }
  shots.forEach((shot, index) => {
    shot.tabIndex = 0;
    shot.setAttribute('role', 'button');
    shot.setAttribute('aria-label', enlargeLabel + shot.alt);
    shot.addEventListener('click', () => { show(index); dialog.showModal(); });
    shot.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); show(index); dialog.showModal(); }
    });
  });
  document.getElementById('lightbox-close').addEventListener('click', () => dialog.close());
  document.getElementById('lightbox-prev').addEventListener('click', () => show(current - 1));
  document.getElementById('lightbox-next').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
