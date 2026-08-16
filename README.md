# 🛠️ Multi-Niche Service Business Website (High-Conversion & Modular)

Website bisnis jasa modern, futuristik, responsif, dan berkonversi tinggi yang dibangun dengan arsitektur **modular multi-niche**. Website ini dapat langsung digunakan untuk berbagai bidang jasa on-demand / teknisi panggilan seperti:

- 🚰 **Jasa Drain Cleaning / Pelancar Saluran Pipa Mampet** (Showcase Utama)
- ❄️ **Jasa Service AC & Pendingin**
- ⚡ **Jasa Teknisi Listrik & Instalasi MCB**
- 🛡️ **Jasa Pest Control & Anti Rayap**
- ✨ **Jasa Deep Cleaning & Cuci Sofa**
- 🔧 **Jasa Plumbing, Renovasi Rumah, Otomotif, dll.**

---

## ✨ Fitur Unggulan

1. **Live Niche Switcher (Demo Bar)**: Fitur pengujian langsung untuk mengubah branding, layanan, skema warna (*CSS variables*), paket harga, dan kalkulator ke niche bisnis lain hanya dengan 1-klik.
2. **Interactive Before & After Inspection Slider**: Slider interaktif (drag & touch) untuk membandingkan visual pipa tersumbat vs pipa bersih.
3. **Smart Cost Calculator & Estimator**: Kalkulator 3 langkah dengan perhitungan biaya *real-time* (IDR) dan formulasi pesan otomatis ke WhatsApp.
4. **Emergency Dispatch Status & Live Counter**: Status teknisi siaga dengan animasi pulse dan estimasi kedatangan 30–45 menit.
5. **Coverage Area Checker**: Fitur pencarian instan jangkauan armada teknisi di kota/kecamatan pelanggan.
6. **High-Conversion Trust Triggers**: Rating review 4.9/5, garansi resmi "Tidak Lancar, GRATIS", sertifikasi teknisi, dan testimoni pelanggan terverifikasi.
7. **Lead Capture Booking Modal**: Formulir pemesanan ringkas yang langsung terhubung ke WhatsApp bisnis.
8. **SEO & Local Business Ready**: Dilengkapi OpenGraph meta tags dan Google Schema JSON-LD (`HomeAndConstructionBusiness`).

---

## 📂 Struktur Proyek

```
.
├── index.html            # Halaman utama dengan struktur semantik & SEO Schema
├── .gitignore            # Filter file tidak terpakai
├── README.md             # Dokumentasi proyek
├── css/
│   └── style.css         # Styling CSS murni modern (Glassmorphism, CSS Custom Properties)
├── js/
│   ├── config.js         # Konfigurasi data & preset bisnis multi-niche terpusat
│   └── app.js            # Interaksi dinamis, kalkulator, slider & niche switcher
└── assets/
    └── images/           # Asset visual beresolusi tinggi (Teknisi, Hydro-jetting, Pipa)
```

---

## ⚙️ Cara Mengubah / Menambah Niche Bisnis

Seluruh data bisnis dikelola secara terpusat melalui file [`js/config.js`](./js/config.js).

Untuk mengubah niche default atau menambahkan niche baru:
```javascript
// Ganti default active niche:
let CURRENT_NICHE = "drain_cleaning"; // atau "ac_service", "electrical", "pest_control", "cleaning"
```

---

## 🚀 Menjalankan Secara Lokal

Buka file `index.html` langsung di browser, atau jalankan server lokal:

```bash
# Menggunakan Python
python -m http.server 3000

# Atau menggunakan Node (jika memiliki serve / live-server)
npx serve .
```

Buka di browser: `http://localhost:3000`

---

## 📄 Lisensi
MIT License - Bebas digunakan dan dimodifikasi untuk proyek komersial maupun personal.
