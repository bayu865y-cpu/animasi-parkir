import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FPS, SHOT_REAL, WORDS} from '../timing';

type CharDef = {
	name: string;
	role: string;
	color: string;
	x: number;
	y: number;
	expr?: string;
};

type ShotDef = {
	id: string;
	title: string;
	subtitle: string;
	label: string;
	subLabel: string;
	bg: string;
	ground: string;
	chars: CharDef[];
	car: boolean;
	timerBox: boolean;
	stopwatch: boolean;
	cable: boolean;
	workshop: boolean;
};

const SHOTS: ShotDef[] = [
	{
		id: 'hook',
		title: '1 · HOOK',
		subtitle: 'Tukang parkir santai duduk main HP — mobil berhenti 5 menit, tarif langsung melonjak.',
		label: '5 MENIT',
		subLabel: 'RP 20.000',
		bg: '#7ec8e3',
		ground: '#5b8c5a',
		chars: [{name: 'Tukang Parkir', role: 'pelaku · santai', color: '#e67e22', x: 220, y: 300, expr: 'santai'}],
		car: true,
		timerBox: false,
		stopwatch: false,
		cable: false,
		workshop: false,
	},
	{
		id: 'boss',
		title: '2 · BOSS',
		subtitle: 'Juru tagih menyapa pelanggan sambil senyum-senyum sendiri.',
		label: 'BARU MASUK',
		subLabel: 'RP 20.000',
		bg: '#8fd0e8',
		ground: '#5b8c5a',
		chars: [
			{name: 'Rudi', role: 'juru tagih', color: '#27ae60', x: 280, y: 300, expr: 'senyum'},
			{name: 'Tukang Parkir', role: 'pelaku · nyender', color: '#e67e22', x: 780, y: 300, expr: 'santai'},
		],
		car: true,
		timerBox: false,
		stopwatch: false,
		cable: false,
		workshop: false,
	},
	{
		id: 'victim1',
		title: '3 · KORBAN',
		subtitle: 'Pengendara kaget: "Baru lima menit kok dua puluh ribu?"',
		label: '5 MENIT',
		subLabel: 'LONJAK RP 20.000',
		bg: '#f2c14e',
		ground: '#6b7c8c',
		chars: [
			{name: 'Pengendara', role: 'korban · kaget', color: '#2980b9', x: 260, y: 300, expr: 'kaget'},
			{name: 'Tukang Parkir', role: 'pelaku', color: '#e67e22', x: 820, y: 300, expr: 'senyum'},
		],
		car: true,
		timerBox: false,
		stopwatch: false,
		cable: false,
		workshop: false,
	},
	{
		id: 'victim2',
		title: '4 · BENGKEL',
		subtitle: 'Montir: servis lampu Rp150 ribu aman. Tapi tagihan parkir tetap bengkak.',
		label: 'SERVIS 150RB',
		subLabel: 'TARIF TETAP BENGKAK',
		bg: '#b8c4cc',
		ground: '#4a4a4a',
		chars: [
			{name: 'Montir', role: 'bengkel', color: '#7f8c8d', x: 280, y: 300, expr: 'tenang'},
			{name: 'Pengendara', role: 'korban', color: '#2980b9', x: 820, y: 300, expr: 'kesal'},
		],
		car: true,
		timerBox: false,
		stopwatch: false,
		cable: false,
		workshop: true,
	},
	{
		id: 'proof',
		title: '5 · BUKTI',
		subtitle: 'Papan tarif resmi terpajang jelas, tapi warga mengeluh jam parkir selalu lompat.',
		label: 'TARIF RESMI',
		subLabel: 'JAM LOMPAT',
		bg: '#a8d8ea',
		ground: '#5b8c5a',
		chars: [
			{name: 'Pengendara', role: 'warga', color: '#2980b9', x: 260, y: 300, expr: 'kesal'},
			{name: 'Rudi', role: 'juru tagih', color: '#27ae60', x: 820, y: 300, expr: 'senyum'},
		],
		car: false,
		timerBox: false,
		stopwatch: false,
		cable: false,
		workshop: false,
	},
	{
		id: 'check',
		title: '6 · PEMBUKTIAN',
		subtitle: 'Pengendara balik bawa petugas dan stopwatch: 8 menit terbaca 45 menit.',
		label: '8 MENIT ASLI',
		subLabel: 'TERBACA 45 MENIT',
		bg: '#f2c14e',
		ground: '#6b7c8c',
		chars: [
			{name: 'Petugas', role: 'membuktikan', color: '#2c3e50', x: 260, y: 300, expr: 'tegas'},
			{name: 'Pengendara', role: 'korban', color: '#2980b9', x: 820, y: 300, expr: 'lega'},
		],
		car: true,
		timerBox: false,
		stopwatch: true,
		cable: false,
		workshop: false,
	},
	{
		id: 'found',
		title: '7 · KETEMU',
		subtitle: 'Petugas mengikuti kabel dan menemukan kotak timer nyambung ke HP. Pelaku berhenti senyum.',
		label: 'KOTAK TIMER',
		subLabel: 'NYAMBUNG KE HP',
		bg: '#e74c3c',
		ground: '#3d3d3d',
		chars: [
			{name: 'Petugas', role: 'menemukan', color: '#2c3e50', x: 240, y: 300, expr: 'tegas'},
			{name: 'Tukang Parkir', role: 'pelaku · ketahuan', color: '#e67e22', x: 840, y: 300, expr: 'panik'},
		],
		car: false,
		timerBox: true,
		stopwatch: false,
		cable: true,
		workshop: false,
	},
	{
		id: 'explain',
		title: '8 · PENJELASAN',
		subtitle: 'Alat tagih itu tidak menghitung waktu asli — dia hanya mengikuti kotak timer, menitnya lari duluan.',
		label: 'MENIT LARI',
		subLabel: 'SINYAL TIMER',
		bg: '#9b59b6',
		ground: '#3d3d3d',
		chars: [
			{name: 'Petugas', role: 'menjelaskan', color: '#2c3e50', x: 260, y: 300, expr: 'tegas'},
			{name: 'Tukang Parkir', role: 'pelaku', color: '#e67e22', x: 820, y: 300, expr: 'panik'},
		],
		car: false,
		timerBox: true,
		stopwatch: false,
		cable: true,
		workshop: false,
	},
	{
		id: 'end',
		title: '9 · AKHIR',
		subtitle: 'Pelaku berkeringat saat ditanya petugas. Juru tagih tetap nyengir: "Baru masuk ya, Kak."',
		label: 'TERTANGKAP',
		subLabel: 'BARU MASUK YA, KAK',
		bg: '#34495e',
		ground: '#2c3e50',
		chars: [
			{name: 'Petugas', role: 'bertanya', color: '#ecf0f1', x: 220, y: 300, expr: 'tegas'},
			{name: 'Tukang Parkir', role: 'pelaku · berkeringat', color: '#e67e22', x: 560, y: 300, expr: 'berkeringat'},
			{name: 'Rudi', role: 'juru tagih · nyengir', color: '#27ae60', x: 920, y: 300, expr: 'nyengir'},
		],
		car: false,
		timerBox: false,
		stopwatch: false,
		cable: false,
		workshop: false,
	},
];

