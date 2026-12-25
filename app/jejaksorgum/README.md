# Jejak Sorgum

Jalankan `npm run dev`, lalu buka `/jejaksorgum`. Parameter `?tahap=sustain#siklus` dapat memakai setiap ID tahap di data.ts.

- regions.json memuat naskah wilayah, tautan publik, tahun, tahap, dan statistik provinsi dari arahan editorial 23 Desember 2026. Periksa tautan dan cakupan sebelum memperbarui angka.
- data.ts memuat tahap, produk, verifiedSupply dan impactMetrics. Publikasikan hanya ringkasan yang sudah diizinkan, beserta rujukan publik. Jangan memasukkan data pribadi, identitas pemasok yang belum disetujui atau dokumen pembelian internal.
- public/jejak memuat ilustrasi yang dipisahkan dari East Java Sorghum, From Field to Table (AI, 3 × 2), kontur ladang dan peta. Perbarui kredit di page.tsx bila gambar diganti.

## Geometri

Siluet indonesia.svg berasal dari Natural Earth v5.1.2, ne_10m_admin_0_countries.geojson, ADMIN Indonesia, domain publik. Cincin luar disederhanakan dengan toleransi 0,025 derajat. Proyeksi equirectangular memakai x = (bujur − 94) × 20 dan y = (7 − lintang) × 20 pada bidang 1000 × 500.

Setiap kode di points.json merujuk pada [kabupaten, bujur, lintang, x tombol, y tombol]. Titik ilustratif di dalam kabupaten diperiksa dengan uji titik dalam poligon terhadap Indonesia dan geoBoundaries gbOpen IDN ADM2 2020, IDN-ADM2-22746128 (BPS, World Food Programme, OCHA ROAP, CC BY 3.0 IGO). Koordinat tidak mewakili kebun. Empat garis penunjuk di Jawa disusun dari barat ke timur agar area sentuh terpisah.

- https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_10m_admin_0_countries.geojson
- https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM2/
- https://creativecommons.org/licenses/by/3.0/igo/

Sorotan tujuh provinsi di provinces.json disederhanakan dari geoBoundaries gbOpen IDN ADM1 2017 (IDN-ADM1-65028918), © kontributor OpenStreetMap dan Wambacher. Data turunan ini tersedia dengan lisensi ODbL 1.0, https://opendatacommons.org/licenses/odbl/1-0/. Proyeksi dan toleransi sama dengan peta dasar.

## Ilustrasi pembuka

ImageGen bawaan, dikonversi ke WebP. Keduanya ilustrasi, tanpa atribusi pemasok.

- public/jejak/ladang.webp — Panorama editorial fotografis 16:9 ladang sorgum Jawa Timur menjelang senja, pegunungan samar di kejauhan. Di sepertiga kanan, petani Indonesia usia 50-an berkemeja hijau lumut dan bercaping, terlihat dari pinggang ke atas, tersenyum alami sambil memeriksa satu malai sorgum besar berbulir padat merah kecokelatan di tangannya. Posisikan wajah pada x 73%, y 34%. Daun lebar hijau, cahaya keemasan dari samping, tekstur realistis. Separuh kiri tenang, lebih gelap dengan ladang sedikit di luar fokus untuk ruang teks. Tanpa tulisan, logo, gandum, padi atau jagung.
- public/jejak/seduh.webp — Foto editorial sinematik 16:9, close up proses meracik kopi seduh dingin Indonesia. Di sepertiga kanan gambar, gelas kaca bening lebar berisi kopi susu dingin warna karamel dengan es batu jernih dan embun segar, sirup gula sorgum cokelat keemasan mengalir tipis dari ujung teko kaca kecil di atas kanan ke gelas dan membentuk pusaran lembut. Cahaya pagi hangat menyinari gelas dari belakang. Satu malai sorgum berbulir merah kecil tergeletak di meja kayu. Latar kedai kayu gelap yang kabur, sisi kiri tenang dan gelap untuk ruang teks. Naturalis, menggugah selera, gaya fotografi majalah kuliner. Tanpa tulisan, tanpa merek, tanpa tangan.
