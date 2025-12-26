// UI Utilities and Rendering Functions

class UIRenderer {
  // Render navbar
  static renderNavbar(user) {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    navbar.innerHTML = `
      <nav class="bg-blue-700 text-white shadow-lg sticky top-0 z-50 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between border-b border-blue-800">
        <div class="flex items-center gap-3 md:gap-4">
          <a href="index.html" class="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-2">
            <span class="bg-white text-blue-700 px-1.5 py-0.5 rounded leading-none">L</span>
            <span class="hidden xs:inline">LUMINA</span>
          </a>
        </div>

        <div class="flex items-center gap-2 md:gap-4">
          <div class="text-right hidden sm:block">
            <p class="text-sm font-bold leading-none">${user?.username || ''}</p>
            <p class="text-[10px] uppercase font-black text-blue-200 tracking-widest mt-1">${user?.role || ''}</p>
          </div>
          <button 
            onclick="handleLogout()" 
            class="bg-white text-blue-700 hover:bg-blue-50 p-2 md:p-2.5 rounded-xl transition-all shadow-md active:scale-90 border border-transparent"
            title="Logout"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          </button>
        </div>
      </nav>
    `;
  }

  // Render sidebar
  static renderSidebar(user) {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    let navItems = [
      { label: 'Book Catalog', path: '#/catalog', icon: '📚' },
      { label: 'Transactions', path: '#/transactions', icon: '🔄' },
      { label: 'My Books', path: '#/my-books', icon: '📖' },
    ];

    if (user?.role === 'Admin') {
      navItems.splice(2, 0, { label: 'Admin Dashboard', path: '#/admin', icon: '🛠️' });
    }

    const navItemsHTML = navItems.map(item => `
      <a 
        href="${item.path}" 
        class="flex items-center gap-4 px-5 py-4 rounded-2xl transition-all hover:bg-blue-50 text-gray-700 font-medium"
      >
        <span class="text-2xl">${item.icon}</span>
        <span class="tracking-wide text-base">${item.label}</span>
      </a>
    `).join('');

    sidebar.innerHTML = `
      <aside class="hidden lg:block fixed top-0 left-0 h-full w-72 bg-white shadow-2xl z-40 pt-20 border-r border-gray-100">
        <div class="p-8 border-b border-gray-100 bg-gray-50/50">
          <h2 class="font-black text-blue-700 text-xl tracking-tight uppercase">Library Menu</h2>
          <p class="text-[10px] font-bold text-gray-400 tracking-widest uppercase mt-1">Lumina System v2.0</p>
        </div>
        <nav class="p-6 space-y-3">
          ${navItemsHTML}
        </nav>
      </aside>
    `;
  }

  // Render bottom navigation
  static renderBottomNav(user) {
    const bottomNav = document.getElementById('bottomNav');
    if (!bottomNav) return;

    let navItems = [
      { label: 'Catalog', path: '#/catalog', icon: '📚' },
      { label: 'Activity', path: '#/transactions', icon: '🔄' },
      { label: 'Shelves', path: '#/my-books', icon: '📖' },
    ];

    if (user?.role === 'Admin') {
      navItems.splice(2, 0, { label: 'Admin', path: '#/admin', icon: '🛠️' });
    }

    const navItemsHTML = navItems.map(item => `
      <a 
        href="${item.path}" 
        class="flex flex-col items-center gap-1 py-3 px-4 transition-all relative text-gray-400"
      >
        <span class="text-xl md:text-2xl transition-transform">${item.icon}</span>
        <span class="text-[10px] font-black uppercase tracking-tighter opacity-60">${item.label}</span>
      </a>
    `).join('');

    bottomNav.innerHTML = `
      <nav class="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 z-50 px-2 pb-safe shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <div class="flex items-center justify-around">
          ${navItemsHTML}
        </div>
      </nav>
    `;
  }

  // Render footer
  static renderFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;

