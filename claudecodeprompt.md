# Prompt untuk Claude Code — Rebuild Kariz Tour & Travel jadi Multi-Page (ala Viator/GetYourGuide)

> Cara pakai: buka terminal di folder repo `kariz-tourandtravel`, jalanin `claude`, terus copy-paste seluruh isi file ini sebagai prompt pertama.

---

## Konteks

Ini repo website travel & tour bernama **Kariz Tour & Travel**, sekarang live di `https://rizkywidodo.github.io/kariz-tourandtravel/`. Kondisi sekarang: 1 halaman panjang (single-page, section-anchor) berisi armada, kenapa kami, paket trip, cara booking, FAQ, kontak.

Aku mau rebuild jadi terasa seperti platform marketplace tour beneran (referensi: Viator, GetYourGuide) — banyak pilihan tour yang bisa di-browse & dibandingkan, ada banyak "kategori/cabang" pilihan kayak Viator (bukan cuma 5 paket doang), tiap tour punya halaman detail sendiri — tapi tetap simple: **tanpa payment gateway, tanpa login/akun user, tanpa backend/database**. Semua booking tetap end-to-end lewat WhatsApp. Ini murni static site yang di-deploy ke GitHub Pages.

**Scope area untuk fase ini: fokus Jabodetabek dulu** (Jakarta, Bogor, Depok, Tangerang, Bekasi, dan destinasi terdekat yang masih terjangkau one-day/weekend trip dari Jabodetabek seperti Puncak & Anyer). Struktur situsnya tetap dibuat scalable — nanti kalau mau nambah kota/area lain (Bandung, Jogja, dst) tinggal nambah data, gak perlu ubah struktur.

## Tujuan Utama

Ubah dari 1 halaman jadi struktur multi-page dengan pengalaman browsing kayak marketplace tour: ada halaman katalog/listing semua paket, tiap paket punya halaman detail sendiri yang informatif dan meyakinkan (mirip listing Viator), dan navigasi antar halaman yang jelas.

## Struktur Halaman yang Diminta

1. **Home (`/`)**
   - Hero section (headline, sub-headline, CTA "Lihat Semua Paket" & "Chat WhatsApp")
   - Kategori/tipe trip unggulan (Day Trip, Weekend Trip, Corporate, Sewa Armada) — masing-masing klik ke listing yang sudah difilter
   - Grid "Paket Populer" (4-6 card, klik ke halaman detail masing-masing)
   - Section kenapa pilih kami, cara booking singkat, kontak/footer

2. **Katalog / Listing Semua Paket (`/tours` atau `/paket`)**
   - Grid card semua paket tour (ambil dari data terpusat, jangan hardcode berulang — lihat bagian "Struktur Data" di bawah)
   - Filter/sort di sisi kiri atau atas: **kategori** (lihat daftar kategori di bawah), **area/destinasi** (Jakarta, Bogor, Depok, Tangerang, Bekasi, Puncak, Anyer, dll), rentang harga, durasi
   - Tiap card menampilkan: foto, nama tour, durasi, kapasitas, harga mulai dari, badge kategori, badge area
   - Klik card → ke halaman detail tour
   - Ini halaman paling penting buat kesan "banyak pilihan kayak Viator" — makin banyak variasi kategori & area yang bisa di-filter, makin kerasa marketplace-nya (bukan cuma daftar 5 paket)

