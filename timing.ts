export const FPS = 30;
export const OLD_TOTAL = 1680;

export const WORDS: [string, number, number][] = [
  ['Tukang', 0.2, 0.55], ['parkir', 0.6, 0.95], ['ini', 1.0, 1.25], ['kelihatan', 1.3, 1.75],
  ['santai', 1.8, 2.2], ['duduk', 2.25, 2.55], ['di', 2.6, 2.75], ['kursi', 2.8, 3.15],
  ['sambil', 3.2, 3.55], ['main', 3.6, 3.9], ['HP,', 3.95, 4.3], ['padahal', 4.4, 4.8],
  ['tiap', 4.85, 5.15], ['mobil', 5.2, 5.55], ['berhenti', 5.6, 6.0], ['lima', 6.05, 6.35],
  ['menit', 6.4, 6.75], ['tarifnya', 6.8, 7.25], ['langsung', 7.3, 7.7], ['melonjak', 7.75, 8.2],
  ['jadi', 8.25, 8.55], ['dua', 8.6, 8.9], ['puluh', 8.95, 9.25], ['ribu.', 9.3, 9.75],

  ['Kerjanya', 10.1, 10.55], ['cuma', 10.6, 10.9], ['nyender', 10.95, 11.35], ['di', 11.4, 11.55],
  ['bangku,', 11.6, 12.0], ['senyum-senyum', 12.05, 12.65], ['sendiri,', 12.7, 13.1], ['sementara', 13.15, 13.65],
  ['juru', 13.7, 14.0], ['tagih', 14.05, 14.4], ['di', 14.45, 14.6], ['depan', 14.65, 15.0],
  ['nyapa:', 15.05, 15.45], ['Baru', 15.5, 15.8], ['masuk', 15.85, 16.2], ['ya,', 16.25, 16.45], ['Kak.', 16.5, 16.9],

  ['Pengendara', 17.3, 17.85], ['mobil', 17.9, 18.25], ['ngetok', 18.3, 18.7], ['kaca', 18.75, 19.1],
  ['sambil', 19.15, 19.5], ['melongo:', 19.55, 20.05], ['Lho,', 20.1, 20.4], ['baru', 20.45, 20.75],
  ['lima', 20.8, 21.1], ['menit', 21.15, 21.5], ['kok', 21.55, 21.8], ['dua', 21.85, 22.15],
  ['puluh', 22.2, 22.5], ['ribu?', 22.55, 23.0],

  ['Di', 23.4, 23.6], ['bengkel', 23.65, 24.05], ['dekat', 24.1, 24.45], ['situ,', 24.5, 24.85],
  ['montir', 24.9, 25.3], ['cuma', 25.35, 25.65], ['ngecek', 25.7, 26.1], ['mesin:', 26.15, 26.55],
  ['Aman,', 26.6, 26.95], ['Mas,', 27.0, 27.35], ['servis', 27.4, 27.8], ['lampu', 27.85, 28.2],
  ['Rp150', 28.25, 28.8], ['ribu.', 28.85, 29.25], ['Tapi', 29.3, 29.6], ['tagihan', 29.65, 30.1],
  ['parkir', 30.15, 30.5], ['tetep', 30.55, 30.9], ['bengkak.', 30.95, 31.45],

  ['Papan', 31.8, 32.15], ['tarif', 32.2, 32.55], ['resmi', 32.6, 33.0], ['terpajang', 33.05, 33.55],
  ['jelas,', 33.6, 34.0], ['tapi', 34.05, 34.35], ['warga', 34.4, 34.75], ['saling', 34.8, 35.15],
  ['kirim', 35.2, 35.55], ['keluhan', 35.6, 36.05], ['karena', 36.1, 36.45], ['jam', 36.5, 36.8],
  ['parkirnya', 36.85, 37.35], ['selalu', 37.4, 37.75], ['lompat.', 37.8, 38.25],

  ['Sore', 38.6, 38.95], ['harinya', 39.0, 39.4], ['pengendara', 39.45, 40.0], ['balik', 40.05, 40.4],
  ['bawa', 40.45, 40.75], ['petugas', 40.8, 41.25], ['dan', 41.3, 41.55], ['stopwatch.', 41.6, 42.2],
  ['Baru', 42.25, 42.55], ['delapan', 42.6, 43.0], ['menit,', 43.05, 43.45], ['tagihannya', 43.5, 44.05],
  ['sudah', 44.1, 44.45], ['lompat', 44.5, 44.9], ['jadi', 44.95, 45.25], ['empat', 45.3, 45.65],
  ['puluh', 45.7, 46.0], ['lima', 46.05, 46.35], ['menit.', 46.4, 46.85],

  ['Petugas', 47.2, 47.65], ['ngikutin', 47.7, 48.2], ['kabel', 48.25, 48.6], ['tipis', 48.65, 49.0],
  ['di', 49.05, 49.2], ['samping', 49.25, 49.65], ['dinding', 49.7, 50.1], ['dan', 50.15, 50.4],
  ['nemu', 50.45, 50.8], ['kotak', 50.85, 51.2], ['timer', 51.25, 51.6], ['nyambung', 51.65, 52.1],
  ['ke', 52.15, 52.35], ['HP.', 52.4, 52.75], ['Pelaku', 52.8, 53.2], ['langsung', 53.25, 53.65],
  ['berhenti', 53.7, 54.1], ['senyum.', 54.15, 54.6],

  ['Soalnya', 54.9, 55.35], ['alat', 55.4, 55.7], ['tagih', 55.75, 56.1], ['itu', 56.15, 56.4],
  ['enggak', 56.45, 56.8], ['ngitung', 56.85, 57.25], ['waktu', 57.3, 57.65], ['asli,', 57.7, 58.1],
  ['dia', 58.15, 58.4], ['cuma', 58.45, 58.75], ['nurut', 58.8, 59.15], ['kotak', 59.2, 59.55],
  ['tadi', 59.6, 59.9], ['yang', 59.95, 60.2], ['bikin', 60.25, 60.55], ['menitnya', 60.6, 61.05],
  ['lari', 61.1, 61.4], ['duluan.', 61.45, 61.9],

  ['Saat', 62.2, 62.5], ['ditanya', 62.55, 62.95], ['petugas,', 63.0, 63.5], ['pelaku', 63.55, 63.95],
  ['berkeringat,', 64.0, 64.6], ['dan', 64.65, 64.9], ['juru', 64.95, 65.25], ['tagihnya', 65.3, 65.75],
  ['tetep', 65.8, 66.15], ['nyengir:', 66.2, 66.7], ['Baru', 66.75, 67.05], ['masuk', 67.1, 67.45],
  ['ya,', 67.5, 67.7], ['Kak.', 67.75, 68.2],
];

export const CAPS: [number, number][] = WORDS.map((_, i) => [i, i]);

export const SHOT_START: Record<string, number> = {
  hook: 0,
  boss: 300,
  victim1: 516,
  victim2: 699,
  proof: 951,
  check: 1155,
  found: 1413,
  explain: 1644,
  end: 1863,
};

export const SHOT_REAL: Record<string, number> = {
  hook: 0.0,
  boss: 10.0,
  victim1: 17.2,
  victim2: 23.3,
  proof: 31.7,
  check: 38.5,
  found: 47.1,
  explain: 54.8,
  end: 62.1,
};

export const WORDS_REAL = WORDS;
export const END_REAL = 68.5;
export const VOICE_END = 68.5;
export const WARP: [number, number][] = [[0, 0], [68.5, 68.5]];
export const warp = (t: number) => t;
