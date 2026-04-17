/* ========== CAMPUSCONNECT SCRIPT.JS ========== */

// ===== INITIAL DATA =====
const DEFAULT_CLUBS = [
  { id: 'c1', name: 'CodeCraft Society', desc: 'Dive into competitive programming, hackathons, and open-source contribution. Build real-world projects and sharpen your coding skills.', category: 'Tech', advisor: 'Dr. Patel', maxMembers: 60, members: 42, icon: 'CC', color: '#7c6ff7' },
  { id: 'c2', name: 'Robotics & AI Lab', desc: 'Design, build, and program robots. Explore machine learning, computer vision, and autonomous systems.', category: 'Tech', advisor: 'Prof. Chen', maxMembers: 40, members: 35, icon: 'RA', color: '#60aaff' },
  { id: 'c3', name: 'Cultural Mosaic', desc: 'Celebrate diversity through dance, music, and art. Organize festivals and cultural exchange events.', category: 'Cultural', advisor: 'Ms. Rivera', maxMembers: 80, members: 67, icon: 'CM', color: '#f77c6f' },
  { id: 'c4', name: 'Drama & Theatre Guild', desc: 'From Shakespeare to contemporary plays — act, direct, design sets, and create unforgettable performances.', category: 'Arts', advisor: 'Mr. Thompson', maxMembers: 50, members: 31, icon: 'DT', color: '#ffc850' },
  { id: 'c5', name: 'Champions FC', desc: 'Competitive football club. Train hard, play harder. Participate in inter-college tournaments and leagues.', category: 'Sports', advisor: 'Coach Kumar', maxMembers: 30, members: 28, icon: 'CF', color: '#6ff7c4' },
  { id: 'c6', name: 'BioTech Explorers', desc: 'Research, experiments, and seminars on cutting-edge biotechnology, genetics, and life sciences.', category: 'Science', advisor: 'Dr. Sharma', maxMembers: 45, members: 22, icon: 'BE', color: '#a0e878' },
  { id: 'c7', name: 'Entrepreneurs Circle', desc: 'Turn ideas into startups. Pitch competitions, mentorship sessions, and networking with industry leaders.', category: 'Tech', advisor: 'Prof. Williams', maxMembers: 70, members: 55, icon: 'EC', color: '#ff9f7f' },
  { id: 'c8', name: 'Photography Club', desc: 'Capture the world through your lens. Workshops, photo walks, exhibitions, and darkroom sessions.', category: 'Arts', advisor: 'Ms. Tanaka', maxMembers: 40, members: 33, icon: 'PC', color: '#c87fff' },
];

const DEFAULT_EVENTS = [
  { id: 'e1', title: 'HackFest 2025', desc: '48-hour hackathon. Build innovative solutions for real-world problems. Prizes worth ₹2 lakhs!', date: '2025-08-15', time: '09:00', venue: 'Tech Block, Lab 101', category: 'Competition', organizer: 'CodeCraft Society', registrations: 89 },
  { id: 'e2', title: 'Cultural Fiesta Night', desc: 'An evening of dance, music, and art performances by students from 12 different cultural backgrounds.', date: '2025-08-22', time: '18:00', venue: 'Main Auditorium', category: 'Cultural', organizer: 'Cultural Mosaic', registrations: 203 },
  { id: 'e3', title: 'AI & ML Workshop', desc: 'Hands-on workshop on building neural networks from scratch. Prerequisites: basic Python knowledge.', date: '2025-08-10', time: '10:00', venue: 'Seminar Hall B', category: 'Workshop', organizer: 'Robotics & AI Lab', registrations: 45 },
  { id: 'e4', title: 'Inter-College Football Cup', desc: 'Annual football tournament with 16 teams from across the state competing for the championship trophy.', date: '2025-09-05', time: '08:00', venue: 'University Sports Ground', category: 'Sports', organizer: 'Champions FC', registrations: 120 },
  { id: 'e5', title: 'Startup Pitch Day', desc: 'Present your startup idea to a panel of VCs and angel investors. 10 teams compete for seed funding.', date: '2025-08-28', time: '14:00', venue: 'Business School Auditorium', category: 'Competition', organizer: 'Entrepreneurs Circle', registrations: 67 },
  { id: 'e6', title: 'Photography Exhibition', desc: 'Annual showcase of student photography. Vote for your favourite shots in the people\'s choice award.', date: '2025-09-12', time: '11:00', venue: 'Arts Gallery, Ground Floor', category: 'Cultural', organizer: 'Photography Club', registrations: 55 },
  { id: 'e7', title: 'CRISPR & Gene Editing Talk', desc: 'Distinguished lecture by Dr. Meena Iyer on the ethics and promise of gene-editing technologies.', date: '2025-08-18', time: '15:30', venue: 'Science Block, Lecture Theatre', category: 'Seminar', organizer: 'BioTech Explorers', registrations: 78 },
  { id: 'e8', title: 'Robot Wars Championship', desc: 'Student-built robots battle it out in a series of challenges. Register as a team of 2-4.', date: '2025-09-20', time: '09:00', venue: 'Engineering Gymnasium', category: 'Competition', organizer: 'Robotics & AI Lab', registrations: 34 },
];

