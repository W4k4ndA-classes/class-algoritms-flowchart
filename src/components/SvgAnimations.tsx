import { motion } from 'motion/react';

export function InputProcessOutputSvg({ activeStage }: { activeStage: 'all' | 'input' | 'process' | 'output' }) {
  return (
    <svg
      viewBox="0 0 680 210"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Diagrama animado de Entrada, Proceso Algorítmico y Salida"
    >
      <defs>
        <marker id="ipo-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
        </marker>
      </defs>

      {/* Connecting Paths */}
      <path d="M 185 105 L 250 105" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 6" />
      <path d="M 430 105 L 495 105" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 6" />

      <line x1="185" y1="105" x2="246" y2="105" stroke="#0284C7" strokeWidth="2.5" markerEnd="url(#ipo-arrow)" />
      <line x1="430" y1="105" x2="491" y2="105" stroke="#0284C7" strokeWidth="2.5" markerEnd="url(#ipo-arrow)" />

      {/* Animated Flowing Data Pulses */}
      <motion.circle
        r="5"
        fill="#0284C7"
        initial={{ cx: 185, cy: 105, opacity: 0 }}
        animate={{ cx: [185, 244], opacity: [0, 1, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        r="5"
        fill="#059669"
        initial={{ cx: 430, cy: 105, opacity: 0 }}
        animate={{ cx: [430, 489], opacity: [0, 1, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />

      {/* Stage 1: Entrada (Parallelogram) */}
      <g opacity={activeStage === 'all' || activeStage === 'input' ? 1 : 0.45}>
        <polygon
          points="36,55 186,55 166,155 16,155"
          fill="#EFF6FF"
          stroke="#0284C7"
          strokeWidth="2.5"
        />
        <text x="101" y="96" textAnchor="middle" className="fill-sky-900 text-[15px] font-bold">
          1. ENTRADA
        </text>
        <text x="101" y="118" textAnchor="middle" className="fill-sky-700 text-[12px]">
          Ingredientes o datos
        </text>
        <text x="101" y="135" textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">
          (a, b, c · café · harina)
        </text>
      </g>

      {/* Stage 2: Proceso (Rectangle with subtle gears/steps) */}
      <g opacity={activeStage === 'all' || activeStage === 'process' ? 1 : 0.45}>
        <rect
          x="252"
          y="42"
          width="176"
          height="126"
          rx="12"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="2.5"
        />
        <text x="340" y="80" textAnchor="middle" className="fill-white text-[15px] font-bold">
          2. ALGORITMO
        </text>
        <text x="340" y="102" textAnchor="middle" className="fill-slate-300 text-[12px]">
          Pasos ordenados
        </text>
        <rect x="278" y="116" width="124" height="32" rx="6" fill="#1E293B" />
        <motion.rect
          x="284"
          y="128"
          width="32"
          height="8"
          rx="4"
          fill="#38BDF8"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.rect
          x="324"
          y="128"
          width="32"
          height="8"
          rx="4"
          fill="#34D399"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
        />
        <motion.rect
          x="364"
          y="128"
          width="32"
          height="8"
          rx="4"
          fill="#FBBF24"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
        />
      </g>

      {/* Stage 3: Salida (Oval / Rounded Terminal) */}
      <g opacity={activeStage === 'all' || activeStage === 'output' ? 1 : 0.45}>
        <rect
          x="498"
          y="55"
          width="166"
          height="100"
          rx="50"
          fill="#ECFDF5"
          stroke="#059669"
          strokeWidth="2.5"
        />
        <text x="581" y="96" textAnchor="middle" className="fill-emerald-950 text-[15px] font-bold">
          3. SALIDA
        </text>
        <text x="581" y="118" textAnchor="middle" className="fill-emerald-800 text-[12px]">
          Solución lograda
        </text>
        <text x="581" y="135" textAnchor="middle" className="fill-slate-600 text-[11px] font-mono">
          (taza · arepa · x₁, x₂)
        </text>
      </g>
    </svg>
  );
}

export function QuadraticParabolaSvg({ a, b, c }: { a: number; b: number; c: number }) {
  const safeA = a === 0 ? 1 : a;
  const discriminant = b * b - 4 * safeA * c;
  const width = 320;
  const height = 210;
  const originX = width / 2;
  const originY = height / 2 + 12;
  const scaleX = 22;
  const scaleY = 12;

  const points: string[] = [];
  for (let px = -7; px <= 7; px += 0.25) {
    const py = safeA * px * px + b * px + c;
    const sx = originX + px * scaleX;
    const sy = originY - py * scaleY;
    if (sy >= -30 && sy <= height + 30) {
      points.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
  }

  let r1: number | null = null;
  let r2: number | null = null;
  if (discriminant > 0) {
    r1 = (-b - Math.sqrt(discriminant)) / (2 * safeA);
    r2 = (-b + Math.sqrt(discriminant)) / (2 * safeA);
  } else if (discriminant === 0) {
    r1 = -b / (2 * safeA);
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full rounded-lg border border-slate-200 bg-white">
      {/* Subtle Grid */}
      {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((n) => (
        <line
          key={`gx-${n}`}
          x1={originX + n * scaleX}
          y1={12}
          x2={originX + n * scaleX}
          y2={height - 12}
          stroke="#F1F5F9"
          strokeWidth="1"
        />
      ))}
      {[-6, -4, -2, 2, 4, 6, 8].map((n) => (
        <line
          key={`gy-${n}`}
          x1={12}
          y1={originY - n * scaleY}
          x2={width - 12}
          y2={originY - n * scaleY}
          stroke="#F1F5F9"
          strokeWidth="1"
        />
      ))}

      {/* Axes */}
      <line x1={14} y1={originY} x2={width - 14} y2={originY} stroke="#94A3B8" strokeWidth="1.5" />
      <line x1={originX} y1={14} x2={originX} y2={height - 14} stroke="#94A3B8" strokeWidth="1.5" />
      <text x={width - 20} y={originY - 6} className="fill-slate-500 font-mono text-[10px]">
        x
      </text>
      <text x={originX + 6} y={24} className="fill-slate-500 font-mono text-[10px]">
        y
      </text>

      {/* Parabola */}
      {points.length > 1 && (
        <polyline
          fill="none"
          stroke={discriminant >= 0 ? '#0284C7' : '#DC2626'}
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points.join(' ')}
        />
      )}

      {/* Roots */}
      {r1 !== null && Math.abs(r1) <= 6.5 && (
        <g>
          <circle cx={originX + r1 * scaleX} cy={originY} r="5.5" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x={originX + r1 * scaleX}
            y={originY + 16}
            textAnchor="middle"
            className="fill-emerald-700 font-mono text-[10px] font-semibold"
          >
            x₁={r1.toFixed(1)}
          </text>
        </g>
      )}
      {r2 !== null && Math.abs(r2) <= 6.5 && (
        <g>
          <circle cx={originX + r2 * scaleX} cy={originY} r="5.5" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x={originX + r2 * scaleX}
            y={originY - 10}
            textAnchor="middle"
            className="fill-emerald-700 font-mono text-[10px] font-semibold"
          >
            x₂={r2.toFixed(1)}
          </text>
        </g>
      )}
    </svg>
  );
}

export function DecompositionTreeSvg({
  selectedBranch,
  onSelectBranch,
}: {
  selectedBranch: 'casa' | 'ruta' | 'plantel';
  onSelectBranch: (b: 'casa' | 'ruta' | 'plantel') => void;
}) {
  const branches: { id: 'casa' | 'ruta' | 'plantel'; title: string; x: number; tasks: string[] }[] = [
    { id: 'casa', title: '1. En Casa', x: 105, tasks: ['Despertar', 'Uniforme', 'Desayuno'] },
    { id: 'ruta', title: '2. En Ruta', x: 290, tasks: ['Ver clima', 'Transporte', 'Caminar'] },
    { id: 'plantel', title: '3. Plantel', x: 475, tasks: ['Portón', 'Salón', 'Asistencia'] },
  ];

  return (
    <svg viewBox="0 0 580 230" className="h-auto w-full select-none" role="img" aria-label="Árbol de descomposición de problema">
      {/* Root Node */}
      <rect x="165" y="12" width="250" height="44" rx="10" fill="#0F172A" />
      <text x="290" y="39" textAnchor="middle" className="fill-white text-[13px] font-semibold">
        Problema: Llegar al Colegio a Tiempo
      </text>

      {/* Branches */}
      {branches.map((branch) => {
        const isActive = selectedBranch === branch.id;
        return (
          <g
            key={branch.id}
            onClick={() => onSelectBranch(branch.id)}
            className="cursor-pointer"
          >
            <path
              d={`M 290 56 C 290 82, ${branch.x} 72, ${branch.x} 96`}
              fill="none"
              stroke={isActive ? '#0284C7' : '#CBD5E1'}
              strokeWidth={isActive ? 2.75 : 2}
            />
            <rect
              x={branch.x - 72}
              y="96"
              width="144"
              height="38"
              rx="8"
              fill={isActive ? '#0284C7' : '#FFFFFF'}
              stroke={isActive ? '#0284C7' : '#CBD5E1'}
              strokeWidth="2"
            />
            <text
              x={branch.x}
              y="120"
              textAnchor="middle"
              className={`text-[13px] font-semibold ${isActive ? 'fill-white' : 'fill-slate-800'}`}
            >
              {branch.title}
            </text>

            {/* Sub-steps */}
            <line
              x1={branch.x}
              y1="134"
              x2={branch.x}
              y2="152"
              stroke={isActive ? '#0284C7' : '#CBD5E1'}
              strokeWidth="2"
            />
            {branch.tasks.map((task, idx) => (
              <g key={task} transform={`translate(${branch.x - 66}, ${152 + idx * 24})`}>
                <rect
                  width="132"
                  height="20"
                  rx="5"
                  fill={isActive ? '#F0F9FF' : '#F8FAFC'}
                  stroke={isActive ? '#7DD3FC' : '#E2E8F0'}
                  strokeWidth="1.2"
                />
                <text
                  x="66"
                  y="13.5"
                  textAnchor="middle"
                  className={`text-[11px] font-medium ${isActive ? 'fill-sky-900' : 'fill-slate-600'}`}
                >
                  {task}
                </text>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export function FlowchartSymbolSvg({ symbolId }: { symbolId: 'terminal' | 'io' | 'process' | 'decision' | 'arrow' }) {
  return (
    <svg viewBox="0 0 260 140" className="h-36 w-full select-none">
      {symbolId === 'terminal' && (
        <g>
          <motion.rect
            x="45"
            y="40"
            width="170"
            height="60"
            rx="30"
            fill="#ECFDF5"
            stroke="#059669"
            strokeWidth="3"
            initial={{ scale: 0.94, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <text x="130" y="75" textAnchor="middle" className="fill-emerald-950 text-[15px] font-bold">
            INICIO / FIN
          </text>
        </g>
      )}

      {symbolId === 'io' && (
        <g>
          <motion.polygon
            points="58,40 218,40 198,100 38,100"
            fill="#EFF6FF"
            stroke="#0284C7"
            strokeWidth="3"
            initial={{ scale: 0.94, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <text x="128" y="75" textAnchor="middle" className="fill-sky-950 text-[14px] font-bold">
            LEER / MOSTRAR
          </text>
        </g>
      )}

      {symbolId === 'process' && (
        <g>
          <motion.rect
            x="45"
            y="40"
            width="170"
            height="60"
            rx="6"
            fill="#EEF2FF"
            stroke="#4F46E5"
            strokeWidth="3"
            initial={{ scale: 0.94, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <text x="130" y="75" textAnchor="middle" className="fill-indigo-950 text-[14px] font-bold">
            Δ = b² - 4ac
          </text>
        </g>
      )}

      {symbolId === 'decision' && (
        <g>
          <motion.polygon
            points="130,18 205,70 130,122 55,70"
            fill="#FFFBEB"
            stroke="#D97706"
            strokeWidth="3"
            initial={{ scale: 0.94, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <text x="130" y="74" textAnchor="middle" className="fill-amber-950 text-[13px] font-bold">
            ¿Condición?
          </text>
          <text x="218" y="74" className="fill-emerald-700 text-[12px] font-bold">
            Sí
          </text>
          <text x="34" y="74" className="fill-rose-700 text-[12px] font-bold">
            No
          </text>
        </g>
      )}

      {symbolId === 'arrow' && (
        <g>
          <defs>
            <marker id="sym-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A" />
            </marker>
          </defs>
          <path d="M 40 70 L 210 70" stroke="#0F172A" strokeWidth="3.5" markerEnd="url(#sym-arr)" />
          <motion.circle
            r="6"
            fill="#0284C7"
            animate={{ cx: [45, 200], opacity: [0, 1, 0] }}
            cy={70}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="130" y="102" textAnchor="middle" className="fill-slate-600 text-[12px] font-medium">
            Dirección del flujo lógico
          </text>
        </g>
      )}
    </svg>
  );
}
