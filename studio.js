// Keep links to the original game homepage working after its move.
function routeGameLink() {
  if (location.hash === '#explore') location.replace('/astral-drift/#explore');
}
routeGameLink();
window.addEventListener('hashchange', routeGameLink);

const dialog = document.querySelector('#workspace');
const trigger = document.querySelector('#preview');
const full = dialog.querySelector('.full');
const image = full.querySelector('img');
const views = dialog.querySelectorAll('[data-view]');

function showView(view) {
  full.href = '/assets/studio/' + view + '.webp';
  image.alt = view === 'shot'
    ? 'Shot two in Co-Director, with a lantern close-up, camera direction and the four planned shots.'
    : 'Four shots from The Quiet Tide. A keeper, a lantern, footprints on the shore and a key.';
  image.src = full.href;
  for (const button of views) {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  }
}

if (dialog.showModal) {
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showView('shot');
    dialog.showModal();
  });
  for (const button of views) {
    button.addEventListener('click', () => showView(button.dataset.view));
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
