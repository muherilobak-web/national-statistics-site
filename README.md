# Nusantara dalam Angka

[![Nusantara dalam Angka](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/muherilobak-web/national-statistics-site/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/muherilobak-web/national-statistics-site/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia yang terasa seperti atlas interaktif, bukan situs instansi. Satu negara saja — Indonesia — dengan angka-angka nyata yang setiap satunya ditemani tahun dan sumbernya.

## Isinya

- **Beranda** — enam angka utama, grafik pertumbuhan 2020–2024 dengan pengalih metrik (pertumbuhan / PDB total / PDB per kapita), dan tabel fakta dasar.
- **Penduduk** — 283,5 juta jiwa (2024), kelompok usia, kepadatan, perkotaan, harapan hidup, fertilitas.
- **Ekonomi** — PDB US$1,40 triliun (2024), pertumbuhan lima tahun, pengalih satuan rupiah/dolar AS, dan catatan angka sementara BPS.
- **Ketenagakerjaan** — pengangguran 4,8% (Februari 2024), angkatan kerja, pekerja informal, upah, partisipasi perempuan.
- **Kemiskinan & Kesejahteraan** — tren Maret vs September 2024, kota vs desa, Papua Pegunungan vs Bali, Gini.
- **Harga & Daya Beli** — inflasi, UMP empat provinsi, pengeluaran per kapita Susenas DKI Jakarta.
- **Provinsi** — tujuh provinsi terpadat (BPS 2024) dengan tabel yang bisa diurutkan dan dicari.
- **Sumber & Metode** — semua sumber dengan penerbit dan tahun, plus cara membaca grafik turunan.

## Sumber angka

Badan Pusat Statistik (BPS) dan World Bank World Development Indicators (WDI). Setiap angka di halaman ditemani tahun dan sumbernya; angka turunan selalu diberi label "dihitung". Daftar lengkapnya ada di halaman Sumber & Metode.

## Menjalankan

Situs ini file statis di bawah `app/` — tanpa build step, tanpa permintaan jaringan:

```sh
python3 -m http.server 8080 --directory app
```

Lalu buka `http://localhost:8080/` di desktop atau ponsel.

## Menyerahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis `dossier.json` di sana memakai `buildDossier` dari `vendor/makefun-frontend.ts`.

## Lisensi

MIT — lihat `LICENSE`.
