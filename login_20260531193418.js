// ============================================
// CONTACT PAGE JS
// ============================================

document.getElementById('sendBtn').addEventListener('click', () => {
  const nameInput  = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const msgInput   = document.getElementById('contactMsg');

  const name  = nameInput.value.trim();
  const email = emailInput.value.trim();
  const msg   = msgInput.value.trim();

  if (!name || !email || !msg) {
    alert('Mohon lengkapi semua field.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Mohon masukkan alamat email yang valid.');
    return;
  }

  if (msg.length < 10) {
    alert('Pesan terlalu pendek. Minimal 10 karakter.');
    return;
  }

  const toast = document.getElementById('contactToast');
  toast.style.display = 'block';

  nameInput.value  = '';
  emailInput.value = '';
  msgInput.value   = '';

  setTimeout(() => { toast.style.display = 'none'; }, 4000);
});
