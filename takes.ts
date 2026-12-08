import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  tarifBoard: [[-2.4, 2.2, 6.1], 0.35],
  timerBox: [[-4.15, 1.25, 6.3], 0.25],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'tukang parkir santai main HP & mobil berhenti',
    keys: [K(R.hook, ['youngman', 'rudi'], 'MS', 24, 5, 42, {push: 1.06})],
  },
  {
    name: 'boss',
    why: 'juru tagih menyapa pelanggan',
    keys: [K(R.boss, 'rudi', 'MCU', -18, 4, 38, {push: 1.05})],
  },
  {
    name: 'victim1',
    why: 'pengendara kaget tarif melonjak',
    keys: [K(R.victim1, 'shopper2', 'MCU', 20, 4, 38, {push: 1.06})],
  },
  {
    name: 'victim2',
    why: 'cek bengkel namun tagihan parkir tetap bengkak',
    keys: [K(R.victim2, ['montir', 'shopper2'], 'MS', 15, 5, 42, {push: 1.04})],
  },
  {
    name: 'proof',
    why: 'insert papan tarif resmi & keluhan warga',
    keys: [
      K(R.proof, 'prop:tarifBoard', 'CU', 0, 4, 34, {push: 1.07, ecu: true}),
      K(T('proof', 'warga'), ['shopper2', 'man'], 'MS', 12, 5, 40, {move: 'arc', lead: 0.25, dur: 0.6}),
    ],
  },
  {
    name: 'check',
    why: 'petugas & pengendara mengecek durasi mobil',
    keys: [K(R.check, ['cop', 'shopper2'], 'MS', 25, 5, 42, {push: 1.05})],
  },
  {
    name: 'found',
    why: 'insert kotak timer tersembunyi & reaksi pelaku',
    keys: [
      K(R.found, 'prop:timerBox', 'CU', 0, 4, 34, {push: 1.08, ecu: true}),
      K(T('found', 'Pelaku'), 'youngman', 'MCU', 18, 4, 38, {move: 'arc', lead: 0.25, dur: 0.6}),
    ],
  },
  {
    name: 'explain',
    why: 'penjelasan pulsa timer yang bikin menit lari duluan',
    keys: [K(R.explain, 'prop:timerBox', 'CU', 0, 3, 32, {push: 1.08, ecu: true})],
  },
  {
    name: 'end',
    why: 'konfrontasi & callback penutup',
    keys: [
      K(R.end, ['cop', 'youngman', 'rudi'], 'MS', 22, 5, 42, {push: 1.04}),
      K(T('end', 'Baru'), 'rudi', 'MCU', -12, 3, 36, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
