// ===== Fungsi bersama: keranjang, kartu produk, modal, toast =====
const visualProduk = p => p.gambar ? `<img src="${p.gambar}" alt="${p.nama}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${p.ikon}'))">` : p.ikon;
const KEY_CART = "mungil_cart";
const rupiah = n => "Rp" + n.toLocaleString("id-ID");
const cariProduk = id => PRODUK.find(p => p.id === id);

function ambilCart(){ try{ return JSON.parse(localStorage.getItem(KEY_CART)) || {}; }catch(e){ return {}; } }
function simpanCart(c){ localStorage.setItem(KEY_CART, JSON.stringify(c)); updateBadge(); }
function tambahKeCart(id){
  const c = ambilCart();
  c[id] = (c[id] || 0) + 1;
  simpanCart(c);
  toast(cariProduk(id).nama + " masuk keranjang");
}
function ubahQty(id, delta){
  const c = ambilCart();
  c[id] = (c[id] || 0) + delta;
  if (c[id] <= 0) delete c[id];
  simpanCart(c);
}
function hapusItem(id){ const c = ambilCart(); delete c[id]; simpanCart(c); }
function jumlahItem(){
  let total = 0;
  for (const id in ambilCart()) total += ambilCart()[id];
  return total;
}
function updateBadge(){ document.querySelectorAll(".badge").forEach(b => b.textContent = jumlahItem()); }

function kartuProduk(p){
  return `<article class="kartu produk">
    <div class="gbr" style="background:${p.warna}" >${visualProduk(p)}</div>
    <h3>${p.nama}</h3><small>${p.kategori} &bull; usia ${p.usia}</small>
    <span class="harga">${rupiah(p.harga)}</span>
    <div class="aksi">
      <button class="btn kecil btn-add" data-id="${p.id}">Tambah</button>
      <button class="btn kecil polos btn-detail" data-id="${p.id}">Detail</button>
    </div></article>`;
}

// ===== jQuery: toast, modal detail produk (fitur jQuery) =====
function toast(pesan){ $("#toast").stop(true,true).text(pesan).fadeIn(150).delay(1600).fadeOut(300); }

$(function(){
  $("body").append('<div id="toast" role="status"></div><div id="modal" role="dialog" aria-modal="true"><div class="kartu"><button class="btn kecil polos" id="tutup">Tutup</button><div id="isiModal"></div></div></div>');
  updateBadge();
  // event delegation: tombol dibuat dinamis oleh JS
  $(document).on("click", ".btn-add", function(){ tambahKeCart(Number($(this).data("id"))); });
  $(document).on("click", ".btn-detail", function(){
    const p = cariProduk(Number($(this).data("id")));
    $("#isiModal").html(`<div class="gbr" style="background:${p.warna}">${visualProduk(p)}</div><h3>${p.nama}</h3>
      <p>${p.deskripsi}</p><p><small>Kategori ${p.kategori}, cocok untuk usia ${p.usia}</small></p>
      <p class="harga">${rupiah(p.harga)}</p><button class="btn btn-add" data-id="${p.id}">Tambah ke keranjang</button>`);
    $("#modal").css("display","grid").hide().fadeIn(200);
  });
  $(document).on("click", "#tutup, #modal", function(e){ if (e.target === this) $("#modal").fadeOut(150); });
  $(document).on("keydown", e => { if (e.key === "Escape") $("#modal").fadeOut(150); });
});
