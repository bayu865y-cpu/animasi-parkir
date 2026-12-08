# Animasi Parkir

Animasi 68,5 detik, 9 shot, 158 kata, 30 FPS (2055 frame), 1280x720.

Cerita: tukang parkir santai main HP, tarif melonjak jadi Rp20.000 setelah 5 menit.
Petugas membuktikan 8 menit terbaca 45 menit, lalu ketemu kotak timer yang
nyambung ke HP. Penutup: "Baru masuk ya, Kak."

Proyek ini adalah proyek Remotion lengkap (render 2D murni, tanpa Three.js,
tanpa aset eksternal, tanpa audio). Komposisi `Parkir` di `src/Root.tsx`
me-render 9 shot sesuai `timing.ts`, dengan papan tarif per shot, kotak timer
berdenyut di shot found/explain, dan kata-kata karaoke yang menyala sesuai
timing 158 kata.

## File

- `timing.ts` — WORDS (158 kata), SHOT_START, SHOT_REAL, END_REAL 68.5 (jangan diubah)
- `src/index.ts` — entry Remotion (`registerRoot`)
- `src/Root.tsx` — Composition `Parkir`, 2055 frame, 30 FPS, 1280x720
- `src/Parkir.tsx` — komposisi 2D: karakter, mobil, papan tarif, kotak timer, karaoke
- `package.json` / `package-lock.json` — Remotion 4.0.549, React 18.3.1
- `remotion.config.ts` — konfigurasi render
- `stage.ts`, `takes.ts`, `set.tsx`, `solids.ts`, `look.ts` — file story 3D lama,
  TIDAK dipakai oleh komposisi render (mengimpor engine yang tidak ada di repo ini)

## Render lokal

```bash
npm install
npx remotion render Parkir out/animasi-parkir.mp4 --frames=0-2054
```

Test cepat (30 frame pertama):

```bash
npx remotion render Parkir out/test-30.mp4 --frames=0-29
```

## Render di GitHub Actions

Setiap push ke `main` menjalankan `.github/workflows/render.yml`
(`npm ci`, lalu `npx remotion render Parkir out/animasi-parkir.mp4 --frames=0-2054`)
dan mengunggah `animasi-parkir.mp4` sebagai artifact `animasi-parkir-mp4`.
Bisa juga dijalankan manual lewat `workflow_dispatch` di tab Actions.

Repo: https://github.com/bayu865y-cpu/animasi-parkir (publik, akun Bayu).
