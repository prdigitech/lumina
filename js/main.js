// Main Application Logic

// Handle routing
function handleRoute() {
  const hash = window.location.hash.slice(1) || '/catalog';
  const route = hash.split('/')[1] || 'catalog';

  if (route === 'login' || hash === '') {
    showPage('login');
  } else if (route === 'signup') {
    showPage('signup');
  } else {
    showPage(route);
  }
}

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
  const user = authManager.getCurrentUser();

  // Redirect to login if not authenticated
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  handleRoute();
});

// Handle hash changes for routing
window.addEventListener('hashchange', handleRoute);
