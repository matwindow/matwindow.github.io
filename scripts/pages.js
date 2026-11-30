const params = new URLSearchParams(window.location.search);
const currentPage = params.get('page') || 'homepage';

document.querySelectorAll('[web-page]').forEach(el => {
  if (el.getAttribute('web-page') === currentPage) {
    el.style.display = '';
  } else {
    el.style.display = 'none';
  }
});
