// ====== UBAH DI SINI ======
const NOMOR_WA = "62895635747156"; // ganti dengan nomor WhatsApp kamu (format 62...)
// ==========================

const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const $ = (s) => document.querySelector(s);

function hitung() {
  const ukuran = document.querySelector('input[name="ukuran"]:checked');
  const harga = +ukuran.dataset.harga;
  const jumlah = +$("#jumlah").value;
  const total = harga * jumlah;
  $("#total").textContent = rp(total);
  const pesan = `Halo SURAI, saya mau pesan Sea Salt Spray ${ukuran.dataset.nama} x${jumlah} (${rp(total)}).`;
  $("#pesan").href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
}

document.querySelectorAll('input[name="ukuran"], #jumlah').forEach((el) => el.addEventListener("input", hitung));
hitung();
