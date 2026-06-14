// ============================================
// LOGIN PAGE JS
// ============================================

// Show toast if redirected after signup
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('registered') === '1') {
  document.getElementById('loginToast').style.display = 'block';
}

document.getElementById('loginBtn').addEventListener('click', () => {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  const errEl = document.getElementById('loginError');

  errEl.style.display = 'none';

  if (!email || !pass) {
    errEl.textContent = 'Mohon isi email dan password.';
    errEl.style.display = 'block';
    return;
  }

  const users = JSON.parse(localStorage.getItem('kf_users') || '[]');
  const user  = users.find(u => u.email === email && u.password === pass);

  if (!user) {
    errEl.textContent = 'Email atau password salah.';
    errEl.style.display = 'block';
    return;
  }

  localStorage.setItem('kf_current', JSON.stringify(user));
  window.location.href = 'index.html';
});
