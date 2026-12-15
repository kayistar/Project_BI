# Brief UI/UX Mockup SaaS NAYAKA

Dokumen ini menjadi acuan desain mockup web NAYAKA untuk pitch deck dan validasi konsep. Mockup merepresentasikan produk SaaS analitik retensi pelanggan ritel multi-cabang; bukan POS yang menggantikan sistem kasir.

## 1. Ringkasan produk

- **Nama:** NAYAKA
- **Tagline:** “Lead Your Business Forward.”
- **Catatan nama:** beberapa dokumen kerja lama masih menggunakan nama LoyalKu; brief ini mengikuti keputusan terbaru, yaitu NAYAKA.
- **Pengguna utama:** pemilik, manajer operasional, atau tim pemasaran bisnis ritel multi-cabang yang memiliki membership dan dapat mengekspor data transaksi/POS.
- **Masalah yang dibantu:** data pelanggan dan transaksi tersebar, sehingga sulit melihat pelanggan bernilai tinggi, pelanggan yang mulai tidak aktif, serta perbedaan performa antar-outlet.
- **Nilai utama:** menyatukan data yang diekspor dari POS dan membantu tim memahami segmen pelanggan serta menentukan tindakan retensi.
- **Batasan produk:** NAYAKA adalah lapisan analitik di atas POS yang sudah digunakan. Untuk mockup ini, impor, ekspor, rekomendasi, dan integrasi hanya simulasi; jangan menampilkan seolah-olah sudah terhubung ke POS atau mengirim kampanye sungguhan.

## 2. Tujuan pengalaman

Pengguna harus dapat:

1. Memahami kondisi pelanggan dan bisnis dalam sekali lihat.
2. Menemukan segmen yang perlu ditindaklanjuti, terutama pelanggan *At Risk* dan *Hibernating*.
3. Membuka rincian segmen dan melihat rekomendasi tindakan yang relevan.
4. Memahami sumber serta asumsi di balik metrik.
5. Mengimpor contoh data secara bertahap dan mengetahui bila format datanya bermasalah.

Mockup perlu terasa profesional, meyakinkan, mudah dipahami pemilik bisnis non-teknis, dan berorientasi pada keputusan—bukan sekadar kumpulan grafik.

## 3. Pengguna dan kebutuhan

| Pengguna | Kebutuhan utama |
|---|---|
| Pemilik/CEO | Ringkasan kinerja, risiko retensi, dan perubahan dari waktu ke waktu |
| Manajer operasional | Membandingkan outlet/grup outlet dan mengetahui lokasi yang perlu perhatian |
| Tim pemasaran/CRM | Memilih segmen, memahami karakteristiknya, dan mengekspor daftar untuk ditindaklanjuti melalui kanal yang sudah dimiliki |

## 4. Struktur halaman

### A. Landing page

1. **Hero:** nama NAYAKA, tagline, penjelasan singkat, CTA “Lihat demo” dan “Cara kerja”.
2. **Masalah:** pelanggan berisiko dan perbedaan performa antar-outlet sulit terlihat dari laporan POS biasa.
3. **Solusi:** analitik RFM/CLV, segmentasi, dan rekomendasi retensi.
4. **Preview produk:** potongan dashboard dengan badge “Data demo”.
5. **Cara kerja:** ekspor data dari POS → unggah dan petakan CSV → tinjau insight → ekspor segmen untuk aktivasi.
6. **Paket:** Starter Rp499.000/bulan hingga 5 outlet; Growth Rp999.000/bulan hingga 20; Scale Rp1.999.000/bulan hingga 50; Enterprise konsultasi harga. Harga adalah hipotesis pitch, bukan tarif tervalidasi.
7. **Pendapatan tambahan (opsional/hipotesis):** onboarding dan pembersihan data khusus, integrasi POS khusus, analitik atau pendampingan tambahan. Jangan beri kesan bahwa layanan ini sudah tersedia atau wajib dibeli.
8. **Penutup:** CTA untuk melihat demo atau mengikuti pilot.

### B. Aplikasi SaaS setelah masuk

Navigasi utama yang disarankan:

- **Ringkasan**
- **Segmen pelanggan**
- **Cohort & CLV**
- **Data & impor**
- **Pengaturan**

Halaman inti mockup:

#### 1. Ringkasan

- Filter periode dan outlet untuk melihat tren pendapatan dan peringkat omzet outlet.
- KPI: total pendapatan, pelanggan unik, AOV, dan jumlah outlet.
- Grafik tren pendapatan atau pelanggan dari waktu ke waktu.
- Distribusi enam segmen RFM.
- Panel “Perlu perhatian”: jumlah pelanggan *At Risk* dan *Hibernating* beserta tautan ke rinciannya.
- Panel insight singkat, misalnya peluang menguji kampanye reaktivasi untuk segmen *Hibernating*.
- Beri keterangan bahwa KPI pelanggan/segmen tetap mencakup seluruh dataset; filter outlet hanya memengaruhi visual yang memiliki agregat outlet.

