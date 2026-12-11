import { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { RevealWidget } from './RevealWidget';

type StructureType = 'secuencial' | 'condicional' | 'repetitiva';

const STRUCTURES: {
  id: StructureType;
  title: string;
  keyword: string;
  summary: string;
  example: string;
}[] = [
  {
    id: 'secuencial',
    title: '1. Estructura Secuencial',
    keyword: 'Paso A → Paso B → Paso C',
    summary: 'Las instrucciones se ejecutan una después de otra en el orden estricto en que fueron escritas, sin saltos.',
    example: 'Hervir agua → Colocar café → Colar → Servir en taza.',
  },
  {
    id: 'condicional',
    title: '2. Estructura Condicional',
    keyword: 'Si (condición) Entonces ... Sino ...',
    summary: 'Permite que el algoritmo elija entre dos caminos posibles según una pregunta lógica (Verdadero o Falso).',
    example: 'Si Δ ≥ 0 calcular raíces reales; sino mostrar "Sin raíces en ℝ".',
  },
  {
    id: 'repetitiva',
    title: '3. Estructura Repetitiva (Ciclo)',
    keyword: 'Mientras (condición) Hacer ...',
    summary: 'Repite un bloque de pasos automáticamente hasta que se cumpla una meta, ahorrando tiempo y líneas.',
    example: 'Voltear y asar la arepa cada 2 min hasta que esté dorada.',
  },
];

export function ControlStructuresView() {
  const [selected, setSelected] = useState<StructureType>('repetitiva');
  const [targetReps, setTargetReps] = useState(4);
  const [currentCount, setCurrentCount] = useState(0);
  const [runningLoop, setRunningLoop] = useState(false);

  useEffect(() => {
    if (!runningLoop) return;
    if (currentCount >= targetReps) {
      setRunningLoop(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setCurrentCount((c) => c + 1);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [runningLoop, currentCount, targetReps]);

  const startLoop = () => {
    setCurrentCount(0);
    setRunningLoop(true);
  };

  const resetLoop = () => {
    setRunningLoop(false);
    setCurrentCount(0);
  };

  const currentInfo = STRUCTURES.find((s) => s.id === selected) ?? STRUCTURES[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left: 3 Structure Cards + SVG Visualizer */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {STRUCTURES.map((item) => {
            const active = item.id === selected;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item.id)}
                className={`rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                <p className="mt-1 font-mono text-[11px] text-sky-700">{item.keyword}</p>
              </button>
            );
          })}
        </div>

        {/* Animated SVG Comparison Diagram */}
        <div className="rounded-xl border border-slate-200 bg-slate-950 p-4">
          <svg viewBox="0 0 540 190" className="h-auto w-full select-none">
            <defs>
              <marker id="cs-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
              </marker>
            </defs>

            {selected === 'secuencial' && (
              <g>
                <line x1="150" y1="95" x2="202" y2="95" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />
                <line x1="330" y1="95" x2="382" y2="95" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />
                <motion.circle
                  cy={95}
                  r={5}
                  fill="#34D399"
                  animate={{ cx: [70, 460], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                />
                <rect x="30" y="65" width="120" height="60" rx="8" fill="#1E293B" stroke="#6366F1" strokeWidth="2" />
                <text x="90" y="100" textAnchor="middle" className="fill-white text-[13px] font-semibold">Paso 1</text>

                <rect x="210" y="65" width="120" height="60" rx="8" fill="#1E293B" stroke="#6366F1" strokeWidth="2" />
                <text x="270" y="100" textAnchor="middle" className="fill-white text-[13px] font-semibold">Paso 2</text>

                <rect x="390" y="65" width="120" height="60" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
                <text x="450" y="100" textAnchor="middle" className="fill-white text-[13px] font-semibold">Paso 3</text>
              </g>
            )}

            {selected === 'condicional' && (
              <g>
                <line x1="120" y1="95" x2="172" y2="95" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />
                <path d="M 270 55 L 270 38 L 352 38" fill="none" stroke="#10B981" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />
                <path d="M 270 135 L 270 152 L 352 152" fill="none" stroke="#F43F5E" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />

                <rect x="30" y="73" width="90" height="44" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
                <text x="75" y="100" textAnchor="middle" className="fill-slate-200 text-[12px] font-semibold">Entrada</text>

                <polygon points="270,48 330,95 270,142 210,95" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
                <text x="270" y="99" textAnchor="middle" className="fill-amber-300 text-[12px] font-bold">¿Condición?</text>

                <text x="305" y="31" className="fill-emerald-400 text-[11px] font-bold">Sí (Verdadero)</text>
                <rect x="360" y="18" width="140" height="40" rx="8" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
                <text x="430" y="42" textAnchor="middle" className="fill-white text-[12px] font-semibold">Acción A</text>

                <text x="305" y="170" className="fill-rose-400 text-[11px] font-bold">No (Falso)</text>
                <rect x="360" y="132" width="140" height="40" rx="8" fill="#4C0519" stroke="#F43F5E" strokeWidth="2" />
                <text x="430" y="156" textAnchor="middle" className="fill-white text-[12px] font-semibold">Acción B</text>
              </g>
            )}

            {selected === 'repetitiva' && (
              <g>
                <line x1="105" y1="88" x2="152" y2="88" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />
                <line x1="280" y1="88" x2="342" y2="88" stroke="#10B981" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />
                {/* Loop Back Path */}
                <path d="M 410 116 L 410 156 L 220 156 L 220 132" fill="none" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#cs-arrow)" />
                <line x1="220" y1="44" x2="220" y2="18" stroke="#64748B" strokeWidth="2" />

                <rect x="20" y="66" width="85" height="44" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
                <text x="62" y="92" textAnchor="middle" className="fill-slate-200 text-[12px] font-semibold">i ← 1</text>

                <polygon points="220,44 282,88 220,132 158,88" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
                <text x="220" y="92" textAnchor="middle" className="fill-amber-300 text-[12px] font-bold">¿i ≤ N?</text>

                <text x="310" y="78" className="fill-emerald-400 text-[11px] font-bold">Sí</text>
                <rect x="350" y="60" width="130" height="56" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
                <text x="415" y="84" textAnchor="middle" className="fill-white text-[12px] font-semibold">Repetir paso</text>
                <text x="415" y="102" textAnchor="middle" className="fill-sky-300 font-mono text-[11px]">i ← i + 1</text>

                <text x="234" y="24" className="fill-slate-400 text-[11px] font-bold">No → Salir del ciclo</text>
              </g>
            )}
          </svg>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-900">{currentInfo.summary}</p>
          <p className="text-xs text-slate-600">
            <strong>Ejemplo:</strong> {currentInfo.example}
          </p>
        </div>
      </div>

      {/* Right: Interactive Loop Counter Sandbox */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">Simulador práctico de ciclo</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900">¿Cómo funciona un bucle finito?</h3>
            <p className="mt-1 text-sm text-slate-600">
              Imagina voltear arepas o sumar notas de <em>N</em> estudiantes. Define cuántas repeticiones (N) debe hacer la computadora y observa el contador <span className="font-mono font-semibold">i</span>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex justify-between font-mono text-xs font-semibold tabular-nums text-slate-800">
              <span>Límite de repeticiones (N)</span>
              <span>{targetReps} vueltas</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={targetReps}
              onChange={(e) => {
                setRunningLoop(false);
                setTargetReps(Number(e.target.value));
                setCurrentCount(0);
              }}
              className="mt-2 w-full accent-sky-600"
            />

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={startLoop}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700"
              >
                <Play className="h-3.5 w-3.5" />
                Ejecutar ciclo
              </button>
              <button
                type="button"
                onClick={resetLoop}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reiniciar
              </button>
            </div>
          </div>

          {/* Visual Iteration Bars */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-600">
              <span>Progreso del contador</span>
              <span className="font-mono font-bold tabular-nums text-slate-900">
                i = {currentCount} / {targetReps}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {Array.from({ length: targetReps }).map((_, idx) => {
                const done = idx < currentCount;
                return (
                  <div
                    key={idx}
                    className={`flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${
                      done
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                    }`}
                  >
                    #{idx + 1}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3">
          <RevealWidget showLabel="Mostrar regla contra bucles infinitos" hideLabel="Ocultar regla" variant="amber">
            <p className="font-bold">Regla de oro contra bucles infinitos</p>
            <p className="mt-1 leading-relaxed">
              Todo ciclo necesita una instrucción que modifique la condición (como <span className="font-mono">i ← i + 1</span>). Sin ella, el algoritmo nunca termina.
            </p>
          </RevealWidget>
        </div>
      </div>
    </div>
  );
}
