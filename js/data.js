// Data produk (array of object)
const KATEGORI = ["Pakaian","Mandi","Makan","Mainan","Tidur","Jalan-jalan"];
const IKON_KAT = {"Pakaian":"👕","Mandi":"🛁","Makan":"🍼","Mainan":"🧸","Tidur":"🌙","Jalan-jalan":"🚼"};
const PRODUK = [
 {id:1,gambar:"img/produk-1.jpg",nama:"Setelan Piyama Katun Jepang",kategori:"Pakaian",harga:89000,ikon:"👚",warna:"#FFD166",usia:"0-12 bln",unggulan:true,deskripsi:"Katun combed lembut, tanpa kancing keras di punggung."},
 {id:2,gambar:"img/produk-2.jpg",nama:"Jumper Bayi Motif Awan",kategori:"Pakaian",harga:75000,ikon:"🧥",warna:"#9EE6C9",usia:"0-6 bln",unggulan:false,deskripsi:"Jumper kaki tertutup, hangat untuk malam hari."},
 {id:3,gambar:"img/produk-3.jpg",nama:"Sabun Mandi Bayi 2-in-1",kategori:"Mandi",harga:42000,ikon:"🧴",warna:"#FF8FA3",usia:"0+ bln",unggulan:true,deskripsi:"Sabun dan sampo tanpa pewangi, pH seimbang."},
 {id:4,gambar:"img/produk-4.jpg",nama:"Bak Mandi Lipat",kategori:"Mandi",harga:135000,ikon:"🛁",warna:"#DDEBFB",usia:"0-24 bln",unggulan:false,deskripsi:"Bak lipat dengan sumbat pembuang air."},
 {id:5,gambar:"img/produk-5.jpg",nama:"Botol Susu Anti Kolik 240ml",kategori:"Makan",harga:98000,ikon:"🍼",warna:"#FFD166",usia:"0+ bln",unggulan:true,deskripsi:"Dot silikon lembut dengan katup anti udara."},
 {id:6,gambar:"img/produk-6.jpg",nama:"Set Piring Makan Silikon",kategori:"Makan",harga:115000,ikon:"🥣",warna:"#9EE6C9",usia:"6+ bln",unggulan:false,deskripsi:"Alas hisap kuat, aman untuk MPASI."},
 {id:7,gambar:"img/produk-7.jpg",nama:"Boneka Beruang Rajut",kategori:"Mainan",harga:65000,ikon:"🧸",warna:"#FF8FA3",usia:"3+ bln",unggulan:true,deskripsi:"Rajutan halus, bisa dicuci mesin."},
 {id:8,gambar:"img/produk-8.jpg",nama:"Gigitan Bayi Bentuk Bintang",kategori:"Mainan",harga:35000,ikon:"⭐",warna:"#FFD166",usia:"3-12 bln",unggulan:false,deskripsi:"Silikon food grade, membantu masa tumbuh gigi."},
 {id:9,gambar:"img/produk-9.jpg",nama:"Bedong Muslin Isi 3",kategori:"Tidur",harga:120000,ikon:"🌙",warna:"#DDEBFB",usia:"0-6 bln",unggulan:false,deskripsi:"Muslin katun yang adem dan makin lembut tiap dicuci."},
 {id:10,gambar:"img/produk-10.jpg",nama:"Kelambu Bayi Portable",kategori:"Tidur",harga:155000,ikon:"🏕️",warna:"#9EE6C9",usia:"0-24 bln",unggulan:false,deskripsi:"Pasang cepat, melindungi dari nyamuk."},
 {id:11,gambar:"img/produk-11.jpg",nama:"Gendongan Hipseat",kategori:"Jalan-jalan",harga:285000,ikon:"🚼",warna:"#FF8FA3",usia:"6-36 bln",unggulan:false,deskripsi:"Sandaran pinggang empuk, beban terbagi merata."},
 {id:12,gambar:"img/produk-12.jpg",nama:"Tas Perlengkapan Bayi",kategori:"Jalan-jalan",harga:210000,ikon:"🎒",warna:"#FFD166",usia:"Semua usia",unggulan:false,deskripsi:"Banyak sekat, ada kantong termal untuk botol."}
];
// Kode promo (object)
const PROMO = {"BAYIBARU":{tipe:"persen",nilai:10,ket:"Diskon 10%"},"GRATISONGKIR":{tipe:"ongkir",nilai:0,ket:"Gratis ongkir"}};