const ADMIN_USER = { name: 'Admin User', email: 'admin@campus.edu', password: 'admin123', role: 'admin', studentId: 'ADMIN001', department: 'Administration', bio: 'Campus Administrator' };

// ===== STATE =====
let currentUser = null;
let clubFilter = 'all';
let eventFilter = 'all';

// ===== INIT =====
function init() {
  if (!ls('clubs')) ls('clubs', JSON.stringify(DEFAULT_CLUBS));
  if (!ls('events')) ls('events', JSON.stringify(DEFAULT_EVENTS));
  if (!ls('users')) ls('users', JSON.stringify([ADMIN_USER]));
  if (!ls('notifications')) ls('notifications', JSON.stringify([]));

  const saved = ls('currentUser');
  if (saved) {
    currentUser = JSON.parse(saved);
    showApp();
  } else {
    showAuth();
  }
  setDate();
  detectTheme();
}

function ls(key, val) {
  if (val !== undefined) return localStorage.setItem(key, val);
  return localStorage.getItem(key);
}
function lsJ(key) { try { return JSON.parse(ls(key)) || []; } catch { return []; } }
function lsSet(key, val) { ls(key, JSON.stringify(val)); }

// ===== AUTH =====
function showAuth() {
  document.getElementById('auth-section').classList.remove('hidden');
  document.getElementById('app-section').classList.add('hidden');
}
function showApp() {
  document.getElementById('auth-section').classList.add('hidden');
  document.getElementById('app-section').classList.remove('hidden');
  updateNavUser();
  if (currentUser.role === 'admin') document.getElementById('admin-nav-item').classList.remove('hidden');
  navigateTo('dashboard');
  updateNotifBadge();
}
function switchAuthTab(tab) {
  document.getElementById('login-form').classList.toggle('active', tab === 'login');
  document.getElementById('register-form').classList.toggle('active', tab === 'register');
}
function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;
  if (!email || !pass) return toast('error', 'Missing fields', 'Please enter email and password.');
  const users = lsJ('users');
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) return toast('error', 'Invalid credentials', 'Check your email and password.');
  currentUser = user;
  lsSet('currentUser', user);
  showApp();
  toast('success', 'Welcome back!', `Good to see you, ${user.name.split(' ')[0]}!`);
}
function handleRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const sid = document.getElementById('reg-student-id').value.trim();
  const dept = document.getElementById('reg-department').value;
  const pass = document.getElementById('reg-password').value;
  if (!name || !email || !pass) return toast('error', 'Missing fields', 'Please fill all required fields.');
  if (pass.length < 6) return toast('error', 'Weak password', 'Password must be at least 6 characters.');
  const users = lsJ('users');
  if (users.find(u => u.email === email)) return toast('error', 'Already registered', 'This email is already in use.');
  const newUser = { name, email, password: pass, studentId: sid || 'STU' + Date.now(), department: dept || 'General', role: 'student', bio: '' };
  users.push(newUser);
  lsSet('users', users);
  currentUser = newUser;
  lsSet('currentUser', newUser);
  showApp();
  toast('success', 'Account created!', `Welcome to CampusConnect, ${name.split(' ')[0]}!`);
}
function handleLogout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  showAuth();
  document.getElementById('admin-nav-item').classList.add('hidden');
}
function updateNavUser() {
  if (!currentUser) return;
  document.getElementById('nav-avatar').textContent = getInitials(currentUser.name);
}
function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

