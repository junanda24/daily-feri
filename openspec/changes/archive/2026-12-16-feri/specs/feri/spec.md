# Spec FERI!

## Kampanye
- SHALL 7 hari; tiap hari satu pelayaran; saldo awal Rp4.000.000, reputasi 75, lambung 100, kapasitas 60.
- SHALL rute terkunci bertahap: hari 1 Tg. Uban + Tg. Pinang; hari 2 Karimun; hari 3 Benan; hari 4 Dabo; hari 5 Tarempa.
- WHEN hari 7 selesai THEN gelar akhir dari saldo+reputasi; rekor tersimpan localStorage.
- WHEN lambung 0 THEN karam, game over, bisa main lagi. WHEN saldo < 0 di akhir hari THEN bangkrut, game over.

## Rute (tarif asli BP Batam 2026)
| Tujuan | Dari | Tarif | Jarak game | Permintaan dasar |
|---|---|---|---|---|
| Tanjung Uban | Telaga Punggur | 63.500 | 900 | 70 |
| Tanjung Pinang (Sri Bintan Pura) | Telaga Punggur | 80.500 | 1.200 | 85 |
| Tanjung Balai Karimun | Sekupang | 132.000 | 1.600 | 55 |
| Benan | Telaga Punggur | 212.000 | 1.900 | 35 |
| Dabo Singkep | Telaga Punggur | 306.000 | 2.300 | 30 |
| Tarempa | Telaga Punggur | 494.000 | 2.800 | 22 |

## Hari & cuaca
- SHALL tiap hari ada cuaca (Cerah/Berawan/Ombak/Hujan Badai) + kabar pelabuhan (modifier permintaan/BBM) yang tampil sebelum pilih rute.
- Permintaan = dasar × faktor reputasi × cuaca × kabar × acak 0,85–1,15; penumpang = min(permintaan, kapasitas).

## Berlayar
- SHALL feri bergerak maju; pemain mengemudi kiri/kanan (tombol sentuh besar, panah/A-D, seret di canvas) dan mengatur gas/rem (tombol + panah atas/bawah/W-S).
- SHALL rintangan: pompong (rusak 6), karang (10), kapal kargo melintas (14); tabrakan mengurangi lambung + kepuasan, ada invulnerabilitas singkat, screen shake.
- SHALL cincin titik navigasi memberi bonus Rp100.000 + kepuasan bila dilewati.
- SHALL cuaca buruk mendorong feri menyamping dan mengguncang; kecepatan tinggi saat ombak mengurangi kepuasan.
- SHALL BBM terbakar sebanding kecepatan²; tiba lebih cepat dari target = bonus, terlambat = kepuasan turun.
- WHEN progres 100% THEN sandar: kecepatan ≤24 mulus (+kepuasan), >36 kasar (−kepuasan, lambung −4).
- SHALL jeda (tombol/P/Esc), suara WebAudio bisa dimatikan, tidak ada softlock.

## Ekonomi & upgrade
- Pendapatan = penumpang × tarif + bonus; biaya = BBM (Rp12.000/L, bisa naik karena kabar) + retribusi pelabuhan + kru Rp500.000/hari + perbaikan otomatis kerusakan hari itu (Rp25.000/poin lambung hilang).
- SHALL toko upgrade antarhari: Mesin, Kursi Tambahan (+20), Lambung Baja, Stabilizer (masing-masing 2 level, harga naik), plus perbaikan lambung manual.
- Reputasi bergerak mengikuti kepuasan pelayaran dan memengaruhi permintaan besok.
