// Shared by the HTML-only pages and the interactive Next.js routes.
document.addEventListener('click', event => {
  const menu = document.getElementById('nav-menu');
  if (menu?.open && !event.target.closest('#nav-menu summary')) menu.open = false;

  const terms = document.getElementById('terms');
  if (event.target.closest('[aria-controls="terms"]')) terms.showModal();
  if (event.target === terms) terms.close();
});

document.addEventListener('keydown', event => {
  const menu = document.getElementById('nav-menu');
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

document.addEventListener('focusin', event => {
  const menu = document.getElementById('nav-menu');
  if (menu?.open && !menu.contains(event.target)) menu.open = false;
});