// ===== NAVIGATION =====
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');
  const navEl = document.querySelector(`[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');

  if (page === 'dashboard') renderDashboard();
  if (page === 'clubs') renderClubs();
  if (page === 'events') renderEvents();
  if (page === 'profile') renderProfile();
  if (page === 'admin') renderAdmin();

  closeSidebar();
  closeNotifPanel();
}

// ===== SIDEBAR =====
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  sb.classList.toggle('open');
  let overlay = document.getElementById('sb-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.id = 'sb-overlay';
    overlay.onclick = closeSidebar;
    document.body.appendChild(overlay);
  }
  overlay.classList.toggle('active', sb.classList.contains('open'));
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  const ov = document.getElementById('sb-overlay');
  if (ov) ov.classList.remove('active');
}

// ===== THEME =====
function toggleTheme() {
  const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  ls('theme', t);
}
function detectTheme() {
  const t = ls('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', t);
}

// ===== DATE =====
function setDate() {
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('header-date').textContent = new Date().toLocaleDateString('en-IN', opts);
}

// ===== DASHBOARD =====
function renderDashboard() {
  if (!currentUser) return;
  const fname = currentUser.name.split(' ')[0];
  document.getElementById('dash-welcome').textContent = `Welcome back, ${fname}! 👋`;
  const myClubs = getMyClubs();
  const myEvents = getMyEvents();
  const clubs = lsJ('clubs');
  const events = lsJ('events');
  const upcoming = events.filter(e => new Date(e.date) >= new Date()).length;
  document.getElementById('stat-clubs').textContent = myClubs.length;
  document.getElementById('stat-events').textContent = myEvents.length;
  document.getElementById('stat-total-clubs').textContent = clubs.length;
  document.getElementById('stat-upcoming').textContent = upcoming;

  const cl = document.getElementById('dash-clubs-list');
  if (myClubs.length === 0) { cl.innerHTML = '<p class="empty-msg">You haven\'t joined any clubs yet. <a href="#" onclick="navigateTo(\'clubs\')">Browse clubs →</a></p>'; }
  else {
    cl.innerHTML = myClubs.slice(0, 4).map(c => `
      <div class="dash-club-item">
        <div class="club-icon-sm" style="background:${c.color}22;color:${c.color}">${c.icon}</div>
        <div><strong>${c.name}</strong><br><small style="color:var(--text-muted)">${c.category}</small></div>
      </div>`).join('');
  }

  const el = document.getElementById('dash-events-list');
  const upcoming2 = events.filter(e => new Date(e.date) >= new Date()).slice(0, 4);
  if (upcoming2.length === 0) { el.innerHTML = '<p class="empty-msg">No upcoming events.</p>'; }
  else {
    el.innerHTML = upcoming2.map(e => {
      const d = new Date(e.date);
      return `<div class="dash-event-item">
        <div class="event-date-badge">
          <span class="month">${d.toLocaleString('en', {month:'short'})}</span>
          <span class="day">${d.getDate()}</span>
        </div>
        <div class="dash-event-info">
          <h4>${e.title}</h4>
          <span>${e.venue} · ${formatTime(e.time)}</span>
        </div>
      </div>`;
    }).join('');
  }
}
function getMyClubs() {
  const all = lsJ('clubs');
  const joined = lsJ('joined_' + currentUser.email);
  return all.filter(c => joined.includes(c.id));
}
function getMyEvents() {
  const all = lsJ('events');
  const reg = lsJ('reg_' + currentUser.email);
  return all.filter(e => reg.includes(e.id));
}

// ===== CLUBS =====
function renderClubs() {
  const clubs = lsJ('clubs');
  const search = document.getElementById('clubs-search').value.toLowerCase();
  const filtered = clubs.filter(c => {
    const matchCat = clubFilter === 'all' || c.category === clubFilter;
    const matchSearch = !search || c.name.toLowerCase().includes(search) || c.desc.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  const joined = lsJ('joined_' + currentUser.email);
  const grid = document.getElementById('clubs-grid');
  if (filtered.length === 0) { grid.innerHTML = '<p class="empty-msg" style="grid-column:1/-1">No clubs found matching your search.</p>'; return; }
  grid.innerHTML = filtered.map(c => {
    const isJoined = joined.includes(c.id);
    return `<div class="club-card">
      <div class="club-card-top">
        <div class="club-icon-lg" style="background:${c.color}22;color:${c.color}">${c.icon}</div>
        <span class="category-badge cat-${c.category}">${c.category}</span>
      </div>
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
      <div class="club-meta">
        <span>👤 ${c.members}/${c.maxMembers} members</span>
        <span>📚 ${c.advisor}</span>
      </div>
      <div class="card-actions">
        <button class="join-btn ${isJoined ? 'joined' : ''}" onclick="toggleJoin('${c.id}', this)">${isJoined ? 'Leave Club' : 'Join Club'}</button>
        <span class="members-count">${c.maxMembers - c.members} spots left</span>
      </div>
    </div>`;
  }).join('');
}
function setClubFilter(f, btn) {
  clubFilter = f;
  document.querySelectorAll('#page-clubs .filter-tag').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderClubs();
}
function filterClubs() { renderClubs(); }
function toggleJoin(clubId, btn) {
  const joined = lsJ('joined_' + currentUser.email);
  const clubs = lsJ('clubs');
  const club = clubs.find(c => c.id === clubId);
  if (!club) return;
  if (joined.includes(clubId)) {
    lsSet('joined_' + currentUser.email, joined.filter(id => id !== clubId));
    club.members = Math.max(0, club.members - 1);
    btn.textContent = 'Join Club';
    btn.classList.remove('joined');
    toast('info', 'Left club', `You left ${club.name}.`);
    addNotification(`You left ${club.name}.`);
  } else {
    if (club.members >= club.maxMembers) return toast('error', 'Club full', 'This club has reached max capacity.');
    joined.push(clubId);
    lsSet('joined_' + currentUser.email, joined);
    club.members++;
    btn.textContent = 'Leave Club';
    btn.classList.add('joined');
    toast('success', 'Joined club!', `You joined ${club.name}!`);
    addNotification(`You joined ${club.name}! Welcome!`);
  }
  const idx = clubs.findIndex(c => c.id === clubId);
  clubs[idx] = club;
  lsSet('clubs', clubs);
}

// ===== EVENTS =====
function renderEvents() {
  const events = lsJ('events');
  const search = document.getElementById('events-search').value.toLowerCase();
  const filtered = events.filter(e => {
    const matchCat = eventFilter === 'all' || e.category === eventFilter;
    const matchSearch = !search || e.title.toLowerCase().includes(search) || e.desc.toLowerCase().includes(search) || e.venue.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  const reg = lsJ('reg_' + currentUser.email);
  const grid = document.getElementById('events-grid');
  if (filtered.length === 0) { grid.innerHTML = '<p class="empty-msg" style="grid-column:1/-1">No events found.</p>'; return; }
  grid.innerHTML = filtered.map(e => {
    const isReg = reg.includes(e.id);
    const d = new Date(e.date);
    const isPast = d < new Date();
    return `<div class="event-card">
      <div class="event-header">
        <span class="category-badge cat-${e.category}">${e.category}</span>
        <h3>${e.title}</h3>
      </div>
      <p>${e.desc}</p>
      <div class="event-meta">
        <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>${d.toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}</span>
        <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${formatTime(e.time)}</span>
        <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${e.venue}</span>
        <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>${e.organizer}</span>
      </div>
      <div class="card-actions">
        ${isPast
          ? '<span style="font-size:0.8rem;color:var(--text-muted)">Event ended</span>'
          : `<button class="reg-btn ${isReg ? 'registered' : ''}" onclick="toggleRegister('${e.id}', this)">${isReg ? 'Unregister' : 'Register'}</button>`}
        <span class="members-count">${e.registrations} registered</span>
      </div>
    </div>`;
  }).join('');
}
function setEventFilter(f, btn) {
  eventFilter = f;
  document.querySelectorAll('#page-events .filter-tag').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderEvents();
}
function filterEvents() { renderEvents(); }
function toggleRegister(eventId, btn) {
  const reg = lsJ('reg_' + currentUser.email);
  const events = lsJ('events');
  const event = events.find(e => e.id === eventId);
  if (!event) return;
  if (reg.includes(eventId)) {
    lsSet('reg_' + currentUser.email, reg.filter(id => id !== eventId));
    event.registrations = Math.max(0, event.registrations - 1);
    btn.textContent = 'Register';
    btn.classList.remove('registered');
    toast('info', 'Unregistered', `Unregistered from ${event.title}.`);
    addNotification(`You unregistered from ${event.title}.`);
  } else {
    reg.push(eventId);
    lsSet('reg_' + currentUser.email, reg);
    event.registrations++;
    btn.textContent = 'Unregister';
    btn.classList.add('registered');
    toast('success', 'Registered!', `You are registered for ${event.title}!`);
    addNotification(`Registered for ${event.title}! See you there!`);
  }
  const idx = events.findIndex(e => e.id === eventId);
  events[idx] = event;
  lsSet('events', events);
}

// ===== PROFILE =====
function renderProfile() {
  if (!currentUser) return;
  const u = currentUser;
  document.getElementById('profile-avatar-display').textContent = getInitials(u.name);
  document.getElementById('profile-name-display').textContent = u.name;
  document.getElementById('profile-email-display').textContent = u.email;
  const badge = document.getElementById('profile-role-badge');
  badge.textContent = u.role === 'admin' ? 'Administrator' : 'Student';
  if (u.role === 'admin') badge.classList.add('admin');
  document.getElementById('edit-name').value = u.name || '';
  document.getElementById('edit-email').value = u.email || '';
  document.getElementById('edit-student-id').value = u.studentId || '';
  document.getElementById('edit-bio').value = u.bio || '';
  const deptEl = document.getElementById('edit-department');
  if (u.department) deptEl.value = u.department;

  const myClubs = getMyClubs();
  const myEvents = getMyEvents();
  document.getElementById('profile-clubs-count').textContent = myClubs.length;
  document.getElementById('profile-events-count').textContent = myEvents.length;

  const cl = document.getElementById('profile-clubs-list');
  cl.innerHTML = myClubs.length === 0
    ? '<p class="empty-msg">No clubs joined yet.</p>'
    : myClubs.map(c => `<div class="mini-item"><div class="mini-icon" style="background:${c.color}22;color:${c.color}">${c.icon}</div><div><strong>${c.name}</strong><br><small style="color:var(--text-muted)">${c.category}</small></div></div>`).join('');

  const ev = document.getElementById('profile-events-list');
  ev.innerHTML = myEvents.length === 0
    ? '<p class="empty-msg">No events registered yet.</p>'
    : myEvents.map(e => `<div class="mini-item"><div class="mini-icon">📅</div><div><strong>${e.title}</strong><br><small style="color:var(--text-muted)">${new Date(e.date).toLocaleDateString('en-IN', {day:'numeric',month:'short'})}</small></div></div>`).join('');
}
function saveProfile() {
  const name = document.getElementById('edit-name').value.trim();
  const email = document.getElementById('edit-email').value.trim();
  const sid = document.getElementById('edit-student-id').value.trim();
  const dept = document.getElementById('edit-department').value;
  const bio = document.getElementById('edit-bio').value.trim();
  if (!name || !email) return toast('error', 'Missing fields', 'Name and email are required.');
  const users = lsJ('users');
  const idx = users.findIndex(u => u.email === currentUser.email);
  if (idx === -1) return;
  users[idx] = { ...users[idx], name, email, studentId: sid, department: dept, bio };
  lsSet('users', users);
  currentUser = users[idx];
  lsSet('currentUser', currentUser);
  updateNavUser();
  renderProfile();
  toast('success', 'Profile updated!', 'Your information has been saved.');
  addNotification('Your profile was updated successfully.');
}

// ===== ADMIN =====
function renderAdmin() {
  if (currentUser.role !== 'admin') { navigateTo('dashboard'); return; }
  renderAdminClubs();
  renderAdminEvents();
}
function switchAdminTab(tab, btn) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('admin-' + tab + '-tab').classList.add('active');
}
function renderAdminClubs() {
  const clubs = lsJ('clubs');
  const wrap = document.getElementById('admin-clubs-table');
  if (clubs.length === 0) { wrap.innerHTML = '<p class="empty-msg">No clubs yet.</p>'; return; }
  wrap.innerHTML = `<table>
    <thead><tr><th>Name</th><th>Category</th><th>Advisor</th><th>Members</th><th>Actions</th></tr></thead>
    <tbody>${clubs.map(c => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td><span class="category-badge cat-${c.category}">${c.category}</span></td>
        <td>${c.advisor}</td>
        <td>${c.members}/${c.maxMembers}</td>
        <td><div class="tbl-actions">
          <button class="btn-edit" onclick="editClub('${c.id}')">Edit</button>
          <button class="btn-delete" onclick="deleteClub('${c.id}')">Delete</button>
        </div></td>
      </tr>`).join('')}
    </tbody></table>`;
}
function renderAdminEvents() {
  const events = lsJ('events');
  const wrap = document.getElementById('admin-events-table');
  if (events.length === 0) { wrap.innerHTML = '<p class="empty-msg">No events yet.</p>'; return; }
  wrap.innerHTML = `<table>
    <thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Venue</th><th>Registered</th><th>Actions</th></tr></thead>
    <tbody>${events.map(e => `
      <tr>
        <td><strong>${e.title}</strong></td>
        <td><span class="category-badge cat-${e.category}">${e.category}</span></td>
        <td>${new Date(e.date).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}</td>
        <td>${e.venue}</td>
        <td>${e.registrations}</td>
        <td><div class="tbl-actions">
          <button class="btn-edit" onclick="editEvent('${e.id}')">Edit</button>
          <button class="btn-delete" onclick="deleteEvent('${e.id}')">Delete</button>
        </div></td>
      </tr>`).join('')}
    </tbody></table>`;
}
function saveClub() {
  const name = document.getElementById('club-name').value.trim();
  const desc = document.getElementById('club-desc').value.trim();
  const category = document.getElementById('club-category').value;
  const maxMembers = parseInt(document.getElementById('club-max').value) || 50;
  const advisor = document.getElementById('club-advisor').value.trim();
  const editId = document.getElementById('edit-club-id').value;
  if (!name || !desc) return toast('error', 'Missing fields', 'Name and description are required.');
  const clubs = lsJ('clubs');
  const colors = ['#7c6ff7','#60aaff','#f77c6f','#ffc850','#6ff7c4','#ff9f7f','#c87fff','#a0e878'];
  if (editId) {
    const idx = clubs.findIndex(c => c.id === editId);
    if (idx !== -1) clubs[idx] = { ...clubs[idx], name, desc, category, maxMembers, advisor };
    toast('success', 'Club updated!', `${name} has been updated.`);
  } else {
    const newClub = { id: 'c' + Date.now(), name, desc, category, maxMembers, advisor, members: 0, icon: name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase(), color: colors[clubs.length % colors.length] };
    clubs.push(newClub);
    toast('success', 'Club added!', `${name} has been created.`);
  }
  lsSet('clubs', clubs);
  closeModal('add-club-modal');
  renderAdminClubs();
}
function editClub(id) {
  const clubs = lsJ('clubs');
  const c = clubs.find(cl => cl.id === id);
  if (!c) return;
  document.getElementById('club-modal-title').textContent = 'Edit Club';
  document.getElementById('edit-club-id').value = c.id;
  document.getElementById('club-name').value = c.name;
  document.getElementById('club-desc').value = c.desc;
  document.getElementById('club-category').value = c.category;
  document.getElementById('club-max').value = c.maxMembers;
  document.getElementById('club-advisor').value = c.advisor;
  openModal('add-club-modal');
}
function deleteClub(id) {
  if (!confirm('Delete this club? This cannot be undone.')) return;
  const clubs = lsJ('clubs').filter(c => c.id !== id);
  lsSet('clubs', clubs);
  renderAdminClubs();
  toast('info', 'Club deleted', 'The club has been removed.');
}
function saveEvent() {
  const title = document.getElementById('event-title').value.trim();
  const desc = document.getElementById('event-desc').value.trim();
  const date = document.getElementById('event-date').value;
  const time = document.getElementById('event-time').value;
  const venue = document.getElementById('event-venue').value.trim();
  const category = document.getElementById('event-category').value;
  const organizer = document.getElementById('event-organizer').value.trim();
  const editId = document.getElementById('edit-event-id').value;
  if (!title || !desc || !date) return toast('error', 'Missing fields', 'Title, description, and date are required.');
  const events = lsJ('events');
  if (editId) {
    const idx = events.findIndex(e => e.id === editId);
    if (idx !== -1) events[idx] = { ...events[idx], title, desc, date, time, venue, category, organizer };
    toast('success', 'Event updated!', `${title} has been updated.`);
  } else {
    events.push({ id: 'e' + Date.now(), title, desc, date, time: time || '09:00', venue: venue || 'TBA', category, organizer: organizer || 'Campus', registrations: 0 });
    toast('success', 'Event added!', `${title} has been created.`);
  }
  lsSet('events', events);
  closeModal('add-event-modal');
  renderAdminEvents();
}
function editEvent(id) {
  const events = lsJ('events');
  const e = events.find(ev => ev.id === id);
  if (!e) return;
  document.getElementById('event-modal-title').textContent = 'Edit Event';
  document.getElementById('edit-event-id').value = e.id;
  document.getElementById('event-title').value = e.title;
  document.getElementById('event-desc').value = e.desc;
  document.getElementById('event-date').value = e.date;
  document.getElementById('event-time').value = e.time;
  document.getElementById('event-venue').value = e.venue;
  document.getElementById('event-category').value = e.category;
  document.getElementById('event-organizer').value = e.organizer;
  openModal('add-event-modal');
}
function deleteEvent(id) {
  if (!confirm('Delete this event?')) return;
  const events = lsJ('events').filter(e => e.id !== id);
  lsSet('events', events);
  renderAdminEvents();
  toast('info', 'Event deleted', 'The event has been removed.');
}

// ===== MODAL =====
function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('hidden');
  if (id === 'add-club-modal') {
    const editId = document.getElementById('edit-club-id').value;
    if (!editId) {
      document.getElementById('club-modal-title').textContent = 'Add New Club';
      document.getElementById('club-name').value = '';
      document.getElementById('club-desc').value = '';
      document.getElementById('club-max').value = '';
      document.getElementById('club-advisor').value = '';
    }
  }
  if (id === 'add-event-modal') {
    const editId = document.getElementById('edit-event-id').value;
    if (!editId) {
      document.getElementById('event-modal-title').textContent = 'Add New Event';
      ['event-title','event-desc','event-date','event-time','event-venue','event-organizer'].forEach(i => document.getElementById(i).value = '');
    }
  }
}
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  document.getElementById('edit-club-id').value = '';
  document.getElementById('edit-event-id').value = '';
}
function closeModalOutside(e, id) {
  if (e.target.id === id) closeModal(id);
}

