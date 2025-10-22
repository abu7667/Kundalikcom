
document.addEventListener('DOMContentLoaded', function () {
  let loginInput = document.getElementById('login');
  let passwordInput = document.getElementById('password');
  let loginBtn = document.getElementById('loginBtn');
  let errorEl = document.getElementById('error');

  if (loginBtn) {
    loginBtn.addEventListener('click', function (e) {
      e.preventDefault();
      errorEl.textContent = '';
      let login = loginInput.value.trim();
      let password = passwordInput.value.trim();

      if (!login || !password) {
        errorEl.textContent = 'Iltimos, login va parolni kiriting.';
        return;
      }

      loginBtn.disabled = true;
      loginBtn.classList.add('opacity-70');
      setTimeout(function () {
        loginBtn.disabled = false;
        loginBtn.classList.remove('opacity-70');
        errorEl.className = 'text-success text-sm mt-3';
        errorEl.textContent = 'Muvaffaqiyatli kirish (demo). Sahifaga yo\'naltirilmoqda...';
      }, 800);
    });
  }
});
