# Animasi Parkir

Animasi 68,5 detik, 9 shot, 158 kata, 30 FPS (2055 frame).

Cerita: tukang parkir santai main HP, tarif melonjak jadi Rp20.000 setelah 5 menit.
Petugas membuktikan 8 menit terbaca 45 menit, lalu ketemu kotak timer yang
nyambung ke HP. Penutup: "Baru masuk ya, Kak."

## File story

- `timing.ts` — WORDS, SHOT_START, SHOT_REAL, END_REAL 68.5
- `stage.ts` — `stage(f)`, 9 case, ParkirState per shot
- `takes.ts` — 12 key kamera, PROPS tarifBoard & timerBox
- `set.tsx` — SetBefore / SetAfter, papan tarif & kotak timer
- `solids.ts` — SOLIDS / LOGIC_SOLIDS / GATE_WAIVERS
- `look.ts` — TOD day, MOOD 0, SHAFTS
- `tsconfig.json` — alias `@story/*`

## Render di GitHub (public, gratis)

Repo ini belum berisi proyek lengkap. File engine, `Root.tsx`,
`index.ts`, dan `package.json` harus ditambahkan dulu dari proyek
Remotion aslimu — file story saja tidak bisa di-render.

1. Buat repo publik kosong di github.com/new dengan nama `animasi-parkir`.
2. Pasang Muse GitHub App di repo itu.
3. Push semua file di folder ini (plus engine / Root / package.json).
4. Workflow di `.github/workflows/render.yml` akan jalan otomatis dan
   menghasilkan `animasi-parkir.mp4`.

Nama komposisi di workflow masih placeholder — ganti dengan nama
komposisi di `Root.tsx` sebelum render pertama.
