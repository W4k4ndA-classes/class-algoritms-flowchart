import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Pause, Play, RotateCcw, SkipForward, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

type AlgoKey = 'cafe' | 'arepa' | 'colegio' | 'ecuacion';
type NodeShape = 'oval' | 'io' | 'rect' | 'diamond';

interface FlowNode {
  id: string;
  shape: NodeShape;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  pseudocode: string;
}

interface FlowEdge {
  from: string;
  to: string;
  label?: 'Sí' | 'No';
  path: string;
  labelPos?: { x: number; y: number };
}

interface SimState {
  hasSugar: boolean;
  dryDough: boolean;
  isRaining: boolean;
  busArrived: boolean;
  a: number;
  b: number;
  c: number;
}

interface FlowDefinition {
  title: string;
  subtitle: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  getExecutionPath: (s: SimState) => { nodeId: string; log: string }[];
}

const FLOW_DEFINITIONS: Record<AlgoKey, FlowDefinition> = {
  cafe: {
    title: 'Algoritmo: Preparar Café',
    subtitle: 'Conversión de receta cotidiana con decisión de azúcar',
    nodes: [
      { id: 'start', shape: 'oval', label: 'Inicio', x: 250, y: 34, w: 120, h: 40, pseudocode: 'Algoritmo PrepararCafe' },
      { id: 'in', shape: 'io', label: 'Reunir agua y café', x: 250, y: 98, w: 174, h: 44, pseudocode: '  Escribir "Agua y café"; Leer conAzucar' },
      { id: 'boil', shape: 'rect', label: 'Calentar agua y colar', x: 250, y: 164, w: 184, h: 44, pseudocode: '  Escribir "Calentando y colando..."' },
      { id: 'dec', shape: 'diamond', label: '¿Desea azúcar?', x: 250, y: 244, w: 158, h: 72, pseudocode: '  Si conAzucar = "si" Entonces' },
      { id: 'sugar', shape: 'rect', label: 'Agregar azúcar y mezclar', x: 425, y: 244, w: 164, h: 46, pseudocode: '    Escribir "Agregando azúcar"' },
      { id: 'out', shape: 'io', label: 'Servir taza caliente', x: 250, y: 334, w: 174, h: 44, pseudocode: '  FinSi; Escribir "Café listo"' },
      { id: 'end', shape: 'oval', label: 'Fin', x: 250, y: 398, w: 120, h: 40, pseudocode: 'FinAlgoritmo' },
    ],
    edges: [
      { from: 'start', to: 'in', path: 'M 250 54 L 250 76' },
      { from: 'in', to: 'boil', path: 'M 250 120 L 250 142' },
      { from: 'boil', to: 'dec', path: 'M 250 186 L 250 208' },
      { from: 'dec', to: 'sugar', label: 'Sí', path: 'M 329 244 L 343 244', labelPos: { x: 336, y: 234 } },
      { from: 'sugar', to: 'out', path: 'M 425 267 L 425 334 L 337 334' },
      { from: 'dec', to: 'out', label: 'No', path: 'M 250 280 L 250 312', labelPos: { x: 234, y: 298 } },
      { from: 'out', to: 'end', path: 'M 250 356 L 250 378' },
    ],
    getExecutionPath: (s) => {
      const steps = [
        { nodeId: 'start', log: 'Inicio del proceso: taza lista en mesa.' },
        { nodeId: 'in', log: 'Entrada: 200 ml de agua y 2 cdas de café molido.' },
        { nodeId: 'boil', log: 'Proceso: agua a 92°C filtrando café en greca.' },
        { nodeId: 'dec', log: `Decisión: ¿Desea azúcar? → ${s.hasSugar ? 'SÍ' : 'NO'}.` },
      ];
      if (s.hasSugar) {
        steps.push({ nodeId: 'sugar', log: 'Rama Sí: agregando 1 cucharadita de azúcar y mezclando.' });
      }
      steps.push({ nodeId: 'out', log: 'Salida: taza de café servida correctamente.' });
      steps.push({ nodeId: 'end', log: 'Fin del algoritmo en pasos finitos.' });
      return steps;
    },
  },
  arepa: {
    title: 'Algoritmo: Hacer una Arepa',
    subtitle: 'Control de consistencia de masa y cocción en budare',
    nodes: [
      { id: 'start', shape: 'oval', label: 'Inicio', x: 250, y: 34, w: 120, h: 40, pseudocode: 'Algoritmo HacerArepa' },
      { id: 'in', shape: 'io', label: 'Agua, sal y harina P.A.N.', x: 250, y: 98, w: 190, h: 44, pseudocode: '  Leer cantArepas, masaSeca' },
      { id: 'mix', shape: 'rect', label: 'Amasar hasta integrar', x: 250, y: 162, w: 176, h: 42, pseudocode: '  tazasAgua <- cantArepas * 0.5' },
      { id: 'dec', shape: 'diamond', label: '¿Masa muy seca?', x: 250, y: 238, w: 162, h: 70, pseudocode: '  Si masaSeca = "si" Entonces' },
      { id: 'water', shape: 'rect', label: 'Añadir agua y reamasar', x: 430, y: 238, w: 158, h: 46, pseudocode: '    Escribir "Añadir agua"' },
      { id: 'cook', shape: 'rect', label: 'Formar disco y asar', x: 250, y: 322, w: 176, h: 42, pseudocode: '  FinSi; Escribir "Asando en budare"' },
      { id: 'out', shape: 'io', label: 'Arepa dorada lista', x: 250, y: 382, w: 170, h: 40, pseudocode: '  Escribir "Arepa lista"' },
      { id: 'end', shape: 'oval', label: 'Fin', x: 250, y: 434, w: 114, h: 36, pseudocode: 'FinAlgoritmo' },
    ],
    edges: [
      { from: 'start', to: 'in', path: 'M 250 54 L 250 76' },
      { from: 'in', to: 'mix', path: 'M 250 120 L 250 141' },
      { from: 'mix', to: 'dec', path: 'M 250 183 L 250 203' },
      { from: 'dec', to: 'water', label: 'Sí', path: 'M 331 238 L 351 238', labelPos: { x: 340, y: 228 } },
      { from: 'water', to: 'cook', path: 'M 430 261 L 430 322 L 338 322' },
      { from: 'dec', to: 'cook', label: 'No', path: 'M 250 273 L 250 301', labelPos: { x: 234, y: 289 } },
      { from: 'cook', to: 'out', path: 'M 250 343 L 250 362' },
      { from: 'out', to: 'end', path: 'M 250 402 L 250 416' },
    ],
    getExecutionPath: (s) => {
      const steps = [
        { nodeId: 'start', log: 'Inicio: preparar ingredientes en un bol.' },
        { nodeId: 'in', log: 'Entrada: 1¼ taza de agua, pizca de sal, 1 taza de harina.' },
        { nodeId: 'mix', log: 'Proceso: amasado uniforme durante 2 minutos.' },
        { nodeId: 'dec', log: `Decisión: ¿Masa muy seca? → ${s.dryDough ? 'SÍ' : 'NO'}.` },
      ];
      if (s.dryDough) {
        steps.push({ nodeId: 'water', log: 'Rama Sí: agregando chorrito de agua para suavizar masa.' });
      }
      steps.push({ nodeId: 'cook', log: 'Proceso: disco moldeado y asado en budare por ambos lados.' });
      steps.push({ nodeId: 'out', log: 'Salida: arepa dorada, crujiente y lista para rellenar.' });
      steps.push({ nodeId: 'end', log: 'Fin del algoritmo.' });
      return steps;
    },
  },
  colegio: {
    title: 'Algoritmo: Llegar al Colegio',
    subtitle: 'Descomposición con decisiones de clima y transporte',
    nodes: [
      { id: 'start', shape: 'oval', label: 'Inicio', x: 250, y: 34, w: 120, h: 38, pseudocode: 'Algoritmo LlegarAlColegio' },
      { id: 'prep', shape: 'rect', label: 'Despertar, uniforme y morral', x: 250, y: 94, w: 196, h: 42, pseudocode: '  Leer llueve, hayAutobus' },
      { id: 'rain', shape: 'diamond', label: '¿Está lloviendo?', x: 250, y: 170, w: 162, h: 68, pseudocode: '  Si llueve = "si" Entonces' },
      { id: 'umb', shape: 'rect', label: 'Tomar paraguas', x: 428, y: 170, w: 138, h: 42, pseudocode: '    Escribir "Tomar paraguas"' },
      { id: 'bus', shape: 'diamond', label: '¿Pasó el autobús?', x: 250, y: 264, w: 166, h: 68, pseudocode: '  FinSi; Si hayAutobus = "si" Entonces' },
      { id: 'ride', shape: 'rect', label: 'Subir al autobús', x: 428, y: 264, w: 138, h: 42, pseudocode: '    Escribir "Viajar en autobús"' },
      { id: 'walk', shape: 'rect', label: 'Caminar ruta rápida', x: 92, y: 264, w: 140, h: 42, pseudocode: '  Sino Escribir "Caminar al liceo"' },
      { id: 'out', shape: 'io', label: 'Entrar al salón a tiempo', x: 250, y: 358, w: 186, h: 42, pseudocode: '  FinSi; Escribir "Llegué al salón"' },
      { id: 'end', shape: 'oval', label: 'Fin', x: 250, y: 420, w: 114, h: 36, pseudocode: 'FinAlgoritmo' },
    ],
    edges: [
      { from: 'start', to: 'prep', path: 'M 250 53 L 250 73' },
      { from: 'prep', to: 'rain', path: 'M 250 115 L 250 136' },
      { from: 'rain', to: 'umb', label: 'Sí', path: 'M 331 170 L 359 170', labelPos: { x: 344, y: 160 } },
      { from: 'umb', to: 'bus', path: 'M 428 191 L 428 214 L 250 214 L 250 230' },
      { from: 'rain', to: 'bus', label: 'No', path: 'M 250 204 L 250 230', labelPos: { x: 234, y: 217 } },
      { from: 'bus', to: 'ride', label: 'Sí', path: 'M 333 264 L 359 264', labelPos: { x: 345, y: 254 } },
      { from: 'bus', to: 'walk', label: 'No', path: 'M 167 264 L 162 264', labelPos: { x: 162, y: 252 } },
      { from: 'ride', to: 'out', path: 'M 428 285 L 428 358 L 343 358' },
      { from: 'walk', to: 'out', path: 'M 92 285 L 92 358 L 157 358' },
      { from: 'out', to: 'end', path: 'M 250 379 L 250 402' },
    ],
    getExecutionPath: (s) => {
      const steps = [
        { nodeId: 'start', log: 'Inicio: 6:15 a.m. en casa.' },
        { nodeId: 'prep', log: 'Subproblema Casa: aseo, uniforme, desayuno y morral.' },
        { nodeId: 'rain', log: `Decisión Clima: ¿Está lloviendo? → ${s.isRaining ? 'SÍ' : 'NO'}.` },
      ];
      if (s.isRaining) {
        steps.push({ nodeId: 'umb', log: 'Rama Sí: tomando paraguas antes de salir.' });
      }
      steps.push({ nodeId: 'bus', log: `Decisión Transporte: ¿Pasó el autobús? → ${s.busArrived ? 'SÍ' : 'NO'}.` });
      if (s.busArrived) {
        steps.push({ nodeId: 'ride', log: 'Rama Sí: abordando transporte público hacia el liceo.' });
      } else {
        steps.push({ nodeId: 'walk', log: 'Rama No: caminando por la acera principal.' });
      }
      steps.push({ nodeId: 'out', log: 'Salida: ingreso al portón del colegio antes del timbre.' });
      steps.push({ nodeId: 'end', log: 'Fin del algoritmo.' });
      return steps;
    },
  },
  ecuacion: {
    title: 'Algoritmo: Ecuación de 2do Grado',
    subtitle: 'ax² + bx + c = 0 · Evaluación del discriminante Δ = b² - 4ac',
    nodes: [
      { id: 'start', shape: 'oval', label: 'Inicio', x: 250, y: 32, w: 118, h: 38, pseudocode: 'Algoritmo EcuacionCuadratica' },
      { id: 'in', shape: 'io', label: 'Leer a, b, c (a ≠ 0)', x: 250, y: 92, w: 176, h: 42, pseudocode: '  Leer a, b, c' },
      { id: 'disc', shape: 'rect', label: 'Δ = b² - 4·a·c', x: 250, y: 154, w: 164, h: 42, pseudocode: '  D <- (b * b) - (4 * a * c)' },
      { id: 'dec', shape: 'diamond', label: '¿Es Δ ≥ 0?', x: 250, y: 234, w: 156, h: 72, pseudocode: '  Si D >= 0 Entonces' },
      { id: 'real', shape: 'rect', label: 'x₁,₂ = (-b ± √Δ)/(2a)', x: 424, y: 234, w: 154, h: 46, pseudocode: '    x1 <- (-b+raiz(D))/(2*a); x2 <- (-b-raiz(D))/(2*a)' },
      { id: 'outReal', shape: 'io', label: 'Mostrar x₁ y x₂', x: 424, y: 318, w: 146, h: 42, pseudocode: '    Escribir "x1=", x1, " x2=", x2' },
      { id: 'outNo', shape: 'io', label: 'Sin solución en ℝ', x: 96, y: 234, w: 146, h: 44, pseudocode: '  Sino Escribir "Sin raíces reales"' },
      { id: 'end', shape: 'oval', label: 'Fin', x: 250, y: 400, w: 118, h: 38, pseudocode: '  FinSi; FinAlgoritmo' },
    ],
    edges: [
      { from: 'start', to: 'in', path: 'M 250 51 L 250 71' },
      { from: 'in', to: 'disc', path: 'M 250 113 L 250 133' },
      { from: 'disc', to: 'dec', path: 'M 250 175 L 250 198' },
      { from: 'dec', to: 'real', label: 'Sí', path: 'M 328 234 L 347 234', labelPos: { x: 337, y: 224 } },
      { from: 'real', to: 'outReal', path: 'M 424 257 L 424 297' },
      { from: 'outReal', to: 'end', path: 'M 424 339 L 424 400 L 309 400' },
      { from: 'dec', to: 'outNo', label: 'No', path: 'M 172 234 L 169 234', labelPos: { x: 165, y: 222 } },
      { from: 'outNo', to: 'end', path: 'M 96 256 L 96 400 L 191 400' },
    ],
    getExecutionPath: (s) => {
      const safeA = s.a === 0 ? 1 : s.a;
      const d = s.b * s.b - 4 * safeA * s.c;
      const steps = [
        { nodeId: 'start', log: 'Inicio: programa de cálculo cuadrático.' },
        { nodeId: 'in', log: `Entrada: a = ${safeA}, b = ${s.b}, c = ${s.c}.` },
        { nodeId: 'disc', log: `Proceso: Δ = (${s.b})² - 4(${safeA})(${s.c}) = ${d}.` },
        { nodeId: 'dec', log: `Decisión: ¿Es Δ (${d}) ≥ 0? → ${d >= 0 ? 'SÍ' : 'NO'}.` },
      ];
      if (d >= 0) {
        const x1 = ((-s.b + Math.sqrt(d)) / (2 * safeA)).toFixed(2);
        const x2 = ((-s.b - Math.sqrt(d)) / (2 * safeA)).toFixed(2);
        steps.push({ nodeId: 'real', log: `Rama Sí: calculando (-b ± √${d}) / ${2 * safeA}.` });
        steps.push({
          nodeId: 'outReal',
          log: d === 0 ? `Salida: raíz doble x₁ = x₂ = ${x1}.` : `Salida: x₁ = ${x1} y x₂ = ${x2}.`,
        });
      } else {
        steps.push({
          nodeId: 'outNo',
          log: `Rama No: como Δ = ${d} < 0, no existen raíces reales en ℝ.`,
        });
      }
      steps.push({ nodeId: 'end', log: 'Fin del algoritmo.' });
      return steps;
    },
  },
};

