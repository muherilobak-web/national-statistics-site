// Nusantara dalam Angka — satu tempat untuk semua angka situs ini.
// Setiap angka di sini sudah terverifikasi dari BPS atau World Bank WDI,
// dan tahunnya selalu ditampilkan di samping angka di halaman.
// Angka ditulis apa adanya; pemformatan Indonesia (koma desimal) dilakukan
// di halaman, bukan di sini, supaya grafik dan tabel memakai sumber yang sama.
window.NUSANTARA = {
  negara: "Indonesia",
  ibuKota: "Jakarta",
  bahasaResmi: "Bahasa Indonesia",
  mataUang: "Rupiah",
  luasDaratanKm2: 1892555,
  jumlahProvinsi: 38,

  penduduk: {
    totalJuta: 283.5, tahun: 2024, sumber: "World Bank WDI",
    peringkatDunia: 4,
    kepadatanPerKm2: 149,
    lajuTumbuhPersen: 0.8,
    perkotaanPersen: 58.8,
    usia014Persen: 24.6,
    usia65Persen: 7.3,
    // Usia produktif dihitung dari dua angka di atas: 100 - 24,6 - 7,3.
    usia1564Persen: 68.1,
    fertilitas: 2.1, fertilitasTahun: 2023,
    harapanHidup: 71.3,
    harapanHidupPerempuan: 73.4,
    harapanHidupLaki: 69.2
  },

  ekonomi: {
    pdbUsdTriliun: 1.40, tahun: 2024,
    pdbPerKapitaUsd: 4925,
    pdbPerKapitaPppUsd: 16472,
    gniPerKapitaAtlasUsd: 4910,
    peringkatDunia: 16,
    pdbRpTriliun: 22139.0,
    pdbPerKapitaRpJuta: 78.6,
    // Pertumbuhan ekonomi riil, persen per tahun.
    pertumbuhan: [
      { tahun: 2020, nilai: -2.1 },
      { tahun: 2021, nilai: 3.7 },
      { tahun: 2022, nilai: 5.3 },
      { tahun: 2023, nilai: 5.1 },
      { tahun: 2024, nilai: 5.0 }
    ]
  },

  kerja: {
    pengangguranPersen: 4.8, pengangguranWaktu: "Februari 2024",
    angkatanKerjaJuta: 147.1, angkatanKerjaTahun: 2025,
    informalPersen: 58, informalTahun: 2024,
    upahRataRp: 3094818, upahWaktu: "Februari 2025",
    partisipasiPerempuanPersen: 56.4, partisipasiTahun: 2024, partisipasiSumber: "BPS (Sakernas)",
    // Median penghasilan riil bulanan pekerja, sedikit di atas Rp2 juta (2024): BPS (Sakernas).
  },

  kemiskinan: {
    maret2024: { total: 9.0, jutaOrang: 25.22, kota: 7.1, desa: 11.8 },
    september2024: { total: 8.57, kota: 6.66, desa: 11.34 },
    tertinggi: { provinsi: "Papua Pegunungan", nilai: 29.66 },
    terendah: { provinsi: "Bali", nilai: 3.8 },
    gini: 34.4, giniTahun: 2025
  },

  harga: {
    inflasiPersen: 1.9, inflasiTahun: 2025,
    inflasiPanganPersen: 3.7, inflasiPanganWaktu: "Juli 2024",
    // Upah Minimum Provinsi, rupiah per bulan.
    ump: [
      { provinsi: "DKI Jakarta", tahun2025: 5396761, tahun2026: 5729876 },
      { provinsi: "Jawa Barat", tahun2025: 2191238, tahun2026: null },
      { provinsi: "DI Yogyakarta", tahun2025: 2264080, tahun2026: null },
      { provinsi: "Jawa Tengah", tahun2025: 2169349, tahun2026: null }
    ],
    // Susenas BPS, rata-rata pengeluaran per kapita sebulan, DKI Jakarta.
    susenasDki: {
      waktu: "Maret 2025",
      total: 2962412, makanan: 1153404, bukanMakanan: 1809008
    }
  },

  // Penduduk menurut provinsi, BPS 2024 (proyeksi BPS, "Laporan Jumlah
  // Penduduk Menurut Provinsi di Indonesia", BPS 2024; angka DKI Jakarta
  // dan Sulawesi Selatan dari rilis BPS 2024 yang sama). Pangsa dihitung
  // terhadap total nasional 281,6 juta jiwa (BPS 2024).
  provinsi: [
    { nama: "Jawa Barat", penduduk: 50345190, pangsa: 17.9 },
    { nama: "Jawa Timur", penduduk: 41919910, pangsa: 14.9 },
    { nama: "Jawa Tengah", penduduk: 37892280, pangsa: 13.5 },
    { nama: "Sumatera Utara", penduduk: 15588500, pangsa: 5.5 },
    { nama: "Banten", penduduk: 12431390, pangsa: 4.4 },
    { nama: "DKI Jakarta", penduduk: 10684900, pangsa: 3.8 },
    { nama: "Sulawesi Selatan", penduduk: 9463400, pangsa: 3.4 }
  ]
};
