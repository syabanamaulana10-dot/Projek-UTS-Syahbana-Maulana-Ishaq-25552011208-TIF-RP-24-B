const USERS_KEY = 'shaqCorpUsers';
const SESSION_KEY = 'shaqCorpSession';

function readUsers() {
  const savedUsers = localStorage.getItem(USERS_KEY);
  return savedUsers ? JSON.parse(savedUsers) : [];
}

function showMessage(element, message, type) {
  element.textContent = message;
  element.className = `form-message show ${type}`;
}

/* Proses daftar */

const registerForm = document.getElementById('registerForm');

if (registerForm) {
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = document.getElementById('registerMessage');
    const name = document.getElementById('registerName').value.trim();
    const email = document
      .getElementById('registerEmail')
      .value.trim()
      .toLowerCase();
    const division = document.getElementById('registerDivision').value;
    const password = document.getElementById('registerPassword').value;
    const users = readUsers();

    if (!name || !email || !division || !password) {
      showMessage(
        message,
        'Lengkapi semua kolom terlebih dahulu.',
        'error'
      );
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage(
        message,
        'Masukkan alamat email dengan format yang benar.',
        'error'
      );
    } else if (password.length < 6) {
      showMessage(
        message,
        'Kata sandi harus terdiri dari minimal 6 karakter.',
        'error'
      );
    } else if (users.some((user) => user.email === email)) {
      showMessage(
        message,
        'Email tersebut sudah terdaftar. Silakan login.',
        'error'
      );
    } else {
      users.push({
        name: name,
        email: email,
        division: division,
        password: password
      });

      localStorage.setItem(USERS_KEY, JSON.stringify(users));

      showMessage(
        message,
        'Pendaftaran berhasil. Mengalihkan ke halaman masuk...',
        'success'
      );

      window.setTimeout(() => {
        window.location.href = 'login.html';
      }, 900);
    }
  });
}

/* Proses masuk */

const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = document.getElementById('loginMessage');
    const email = document
      .getElementById('loginEmail')
      .value.trim()
      .toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const users = readUsers();
    const user = users.find((entry) => entry.email === email);

    // Validasi login memakai percabangan if sesuai instruksi tugas.
    if (!email || !password) {
      showMessage(
        message,
        'Masukkan email dan kata sandi.',
        'error'
      );
    } else if (user && user.password === password) {
      const session = {
        name: user.name,
        email: user.email,
        division: user.division
      };

      localStorage.setItem(SESSION_KEY, JSON.stringify(session));

      showMessage(
        message,
        'Login berhasil. Membuka menu utama...',
        'success'
      );

      window.setTimeout(() => {
        window.location.href = 'menu.html';
      }, 500);
    } else {
      showMessage(
        message,
        'Email atau kata sandi tidak sesuai. Periksa kembali atau daftar akun.',
        'error'
      );
    }
  });
}