3. **Halaman Detail Tour (`/tours/[slug]`)** — ini yang paling penting, contoh referensi gaya Viator (https://www.viator.com/tours/Rome/...):
   - Galeri foto (bisa carousel sederhana atau grid, minimal 3-5 foto per tour)
   - Judul, badge kategori, durasi, kapasitas, area
   - Ringkasan singkat (2-3 kalimat "kenapa tour ini worth it")
   - **Highlights** (bullet list poin-poin utama, misal "Kunjungi 3 spot ikonik", "Include tiket masuk", dst)
   - **Itinerary** (breakdown jam per jam atau per lokasi, kayak "08:00 - Penjemputan", "10:00 - Kebun Teh", dst)
   - **Termasuk / Tidak Termasuk** (Included / Excluded) dua kolom
   - **Info penting** (meeting point, apa yang harus dibawa, kebijakan cuaca/reschedule)
   - Sidebar sticky (di desktop) berisi harga, kapasitas, tombol besar "Chat WhatsApp untuk Booking" (link wa.me dengan pesan otomatis nyebut nama tour)
   - Section "Tour Lain yang Mungkin Kamu Suka" (related packages, 3 card dari kategori sama)

4. **Tentang Kami (`/about`)**
   - Cerita singkat, armada (Hiace, mobil, bus kalau ada), value proposition

5. **Kontak (`/contact`)**
   - Form-less, cukup info WA, email, IG, area layanan + CTA WhatsApp besar

## Kategori & Variasi Paket (biar katalognya berasa "banyak pilihan" kayak Viator)

Jangan cuma bikin ulang 5 paket lama. Bikin katalog awal dengan variasi kategori berikut, isi tiap kategori dengan beberapa tour spesifik (bukan cuma 1 generik) — semua dalam radius Jabodetabek + destinasi terdekat yang masih masuk akal one-day/weekend trip dari Jabodetabek:

- **City Tour Jakarta** — misal: Jakarta Old Town (Kota Tua) Half Day, Jakarta Heritage & Museum Tour, Jakarta Modern Landmark Tour (Monas, GBK, dll)
- **Wisata Alam & Outdoor** — Kebun Raya Bogor & Curug, Puncak Tea Garden Tour, Situ Gunung/Sukabumi day trip, Anyer/Carita beach day trip
- **Kuliner & Budaya** — Jakarta Food Crawl (Glodok/Kota Tua), Betawi Culinary & Heritage Tour, Bogor Kuliner Tour
- **Family & Rekreasi** — Ancol/Dufan transport package, TMII day trip, Taman Safari Bogor day trip
- **Religi/Halal Tour** — Masjid Istiqlal & sekitar, ziarah/religi tour custom
- **Private/Romantic** — Private sunset tour, honeymoon day trip custom
- **Corporate & Group** — Corporate Outbound & Gathering, MICE transport package, Study Tour Sekolah
- **Sewa Armada Saja (tanpa itinerary)** — Sewa Hiace + Driver (harian/jam), Sewa Mobil + Driver, Sewa Bus (kalau ada armada)
- **Airport & Antar-Jemput** — Antar-jemput Bandara (Soekarno-Hatta/Halim), Transport Titik ke Titik dalam Jabodetabek

Target minimal **12-18 tour item** di data awal (boleh lebih), tersebar di kategori-kategori di atas, biar halaman katalog kerasa penuh pilihan kayak Viator — bukan cuma 5 card kosong. Isi konten tiap tour (highlights, itinerary, included/excluded, harga) boleh estimasi masuk akal berdasarkan pola paket yang sudah ada, yang penting formatnya konsisten dan gampang aku edit belakangan.

## Struktur Data (PENTING — biar gak duplikasi kode per tour)

Jangan hardcode tiap tour jadi HTML terpisah manual. Buat satu sumber data terpusat (misal `data/tours.json` atau `src/data/tours.js`) berisi array object tour, contoh field:

```json
{
  "slug": "day-trip-puncak-bogor",
  "title": "Day Trip Puncak & Bogor",
  "category": "wisata-alam",
  "area": "Bogor & Puncak",
  "duration": "1 hari",
  "capacity": "s.d. 15 orang",
  "priceFrom": 1500000,
  "priceNote": "per mobil, belum termasuk tiket wisata",
  "images": ["..."],
  "summary": "...",
  "highlights": ["...", "..."],
  "itinerary": [{ "time": "08:00", "activity": "Penjemputan di titik kumpul" }],
  "included": ["...", "..."],
  "excluded": ["...", "..."],
  "meetingPoint": "...",
  "notes": ["..."]
}
```

Lalu halaman listing dan halaman detail di-generate dari data ini (loop/template), bukan copy-paste HTML per tour. Ini bikin nambah paket baru ke depannya tinggal nambah 1 object di data file, gak perlu bikin halaman HTML baru manual.

## Tech Stack (WAJIB, jangan zero-build/plain HTML+JS)

Pakai **Astro** sebagai static site generator — ini keputusan final, bukan opsi. Alasannya: output-nya static HTML murni (ringan, SEO-friendly), gampang bikin dynamic routes per tour dari data file (`src/pages/tours/[slug].astro`), dan gak butuh backend sama sekali jadi tetap konsisten sama batasan "no backend/database" di bawah.

Jangan pakai pendekatan plain HTML + client-side JS fetch JSON (zero-build) — biarpun itu lebih "minimal dependency", untuk kasus ini kualitas SEO dan struktur multi-page (banyak halaman detail tour) lebih penting, dan Astro tetap ringan/gak nambah kompleksitas berarti untuk kebutuhan ini.

Setup yang diharapkan:
- Project Astro standar (`npm create astro@latest`), data tour di `src/data/tours.js` atau `.json`
- Dynamic route `src/pages/tours/[slug].astro` yang generate halaman detail dari data
- GitHub Actions workflow yang build & deploy otomatis ke GitHub Pages saat push ke branch utama (pakai `astro build` lalu deploy folder `dist/`)

## Desain / UX

- Ambil inspirasi **layout & UX** dari Viator/GetYourGuide: card dengan foto besar di atas, info ringkas di bawah, harga jelas, badge kategori dengan warna beda-beda. Cuma pola layout-nya aja yang ditiru, bukan identitas visualnya.
- **Arah tema visual: premium, mahal, elegan** — bukan earthy/rustic/hijau-alam lagi. Vibe yang dikejar kayak brand travel high-end (contoh referensi rasa: Belmond, Aman Resorts, atau airline premium) — clean, spacious, sedikit warna aksen (misal deep navy/charcoal/gold-accent atau monokrom elegan), tipografi rapi dengan whitespace yang lega, foto besar berkualitas jadi fokus utama.
- Hindari kesan "warung/UMKM sewa mobil" — harus kerasa kayak brand travel yang bisa dipercaya buat harga menengah-atas, meskipun operasionalnya tetap sewa Hiace/armada lokal.
- Mobile-first — mayoritas calon customer buka dari HP.
- Semua tombol booking konsisten mengarah ke WhatsApp dengan pesan otomatis yang menyebut nama tour spesifik.

## Migrasi Konten

Pindahin & pecah konten yang sudah ada di halaman single-page sekarang (armada, kenapa kami, 5 paket trip, cara booking, FAQ, kontak) ke struktur baru di atas — jangan hilang informasinya, cuma dipecah ke halaman & format yang lebih rapi. 5 paket yang sudah ada tetap dipakai sebagai bagian dari katalog baru (lengkapi field yang belum ada seperti highlights, itinerary, included/excluded), lalu **tambahkan tour-tour baru** sesuai daftar kategori & variasi di atas supaya katalognya jadi jauh lebih kaya pilihan.

## Batasan (jangan dibikin)

- Jangan bikin sistem payment/checkout online
- Jangan bikin user login/akun
- Jangan bikin backend/database — tetap static site
- Jangan install dependency berat yang gak perlu — utamakan solusi native/minimal (kalau ada plugin "ponytail" atau semacamnya terpasang di environment ini, ikuti prinsipnya: reuse dulu sebelum nulis kode baru, hindari boilerplate/dependency yang gak perlu)

## Output yang Diharapkan

Setelah selesai, situs bisa dijalankan lokal untuk preview, dan siap di-build/deploy ke GitHub Pages tanpa perubahan manual tambahan dariku.
