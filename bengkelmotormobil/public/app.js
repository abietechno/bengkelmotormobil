// Memuat data dari LocalStorage saat aplikasi dibuka
let antreanSync = JSON.parse(localStorage.getItem('antrean_sync')) || [];

function jalankanAwal() {
    updateTampilan();
}

// 1. Simpan Transaksi ke LocalStorage (Sat Set & Offline Ready)
function simpanTransaksi() {
    const plat = document.getElementById('plat').value;
    const item = document.getElementById('item').value;
    const total = document.getElementById('total').value;

    if (!plat || !item || !total) return alert('Mohon isi semua kolom!');

    const transaksiBaru = {
        id: Date.now(),
        plat,
        item,
        total: parseInt(total),
        waktu: new Date().toISOString()
    };

    // Masukkan ke antrean lokal
    antreanSync.push(transaksiBaru);
    localStorage.setItem('antrean_sync', JSON.stringify(antreanSync));

    // Reset Form
    document.getElementById('plat').value = '';
    document.getElementById('item').value = '';
    document.getElementById('total').value = '';

    updateTampilan();
}

// 2. Perbarui Angka Antrean dan Tabel di Layar
function updateTampilan() {
    document.getElementById('count-antrean').innerText = antreanSync.length;
    
    const daftar = document.getElementById('daftar-transaksi');
    daftar.innerHTML = antreanSync.map(t => `
        <li class="py-3 flex justify-between text-sm text-gray-600">
            <div><strong>${t.plat}</strong> - ${t.item}</div>
            <div class="font-semibold text-gray-900">Rp ${t.total.toLocaleString('id-ID')}</div>
        </li>
    `).join('');
}

// 3. Fungsi Sinkronisasi Data ke Backend Cloudflare Pages Functions
async function sinkronisasiKeCloud() {
    if (antreanSync.length === 0) return alert('Tidak ada data yang perlu disinkronkan.');

    try {
        const respon = await fetch('/api/transaksi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(antreanSync)
        });

        if (respon.ok) {
            alert('Sinkronisasi Berhasil! Data sudah aman di server.');
            // Kosongkan antrean lokal karena server sudah menerima
            antreanSync = [];
            localStorage.setItem('antrean_sync', JSON.stringify(antreanSync));
            updateTampilan();
        } else {
            alert('Gagal sinkronisasi ke server.');
        }
    } catch (error) {
        alert('Gagal terhubung ke server. Pastikan komputer terhubung internet atau server lokal menyala.');
    }
}

window.onload = jalankanAwal;