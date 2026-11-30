const params = new URLSearchParams(window.location.search);
const currentPage = params.get('page') || 'homepage';

document.querySelectorAll('[web-page]').forEach(el => {
  if (el.getAttribute('web-page') === currentPage) {
    el.style.display = '';
  } else {
    el.style.display = 'none';
  }
});
window.setPage = p => {
  const u = new URLSearchParams(location.search);
  u.set('page', p);
  history.pushState(0, '', '?' + u);
  document.querySelectorAll('[web-page]').forEach(e => e.hidden = e.getAttribute('web-page') != p);
};