export function FlowchartSimulator() {
  const [algoKey, setAlgoKey] = useState<AlgoKey>('ecuacion');
  const [simState, setSimState] = useState<SimState>({
    hasSugar: true,
    dryDough: false,
    isRaining: true,
    busArrived: false,
    a: 1,
    b: -5,
    c: 6,
  });
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(1100);
  const [traceTab, setTraceTab] = useState<'trace' | 'pseudocode'>('trace');
  const [copiedCode, setCopiedCode] = useState(false);

  const flow = FLOW_DEFINITIONS[algoKey];
  const executionSteps = useMemo(() => flow.getExecutionPath(simState), [flow, simState]);
  const currentStep = executionSteps[Math.min(stepIdx, executionSteps.length - 1)];

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= executionSteps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, executionSteps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, executionSteps.length, speedMs]);

  const handleSelectAlgo = (key: AlgoKey) => {
    setIsPlaying(false);
    setAlgoKey(key);
    setStepIdx(0);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setStepIdx((prev) => (prev < executionSteps.length - 1 ? prev + 1 : 0));
  };

  const handleTogglePlay = () => {
    if (stepIdx >= executionSteps.length - 1) {
      setStepIdx(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const safeA = simState.a === 0 ? 1 : simState.a;
  const discriminant = simState.b * simState.b - 4 * safeA * simState.c;

  return (
    <div className="space-y-4">
      {/* Algorithm Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-200/75 p-1">
          {(
            [
              { key: 'ecuacion', label: 'Ecuación 2do Grado' },
              { key: 'cafe', label: 'Preparar Café' },
              { key: 'arepa', label: 'Hacer Arepa' },
              { key: 'colegio', label: 'Llegar al Colegio' },
            ] as { key: AlgoKey; label: string }[]
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleSelectAlgo(item.key)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                algoKey === item.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Paso</span>
          <span className="font-mono font-semibold tabular-nums text-slate-900">
            {stepIdx + 1} / {executionSteps.length}
          </span>
        </div>
      </div>

      {/* 2-Zone Sandbox Layout (65% Stage / 35% Control & Trace) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left Stage: Interactive SVG Flowchart */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-950 p-4 text-white lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-white">{flow.title}</h3>
              <p className="text-xs text-slate-400">{flow.subtitle}</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-300">
              <span>Activo:</span>
              <span className="font-mono text-sky-400">{currentStep.nodeId.toUpperCase()}</span>
            </div>
          </div>

          <div className="my-2 flex flex-1 items-center justify-center overflow-x-auto">
            <svg viewBox="0 0 530 460" className="h-auto max-h-[430px] w-full select-none">
              <defs>
                <marker id="sim-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
                </marker>
                <marker id="sim-arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                </marker>
              </defs>

              {/* Edges */}
              {flow.edges.map((edge, idx) => {
                const visitedFrom = executionSteps.slice(0, stepIdx + 1).some((s) => s.nodeId === edge.from);
                const visitedTo = executionSteps.slice(0, stepIdx + 1).some((s) => s.nodeId === edge.to);
                const isActiveEdge = visitedFrom && visitedTo;
                return (
                  <g key={`${edge.from}-${edge.to}-${idx}`}>
                    <path
                      d={edge.path}
                      fill="none"
                      stroke={isActiveEdge ? '#38BDF8' : '#475569'}
                      strokeWidth={isActiveEdge ? 2.5 : 1.75}
                      markerEnd={isActiveEdge ? 'url(#sim-arrow-active)' : 'url(#sim-arrow)'}
                    />
                    {edge.label && edge.labelPos && (
                      <text
                        x={edge.labelPos.x}
                        y={edge.labelPos.y}
                        textAnchor="middle"
                        className={`text-[11px] font-bold ${
                          edge.label === 'Sí' ? 'fill-emerald-400' : 'fill-rose-400'
                        }`}
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {flow.nodes.map((node) => {
                const isCurrent = currentStep.nodeId === node.id;
                const isVisited = executionSteps.slice(0, stepIdx).some((s) => s.nodeId === node.id);

                let fill = '#0F172A';
                let stroke = '#475569';
                let textFill = '#E2E8F0';

                if (node.shape === 'oval') stroke = '#10B981';
                if (node.shape === 'io') stroke = '#0EA5E9';
                if (node.shape === 'rect') stroke = '#6366F1';
                if (node.shape === 'diamond') stroke = '#F59E0B';

                if (isVisited) {
                  fill = '#1E293B';
                }
                if (isCurrent) {
                  fill = '#0284C7';
                  stroke = '#BAE6FD';
                  textFill = '#FFFFFF';
                }

                const left = node.x - node.w / 2;
                const top = node.y - node.h / 2;

                return (
                  <g key={node.id}>
                    {isCurrent && (
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r={Math.max(node.w, node.h) * 0.42}
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="2"
                        initial={{ opacity: 0.6, scale: 0.9 }}
                        animate={{ opacity: [0.6, 0.15, 0.6], scale: [0.95, 1.08, 0.95] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                      />
                    )}

                    {node.shape === 'oval' && (
                      <rect x={left} y={top} width={node.w} height={node.h} rx={node.h / 2} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 3 : 2} />
                    )}

                    {node.shape === 'rect' && (
                      <rect x={left} y={top} width={node.w} height={node.h} rx={6} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 3 : 2} />
                    )}

                    {node.shape === 'io' && (
                      <polygon
                        points={`${left + 14},${top} ${left + node.w},${top} ${left + node.w - 14},${top + node.h} ${left},${top + node.h}`}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurrent ? 3 : 2}
                      />
                    )}

                    {node.shape === 'diamond' && (
                      <polygon
                        points={`${node.x},${top} ${left + node.w},${node.y} ${node.x},${top + node.h} ${left},${node.y}`}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurrent ? 3 : 2}
                      />
                    )}

                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={textFill}
                      className="text-[11.5px] font-semibold"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Control & Trace Deck */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
          <div className="space-y-4">
            {/* Playback Controls */}
            <div>
              <p className="text-xs font-semibold text-slate-500">Controles de Simulación</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {isPlaying ? 'Pausar' : 'Ejecutar'}
                </button>
                <button
                  type="button"
                  onClick={handleStepForward}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  Paso
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reiniciar
                </button>
              </div>
              <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-600">
                <span>Velocidad:</span>
                <button
                  type="button"
                  onClick={() => setSpeedMs(1200)}
                  className={`rounded px-2 py-0.5 font-mono text-xs ${speedMs === 1200 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}
                >
                  1x
                </button>
                <button
                  type="button"
                  onClick={() => setSpeedMs(600)}
                  className={`rounded px-2 py-0.5 font-mono text-xs ${speedMs === 600 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}
                >
                  2x
                </button>
              </div>
            </div>

            {/* Dynamic Inputs per Algorithm */}
            <div className="border-t border-slate-200 pt-4">
              <p className="text-xs font-semibold text-slate-500">Entradas / Condiciones de Prueba</p>

              {algoKey === 'cafe' && (
                <div className="mt-2.5 space-y-2">
                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800">
                    <span>¿Desea azúcar?</span>
                    <input
                      type="checkbox"
                      checked={simState.hasSugar}
                      onChange={(e) => {
                        setSimState((s) => ({ ...s, hasSugar: e.target.checked }));
                        setStepIdx(0);
                      }}
                      className="h-4 w-4 accent-sky-600"
                    />
                  </label>
                </div>
              )}

              {algoKey === 'arepa' && (
                <div className="mt-2.5 space-y-2">
                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800">
                    <span>¿Masa muy seca?</span>
                    <input
                      type="checkbox"
                      checked={simState.dryDough}
                      onChange={(e) => {
                        setSimState((s) => ({ ...s, dryDough: e.target.checked }));
                        setStepIdx(0);
                      }}
                      className="h-4 w-4 accent-sky-600"
                    />
                  </label>
                </div>
              )}

              {algoKey === 'colegio' && (
                <div className="mt-2.5 space-y-2">
                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800">
                    <span>¿Está lloviendo?</span>
                    <input
                      type="checkbox"
                      checked={simState.isRaining}
                      onChange={(e) => {
                        setSimState((s) => ({ ...s, isRaining: e.target.checked }));
                        setStepIdx(0);
                      }}
                      className="h-4 w-4 accent-sky-600"
                    />
                  </label>
                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800">
                    <span>¿Pasó el autobús?</span>
                    <input
                      type="checkbox"
                      checked={simState.busArrived}
                      onChange={(e) => {
                        setSimState((s) => ({ ...s, busArrived: e.target.checked }));
                        setStepIdx(0);
                      }}
                      className="h-4 w-4 accent-sky-600"
                    />
                  </label>
                </div>
              )}

              {algoKey === 'ecuacion' && (
                <div className="mt-2.5 space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between font-mono tabular-nums text-slate-700">
                      <span>Coeficiente a (≠ 0)</span>
                      <span className="font-semibold">{safeA}</span>
                    </div>
                    <input
                      type="range"
                      min={-4}
                      max={4}
                      step={1}
                      value={simState.a}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setSimState((s) => ({ ...s, a: v === 0 ? 1 : v }));
                        setStepIdx(0);
                      }}
                      className="mt-1 w-full accent-sky-600"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-mono tabular-nums text-slate-700">
                      <span>Coeficiente b</span>
                      <span className="font-semibold">{simState.b}</span>
                    </div>
                    <input
                      type="range"
                      min={-8}
                      max={8}
                      step={1}
                      value={simState.b}
                      onChange={(e) => {
                        setSimState((s) => ({ ...s, b: Number(e.target.value) }));
                        setStepIdx(0);
                      }}
                      className="mt-1 w-full accent-sky-600"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-mono tabular-nums text-slate-700">
                      <span>Coeficiente c</span>
                      <span className="font-semibold">{simState.c}</span>
                    </div>
                    <input
                      type="range"
                      min={-8}
                      max={10}
                      step={1}
                      value={simState.c}
                      onChange={(e) => {
                        setSimState((s) => ({ ...s, c: Number(e.target.value) }));
                        setStepIdx(0);
                      }}
                      className="mt-1 w-full accent-sky-600"
                    />
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] tabular-nums text-slate-700">
                    {safeA}x² {simState.b >= 0 ? `+ ${simState.b}` : `- ${Math.abs(simState.b)}`}x{' '}
                    {simState.c >= 0 ? `+ ${simState.c}` : `- ${Math.abs(simState.c)}`} = 0 · Δ = {discriminant}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Live Execution Trace & Synchronized Pseudocode */}
          <div className="border-t border-slate-200 pt-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Terminal className="h-3.5 w-3.5 text-sky-600" />
                <span>{traceTab === 'trace' ? 'Traza en Vivo' : 'Pseudocódigo (PSeInt)'}</span>
              </div>
              <div className="flex items-center gap-1 rounded-md bg-slate-100 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setTraceTab('trace')}
                  className={`rounded px-2 py-0.5 font-semibold transition-colors ${
                    traceTab === 'trace' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Traza
                </button>
                <button
                  type="button"
                  onClick={() => setTraceTab('pseudocode')}
                  className={`rounded px-2 py-0.5 font-semibold transition-colors ${
                    traceTab === 'pseudocode' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Pseudocódigo
                </button>
              </div>
            </div>

            {traceTab === 'trace' ? (
              <div className="mt-2 max-h-36 space-y-1.5 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[11.5px] leading-relaxed">
                {executionSteps.slice(0, stepIdx + 1).map((step, i) => (
                  <div
                    key={`${step.nodeId}-${i}`}
                    className={i === stepIdx ? 'font-semibold text-sky-800' : 'text-slate-500'}
                  >
                    <span className="tabular-nums text-slate-400">{i + 1}. </span>
                    {step.log}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-2 space-y-2">
                <div className="max-h-32 space-y-1 overflow-y-auto rounded-lg border border-slate-200 bg-slate-950 p-3 font-mono text-[11.5px] leading-relaxed text-slate-400">
                  {flow.nodes.map((node, i) => {
                    const isActiveNode = currentStep.nodeId === node.id;
                    return (
                      <div
                        key={node.id}
                        className={`rounded px-1.5 py-0.5 ${
                          isActiveNode ? 'bg-sky-900/70 font-semibold text-sky-200' : ''
                        }`}
                      >
                        <span className="mr-2 tabular-nums text-slate-600">{i + 1}</span>
                        {node.pseudocode}
                      </div>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(flow.nodes.map((n) => n.pseudocode).join('\n'));
                      setCopiedCode(true);
                      window.setTimeout(() => setCopiedCode(false), 1800);
                    } catch {
                      // Ignore clipboard restrictions
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copiedCode ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  {copiedCode ? 'Copiado para PSeInt' : 'Copiar pseudocódigo PSeInt'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