const SHOT_ORDER = SHOTS.map((s) => s.id);

function currentShotIndex(t: number): number {
	let idx = 0;
	for (let i = 0; i < SHOT_ORDER.length; i++) {
		if (t >= SHOT_REAL[SHOT_ORDER[i]]) {
			idx = i;
		}
	}
	return idx;
}

const Character: React.FC<{def: CharDef; frame: number; index: number}> = ({def, frame, index}) => {
	const {fps} = useVideoConfig();
	const entrance = spring({frame: frame - index * 6, fps, config: {damping: 12}});
	const y = interpolate(entrance, [0, 1], [60, 0]);
	const opacity = interpolate(entrance, [0, 1], [0, 1]);
	return (
		<div
			style={{
				position: 'absolute',
				left: def.x,
				top: def.y + y,
				width: 150,
				textAlign: 'center',
				opacity,
			}}
		>
			<div
				style={{
					width: 84,
					height: 84,
					borderRadius: '50%',
					backgroundColor: def.color,
					border: '5px solid #fff',
					margin: '0 auto',
					position: 'relative',
				}}
			>
				<div style={{position: 'absolute', left: 20, top: 30, width: 10, height: 10, borderRadius: '50%', backgroundColor: '#222'}} />
				<div style={{position: 'absolute', right: 20, top: 30, width: 10, height: 10, borderRadius: '50%', backgroundColor: '#222'}} />
				<div
					style={{
						position: 'absolute',
						left: 28,
						top: 52,
						width: 28,
						height: 12,
						borderBottom: '4px solid #222',
						borderRadius: '0 0 20px 20px',
					}}
				/>
				{def.expr === 'berkeringat' ? (
					<>
						<div style={{position: 'absolute', left: -6, top: 6, width: 14, height: 18, borderRadius: '50%', backgroundColor: '#5dade2'}} />
						<div style={{position: 'absolute', right: -6, top: 14, width: 12, height: 16, borderRadius: '50%', backgroundColor: '#5dade2'}} />
					</>
				) : null}
			</div>
			<div
				style={{
					width: 110,
					height: 110,
					borderRadius: '18px 18px 8px 8px',
					backgroundColor: def.color,
					margin: '-8px auto 0',
					opacity: 0.92,
				}}
			/>
			<div
				style={{
					marginTop: 8,
					backgroundColor: 'rgba(0,0,0,0.65)',
					color: '#fff',
					borderRadius: 10,
					padding: '6px 8px',
					fontSize: 20,
					fontWeight: 800,
					lineHeight: 1.15,
				}}
			>
				{def.name}
				<div style={{fontSize: 14, fontWeight: 500, color: '#facc15'}}>{def.role}</div>
				{def.expr ? <div style={{fontSize: 14, fontWeight: 500, color: '#fff', opacity: 0.85}}>({def.expr})</div> : null}
			</div>
		</div>
	);
};

