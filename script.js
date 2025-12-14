// Credenciales de ejemplo (solo demo en cliente)
const CREDENTIALS = { user: 'admin', pass: '1234' };

const form = document.getElementById('loginForm');
const msg = document.getElementById('msg');
const welcome = document.getElementById('welcome');
const welcomeText = document.getElementById('welcomeText');
const logoutBtn = document.getElementById('logout');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const user = document.getElementById('user').value.trim();
  const pass = document.getElementById('pass').value;

  if (user === CREDENTIALS.user && pass === CREDENTIALS.pass) {
    // Inicio de sesión correcto
    form.classList.add('hidden');
    welcome.classList.remove('hidden');
    welcomeText.textContent = `Has iniciado sesión como ${user}.`;
    msg.textContent = '';
  } else {
    msg.textContent = 'Usuario o contraseña incorrectos';
    msg.classList.add('error');
  }
});

logoutBtn.addEventListener('click', () => {
  welcome.classList.add('hidden');
  form.classList.remove('hidden');
  form.reset();
  msg.textContent = '';
  msg.classList.remove('error');
});
