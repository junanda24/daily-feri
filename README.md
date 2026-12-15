# FERI! — Nakhoda Kepri

Game kampanye 7 hari jadi nakhoda feri di Kepulauan Riau, berangkat dari Batam:
pilih rute, baca cuaca dan kabar pelabuhan, angkut penumpang, kemudikan feri
menghindari pompong, karang, dan kapal kargo, sandar dengan mulus, lalu pakai
labanya buat upgrade kapal. Di akhir hari ke-7 kamu dapat gelar — dari Nakhoda
Magang sampai Raja Selat Riau.

Artifact: `feri-nakhoda-kepri` (dibuka lewat kartu artifact di app Muse) ·
Rilis: 16 Desember 2026 · Repo: https://github.com/junanda24/daily-feri

## Kenapa ide ini

Yang bikin game ini beda: ini perairan rumah sendiri. Rute dan tarifnya ASLI
tarif BP Batam 2026 — Tanjung Uban Rp63.500, Tanjung Pinang Rp80.500, Tanjung
Balai Karimun Rp132.000, Benan Rp212.000, Dabo Singkep Rp306.000, Tarempa
Rp494.000 (ringkasan sistem tiket resmi via batam.co.id, dibaca 14 Des 2026).
Di program "1 Hari 1 Project" darat sudah banyak (ojol, angkot, mudik), tapi
laut Kepri belum pernah. Dan ini bukan tycoon klik-klik: ada skill mengemudi
nyata — ngebut itu cepat tapi BBM boros kuadrat, penumpang terguncang saat
ombak, dan sandar terlalu kencang bikin dermaga heboh.

## Fitur

- **6 rute asli terbuka bertahap** — hari 1 Tanjung Uban + Tanjung Pinang
  (Sri Bintan Pura), hari 2 Karimun (dari Sekupang), hari 3 Benan, hari 4 Dabo
  Singkep, hari 5 Tarempa. Rute jauh tarifnya gede tapi penumpangnya sedikit,
  cuacanya lebih galak, rintangannya lebih rapat.
- **Cuaca + Kabar Pelabuhan tiap hari** — Cerah/Berawan/Ombak/Hujan Badai plus
  modifier acak (libur panjang, festival di satu tujuan, harga BBM naik, ombak
  utara) yang mengubah permintaan dan biaya sebelum kamu pilih rute.
- **Pelayaran top-down** — kemudi kiri/kanan, gas/rem (14–48), pompong, karang,
  kapal kargo melintas, cincin titik navigasi bonus Rp100.000, dorongan
  gelombang saat cuaca buruk, screen shake, teks melayang, klakson WebAudio.
- **Sandar itu skill** — tiba dengan kecepatan ≤24 = sandar mulus (+kepuasan),
  >36 = sandar kasar (kepuasan turun, lambung penyok). Tepat waktu dapat bonus,
  terlambat penumpang ngomel.
- **Ekonomi jujur** — pendapatan tiket penumpang × tarif asli, biaya BBM
  (sebanding kuadrat kecepatan), retribusi pelabuhan, kru Rp500.000/hari,
  perbaikan kerusakan. Laporan keuangan rinci tiap hari.
- **Bengkel upgrade** — Mesin, Kursi Tambahan (+20), Lambung Baja, Stabilizer
  (masing-masing 2 level) + perbaikan lambung. Reputasi mengikuti kepuasan
  penumpang dan memengaruhi permintaan besoknya.
- **Gelar + rekor** — gelar akhir dari saldo + reputasi, rekor saldo terbaik
  tersimpan di localStorage. Karam (lambung 0) dan bangkrut (saldo negatif)
  mengakhiri kampanye lebih awal.

## Cara main

- **HP (touch):** tahan tombol KIRI/KANAN buat belok, GAS/REM buat kecepatan,
  atau seret horizontal di layar lautnya.
- **Keyboard:** panah kiri/kanan atau A/D (kemudi), panah atas/bawah atau W/S
  (gas/rem), P atau Esc (jeda).

## Menjalankan dari source

Game ini satu file statis, tanpa build step dan tanpa dependensi:

```bash
open src/index.html
# atau
python3 -m http.server 8000 --directory src
```

Verifikasi mandiri (jsdom, kampanye 7 hari penuh + jalur karam/bangkrut,
60 pemeriksaan):

```bash
node tests/verify.js   # butuh jsdom; path di skrip menunjuk instalasi lokal penulis
```

## Tech stack

- HTML + CSS + JavaScript vanilla, canvas 2D (semua visual prosedural, tanpa
  aset eksternal), DOM untuk HUD/menu/tombol. Tanpa backend.
- Satu loop `requestAnimationFrame` + delta time; state machine eksplisit
  (menu → rute → berlayar → hasil → bengkel → final/gameover); satu objek state
  `window.S`; localStorage hanya lewat modul `store`; API `window.__FERI__`
  (termasuk `step(dt)` deterministik) untuk verifikasi otomatis.
- Suara WebAudio oscillator (klakson, benturan, bonus, sandar), bisa dimatikan.

## Struktur folder

```
2026-12-16-feri/
├── README.md
├── src/
│   └── index.html        # game lengkap (hasil export artifact)
├── tests/
│   └── verify.js         # harness verifikasi jsdom (60 pemeriksaan)
└── openspec/
    └── changes/archive/2026-12-16-feri/
        ├── proposal.md
        ├── design.md
        ├── tasks.md
        └── specs/feri/spec.md
```

## Catatan saat build

- Spawn rintangan dibuat berbasis jarak (bukan waktu) supaya rute jauh seperti
  Tarempa tidak mustahil; ambang gelar diskalakan ke ekonomi rute jauh.
- Bot verifikasi yang menyapu kemudi buta masih menabrak 3–9 kali per hari tapi
  tetap menyelesaikan 7 hari (saldo akhir contoh run: Rp41.355.329, gelar
  Laksamana Kepri) — pemain manusia yang benar-benar menghindar akan jauh lebih
  bersih dan bisa mengejar Raja Selat Riau.
- Sengaja tidak dibuat: rute internasional (Singapura/Johor — tarif & imigrasi
  beda urusan), mode dua pemain, leaderboard online (butuh backend).
- Semua aset visual original hasil gambar kode; nama pelabuhan dan tarif adalah
  fakta publik, tidak ada aset pihak ketiga.
