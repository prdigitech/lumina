// Authentication Management
class AuthManager {
  constructor() {
    this.currentUser = this.loadUser();
    this.registry = this.loadRegistry();
  }

  loadUser() {
    const userData = localStorage.getItem('lumina_user');
    return userData ? JSON.parse(userData) : null;
  }

  loadRegistry() {
    const registryData = localStorage.getItem('lumina_registry');
    return registryData ? JSON.parse(registryData) : [];
  }

  register(username, password, role) {
    if (this.registry.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return false;
    }
    const newRegistry = [...this.registry, { username, password, role }];
    this.registry = newRegistry;
    localStorage.setItem('lumina_registry', JSON.stringify(newRegistry));
    return true;
  }

  login(username, password) {
    const found = this.registry.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (found) {
      this.currentUser = { username: found.username, role: found.role };
      localStorage.setItem('lumina_user', JSON.stringify(this.currentUser));
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('lumina_user');
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  isAdmin() {
    return this.currentUser && this.currentUser.role === 'Admin';
  }
}

// Create global auth manager instance
const authManager = new AuthManager();
