// 1. Data 8 Produk Toko ATK Nusantara
const daftarProduk = [
    {
        id: 1,
        nama: "Pulpen Gel 0.5mm",
        deskripsi: "Isi 12 pcs • Tinta Hitam",
        harga: 25000,
        kategori: "Alat Tulis",
        gambar: "images/Produk1.jpg"
    },
    {
        id: 2,
        nama: "Kertas HVS A4 80gsm",
        deskripsi: "1 Rim (500 Lembar)",
        harga: 52000,
        kategori: "Kertas & Buku",
        gambar: "images/Produk2.jpg"
    },
    {
        id: 3,
        nama: "Buku Tulis Kampus",
        deskripsi: "1 Pack Isi 10 Buku",
        harga: 45000,
        kategori: "Kertas & Buku",
        gambar: "images/Produk3.jpg"
    },
    {
        id: 4,
        nama: "Stapler Besi",
        deskripsi: "Gratis 1 Kotak Isi Staples",
        harga: 18000,
        kategori: "Perlengkapan Kantor",
        gambar: "images/Produk4.jpg"
    },
    {
        id: 5,
        nama: "Ordner Arsip Folio",
        deskripsi: "Tebal 7cm • Warna Hitam",
        harga: 28000,
        kategori: "Map & Ordner",
        gambar: "images/Produk5.jpg"
    },
    {
        id: 6,
        nama: "Tinta Printer",
        deskripsi: "Warna Hitam • Anti Luntur",
        harga: 85000,
        kategori: "Tinta Printer",
        gambar: "images/Produk6.jpg"
    },
    {
        id: 7,
        nama: "Gunting Kertas Stainless",
        deskripsi: "Ukuran 8 inch • Gagang Karet",
        harga: 14000,
        kategori: "Perlengkapan Kantor",
        gambar: "images/Produk7.jpg"
    },
    {
        id: 8,
        nama: "Pensil 2B Ujian",
        deskripsi: "Isi 12 pcs • Mudah Diraut",
        harga: 15000,
        kategori: "Alat Tulis",
        gambar: "images/Produk8.jpg"
    }
];

let keranjang = [];

function formatRupiah(harga) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(harga);
}

