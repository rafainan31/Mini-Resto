// app.js
// Array menyimpan daftar menu
let daftarMenu = [];

// Array menyimpan daftar pesanan
let daftarPesanan = [];

// Ambil elemen DOM yang kita perlukan
const formMenu = document.getElementById('formMenu');
const inputNama = document.getElementById('nama');
const inputHarga = document.getElementById('harga');
const inputDeskripsi = document.getElementById('deskripsi');
const inputFoto = document.getElementById('foto');
const menuList = document.getElementById('menuList');
const orderList = document.getElementById('orderList');
const totalHarga = document.getElementById('totalHarga');

// Tangani submit form & buat object makanan
formMenu.addEventListener('submit', function(e) {
  e.preventDefault(); // agar halaman tidak reload
  const nama = inputNama.value.trim();
  const harga = parseInt(inputHarga.value);
  const deskripsi = inputDeskripsi.value.trim();
  const foto = inputFoto.value.trim() || 'https://via.placeholder.com/400x300?text=No+Image';
  
  // Validasi sederhana (sambil mengajarkan defensive coding)
  if (!nama || isNaN(harga) || harga <= 0) {
    alert('Nama dan harga harus diisi dengan benar!');
    return;
  }
  
  // Buat object makanan
  const makanan = {
    id: Date.now(), // id sederhana
    nama,
    harga,
    deskripsi,
    foto
  };
  
  // Tambahkan ke array
  daftarMenu.push(makanan);
  
  // Reset form
  formMenu.reset();
  
  // Panggil fungsi renderMenu
  renderMenu();
});

// Fungsi renderMenu
function renderMenu() {
  menuList.innerHTML = ''; // kosongkan dahulu
  daftarMenu.forEach(makanan => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow overflow-hidden flex flex-col';
    card.innerHTML = `
      <img src="${makanan.foto}" alt="${makanan.nama}" class="h-40 w-full object-cover">
      <div class="p-3 flex-1">
        <h3 class="font-semibold text-lg">${makanan.nama}</h3>
        <p class="text-sm text-gray-500">${makanan.deskripsi || '-'}</p>
        <p class="font-bold text-blue-600 mt-2">Rp ${makanan.harga.toLocaleString()}</p>
      </div>
      <button class="bg-green-500 text-white py-2 hover:bg-green-600">Tambah ke Pesanan</button>
    `;
    
    // Hubungkan tombol “Tambah ke Pesanan”
    const btn = card.querySelector('button');
    btn.addEventListener('click', () => tambahPesanan(makanan));
    
    menuList.appendChild(card);
  });
}

// Fungsi tambahPesanan
function tambahPesanan(makanan) {
  // cek apakah sudah ada di daftarPesanan (berdasarkan id)
  const found = daftarPesanan.find(item => item.id === makanan.id);
  if (found) {
    found.jumlah += 1;
  } else {
    // kita buat salinan object dan tambahkan properti jumlah
    daftarPesanan.push({ ...makanan, jumlah: 1 });
  }
  renderPesanan();
}

// Fungsi renderPesanan
function renderPesanan() {
  orderList.innerHTML = '';
  let total = 0;
  daftarPesanan.forEach(item => {
    const li = document.createElement('li');
    li.className = 'flex justify-between items-center py-2';
    li.innerHTML = `
      <div>
        <p class="font-semibold">${item.nama}</p>
        <p class="text-sm text-gray-500">Rp ${item.harga.toLocaleString()} × ${item.jumlah}</p>
      </div>
      <div class="flex gap-2">
        <button class="bg-yellow-500 text-white px-2 rounded decrease">-</button>
        <button class="bg-yellow-500 text-white px-2 rounded increase">+</button>
        <button class="bg-red-500 text-white px-2 rounded delete">Hapus</button>
      </div>
    `;
    
    // tombol hapus
    li.querySelector('.delete').addEventListener('click', () => hapusPesanan(item.id));
    
    // tombol tambah/kurang jumlah
    li.querySelector('.increase').addEventListener('click', () => ubahJumlah(item.id, 1));
    li.querySelector('.decrease').addEventListener('click', () => ubahJumlah(item.id, -1));
    
    total += item.harga * item.jumlah;
    orderList.appendChild(li);
  });
  totalHarga.textContent = `Total: Rp ${total.toLocaleString()}`;
}

// Fungsi hapusPesanan
function hapusPesanan(id) {
  daftarPesanan = daftarPesanan.filter(item => item.id !== id);
  renderPesanan();
}

// Fungsi ubahJumlah
function ubahJumlah(id, delta) {
  const item = daftarPesanan.find(i => i.id === id);
  if (!item) return;
  item.jumlah += delta;
  if (item.jumlah <= 0) {
    // jika jumlah 0 atau kurang, hapus item
    hapusPesanan(id);
  } else {
    renderPesanan();
  }
}