const Car: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
	const bob = Math.sin((frame / FPS) * 2) * 3;
	return (
		<div style={{position: 'absolute', left: x, top: y + bob}}>
			<div style={{width: 260, height: 62, backgroundColor: '#2a5f9a', borderRadius: 16, border: '4px solid #fff', position: 'relative'}}>
				<div style={{position: 'absolute', left: 30, top: -34, width: 150, height: 40, backgroundColor: '#2a5f9a', borderRadius: '16px 16px 0 0', border: '4px solid #fff', borderBottom: 'none'}} />
				<div style={{position: 'absolute', left: 48, top: -26, width: 60, height: 26, backgroundColor: '#bfe8ff', borderRadius: 6}} />
				<div style={{position: 'absolute', right: 48, top: -26, width: 60, height: 26, backgroundColor: '#bfe8ff', borderRadius: 6}} />
			</div>
			<div style={{position: 'absolute', left: 34, top: 56, width: 46, height: 46, borderRadius: '50%', backgroundColor: '#111', border: '5px solid #888'}} />
			<div style={{position: 'absolute', right: 34, top: 56, width: 46, height: 46, borderRadius: '50%', backgroundColor: '#111', border: '5px solid #888'}} />
		</div>
	);
};

export const Parkir: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const shotIdx = currentShotIndex(t);
	const shot = SHOTS[shotIdx];
	const shotStart = SHOT_REAL[shot.id];
	const shotEnd = shotIdx + 1 < SHOTS.length ? SHOT_REAL[SHOTS[shotIdx + 1].id] : 68.5;
	const localFrame = frame - Math.round(shotStart * FPS);
	const boardScale = spring({frame: localFrame, fps, config: {damping: 10}});

	const words = WORDS.filter((w) => w[1] >= shotStart && w[1] < shotEnd);
	const pulse = shot.timerBox ? 1 + 0.18 * Math.sin((frame / FPS) * Math.PI * 2 * 1.5) : 1;
	const blink = shot.timerBox ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0.25) : 1;

	const mm = Math.floor(t / 60);
	const ss = Math.floor(t % 60);
	const timecode = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;

	return (
		<AbsoluteFill style={{backgroundColor: '#111827', fontFamily: 'Arial, Helvetica, sans-serif', overflow: 'hidden'}}>
			{/* Langit / latar */}
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${shot.bg} 0%, ${shot.bg} 62%, ${shot.ground} 62%, ${shot.ground} 100%)`}} />
			<div style={{position: 'absolute', left: 1080, top: 40, width: 90, height: 90, borderRadius: '50%', backgroundColor: '#fde68a'}} />
			{/* Bangunan */}
			<div style={{position: 'absolute', left: 60, top: 180, width: 150, height: 260, backgroundColor: 'rgba(255,255,255,0.28)', borderRadius: 8}} />
			<div style={{position: 'absolute', right: 60, top: 150, width: 170, height: 290, backgroundColor: 'rgba(255,255,255,0.22)', borderRadius: 8}} />
			{shot.workshop ? (
				<div style={{position: 'absolute', left: 470, top: 120, width: 340, height: 120, backgroundColor: '#7f8c8d', borderRadius: 10, color: '#fff', fontSize: 34, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					BENGKEL
				</div>
			) : null}
			{/* Jalan */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 500, height: 10, backgroundColor: 'rgba(255,255,255,0.7)'}} />

			{/* Judul shot + waktu */}
			<div style={{position: 'absolute', left: 32, top: 24, backgroundColor: 'rgba(0,0,0,0.72)', color: '#fff', borderRadius: 12, padding: '10px 16px', fontSize: 26, fontWeight: 900}}>
				{shot.title}
				<span style={{marginLeft: 14, fontSize: 18, fontWeight: 600, color: '#facc15'}}>{timecode} / 01:08</span>
			</div>
			<div style={{position: 'absolute', right: 32, top: 24, backgroundColor: 'rgba(0,0,0,0.72)', color: '#fff', borderRadius: 12, padding: '10px 16px', fontSize: 20, fontWeight: 700}}>
				Frame {frame} / 2055
			</div>

			{/* Papan tarif */}
			<div
				style={{
					position: 'absolute',
					left: 380,
					top: 96,
					width: 520,
					backgroundColor: '#142642',
					border: '5px solid #facc15',
					borderRadius: 16,
					textAlign: 'center',
					padding: '14px 10px',
					transform: `scale(${interpolate(boardScale, [0, 1], [0.7, 1])})`,
				}}
			>
				<div style={{color: '#facc15', fontSize: 44, fontWeight: 900, lineHeight: 1.05}}>{shot.label}</div>
				<div style={{color: '#fff', fontSize: 30, fontWeight: 800, lineHeight: 1.15}}>{shot.subLabel}</div>
			</div>

			{/* Subjudul / narasi shot */}
			<div style={{position: 'absolute', left: 32, right: 32, top: 228, textAlign: 'center', color: '#fff', fontSize: 24, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.7)'}}>{shot.subtitle}</div>

			{/* Karakter */}
			{shot.chars.map((c, i) => (
				<Character key={c.name} def={c} frame={localFrame} index={i} />
			))}

			{/* Mobil */}
			{shot.car ? <Car x={shot.id === 'hook' ? 480 : 500} y={shot.id === 'victim2' ? 430 : 420} frame={frame} /> : null}

			{/* Stopwatch */}
			{shot.stopwatch ? (
				<div style={{position: 'absolute', left: 560, top: 300, width: 160, height: 160, borderRadius: '50%', backgroundColor: '#fff', border: '8px solid #111', textAlign: 'center'}}>
					<div style={{fontSize: 20, fontWeight: 800, marginTop: 18}}>STOPWATCH</div>
					<div style={{fontSize: 30, fontWeight: 900, color: '#c0392b'}}>8 : 45</div>
					<div style={{fontSize: 16, fontWeight: 700}}>MENIT</div>
				</div>
			) : null}

			{/* Kabel + kotak timer */}
			{shot.cable ? (
				<div style={{position: 'absolute', left: 430, top: 470, width: 420, height: 6, backgroundColor: '#e74c3c', transform: 'rotate(-4deg)'}} />
			) : null}
			{shot.timerBox ? (
				<div
					style={{
						position: 'absolute',
						left: 540,
						top: 380,
						width: 200,
						height: 130,
						backgroundColor: '#111',
						border: '5px solid #e74c3c',
						borderRadius: 14,
						textAlign: 'center',
						paddingTop: 14,
						transform: `scale(${pulse})`,
					}}
				>
					<div style={{color: '#facc15', fontSize: 26, fontWeight: 900}}>KOTAK TIMER</div>
					<div style={{color: '#fff', fontSize: 20, fontWeight: 700, marginTop: 6}}>ke HP</div>
					<div style={{width: 22, height: 22, borderRadius: '50%', backgroundColor: '#e74c3c', margin: '10px auto 0', opacity: blink}} />
				</div>
			) : null}

			{/* Karaoke kata-kata */}
			<div
				style={{
					position: 'absolute',
					left: 48,
					right: 48,
					bottom: 64,
					backgroundColor: 'rgba(0,0,0,0.72)',
					borderRadius: 14,
					padding: '14px 18px',
					textAlign: 'center',
					lineHeight: 1.5,
					minHeight: 86,
				}}
			>
				{words.map(([word, start, end]) => {
					const active = t >= start && t <= end;
					const spoken = t > end;
					return (
						<span
							key={`${word}-${start}`}
							style={{
								display: 'inline-block',
								color: active ? '#facc15' : spoken ? '#d1d5db' : '#ffffff',
								fontSize: active ? 36 : 28,
								fontWeight: active ? 900 : 600,
								marginRight: 10,
								transform: active ? 'scale(1.08)' : 'scale(1)',
							}}
						>
							{word}
						</span>
					);
				})}
			</div>

			{/* Progress bar */}
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, backgroundColor: 'rgba(0,0,0,0.6)'}}>
				<div style={{width: `${(frame / 2055) * 100}%`, height: '100%', backgroundColor: '#facc15'}} />
			</div>
			<div style={{position: 'absolute', left: 48, bottom: 28, color: '#fff', fontSize: 18, fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.8)'}}>
				ANIMASI PARKIR · 68,5 detik · 9 shot
			</div>
		</AbsoluteFill>
	);
};
