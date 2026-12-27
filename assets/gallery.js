const dialog = document.querySelector('.lightbox');
const photos = [...document.querySelectorAll('.photo-link')];
const image = dialog.querySelector('img');
const position = dialog.querySelector('[aria-live]');
const previous = dialog.querySelector('[data-prev]');
const next = dialog.querySelector('[data-next]');
const close = dialog.querySelector('[data-close]');
let current = 0;

function display(index) {
  current = (index + photos.length) % photos.length;
  const link = photos[current];
  image.alt = link.querySelector('img').alt;
  image.src = link.href;
  position.textContent = `${current + 1} / ${photos.length}`;
}

previous.disabled = next.disabled = photos.length < 2;
photos.forEach((link, index) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    display(index);
    dialog.showModal();
  });
});
previous.addEventListener('click', () => display(current - 1));
next.addEventListener('click', () => display(current + 1));
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') display(current - 1);
  if (event.key === 'ArrowRight') display(current + 1);
});
