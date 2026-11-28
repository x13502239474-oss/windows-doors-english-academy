import type { ReactElement, ReactNode } from 'react';
import type { DiagramKind } from '../types';

const MINT = '#1F7C66';
const INK = '#1B1F1E';
const SILVER = '#AEB6B9';
const PALE = '#EAF5EE';

function Grid({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke={MINT} strokeOpacity="0.13" strokeWidth="0.7" />
      </pattern>
      <pattern id={`${id}-hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke={MINT} strokeOpacity="0.28" strokeWidth="0.8" />
      </pattern>
    </defs>
  );
}

function Frame({ children, title, figure, viewBox = '0 0 640 380', className = '' }: {
  children: ReactNode; title: string; figure: string; viewBox?: string; className?: string;
}) {
  const gid = `grid-${figure.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <svg viewBox={viewBox} className={`block h-auto w-full max-w-full ${className}`} role="img" aria-label={title}>
      <Grid id={gid} />
      <rect x="0" y="0" width="640" height="380" fill={`url(#${gid})`} />
      <rect x="10.5" y="10.5" width="619" height="359" fill="none" stroke={MINT} strokeOpacity="0.45" strokeWidth="1" />
      {children}
      <g transform="translate(420 336)">
        <rect x="0" y="0" width="209" height="33" fill="#FFFFFF" fillOpacity="0.9" stroke={MINT} strokeOpacity="0.6" />
        <line x1="0" y1="17" x2="209" y2="17" stroke={MINT} strokeOpacity="0.35" />
        <line x1="120" y1="0" x2="120" y2="33" stroke={MINT} strokeOpacity="0.35" />
        <text x="8" y="12" fontSize="9" fontFamily="monospace" fill={MINT} letterSpacing="1.2">{title.toUpperCase()}</text>
        <text x="8" y="28" fontSize="8" fontFamily="monospace" fill="#6B706C">WD-ACADEMY / TECHNICAL STUDY</text>
        <text x="128" y="28" fontSize="9" fontFamily="monospace" fill={INK}>{figure}</text>
      </g>
    </svg>
  );
}

const dim = (x1: number, y1: number, x2: number, y2: number, label: string, vertical = false) => (
  <g stroke={MINT} strokeWidth="0.8" fill="none">
    <line x1={x1} y1={y1} x2={x2} y2={y2} />
    {vertical ? (
      <>
        <line x1={x1 - 4} y1={y1} x2={x1 + 4} y2={y1} /><line x1={x2 - 4} y1={y2} x2={x2 + 4} y2={y2} />
        <text x={(x1 + x2) / 2 + 6} y={(y1 + y2) / 2} fontSize="9" fontFamily="monospace" fill={MINT}>{label}</text>
      </>
    ) : (
      <>
        <line x1={x1} y1={y1 - 4} x2={x1} y2={y1 + 4} /><line x1={x2} y1={y2 - 4} x2={x2} y2={y2 + 4} />
        <text x={(x1 + x2) / 2 - 14} y={y1 - 6} fontSize="9" fontFamily="monospace" fill={MINT}>{label}</text>
      </>
    )}
  </g>
);

const leader = (x: number, y: number, tx: number, ty: number, label: string, anchor: 'start' | 'end' = 'start') => (
  <g>
    <circle cx={x} cy={y} r="2.4" fill={INK} />
    <path d={`M ${x} ${y} L ${tx} ${ty} L ${anchor === 'start' ? tx + 16 : tx - 16} ${ty}`} fill="none" stroke={INK} strokeWidth="0.8" />
    <text x={anchor === 'start' ? tx + 20 : tx - 20} y={ty + 3} fontSize="9" fontFamily="monospace" fill={INK} textAnchor={anchor}>{label}</text>
  </g>
);

export function HeroBlueprint({ className = '' }: { className?: string }) {
  return (
    <Frame title="Aluminium casement window — elevation & section" figure="A-01" className={className}>
      <g className="draw-path" fill="none" stroke={INK} strokeWidth="1.4">
        <rect x="120" y="54" width="380" height="248" />
        <rect x="132" y="66" width="356" height="224" stroke={MINT} />
        <rect x="140" y="74" width="170" height="208" fill={`url(#grid-A01-hatch)`} fillOpacity="0.28" />
        <rect x="320" y="74" width="160" height="208" fill={`url(#grid-A01-hatch)`} fillOpacity="0.28" />
        <line x1="310" y1="66" x2="310" y2="290" strokeWidth="3" />
        <line x1="140" y1="178" x2="488" y2="178" strokeDasharray="4 4" stroke={MINT} />
        <circle cx="298" cy="182" r="6" fill="#fff" />
        <circle cx="298" cy="182" r="2" fill={INK} />
      </g>
      <g fill="none" stroke={SILVER} strokeWidth="1">
        <rect x="146" y="80" width="158" height="196" />
        <rect x="326" y="80" width="148" height="196" />
      </g>
      {dim(120, 40, 500, 40, 'OVERALL W')}
      {dim(110, 54, 110, 302, 'H', true)}
      {leader(310, 100, 520, 92, 'MULLION')}
      {leader(170, 90, 32, 120, 'GLAZED SASH', 'end')}
      {leader(140, 280, 30, 300, 'FRAME / SILL', 'end')}
      {leader(298, 182, 520, 190, 'HANDLE')}
      <g transform="translate(120 316)" stroke={MINT} strokeWidth="0.8" fill="none">
        <line x1="0" y1="0" x2="380" y2="0" strokeDasharray="6 4" />
        <text x="0" y="-5" fontSize="9" fontFamily="monospace" fill={MINT}>SECTION A—A</text>
      </g>
    </Frame>
  );
}

function WindowFigure() {
  return (
    <Frame title="Window anatomy" figure="K-01">
      <g stroke={INK} strokeWidth="1.3" fill="none">
        <rect x="120" y="60" width="400" height="240" />
        <rect x="134" y="74" width="372" height="212" stroke={MINT} />
        <line x1="316" y1="74" x2="316" y2="286" strokeWidth="4" />
        <rect x="142" y="82" width="164" height="196" fill={PALE} fillOpacity="0.5" />
        <rect x="326" y="82" width="172" height="196" fill={PALE} fillOpacity="0.5" />
        <circle cx="304" cy="170" r="5" fill="#fff" /><circle cx="330" cy="170" r="5" fill="#fff" />
      </g>
      {leader(316, 96, 510, 70, 'MULLION')}
      {leader(150, 100, 40, 90, 'WINDOW FRAME', 'end')}
      {leader(260, 220, 40, 235, 'WINDOW SASH', 'end')}
      {leader(430, 180, 520, 210, 'GLASS PANE')}
      {leader(130, 280, 40, 300, 'SILL', 'end')}
      {dim(120, 46, 520, 46, 'W')}
    </Frame>
  );
}

function ProfileFigure() {
  return (
    <Frame title="Thermal break aluminium profile" figure="K-02">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <path d="M 180 60 L 460 60 L 460 92 L 440 92 L 440 268 L 460 268 L 460 300 L 180 300 L 180 268 L 200 268 L 200 92 L 180 92 Z" fill="#FDFDFC" />
        <path d="M 235 92 L 235 268 M 405 92 L 405 268" stroke={MINT} strokeWidth="6" />
        <rect x="248" y="104" width="144" height="152" fill={`url(#grid-K02-hatch)`} fillOpacity="0.28" stroke={SILVER} />
        <path d="M 300 104 L 300 256 M 340 104 L 340 256" stroke={SILVER} strokeDasharray="3 3" />
        <circle cx="215" cy="80" r="5" fill="#fff" /><circle cx="425" cy="280" r="5" fill="#fff" />
      </g>
      {leader(240, 180, 500, 120, 'POLYAMIDE STRIP')}
      {leader(320, 130, 470, 180, 'PROFILE CHAMBER')}
      {leader(190, 240, 40, 250, 'WALL THICKNESS', 'end')}
      {leader(215, 80, 40, 90, 'GASKET GROOVE', 'end')}
      {dim(180, 44, 460, 44, 'PROFILE DEPTH')}
      <text x="270" y="326" fontSize="10" fontFamily="monospace" fill={MINT}>ALUMINIUM / POLYAMIDE / ALUMINIUM</text>
    </Frame>
  );
}

function GasketFigure() {
  return (
    <Frame title="Compression gasket detail" figure="K-03">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <path d="M 100 100 L 540 100 L 540 140 L 500 140 L 500 270 L 100 270 Z" fill="#FCFCFA" />
        <path d="M 300 100 L 300 270" stroke={MINT} strokeWidth="2" strokeDasharray="5 4" />
        <path d="M 320 118 C 370 118 372 150 350 172 C 372 196 366 232 320 232" stroke={INK} strokeWidth="3" fill={PALE} fillOpacity="0.6" />
        <path d="M 320 128 C 355 130 356 152 340 170 C 356 190 352 218 320 222" stroke={MINT} strokeWidth="1.5" />
        <path d="M 380 170 L 420 170 M 405 162 L 420 170 L 405 178" stroke={MINT} strokeWidth="1.5" />
        <path d="M 200 270 L 200 300 M 192 292 L 200 300 L 208 292" stroke={MINT} strokeWidth="1.5" />
      </g>
      {leader(350, 172, 450, 90, 'BULB SEAL')}
      {leader(310, 240, 40, 250, 'SASH', 'end')}
      {leader(460, 150, 500, 220, 'FRAME')}
      <text x="380" y="190" fontSize="10" fontFamily="monospace" fill={MINT}>COMPRESSION</text>
      <text x="100" y="320" fontSize="10" fontFamily="monospace" fill="#6B706C">GASKET vs WEATHERSTRIP: STATIC COMPRESSION vs CONTINUOUS PERIMETER SEAL</text>
    </Frame>
  );
}

function GlassFigure() {
  return (
    <Frame title="Insulated glass unit" figure="K-04">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <rect x="140" y="80" width="360" height="210" fill="#F9FCFE" />
        <rect x="152" y="92" width="12" height="186" fill={PALE} stroke={INK} />
        <rect x="476" y="92" width="12" height="186" fill={PALE} stroke={INK} />
        <rect x="164" y="92" width="312" height="186" fill="#EDF8F2" stroke={SILVER} strokeDasharray="4 3" />
        <rect x="164" y="86" width="312" height="10" fill="#CFE9DE" stroke={INK} />
        <rect x="164" y="274" width="312" height="10" fill="#CFE9DE" stroke={INK} />
        <circle cx="320" cy="91" r="3" fill="#fff" stroke={INK} />
      </g>
      {leader(158, 150, 40, 130, 'GLASS PANE', 'end')}
      {leader(320, 90, 500, 60, 'SPACER BAR')}
      {leader(320, 190, 500, 210, 'ARGON GAS CAVITY')}
      {leader(320, 278, 60, 320, 'SECONDARY SEALANT', 'end')}
      <text x="180" y="250" fontSize="10" fontFamily="monospace" fill={MINT}>DESICCANT IN SPACER</text>
    </Frame>
  );
}

function HardwareFigure() {
  return (
    <Frame title="Multipoint locking hardware" figure="K-05">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <rect x="150" y="60" width="340" height="250" />
        <rect x="166" y="76" width="308" height="218" stroke={MINT} />
        <line x1="470" y1="185" x2="520" y2="185" strokeWidth="3" />
        <rect x="514" y="168" width="10" height="34" fill={INK} />
        <line x1="200" y1="185" x2="440" y2="185" stroke={MINT} strokeWidth="3" />
        {[200, 270, 340, 410].map((x) => <g key={x}>
          <rect x={x - 8} y="176" width="16" height="18" fill="#fff" stroke={INK} />
          <path d={`M ${x} 194 L ${x} 210`} stroke={INK} strokeWidth="1.5" />
        </g>)}
        <circle cx="168" cy="100" r="9" fill="#fff" /><circle cx="168" cy="270" r="9" fill="#fff" />
      </g>
      {leader(519, 168, 540, 110, 'HANDLE')}
      {leader(270, 185, 200, 320, 'LOCKING POINTS')}
      {leader(168, 270, 40, 280, 'HINGE SIDE', 'end')}
      {leader(410, 180, 530, 250, 'GEARBOX')}
    </Frame>
  );
}

function ThermalFigure() {
  return (
    <Frame title="Thermal break principle" figure="K-06">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <rect x="120" y="130" width="400" height="110" fill="#F7FAFC" />
        <rect x="260" y="130" width="120" height="110" fill={PALE} stroke={MINT} strokeWidth="2" />
        <path d="M 160 185 L 250 185 M 390 185 L 480 185" stroke={MINT} strokeWidth="2" />
        {[0, 1, 2].map((i) => <g key={i} stroke="#A97B43" strokeWidth="1.5" fill="none">
          <path d={`M ${130 + i * 30} 150 q 20 35 0 70`} />
          <path d={`M ${510 - i * 30} 150 q -20 35 0 70`} />
        </g>)}
        <path d="M 300 150 L 300 220 M 340 150 L 340 220" stroke={SILVER} strokeDasharray="4 4" />
      </g>
      {leader(320, 185, 500, 90, 'POLYAMIDE BARRIER')}
      {leader(170, 150, 40, 90, 'EXTERIOR', 'end')}
      {leader(470, 220, 520, 280, 'INTERIOR')}
      <text x="120" y="300" fontSize="10" fontFamily="monospace" fill={MINT}>THERMAL BRIDGE REDUCED / U-VALUE DESCRIBES HEAT FLOW</text>
    </Frame>
  );
}

function AcousticFigure() {
  return (
    <Frame title="Sound transmission path" figure="K-07">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <rect x="360" y="90" width="18" height="200" fill={PALE} />
        <rect x="400" y="90" width="18" height="200" fill={PALE} />
        <rect x="378" y="90" width="22" height="200" fill="#EDF8F2" stroke={SILVER} strokeDasharray="3 3" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${80 + i * 30} 130 q 45 45 0 90`} stroke={MINT} strokeWidth="1.3" fill="none" />)}
        <path d="M 200 175 L 350 175 M 340 168 L 350 175 L 340 182" stroke={MINT} strokeWidth="1.5" />
        {[0, 1].map((i) => <path key={i} d={`M ${440 + i * 30} 150 q 40 25 0 50`} stroke={SILVER} strokeWidth="1.3" fill="none" />)}
      </g>
      {leader(369, 100, 470, 70, 'LAMINATED / IGU')}
      {leader(140, 175, 40, 240, 'INCIDENT SOUND', 'end')}
      <text x="80" y="300" fontSize="10" fontFamily="monospace" fill={MINT}>SOUND INSULATION = REDUCTION OF TRANSMITTED NOISE</text>
    </Frame>
  );
}

function ProcessFigure() {
  const steps = ['CUTTING', 'MACHINING', 'ASSEMBLY', 'GLAZING', 'QC'];
  return (
    <Frame title="Fabrication workflow" figure="K-08">
      <g>
        {steps.map((s, i) => {
          const x = 56 + i * 112;
          return (
            <g key={s}>
              <rect x={x} y="130" width="92" height="74" fill={i === 2 ? PALE : '#fff'} stroke={INK} strokeWidth="1.3" />
              <text x={x + 46} y="160" fontSize="10" fontFamily="monospace" fill={INK} textAnchor="middle">{s}</text>
              <text x={x + 46} y="178" fontSize="9" fontFamily="monospace" fill={MINT} textAnchor="middle">0{i + 1}</text>
              {i < steps.length - 1 && <path d={`M ${x + 92} 167 L ${x + 110} 167 M ${x + 105} 162 L ${x + 110} 167 L ${x + 105} 172`} stroke={MINT} strokeWidth="1.3" fill="none" />}
            </g>
          );
        })}
        <path d="M 56 250 L 584 250" stroke={SILVER} strokeDasharray="5 4" />
        <text x="56" y="272" fontSize="10" fontFamily="monospace" fill="#6B706C">CUTTING LIST → WORK ORDER → ASSEMBLY DRAWING → INSPECTION REPORT</text>
      </g>
    </Frame>
  );
}

function InstallationFigure() {
  return (
    <Frame title="Window installation section" figure="K-09">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <path d="M 90 70 L 550 70 L 550 300 L 90 300 Z" fill="#FAF9F6" />
        <rect x="220" y="70" width="200" height="230" fill="#FFFFFF" stroke={MINT} strokeWidth="2" />
        <rect x="234" y="84" width="172" height="202" fill={PALE} fillOpacity="0.5" />
        <rect x="208" y="70" width="12" height="230" fill="#EDEAE3" />
        <rect x="420" y="70" width="12" height="230" fill="#EDEAE3" />
        <circle cx="214" cy="130" r="3" fill={INK} /><circle cx="426" cy="230" r="3" fill={INK} />
        <path d="M 214 130 L 190 130 M 426 230 L 450 230" stroke={MINT} strokeWidth="1.5" />
        <path d="M 90 290 L 550 290" strokeDasharray="5 4" stroke={MINT} />
      </g>
      {leader(214, 130, 60, 150, 'ANCHOR / FIXING', 'end')}
      {leader(420, 230, 540, 190, 'SHIM / GAP')}
      {leader(320, 290, 480, 320, 'SILL / FLASHING')}
      {dim(220, 56, 420, 56, 'OPENING')}
    </Frame>
  );
}

function TestingFigure() {
  return (
    <Frame title="Performance test overview" figure="K-10">
      <g>
        {[
          { x: 70, t: 'AIR LEAKAGE', s: 'AIRTIGHTNESS' },
          { x: 250, t: 'WATER PENETRATION', s: 'WATERTIGHTNESS' },
          { x: 430, t: 'WIND PRESSURE', s: 'STRUCTURAL' },
        ].map(({ x, t, s }) => (
          <g key={t}>
            <rect x={x} y="110" width="140" height="160" fill="#fff" stroke={INK} strokeWidth="1.3" />
            <rect x={x + 20} y="132" width="100" height="112" fill={PALE} stroke={MINT} strokeWidth="1.2" />
            <line x1={x + 70} y1="132" x2={x + 70} y2="244" stroke={INK} strokeWidth="1" />
            <text x={x + 70} y="196" fontSize="9" fontFamily="monospace" fill={INK} textAnchor="middle">SPECIMEN</text>
            <text x={x + 70} y="290" fontSize="10" fontFamily="monospace" fill={INK} textAnchor="middle">{t}</text>
            <text x={x + 70} y="306" fontSize="8" fontFamily="monospace" fill={MINT} textAnchor="middle">{s}</text>
          </g>
        ))}
      </g>
    </Frame>
  );
}

function FinishFigure() {
  return (
    <Frame title="Surface finish system" figure="K-11">
      <g stroke={INK} strokeWidth="1.3" fill="none">
        <rect x="100" y="140" width="440" height="90" fill="#FAFAF8" />
        <rect x="100" y="140" width="440" height="18" fill={PALE} />
        <rect x="100" y="158" width="440" height="14" fill="#F1EEE8" />
        <rect x="100" y="172" width="440" height="58" fill={`url(#grid-K11-hatch)`} fillOpacity="0.22" />
      </g>
      {leader(320, 148, 540, 90, 'TOP COAT')}
      {leader(320, 164, 540, 130, 'POWDER / ANODIZED LAYER')}
      {leader(320, 200, 40, 260, 'ALUMINIUM SUBSTRATE', 'end')}
      <text x="100" y="300" fontSize="10" fontFamily="monospace" fill={MINT}>PRE-TREATMENT → COATING → CURING → INSPECTION</text>
    </Frame>
  );
}

function DrainageFigure() {
  return (
    <Frame title="Sill drainage path" figure="K-12">
      <g stroke={INK} strokeWidth="1.4" fill="none">
        <path d="M 120 90 L 520 90 L 520 250 L 480 250 L 480 268 L 140 268 L 140 250 L 120 250 Z" fill="#FBFAF7" />
        <path d="M 150 110 L 490 110 L 490 238 L 150 238 Z" fill={PALE} fillOpacity="0.4" stroke={MINT} />
        <path d="M 170 238 L 170 268 M 250 238 L 250 268 M 330 238 L 330 268" stroke={MINT} strokeWidth="2" />
        <path d="M 200 180 L 210 220 L 250 238 M 300 160 L 310 210 L 330 238" stroke="#1F7C66" strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M 250 268 q 8 14 16 0 M 330 268 q 8 14 16 0" stroke={MINT} strokeWidth="1.2" />
      </g>
      {leader(250, 252, 500, 300, 'WEEP HOLE')}
      {leader(310, 210, 60, 180, 'WATER PATH', 'end')}
      <text x="120" y="326" fontSize="10" fontFamily="monospace" fill={MINT}>WATERTIGHTNESS ≠ NO DRAINAGE: WATER MUST BE MANAGED AND DISCHARGED</text>
    </Frame>
  );
}

function EnergyFigure() {
  return (
    <Frame title="Energy performance" figure="K-13">
      <g stroke={INK} strokeWidth="1.3" fill="none">
        <path d="M 350 90 L 500 90 L 500 280 L 350 280 Z" fill="#FBFAF7" />
        <path d="M 380 130 L 470 130 L 470 230 L 380 230 Z" fill={PALE} stroke={MINT} strokeWidth="2" />
        <line x1="425" y1="130" x2="425" y2="230" stroke={SILVER} />
        <circle cx="110" cy="100" r="34" fill="#FAF3E6" stroke="#A97B43" strokeWidth="1.3" />
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={110 + Math.cos(i * 1.05) * 42} y1={100 + Math.sin(i * 1.05) * 42} x2={110 + Math.cos(i * 1.05) * 52} y2={100 + Math.sin(i * 1.05) * 52} stroke="#A97B43" strokeWidth="1.5" />)}
        <path d="M 160 120 L 370 160 M 160 140 L 370 185" stroke="#A97B43" strokeWidth="1.4" strokeDasharray="6 4" />
        <path d="M 380 200 L 250 250 M 470 200 L 560 250" stroke={MINT} strokeWidth="1.4" strokeDasharray="5 4" />
      </g>
      {leader(425, 180, 540, 110, 'GLAZING')}
      <text x="70" y="300" fontSize="10" fontFamily="monospace" fill={MINT}>U-VALUE: HEAT LOSS  /  SHGC: SOLAR HEAT GAIN  /  R-VALUE: THERMAL RESISTANCE</text>
    </Frame>
  );
}

const FIGURES: Record<DiagramKind, () => ReactElement> = {
  window: WindowFigure,
  profile: ProfileFigure,
  gasket: GasketFigure,
  glass: GlassFigure,
  hardware: HardwareFigure,
  thermal: ThermalFigure,
  acoustic: AcousticFigure,
  process: ProcessFigure,
  installation: InstallationFigure,
  testing: TestingFigure,
  finish: FinishFigure,
  drainage: DrainageFigure,
  energy: EnergyFigure,
};

export function TechnicalFigure({ kind, className = '' }: { kind: DiagramKind; className?: string }) {
  const Figure = FIGURES[kind] ?? WindowFigure;
  return <div className={`border border-line bg-white ${className}`}><Figure /></div>;
}
