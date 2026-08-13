# Rencana Konten Website — [Nama Travel]

> Ganti semua teks dalam kurung siku `[ ]` dengan data asli sebelum go-live. File ini adalah draft copy + struktur halaman, review dulu sebelum masuk ke HTML.

## Info Dasar (isi ini duluan, sisanya ngikut)
- Nama bisnis: **[Nama Travel]**
- Tagline: **Sewa Hiace & Paket Wisata Jabodetabek, Nyaman & Terpercaya**
- Nomor WA (format 62): **[628xxxxxxxxxx]**
- Basis operasional: **Jabodetabek**
- Armada: **Hiace (10–15 seat)**, bisa ditambah armada partner kalau butuh kapasitas lebih besar
- Email (opsional): **[email@domain.com]**
- Instagram (opsional): **[@namatravel]**

---

## Struktur Halaman (Single Page Site)

1. **Hero / Header**
   - Nama bisnis + tagline
   - CTA utama: tombol "Chat via WhatsApp" (langsung buka wa.me dengan pesan otomatis)
   - Sub-teks singkat: armada Hiace, area Jabodetabek, harga transparan

2. **Kenapa Pilih Kami**
   - Armada Hiace terawat & driver berpengalaman
   - Harga jelas, no hidden cost
   - Fleksibel: day trip, weekend trip, sampai sewa lepas driver
   - Respon cepat via WhatsApp

3. **Paket Trip** (kartu/grid, 4 contoh — edit bebas)

   | Paket | Destinasi | Durasi | Kapasitas | Estimasi Harga |
   |---|---|---|---|---|
   | Day Trip Puncak & Bogor | Kebun teh, curug, kuliner Puncak | 1 hari | s.d. 15 orang | mulai [Rp 1.500.000] / mobil |
   | Day Trip Anyer & Carita | Pantai Anyer, Carita | 1 hari | s.d. 15 orang | mulai [Rp 1.800.000] / mobil |
   | Weekend Trip Bandung | Lembang, Kawah Putih, kuliner Bandung | 2 hari 1 malam | s.d. 15 orang | mulai [Rp 3.500.000] / mobil (belum termasuk hotel) |
   | Corporate Outbound & Gathering | Custom sesuai kebutuhan kantor | Custom | Custom (armada bisa ditambah) | Hubungi untuk penawaran |
   | Sewa Hiace + Driver | Custom (dalam/luar kota) | Harian / per jam | s.d. 15 orang | mulai [Rp 900.000] / 10 jam |

   *Catatan: harga contoh di atas placeholder, ganti sesuai kalkulasi BBM + tol + driver + margin kalian.*

4. **Cara Booking** (biar orang gak bingung tanpa sistem payment online)
   1. Chat via WhatsApp, sebutkan tanggal & tujuan
   2. Tim konfirmasi ketersediaan armada & harga
   3. DP untuk lock jadwal (nominal & metode transfer disebutkan lewat WA)
   4. Pelunasan H-1 atau di hari H (sesuai kesepakatan)

5. **Testimoni** (opsional, isi kalau sudah ada — kalau belum, bisa dihide dulu)
   - Placeholder: "Pelayanan ramah, armada bersih, driver on time! — [Nama Klien]"

6. **FAQ Singkat**
   - Apakah harga sudah termasuk BBM & tol? → [jawab sesuai kebijakan]
   - Bisa sewa tanpa paket wisata (cuma armada + driver)? → Bisa
   - Minimal booking berapa hari sebelumnya? → [isi kebijakan]
   - Metode pembayaran? → Transfer bank, konfirmasi via WhatsApp

7. **Kontak / Footer**
   - Tombol besar "Chat WhatsApp Sekarang"
   - Nomor WA, email, IG (jika ada)
   - Area layanan: Jabodetabek & sekitarnya

---

## Catatan Teknis untuk Versi Website
- Dibuat sebagai satu file HTML (self-contained), tanpa backend/payment — semua CTA booking mengarah ke link `https://wa.me/[nomor]?text=[pesan otomatis]`.
- Bisa dihosting gratis nanti (misalnya lewat Netlify/Vercel/GitHub Pages) begitu domain/nama final sudah fix.
- Tinggal ganti nomor WA, nama bisnis, dan harga paket di file HTML — strukturnya sudah mengikuti draft di atas.
