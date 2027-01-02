const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
const dialog = document.querySelector('dialog');
const fallback = 'assets/images/hero-farm.jpg';
function showLocalLandscape(image) {
  image.removeAttribute('data-stock');
  image.alt = 'Green agricultural landscape';
  image.src = fallback;
  const caption = image.closest('.photo')?.querySelector('span');
  if (caption) caption.textContent = 'Green agricultural landscape ↗';
}
document.querySelectorAll('[data-stock]').forEach(image => {
  image.addEventListener('error', () => showLocalLandscape(image), {once: true});
  if (image.complete && !image.naturalWidth) showLocalLandscape(image);
});
document.querySelectorAll('.photo').forEach(button => {
  button.addEventListener('click', () => {
    const source = button.querySelector('img');
    const preview = dialog.querySelector('img');
    preview.src = source.currentSrc || source.src;
    preview.alt = source.alt;
    dialog.querySelector('p').textContent = source.alt;
    dialog.showModal();
  });
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
