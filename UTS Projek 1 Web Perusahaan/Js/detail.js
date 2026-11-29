const query = new URLSearchParams(window.location.search);
// Jika halaman dibuka langsung tanpa parameter, tampilkan contoh informasi.
const requestedId = query.get('id') || 'town-hall';
const info = window.companyInformation[requestedId];
const title = document.getElementById('detailTitle');
const category = document.getElementById('detailCategory');
const date = document.getElementById('detailDate');
const body = document.getElementById('detailBody');
const image = document.getElementById('detailImage');

if (info) {
  document.title = `${info.title} | Shaq's Corp`;
  title.textContent = info.title;
  category.textContent = info.category;
  date.textContent = info.date;
  if (info.image) {
    image.src = info.image;
    image.alt = `Gambar untuk ${info.title}`;
    image.hidden = false;
    image.addEventListener('error', () => { image.hidden = true; }, { once: true });
  }
  info.paragraphs.forEach((paragraph) => {
    const element = document.createElement('p');
    element.textContent = paragraph;
    body.appendChild(element);
  });
} else {
  category.textContent = 'INFORMASI TIDAK DITEMUKAN';
  title.textContent = 'Informasi belum tersedia';
  date.textContent = '';
  body.textContent = 'Silakan kembali ke beranda dan pilih informasi yang tersedia.';
}
