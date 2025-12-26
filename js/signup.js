// Signup Page Script

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      const role = document.getElementById('role').value;
      const errorAlert = document.getElementById('errorAlert');

      if (!username || !password) {
        errorAlert.textContent = 'All fields are required';
        errorAlert.classList.remove('hidden');
        return;
      }

      const success = authManager.register(username, password, role);

      if (success) {
        window.location.href = 'login.html';
      } else {
        errorAlert.textContent = 'Username already exists';
        errorAlert.classList.remove('hidden');
      }
    });
  }
});
