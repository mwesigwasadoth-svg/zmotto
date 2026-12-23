(function () {
  'use strict';

  const AUTH_API = 'api/auth.php';
  const MAT_API  = 'api/materials.php';
  const ADM_API  = 'api/admin.php';
  const ANN_API  = 'api/announcements.php';

  const GOOGLE_CLIENT_ID = '41148655217-n2i7n9ml7abbrlmu375gej1gsa9rd5er.apps.googleusercontent.com';

  let currentUser = null;
  let resendTimer = null;
  let cachedAnnouncements = [];
  let selectedBrowseYear = '';
  let selectedUploadYear = '';

  function $(sel, root = document) { return root.querySelector(sel); }
  function $all(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

  function showToast(message, type = '') {
    const toast = $('#toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 4500);
  }

  async function apiGet(url) {
    const res = await fetch(url, { credentials: 'same-origin' });
    return res.json();
  }

  async function apiPostJson(url, payload) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload || {})
    });
    return res.json();
  }

  async function apiPostForm(url, formData) {
    const res = await fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      body: formData
    });
    return res.json();
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[c]));
  }

  function showView(name) {
    $all('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      const splash = document.getElementById('splash');
      if (splash) splash.classList.add('hidden');
    }, 1500);
  });

  const menuToggle = $('#menuToggle');
  const sidebar = $('#sidebar');
  const sidebarOverlay = $('#sidebarOverlay');
  const sidebarClose = $('#sidebarClose');
  const sidebarLogo = $('#sidebarLogo');

  function openSidebar() {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
  }
  function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
  }

  menuToggle.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (sidebar.classList.contains('active')) closeSidebar(); else openSidebar();
  });

  sidebarOverlay.addEventListener('click', closeSidebar);
  sidebarClose.addEventListener('click', closeSidebar);
  sidebarLogo.addEventListener('click', () => { closeSidebar(); showView('home'); });

  document.addEventListener('click', function (e) {
    const navEl = e.target.closest('[data-nav]');
    if (!navEl) return;
    e.preventDefault();
    const target = navEl.dataset.nav;
    closeSidebar();

    if (target === 'home') { showView('home'); return; }
    if (target === 'gallery') { showView('home'); setTimeout(() => { const g = $('#gallery'); if (g) g.scrollIntoView({ behavior: 'smooth' }); }, 150); return; }
    if (target === 'auth')  {
      if (currentUser) { showToast('You are already signed in', 'success'); showView('browse'); loadBrowse(); return; }
      showView('auth'); return;
    }
    if (target === 'browse') {
      if (!currentUser) { showToast('Please sign in first', 'error'); showView('auth'); return; }
      showView('browse'); loadBrowse(); return;
    }
    if (target === 'announcements') {
      if (!currentUser) { showToast('Please sign in first', 'error'); showView('auth'); return; }
      showView('announcements'); loadAnnouncements(); return;
    }
    if (target === 'dashboard') {
      if (!currentUser || !['admin','super_admin'].includes(currentUser.role)) {
        showToast('Admin or super admin only', 'error'); return;
      }
      showView('dashboard'); loadDashboard(); return;
    }
    if (target === 'upload') {
      if (!currentUser || !['admin','super_admin'].includes(currentUser.role)) {
        showToast('Admin or super admin only', 'error'); return;
      }
      showView('upload'); loadMyUploads(); return;
    }
    if (target === 'admin') {
      if (!currentUser || currentUser.role !== 'super_admin') {
        showToast('Super admin only', 'error'); return;
      }
      showView('admin'); loadAdminPanel(); return;
    }
  });

  $('#logoHome').addEventListener('click', () => showView('home'));

  $all('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const which = tab.dataset.tab;
      $all('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === which));
      $('#pane-login').classList.toggle('active', which === 'login');
      $('#pane-register').classList.toggle('active', which === 'register');
    });
  });
  $('#gotoRegister').addEventListener('click', (e) => { e.preventDefault(); $all('.auth-tab')[1].click(); });
  $('#gotoLogin').addEventListener('click', (e) => { e.preventDefault(); $all('.auth-tab')[0].click(); });
  $('#heroJoin').addEventListener('click', () => { showView('auth'); $all('.auth-tab')[1].click(); });

  function bindEyeToggle(buttonId, inputId) {
    const btn = document.getElementById(buttonId);
    const input = document.getElementById(inputId);
    if (!btn || !input) return;
    btn.addEventListener('click', () => {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-eye', !isPassword);
        icon.classList.toggle('fa-eye-slash', isPassword);
      }
    });
  }
  bindEyeToggle('toggleLoginPassword', 'password');
  bindEyeToggle('toggleRegPassword', 'regPassword');
  bindEyeToggle('toggleRegConfirm', 'regConfirm');

  // Year taggle (browse)
  const yearTagRow = document.getElementById('yearTagRow');
  if (yearTagRow) {
    yearTagRow.addEventListener('click', e => {
      const pill = e.target.closest('.tag-pill');
      if (!pill) return;
      $all('.tag-pill', yearTagRow).forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedBrowseYear = pill.dataset.year || '';
      loadBrowse();
    });
  }

  // Year taggle (upload)
  const upYearTagRow = document.getElementById('upYearTagRow');
  if (upYearTagRow) {
    upYearTagRow.addEventListener('click', e => {
      const pill = e.target.closest('.tag-pill');
      if (!pill) return;
      $all('.tag-pill', upYearTagRow).forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedUploadYear = pill.dataset.year || '';
    });
  }

  $('#loginForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const email = $('#email').value.trim();
    const password = $('#password').value;
    if (!email || !password) { showToast('Fill in all fields', 'error'); return; }

    const btn = $('#loginBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Signing in...';
    btn.disabled = true;

    try {
      const data = await apiPostJson(AUTH_API + '?action=login', { email, password });
      if (data.success) {
        currentUser = data.user;
        updateUserChip();
        showToast(`Welcome, ${data.user.full_name}!`, 'success');
        setTimeout(() => {
          btn.innerHTML = original; btn.disabled = false;
          showView('browse'); loadBrowse();
          checkAnnouncements();
        }, 900);
      } else {
        showToast(data.message || 'Login failed', 'error');
        btn.innerHTML = original; btn.disabled = false;
      }
    } catch (err) {
      showToast('Network error', 'error');
      btn.innerHTML = original; btn.disabled = false;
    }
  });

  const regPassword = $('#regPassword');
  regPassword.addEventListener('input', function () {
    const val = regPassword.value; let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    const bar = $('#strengthBar'), text = $('#strengthText');
    bar.style.width = (score / 4) * 100 + '%';
    if (!val) { bar.style.background = 'transparent'; text.textContent = 'Use 8+ chars, letters & numbers'; text.style.color = '#64748b'; }
    else if (score <= 1) { bar.style.background = '#ef4444'; text.textContent = 'Weak password'; text.style.color = '#ef4444'; }
    else if (score === 2) { bar.style.background = '#f59e0b'; text.textContent = 'Fair password'; text.style.color = '#d97706'; }
    else if (score === 3) { bar.style.background = '#22c55e'; text.textContent = 'Good password'; text.style.color = '#15803d'; }
    else { bar.style.background = '#16a34a'; text.textContent = 'Strong password'; text.style.color = '#15803d'; }
  });

  $('#registerForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const full_name = $('#regName').value.trim();
    const email = $('#regEmail').value.trim();
    const phone = $('#regPhone').value.trim();
    const password = regPassword.value;
    const confirm_password = $('#regConfirm').value;

    if (full_name.length < 3) { showToast('Full name must be 3+ chars', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Valid email required', 'error'); return; }
    if (password.length < 8) { showToast('Password must be 8+ chars', 'error'); return; }
    if (password !== confirm_password) { showToast('Passwords do not match', 'error'); return; }

    const btn = $('#registerBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Creating...';
    btn.disabled = true;

    try {
      const data = await apiPostJson(AUTH_API + '?action=register', { full_name, email, phone, password, confirm_password });
      if (data.success) {
        currentUser = data.user;
        updateUserChip();
        showToast(`Welcome to Zmotto, ${data.user.full_name}!`, 'success');
        $('#registerForm').reset();
        $('#strengthBar').style.width = '0%';
        setTimeout(() => {
          btn.innerHTML = original; btn.disabled = false;
          showView('browse'); loadBrowse();
          checkAnnouncements();
        }, 900);
      } else {
        showToast(data.message || 'Registration failed', 'error');
        btn.innerHTML = original; btn.disabled = false;
      }
    } catch (err) {
      showToast('Network error', 'error');
      btn.innerHTML = original; btn.disabled = false;
    }
  });

  const phoneBtn = $('#phoneBtn'), phonePanel = $('#phonePanel');
  const phoneStep1 = $('#phoneStep1'), phoneStep2 = $('#phoneStep2');
  const sendOtpBtn = $('#sendOtpBtn'), verifyOtpBtn = $('#verifyOtpBtn');
  const resendOtpBtn = $('#resendOtpBtn');
  const otpHint = $('#otpHint'), phoneInput = $('#phoneInput'), otpInput = $('#otpInput');

  if (otpInput) {
    otpInput.addEventListener('input', function () {
      this.value = this.value.replace(/\D+/g, '').slice(0, 6);
    });
    otpInput.addEventListener('paste', function (e) {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData('text');
      const digits = pasted.replace(/\D+/g, '').slice(0, 6);
      this.value = digits;
    });
  }

  phoneBtn.addEventListener('click', () => {
    phonePanel.classList.toggle('active');
    phoneStep1.style.display = 'block';
    phoneStep2.style.display = 'none';
    otpHint.style.display = 'none';
  });

  function startResendCountdown() {
    if (!resendOtpBtn) return;
    clearInterval(resendTimer);
    let seconds = 60;
    resendOtpBtn.disabled = true;
    resendOtpBtn.textContent = `Resend OTP (${seconds}s)`;
    resendTimer = setInterval(() => {
      seconds--;
      if (seconds <= 0) {
        clearInterval(resendTimer);
        resendOtpBtn.disabled = false;
        resendOtpBtn.textContent = 'Resend OTP';
      } else {
        resendOtpBtn.textContent = `Resend OTP (${seconds}s)`;
      }
    }, 1000);
  }

  sendOtpBtn.addEventListener('click', async () => {
    const phone = phoneInput.value.trim();
    if (!phone) { showToast('Enter phone number', 'error'); return; }
    sendOtpBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';
    sendOtpBtn.disabled = true;
    try {
      const data = await apiPostJson(AUTH_API + '?action=phone_request', { phone });
      if (data.success) {
        showToast('OTP sent!', 'success');
        if (data.otp_hint) {
          otpHint.style.display = 'block';
          otpHint.textContent = 'Your OTP is: ' + data.otp_hint;
        }
        phoneStep1.style.display = 'none';
        phoneStep2.style.display = 'block';
        otpInput.focus();
        startResendCountdown();
      } else showToast(data.message || 'Failed', 'error');
    } catch (err) { showToast('Network error', 'error'); }
    sendOtpBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send OTP';
    sendOtpBtn.disabled = false;
  });

  resendOtpBtn.addEventListener('click', async () => {
    const phone = phoneInput.value.trim();
    if (!phone) { showToast('Enter phone number', 'error'); return; }
    resendOtpBtn.disabled = true;
    resendOtpBtn.textContent = 'Sending...';
    try {
      const data = await apiPostJson(AUTH_API + '?action=phone_resend', { phone });
      if (data.success) {
        showToast('New OTP sent!', 'success');
        if (data.otp_hint) {
          otpHint.style.display = 'block';
          otpHint.textContent = 'Your OTP is: ' + data.otp_hint;
        }
        otpInput.value = '';
        otpInput.focus();
        startResendCountdown();
      } else {
        showToast(data.message || 'Resend failed', 'error');
        startResendCountdown();
      }
    } catch (err) {
      showToast('Network error', 'error');
      startResendCountdown();
    }
  });

  verifyOtpBtn.addEventListener('click', async () => {
    const phone = phoneInput.value.trim();
    const code = otpInput.value.trim();
    if (code.length !== 6) { showToast('Enter 6-digit OTP', 'error'); return; }
    verifyOtpBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Verifying...';
    verifyOtpBtn.disabled = true;
    try {
      const data = await apiPostJson(AUTH_API + '?action=phone_verify', { phone, code });
      if (data.success) {
        currentUser = data.user;
        updateUserChip();
        showToast(`Welcome, ${data.user.full_name}!`, 'success');
        clearInterval(resendTimer);
        setTimeout(() => {
          verifyOtpBtn.innerHTML = '<i class="fas fa-check-circle"></i> Verify & Continue';
          verifyOtpBtn.disabled = false;
          showView('browse'); loadBrowse();
          checkAnnouncements();
        }, 900);
      } else {
        showToast(data.message || 'Invalid OTP', 'error');
        verifyOtpBtn.innerHTML = '<i class="fas fa-check-circle"></i> Verify & Continue';
        verifyOtpBtn.disabled = false;
      }
    } catch (err) {
      showToast('Network error', 'error');
      verifyOtpBtn.innerHTML = '<i class="fas fa-check-circle"></i> Verify & Continue';
      verifyOtpBtn.disabled = false;
    }
  });

  function updateUserChip() {
    const chip = $('#userChip');
    const logoutBtn = $('#logoutBtn');
    if (currentUser) {
      chip.style.display = 'inline-flex';
      $('#userName').textContent = currentUser.full_name;
      $('#userRole').textContent = currentUser.role.replace('_', ' ');
      if (logoutBtn) logoutBtn.style.display = 'flex';
    } else {
      chip.style.display = 'none';
      if (logoutBtn) logoutBtn.style.display = 'none';
    }
    applyRoleUI();
  }

  function applyRoleUI() {
    const navAnnounce  = document.getElementById('navAnnouncements');
    const navDashboard = document.getElementById('navDashboard');
    const navUpload    = document.getElementById('navUpload');
    const navAdmin     = document.getElementById('navAdmin');
    const navAuth      = document.getElementById('navAuth');
    const heroJoin     = document.getElementById('heroJoin');
    const authTabs     = document.getElementById('authTabs');
    const annFormCard  = document.getElementById('announceFormCard');

    if (!currentUser) {
      if (navAnnounce)  navAnnounce.parentElement.style.display  = 'none';
      if (navDashboard) navDashboard.parentElement.style.display = 'none';
      if (navUpload)    navUpload.parentElement.style.display    = 'none';
      if (navAdmin)     navAdmin.parentElement.style.display     = 'none';
      if (navAuth)      navAuth.parentElement.style.display      = 'flex';
      if (heroJoin)     heroJoin.style.display     = 'inline-flex';
      if (authTabs)     authTabs.style.display     = 'flex';
      if (annFormCard)  annFormCard.style.display  = 'none';
      return;
    }

    const role = currentUser.role;
    if (navAuth)  navAuth.parentElement.style.display  = 'none';
    if (heroJoin) heroJoin.style.display = 'none';
    if (authTabs) authTabs.style.display = 'none';

    if (navAnnounce) navAnnounce.parentElement.style.display = 'flex';

    if (role === 'super_admin') {
      if (navDashboard) navDashboard.parentElement.style.display = 'flex';
      if (navUpload)    navUpload.parentElement.style.display    = 'flex';
      if (navAdmin)     navAdmin.parentElement.style.display     = 'flex';
      if (annFormCard)  annFormCard.style.display                = 'block';
      refreshPendingBadge();
    } else if (role === 'admin') {
      if (navDashboard) navDashboard.parentElement.style.display = 'flex';
      if (navUpload)    navUpload.parentElement.style.display    = 'flex';
      if (navAdmin)     navAdmin.parentElement.style.display     = 'none';
      if (annFormCard)  annFormCard.style.display                = 'none';
    } else {
      if (navDashboard) navDashboard.parentElement.style.display = 'none';
      if (navUpload)    navUpload.parentElement.style.display    = 'none';
      if (navAdmin)     navAdmin.parentElement.style.display     = 'none';
      if (annFormCard)  annFormCard.style.display                = 'none';
    }
  }

  async function refreshPendingBadge() {
    if (!currentUser || currentUser.role !== 'super_admin') return;
    try {
      const data = await apiGet(MAT_API + '?action=list&status=pending');
      if (data.success) {
        const count = data.materials.length;
        const badge = document.getElementById('pendingBadge');
        if (badge) {
          badge.textContent = count;
          badge.style.display = count > 0 ? 'inline-block' : 'none';
        }
      }
    } catch (e) {}
  }

  function seenKey() {
    return 'zmotto_seen_announcements_' + (currentUser ? currentUser.id : 'guest');
  }

  function getSeenIds() {
    try { return JSON.parse(localStorage.getItem(seenKey()) || '[]'); }
    catch (e) { return []; }
  }

  function markSeen(ids) {
    localStorage.setItem(seenKey(), JSON.stringify(ids));
  }

  async function checkAnnouncements() {
    if (!currentUser) return;
    try {
      const data = await apiGet(ANN_API + '?action=list');
      if (!data.success) return;
      cachedAnnouncements = data.announcements || [];

      const seen = getSeenIds();
      const unseen = cachedAnnouncements.filter(a => !seen.includes(a.id));

      const badge = document.getElementById('announceBadge');
      if (badge) {
        badge.textContent = unseen.length;
        badge.style.display = unseen.length > 0 ? 'inline-block' : 'none';
      }

      if (unseen.length > 0) {
        const latest = unseen[0];
        showToast('📢 Announcement: ' + latest.title, 'announce');
      }
    } catch (e) {}
  }

  async function loadAnnouncements() {
    const box = $('#announceList');
    box.innerHTML = '<p style="color:#64748b;">Loading...</p>';
    try {
      const data = await apiGet(ANN_API + '?action=list');
      if (!data.success) { box.innerHTML = `<p style="color:#b91c1c;">${escapeHtml(data.message)}</p>`; return; }
      cachedAnnouncements = data.announcements || [];

      const seen = getSeenIds();
      const unseen = cachedAnnouncements.filter(a => !seen.includes(a.id));
      const badge = document.getElementById('announceBadge');
      if (badge) {
        badge.textContent = unseen.length;
        badge.style.display = unseen.length > 0 ? 'inline-block' : 'none';
      }

      markSeen(cachedAnnouncements.map(a => a.id));

      if (!cachedAnnouncements.length) {
        box.innerHTML = '<p style="color:#64748b;">Hakuna matangazo bado.</p>';
        return;
      }

      box.innerHTML = cachedAnnouncements.map(a => `
        <div class="announce-card">
          <h4>📢 ${escapeHtml(a.title)}</h4>
          <div class="announce-meta">
            <span><i class="fas fa-user"></i> ${escapeHtml(a.author_name || 'Super Admin')}</span>
            <span><i class="fas fa-clock"></i> ${new Date(a.created_at).toLocaleString()}</span>
          </div>
          <div class="announce-body">${escapeHtml(a.message)}</div>
          ${currentUser && currentUser.role === 'super_admin' ? `
            <div class="announce-actions">
              <button class="btn-sm danger" data-del-ann="${a.id}"><i class="fas fa-trash"></i> Delete</button>
            </div>
          ` : ''}
        </div>
      `).join('');

      $all('[data-del-ann]', box).forEach(btn => btn.addEventListener('click', () => deleteAnnouncement(btn.dataset.delAnn)));
    } catch (err) {
      box.innerHTML = '<p style="color:#b91c1c;">Network error</p>';
    }
  }

  async function deleteAnnouncement(id) {
    if (!confirm('Delete this announcement?')) return;
    const data = await apiPostJson(ANN_API + '?action=delete', { id: Number(id) });
    if (data.success) { showToast('Announcement deleted', 'success'); loadAnnouncements(); }
    else showToast(data.message || 'Failed', 'error');
  }

  const announceForm = document.getElementById('announceForm');
  if (announceForm) {
    announceForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const title = document.getElementById('annTitle').value.trim();
      const message = document.getElementById('annMessage').value.trim();
      if (title.length < 3) { showToast('Title must be 3+ chars', 'error'); return; }
      if (!message) { showToast('Message required', 'error'); return; }

      const btn = document.getElementById('announceBtn');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Publishing...';
      btn.disabled = true;

      try {
        const data = await apiPostJson(ANN_API + '?action=create', { title, message });
        if (data.success) {
          showToast('Announcement published', 'success');
          announceForm.reset();
          loadAnnouncements();
        } else {
          showToast(data.message || 'Failed', 'error');
        }
      } catch (err) {
        showToast('Network error', 'error');
      }
      btn.innerHTML = original; btn.disabled = false;
    });
  }

  $('#logoutBtn').addEventListener('click', async () => {
    try { await apiPostJson(AUTH_API + '?action=logout', {}); } catch (e) {}
    currentUser = null;
    updateUserChip();
    closeSidebar();
    showToast('Logged out');
    showView('home');
  });

  function initGoogle() {
    if (!window.google || !GOOGLE_CLIENT_ID) return;
    if (GOOGLE_CLIENT_ID.indexOf('WEKA_') === 0) return;
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleGoogleCredential,
      auto_select: true,
      cancel_on_tap_outside: false
    });
    const btn = document.getElementById('googleBtn');
    if (btn) {
      btn.innerHTML = '';
      google.accounts.id.renderButton(btn, {
        theme: 'outline',
        size: 'large',
        width: 220,
        text: 'continue_with'
      });
    }
  }

  async function handleGoogleCredential(response) {
    try {
      const data = await apiPostJson(AUTH_API + '?action=google_login', { id_token: response.credential });
      if (data.success) {
        currentUser = data.user;
        updateUserChip();
        showToast(`Welcome, ${data.user.full_name}!`, 'success');
        showView('browse'); loadBrowse();
        checkAnnouncements();
      } else {
        showToast(data.message || 'Google login failed', 'error');
      }
    } catch (err) {
      showToast('Network error', 'error');
    }
  }

  async function loadDashboard() {
    if (!currentUser) return;
    const statsBox = $('#dashStats');
    const recentBox = $('#dashRecent');
    statsBox.innerHTML = '<p style="color:#64748b;">Loading...</p>';
    recentBox.innerHTML = '';

    try {
      const data = await apiGet(MAT_API + '?action=list');
      if (!data.success) {
        statsBox.innerHTML = `<p style="color:#b91c1c;">${escapeHtml(data.message)}</p>`;
        return;
      }

      const mine = data.materials.filter(m => m.uploaded_by === currentUser.id);
      const total = mine.length;
      const pending = mine.filter(m => m.status === 'pending').length;
      const approved = mine.filter(m => m.status === 'approved').length;
      const rejected = mine.filter(m => m.status === 'rejected').length;
      const downloads = mine.reduce((s, m) => s + (m.downloads || 0), 0);

      statsBox.innerHTML = `
        <div class="stat-mini"><h4>${total}</h4><p>My uploads</p></div>
        <div class="stat-mini"><h4>${pending}</h4><p>Pending</p></div>
        <div class="stat-mini"><h4>${approved}</h4><p>Approved</p></div>
        <div class="stat-mini"><h4>${rejected}</h4><p>Rejected</p></div>
        <div class="stat-mini"><h4>${downloads}</h4><p>Downloads</p></div>
      `;

      if (!mine.length) {
        recentBox.innerHTML = '<p style="color:#64748b;">You have not uploaded any materials yet.</p>';
      } else {
        recentBox.innerHTML = mine.slice(0, 6).map(m => myUploadCardHtml(m)).join('');
      }
    } catch (err) {
      statsBox.innerHTML = '<p style="color:#b91c1c;">Network error</p>';
    }
  }

  async function loadBrowse() {
    const q = $('#filterQ').value.trim();
    const category = $('#filterCategory').value;
    const course = $('#filterCourse').value.trim();
    const college = $('#filterCollege').value;
    const semester = $('#filterSemester').value;
    const year = selectedBrowseYear;

    const params = new URLSearchParams({ action: 'list' });
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    if (course) params.set('course', course);
    if (college) params.set('college', college);
    if (semester) params.set('semester', semester);
    if (year) params.set('year', year);

    const grid = $('#browseGrid');
    grid.innerHTML = '<p style="color:#64748b;">Loading...</p>';

    try {
      const data = await apiGet(MAT_API + '?' + params.toString());
      if (!data.success) { grid.innerHTML = `<p style="color:#b91c1c;">${escapeHtml(data.message)}</p>`; return; }
      if (!data.materials.length) { grid.innerHTML = '<p style="color:#64748b;">No materials match your filters.</p>'; return; }
      grid.innerHTML = data.materials.map(matCardHtml).join('');
      $all('[data-download-id]', grid).forEach(btn => btn.addEventListener('click', () => trackDownload(btn.dataset.downloadId)));
    } catch (err) {
      grid.innerHTML = '<p style="color:#b91c1c;">Network error</p>';
    }
  }

  function yearLabel(y) {
    if (!y) return '';
    const n = parseInt(y, 10);
    if (n === 1) return '1st';
    if (n === 2) return '2nd';
    if (n === 3) return '3rd';
    if (n === 4) return '4th';
    if (n === 5) return '5th';
    return y + 'th';
  }

  function matCardHtml(m) {
    const catLabels = { past_paper: 'Past paper', slide: 'Slide', ue_solved: 'UE solved' };
    const statusLabels = { pending: 'Pending', approved: 'Approved', rejected: 'Rejected' };
    return `
      <div class="material-card">
        <div class="material-top">
          <span class="badge ${m.category}">${catLabels[m.category] || m.category}</span>
          <span class="badge status-${m.status}">${statusLabels[m.status] || m.status}</span>
        </div>
        <h4>${escapeHtml(m.title)}</h4>
        <div class="material-meta">
          ${m.course_code ? `<span><i class="fas fa-book"></i> ${escapeHtml(m.course_code)}</span>` : ''}
          ${m.college ? `<span><i class="fas fa-university"></i> ${escapeHtml(m.college)}</span>` : ''}
          ${m.year ? `<span><i class="fas fa-layer-group"></i> ${yearLabel(m.year)}</span>` : ''}
          ${m.semester ? `<span><i class="fas fa-calendar"></i> Sem ${escapeHtml(m.semester)}</span>` : ''}
          ${m.uploader_name ? `<span><i class="fas fa-user"></i> ${escapeHtml(m.uploader_name)}</span>` : ''}
          <span><i class="fas fa-download"></i> ${m.downloads || 0}</span>
        </div>
        ${m.description ? `<div class="material-desc">${escapeHtml(m.description)}</div>` : ''}
        <div class="material-actions">
          <a class="btn-sm primary" data-download-id="${m.id}" href="${escapeHtml(m.file_path)}" target="_blank" rel="noopener"><i class="fas fa-download"></i> Download</a>
        </div>
      </div>
    `;
  }

  async function trackDownload(id) {
    try { await apiGet(MAT_API + '?action=download&id=' + encodeURIComponent(id)); } catch (e) {}
  }

  $('#filterBtn').addEventListener('click', loadBrowse);
  $('#filterQ').addEventListener('keypress', e => { if (e.key === 'Enter') loadBrowse(); });

  $('#uploadForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', $('#upTitle').value.trim());
    formData.append('description', $('#upDesc').value.trim());
    formData.append('category', $('#upCategory').value);
    formData.append('course_code', $('#upCourse').value.trim());
    formData.append('college', $('#upCollege').value);
    formData.append('year', selectedUploadYear);
    formData.append('semester', $('#upSemester').value);

    const fileInput = $('#upFile');
    if (fileInput.files[0]) formData.append('file', fileInput.files[0]);

    if (!formData.get('title')) { showToast('Title required', 'error'); return; }
    if (!fileInput.files[0]) { showToast('File required', 'error'); return; }

    const btn = $('#uploadBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Uploading... (please wait)';
    btn.disabled = true;

    const progressWrap = document.getElementById('uploadProgress');
    const progressBar = document.getElementById('uploadProgressBar');
    const progressText = document.getElementById('uploadProgressText');
    if (progressWrap) progressWrap.style.display = 'block';
    let pct = 0;
    const interval = setInterval(() => {
      pct = Math.min(pct + 7, 95);
      if (progressBar) progressBar.style.width = pct + '%';
      if (progressText) progressText.textContent = `Uploading... ${pct}%`;
    }, 500);

    try {
      const data = await apiPostForm(MAT_API + '?action=upload', formData);
      clearInterval(interval);
      if (progressBar) progressBar.style.width = '100%';
      if (progressText) progressText.textContent = 'Done ✅';

      if (data.success) {
        showToast('Uploaded — auto-approves in 2 min if not reviewed', 'success');
        $('#uploadForm').reset();
        selectedUploadYear = '';
        const row = document.getElementById('upYearTagRow');
        if (row) {
          $all('.tag-pill', row).forEach(p => p.classList.remove('active'));
          const first = row.querySelector('.tag-pill[data-year=""]');
          if (first) first.classList.add('active');
        }
        btn.innerHTML = original; btn.disabled = false;
        loadMyUploads();
        if (currentUser.role === 'super_admin') refreshPendingBadge();
      } else {
        showToast(data.message || 'Upload failed', 'error');
        btn.innerHTML = original; btn.disabled = false;
      }
    } catch (err) {
      clearInterval(interval);
      showToast('Network error', 'error');
      btn.innerHTML = original; btn.disabled = false;
    }

    setTimeout(() => {
      if (progressWrap) progressWrap.style.display = 'none';
      if (progressBar) progressBar.style.width = '0%';
    }, 1000);
  });

  async function loadMyUploads() {
    const grid = $('#myUploadsGrid');
    if (!currentUser) return;
    grid.innerHTML = '<p style="color:#64748b;">Loading...</p>';
    try {
      const data = await apiGet(MAT_API + '?action=list');
      if (!data.success) { grid.innerHTML = `<p style="color:#b91c1c;">${escapeHtml(data.message)}</p>`; return; }
      const mine = data.materials.filter(m => m.uploaded_by === currentUser.id);
      if (!mine.length) { grid.innerHTML = '<p style="color:#64748b;">You have not uploaded any materials yet.</p>'; return; }
      grid.innerHTML = mine.map(m => myUploadCardHtml(m)).join('');
      $all('[data-edit-id]', grid).forEach(btn => btn.addEventListener('click', () => editMaterial(btn.dataset.editId)));
      $all('[data-delete-id]', grid).forEach(btn => btn.addEventListener('click', () => deleteMaterial(btn.dataset.deleteId)));
    } catch (err) {
      grid.innerHTML = '<p style="color:#b91c1c;">Network error</p>';
    }
  }

  function myUploadCardHtml(m) {
    const catLabels = { past_paper: 'Past paper', slide: 'Slide', ue_solved: 'UE solved' };
    const statusLabels = { pending: 'Pending', approved: 'Approved', rejected: 'Rejected' };
    return `
      <div class="material-card">
        <div class="material-top">
          <span class="badge ${m.category}">${catLabels[m.category] || m.category}</span>
          <span class="badge status-${m.status}">${statusLabels[m.status] || m.status}</span>
        </div>
        <h4>${escapeHtml(m.title)}</h4>
        <div class="material-meta">
          ${m.course_code ? `<span><i class="fas fa-book"></i> ${escapeHtml(m.course_code)}</span>` : ''}
          ${m.college ? `<span><i class="fas fa-university"></i> ${escapeHtml(m.college)}</span>` : ''}
          ${m.year ? `<span><i class="fas fa-layer-group"></i> ${yearLabel(m.year)}</span>` : ''}
          ${m.semester ? `<span><i class="fas fa-calendar"></i> Sem ${escapeHtml(m.semester)}</span>` : ''}
          <span><i class="fas fa-download"></i> ${m.downloads || 0}</span>
        </div>
        ${m.description ? `<div class="material-desc">${escapeHtml(m.description)}</div>` : ''}
        <div class="material-actions">
          <a class="btn-sm" href="${escapeHtml(m.file_path)}" target="_blank" rel="noopener"><i class="fas fa-eye"></i> View</a>
          <button class="btn-sm" data-edit-id="${m.id}"><i class="fas fa-pen"></i> Edit</button>
          <button class="btn-sm danger" data-delete-id="${m.id}"><i class="fas fa-trash"></i> Delete</button>
        </div>
      </div>
    `;
  }

  async function editMaterial(id) {
    const grid = $('#myUploadsGrid');
    const card = grid.querySelector(`[data-edit-id="${id}"]`)?.closest('.material-card');
    if (!card) return;

    const title = prompt('New title:', card.querySelector('h4').textContent);
    if (title === null) return;
    const desc = prompt('New description:', card.querySelector('.material-desc')?.textContent || '');
    const cat = prompt('Category (past_paper / slide / ue_solved):', 'past_paper');
    if (cat === null) return;
    const course = prompt('Course code:', '');
    const college = prompt('College (COED/COBE/COHSS/CNMS/COESE/SONPH/CIVE):', '');
    const year = prompt('Year (1st/2nd/3rd/4th/5th):', '');
    const semester = prompt('Semester (I/II):', '');

    const data = await apiPostJson(MAT_API + '?action=update', {
      id: Number(id),
      title: title.trim(),
      description: (desc || '').trim(),
      category: cat.trim(),
      course_code: (course || '').trim(),
      college: (college || '').trim(),
      year: (year || '').trim(),
      semester: (semester || '').trim()
    });
    if (data.success) { showToast('Updated — pending approval again', 'success'); loadMyUploads(); }
    else showToast(data.message || 'Update failed', 'error');
  }

  async function deleteMaterial(id) {
    if (!confirm('Delete this material permanently?')) return;
    const data = await apiPostJson(MAT_API + '?action=delete', { id: Number(id) });
    if (data.success) { showToast('Deleted', 'success'); loadMyUploads(); }
    else showToast(data.message || 'Delete failed', 'error');
  }

  async function loadAdminPanel() {
    await loadAdminStats();
    await loadPendingMaterials();
    await loadUsers();
    refreshPendingBadge();
  }

  async function loadAdminStats() {
    const box = $('#adminStats');
    box.innerHTML = '<p style="color:#64748b;">Loading stats...</p>';
    try {
      const data = await apiGet(ADM_API + '?action=stats');
      if (!data.success) { box.innerHTML = `<p style="color:#b91c1c;">${escapeHtml(data.message)}</p>`; return; }
      const s = data.stats;
      box.innerHTML = `
        <div class="stat-mini"><h4>${s.users ?? 0}</h4><p>Users</p></div>
        <div class="stat-mini"><h4>${s.active_users ?? 0}</h4><p>Active users</p></div>
        <div class="stat-mini"><h4>${s.admins ?? 0}</h4><p>Admins</p></div>
        <div class="stat-mini"><h4>${s.explorers ?? 0}</h4><p>Explorers</p></div>
        <div class="stat-mini"><h4>${s.materials ?? 0}</h4><p>Materials</p></div>
        <div class="stat-mini"><h4>${s.pending ?? 0}</h4><p>Pending</p></div>
        <div class="stat-mini"><h4>${s.approved ?? 0}</h4><p>Approved</p></div>
        <div class="stat-mini"><h4>${s.rejected ?? 0}</h4><p>Rejected</p></div>
        <div class="stat-mini"><h4>${s.downloads ?? 0}</h4><p>Downloads</p></div>
      `;
    } catch (err) { box.innerHTML = '<p style="color:#b91c1c;">Network error</p>'; }
  }

  async function loadPendingMaterials() {
    const grid = $('#pendingGrid');
    grid.innerHTML = '<p style="color:#64748b;">Loading...</p>';
    try {
      const data = await apiGet(MAT_API + '?action=list&status=pending');
      if (!data.success) { grid.innerHTML = `<p style="color:#b91c1c;">${escapeHtml(data.message)}</p>`; return; }
      if (!data.materials.length) { grid.innerHTML = '<p style="color:#64748b;">No pending materials</p>'; return; }
      grid.innerHTML = data.materials.map(m => `
        <div class="material-card">
          <div class="material-top">
            <span class="badge ${m.category}">${m.category.replace('_',' ')}</span>
            <span class="badge status-pending">Pending</span>
          </div>
          <h4>${escapeHtml(m.title)}</h4>
          <div class="material-meta">
            ${m.course_code ? `<span><i class="fas fa-book"></i> ${escapeHtml(m.course_code)}</span>` : ''}
            ${m.college ? `<span><i class="fas fa-university"></i> ${escapeHtml(m.college)}</span>` : ''}
            ${m.year ? `<span><i class="fas fa-layer-group"></i> ${yearLabel(m.year)}</span>` : ''}
            ${m.semester ? `<span><i class="fas fa-calendar"></i> Sem ${escapeHtml(m.semester)}</span>` : ''}
            ${m.uploader_name ? `<span><i class="fas fa-user"></i> ${escapeHtml(m.uploader_name)}</span>` : ''}
          </div>
          ${m.description ? `<div class="material-desc">${escapeHtml(m.description)}</div>` : ''}
          <div class="material-actions">
            <a class="btn-sm" href="${escapeHtml(m.file_path)}" target="_blank" rel="noopener"><i class="fas fa-eye"></i> View</a>
            <button class="btn-sm success" data-approve-id="${m.id}"><i class="fas fa-check"></i> Approve</button>
            <button class="btn-sm danger" data-reject-id="${m.id}"><i class="fas fa-xmark"></i> Reject</button>
          </div>
        </div>
      `).join('');
      $all('[data-approve-id]', grid).forEach(btn => btn.addEventListener('click', () => reviewMaterial(btn.dataset.approveId, 'approved')));
      $all('[data-reject-id]', grid).forEach(btn => btn.addEventListener('click', () => reviewMaterial(btn.dataset.rejectId, 'rejected')));
    } catch (err) { grid.innerHTML = '<p style="color:#b91c1c;">Network error</p>'; }
  }

  async function reviewMaterial(id, decision) {
    const data = await apiPostJson(ADM_API + '?action=review_material', { id: Number(id), decision });
    if (data.success) { showToast('Material ' + decision, 'success'); loadPendingMaterials(); loadAdminStats(); refreshPendingBadge(); }
    else showToast(data.message || 'Action failed', 'error');
  }

  async function loadUsers() {
    const body = $('#usersTableBody');
    body.innerHTML = '<tr><td colspan="7" style="color:#64748b;">Loading...</td></tr>';
    try {
      const data = await apiGet(ADM_API + '?action=users');
      if (!data.success) { body.innerHTML = `<tr><td colspan="7" style="color:#b91c1c;">${escapeHtml(data.message)}</td></tr>`; return; }
      body.innerHTML = data.users.map(u => `
        <tr>
          <td>${u.id}</td>
          <td>${escapeHtml(u.full_name)}</td>
          <td>${escapeHtml(u.email)}</td>
          <td>${u.phone ? escapeHtml(u.phone) : '—'}</td>
          <td><span class="badge ${u.role === 'super_admin' ? 'ue_solved' : u.role === 'admin' ? 'slide' : 'past_paper'}">${u.role.replace('_',' ')}</span></td>
          <td>${u.is_active ? 'Yes' : 'No'}</td>
          <td>
            ${u.role !== 'super_admin' ? `<button class="btn-sm" data-toggle-user="${u.id}">${u.is_active ? 'Disable' : 'Enable'}</button>` : '—'}
            ${u.role === 'explorer' ? `<button class="btn-sm" data-promote-user="${u.id}">Make admin</button>` : ''}
            ${u.role === 'admin' ? `<button class="btn-sm" data-demote-user="${u.id}">Make explorer</button>` : ''}
          </td>
        </tr>
      `).join('');
      $all('[data-toggle-user]', body).forEach(btn => btn.addEventListener('click', () => toggleUser(Number(btn.dataset.toggleUser))));
      $all('[data-promote-user]', body).forEach(btn => btn.addEventListener('click', () => setRole(Number(btn.dataset.promoteUser), 'admin')));
      $all('[data-demote-user]', body).forEach(btn => btn.addEventListener('click', () => setRole(Number(btn.dataset.demoteUser), 'explorer')));
    } catch (err) { body.innerHTML = '<tr><td colspan="7" style="color:#b91c1c;">Network error</td></tr>'; }
  }

  async function toggleUser(id) {
    const data = await apiPostJson(ADM_API + '?action=toggle_user', { id });
    if (data.success) { showToast('User status updated', 'success'); loadUsers(); loadAdminStats(); }
    else showToast(data.message || 'Failed', 'error');
  }

  async function setRole(id, role) {
    const data = await apiPostJson(ADM_API + '?action=set_role', { id, role });
    if (data.success) { showToast('Role set to ' + role, 'success'); loadUsers(); loadAdminStats(); }
    else showToast(data.message || 'Failed', 'error');
  }

  $('#createAdminForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const full_name = $('#caName').value.trim();
    const email = $('#caEmail').value.trim();
    const phone = $('#caPhone').value.trim();
    const password = $('#caPassword').value;
    if (full_name.length < 3) { showToast('Name 3+ chars', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Valid email required', 'error'); return; }
    if (password.length < 8) { showToast('Password 8+ chars', 'error'); return; }

    const btn = $('#createAdminBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Creating...';
    btn.disabled = true;

    const data = await apiPostJson(ADM_API + '?action=create_admin', { full_name, email, phone, password });
    if (data.success) {
      showToast('Admin created', 'success');
      $('#createAdminForm').reset();
      loadUsers(); loadAdminStats();
    } else showToast(data.message || 'Failed', 'error');
    btn.innerHTML = original; btn.disabled = false;
  });

  $all('.dash-tab[data-admin-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const which = tab.dataset.adminTab;
      $all('.dash-tab[data-admin-tab]').forEach(t => t.classList.toggle('active', t.dataset.adminTab === which));
      $('#admin-tab-pending').style.display = which === 'pending' ? 'block' : 'none';
      $('#admin-tab-users').style.display   = which === 'users'   ? 'block' : 'none';
      $('#admin-tab-create').style.display  = which === 'create'  ? 'block' : 'none';
    });
  });

  (async function init() {
    try {
      const data = await apiGet(AUTH_API + '?action=me');
      if (data.success) {
        currentUser = data.user;
        updateUserChip();
        showView('browse'); loadBrowse();
        checkAnnouncements();
      } else {
        updateUserChip();
      }
    } catch (err) {}
    setTimeout(initGoogle, 600);
  })();

})();
