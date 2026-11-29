const SESSION_KEY = 'shaqCorpSession';
const savedSession = localStorage.getItem(SESSION_KEY);

if (!savedSession) {
  // Jika belum masuk, kembalikan ke halaman login.
  window.location.replace('login.html');
} else {
  const employee = JSON.parse(savedSession);

  document.getElementById('employeeName').textContent = employee.name;
  document.getElementById('employeeDivision').textContent =
    `Divisi ${employee.division}`;
}

document.getElementById('logoutButton').addEventListener('click', () => {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'login.html';
});