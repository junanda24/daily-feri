# FERI! — Nakhoda Kepri

## Apa
Game manajemen + kemudi kapal 7 hari: pemain jadi nakhoda feri di Kepulauan Riau,
berangkat dari Batam (Telaga Punggur / Sekupang) ke Tanjung Uban, Tanjung Pinang,
Tanjung Balai Karimun, Benan, Dabo Singkep, dan Tarempa. Tiap hari pilih rute,
baca cuaca + kabar pelabuhan, angkut penumpang, kemudikan feri menghindari pompong,
karang, dan kapal kargo, sandar dengan mulus, lalu pakai laba buat upgrade kapal.

## Kenapa mengejutkan
Junan tinggal di Batam — ini game tentang perairan rumahnya sendiri, dengan rute dan
tarif ASLI BP Batam 2026 (Tg. Uban Rp63.500, Tg. Pinang Rp80.500, Karimun Rp132.000,
Benan Rp212.000, Dabo Rp306.000, Tarempa Rp494.000; sumber: batam.co.id ringkasan
sistem tiket resmi, dibaca 14 Des 2026). Belum pernah ada di program ini (yang sudah:
ojol, angkot, mudik darat — laut Kepri belum). Bukan tycoon klik-klik: ada skill
mengemudi nyata (kecepatan vs BBM vs guncangan vs ketepatan waktu vs sandar mulus).

## Bentuk & backend
Game web artifact statis (canvas 2D + DOM HUD), mobile-first, tanpa backend —
rekor cukup di localStorage. Semua visual digambar prosedural, aset original.
IP check: nama pelabuhan/tarif adalah fakta publik; tidak ada aset pihak ketiga.
Copy Bahasa Indonesia natural, tanpa emoji di label (anti-AI-slop).
