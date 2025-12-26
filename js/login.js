// Login Page Script

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      const errorAlert = document.getElementById('errorAlert');

      if (!username || !password) {
        errorAlert.textContent = 'Credentials required';
        errorAlert.classList.remove('hidden');
        return;
      }

      const success = authManager.login(username, password);

      if (success) {
        window.location.href = 'index.html';
      } else {
        errorAlert.textContent = 'Invalid ID or Password';
        errorAlert.classList.remove('hidden');
      }
    });
  }
});
