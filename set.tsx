import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage, ParkirState} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

const FONT = '"Archivo Black", Impact, sans-serif';

function makeBoardTex(p: ParkirState): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#142642';
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#facc15';
  g.lineWidth = 10;
  g.strokeRect(10, 10, 492, 236);

  g.fillStyle = '#facc15';
  g.textAlign = 'center';
  g.font = `900 58px ${FONT}`;
  g.fillText(p.label, 256, 102);

  g.fillStyle = '#ffffff';
  g.font = `900 42px ${FONT}`;
  g.fillText(p.subLabel, 256, 182);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const ParkirProps: React.FC<{p: ParkirState}> = ({p}) => {
  const boardTex = useMemo(() => makeBoardTex(p), [p.label, p.subLabel]);

  return (
    <group>
      {/* Papan Tarif / Status HD */}
      <group position={[-2.4, 2.2, 6.1]}>
        <mesh position={[0, -1.1, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 2.2, 12]} />
          <meshToonMaterial color="#374151" />
        </mesh>
        <mesh>
          <boxGeometry args={[1.1, 0.56, 0.06]} />
          <meshToonMaterial color="#111827" />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.02, 0.48]} />
          <meshBasicMaterial map={boardTex} />
        </mesh>
      </group>

      {/* Kotak Timer Tersembunyi & Pulsa Cahaya */}
      {p.showTimerBox && (
        <group position={[-4.15, 1.25, 6.3]}>
          <mesh>
            <boxGeometry args={[0.28, 0.22, 0.12]} />
            <meshToonMaterial color="#1f2937" />
          </mesh>
          <mesh position={[0.06, 0.02, 0.07]}>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshBasicMaterial color="#22c55e" />
          </mesh>
        </group>
      )}

      {p.pulse !== undefined &&
        [0, 1, 2, 3].map((i) => {
          const u = (p.pulse! + i / 4) % 1;
          return (
            <mesh key={i} position={[-4.1 + u * 1.6, 1.25 + Math.sin(u * Math.PI) * 0.35, 6.3 + u * 2.2]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
          );
        })}
    </group>
  );
};

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => (
  <>
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => (
      <Car key={i} c={c} />
    ))}
    <ParkirProps p={st.parkir} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
