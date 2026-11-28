document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.menu'), nav = document.querySelector('nav');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
});