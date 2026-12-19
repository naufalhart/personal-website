// Latar hero: diagram sirkuit kuantum (gaya QAOA) dengan "pulsa" cahaya yang mengalir di tiap wire.
// Animasi diatur di globals.css (.qpulse) dan mati otomatis jika pengguna memilih reduced motion.

const WIRES = [70, 140, 210, 280, 350];
const GATE_STROKE = 'rgba(103, 232, 249, 0.45)';
const WIRE_STROKE = 'rgba(148, 163, 184, 0.22)';
const BG = '#020617'; // slate-950, menutup wire di belakang gate

function Gate({ x, y, label, w = 34 }: { x: number; y: number; label: string; w?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 17} width={w} height={34} rx={5} fill={BG} stroke={GATE_STROKE} strokeWidth={1.2} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={13} style={{ fontFamily: "var(--font-geist-mono), monospace" }} fill="rgba(165, 243, 252, 0.75)">
        {label}
      </text>
    </g>
  );
}

function Cnot({ x, control, target }: { x: number; control: number; target: number }) {
  const cy = WIRES[control];
  const ty = WIRES[target];
  return (
    <g stroke={GATE_STROKE} strokeWidth={1.2}>
      <line x1={x} x2={x} y1={cy} y2={ty} />
      <circle cx={x} cy={cy} r={5} fill="rgba(103, 232, 249, 0.7)" stroke="none" />
      <circle cx={x} cy={ty} r={12} fill={BG} />
      <line x1={x - 12} x2={x + 12} y1={ty} y2={ty} />
      <line x1={x} x2={x} y1={ty - 12} y2={ty + 12} />
    </g>
  );
}

function Measure({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={GATE_STROKE} strokeWidth={1.2} fill="none">
      <rect x={x - 18} y={y - 17} width={36} height={34} rx={5} fill={BG} />
      <path d={`M ${x - 11} ${y + 7} A 11 11 0 0 1 ${x + 11} ${y + 7}`} />
      <line x1={x} x2={x + 8} y1={y + 7} y2={y - 8} />
    </g>
  );
}

export default function QuantumCircuit({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      {WIRES.map((y, i) => (
        <g key={y}>
          <text x={18} y={y + 5} fontSize={14} style={{ fontFamily: "var(--font-geist-mono), monospace" }} fill="rgba(148, 163, 184, 0.5)">
            |0⟩
          </text>
          <line x1={58} x2={1180} y1={y} y2={y} stroke={WIRE_STROKE} strokeWidth={1} />
          <line
            x1={58}
            x2={1180}
            y1={y}
            y2={y}
            stroke="#67e8f9"
            strokeWidth={2}
            strokeLinecap="round"
            className="qpulse"
            style={{ animationDelay: `${i * 1.4}s` }}
          />
        </g>
      ))}

      {/* Lapisan Hadamard */}
      {WIRES.map((y) => <Gate key={`h-${y}`} x={110} y={y} label="H" />)}

      {/* Lapisan cost: entangling + rotasi Z */}
      <Cnot x={200} control={0} target={1} />
      <Gate x={260} y={WIRES[1]} label="Rz" />
      <Cnot x={320} control={0} target={1} />
      <Cnot x={390} control={2} target={3} />
      <Gate x={450} y={WIRES[3]} label="Rz" />
      <Cnot x={510} control={2} target={3} />
      <Cnot x={570} control={1} target={4} />
      <Gate x={630} y={WIRES[4]} label="Rz" />
      <Cnot x={690} control={1} target={4} />

      {/* Lapisan mixer */}
      {WIRES.map((y) => <Gate key={`rx-${y}`} x={790} y={y} label="Rx" />)}

      <Cnot x={880} control={3} target={0} />
      <Gate x={940} y={WIRES[0]} label="Rz" />
      <Cnot x={1000} control={3} target={0} />

      {/* Pengukuran */}
      {WIRES.map((y) => <Measure key={`m-${y}`} x={1110} y={y} />)}
    </svg>
  );
}
