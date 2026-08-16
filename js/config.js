/**
 * MODULAR BUSINESS CONFIGURATION SYSTEM
 * This file powers the entire website. Switching the active preset or updating any property
 * will automatically re-render the branding, copy, pricing, calculator, services, and color themes.
 */

const BUSINESS_CONFIGS = {
  drain_cleaning: {
    id: "drain_cleaning",
    nicheName: "Drain Cleaning & Pipa Mampet",
    badge: "Solusi Pipa Mampet #1 Bergaransi",
    brandName: "DRAINPRO",
    brandHighlight: "MAX",
    tagline: "Spesialis Pelancaran Saluran Pipa Mampet Tanpa Bongkar Keramik",
    phone: "0812-8899-7711",
    whatsapp: "6281288997711",
    email: "darurat@drainpromax.id",
    address: "Jl. TB Simatupang No. 88, Jakarta Selatan (Cabang di Seluruh Jabodetabek & Kota Besar)",
    operatingHours: "24 Jam Setiap Hari (Termasuk Hari Libur & Tanggal Merah)",
    rating: "4.9",
    reviewCount: "1,420+",
    completedJobs: "12,850+",
    arrivalEstimate: "30 - 45 Menit",
    warrantyDays: "30 - 90 Hari",
    
    // Theme Colors
    theme: {
      primary: "#0ea5e9", // Electric cyan blue
      primaryDark: "#0284c7",
      primaryLight: "#38bdf8",
      primaryGlow: "rgba(14, 165, 233, 0.35)",
      secondary: "#0f172a", // Deep slate
      accent: "#10b981", // Success green
      accentGlow: "rgba(16, 185, 129, 0.3)",
      bgDark: "#090d16",
      bgCard: "#111827",
      bgGlass: "rgba(17, 24, 39, 0.75)",
      textPrimary: "#f8fafc",
      textMuted: "#94a3b8"
    },

    hero: {
      statusText: "⚡ 18 Teknisi Siaga di Area Anda — Siap Tiba dlm 30-45 Menit",
      titlePrefix: "Saluran Pipa Mampet?",
      titleHighlight: "Tuntas Total Tanpa Bongkar",
      titleSuffix: "Bergaransi Resmi!",
      description: "Atasi wastafel, toilet WC, bak kontrol, talang, & pipa pembuangan meluap dalam hitungan menit menggunakan teknologi Hydro-Jetting 350 Bar & Spiral Rigid Machine. Tidak lancar, GRATIS!",
      ctaPrimary: "Panggil Teknisi Darurat (24 Jam)",
      ctaSecondary: "Hitung Biaya Saluran (Gratis)",
      heroImage: "assets/images/hero_drain.jpg",
      floatingCard: {
        title: "Garansi Aliran Lancar",
        subtitle: "100% No Clog Guarantee",
        value: "90 Hari Garansi"
      }
    },

    trustPoints: [
      { icon: "shield-check", title: "Garansi Tertulis", desc: "Jaminan hingga 90 hari jika mampet kembali" },
      { icon: "clock-bolt", title: "Respon 45 Menit", desc: "Teknisi langsung meluncur ke lokasi Anda" },
      { icon: "wrench-hammer", title: "Tanpa Bongkar", desc: "Metode canggih, lantai keramik tetap utuh & rapi" },
      { icon: "badge-percent", title: "Harga Transparan", desc: "Estimasi jelas di awal tanpa biaya siluman" }
    ],

    painPoints: {
      title: "Jangan Biarkan Saluran Mampet Menjadi Bencana Rumah Tangga!",
      subtitle: "Penundaan berjam-jam bisa merusak struktur lantai, memicu bau busuk racun gas metana, dan mengundang bakteri berbahaya.",
      items: [
        {
          icon: "alert-triangle",
          title: "Air Limbah Kotor Meluap",
          desc: "Bakteri E. coli dan kuman penyakit menyebar ke lantai dapur serta kamar mandi keluarga Anda."
        },
        {
          icon: "wind-ban",
          title: "Bau Busuk Menyengat",
          desc: "Gas perangkap pipa naik ke dalam rumah, mengganggu kenyamanan dan pernapasan anak-anak."
        },
        {
          icon: "flame-damage",
          title: "Bahaya Bahan Kimia Keras",
          desc: "Soda api murahan justru merusak pipa PVC hingga meleleh atau pecah di dalam dinding/lantai."
        },
        {
          icon: "wallet-down",
          title: "Biaya Bongkar Jutaan Rupiah",
          desc: "Metode konvensional mengharuskan bongkar keramik mahal. Solusi kami menghemat biaya hingga 80%."
        }
      ]
    },

    comparison: {
      title: "Lihat Hasil Nyata Inspeksi CCTV Pipa Kami",
      subtitle: "Geser slider ke kiri dan kanan untuk membandingkan kondisi pipa sebelum & sesudah dibersihkan.",
      beforeLabel: "Sebelum: Kerak Lemak & Kotoran Padat",
      afterLabel: "Sesudah: Bersih Total Mengalir Sempurna",
      beforeImage: "assets/images/pipe_before.jpg",
      afterImage: "assets/images/pipe_after.jpg",
      techSpecs: [
        "Metode: Hydro-Jetting Rotatif 350 Bar",
        "Pembersihan Lemak Keras: 100% Bersih",
        "Waktu Pengerjaan: Rata-rata 45 Menit",
        "Keutuhan Pipa: 100% Aman & Terawat"
      ]
    },

    services: [
      {
        id: "wastafel_dapur",
        name: "Pelancaran Wastafel Dapur (Kitchen Sink)",
        tag: "Paling Populer",
        desc: "Mengikis endapan lemak minyak beku, sisa makanan, dan lendir yang menyumbat jalur pembuangan dapur.",
        priceStart: "Rp 350.000",
        timeEst: "30 - 45 Menit",
        features: ["Spiral Machine Otomatis", "Pembersihan P-Trap", "Garansi 30 Hari", "Uji Aliran Maksimal"]
      },
      {
        id: "toilet_wc",
        name: "Pelancaran Toilet & Kloset Duduk / Jongkok",
        tag: "Darurat 24 Jam",
        desc: "Ekstraksi sumbatan tisu, pembalut, mainan anak, atau kerak urin tanpa perlu mengangkat pot kloset.",
        priceStart: "Rp 400.000",
        timeEst: "40 - 60 Menit",
        features: ["Rigid Auger Khusus WC", "Desinfeksi Anti Bakteri", "Tanpa Merusak Seal Kloset", "Garansi Tuntas"]
      },
      {
        id: "kamar_mandi_floor_drain",
        name: "Pembersihan Floor Drain Kamar Mandi",
        tag: "Rambut & Sabun",
        desc: "Mengangkat gumpalan rambut yang memadat dengan busa sabun dan kerak lumut di saluran kamar mandi.",
        priceStart: "Rp 350.000",
        timeEst: "30 - 45 Menit",
        features: ["Pembersihan Jalur Pipa Penuh", "Penghilang Bau Saluran", "Garansi Resmi", "Teknisi Berpengalaman"]
      },
      {
        id: "hydro_jetting_heavy",
        name: "Hydro-Jetting High-Pressure (Pipa Utama & Resto)",
        tag: "Teknologi Canggih",
        desc: "Penyemprotan air bertekanan super tinggi 350 Bar untuk menghancurkan kerak lemak batu di restoran & ruko.",
        priceStart: "Rp 750.000",
        timeEst: "60 - 90 Menit",
        features: ["Nozzle Rotasi Baja Jerman", "Hancurkan Kerak Batu Lemak", "Jarak Tembus Hingga 50 Meter", "Garansi Hingga 90 Hari"]
      },
      {
        id: "bak_kontrol_talang",
        name: "Pelancaran Bak Kontrol & Talang Hujan",
        tag: "Cegah Banjir",
        desc: "Membersihkan endapan pasir, daun kering, dan lumpur yang menyumbat talang atap dan bak kontrol luar.",
        priceStart: "Rp 450.000",
        timeEst: "45 - 75 Menit",
        features: ["Pembersihan Endapan Tanah", "Cek Kemiringan Pipa", "Pencegahan Genangan Nyamuk", "Garansi 30 Hari"]
      },
      {
        id: "cctv_pipe_inspection",
        name: "Deteksi CCTV Kamera Pipa Saluran Digital",
        tag: "Diagnosa Akurat",
        desc: "Kamera mikro anti-air resolusi HD dengan display digital untuk melihat titik retak, akar pohon, atau sumbatan.",
        priceStart: "Rp 500.000",
        timeEst: "30 - 45 Menit",
        features: ["Kamera HD 360 Derajat", "Rekaman Video Hasil Cek", "Deteksi Kedalaman & Titik Akurat", "Konsultasi Teknis Gratis"]
      }
    ],

    calculator: {
      title: "Kalkulator Estimasi Biaya Saluran (Transparan)",
      subtitle: "Dapatkan estimasi biaya instan dalam 3 langkah mudah. Tanpa biaya tersembunyi!",
      step1Title: "1. Pilih Titik Saluran yang Bermasalah:",
      step1Options: [
        { id: "wastafel", name: "Wastafel Dapur / Cuci Piring", basePrice: 350000, icon: "utensils" },
        { id: "toilet", name: "Kloset WC / Toilet Duduk-Jongkok", basePrice: 400000, icon: "toilet" },
        { id: "floordrain", name: "Floor Drain Kamar Mandi / Bathtub", basePrice: 350000, icon: "shower" },
        { id: "talang", name: "Talang Air Hujan / Pipa Luar", basePrice: 450000, icon: "cloud-rain" },
        { id: "pipautama", name: "Pipa Utama Rumah / Restoran / Ruko", basePrice: 650000, icon: "network" }
      ],
      step2Title: "2. Pilih Tipe Properti & Tingkat Kerumitan:",
      step2Options: [
        { id: "rumah_standar", name: "Rumah Tinggal 1 Lantai", multiplier: 1.0 },
        { id: "rumah_tingkat", name: "Rumah 2-3 Lantai / Ruko", multiplier: 1.15 },
        { id: "apartemen", name: "Apartemen / Gedung Bertingkat", multiplier: 1.2 },
        { id: "restoran", name: "Restoran / Cafe / Usaha F&B (Lemak Berat)", multiplier: 1.35 }
      ],
      step3Title: "3. Pilih Tingkat Urgensi:",
      step3Options: [
        { id: "reguler", name: "Jadwalkan Hari Ini / Besok (Standar)", extra: 0, tag: "Hemat" },
        { id: "darurat", name: "Darurat Cepat (Teknisi Meluncur < 45 Menit)", extra: 50000, tag: "Prioritas" },
        { id: "malam", name: "Layanan Malam Hari (21:00 - 06:00)", extra: 100000, tag: "24 Jam" }
      ]
    },

    workflow: [
      {
        step: "01",
        title: "Konsultasi & Estimasi Instan",
        desc: "Kirim pesan WA atau telepon. CS kami memandu diagnosa awal dan memberikan estimasi harga pasti."
      },
      {
        step: "02",
        title: "Teknisi Tiba 45 Menit",
        desc: "Teknisi berseragam lengkap datang membawa peralatan mutakhir (Mesin Spiral & Hydro-Jetting)."
      },
      {
        step: "03",
        title: "Pembersihan Cepat Tanpa Bongkar",
        desc: "Eksekusi pelancaran pipa secara higienis, rapi, aman, dan tanpa merusak keramik rumah Anda."
      },
      {
        step: "04",
        title: "Uji Aliran & Garansi Resmi",
        desc: "Tes debit aliran air disaksikan oleh Anda. Setelah tuntas 100%, Anda menerima nota garansi resmi."
      }
    ],

    pricingPackages: [
      {
        name: "Paket Residential Ringan",
        badge: "Wastafel / Kamar Mandi",
        price: "Rp 350.000",
        period: "per titik saluran",
        popular: false,
        desc: "Cocok untuk sumbatan standar pada rumah tinggal dan apartemen.",
        features: [
          "Pelancaran Saluran Spiral Machine",
          "Panjang jangkauan hingga 15 meter",
          "Gratis pembersihan P-Trap saringan",
          "Garansi Aliran 30 Hari",
          "Teknisi Tiba dalam 45 Menit",
          "Tidak lancar, Tidak perlu bayar!"
        ],
        cta: "Pilih Paket Ringan"
      },
      {
        name: "Paket Tuntas Hydro-Jetting Pro",
        badge: "Paling Direkomendasikan",
        price: "Rp 750.000",
        period: "paket komplit tuntas",
        popular: true,
        desc: "Pembersihan total kerak lemak membandel untuk rumah mewah & restoran.",
        features: [
          "Mesin Hydro-Jetting 350 Bar Tekanan Tinggi",
          "Rontokkan 100% kerak minyak batu",
          "Jangkauan pipa hingga 35-50 meter",
          "Garansi Resmi 60 - 90 Hari",
          "Gratis Inspeksi Video CCTV Pipa",
          "Disinfeksi & Penghilang Bau Saluran",
          "Bisa untuk Pipa Utama & Ruko"
        ],
        cta: "Pilih Paket Hydro-Jetting"
      },
      {
        name: "Paket Komersial & Resto",
        badge: "Bisnis F&B & Gedung",
        price: "Rp 1.450.000",
        period: "perawatan komprehensif",
        popular: false,
        desc: "Khusus cafe, resto, ruko, kantor & pabrik dengan volume limbah tinggi.",
        features: [
          "Hydro-Jetting + Spiral Heavy Duty",
          "Pembersihan Grease Trap & Bak Kontrol",
          "Inspeksi CCTV sebelum & sesudah pengerjaan",
          "Garansi 90 Hari + Laporan Resmi",
          "Jadwal fleksibel (bisa malam setelah resto tutup)",
          "Invoice resmi & faktur perusahaan"
        ],
        cta: "Pilih Paket Komersial"
      }
    ],

    coverageCities: [
      "Jakarta Selatan", "Jakarta Barat", "Jakarta Timur", "Jakarta Pusat", "Jakarta Utara",
      "Tangerang Kota", "Tangerang Selatan (BSD, Bintaro, Serpong)", "Bekasi Kota & Kabupaten",
      "Depok & Cibubur", "Bogor Kota & Sentul", "Bandung Raya", "Surabaya & Sidoarjo"
    ],

    testimonials: [
      {
        name: "Bpk. Hendra Gunawan",
        role: "Pemilik Rumah di BSD City",
        rating: 5,
        review: "Wastafel dapur mampet parah air sampai tumpah ke lantai. Teknisi DrainPro datang cuma 35 menit setelah saya chat WA. Pengerjaan rapi banget pakai mesin spiral, gak ada yang dibongkar sama sekali!",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        date: "2 hari yang lalu",
        verified: true
      },
      {
        name: "Ibu Maya Prasetyo",
        role: "Restoran Dapur Sunda, Jaksel",
        rating: 5,
        review: "Saluran pembuangan resto tersumbat lemak tebal, sudah panggil tukang biasa 2x tetap mampet lagi. Pakai Hydro-Jetting DrainPro langsung rontok semua kerak lemak batunya. Mantap dan ada garansi 90 hari!",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        date: "1 minggu yang lalu",
        verified: true
      },
      {
        name: "Dr. Aditya Pratama",
        role: "Klinik Pratama, Kelapa Gading",
        rating: 5,
        review: "Pelayanan sangat higienis dan profesional. Teknisi pakai seragam rapi, masker, dan sarung tangan steril. Dikasih lihat video CCTV dalam pipanya jadi kita tahu persis masalahnya. Recommended!",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        date: "2 minggu yang lalu",
        verified: true
      }
    ],

    faqs: [
      {
        q: "Apakah proses pembersihan saluran air memerlukan pembongkaran lantai / keramik?",
        a: "Sama sekali TIDAK. Kami menggunakan teknologi mutakhir Mesin Spiral Baja Lentur (Flexible Steel Cable) dan Mesin Hydro-Jetting Bertekanan 350 Bar yang masuk mengikuti lekukan pipa tanpa merusak keramik, semen, maupun dinding rumah Anda."
      },
      {
        q: "Berapa lama teknisi bisa tiba di lokasi setelah pemesanan?",
        a: "Untuk layanan darurat, teknisi terdekat di cabang wilayah Anda rata-rata tiba dalam waktu 30 hingga 45 menit. Kami memiliki teknisi yang tersebar di titik-titik strategis kota."
      },
      {
        q: "Bagaimana jika setelah dikerjakan saluran tetap mampet atau tidak lancar?",
        a: "Kami menerapkan garansi 'TIDAK LANCAR, GRATIS (NO CLOG NO PAY)'. Anda hanya membayar jika saluran air Anda sudah terbukti mengalir lancar 100% setelah diuji coba bersama."
      },
      {
        q: "Berapa lama masa garansi yang diberikan?",
        a: "Masa garansi resmi tertulis berkisar antara 30 hingga 90 hari tergantung jenis paket pengerjaan. Jika dalam masa garansi saluran mampet kembali pada titik yang sama, teknisi kami akan datang membersihkan ulang tanpa biaya tambahan!"
      },
      {
        q: "Apakah melayani di malam hari atau hari libur?",
        a: "Ya, kami beroperasi 24 Jam Nonstop setiap hari, termasuk hari Minggu dan hari libur nasional untuk menangani kondisi darurat banjir/luapan air di rumah maupun restoran."
      }
    ]
  },

  // PRESET 2: JASA SERVICE AC
  ac_service: {
    id: "ac_service",
    nicheName: "Service AC & Pendingin",
    badge: "Service AC Bergaransi Dingin Maksimal",
    brandName: "COOLMAX",
    brandHighlight: "PRO",
    tagline: "Jasa Cuci AC, Pasang Baru, Tambah Freon & Perbaikan 24 Jam",
    phone: "0812-3344-5566",
    whatsapp: "6281233445566",
    email: "halo@coolmaxpro.id",
    address: "Jl. Fatmawati Raya No. 12, Jakarta Selatan",
    operatingHours: "24 Jam Siap Tanggap",
    rating: "4.9",
    reviewCount: "2,180+",
    completedJobs: "19,400+",
    arrivalEstimate: "30 - 45 Menit",
    warrantyDays: "60 Hari",
    
    theme: {
      primary: "#06b6d4", // Cyan
      primaryDark: "#0891b2",
      primaryLight: "#22d3ee",
      primaryGlow: "rgba(6, 182, 212, 0.35)",
      secondary: "#0f172a",
      accent: "#38bdf8",
      accentGlow: "rgba(56, 189, 248, 0.3)",
      bgDark: "#080e1a",
      bgCard: "#0f172a",
      bgGlass: "rgba(15, 23, 42, 0.75)",
      textPrimary: "#f8fafc",
      textMuted: "#94a3b8"
    },

    hero: {
      statusText: "❄️ 22 Teknisi AC Siaga — Udara Dingin & Bersih Bebas Bakteri",
      titlePrefix: "AC Kurang Dingin / Bocor?",
      titleHighlight: "Kembali Sejuk Maksimal",
      titleSuffix: "Dalam 45 Menit!",
      description: "Layanan cuci steam AC bertekanan tinggi, isi freon R32/R410A murni, perbaikan PCB, dan instalasi AC baru bergaransi 60 hari tanpa ribet.",
      ctaPrimary: "Order Service AC Sekarang",
      ctaSecondary: "Hitung Biaya Service AC",
      heroImage: "assets/images/hero_ac.jpg",
      floatingCard: {
        title: "Garansi Dingin Sejuk",
        subtitle: "Bebas Bocor & Bau",
        value: "60 Hari Garansi"
      }
    },

    trustPoints: [
      { icon: "shield-check", title: "Garansi 60 Hari", desc: "Bebas bocor air dan jaminan dingin maksimal" },
      { icon: "clock-bolt", title: "Tiba Tepat Waktu", desc: "Teknisi bersertifikasi tiba dalam 45 menit" },
      { icon: "wrench-hammer", title: "Steam High-Pressure", desc: "Cuci bersih sampai ke evaporator & blower dalam" },
      { icon: "badge-percent", title: "Freon 100% Murni", desc: "Ukur tekanan presisi dengan manifold digital" }
    ],

    painPoints: {
      title: "AC Kotor & Bocor Membahayakan Kesehatan & Membengkakkan Listrik!",
      subtitle: "Debu tebal, spora jamur, dan kompresor yang bekerja ekstra keras bisa melipatgandakan tagihan listrik Anda.",
      items: [
        {
          icon: "alert-triangle",
          title: "AC Netes Bocor ke Lantai",
          desc: "Merusak wallpaper, kasur, dan lantai parket kayu kesayangan Anda."
        },
        {
          icon: "wind-ban",
          title: "Bau Apek & Debu Jamur",
          desc: "Memicu batuk, alergi pernapasan, dan asma terutama bagi bayi & lansia."
        },
        {
          icon: "flame-damage",
          title: "Tagihan Listrik Meroket",
          desc: "Evaporator tersumbat memaksa kompresor bekerja 2x lebih berat menguras daya listrik."
        },
        {
          icon: "wallet-down",
          title: "Kompresor Terbakar & Rusak",
          desc: "Kurang oli/freon tanpa perawatan berkala menyebabkan kerusakan fatal jutaan rupiah."
        }
      ]
    },

    comparison: {
      title: "Hasil Cuci Steam AC Deep Clean",
      subtitle: "Bandingkan kisi-kisi evaporator berlumut dengan hasil cuci steam bertekanan CoolMax Pro.",
      beforeLabel: "Sebelum: Penuh Jamur, Debu & Berlendir",
      afterLabel: "Sesudah: Bersih Steril, Hembusan Es Dingin",
      beforeImage: "assets/images/hero_ac.jpg",
      afterImage: "assets/images/hero_ac.jpg",
      techSpecs: [
        "Metode: Steam Jetting Chemical-Safe",
        "Pembersihan Evaporator & Blower: 100%",
        "Suhu Hembusan Turun ke: 16°C - 18°C",
        "Garansi Bebas Netes: 60 Hari"
      ]
    },

    services: [
      {
        id: "cuci_ac_split",
        name: "Cuci Steam AC Split (0.5 PK - 2 PK)",
        tag: "Terlaris",
        desc: "Cuci indoor & outdoor menggunakan cover anti tumpah dan semprotan tekanan tinggi.",
        priceStart: "Rp 75.000",
        timeEst: "30 - 45 Menit",
        features: ["Cuci Filter & Evaporator", "Cuci Outdoor Unit", "Cek Tekanan Freon", "Garansi Cuci 30 Hari"]
      },
      {
        id: "tambah_freon",
        name: "Tambah & Isi Freon (R32 / R410A / R22)",
        tag: "Dingin Maksimal",
        desc: "Pengisian freon berkualitas tinggi sesuai standar tekanan spesifikasi pabrikan.",
        priceStart: "Rp 150.000",
        timeEst: "20 - 30 Menit",
        features: ["Manifold Gauge Digital", "Freon Original 100%", "Cek Titik Kebocoran", "Garansi Tekanan"]
      },
      {
        id: "perbaikan_bocor",
        name: "Perbaikan AC Bocor Air / Netes & Berisik",
        tag: "Darurat",
        desc: "Flushing jalur pembuangan drainase AC dan perbaikan posisi kemiringan indoor.",
        priceStart: "Rp 125.000",
        timeEst: "40 - 60 Menit",
        features: ["Flushing Pipa Drain", "Atur Talang Air Indoor", "Pembersihan Lumut Jalur Pipa", "Garansi 60 Hari"]
      },
      {
        id: "bongkar_pasang_ac",
        name: "Jasa Bongkar & Pasang AC Baru / Pindahan",
        tag: "Rapi & Presisi",
        desc: "Pemasangan unit indoor & outdoor dengan vacuum pipa untuk menjaga kompresor awet.",
        priceStart: "Rp 250.000",
        timeEst: "60 - 120 Menit",
        features: ["Vacuum Pipa Wajib", "Bracket Outdoor Kokoh", "Uji Kebocoran Sambungan", "Garansi Pasang 60 Hari"]
      }
    ],

    calculator: {
      title: "Kalkulator Estimasi Service AC",
      subtitle: "Hitung biaya service AC Anda secara transparan dan booking teknisi langsung.",
      step1Title: "1. Pilih Layanan AC yang Dibutuhkan:",
      step1Options: [
        { id: "cuci_ac", name: "Cuci AC Standar (Indoor + Outdoor)", basePrice: 75000, icon: "snowflake" },
        { id: "cuci_isi_freon", name: "Paket Cuci + Tambah Freon R32/R410", basePrice: 200000, icon: "wind" },
        { id: "perbaikan_bocor", name: "Perbaikan AC Netes / Bocor Air", basePrice: 125000, icon: "droplet" },
        { id: "bongkar_pasang", name: "Bongkar Pasang AC Pindahan", basePrice: 350000, icon: "move" }
      ],
      step2Title: "2. Masukkan Jumlah Unit AC:",
      step2Options: [
        { id: "1_unit", name: "1 Unit AC", multiplier: 1.0 },
        { id: "2_unit", name: "2 Unit AC (Diskon 5%)", multiplier: 1.9 },
        { id: "3_unit", name: "3-4 Unit AC (Diskon 10%)", multiplier: 2.7 },
        { id: "kantor", name: "5+ Unit AC / Kantor (Paket Korporat)", multiplier: 4.2 }
      ],
      step3Title: "3. Waktu Pengerjaan:",
      step3Options: [
        { id: "reguler", name: "Hari Ini Sesuai Jadwal", extra: 0, tag: "Standar" },
        { id: "express", name: "Express Tiba < 45 Menit", extra: 30000, tag: "Prioritas" }
      ]
    },

    workflow: [
      { step: "01", title: "Pemesanan Instan", desc: "Pilih layanan dan tentukan waktu teknisi datang lewat WA/Form." },
      { step: "02", title: "Pemeriksaan & Uji Suhu", desc: "Teknisi mengecek suhu hembusan awal, ampere, dan tekanan freon." },
      { step: "03", title: "Pembersihan Steam & Perbaikan", desc: "Cuci bersih dengan cover plastik pelindung agar ruangan tetap kering." },
      { step: "04", title: "Uji Dingin & Garansi 60 Hari", desc: "Pastikan AC dingin menggigil dan serahkan kartu garansi resmi." }
    ],

    pricingPackages: [
      {
        name: "Paket Cuci Sehat",
        badge: "Perawatan Rutin",
        price: "Rp 75.000",
        period: "per unit AC",
        popular: false,
        desc: "Cuci berkala tiap 2-3 bulan untuk menjaga udara tetap bersih dan hemat listrik.",
        features: ["Cuci indoor + outdoor", "Pembersihan filter & talang", "Cek tekanan freon & ampere", "Garansi 30 Hari"],
        cta: "Booking Cuci AC"
      },
      {
        name: "Paket Dingin Maksimal",
        badge: "Paling Laris",
        price: "Rp 225.000",
        period: "per unit komplit",
        popular: true,
        desc: "Cuci steam + penambahan freon murni agar dingin kembali seperti baru.",
        features: ["Cuci AC Deep Clean Steam", "Tambah Freon R32 / R410A", "Desinfeksi Anti Kuman Spray", "Garansi 60 Hari", "Bebas Netes & Bau"],
        cta: "Pilih Paket Komplit"
      },
      {
        name: "Paket Pasang & Relokasi",
        badge: "Pindahan / Baru",
        price: "Rp 350.000",
        period: "per unit",
        popular: false,
        desc: "Instalasi rapi profesional dengan proses vacuum pipa wajib standar pabrik.",
        features: ["Bongkar / Pasang Unit", "Proses Vacuum Pipa Wajib", "Gratis Bracket Outdoor", "Uji kebocoran flare", "Garansi Pasang 60 Hari"],
        cta: "Pesan Jasa Pasang"
      }
    ],

    coverageCities: [
      "Jakarta Selatan", "Jakarta Pusat", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara",
      "Tangerang Selatan (BSD, Serpong, Bintaro)", "Depok", "Bekasi", "Bogor", "Bandung", "Surabaya"
    ],

    testimonials: [
      {
        name: "Reza Firmansyah",
        role: "Apartemen Bassura, Jaktim",
        rating: 5,
        review: "Teknisi sangat rapi, bawa plastik pelindung jadi kasur dan tembok gak basah sama sekali saat cuci AC. AC sekarang dingin banget dan suara mesin halus.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        date: "3 hari yang lalu",
        verified: true
      },
      {
        name: "Siti Rahmawati",
        role: "Bintaro Jaya Sektor 9",
        rating: 5,
        review: "AC netes air dari jam 11 malam, panik langsung hubungi CoolMax. Jam 12 kurang teknisi udah nyampe dan beresin pipa pembuangannya yang tersumbat lendir. Juara pelayanannya!",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        date: "1 minggu yang lalu",
        verified: true
      }
    ],

    faqs: [
      {
        q: "Berapa bulan sekali sebaiknya AC rumah dicuci?",
        a: "Untuk pemakaian harian di kota besar, AC dianjurkan dicuci setiap 2 hingga 3 bulan sekali agar hembusan tetap dingin, terbebas dari spora jamur, dan kompresor tidak boros listrik."
      },
      {
        q: "Apakah cuci AC akan mengotori lantai dan kasur saya?",
        a: "Tidak sama sekali. Teknisi kami dilengkapi 'AC Wash Cover Bag' khusus kedap air dengan selang pembuangan langsung ke ember, sehingga ruangan, kasur, dan lantai Anda tetap kering dan bersih."
      },
      {
        q: "Apakah pengerjaan bergaransi jika AC kembali bocor?",
        a: "Ya! Kami memberikan garansi servis hingga 60 hari. Jika dalam masa garansi terjadi kebocoran air atau kendala pada bagian yang kami kerjakan, teknisi datang gratis tanpa biaya tambahan."
      }
    ]
  },

  // PRESET 3: JASA LISTRIK & ELEKTRIKAL
  electrical: {
    id: "electrical",
    nicheName: "Instalasi & Servis Listrik",
    badge: "Teknisi Listrik Bersertifikat & Aman 24 Jam",
    brandName: "VOLTGUARD",
    brandHighlight: "PRO",
    tagline: "Ahli Perbaikan Korsleting Listrik, Panel MCB, & Instalasi Rumah",
    phone: "0812-5566-7788",
    whatsapp: "6281255667788",
    email: "darurat@voltguardpro.id",
    address: "Kavling Listrik Terpadu, Jakarta Barat",
    operatingHours: "24 Jam Nonstop Tanggap Darurat",
    rating: "4.9",
    reviewCount: "980+",
    completedJobs: "8,200+",
    arrivalEstimate: "30 - 45 Menit",
    warrantyDays: "90 Hari",
    
    theme: {
      primary: "#f59e0b", // Electric amber / gold
      primaryDark: "#d97706",
      primaryLight: "#fbbf24",
      primaryGlow: "rgba(245, 158, 11, 0.35)",
      secondary: "#0f172a",
      accent: "#10b981",
      accentGlow: "rgba(16, 185, 129, 0.3)",
      bgDark: "#0b0f19",
      bgCard: "#131b2e",
      bgGlass: "rgba(19, 27, 46, 0.75)",
      textPrimary: "#f8fafc",
      textMuted: "#94a3b8"
    },

    hero: {
      statusText: "⚡ 15 Teknisi Listrik Siaga — Penanganan Korsleting Darurat 24 Jam",
      titlePrefix: "Listrik Padam / MCB Turun?",
      titleHighlight: "Atasi Korsleting Cepat & Aman",
      titleSuffix: "Standar PUIL!",
      description: "Teknisi listrik bersertifikat siap atasi MCB jeglek terus, bau hangus stop kontak, instalasi titik lampu baru, dan perakitan panel listrik bergaransi resmi.",
      ctaPrimary: "Panggil Teknisi Listrik Darurat",
      ctaSecondary: "Hitung Biaya Instalasi Listrik",
      heroImage: "assets/images/hero_drain.jpg",
      floatingCard: {
        title: "Standar Keselamatan PUIL",
        subtitle: "100% Anti Kebakaran",
        value: "Garansi 90 Hari"
      }
    },

    trustPoints: [
      { icon: "shield-check", title: "Sertifikasi Resmi", desc: "Teknisi berpengalaman paham standar PUIL nasional" },
      { icon: "clock-bolt", title: "Respon 30 Menit", desc: "Siap tanggap darurat saat listrik padam tengah malam" },
      { icon: "wrench-hammer", title: "Alat Ukur Digital", desc: "Megger insulation tester & clamp meter presisi" },
      { icon: "badge-percent", title: "Material SNI", desc: "Hanya menggunakan kabel tembaga murni standar SNI" }
    ],

    painPoints: {
      title: "Korsleting Listrik Adalah Penyebab #1 Kebakaran Rumah di Indonesia!",
      subtitle: "Jangan coba-coba menyambung kabel tanpa keahlian teknis. Bahaya sengatan fatal dan percikan api mengintai.",
      items: [
        { icon: "alert-triangle", title: "MCB Sering Jeglek / Turun", desc: "Tanda adanya kebocoran arus atau kelebihan beban yang berisiko melelehkan kabel dalam plafon." },
        { icon: "wind-ban", title: "Bau Plastik Hangus", desc: "Isolasi kabel terbakar karena sambungan longgar di dalam saklar atau stop kontak." },
        { icon: "flame-damage", title: "Bahaya Percikan & Sengatan", desc: "Grounding yang buruk bisa menyetrum penghuni saat menyentuh kulkas atau water heater." },
        { icon: "wallet-down", title: "Alat Elektronik Cepat Rusak", desc: "Voltase tidak stabil akibat jalur netral longgar merusak TV, kulkas, dan inverter." }
      ]
    },

    comparison: {
      title: "Hasil Perapihan Panel Listrik & Kabel",
      subtitle: "Panel berantakan dan rawan kebakaran dirapikan sesuai kode warna standar keselamatan SNI.",
      beforeLabel: "Sebelum: Kabel Serabut Semrawut & Panas",
      afterLabel: "Sesudah: Panel Rapi, Aman & Bersertifikat",
      beforeImage: "assets/images/pipe_before.jpg",
      afterImage: "assets/images/pipe_after.jpg",
      techSpecs: [
        "Material: Kabel Tembaga SNI (Supreme/Kabelindo)",
        "Pengujian: Megger Insulation Test 1000V",
        "Grounding: < 1 Ohm Standar Aman",
        "Garansi Instalasi: 90 Hari"
      ]
    },

    services: [
      {
        id: "lacak_korslet",
        name: "Lacak & Perbaikan Korsleting Listrik Darurat",
        tag: "Darurat 24 Jam",
        desc: "Deteksi titik kabel terkelupas, digigit tikus, atau grounding bocor menggunakan alat ukur insulation tester.",
        priceStart: "Rp 300.000",
        timeEst: "45 - 90 Menit",
        features: ["Cek Titik Korslet Akurat", "Isolasi Sambungan Aman", "Uji Beban Total", "Garansi 60 Hari"]
      },
      {
        id: "ganti_mcb_panel",
        name: "Pergantian MCB / ELCB / Perakitan Box Panel",
        tag: "Proteksi Rumah",
        desc: "Pemasangan ELCB anti-setrum dan MCB Schneider original sesuai pembagian grup daya rumah.",
        priceStart: "Rp 250.000",
        timeEst: "45 - 60 Menit",
        features: ["MCB Original SNI", "Pembagian Grup Beban Seimbang", "Pasang ELCB Anti Kontak", "Garansi 90 Hari"]
      },
      {
        id: "instalasi_titik_baru",
        name: "Instalasi Titik Lampu / Stop Kontak / Saklar Baru",
        tag: "Rapi & Estetik",
        desc: "Penarikan jalur kabel baru di dalam pipa conduit PVC rapi tanpa merusak keindahan dinding.",
        priceStart: "Rp 120.000",
        timeEst: "30 - 60 Menit",
        features: ["Pipa Conduit Pelindung", "Kabel NYM SNI", "Pemasangan Saklar/Stop Kontak", "Garansi Instalasi"]
      },
      {
        id: "grounding_anti_petir",
        name: "Pemasangan Grounding & Proteksi Anti Petir",
        tag: "Keamanan Maksimal",
        desc: "Penanaman rod tembaga ke tanah untuk mengamankan water heater dan elektronik dari induksi petir.",
        priceStart: "Rp 650.000",
        timeEst: "90 - 180 Menit",
        features: ["Copper Rod Tembaga Murni", "Pengukuran Earth Tester", "Aman Water Heater", "Garansi 90 Hari"]
      }
    ],

    calculator: {
      title: "Kalkulator Biaya Jasa Teknisi Listrik",
      subtitle: "Pilih kebutuhan perbaikan atau instalasi listrik Anda untuk estimasi instan.",
      step1Title: "1. Pilih Masalah Listrik:",
      step1Options: [
        { id: "korslet", name: "Lacak Korsleting / MCB Jeglek Terus", basePrice: 300000, icon: "zap" },
        { id: "ganti_mcb", name: "Ganti MCB Rusak / Tambah Grup MCB", basePrice: 250000, icon: "cpu" },
        { id: "titik_baru", name: "Pasang Titik Lampu / Stop Kontak Baru", basePrice: 120000, icon: "lightbulb" },
        { id: "grounding", name: "Pasang Sistem Grounding / Water Heater", basePrice: 450000, icon: "shield" }
      ],
      step2Title: "2. Daya Listrik Rumah (PLN):",
      step2Options: [
        { id: "daya_900_1300", name: "900 VA - 1.300 VA (Rumah Standar)", multiplier: 1.0 },
        { id: "daya_2200_3500", name: "2.200 VA - 3.500 VA (Rumah Menengah)", multiplier: 1.15 },
        { id: "daya_4400_plus", name: "4.400 VA - 11.000 VA (Rumah Besar/Ruko)", multiplier: 1.3 },
        { id: "daya_3phase", name: "Listrik 3 Phase / Industri", multiplier: 1.5 }
      ],
      step3Title: "3. Waktu Panggilan:",
      step3Options: [
        { id: "reguler", name: "Jam Kerja Normal (08:00 - 18:00)", extra: 0, tag: "Standar" },
        { id: "darurat_malam", name: "Darurat Malam Hari (18:00 - 06:00)", extra: 75000, tag: "24 Jam" }
      ]
    },

    workflow: [
      { step: "01", title: "Laporkan Kendala", desc: "Hubungi teknisi kami lewat WA/Telepon darurat 24 jam." },
      { step: "02", title: "Cek Multi-Tester", desc: "Teknisi melakukan diagnosis titik korsleting dengan alat ukur presisi." },
      { step: "03", title: "Perbaikan Sesuai PUIL", desc: "Penggantian komponen rusak dan pengamanan sambungan isolasi bakar." },
      { step: "04", title: "Uji Arus & Garansi 90 Hari", desc: "Pastikan semua titik listrik menyala stabil dan bebas korslet." }
    ],

    pricingPackages: [
      {
        name: "Paket Inspeksi & Lacak Korslet",
        badge: "Paling Banyak Dipesan",
        price: "Rp 300.000",
        period: "per kasus korslet",
        popular: true,
        desc: "Pencarian titik korslet dengan megger insulation tester dan perbaikan titik bermasalah.",
        features: ["Deteksi titik korslet akurat", "Perbaikan sambungan kabel", "Pengecekan panel utama MCB", "Garansi 60 Hari", "Respon < 45 Menit"],
        cta: "Panggil Teknisi Korslet"
      },
      {
        name: "Paket Upgrade MCB & Safety ELCB",
        badge: "Proteksi Anti-Setrum",
        price: "Rp 450.000",
        period: "paket instalasi",
        popular: false,
        desc: "Pasang ELCB anti sengatan listrik dan perapihan pembagian jalur MCB rumah.",
        features: ["Unit ELCB Schneider SNI", "Bongkar pasang MCB lama", "Penataan jalur kabel panel", "Garansi 90 Hari"],
        cta: "Pesan Upgrade Panel"
      },
      {
        name: "Paket Instalasi Rumah Baru",
        badge: "Borongan / Per Titik",
        price: "Rp 150.000",
        period: "per titik (min 5 titik)",
        popular: false,
        desc: "Instalasi kabel dalam pipa conduit PVC rapi untuk renovasi atau rumah baru.",
        features: ["Kabel NYM Supreme Tembaga", "Pipa Conduit High Impact", "Include Inbow Dus & Fitting", "Garansi 1 Tahun"],
        cta: "Konsultasi Instalasi"
      }
    ],

    coverageCities: [
      "Jakarta Selatan", "Jakarta Pusat", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara",
      "Tangerang Selatan", "Depok", "Bekasi", "Bogor", "Bandung", "Surabaya"
    ],

    testimonials: [
      {
        name: "Bpk. Ronald Simanjuntak",
        role: "Tebet, Jakarta Selatan",
        rating: 5,
        review: "Tengah malam jam 1 MCB jeglek terus pas hujan deras. Telepon VoltGuard langsung direspon cepat, teknisi datang 40 menit dan nemuin kabel plafon yang bocor kena rembesan air. Penyelamat banget!",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        date: "5 hari yang lalu",
        verified: true
      }
    ],

    faqs: [
      {
        q: "Kenapa MCB listrik saya sering turun padahal beban elektronik tidak banyak?",
        a: "Hal ini umumnya terjadi karena ada kebocoran arus (korsleting halus) di salah satu jalur pipa, saklar yang lembab, atau MCB utama sudah aus dan lemah pegas bimetalnya. Teknisi kami akan mengukur arus kebocoran dengan clamp meter untuk menemukan titik pastinya."
      },
      {
        q: "Apakah teknisi listrik VoltGuard memiliki sertifikat?",
        a: "Ya, seluruh teknisi kami terlatih dan memiliki sertifikasi kompetensi kelistrikan dengan pengalaman minimal 5 tahun di bidang instalasi listrik residential & komersial."
      }
    ]
  },

  // PRESET 4: JASA PEST CONTROL & ANTI RAYAP
  pest_control: {
    id: "pest_control",
    nicheName: "Pest Control & Anti Rayap",
    badge: "Basmi Hama Tuntas Bergaransi 1-3 Tahun",
    brandName: "PESTSHIELD",
    brandHighlight: "MAX",
    tagline: "Spesialis Pembasmi Rayap, Tikus, Kecoa, Kutu Kasur & Nyamuk",
    phone: "0812-9900-1122",
    whatsapp: "6281299001122",
    email: "kontak@pestshieldmax.id",
    address: "Sentra Pengendalian Hama, Jakarta Pusat",
    operatingHours: "07:00 - 21:00 (Setiap Hari)",
    rating: "4.9",
    reviewCount: "1,150+",
    completedJobs: "9,600+",
    arrivalEstimate: "Survei Gratis Hari Ini",
    warrantyDays: "1 - 3 Tahun",
    
    theme: {
      primary: "#10b981", // Emerald green
      primaryDark: "#059669",
      primaryLight: "#34d399",
      primaryGlow: "rgba(16, 185, 129, 0.35)",
      secondary: "#0f172a",
      accent: "#f59e0b",
      accentGlow: "rgba(245, 158, 11, 0.3)",
      bgDark: "#08130e",
      bgCard: "#0d2319",
      bgGlass: "rgba(13, 35, 25, 0.75)",
      textPrimary: "#f8fafc",
      textMuted: "#94a3b8"
    },

    hero: {
      statusText: "🛡️ Lindungi Properti Anda dari Serangan Rayap & Hama Berbahaya",
      titlePrefix: "Kusen Keropos / Rumah Banyak Rayap?",
      titleHighlight: "Basmi Sampai ke Sarang Ratu",
      titleSuffix: "Garansi Hingga 3 Tahun!",
      description: "Treatment chemical barrier injection, baiting system ramah lingkungan, dan thermal fogging aman untuk anak & hewan peliharaan. Gratis survei ke lokasi!",
      ctaPrimary: "Jadwalkan Survei Gratis Sekarang",
      ctaSecondary: "Hitung Biaya Pembasmian Hama",
      heroImage: "assets/images/hero_drain.jpg",
      floatingCard: {
        title: "Garansi Tuntas Hama",
        subtitle: "Sertifikat Resmi",
        value: "Garansi 3 Tahun"
      }
    },

    trustPoints: [
      { icon: "shield-check", title: "Sertifikat Garansi 3 Thn", desc: "Proteksi penuh dengan jaminan treatment ulang gratis" },
      { icon: "clock-bolt", title: "Survei Gratis", desc: "Inspeksi titik sarang hama tanpa dipungut biaya" },
      { icon: "wrench-hammer", title: "Obat Ramah Lingkungan", desc: "Formula ramah lingkungan tidak berbau menyengat & aman hewan" },
      { icon: "badge-percent", title: "Termitisida Bayer / BASF", desc: "Chemical standar internasional teruji efektivitasnya" }
    ],

    painPoints: {
      title: "Rayap Bekerja 24 Jam Diam-Diam Menghancurkan Aset Ratusan Juta Rupiah!",
      subtitle: "Saat kayu luar terlihat utuh, bagian dalam kusen, kitchen set, dan rangka atap bisa sudah habis keropos.",
      items: [
        { icon: "alert-triangle", title: "Rangka Plafon / Atap Ambruk", desc: "Rayap memakan selulosa kayu penopang atap hingga rapuh dan membahayakan keselamatan keluarga." },
        { icon: "wind-ban", title: "Kitchen Set & Parket Hancur", desc: "Investasi interior puluhan juta rupiah berubah jadi serbuk kayu berpasir dalam hitungan bulan." },
        { icon: "flame-damage", title: "Penyakit dari Kutu & Kecoa", desc: "Kutu kasur (bed bugs) menimbulkan gatal parah, sedangkan kecoa & tikus membawa bakteri tifus & salmonella." },
        { icon: "wallet-down", title: "Biaya Renovasi Sangat Mahal", desc: "Biaya ganti kusen & interior jauh lebih mahal dibandingkan biaya treatment pencegahan rayap." }
      ]
    },

    comparison: {
      title: "Hasil Pembasmian Rayap & Baiting",
      subtitle: "Koloni rayap dibasmi tuntas sampai ke ratu dengan sistem injeksi dan umpan selulosa aktif.",
      beforeLabel: "Sebelum: Kusen Dipenuhi Jalur Rayap Aktif",
      afterLabel: "Sesudah: Bersih Total, Terproteksi Barrier Kimia",
      beforeImage: "assets/images/pipe_before.jpg",
      afterImage: "assets/images/pipe_after.jpg",
      techSpecs: [
        "Metode: Injeksi Barrier & Upan Sentricon",
        "Efektivitas Ratu Tereliminasi: 100%",
        "Aroma Obat: Tidak Berbau (Odorless)",
        "Masa Perlindungan: 3 - 5 Tahun"
      ]
    },

    services: [
      {
        id: "anti_rayap_injeksi",
        name: "Treatment Anti Rayap Injeksi & Barrier",
        tag: "Garansi 3 Tahun",
        desc: "Pengeboran mikro dan injeksi termitisida di sekeliling pondasi rumah untuk membuat benteng anti rayap.",
        priceStart: "Rp 35.000 / m²",
        timeEst: "1 - 2 Hari",
        features: ["Injeksi Pondasi Kedap", "Penyemprotan Rangka Kayu", "Sertifikat Garansi 3 Tahun", "Survei Berkala Gratis"]
      },
      {
        id: "basmi_kutu_kasur",
        name: "Treatment Bed Bugs / Kutu Kasur & Sofa",
        tag: "Bebas Gatal",
        desc: "Kombinasi steam uap panas 100°C dan misting insektisida mikro untuk membunuh kutu hingga ke telurnya.",
        priceStart: "Rp 350.000",
        timeEst: "60 - 90 Menit",
        features: ["Steam Uap Pembunuh Telur", "Spray Khusus Kasur", "Aman untuk Kulit", "Garansi 30 Hari"]
      },
      {
        id: "pengendalian_tikus_kecoa",
        name: "Pengendalian Hama Tikus & Kecoa (Resto/Rumah)",
        tag: "Sanitasi Bersih",
        desc: "Pemasangan baiting trap khusus dan gel baiting kecoa Jerman di celah-celah lemari dapur.",
        priceStart: "Rp 300.000",
        timeEst: "45 - 60 Menit",
        features: ["Baiting Box Aman Anak", "Gel Kecoa Tanpa Semprot", "Sterilisasi Area Dapur", "Garansi Rutin"]
      }
    ],

    calculator: {
      title: "Kalkulator Estimasi Biaya Anti Hama",
      subtitle: "Pilih jenis hama dan luas properti untuk mendapatkan gambaran biaya treatment.",
      step1Title: "1. Pilih Jenis Hama Target:",
      step1Options: [
        { id: "rayap", name: "Rayap Kayu / Tanah (Anti Rayap Penuh)", basePrice: 1500000, icon: "bug" },
        { id: "kutu_kasur", name: "Kutu Kasur (Bedbugs) Kasur & Sofa", basePrice: 350000, icon: "shield" },
        { id: "tikus_kecoa", name: "Paket Pembasmi Tikus & Kecoa Dapur", basePrice: 400000, icon: "sparkles" }
      ],
      step2Title: "2. Luas Bangunan Properti:",
      step2Options: [
        { id: "luas_kecil", name: "Di bawah 100 m² (Tipe 36-72)", multiplier: 1.0 },
        { id: "luas_sedang", name: "100 m² - 250 m² (Rumah 2 Lantai)", multiplier: 1.6 },
        { id: "luas_besar", name: "250 m² - 500 m² (Rumah Mewah / Ruko)", multiplier: 2.5 }
      ],
      step3Title: "3. Jenis Bangunan:",
      step3Options: [
        { id: "rumah", name: "Rumah Tinggal Pribadi", extra: 0, tag: "Standar" },
        { id: "bisnis", name: "Restoran / Kafe / Kantor Bisnis", extra: 150000, tag: "Komersial" }
      ]
    },

    workflow: [
      { step: "01", title: "Survei & Analisis Gratis", desc: "Konsultan hama kami datang mengecek titik sarang dan jalur serangan hama." },
      { step: "02", title: "Penentuan Treatment", desc: "Pemberian proposal metode yang paling efektif & aman untuk keluarga Anda." },
      { step: "03", title: "Eksekusi Profesional", desc: "Pengerjaan menggunakan APD lengkap dan obat termitisida terstandarisasi." },
      { step: "04", title: "Sertifikat Garansi Resmi", desc: "Penerbitan kartu garansi hingga 3 tahun dengan jadwal kontrol rutin." }
    ],

    pricingPackages: [
      {
        name: "Paket Basmi Kutu Kasur & Sofa",
        badge: "Solusi Cepat",
        price: "Rp 450.000",
        period: "per kamar tidur",
        popular: false,
        desc: "Pembasmian kutu kasur dengan uap panas steam 100°C dan spray organik.",
        features: ["Steam thermal 100°C", "Basmi telur & kutu dewasa", "Aman untuk kasur anak", "Garansi 30 Hari"],
        cta: "Basmi Kutu Kasur"
      },
      {
        name: "Paket Anti Rayap Total Barrier",
        badge: "Garansi 3 Tahun Penuh",
        price: "Rp 3.500.000",
        period: "rumah luas s/d 120m²",
        popular: true,
        desc: "Treatment komplit pondasi injeksi dan semprot rangka atap plafon bergaransi 3 tahun.",
        features: ["Injeksi kimia keliling pondasi", "Semprot plafon & kusen kayu", "Sertifikat Garansi 3 Tahun", "Gratis kontrol tiap 6 bulan", "Kimia Bayer/BASF Odorless"],
        cta: "Pesan Treatment Rayap"
      },
      {
        name: "Paket Sanitasi Cafe & Resto",
        badge: "Langganan Bulanan",
        price: "Rp 650.000",
        period: "per kunjungan / bulan",
        popular: false,
        desc: "Pemeliharaan bebas kecoa, lalat, dan tikus agar lolos audit kebersihan higienis.",
        features: ["Gel baiting kecoa dapur", "Baiting trap tikus terkunci", "Fogging lalat & nyamuk", "Laporan sanitasi resmi"],
        cta: "Paket Restoran"
      }
    ],

    coverageCities: [
      "Jakarta Selatan", "Jakarta Barat", "Jakarta Pusat", "Jakarta Timur", "Jakarta Utara",
      "Tangerang & BSD", "Depok", "Bekasi", "Bogor", "Bandung", "Surabaya"
    ],

    testimonials: [
      {
        name: "Ibu Amanda Larasati",
        role: "Kemang Pratama, Bekasi",
        rating: 5,
        review: "Kitchen set kayu jati saya sempat diserang rayap sampai bolong-bolong. Untung panggil PestShield langsung diinjeksi dan dikasih umpan khusus. Sekarang sudah 1 tahun aman gak ada rayap sama sekali. Sangat puas!",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        date: "2 minggu yang lalu",
        verified: true
      }
    ],

    faqs: [
      {
        q: "Apakah obat anti rayap yang digunakan aman untuk anak kecil dan hewan peliharaan?",
        a: "Ya. Kami menggunakan termitisida formulasi terbaru yang tidak berbau (odorless), ramah lingkungan, dan tidak menguap berbahaya ke udara dalam ruangan setelah mengering di media kayu/tanah."
      },
      {
        q: "Bagaimana sistem klaim garansi jika setelah treatment masih ada rayap?",
        a: "Anda cukup menghubungi nomor hotline garansi kami dengan menyebutkan nomor sertifikat. Tim teknisi akan datang melakukan re-treatment pada area tersebut 100% GRATIS."
      }
    ]
  },

  // PRESET 5: JASA DEEP CLEANING & SOFA
  cleaning: {
    id: "cleaning",
    nicheName: "Deep Cleaning & Cuci Sofa",
    badge: "Jasa Kebersihan Premium Bergaransi Higienis",
    brandName: "SPARKLE",
    brandHighlight: "CLEAN",
    tagline: "Deep Cleaning Rumah Kosong, Cuci Sofa, Kasur & Poles Lantai",
    phone: "0813-1122-3344",
    whatsapp: "6281311223344",
    email: "booking@sparkleclean.id",
    address: "Pusat Jasa Kebersihan, Jakarta Selatan",
    operatingHours: "07:00 - 20:00 Setiap Hari",
    rating: "4.9",
    reviewCount: "1,850+",
    completedJobs: "14,200+",
    arrivalEstimate: "Teknisi Siap Hari Ini",
    warrantyDays: "Garansi Bersih Ulang",
    
    theme: {
      primary: "#0284c7", // Sky blue
      primaryDark: "#0369a1",
      primaryLight: "#38bdf8",
      primaryGlow: "rgba(2, 132, 199, 0.35)",
      secondary: "#0f172a",
      accent: "#10b981",
      accentGlow: "rgba(16, 185, 129, 0.3)",
      bgDark: "#070e17",
      bgCard: "#0d1b2a",
      bgGlass: "rgba(13, 27, 42, 0.75)",
      textPrimary: "#f8fafc",
      textMuted: "#94a3b8"
    },

    hero: {
      statusText: "✨ Tim Hydro-Cleaning Siap Meluncur — Rumah Bersih Steril 100%",
      titlePrefix: "Rumah Kotor Pasca Renovasi / Pindahan?",
      titleHighlight: "Deep Cleaning Berkilau Steril",
      titleSuffix: "Bebas Tungau & Debu!",
      description: "Layanan hydro-vacuum kasur, cuci sofa wet-wash, pembersihan kerak kamar mandi, dan deep cleaning menyeluruh dengan peralatan standar hotel bintang 5.",
      ctaPrimary: "Booking Tim Cleaning Hari Ini",
      ctaSecondary: "Hitung Biaya Deep Cleaning",
      heroImage: "assets/images/hero_drain.jpg",
      floatingCard: {
        title: "Higienis Standar Hotel",
        subtitle: "100% Anti Noda Kerak",
        value: "Garansi Bersih Ulang"
      }
    },

    trustPoints: [
      { icon: "shield-check", title: "Garansi Bersih Ulang", desc: "Jika ada area yang kurang bersih, kami bersihkan ulang gratis" },
      { icon: "clock-bolt", title: "Peralatan Modern", desc: "Mesin hydro-vacuum extractor & chemical food-grade aman" },
      { icon: "wrench-hammer", title: "Crew Terlatih & Jujur", desc: "Latar belakang terverifikasi dengan seragam rapi & SOP ketat" },
      { icon: "badge-percent", title: "Tanpa Biaya Tambahan", desc: "Semua chemical, mesin, dan alat bawaan tim kami" }
    ],

    painPoints: {
      title: "Debu Kasat Mata & Kerak Kamar Mandi Menjadi Sarang Jutaan Tungau!",
      subtitle: "Menyapu dan mengepel biasa tidak mampu mengangkat debu semen renovasi dan jamur mikroskopis.",
      items: [
        { icon: "alert-triangle", title: "Kerak Kaca & Keramik Membatu", desc: "Noda sabun dan kerak air menguning yang tidak bisa hilang dengan pembersih biasa." },
        { icon: "wind-ban", title: "Jutaan Tungau di Kasur & Sofa", desc: "Menyebabkan kulit gatal-gatal, bintik merah, dan alergi bersin di pagi hari." },
        { icon: "flame-damage", title: "Debu Halus Pasca Renovasi", desc: "Debu gypsum dan semen beracun mengendap di plafon dan ventilasi udara." },
        { icon: "wallet-down", title: "Kelelahan Bersih-bersih Seharian", desc: "Hemat waktu dan tenaga Anda bersama keluarga untuk hal-hal yang lebih bermakna." }
      ]
    },

    comparison: {
      title: "Hasil Cuci Sofa & Ekstraksi Tungau",
      subtitle: "Lihat perbedaan sofa kusam bernoda kotoran menjadi cerah wangi seperti baru.",
      beforeLabel: "Sebelum: Kusam, Noda Kopi & Penuh Tungau",
      afterLabel: "Sesudah: Bersih Cerah, Wangi & Steril",
      beforeImage: "assets/images/pipe_before.jpg",
      afterImage: "assets/images/pipe_after.jpg",
      techSpecs: [
        "Metode: Wet Extraction + Hydro Vacuum",
        "Pengangkatan Noda & Tungau: 95%+",
        "Chemical: Eco Foam Sabun Khusus Kain",
        "Waktu Kering: 3 - 4 Jam Saja"
      ]
    },

    services: [
      {
        id: "deep_cleaning_rumah",
        name: "Deep Cleaning Rumah Kosong / Pindahan / Pasca Renovasi",
        tag: "Total Bersih",
        desc: "Pembersihan menyeluruh seluruh lantai, jendela kaca, kusen, dapur, dan kamar mandi.",
        priceStart: "Rp 15.000 / m²",
        timeEst: "4 - 8 Jam",
        features: ["Pembersihan kerak kamar mandi", "Poles lantai & bersihkan debu semen", "Pembersihan kaca & kusen", "Garansi Puas"]
      },
      {
        id: "cuci_sofa_kasur",
        name: "Cuci Sofa, Springbed & Jok Mobil (Wet Extraction)",
        tag: "Bebas Tungau",
        desc: "Mencuci kain sofa & kasur dengan cairan antibakteri dan menyedot air kotornya hingga tuntas.",
        priceStart: "Rp 180.000",
        timeEst: "60 - 90 Menit",
        features: ["Sedot tungau hydro vacuum", "Chemical penghilang noda", "Pengeringan cepat", "Wangi segar tahan lama"]
      },
      {
        id: "pembersihan_kerak_toilet",
        name: "Restorasi & Pembersihan Kerak Kamar Mandi",
        tag: "Kilap Seperti Baru",
        desc: "Menghilangkan kerak air coklat membandel di dinding keramik, kloset, dan kaca shower screen.",
        priceStart: "Rp 250.000",
        timeEst: "90 - 120 Menit",
        features: ["Chemical Non-Korosif", "Kaca shower bening kembali", "Kloset steril bebas kuman", "Garansi Kerak Hilang"]
      }
    ],

    calculator: {
      title: "Kalkulator Biaya Jasa Cleaning",
      subtitle: "Hitung biaya pembersihan rumah atau furniture Anda dalam hitungan detik.",
      step1Title: "1. Pilih Jenis Layanan Kebersihan:",
      step1Options: [
        { id: "deep_clean", name: "Deep Cleaning Rumah / Pasca Renovasi", basePrice: 650000, icon: "home" },
        { id: "cuci_sofa", name: "Cuci Sofa & Springbed Kasur", basePrice: 250000, icon: "sparkles" },
        { id: "toilet_kerak", name: "Restorasi Kerak Kamar Mandi", basePrice: 250000, icon: "droplet" }
      ],
      step2Title: "2. Ukuran / Volume Properti:",
      step2Options: [
        { id: "standar", name: "Ukuran Standar (1-2 Kamar / Sofa 2 Seater)", multiplier: 1.0 },
        { id: "menengah", name: "Ukuran Menengah (3 Kamar / Sofa L / Rumah 2 Lantai)", multiplier: 1.6 },
        { id: "besar", name: "Ukuran Besar (Rumah >200m² / Sofa Jumbo)", multiplier: 2.3 }
      ],
      step3Title: "3. Jadwal Layanan:",
      step3Options: [
        { id: "reguler", name: "Hari Kerja (Senin - Jumat)", extra: 0, tag: "Hemat" },
        { id: "weekend", name: "Weekend (Sabtu - Minggu / Libur)", extra: 50000, tag: "Favorit" }
      ]
    },

    workflow: [
      { step: "01", title: "Pilih Jadwal", desc: "Tentukan hari dan jam kedatangan tim cleaning kami." },
      { step: "02", title: "Tim Tiba Bawa Alat", desc: "Crew tiba tepat waktu membawa mesin vacuum, polisher, dan chemical." },
      { step: "03", title: "Eksekusi Detail", desc: "Pembersihan sudut-sudut sulit sesuai checklist standar bintang 5." },
      { step: "04", title: "Inspeksi Bersama", desc: "Anda memeriksa hasil akhir. Jika ada yang terlewat, langsung dibersihkan!" }
    ],

    pricingPackages: [
      {
        name: "Paket Cuci Sofa / Kasur Sehat",
        badge: "Segar & Steril",
        price: "Rp 250.000",
        period: "per sofa 3 seater / springbed",
        popular: false,
        desc: "Pembersihan tungau dan noda keringat dengan teknologi wet extraction.",
        features: ["Hydro vacuum penyedot tungau", "Wet wash & shampoo khusus", "Penyedotan air kotor 90%", "Parfum antibakteri", "Garansi Bebas Bau Apek"],
        cta: "Cuci Kasur / Sofa"
      },
      {
        name: "Paket Deep Cleaning Rumah Pindahan",
        badge: "Paling Diminati",
        price: "Rp 850.000",
        period: "rumah s/d 100 m²",
        popular: true,
        desc: "Pembersihan total sebelum ditempati agar steril, harum, dan siap huni.",
        features: ["2-3 Crew bersertifikat", "Pembersihan kamar mandi berkerak", "Kaca jendela & kusen pintu", "Poles lantai & pembersihan debu", "Semprot disinfektan gratis", "Garansi Bersih Ulang"],
        cta: "Pesan Deep Cleaning"
      },
      {
        name: "Paket Kamar Mandi Bintang 5",
        badge: "Kinclong Total",
        price: "Rp 400.000",
        period: "2 kamar mandi",
        popular: false,
        desc: "Restorasi dinding, lantai, kloset, dan kaca pembatas shower berkerak.",
        features: ["Chemical kerak ramah keramik", "Kaca shower bening kembali", "Pembersihan nat semen lantai", "Disinfeksi kloset & wastafel"],
        cta: "Pesan Salon Toilet"
      }
    ],

    coverageCities: [
      "Jakarta Selatan", "Jakarta Pusat", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara",
      "Tangerang & BSD", "Depok", "Bekasi", "Bogor", "Bandung", "Surabaya"
    ],

    testimonials: [
      {
        name: "Dian Sastrowardoyo",
        role: "Menteng, Jakarta Pusat",
        rating: 5,
        review: "Sofa putih kami terkena noda coklat dan kopi yang sudah berbulan-bulan. Setelah dicuci sama SparkleClean hasilnya beneran bersih total gak ada bekas noda sama sekali dan keringnya cepet!",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        date: "4 hari yang lalu",
        verified: true
      }
    ],

    faqs: [
      {
        q: "Berapa lama sofa atau kasur kering setelah dicuci?",
        a: "Mesin extractor kami menyedot cairan hingga 90% kering. Dengan bantuan sirkulasi udara ruangan atau kipas/AC, sofa dan springbed akan kering total dalam waktu 3 hingga 4 jam saja."
      },
      {
        q: "Apakah pemilik rumah harus menyiapkan alat atau sabun pembersih?",
        a: "Sama sekali TIDAK. Tim kami datang membawa perlengkapan lengkap termasuk mesin hydro-vacuum, tangga, kain microfiber bersih baru, dan chemical pembersih khusus ramah lingkungan."
      }
    ]
  }
};

// Global active niche state
let CURRENT_NICHE = "drain_cleaning";

function getActiveConfig() {
  return BUSINESS_CONFIGS[CURRENT_NICHE] || BUSINESS_CONFIGS.drain_cleaning;
}

function setNiche(nicheKey) {
  if (BUSINESS_CONFIGS[nicheKey]) {
    CURRENT_NICHE = nicheKey;
    return true;
  }
  return false;
}