    footer.innerHTML = `
      <footer class="hidden lg:block lg:ml-72 p-10 border-t border-gray-100 bg-white text-center">
        <div class="max-w-7xl mx-auto">
          <p class="text-gray-400 font-black text-[9px] uppercase tracking-[0.4em] leading-relaxed">
            &copy; 2024 Lumina Library Pro &bull; Next-Gen Academic Ops
          </p>
        </div>
      </footer>
    `;
  }

  // Render catalog page
  static renderCatalog() {
    const content = document.getElementById('content');
    if (!content) return;

    const user = authManager.getCurrentUser();
    const myRequests = libraryManager.getAllRequests();

    let html = `
      <div class="space-y-6 md:space-y-8 pb-10">
        <div class="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
          <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h1 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Library Catalog</h1>
              <p class="text-gray-400 text-sm font-medium mt-1">Found ${DUMMY_BOOKS.length} available items</p>
            </div>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <select 
                id="searchBy"
                class="px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-bold bg-gray-50 outline-none focus:border-blue-600 transition-colors appearance-none"
              >
                <option value="name">Name</option>
                <option value="id">ID</option>
                <option value="author">Author</option>
                <option value="genre">Genre</option>
              </select>
              <div class="relative flex-grow lg:w-80">
                <input 
                  type="text" 
                  id="searchInput"
                  placeholder="Search..." 
                  class="w-full pl-12 pr-4 py-3 border-2 border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-600 outline-none transition-all font-bold placeholder-gray-300 bg-gray-50/50 text-sm md:text-base"
                />
                <svg class="w-5 h-5 text-gray-300 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>
          </div>
        </div>

        <div class="flex overflow-x-auto pb-4 gap-3 no-scrollbar touch-pan-x px-1">
          ${CATEGORIES.map(cat => `
            <button
              onclick="filterByCategory('${cat.id}')"
              class="whitespace-nowrap px-6 py-3.5 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all shadow-sm active:scale-95 bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-100"
            >
              ${cat.label}
            </button>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
          ${DUMMY_BOOKS.map(book => {
            const isRequested = libraryManager.isBookRequested(book.id, user?.username);
            return `
              <div class="bg-white rounded-[2rem] shadow-sm border-2 border-gray-50 overflow-hidden hover:shadow-xl hover:border-blue-100 transition-all group flex flex-col active:scale-[0.98]">
                <div class="h-40 md:h-48 bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6 relative overflow-hidden">
                  <span class="text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-500 z-10 drop-shadow-sm">
                    ${book.isChildren ? '🧸' : book.isTranslated ? '🌐' : '📖'}
                  </span>
                  <div class="absolute top-4 right-4 flex flex-col gap-1 z-20">
                    ${book.isTranslated ? '<span class="text-[9px] bg-indigo-600 text-white px-3 py-1 rounded-full font-black uppercase tracking-tighter shadow-sm">Global</span>' : ''}
                    ${book.isChildren ? '<span class="text-[9px] bg-pink-600 text-white px-3 py-1 rounded-full font-black uppercase tracking-tighter shadow-sm">Junior</span>' : ''}
                  </div>
                </div>
                <div class="p-5 md:p-6 flex flex-col flex-grow">
                  <p class="text-[9px] md:text-xs font-black text-blue-700 mb-2 uppercase tracking-tighter">${book.id}</p>
                  <h3 class="font-black text-gray-900 text-base md:text-lg leading-tight mb-1 line-clamp-2">${book.name}</h3>
                  <p class="text-xs md:text-sm font-bold text-gray-400 mb-4 md:mb-6">${book.author}</p>
                  
                  <div class="flex flex-wrap gap-2 mb-6 mt-auto">
                    <span class="text-[9px] bg-gray-100 text-gray-500 px-2.5 py-1 rounded-lg font-black uppercase tracking-tight">${book.genre}</span>
                    <span class="text-[9px] bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg font-black uppercase tracking-tight">${book.language}</span>
                  </div>

                  <button 
                    onclick="addBookRequest('${book.id}')"
                    ${isRequested ? 'disabled' : ''}
                    class="w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs transition-all flex items-center justify-center gap-2 active:scale-95 ${isRequested ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' : 'bg-blue-700 text-white hover:bg-blue-800 shadow-lg shadow-blue-50'}"
                  >
                    ${isRequested ? 'Request Logged' : 'Issue Book'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    content.innerHTML = html;
  }

  // Render transactions page
  static renderTransactions() {
    const content = document.getElementById('content');
    if (!content) return;

    const user = authManager.getCurrentUser();
    const myRequests = libraryManager.getMyRequests(user?.username || '');

    let html = `
      <div class="space-y-6 md:space-y-8 pb-10">
        <div class="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
          <div>
            <h1 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">Transactions</h1>
            <p class="text-gray-400 text-xs md:text-sm font-medium">Tracking ${myRequests.length} active requests</p>
          </div>
          <button 
            onclick="toggleRequestForm()"
            class="bg-blue-700 hover:bg-blue-800 text-white px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs shadow-xl shadow-blue-100 transition-all active:scale-95"
          >
            New Fast-Request
          </button>
        </div>

        <div class="bg-white rounded-3xl shadow-sm border-2 border-gray-50 overflow-hidden">
          <div class="p-6 md:p-8 border-b border-gray-100 bg-gray-50/30">
            <h2 class="text-lg md:text-xl font-black text-gray-900 tracking-tight uppercase">Your Registry</h2>
          </div>
          <div class="overflow-x-auto no-scrollbar">
            <table class="w-full text-left border-collapse">
              <thead class="bg-slate-50 border-b border-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <tr>
                  <th class="px-6 md:px-8 py-5 md:py-6">Asset ID</th>
                  <th class="px-6 md:px-8 py-5 md:py-6">Title</th>
                  <th class="px-6 md:px-8 py-5 md:py-6 hidden sm:table-cell">Date</th>
                  <th class="px-6 md:px-8 py-5 md:py-6">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50 text-gray-700">
                ${myRequests.length > 0 ? myRequests.map(req => {
                  const statusColor = req.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-100' :
                                     req.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-100' :
                                     'bg-yellow-50 text-yellow-700 border-yellow-100';
                  return `
                    <tr class="hover:bg-blue-50/40 transition-colors">
                      <td class="px-6 md:px-8 py-5 md:py-6 font-black text-[11px] text-blue-700 tracking-widest">${req.bookId}</td>
                      <td class="px-6 md:px-8 py-5 md:py-6 font-bold text-sm truncate max-w-[120px] md:max-w-none">${req.bookName}</td>
                      <td class="px-6 md:px-8 py-5 md:py-6 text-[11px] font-bold text-gray-400 hidden sm:table-cell">${req.requestDate}</td>
                      <td class="px-6 md:px-8 py-5 md:py-6">
                        <span class="px-3 md:px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border ${statusColor}">
                          ${req.status}
                        </span>
                      </td>
                    </tr>
                  `;
                }).join('') : '<tr><td colSpan="4" class="px-8 py-20 text-center text-gray-300 font-bold italic tracking-wide">No transaction history found</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    content.innerHTML = html;
  }

  // Render my books page
  static renderMyBooks() {
    const content = document.getElementById('content');
    if (!content) return;

    const user = authManager.getCurrentUser();
    const myBooks = libraryManager.getMyBooks(user?.username || '');

    let html = `
      <div class="space-y-6 md:space-y-8 pb-10">
        <div class="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
          <h1 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">My Collection</h1>
          <p class="text-gray-400 text-xs md:text-sm font-medium mt-1">Items currently active under your ID</p>
        </div>

        ${myBooks.length > 0 ? `
          <div class="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
            ${myBooks.map(book => `
              <div class="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border-2 border-emerald-50 relative overflow-hidden flex flex-col group hover:shadow-xl transition-all active:scale-95">
                <div class="absolute top-0 right-0">
                  <span class="text-[9px] bg-emerald-600 text-white px-4 py-1.5 font-black uppercase tracking-widest rounded-bl-2xl shadow-sm">Issued</span>
                </div>
                <p class="text-[10px] md:text-xs font-black text-blue-700 mb-2 uppercase tracking-tighter">${book.id}</p>
                <h3 class="font-black text-gray-900 text-base md:text-lg leading-tight mb-2 line-clamp-2">${book.name}</h3>
                <p class="text-xs font-bold text-gray-400 mb-8">${book.author}</p>
                
                <div class="mt-auto pt-6 border-t border-gray-50 flex items-center gap-3 text-[10px] font-black text-emerald-600 uppercase tracking-tighter">
                  <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span>Status: Active Issue</span>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="bg-white p-16 md:p-24 rounded-[2rem] border-2 border-dashed border-gray-100 text-center px-6">
            <span class="text-6xl md:text-7xl mb-6 block grayscale opacity-40">📭</span>
            <p class="text-gray-900 text-xl md:text-2xl font-black">Shelf is empty</p>
            <p class="text-gray-400 mt-2 mb-8 text-sm font-medium">Approved requests will appear here instantly</p>
            <a href="#/catalog" class="inline-block bg-blue-700 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-blue-50 hover:bg-blue-800 transition-all active:scale-95">Explore Library</a>
          </div>
        `}
      </div>
    `;

    content.innerHTML = html;
  }

  // Render admin dashboard
  static renderAdminDashboard() {
    const content = document.getElementById('content');
    if (!content) return;

    const allRequests = libraryManager.getAllRequests();
    const pendingCount = allRequests.filter(r => r.status === 'Pending').length;

    let html = `
      <div class="space-y-6 md:space-y-8 pb-10">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
          <div>
            <h1 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">Admin Console</h1>
            <p class="text-gray-400 text-xs md:text-sm font-medium">Real-time request queue management</p>
          </div>
          <div class="flex gap-3 w-full md:w-auto">
            <div class="bg-amber-50 px-5 md:px-6 py-4 rounded-[1.5rem] border-2 border-amber-100 flex-grow md:flex-grow-0 flex items-center justify-between md:block">
              <p class="text-[9px] font-black text-amber-700 uppercase tracking-widest mb-1">Pending</p>
              <p class="text-2xl md:text-3xl font-black text-amber-800 leading-none">${pendingCount}</p>
            </div>
            <div class="bg-blue-50 px-5 md:px-6 py-4 rounded-[1.5rem] border-2 border-blue-100 flex-grow md:flex-grow-0 flex items-center justify-between md:block">
              <p class="text-[9px] font-black text-blue-700 uppercase tracking-widest mb-1">Total</p>
              <p class="text-2xl md:text-3xl font-black text-blue-800 leading-none">${allRequests.length}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-3xl shadow-sm border-2 border-gray-50 overflow-hidden">
          <div class="p-6 md:p-8 border-b border-gray-100 bg-gray-50/20">
            <h2 class="text-lg md:text-xl font-black text-gray-900 tracking-tight uppercase">Decision Queue</h2>
          </div>
          <div class="overflow-x-auto no-scrollbar">
            <table class="w-full text-left border-collapse min-w-[600px]">
              <thead class="bg-slate-50 border-b border-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <tr>
                  <th class="px-6 md:px-8 py-5 md:py-6">Member ID</th>
                  <th class="px-6 md:px-8 py-5 md:py-6">Asset Info</th>
                  <th class="px-6 md:px-8 py-5 md:py-6 text-center">Status</th>
                  <th class="px-6 md:px-8 py-5 md:py-6 text-center">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50 text-gray-700">
                ${allRequests.length > 0 ? [...allRequests].reverse().map(req => {
                  const statusColor = req.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-100' :
                                     req.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-100' :
                                     'bg-yellow-50 text-yellow-700 border-yellow-100';
                  const canApprove = req.status === 'Pending';
                  return `
                    <tr class="hover:bg-blue-50/40 transition-colors">
                      <td class="px-6 md:px-8 py-5 md:py-6 font-black text-gray-900 text-xs">${req.requestedBy}</td>
                      <td class="px-6 md:px-8 py-5 md:py-6">
                        <p class="font-bold text-sm truncate max-w-[150px]">${req.bookName}</p>
                        <p class="text-[9px] font-black text-blue-700 uppercase tracking-tighter mt-1">${req.bookId}</p>
                      </td>
                      <td class="px-6 md:px-8 py-5 md:py-6 text-center">
                        <span class="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border shadow-sm ${statusColor}">
                          ${req.status}
                        </span>
                      </td>
                      <td class="px-6 md:px-8 py-5 md:py-6">
                        <div class="flex justify-center gap-2">
                          <button 
                            onclick="approveRequest('${req.id}')"
                            ${!canApprove ? 'disabled' : ''}
                            class="p-3 rounded-xl transition-all shadow-md active:scale-90 ${canApprove ? 'bg-green-600 text-white hover:bg-green-700 shadow-green-100' : 'bg-gray-100 text-gray-300 cursor-not-allowed border border-gray-200 shadow-none'}"
                            title="Approve"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
                          </button>
                          <button 
                            onclick="rejectRequest('${req.id}')"
                            ${!canApprove ? 'disabled' : ''}
                            class="p-3 rounded-xl transition-all shadow-md active:scale-90 ${canApprove ? 'bg-red-600 text-white hover:bg-red-700 shadow-red-100' : 'bg-gray-100 text-gray-300 cursor-not-allowed border border-gray-200 shadow-none'}"
                            title="Reject"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('') : '<tr><td colSpan="5" class="px-8 py-20 text-center text-gray-300 font-bold italic uppercase tracking-widest">No requests in current queue</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    content.innerHTML = html;
  }
}

// Navigation and routing helpers
function showPage(pageName) {
  const user = authManager.getCurrentUser();

  if (!user && pageName !== 'login' && pageName !== 'signup') {
    window.location.hash = '#/login';
    return;
  }

  if (user && (pageName === 'login' || pageName === 'signup')) {
    window.location.hash = '#/catalog';
    return;
  }

  if (pageName === 'admin' && user?.role !== 'Admin') {
    window.location.hash = '#/catalog';
    return;
  }

  UIRenderer.renderNavbar(user);
  UIRenderer.renderSidebar(user);
  UIRenderer.renderBottomNav(user);
  UIRenderer.renderFooter();

  switch(pageName) {
    case 'catalog':
      UIRenderer.renderCatalog();
      break;
    case 'transactions':
      UIRenderer.renderTransactions();
      break;
    case 'my-books':
      UIRenderer.renderMyBooks();
      break;
    case 'admin':
      UIRenderer.renderAdminDashboard();
      break;
  }
}

// Global event handlers
function handleLogout() {
  authManager.logout();
  window.location.href = 'login.html';
}

function addBookRequest(bookId) {
  const book = DUMMY_BOOKS.find(b => b.id === bookId);
  if (book) {
    libraryManager.addRequest(book);
    showPage('catalog');
  }
}

function approveRequest(requestId) {
  libraryManager.updateRequestStatus(requestId, 'Approved');
  showPage('admin');
}

function rejectRequest(requestId) {
  libraryManager.updateRequestStatus(requestId, 'Rejected');
  showPage('admin');
}

function filterByCategory(categoryId) {
  // This would be implemented with actual filtering
  showPage('catalog');
}

function toggleRequestForm() {
  // This would show the request form modal
}
