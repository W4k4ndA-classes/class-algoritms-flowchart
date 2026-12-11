import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Play, RotateCcw, RotateCw, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { RevealWidget } from './RevealWidget';

type Command = 'AVANZAR' | 'IZQUIERDA' | 'DERECHA';
type Direction = 0 | 1 | 2 | 3; // 0: Norte, 1: Este, 2: Sur, 3: Oeste

interface LevelConfig {
  id: number;
  name: string;
  start: { x: number; y: number; dir: Direction };
  goal: { x: number; y: number };
  obstacles: { x: number; y: number }[];
  hint: string;
  solution: Command[];
}

const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: 'Reto 1: Ruta con giro',
    start: { x: 0, y: 4, dir: 0 },
    goal: { x: 2, y: 2 },
    obstacles: [{ x: 1, y: 2 }],
    hint: 'Avanza 1 paso hacia arriba, gira a la derecha para rodear el obstáculo (✕), avanza 2 pasos, gira a la izquierda y sube 1 paso.',
    solution: ['AVANZAR', 'DERECHA', 'AVANZAR', 'AVANZAR', 'IZQUIERDA', 'AVANZAR'],
  },
  {
    id: 2,
    name: 'Reto 2: Rodea el obstáculo',
    start: { x: 0, y: 4, dir: 1 },
    goal: { x: 4, y: 1 },
    obstacles: [
      { x: 2, y: 4 },
      { x: 2, y: 3 },
      { x: 3, y: 2 },
    ],
    hint: 'Avanza 1 paso al este, gira a la izquierda, sube 3 pasos hasta la fila superior, gira a la derecha y avanza 3 pasos.',
    solution: ['AVANZAR', 'IZQUIERDA', 'AVANZAR', 'AVANZAR', 'AVANZAR', 'DERECHA', 'AVANZAR', 'AVANZAR', 'AVANZAR'],
  },
];

interface InversionScenario {
  id: string;
  title: string;
  correctSteps: string[];
  correctResult: string;
  brokenSteps: string[];
  brokenResult: string;
  lesson: string;
}

const SCENARIOS: InversionScenario[] = [
  {
    id: 'cafe',
    title: 'Escenario A · Causa y efecto físico',
    correctSteps: ['1. Colocar taza en la mesa', '2. Servir el café caliente'],
    correctResult: 'Resultado: Taza llena lista para tomar.',
    brokenSteps: ['1. Servir el café caliente', '2. Colocar taza en la mesa'],
    brokenResult: 'Error: El café se derrama sobre la mesa antes de existir la taza.',
    lesson: 'Una instrucción depende de que la anterior haya preparado el escenario.',
  },
  {
    id: 'estado',
    title: 'Escenario B · Orden en programación',
    correctSteps: ['1. puntos ← 10', '2. puntos ← puntos + 5', '3. Mostrar puntos'],
    correctResult: 'Salida en pantalla: 15 (calculó antes de mostrar).',
    brokenSteps: ['1. puntos ← 10', '2. Mostrar puntos', '3. puntos ← puntos + 5'],
    brokenResult: 'Salida en pantalla: 10 (mostró el valor viejo antes de sumar 5).',
    lesson: 'La computadora lee de arriba hacia abajo: no se adelanta a líneas futuras.',
  },
  {
    id: 'formula',
    title: 'Escenario C · Secuencia matemática',
    correctSteps: ['1. total ← precio * 2', '2. total ← total - 5 (descuento)'],
    correctResult: 'Si precio = 10 → 10×2 = 20 → 20-5 = 15 Bs.',
    brokenSteps: ['1. total ← precio - 5', '2. total ← total * 2'],
    brokenResult: 'Si precio = 10 → 10-5 = 5 → 5×2 = 10 Bs (monto erróneo).',
    lesson: 'Alterar el orden de operaciones secuenciales cambia por completo el dato final.',
  },
];

const DIR_DELTAS: Record<Direction, { dx: number; dy: number; angle: number }> = {
  0: { dx: 0, dy: -1, angle: 0 },
  1: { dx: 1, dy: 0, angle: 90 },
  2: { dx: 0, dy: 1, angle: 180 },
  3: { dx: -1, dy: 0, angle: 270 },
};

