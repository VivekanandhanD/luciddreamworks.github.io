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

// Derive the filters from the published cards so new categories appear automatically.
const films = [...document.querySelectorAll('#work .film')];
const categories = document.querySelector('.categories');
const search = document.querySelector('.film-search input');
const clearFilms = document.querySelector('.clear-films');
const filmStatus = document.querySelector('.film-status');
const categoryOf = film => film.querySelector('.category').textContent.trim();
let selected = '';

function filterFilms() {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  let matches = 0;
  for (const film of films) {
    const text = (film.textContent + ' ' + (film.dataset.keywords || '')).toLowerCase();
    film.hidden = (selected && selected !== categoryOf(film)) || !words.every(word => text.includes(word));
    if (!film.hidden) matches++;
  }
  for (const button of categories.children) {
    button.setAttribute('aria-pressed', String(button.value === selected));
  }
  filmStatus.textContent = matches
    ? matches + (matches === 1 ? ' video' : ' videos')
    : 'No videos match your search in ' + (selected || 'All videos') + '.';
  filmStatus.classList.toggle('empty', matches === 0);
  clearFilms.hidden = matches !== 0;
}

for (const category of ['', ...new Set(films.map(categoryOf))]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.value = category;
  button.textContent = category || 'All';
  button.setAttribute('aria-controls', 'work');
  button.addEventListener('click', () => {
    selected = category;
    filterFilms();
  });
  categories.append(button);
}
search.addEventListener('input', filterFilms);
clearFilms.addEventListener('click', () => {
  selected = '';
  search.value = '';
  filterFilms();
  categories.firstElementChild.focus();
});
filterFilms();
document.querySelector('.film-tools').hidden = false;
