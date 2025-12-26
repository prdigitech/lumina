// Library Management
class LibraryManager {
  constructor() {
    this.requests = this.loadRequests();
  }

  loadRequests() {
    const data = localStorage.getItem('lumina_requests');
    return data ? JSON.parse(data) : [];
  }

  saveRequests() {
    localStorage.setItem('lumina_requests', JSON.stringify(this.requests));
  }

  addRequest(book, requesterName = null) {
    if (!authManager.isLoggedIn()) return false;

    const newRequest = {
      id: `REQ-${Date.now()}`,
      bookId: book.id,
      bookName: book.name,
      requestedBy: requesterName || authManager.getCurrentUser().username,
      requestDate: new Date().toLocaleDateString(),
      status: 'Pending'
    };

    this.requests.push(newRequest);
    this.saveRequests();
    return true;
  }

  updateRequestStatus(requestId, status) {
    const request = this.requests.find(r => r.id === requestId);
    if (request) {
      request.status = status;
      this.saveRequests();
      return true;
    }
    return false;
  }

  getMyRequests(username) {
    return this.requests.filter(r => r.requestedBy === username);
  }

  getAllRequests() {
    return this.requests;
  }

  getMyBooks(username) {
    const approvedBookIds = this.requests
      .filter(r => r.requestedBy === username && r.status === 'Approved')
      .map(r => r.bookId);
    return DUMMY_BOOKS.filter(b => approvedBookIds.includes(b.id));
  }

  isBookRequested(bookId, username) {
    return this.requests.some(r => r.bookId === bookId && r.requestedBy === username);
  }
}

// Create global library manager instance
const libraryManager = new LibraryManager();
