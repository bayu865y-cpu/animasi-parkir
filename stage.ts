import {TOTAL, shotAt, ease, type V3} from '../../engine/core/clock';
import {autoGaze, carOn, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type ParkirState = {
  label: string;
  subLabel: string;
  pulse?: number;
  showTimerBox?: boolean;
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  parkir: ParkirState;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  let parkir: ParkirState = {label: '5 MENIT', subLabel: 'RP 20.000'};

  switch (s.name) {
    case 'hook':
      K.push({p: [-1.5, 0, 14.4], ry: Math.PI, col: '#2a5f9a'});
      P.push(
        {who: 'youngman', p: [-3.2, 0, 6.2], act: 'idle', expr: 'smug', gaze: 'cam'},
        {who: 'rudi', p: [-1.8, 0, 8.8], act: 'wave', expr: 'happy'}
      );
      parkir = {label: '5 MENIT', subLabel: 'RP 20.000'};
      break;

    case 'boss':
      P.push(
        {who: 'youngman', p: [-3.2, 0, 6.2], ...seq(lf, [[0, 'idle', 'smug'], [45, 'wink', 'smug']])},
        {who: 'rudi', p: [-1.8, 0, 8.8], act: 'present', expr: 'happy', talk: true}
      );
      parkir = {label: 'BARU MASUK', subLabel: 'RP 20.000'};
      break;

    case 'victim1':
      K.push({p: [-1.5, 0, 14.4], ry: Math.PI, col: '#d0532f'});
      P.push(
        {who: 'shopper2', p: [-1.2, 0, 9.2], act: 'point', expr: 'surprised', talk: true},
        {who: 'rudi', p: [-2.4, 0, 9.0], act: 'shrug', expr: 'neutral'}
      );
      parkir = {label: '5 MENIT', subLabel: 'LONJAK RP 20.000'};
      break;

    case 'victim2':
      P.push(
        {who: 'montir', p: [19.8, 0, 6.4], act: 'present', expr: 'neutral', talk: true},
        {who: 'shopper2', p: [21.3, 0, 6.6], act: 'think', expr: 'worried'}
      );
      parkir = {label: 'SERVIS 150RB', subLabel: 'TARIF TETAP BENGKAK'};
      break;

    case 'proof':
      P.push(
        {who: 'shopper2', p: [-1.0, 0, 7.2], act: 'point', expr: 'angry'},
        {who: 'man', p: [0.4, 0, 7.2], act: 'shrug', expr: 'worried'}
      );
      parkir = {label: 'TARIF RESMI', subLabel: 'JAM LOMPAT'};
      break;

    case 'check': {
      const keys: Key[] = [[0, -6, 14.4], [90, 0, 14.4]];
      K.push(carOn(keys, lf, '#3f9a8c', Math.PI));
      P.push(
        {who: 'cop', p: [-1.4, 0, 8.8], act: 'point', expr: 'neutral'},
        {who: 'shopper2', p: [-2.7, 0, 8.8], act: 'present', expr: 'proud'}
      );
      parkir = {label: '8 MENIT ASLI', subLabel: 'TERBACA 45 MENIT'};
      break;
    }

    case 'found':
      P.push(
        {who: 'cop', p: [-3.8, 0, 6.5], act: 'point', expr: 'proud'},
        {who: 'youngman', p: [-2.6, 0, 6.2], act: 'worried', expr: 'surprised', sweat: true}
      );
      parkir = {label: 'KOTAK TIMER', subLabel: 'NYAMBUNG KE HP', showTimerBox: true, pulse: (lf % 28) / 28};
      break;

    case 'explain':
      P.push(
        {who: 'cop', p: [-3.8, 0, 6.5], act: 'present', expr: 'neutral'},
        {who: 'youngman', p: [-2.6, 0, 6.2], act: 'idle', expr: 'worried', sweat: true}
      );
      parkir = {label: 'MENIT LARI', subLabel: 'SINYAL TIMER', showTimerBox: true, pulse: (lf % 22) / 22};
      break;

    case 'end':
      P.push(
        {who: 'cop', p: [-1.4, 0, 8.8], act: 'cross', expr: 'angry'},
        {who: 'youngman', p: [-2.8, 0, 6.2], act: 'shrug', expr: 'worried', sweat: true},
        {who: 'rudi', p: [-2.1, 0, 8.8], ...seq(lf, [[0, 'idle', 'happy'], [50, 'wink', 'smug']]), gaze: 'cam'}
      );
      parkir = {label: 'TERTANGKAP', subLabel: 'BARU MASUK YA, KAK'};
      break;
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: [],
    things: {},
    clock: 15 + f / 30 / 120,
    nStoryCars: K.length,
    parkir,
  };
}