// ===== NOTIFICATIONS =====
function addNotification(msg) {
  const notifs = lsJ('notifications');
  notifs.unshift({ msg, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) });
  if (notifs.length > 20) notifs.pop();
  lsSet('notifications', notifs);
  updateNotifBadge();
}
function updateNotifBadge() {
  const notifs = lsJ('notifications');
  const badge = document.getElementById('notif-badge');
  badge.textContent = notifs.length;
  badge.style.display = notifs.length > 0 ? 'flex' : 'none';
}
function toggleNotifPanel() {
  const p = document.getElementById('notif-panel');
  p.classList.toggle('hidden');
  if (!p.classList.contains('hidden')) renderNotifPanel();
}
function closeNotifPanel() { document.getElementById('notif-panel').classList.add('hidden'); }
function renderNotifPanel() {
  const notifs = lsJ('notifications');
  const list = document.getElementById('notif-list');
  if (notifs.length === 0) { list.innerHTML = '<p class="notif-empty">No notifications yet.</p>'; return; }
  list.innerHTML = notifs.map(n => `
    <div class="notif-item">
      <div class="notif-dot"></div>
      <div><div class="notif-text">${n.msg}</div><div class="notif-time">${n.time}</div></div>
    </div>`).join('');
}
function clearNotifications() {
  lsSet('notifications', []);
  updateNotifBadge();
  renderNotifPanel();
}

// ===== GLOBAL SEARCH =====
function handleGlobalSearch(val) {
  if (!val.trim()) return;
  const q = val.toLowerCase();
  const clubs = lsJ('clubs').filter(c => c.name.toLowerCase().includes(q));
  const events = lsJ('events').filter(e => e.title.toLowerCase().includes(q));
  if (clubs.length > 0) navigateTo('clubs');
  else if (events.length > 0) navigateTo('events');
}

// ===== TOAST =====
function toast(type, title, msg) {
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon" style="font-size:1.1rem;font-weight:700">${icons[type]}</span><div class="toast-content"><div class="toast-title">${title}</div><div class="toast-msg">${msg}</div></div>`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(() => { el.classList.add('removing'); setTimeout(() => el.remove(), 300); }, 3500);
}

// ===== HELPERS =====
function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m.toString().padStart(2,'0')} ${ampm}`;
}

// ===== BOOT =====
document.addEventListener('DOMContentLoaded', init);
