document.addEventListener('DOMContentLoaded', () => {
  // Mobil menü
  const btn = document.querySelector('.menu'), nav = document.querySelector('nav');
  if (btn) btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Hizmet kartları: dokununca / tıklayınca bilgi balonu açılır
  const items = document.querySelectorAll('.s-item');
  const closeAll = () => items.forEach(x => { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); });
  items.forEach(it => {
    it.addEventListener('click', e => {
      e.stopPropagation();
      const wasOpen = it.classList.contains('open');
      closeAll();
      if (!wasOpen) { it.classList.add('open'); it.setAttribute('aria-expanded', 'true'); }
    });
    it.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); it.click(); }
      if (e.key === 'Escape') closeAll();
    });
  });
  document.addEventListener('click', closeAll);
});