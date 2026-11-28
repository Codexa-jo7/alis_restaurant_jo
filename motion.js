const categories = [...document.querySelectorAll('.categories a')];
const groups = [...document.querySelectorAll('.group')];

function selectCategory(hash, scroll) {
  const current = groups.find(group => '#' + group.id === hash) || groups[0];
  for (const group of groups) group.hidden = group !== current;
  for (const link of categories) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  if (scroll) current.scrollIntoView({block: 'start'});
}

for (const link of categories) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    selectCategory(link.hash, true);
  });
}
window.addEventListener('hashchange', () => selectCategory(location.hash, location.hash.startsWith('#cat')));
selectCategory(location.hash, location.hash.startsWith('#cat'));