// Menampilkan Kartu Produk Modern
function tampilkanProduk(data = daftarProduk) {
    const wadahProduk = document.getElementById("daftar-produk");
    wadahProduk.innerHTML = "";

    if (data.length === 0) {
        wadahProduk.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    data.forEach(function (item) {
        wadahProduk.innerHTML += `
            <div class="produk">
                <div>
                    <img src="${item.gambar}" alt="${item.nama}">
                    <p class="tag-kategori">${item.kategori}</p>
                    <h3>${item.nama}</h3>
                    <p class="deskripsi">${item.deskripsi}</p>
                </div>
                <div>
                    <p class="harga">${formatRupiah(item.harga)}</p>
                    <button onclick="tambahKeranjang(${item.id})">+ Tambah ke Keranjang</button>
                </div>
            </div>
        `;
    });
}

// Pencarian & Filter Kategori
const inputCari = document.getElementById("input-cari");
const filterKategori = document.getElementById("filter-kategori");

function filterProduk() {
    const kataKunci = inputCari.value.toLowerCase();
    const kategoriDipilih = filterKategori.value;

    const hasilFilter = daftarProduk.filter(function (produk) {
        const cocokNama = produk.nama.toLowerCase().includes(kataKunci);
        const cocokKategori = kategoriDipilih === "semua" || produk.kategori === kategoriDipilih;
        return cocokNama && cocokKategori;
    });

    tampilkanProduk(hasilFilter);
}

// Keranjang Belanja
function tambahKeranjang(id) {
    const produk = daftarProduk.find(function (item) {
        return item.id === id;
    });

    const produkAda = keranjang.find(function (item) {
        return item.id === id;
    });

    if (produkAda) {
        produkAda.jumlah++;
    } else {
        keranjang.push({
            id: produk.id,
            nama: produk.nama,
            harga: produk.harga,
            jumlah: 1
        });
    }

    tampilkanKeranjang();
}

function tampilkanKeranjang() {
    const wadahKeranjang = document.getElementById("daftar-keranjang");
    wadahKeranjang.innerHTML = "";

    if (keranjang.length === 0) {
        wadahKeranjang.innerHTML = "Belum ada produk di keranjang.";
        hitungTotal();
        return;
    }

    keranjang.forEach(function (item) {
        const subtotal = item.harga * item.jumlah;
        wadahKeranjang.innerHTML += `
            <div class="item-keranjang">
                <div>
                    <strong>${item.nama}</strong><br>
                    <small>${formatRupiah(item.harga)} x ${item.jumlah} = <strong>${formatRupiah(subtotal)}</strong></small>
                </div>
                <div>
                    <button onclick="kurangiJumlah(${item.id})">-</button>
                    <button onclick="tambahKeranjang(${item.id})">+</button>
                    <button onclick="hapusKeranjang(${item.id})">Hapus</button>
                </div>
            </div>
            <hr>
        `;
    });

    hitungTotal();
}

function kurangiJumlah(id) {
    const produk = keranjang.find(function (item) {
        return item.id === id;
    });

    if (produk) {
        produk.jumlah--;
        if (produk.jumlah <= 0) {
            hapusKeranjang(id);
        } else {
            tampilkanKeranjang();
        }
    }
}

function hapusKeranjang(id) {
    keranjang = keranjang.filter(function (item) {
        return item.id !== id;
    });
    tampilkanKeranjang();
}

function hitungTotal() {
    let total = 0;
    keranjang.forEach(function (item) {
        total += item.harga * item.jumlah;
    });
    document.getElementById("total-belanja").textContent = formatRupiah(total);
}

inputCari.addEventListener("input", filterProduk);
filterKategori.addEventListener("change", filterProduk);

// Checkout & Validasi Form
const formCheckout = document.getElementById("form-checkout");

formCheckout.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama-pembeli").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const pembayaran = document.getElementById("pembayaran").value;
    const catatan = document.getElementById("catatan").value.trim();

    if (keranjang.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }
    if (nama === "") {
        alert("Nama lengkap harus diisi!");
        return;
    }
    if (!/^[0-9]{10,15}$/.test(telepon)) {
        alert("Nomor telepon harus terdiri dari 10-15 angka!");
        return;
    }
    if (alamat === "") {
        alert("Alamat pengiriman harus diisi!");
        return;
    }
    if (pembayaran === "") {
        alert("Silakan pilih metode pembayaran!");
        return;
    }

    tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan);
});

function tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan) {
    const wadahRingkasan = document.getElementById("isi-ringkasan");
    let daftarItem = "";
    let total = 0;

    keranjang.forEach(function (item) {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;
        daftarItem += `<p>${item.nama} (${item.jumlah} x ${formatRupiah(item.harga)}) = ${formatRupiah(subtotal)}</p>`;
    });

    wadahRingkasan.innerHTML = `
        <h3>Data Pembeli</h3>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Telepon:</strong> ${telepon}</p>
        <p><strong>Alamat:</strong> ${alamat}</p>
        <h3>Daftar Pesanan</h3>
        ${daftarItem}
        <h3>Total Pembayaran: ${formatRupiah(total)}</h3>
        <p><strong>Metode Pembayaran:</strong> ${pembayaran}</p>
        <p><strong>Catatan:</strong> ${catatan || "-"}</p>
        <button onclick="konfirmasiPesanan()">Konfirmasi Pesanan</button>
    `;

    document.getElementById("ringkasan-pesanan").style.display = "block";
}

function konfirmasiPesanan() {
    if (keranjang.length === 0) {
        alert("Keranjang belanja kosong!");
        return;
    }
    alert("Terima kasih! Pesanan Anda berhasil dibuat.");
    keranjang = [];
    tampilkanKeranjang();
    document.getElementById("ringkasan-pesanan").style.display = "none";
    document.getElementById("form-checkout").reset();
}

// Jalankan pertama kali
tampilkanProduk();