#### 2. Segmen pelanggan

- Kartu atau tabel untuk enam segmen: **Champions, Loyal, Potential Loyalist, At Risk, Hibernating, Lost**.
- Tiap segmen menampilkan jumlah pelanggan, proporsi pelanggan, proporsi pendapatan, ringkasan karakteristik, dan tindakan yang disarankan.
- Klik segmen membuka daftar pelanggan demo dengan pencarian dan ekspor CSV.
- Detail pelanggan hanya memakai ID samaran, bukan nama atau kontak pribadi.
- Jangan menampilkan satu outlet utama pada profil pelanggan; dataset memiliki transaksi lintas outlet dan pemetaan tunggal belum tervalidasi.
- Rekomendasi adalah saran untuk ditinjau pengguna; mockup tidak mengirim pesan atau memberi diskon otomatis.

#### 3. Cohort & CLV

- Tampilan cohort pembelian berdasarkan periode yang tersedia.
- Ringkasan CLV dengan definisi dan asumsi yang dapat dibuka melalui tooltip/info.
- Tandai CLV sebagai **estimasi/proxy**, bukan nilai aktual atau prediksi yang telah tervalidasi.

#### 4. Data & impor

Alur interaktif:

1. Pilih atau seret file CSV demo.
2. Tampilkan langkah pemetaan kolom, seperti ID pelanggan, tanggal transaksi, nilai transaksi, dan ID outlet.
3. Beri status validasi: berhasil, perlu diperiksa, atau gagal.
4. Tampilkan ringkasan masalah yang dapat dipahami, misalnya format tanggal tidak cocok atau kolom wajib belum dipetakan.
5. Tampilkan ringkasan pemeriksaan lokal dengan jelas; pada prototype ini file tidak dikirim, disimpan, atau diterapkan ke dashboard.

Sediakan empty state untuk pengguna yang belum mengimpor data, serta error state yang menjelaskan cara memperbaiki masalah. Jangan menampilkan pesan sukses bila proses impor hanya berupa simulasi.

## 5. Alur demo yang perlu bisa diklik

**Landing page → Lihat demo → Ringkasan → klik segmen Hibernating → lihat profil segmen dan rekomendasi → pilih beberapa pelanggan demo → ekspor CSV simulasi.**

Tambahkan alur kedua dari **Data & impor** untuk memperlihatkan pemetaan kolom dan hasil validasi. CTA, tab, filter, tooltip, tabel, dan tombol kembali harus memiliki respons yang jelas pada prototype.

## 6. Data demo dan aturan akurasi

Gunakan label yang selalu terlihat: **“Data simulasi FMCG 2022 — bukan data penjualan riil Kalbe Nutritionals.”** Jangan memakai logo atau testimoni yang menyiratkan afiliasi resmi.

Angka acuan dari proyek:

| Metrik | Nilai demo | Cara menyajikan |
|---|---:|---|
| Periode | 1 Jan–31 Des 2022 | Tampilkan sebagai rentang data |
| Baris data transaksi | 5.020 | Jangan menyebutnya 5.020 transaksi unik |
| Pelanggan | 447 | Pelanggan unik |
| Outlet/toko | 14 | 6 Modern Trade dan 8 General Trade |
| SKU | 10 | Jumlah produk |
| Pendapatan | Rp162.043.000 | Sebut sebagai total pada dataset demo |
| AOV | Rp32.279 | Sertakan tooltip definisi |
| Tidak kembali dalam 90 hari | 6,7% (30 pelanggan) | Deskriptif; jangan disebut prediksi churn |

Distribusi segmen acuan:

| Segmen | Pelanggan | Share pelanggan | Share pendapatan |
|---|---:|---:|---:|
| Champions | 63 | 14,1% | 19,9% |
| Loyal | 67 | 15,0% | 16,1% |
| Potential Loyalist | 94 | 21,0% | 16,5% |
| At Risk | 52 | 11,6% | 14,4% |
| Hibernating | 133 | 29,8% | 28,0% |
| Lost | 38 | 8,5% | 5,2% |

**Aturan penting untuk visualisasi:**

- Ikuti definisi metrik di kamus data. `TransactionID` tidak unik; jangan menjadikannya hitungan transaksi unik tanpa validasi.
- Gunakan `StoreID` sebagai identitas outlet; nama outlet yang sama dapat muncul lebih dari sekali.
- Semua perhitungan RFM memakai snapshot 1 Januari 2023 untuk data demo 2022.
- Jika skor RFM ditampilkan, jelaskan bahwa skor 1 adalah yang terbaik sesuai definisi proyek.
- CLV demo memakai proxy `AOV × Frequency × 25% margin × 2 tahun`; beri label asumsi 25% dan horizon 2 tahun.
- Churn 90 hari bersifat deskriptif, bukan model prediktif.
- Pertahankan label data simulasi pada landing page demo dan seluruh halaman aplikasi.

