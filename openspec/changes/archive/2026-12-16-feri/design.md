# Design

- Stack: HTML+CSS+JS vanilla satu file, canvas 2D, DOM HUD/menu. Tanpa backend.
- Arsitektur (ARCHITECTURE.md §1 static): satu objek state `window.S`, DATA terpisah
  (ROUTES, WEATHERS, EVENTS, UPGRADES), render DOM dari state, event handler tipis,
  localStorage hanya lewat modul `store`, IIFE. State buckets: lokal (semua game state),
  persisten lokal (rekor via store); tidak ada server/URL/form state.
- Loop: requestAnimationFrame + delta time, state machine menu→rute→berlayar→hasil→toko→final.
- Visual: peta laut (chart) — laut teal dalam, kertas krem, koral, kuningan; garis rute
  putus-putus, pulau prosedural di sisi, feri top-down digambar kode, wake partikel.
  Tipografi chunky rounded. Mobile-first max-width 560, tombol kemudi besar di bawah.
- Angka balance: lihat spec; target laba/hari Rp1,5–5 jt, saldo akhir wajar Rp12–30 jt.
- Test hook: `window.S` + `window.__FERI__` {ROUTES, startGame, chooseRoute, buyUpgrade,
  repairHull, startSail, step(dtSeconds), state} untuk verifikasi jsdom deterministik.
