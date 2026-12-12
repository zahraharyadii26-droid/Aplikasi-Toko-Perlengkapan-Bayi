// ===== Keranjang, promo (jQuery), checkout + validasi, riwayat =====
const KEY_ORDER = "mungil_orders", KEY_PROMO = "mungil_promo";
const ONGKIR = 15000, GRATIS_DI_ATAS = 300000;

function hitung(){
  const cart = ambilCart();
  let subtotal = 0;
  for (const id in cart) subtotal += cariProduk(Number(id)).harga * cart[id];
  const kode = localStorage.getItem(KEY_PROMO);
  const promo = PROMO[kode];
  let diskon = 0, ongkir = (subtotal === 0 || subtotal >= GRATIS_DI_ATAS) ? 0 : ONGKIR;
  if (promo){
    if (promo.tipe === "persen") diskon = Math.round(subtotal * promo.nilai / 100);
    else if (promo.tipe === "ongkir") ongkir = 0;
  }
  return { subtotal, diskon, ongkir, total: subtotal - diskon + ongkir, kode: promo ? kode : null };
}

function tampilkanKeranjang(){
  const cart = ambilCart(), ids = Object.keys(cart);
  const daftar = document.getElementById("daftarKeranjang");
  if (ids.length === 0){
    daftar.innerHTML = '<p class="kartu kosong">Keranjang masih kosong. <a href="produk.html">Pilih perlengkapan dulu</a>.</p>';
  } else {
    daftar.innerHTML = ids.map(id => {
      const p = cariProduk(Number(id));
      return `<div class="kartu item">
        <div class="gbr" style="background:${p.warna}">${visualProduk(p)}</div>
        <div><strong>${p.nama}</strong><div>${rupiah(p.harga)}</div>
          <div class="qty"><button data-aksi="kurang" data-id="${id}" aria-label="Kurangi">-</button><span>${cart[id]}</span><button data-aksi="tambah" data-id="${id}" aria-label="Tambah">+</button></div></div>
        <div style="text-align:right"><div class="harga">${rupiah(p.harga * cart[id])}</div><button class="btn kecil polos" data-aksi="hapus" data-id="${id}">Hapus</button></div></div>`;
    }).join("");
  }
  const h = hitung();
  document.getElementById("rSubtotal").textContent = rupiah(h.subtotal);
  document.getElementById("rDiskon").textContent = "-" + rupiah(h.diskon);
  document.getElementById("rOngkir").textContent = h.ongkir === 0 ? "Gratis" : rupiah(h.ongkir);
  document.getElementById("rTotal").textContent = rupiah(h.total);
}

function tampilkanRiwayat(){
  const orders = JSON.parse(localStorage.getItem(KEY_ORDER)) || [];
  const el = document.getElementById("riwayat");
  if (orders.length === 0){ el.innerHTML = '<p class="kartu kosong">Belum ada pesanan. Pesanan yang kamu buat akan muncul di sini.</p>'; return; }
  el.innerHTML = orders.slice().reverse().map(o => `<div class="kartu riwayat"><strong>${o.kode}</strong> &bull; ${o.tanggal}<br>
    ${o.item.map(i => i.nama + " x" + i.qty).join(", ")}<br>Untuk ${o.nama} (${o.kurir}, ${o.bayar}) &bull; <strong>${rupiah(o.total)}</strong></div>`).join("");
}

// validasi: tiap aturan berupa fungsi, disimpan dalam object
const aturan = {
  nama:   v => v.trim().length >= 3 ? "" : "Nama minimal 3 huruf.",
  hp:     v => /^08\d{8,11}$/.test(v.trim()) ? "" : "Nomor HP harus diawali 08 dan 10-13 digit.",
  alamat: v => v.trim().length >= 15 ? "" : "Alamat minimal 15 karakter (jalan, RT/RW, kota).",
  kurir:  v => v ? "" : "Pilih kurir pengiriman."
};
function cekField(nama){
  const el = document.getElementById(nama);
  const pesan = aturan[nama](el.value);
  el.classList.toggle("salah", pesan !== "");
  document.getElementById("err-" + nama).textContent = pesan;
  return pesan === "";
}

document.addEventListener("DOMContentLoaded", () => {
  tampilkanKeranjang(); tampilkanRiwayat();

  document.getElementById("daftarKeranjang").addEventListener("click", e => {
    const b = e.target.closest("button[data-aksi]"); if (!b) return;
    const id = Number(b.dataset.id);
    if (b.dataset.aksi === "tambah") ubahQty(id, 1);
    else if (b.dataset.aksi === "kurang") ubahQty(id, -1);
    else hapusItem(id);
    tampilkanKeranjang();
  });

  Object.keys(aturan).forEach(n => document.getElementById(n).addEventListener("blur", () => cekField(n)));

  // jQuery: kode promo
  $("#formPromo").on("submit", function(e){
    e.preventDefault();
    const kode = $("#kodePromo").val().trim().toUpperCase();
    const $p = $("#pesanPromo");
    if (PROMO[kode]){ localStorage.setItem(KEY_PROMO, kode); $p.text("Kode dipakai: " + PROMO[kode].ket).css("color","#0B7A4B"); }
    else { localStorage.removeItem(KEY_PROMO); $p.text("Kode tidak ditemukan. Coba BAYIBARU atau GRATISONGKIR.").css("color","#B3123A"); }
    $p.slideDown(200); tampilkanKeranjang();
  });

  document.getElementById("formPesan").addEventListener("submit", e => {
    e.preventDefault();
    if (Object.keys(ambilCart()).length === 0){ toast("Keranjang masih kosong"); return; }
    let valid = true;
    for (const n in aturan) if (!cekField(n)) valid = false;   // looping validasi
    if (!valid){ toast("Periksa kembali data yang merah"); return; }
    const h = hitung(), cart = ambilCart();
    const order = {
      kode: "MNG-" + Date.now().toString().slice(-6),
      tanggal: new Date().toLocaleDateString("id-ID", {day:"numeric", month:"long", year:"numeric"}),
      nama: document.getElementById("nama").value.trim(),
      kurir: document.getElementById("kurir").value,
      bayar: document.querySelector('input[name="bayar"]:checked').value,
      item: Object.keys(cart).map(id => ({ nama: cariProduk(Number(id)).nama, qty: cart[id] })),
      total: h.total
    };
    const orders = JSON.parse(localStorage.getItem(KEY_ORDER)) || [];
    orders.push(order);
    localStorage.setItem(KEY_ORDER, JSON.stringify(orders));
    simpanCart({}); localStorage.removeItem(KEY_PROMO);
    e.target.reset(); tampilkanKeranjang(); tampilkanRiwayat();
    toast("Pesanan " + order.kode + " berhasil dibuat");
    document.getElementById("riwayat").scrollIntoView({behavior:"smooth"});
  });
});