export function SequentialThinkingView() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [program, setProgram] = useState<Command[]>(['AVANZAR']);
  const [pos, setPos] = useState(LEVELS[0].start);
  const [execStep, setExecStep] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string>('Arma tu secuencia y presiona Ejecutar.');

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [showBrokenOrder, setShowBrokenOrder] = useState(false);

  const level = LEVELS[levelIdx];
  const scenario = SCENARIOS[scenarioIdx];

  const resetRobot = (targetLevel = level) => {
    setIsRunning(false);
    setExecStep(-1);
    setPos(targetLevel.start);
    setStatusMsg('Robot en el punto de inicio. Listo para ejecutar en orden.');
  };

  const handleSelectLevel = (idx: number) => {
    setLevelIdx(idx);
    const nextLvl = LEVELS[idx];
    setProgram(['AVANZAR']);
    resetRobot(nextLvl);
  };

  const addCommand = (cmd: Command) => {
    if (isRunning || program.length >= 10) return;
    setProgram((p) => [...p, cmd]);
    resetRobot();
  };

  const popCommand = () => {
    if (isRunning || program.length === 0) return;
    setProgram((p) => p.slice(0, -1));
    resetRobot();
  };

  const runSequence = () => {
    if (program.length === 0) return;
    setPos(level.start);
    setExecStep(0);
    setIsRunning(true);
    setStatusMsg('Ejecutando instrucción 1...');
  };

  useEffect(() => {
    if (!isRunning || execStep < 0) return;

    if (execStep >= program.length) {
      setIsRunning(false);
      if (pos.x === level.goal.x && pos.y === level.goal.y) {
        setStatusMsg('¡Meta alcanzada! La secuencia ordenada resolvió el reto.');
      } else {
        setStatusMsg('Secuencia finalizada, pero no llegó a la meta. Ajusta el orden de los pasos.');
      }
      return;
    }

    const timer = window.setTimeout(() => {
      const cmd = program[execStep];
      let nextPos = { ...pos };

      if (cmd === 'IZQUIERDA') {
        nextPos.dir = ((pos.dir + 3) % 4) as Direction;
      } else if (cmd === 'DERECHA') {
        nextPos.dir = ((pos.dir + 1) % 4) as Direction;
      } else if (cmd === 'AVANZAR') {
        const delta = DIR_DELTAS[pos.dir];
        const nx = pos.x + delta.dx;
        const ny = pos.y + delta.dy;
        const outOfBounds = nx < 0 || nx > 4 || ny < 0 || ny > 4;
        const hitObstacle = level.obstacles.some((o) => o.x === nx && o.y === ny);

        if (outOfBounds || hitObstacle) {
          setIsRunning(false);
          setStatusMsg(
            hitObstacle
              ? `Detenido en paso ${execStep + 1}: chocó con un obstáculo.`
              : `Detenido en paso ${execStep + 1}: intentó salir del tablero.`
          );
          return;
        }
        nextPos = { ...pos, x: nx, y: ny };
      }

      setPos(nextPos);
      const nextStep = execStep + 1;
      setExecStep(nextStep);
      if (nextStep < program.length) {
        setStatusMsg(`Ejecutando paso ${nextStep + 1}: ${program[nextStep]}`);
      }
    }, 520);

    return () => window.clearTimeout(timer);
  }, [isRunning, execStep, program, pos, level]);

  const reachedGoal = pos.x === level.goal.x && pos.y === level.goal.y;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Interactive Sequential Robot Grid (7 cols) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">1. Piensa como una computadora: secuencia de ruta</h3>
              <p className="text-xs text-slate-600">
                La máquina obedece tus pasos uno por uno en orden estricto, sin adivinar.
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {LEVELS.map((lvl, idx) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleSelectLevel(idx)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                    levelIdx === idx ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Reto {lvl.id}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start">
            {/* 5x5 SVG Grid */}
            <div className="sm:col-span-6">
              <svg viewBox="0 0 250 250" className="w-full rounded-xl border border-slate-200 bg-slate-950 p-2">
                {Array.from({ length: 5 }).map((_, row) =>
                  Array.from({ length: 5 }).map((__, col) => {
                    const isObs = level.obstacles.some((o) => o.x === col && o.y === row);
                    const isGoal = level.goal.x === col && level.goal.y === row;
                    return (
                      <g key={`${col}-${row}`}>
                        <rect
                          x={col * 48 + 7}
                          y={row * 48 + 7}
                          width={44}
                          height={44}
                          rx={6}
                          fill={isObs ? '#334155' : isGoal ? '#064E3B' : '#0F172A'}
                          stroke={isGoal ? '#10B981' : '#1E293B'}
                          strokeWidth="1.5"
                        />
                        {isObs && (
                          <text x={col * 48 + 29} y={row * 48 + 34} textAnchor="middle" className="fill-rose-400 text-[16px] font-bold">
                            ✕
                          </text>
                        )}
                        {isGoal && (
                          <text x={col * 48 + 29} y={row * 48 + 33} textAnchor="middle" className="fill-emerald-300 text-[11px] font-bold">
                            META
                          </text>
                        )}
                      </g>
                    );
                  })
                )}

                {/* Robot Marker */}
                <motion.g
                  animate={{
                    x: pos.x * 48 + 29,
                    y: pos.y * 48 + 29,
                    rotate: DIR_DELTAS[pos.dir].angle,
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <circle r="15" fill={reachedGoal ? '#10B981' : '#0284C7'} stroke="#FFFFFF" strokeWidth="2" />
                  <polygon points="0,-10 7,7 0,3 -7,7" fill="#FFFFFF" />
                </motion.g>
              </svg>
            </div>

            {/* Command Builder & Live Step List */}
            <div className="flex flex-col justify-between gap-3 sm:col-span-6">
              <div>
                <p className="text-xs font-semibold text-slate-700">Agregar instrucción (máx. 10)</p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => addCommand('AVANZAR')}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2 py-2 text-[11px] font-semibold text-slate-800 hover:bg-sky-50"
                  >
                    <ArrowUp className="h-3.5 w-3.5 text-sky-600" />
                    Avanzar
                  </button>
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => addCommand('IZQUIERDA')}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2 py-2 text-[11px] font-semibold text-slate-800 hover:bg-sky-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-indigo-600" />
                    Izq.
                  </button>
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => addCommand('DERECHA')}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2 py-2 text-[11px] font-semibold text-slate-800 hover:bg-sky-50"
                  >
                    <RotateCw className="h-3.5 w-3.5 text-indigo-600" />
                    Der.
                  </button>
                </div>
              </div>

              {/* Sequence List */}
              <div className="max-h-40 space-y-1 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-2.5 font-mono text-xs">
                {program.length === 0 ? (
                  <p className="text-slate-400">Sin pasos aún. Agrega instrucciones arriba.</p>
                ) : (
                  program.map((cmd, idx) => (
                    <div
                      key={`${cmd}-${idx}`}
                      className={`flex items-center justify-between rounded px-2 py-1 ${
                        execStep === idx ? 'bg-sky-600 font-bold text-white' : 'text-slate-700'
                      }`}
                    >
                      <span>
                        <span className="tabular-nums opacity-70">{idx + 1}. </span>
                        {cmd}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isRunning || program.length === 0}
                  onClick={runSequence}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" />
                  Ejecutar secuencia
                </button>
                <button
                  type="button"
                  disabled={isRunning || program.length === 0}
                  onClick={popCommand}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Quitar último
                </button>
                <button
                  type="button"
                  onClick={() => resetRobot()}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Reiniciar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-4 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
            reachedGoal
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-slate-200 bg-slate-50 text-slate-700'
          }`}
        >
          {statusMsg}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <RevealWidget showLabel="Mostrar pista" hideLabel="Ocultar pista" resetKey={level.id} variant="amber">
            <p>
              <strong>Pista para el grupo:</strong> {level.hint}
            </p>
          </RevealWidget>

          <RevealWidget showLabel="Mostrar solución" hideLabel="Ocultar solución" resetKey={level.id}>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-slate-800">
                {level.solution.map((c, i) => `${i + 1}. ${c}`).join(' → ')}
              </p>
              <button
                type="button"
                disabled={isRunning}
                onClick={() => {
                  setProgram(level.solution);
                  resetRobot();
                }}
                className="rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                Cargar solución en la secuencia
              </button>
            </div>
          </RevealWidget>
        </div>
      </div>

      {/* Right: Order Matters Interactive Comparator (5 cols) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">2. ¿Qué pasa si invertimos el orden?</h3>
            <p className="mt-1 text-xs text-slate-600">
              El pensamiento secuencial exige pensar en <strong>dependencias</strong>: qué debe ocurrir primero para que el siguiente paso funcione.
            </p>
          </div>

          <div className="space-y-2">
            {SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setShowBrokenOrder(false);
                }}
                className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition-colors ${
                  scenarioIdx === idx
                    ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setShowBrokenOrder(false)}
              className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                !showBrokenOrder ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Orden correcto
            </button>
            <button
              type="button"
              onClick={() => setShowBrokenOrder(true)}
              className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                showBrokenOrder ? 'bg-white text-rose-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Orden invertido
            </button>
          </div>

          <div
            className={`space-y-2.5 rounded-xl border p-4 ${
              showBrokenOrder ? 'border-rose-200 bg-rose-50/70' : 'border-emerald-200 bg-emerald-50/70'
            }`}
          >
            <div className="space-y-1.5 font-mono text-xs text-slate-900">
              {(showBrokenOrder ? scenario.brokenSteps : scenario.correctSteps).map((step) => (
                <div key={step} className="flex items-center gap-2 rounded-md bg-white/80 px-3 py-1.5">
                  <ArrowRight className="h-3 w-3 shrink-0 text-slate-400" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
            <p className={`text-xs font-bold ${showBrokenOrder ? 'text-rose-900' : 'text-emerald-900'}`}>
              {showBrokenOrder ? scenario.brokenResult : scenario.correctResult}
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3">
          <RevealWidget
            showLabel="Mostrar conclusión clave"
            hideLabel="Ocultar conclusión"
            resetKey={scenario.id}
          >
            <p>
              <strong>Regla clave para programar:</strong> {scenario.lesson}
            </p>
          </RevealWidget>
        </div>
      </div>
    </div>
  );
}
