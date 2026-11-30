window.setPage = p => {
  const u = new URLSearchParams(location.search);
  u.set('page', p);
  history.pushState(0, '', '?' + u);
  document.querySelectorAll('[web-page]').forEach(e => e.hidden = e.getAttribute('web-page') != p);
};

const currentPage = new URLSearchParams(location.search).get('page') || 'homepage';
document.querySelectorAll('[web-page]').forEach(e => e.hidden = e.getAttribute('web-page') != currentPage);
 
