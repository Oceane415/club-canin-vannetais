
// Route definitions with global functions
const routes = {
  '/': Home,
  '/ecole-chiot': PuppySchool,
  '/discipline-sportive': Sports,
  '/contact': Contact
};

function router() {
  const path = window.location.pathname;

  // Basic routing logic
  const component = routes[path] || routes['/'];

  // Scroll to top
  window.scrollTo(0, 0);

  const app = document.querySelector('#app');
  app.innerHTML = `
    ${Header()}
    <main>
      ${component()}
    </main>
    ${Footer()}
  `;

  // Highlight active link
  document.querySelectorAll('.nav-link').forEach(link => {
    // Exact match or handle root specifically if needed
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  attachLinks();
}

function attachLinks() {
  document.querySelectorAll('a[data-link]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const href = e.target.getAttribute('href');
      window.history.pushState(null, null, href);
      router();
    });
  });
}

// Handle browser back/forward buttons
window.addEventListener('popstate', router);

// Document ready
document.addEventListener('DOMContentLoaded', () => {
  router();
});
