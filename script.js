const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const startDate = document.getElementById('startDate');
const endDate = document.getElementById('endDate');
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
startDate.min = localDate;
endDate.min = localDate;
startDate.addEventListener('change', () => {
  endDate.min = startDate.value || localDate;
  if (endDate.value && endDate.value < startDate.value) endDate.value = startDate.value;
});

const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');
bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  const pickup = document.getElementById('pickup').value.trim();
  const start = startDate.value;
  const end = endDate.value;
  if (!pickup || !start || !end) {
    bookingMessage.textContent = 'Lengkapi lokasi dan tanggal perjalanan terlebih dahulu.';
    return;
  }
  if (end < start) {
    bookingMessage.textContent = 'Tanggal selesai tidak boleh sebelum tanggal mulai.';
    return;
  }
  bookingMessage.textContent = `Pencarian siap! Lokasi: ${pickup} · ${start} sampai ${end}. Pilih mobil di bawah untuk melanjutkan.`;
  document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('.book-car').forEach(button => {
  button.addEventListener('click', () => {
    const car = button.dataset.car;
    const pickup = document.getElementById('pickup').value.trim();
    const start = startDate.value;
    const end = endDate.value;
    const message = `Halo DriveGo, saya ingin bertanya tentang rental ${car}.${pickup ? ` Lokasi penjemputan: ${pickup}.` : ''}${start ? ` Tanggal mulai: ${start}.` : ''}${end ? ` Tanggal selesai: ${end}.` : ''}`;
    const whatsappNumber = '6289674203714'; // Ganti dengan nomor WhatsApp rental kamu
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
});

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('newsletterMessage').textContent = 'Terima kasih! Form demo berhasil diisi.';
  event.target.reset();
});
document.getElementById('year').textContent = new Date().getFullYear();
