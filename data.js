/* =====================================================
   MUTIS EXPLORE - DATA
   Ubah isi data rute di file ini.
   Semua data rute di bawah adalah SIMULASI.
   Ganti hanya dengan data yang sudah diverifikasi.
   ===================================================== */
const ROUTE_DATA = {
  A: {
    name: "Jalur A — Simulasi",
    description: "Contoh jalur untuk mendemonstrasikan cara kerja pilihan rute, titik pemberhentian, dan informasi keselamatan. Data ini bukan jalur resmi Gunung Mutis.",
    distance: "Data belum tersedia",
    duration: "Perlu verifikasi",
    elevation: "Data belum tersedia",
    stops: [
      { name: "Titik Awal", detail: "Contoh titik awal perjalanan. Pastikan lokasi awal sesuai arahan pengelola.", distance: "—", elevation: "Belum diverifikasi", x: 85, y: 340 },
      { name: "Pos 1", detail: "Contoh titik pemberhentian pertama untuk demonstrasi peta.", distance: "Simulasi", elevation: "Belum diverifikasi", x: 210, y: 280 },
      { name: "Pos 2", detail: "Contoh titik pemberhentian kedua untuk demonstrasi peta.", distance: "Simulasi", elevation: "Belum diverifikasi", x: 330, y: 220 },
      { name: "Pos 3", detail: "Contoh titik pemberhentian ketiga untuk demonstrasi peta.", distance: "Simulasi", elevation: "Belum diverifikasi", x: 455, y: 155 },
      { name: "Titik Akhir", detail: "Contoh titik akhir perjalanan. Bukan koordinat tujuan resmi.", distance: "—", elevation: "Belum diverifikasi", x: 610, y: 75 }
    ],
    safety: ["Periksa informasi dan izin dari pengelola kawasan.", "Periksa prakiraan cuaca sebelum berangkat.", "Jangan meninggalkan kelompok atau jalur yang ditentukan.", "Siapkan air, makanan, perlengkapan, dan komunikasi darurat."]
  },
  B: {
    name: "Jalur B — Simulasi",
    description: "Rute kedua ini disediakan sebagai contoh pembanding. Nama titik, jarak, waktu tempuh, dan elevasi harus diganti dengan hasil survei atau data resmi.",
    distance: "Data belum tersedia",
    duration: "Perlu verifikasi",
    elevation: "Data belum tersedia",
    stops: [
      { name: "Titik Awal", detail: "Contoh titik awal untuk rute simulasi B.", distance: "—", elevation: "Belum diverifikasi", x: 90, y: 350 },
      { name: "Pos 1", detail: "Contoh titik pemberhentian pertama rute B.", distance: "Simulasi", elevation: "Belum diverifikasi", x: 190, y: 245 },
      { name: "Pos 2", detail: "Contoh titik pemberhentian kedua rute B.", distance: "Simulasi", elevation: "Belum diverifikasi", x: 350, y: 270 },
      { name: "Pos 3", detail: "Contoh titik pemberhentian ketiga rute B.", distance: "Simulasi", elevation: "Belum diverifikasi", x: 475, y: 140 },
      { name: "Titik Akhir", detail: "Contoh titik akhir rute B. Bukan koordinat tujuan resmi.", distance: "—", elevation: "Belum diverifikasi", x: 615, y: 65 }
    ],
    safety: ["Konfirmasi jalur yang boleh dilalui kepada pengelola.", "Gunakan perlengkapan sesuai kondisi medan dan cuaca.", "Bawa kembali seluruh sampah.", "Hentikan perjalanan dan cari bantuan jika kondisi tidak aman."]
  }
};

/* Angka berikut hanya untuk contoh visual grafik elevasi.
   Jangan gunakan sebagai data ketinggian Gunung Mutis. */
const ELEVATION_DATA = {
  A: [1000, 1150, 1320, 1260, 1510, 1650],
  B: [1000, 1250, 1190, 1430, 1570, 1620]
};
