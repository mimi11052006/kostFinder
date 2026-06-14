// ============================================
// CONTACT PAGE JS
// ============================================

document.getElementById('sendBtn').addEventListener('click', () => {
  const name  = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const msg   = document.getElementById('contactMsg').value.trim();

  if (!name || !email || !msg) {
    alert('Mohon lengkapi semua field.');
    return;
  }

  const toast = document.getElementById('contactToast');
  toast.style.display = 'block';

  document.getElementById('contactName').value  = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactMsg').value   = '';

  setTimeout(() => { toast.style.display = 'none'; }, 4000);
});
