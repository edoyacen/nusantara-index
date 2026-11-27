// One job: read the URL, render a page and make the navigation and comparison switch work.
import { page } from './views.js';

const root = document.getElementById('site');
const address = (location.hash || '#/overview').replace(/^#\/?/, '');
const [key, query] = address.split('?');
const mode = new URLSearchParams(query || '').get('mode') || 'idn';

function render() {
  const current = (location.hash || '#/overview').replace(/^#\/?/, '').split('?')[0] || 'overview';
  root.innerHTML = `<div class="site">${page(current, mode)}</div>`;
  root.querySelectorAll('.switch button').forEach((button) => {
    button.addEventListener('click', () => {
      window.location.hash = `/${current}?mode=${button.dataset.mode}`;
      window.location.reload();
    });
  });
}

addEventListener('hashchange', render);
render();
