// ===== Beranda (unggulan + kategori) & Katalog (cari, filter, urut) =====
const filter = { kategori: "Semua", kata: "", urut: "default" };

function tampilkanKatalog(){
  const wadah = document.getElementById("daftarProduk");
  let hasil = PRODUK.filter(p => {
    const cocokKat = filter.kategori === "Semua" || p.kategori === filter.kategori;
    const cocokKata = p.nama.toLowerCase().includes(filter.kata.toLowerCase());
    return cocokKat && cocokKata;
  });
  if (filter.urut === "murah") hasil.sort((a,b) => a.harga - b.harga);
  else if (filter.urut === "mahal") hasil.sort((a,b) => b.harga - a.harga);
  else if (filter.urut === "nama") hasil.sort((a,b) => a.nama.localeCompare(b.nama));

  if (hasil.length === 0){ wadah.innerHTML = '<p class="kartu kosong">Belum ada produk yang cocok. Coba kata kunci atau kategori lain.</p>'; return; }
  let html = "";
  for (const p of hasil) html += kartuProduk(p);   // looping
  wadah.innerHTML = html;
  document.getElementById("jumlahHasil").textContent = hasil.length + " produk";
}

document.addEventListener("DOMContentLoaded", () => {
  // Beranda
  const unggulan = document.getElementById("unggulan");
  if (unggulan) unggulan.innerHTML = PRODUK.filter(p => p.unggulan).map(kartuProduk).join("");
  const kat = document.getElementById("kategoriHome");
  if (kat) kat.innerHTML = KATEGORI.map(k => `<a class="kartu" href="produk.html?kategori=${encodeURIComponent(k)}"><b>${IKON_KAT[k]}</b>${k}</a>`).join("");

  // Katalog
  const wadah = document.getElementById("daftarProduk");
  if (!wadah) return;
  const chips = document.getElementById("chips");
  ["Semua", ...KATEGORI].forEach(k => {
    const b = document.createElement("button");
    b.className = "chip"; b.textContent = k; b.type = "button";
    b.addEventListener("click", () => {
      filter.kategori = k;
      chips.querySelectorAll(".chip").forEach(c => c.classList.toggle("aktif", c.textContent === k));
      tampilkanKatalog();
    });
    chips.appendChild(b);
  });
  const dariUrl = new URLSearchParams(location.search).get("kategori");
  if (dariUrl && KATEGORI.includes(dariUrl)) filter.kategori = dariUrl;
  chips.querySelectorAll(".chip").forEach(c => c.classList.toggle("aktif", c.textContent === filter.kategori));
  document.getElementById("cari").addEventListener("input", e => { filter.kata = e.target.value; tampilkanKatalog(); });
  document.getElementById("urut").addEventListener("change", e => { filter.urut = e.target.value; tampilkanKatalog(); });
  tampilkanKatalog();
});