## 7. Arah visual

### Kesan yang ingin dibangun

**Memimpin, cerdas, terpercaya, dan membantu mengambil kendali.** Hindari tampilan terlalu ramai, terlalu “AI futuristik”, atau terlihat seperti sistem kasir.

### Rekomendasi visual awal

Gunakan warna deck sebagai titik awal, lalu samakan kembali dengan visual final:

- Plum/ungu gelap untuk identitas dan navigasi.
- Biru terang sebagai warna aksi utama dan sorotan data.
- Ivory/putih hangat sebagai latar agar dashboard tidak terasa berat.
- Hijau, amber, dan merah hanya untuk status semantik; jangan membedakan segmen hanya melalui warna.
- Tipografi sans-serif yang jelas, misalnya Inter atau Manrope; angka KPI menggunakan angka tabular bila tersedia.
- Gunakan ruang kosong, garis pemisah halus, radius kartu konsisten, dan hierarki judul yang tegas.
- Grafik harus memiliki judul, satuan, legenda, tooltip, dan keadaan tanpa data; hindari efek 3D.

Warna dan tipografi di atas merupakan rekomendasi, bukan keputusan brand yang sudah dikunci. Pastikan kontras teks memenuhi aksesibilitas.

## 8. Interaksi dan animasi

- **Landing page:** animasi *scroll reveal* ringan untuk bagian utama—opacity dan pergeseran kecil; gunakan stagger secukupnya.
- **Dashboard:** animasi hanya untuk transisi filter, pergantian tab, tooltip, dan pembaruan grafik. Jangan menggerakkan grafik terus-menerus atau membuat angka KPI berubah tanpa alasan.
- Durasi transisi singkat dan konsisten, sekitar 150–300 ms untuk interaksi aplikasi. Animasi scroll dapat sedikit lebih panjang tetapi tidak boleh menunda akses ke konten.
- Sediakan dukungan `prefers-reduced-motion`; jika aktif, matikan reveal/parallax dan gunakan transisi sederhana.
- Hindari parallax berat, animasi berulang, efek berkedip, serta animasi yang mengubah layout dan menyebabkan konten meloncat.
- Setiap interaksi harus tetap dapat digunakan dengan keyboard dan memiliki fokus yang terlihat.

## 9. Responsivitas dan aksesibilitas

- Rancang desktop terlebih dahulu untuk tabel dan grafik, lalu buat tampilan tablet dan mobile yang tetap dapat dibaca.
- Di layar kecil, ubah sidebar menjadi navigasi ringkas; jangan mengecilkan tabel sampai sulit dibaca.
- Jangan mengandalkan warna saja untuk menunjukkan status atau segmen.
- Gunakan label yang jelas untuk tombol, filter, dan input; sediakan tooltip yang juga dapat dibuka dengan keyboard.
- Pastikan kontras teks, ukuran teks, fokus keyboard, dan pesan error dapat dipahami.

## 10. Batas ruang lingkup prototype

Prototype boleh memakai data lokal/mock dan simulasi klik. Jangan menyiratkan bahwa fitur berikut sudah benar-benar berjalan:

- sinkronisasi langsung dengan POS;
- pengiriman WhatsApp/email atau kampanye otomatis;
- pembayaran dan langganan aktif;
- model AI untuk prediksi churn;
- penggunaan data pelanggan Kalbe yang nyata.

Tambahkan label “Demo”, “Data simulasi”, atau “Fitur konsep” pada titik yang relevan.

## 11. Checklist validasi desain

- [ ] Nama dan tagline menggunakan **NAYAKA — Lead Your Business Forward.**
- [ ] Tidak ada sisa nama LoyalKu pada mockup.
- [ ] Produk tampil sebagai analitik retensi yang melengkapi POS, bukan POS pengganti.
- [ ] Harga dan batas outlet sama dengan deck; add-on disebut hipotesis dan terpisah dari langganan.
- [ ] Angka demo cocok dengan kamus data dan diberi label simulasi.
- [ ] Tidak ada klaim churn prediktif atau integrasi live yang belum dibuat.
- [ ] Metrik punya definisi/tooltips dan menggunakan aturan RFM serta CLV yang disepakati.
- [ ] Alur demo utama dapat diklik dari ringkasan sampai detail segmen dan ekspor simulasi.
- [ ] Impor memiliki keadaan sukses, kosong, dan error yang jelas.
- [ ] Animasi ringan, tidak mengganggu pembacaan, dan menghormati reduced-motion.
- [ ] Tampilan desktop dan mobile diperiksa; kontras serta navigasi keyboard dapat digunakan.

## 12. Sumber keputusan proyek

- [Ringkasan proyek dan dataset](../README.md)
- [Kamus data dan definisi metrik](../docs/DATA_DICTIONARY.md)
- [Rencana kerja, harga, TAM/SAM/SOM, dan proyeksi](../RENCANA_KERJA.md)
