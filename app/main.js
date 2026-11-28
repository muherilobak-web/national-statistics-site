// Nusantara dalam Angka — skrip situs.
// Semua grafik digambar di sini sebagai SVG dari data di data.js.
// Tanpa pustaka luar, tanpa permintaan jaringan.
(function () {
  var D = window.NUSANTARA || {};
  var NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function teks(parent, x, y, isi, kelas, anchor) {
    var t = el("text", { x: x, y: y, "class": kelas || "" });
    if (anchor) t.setAttribute("text-anchor", anchor);
    t.textContent = isi;
    parent.appendChild(t);
    return t;
  }
  // Format Indonesia: koma desimal, titik ribuan.
  function idNum(n, desimal) {
    var d = (desimal === undefined) ? 1 : desimal;
    var s = n.toFixed(d).replace(".", ",");
    var bagian = s.split(",");
    bagian[0] = bagian[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return bagian.join(",");
  }

  // Grafik batang tegak. Mendukung nilai negatif (batang 2020 turun ke bawah nol).
  function batangTegak(wadah, seri, satuan, desimal) {
    var W = 640, H = 300, padKiri = 56, padBawah = 34, padAtas = 28;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" });
    var nilai = seri.map(function (s) { return s.nilai; });
    var maks = Math.max.apply(null, nilai.concat([0]));
    var minim = Math.min.apply(null, nilai.concat([0]));
    var rentang = (maks - minim) || 1;
    var tinggiPlot = H - padAtas - padBawah;
    function y(v) { return padAtas + (maks - v) / rentang * tinggiPlot; }
    var nolY = y(0);
    var lebarSlot = (W - padKiri - 16) / seri.length;
    var lebarBatang = Math.min(64, lebarSlot * 0.6);
    // Garis nol dan garis atas.
    var g0 = el("line", { x1: padKiri, y1: nolY, x2: W - 8, y2: nolY, stroke: "#22302e", "stroke-width": 1.5 });
    svg.appendChild(g0);
    var gAtas = el("line", { x1: padKiri, y1: padAtas - 6, x2: W - 8, y2: padAtas - 6, stroke: "#d9cfb8", "stroke-width": 1 });
    svg.appendChild(gAtas);
    teks(svg, padKiri - 8, padAtas - 10, idNum(maks, desimal) + (satuan ? " " + satuan : ""), "sumbu", "end");
    teks(svg, padKiri - 8, nolY + 4, "0", "sumbu", "end");
    if (minim < 0) teks(svg, padKiri - 8, y(minim) + 4, idNum(minim, desimal), "sumbu", "end");
    seri.forEach(function (s, i) {
      var cx = padKiri + lebarSlot * i + lebarSlot / 2;
      var atas = Math.min(y(s.nilai), nolY);
      var tinggi = Math.abs(y(s.nilai) - nolY);
      var warna = s.warna || (s.nilai < 0 ? "#c4552d" : "#14655f");
      svg.appendChild(el("rect", {
        x: cx - lebarBatang / 2, y: atas, width: lebarBatang,
        height: Math.max(tinggi, 2), fill: warna, rx: 3
      }));
      teks(svg, cx, atas - 6, idNum(s.nilai, desimal) + (s.satuanTampil || ""), "nilai-batang", "middle");
      teks(svg, cx, H - 12, s.label, "label-batang", "middle");
    });
    wadah.innerHTML = "";
    wadah.appendChild(svg);
  }

  // Grafik batang mendatar, untuk perbandingan antarkelompok.
  function batangMendatar(wadah, seri, satuan, desimal) {
    var W = 640, baris = 34, padKiri = 150, padKanan = 90;
    var H = seri.length * baris + 24;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" });
    var maks = Math.max.apply(null, seri.map(function (s) { return s.nilai; })) || 1;
    seri.forEach(function (s, i) {
      var y = 12 + i * baris;
      var lebar = (s.nilai / maks) * (W - padKiri - padKanan);
      teks(svg, padKiri - 10, y + 17, s.label, "label-batang", "end");
      svg.appendChild(el("rect", {
        x: padKiri, y: y, width: Math.max(lebar, 2), height: 22,
        fill: s.warna || "#14655f", rx: 3
      }));
      teks(svg, padKiri + Math.max(lebar, 2) + 8, y + 17,
        idNum(s.nilai, desimal) + (s.satuanTampil || (satuan ? " " + satuan : "")), "nilai-batang");
    });
    wadah.innerHTML = "";
    wadah.appendChild(svg);
  }

  // ---- Navigasi ponsel ----
  var tombolMenu = document.querySelector(".tombol-menu");
  var nav = document.getElementById("nav-utama");
  if (tombolMenu && nav) {
    tombolMenu.addEventListener("click", function () {
      var terbuka = nav.classList.toggle("terbuka");
      tombolMenu.setAttribute("aria-expanded", terbuka ? "true" : "false");
    });
  }

  // ---- Grafik Beranda + pengalih metrik ----
  var wadahUtama = document.getElementById("grafik-utama");
  var judulUtama = document.getElementById("judul-grafik-utama");
  var ketUtama = document.getElementById("ket-grafik-utama");
  function gambarMetrik(metrik) {
    if (!wadahUtama || !D.ekonomi) return;
    if (metrik === "pdb") {
      batangTegak(wadahUtama, [
        { label: "2024", nilai: 22139.0, satuanTampil: " triliun Rp", warna: "#14655f" }
      ], "", 1);
      if (judulUtama) judulUtama.textContent = "PDB harga berlaku 2024";
      if (ketUtama) ketUtama.textContent = "Rp22.139,0 triliun (BPS, 2024) — setara US$1,40 triliun (World Bank WDI, 2024). Angka 2023 bersifat sementara dan 2024 bersifat sangat sementara (BPS).";
    } else if (metrik === "perkapita") {
      batangTegak(wadahUtama, [
        { label: "2024", nilai: 78.6, satuanTampil: " juta Rp", warna: "#14655f" }
      ], "", 1);
      if (judulUtama) judulUtama.textContent = "PDB per kapita 2024";
      if (ketUtama) ketUtama.textContent = "Rp78,6 juta (BPS, 2024) — setara US$4.925; dalam paritas daya beli (PPP) US$16.472 (World Bank WDI, 2024).";
    } else {
      batangTegak(wadahUtama, D.ekonomi.pertumbuhan.map(function (p) {
        return { label: String(p.tahun), nilai: p.nilai, satuanTampil: "%" };
      }), "%", 1);
      if (judulUtama) judulUtama.textContent = "Pertumbuhan ekonomi riil 2020–2024";
      if (ketUtama) ketUtama.textContent = "Persen per tahun. 2020 minus 2,1 persen — tahun pandemi. Sumber: World Bank WDI; angka BPS sejalan.";
    }
  }
  var tombolMetrik = document.querySelectorAll("[data-metrik]");
  tombolMetrik.forEach(function (b) {
    b.addEventListener("click", function () {
      tombolMetrik.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      gambarMetrik(b.getAttribute("data-metrik"));
    });
  });
  if (wadahUtama) gambarMetrik("pertumbuhan");

  // ---- Grafik-grafik halaman lain (satu fungsi per wadah) ----
  function isi(id, fn) {
    var w = document.getElementById(id);
    if (w) fn(w);
  }
  isi("grafik-usia", function (w) {
    batangMendatar(w, [
      { label: "0–14 tahun", nilai: 24.6, satuanTampil: "%" },
      { label: "15–64 tahun", nilai: 68.1, satuanTampil: "%", warna: "#c4552d" },
      { label: "65 tahun ke atas", nilai: 7.3, satuanTampil: "%" }
    ], "%", 1);
  });
  isi("grafik-harapan-hidup", function (w) {
    batangMendatar(w, [
      { label: "Perempuan", nilai: 73.4, satuanTampil: " tahun", warna: "#c4552d" },
      { label: "Laki-laki", nilai: 69.2, satuanTampil: " tahun" },
      { label: "Rata-rata", nilai: 71.3, satuanTampil: " tahun", warna: "#d9a441" }
    ], "tahun", 1);
  });
  isi("grafik-pertumbuhan-ekonomi", function (w) {
    batangTegak(w, D.ekonomi.pertumbuhan.map(function (p) {
      return { label: String(p.tahun), nilai: p.nilai, satuanTampil: "%" };
    }), "%", 1);
  });
  isi("grafik-kemiskinan-tren", function (w) {
    batangTegak(w, [
      { label: "Mar 2024", nilai: 9.0, satuanTampil: "%" },
      { label: "Sep 2024", nilai: 8.57, satuanTampil: "%", warna: "#c4552d" }
    ], "%", 2);
  });
  isi("grafik-kemiskinan-kota-desa", function (w) {
    batangTegak(w, [
      { label: "Kota, Mar 2024", nilai: 7.1, satuanTampil: "%" },
      { label: "Desa, Mar 2024", nilai: 11.8, satuanTampil: "%", warna: "#c4552d" },
      { label: "Kota, Sep 2024", nilai: 6.66, satuanTampil: "%" },
      { label: "Desa, Sep 2024", nilai: 11.34, satuanTampil: "%", warna: "#c4552d" }
    ], "%", 2);
  });
  isi("grafik-ump", function (w) {
    batangMendatar(w, D.harga.ump.map(function (u) {
      return { label: u.provinsi, nilai: u.tahun2025 / 1000000, satuanTampil: " juta Rp", warna: u.provinsi === "DKI Jakarta" ? "#c4552d" : "#14655f" };
    }), "juta Rp", 2);
  });
  isi("grafik-susenas", function (w) {
    batangMendatar(w, [
      { label: "Makanan", nilai: 1153404 / 1000000, satuanTampil: " juta Rp" },
      { label: "Bukan makanan", nilai: 1809008 / 1000000, satuanTampil: " juta Rp", warna: "#c4552d" },
      { label: "Total", nilai: 2962412 / 1000000, satuanTampil: " juta Rp", warna: "#d9a441" }
    ], "juta Rp", 2);
  });
  isi("grafik-provinsi", function (w) {
    batangMendatar(w, D.provinsi.map(function (p, i) {
      return { label: p.nama, nilai: p.penduduk / 1000000, satuanTampil: " juta jiwa", warna: i === 0 ? "#c4552d" : "#14655f" };
    }), "juta jiwa", 1);
  });

  // ---- Pengalih satuan Rp / US$ di halaman Ekonomi ----
  var tombolSatuan = document.querySelectorAll("[data-satuan]");
  var nilaiTukar = document.querySelectorAll("[data-rp][data-usd]");
  function aturSatuan(satuan) {
    nilaiTukar.forEach(function (n) {
      n.textContent = satuan === "usd" ? n.getAttribute("data-usd") : n.getAttribute("data-rp");
    });
    tombolSatuan.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-satuan") === satuan ? "true" : "false");
    });
  }
  tombolSatuan.forEach(function (b) {
    b.addEventListener("click", function () { aturSatuan(b.getAttribute("data-satuan")); });
  });

  // ---- Tabel Provinsi: urutkan + cari ----
  var cari = document.getElementById("cari-provinsi");
  var urut = document.getElementById("urut-provinsi");
  var tubuh = document.getElementById("tubuh-provinsi");
  var pesanKosong = document.getElementById("pesan-provinsi-kosong");
  function terapkanProvinsi() {
    if (!tubuh) return;
    var baris = Array.prototype.slice.call(tubuh.querySelectorAll("tr"));
    var kata = cari ? cari.value.trim().toLowerCase() : "";
    var mode = urut ? urut.value : "penduduk-turun";
    baris.sort(function (a, b) {
      if (mode === "nama") return a.dataset.nama.localeCompare(b.dataset.nama, "id");
      if (mode === "penduduk-naik") return (+a.dataset.penduduk) - (+b.dataset.penduduk);
      if (mode === "pangsa-turun") return (+b.dataset.pangsa) - (+a.dataset.pangsa);
      return (+b.dataset.penduduk) - (+a.dataset.penduduk);
    });
    var terlihat = 0;
    baris.forEach(function (r) {
      var cocok = !kata || r.dataset.nama.toLowerCase().indexOf(kata) !== -1;
      r.style.display = cocok ? "" : "none";
      if (cocok) terlihat++;
      tubuh.appendChild(r);
    });
    if (pesanKosong) pesanKosong.style.display = terlihat === 0 ? "" : "none";
  }
  if (cari) cari.addEventListener("input", terapkanProvinsi);
  if (urut) urut.addEventListener("change", terapkanProvinsi);
  if (tubuh) terapkanProvinsi();
})();
