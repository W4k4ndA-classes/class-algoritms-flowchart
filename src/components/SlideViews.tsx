import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  PlayCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  ALGORITHM_PROPERTIES,
  EXTERNAL_TOOLS,
  IMAGES,
  SCHOOL_STEPS_INITIAL,
  SchoolStepItem,
} from '../data/presentationData';
import { ResilientImage } from './ResilientImage';
import {
  DecompositionTreeSvg,
  InputProcessOutputSvg,
  QuadraticParabolaSvg,
} from './SvgAnimations';
import { MentimeterLive } from './MentimeterLive';
import { FlowchartSimulator } from './FlowchartSimulator';
import { KahootQuiz } from './KahootQuiz';
import { VariablesPlayground } from './VariablesPlayground';
import { ControlStructuresView } from './ControlStructuresView';
import { DeskCheckView } from './DeskCheckView';
import { SequentialThinkingView } from './SequentialThinkingView';
import { FlowchartTheoryView } from './FlowchartTheoryView';
import { PseintGuideView } from './PseintGuideView';
import { PseintExercisesView } from './PseintExercisesView';
import { RevealWidget } from './RevealWidget';

interface SlideProps {
  onGoToSlide: (slideIndex: number) => void;
}

export function Slide01Cover({ onGoToSlide }: SlideProps) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
      <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>4to Año de Bachillerato</span>
            <span aria-hidden="true">·</span>
            <span>Academia STEAM</span>
            <span aria-hidden="true">·</span>
            <span>Clase Interactiva</span>
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Algoritmos y Diagramas de Flujo
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Aprende cómo transformar problemas de la vida diaria y ecuaciones matemáticas en instrucciones claras que cualquier persona o computadora puede ejecutar paso a paso.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onGoToSlide(2)}
            className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/40"
          >
            <p className="font-mono text-xs font-semibold text-sky-700">01. Fundamentos</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Qué son y para qué sirven</p>
          </button>
          <button
            type="button"
            onClick={() => onGoToSlide(4)}
            className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/40"
          >
            <p className="font-mono text-xs font-semibold text-sky-700">02. Recetas y Álgebra</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Café, Arepa y 2do Grado</p>
          </button>
          <button
            type="button"
            onClick={() => onGoToSlide(8)}
            className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/40"
          >
            <p className="font-mono text-xs font-semibold text-sky-700">03. PSeInt paso a paso</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Guía, Café y Arepa en diagramas</p>
          </button>
          <button
            type="button"
            onClick={() => onGoToSlide(10)}
            className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/40"
          >
            <p className="font-mono text-xs font-semibold text-sky-700">04. Simulación en PC</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Diagramas de flujo en vivo</p>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onGoToSlide(1)}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
          >
            Iniciar con Rompehielos
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onGoToSlide(10)}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            <PlayCircle className="h-4 w-4 text-sky-600" />
            Ir al Simulador
          </button>
        </div>
      </div>

      <div className="lg:col-span-6">
        <ResilientImage
          src={IMAGES.heroClassroom}
          alt="Estudiantes de 4to año de bachillerato colaborando alrededor de diagramas de flujo en el aula STEAM"
          caption="Del razonamiento cotidiano en el salón a la simulación computacional"
          aspectClass="h-full min-h-[320px] lg:min-h-[460px]"
        />
      </div>
    </div>
  );
}

export function Slide02Mentimeter() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bloque 1 · Activación en el Aula</span>
          <span aria-hidden="true">·</span>
          <span>Herramienta sugerida: Mentimeter</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Antes de definirlo: tú ya usas algoritmos todos los días
        </h2>
        <p className="text-base text-slate-600">
          Participa en la votación en vivo o suma palabras clave desde el salón para descubrir cómo pensamos en secuencia.
        </p>
      </div>

      <MentimeterLive />
    </div>
  );
}

export function Slide03WhatIsAlgorithm() {
  const [selectedPropId, setSelectedPropId] = useState(ALGORITHM_PROPERTIES[0].id);
  const [ipoFocus, setIpoFocus] = useState<'all' | 'input' | 'process' | 'output'>('all');

  const selectedProp = ALGORITHM_PROPERTIES.find((p) => p.id === selectedPropId) ?? ALGORITHM_PROPERTIES[0];

  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bloque 1 · Concepto Fundamental</span>
          <span aria-hidden="true">·</span>
          <span>¿Qué son y para qué sirven?</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Un algoritmo es una receta precisa para resolver un problema
        </h2>
        <p className="text-base text-slate-600">
          Sirve para automatizar tareas, evitar errores por improvisación y comunicar la solución a otras personas o a una computadora.
        </p>
      </div>

      {/* Animated SVG Model: Input -> Process -> Output */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-900">Estructura universal de todo algoritmo</h3>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'all', label: 'Flujo completo' },
                { id: 'input', label: '1. Entrada' },
                { id: 'process', label: '2. Proceso' },
                { id: 'output', label: '3. Salida' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIpoFocus(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  ipoFocus === item.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <InputProcessOutputSvg activeStage={ipoFocus} />
      </div>

      {/* Interactive 4 Properties Explorer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          {ALGORITHM_PROPERTIES.map((prop, index) => {
            const isSelected = prop.id === selectedPropId;
            return (
              <button
                key={prop.id}
                type="button"
                onClick={() => setSelectedPropId(prop.id)}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-sky-700">0{index + 1}</span>
                <span className="mt-2 text-base font-bold text-slate-900">{prop.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold text-sky-700">Característica seleccionada</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">{selectedProp.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{selectedProp.summary}</p>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <RevealWidget
              showLabel="Mostrar ejemplo y error común"
              hideLabel="Ocultar ejemplos"
              resetKey={selectedProp.id}
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-emerald-50 p-3.5 text-xs text-emerald-950">
                  <p className="font-bold">Ejemplo correcto</p>
                  <p className="mt-1 leading-relaxed">{selectedProp.example}</p>
                </div>
                <div className="rounded-lg bg-rose-50 p-3.5 text-xs text-rose-950">
                  <p className="font-bold">Error común</p>
                  <p className="mt-1 leading-relaxed">{selectedProp.counterExample}</p>
                </div>
              </div>
            </RevealWidget>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide04ThreeExamples({ onGoToSlide }: SlideProps) {
  const [activeTab, setActiveTab] = useState<'cafe' | 'arepa' | 'ecuacion'>('cafe');
  const [coefA, setCoefA] = useState(1);
  const [coefB, setCoefB] = useState(-5);
  const [coefC, setCoefC] = useState(6);

  const safeA = coefA === 0 ? 1 : coefA;
  const delta = coefB * coefB - 4 * safeA * coefC;
  const x1 = delta >= 0 ? ((-coefB + Math.sqrt(delta)) / (2 * safeA)).toFixed(2) : null;
  const x2 = delta >= 0 ? ((-coefB - Math.sqrt(delta)) / (2 * safeA)).toFixed(2) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bloque 2 · El Algoritmo como Receta</span>
            <span aria-hidden="true">·</span>
            <span>Tres ejemplos de la clase</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            De la cocina al álgebra: misma lógica, distintos datos
          </h2>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-200/75 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('cafe')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'cafe' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Café
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('arepa')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'arepa' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Arepa
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ecuacion')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'ecuacion' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. Ecuación 2do Grado
          </button>
        </div>
      </div>

      {activeTab === 'cafe' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <ResilientImage
              src={IMAGES.coffeeRecipe}
              alt="Ingredientes ordenados para preparar café en secuencia: granos, café molido en greca, agua caliente y taza servida"
              caption="Entradas (agua + café) → Proceso (colar) → Salida (taza caliente)"
              aspectClass="h-full min-h-[280px]"
            />
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Algoritmo 1: Preparar un Café</h3>
              <p className="mt-1 text-sm text-slate-600">
                Pide primero a los estudiantes que dicten los pasos en voz alta y luego revela la solución.
              </p>
              <div className="mt-4">
                <RevealWidget showLabel="Mostrar solución paso a paso" hideLabel="Ocultar pasos" resetKey="cafe">
                  <ol className="space-y-2.5 text-sm text-slate-800">
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-sky-700">01.</span>
                      <span><strong>Inicio:</strong> Verificar que haya agua, café molido y taza limpia.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-sky-700">02.</span>
                      <span><strong>Entrada:</strong> Llenar la base de la greca o cafetera con 200 ml de agua.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-sky-700">03.</span>
                      <span><strong>Proceso:</strong> Colocar 2 cucharadas de café en el filtro y enroscar.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-sky-700">04.</span>
                      <span><strong>Proceso:</strong> Calentar a fuego medio hasta que suba todo el café colado.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-amber-700">05.</span>
                      <span><strong>Decisión:</strong> ¿Desea azúcar? Si es Sí, agregar al gusto y remover.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-emerald-700">06.</span>
                      <span><strong>Salida y Fin:</strong> Servir en la taza.</span>
                    </li>
                  </ol>
                </RevealWidget>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => onGoToSlide(9)}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                Ver guía paso a paso en PSeInt
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onGoToSlide(10)}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-800"
              >
                Simular este diagrama en la computadora
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'arepa' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <ResilientImage
              src={IMAGES.arepaKitchen}
              alt="Pasos para hacer una arepa: harina de maíz, agua, bola de masa y arepas doradas en el budare"
              caption="Cada ingrediente y tiempo de cocción define el resultado final"
              aspectClass="h-full min-h-[280px]"
            />
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Algoritmo 2: Hacer una Arepa</h3>
              <p className="mt-1 text-sm text-slate-600">
                Desafía al grupo a identificar las proporciones y decisiones antes de revelar los pasos.
              </p>
              <div className="mt-4">
                <RevealWidget showLabel="Mostrar solución paso a paso" hideLabel="Ocultar pasos" resetKey="arepa">
                  <ol className="space-y-2.5 text-sm text-slate-800">
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-sky-700">01.</span>
                      <span><strong>Entrada:</strong> Colocar 1¼ tazas de agua tibia y ½ cucharadita de sal en un bol.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-sky-700">02.</span>
                      <span><strong>Proceso:</strong> Agregar 1 taza de harina de maíz precocida poco a poco y amasar.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-amber-700">03.</span>
                      <span><strong>Decisión:</strong> ¿La masa quedó muy seca? Si es Sí, añadir un poco más de agua.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-sky-700">04.</span>
                      <span><strong>Proceso:</strong> Formar una bola, aplanarla en disco y llevar al budare caliente.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-amber-700">05.</span>
                      <span><strong>Ciclo:</strong> Esperar 5 min, voltear y repetir hasta que suene hueca al golpearla.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold tabular-nums text-emerald-700">06.</span>
                      <span><strong>Salida y Fin:</strong> Abrir, rellenar al gusto y servir caliente.</span>
                    </li>
                  </ol>
                </RevealWidget>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => onGoToSlide(9)}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                Ver guía paso a paso en PSeInt
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onGoToSlide(10)}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-800"
              >
                Probar en el simulador de flujo
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'ecuacion' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Algoritmo 3: Ecuación de 2do Grado</h3>
                <p className="mt-1 font-mono text-sm text-sky-700">ax² + bx + c = 0 · x = (-b ± √(b² - 4ac)) / 2a</p>
              </div>

              <ol className="space-y-2 text-sm text-slate-700">
                <li>
                  <strong className="font-mono text-slate-900">01. Leer:</strong> coeficientes reales <em>a</em> (≠ 0), <em>b</em> y <em>c</em>.
                </li>
                <li>
                  <strong className="font-mono text-slate-900">02. Calcular:</strong> discriminante <span className="font-mono">Δ = b² - 4ac</span>.
                </li>
                <li>
                  <strong className="font-mono text-slate-900">03. Decidir:</strong>
                  {delta > 0 && ' Como Δ > 0, existen 2 raíces reales distintas.'}
                  {delta === 0 && ' Como Δ = 0, existe 1 raíz real doble.'}
                  {delta < 0 && ' Como Δ < 0, no hay solución en los números reales.'}
                </li>
              </ol>

              {/* Sliders */}
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                <div>
                  <div className="flex justify-between font-mono tabular-nums font-semibold text-slate-800">
                    <span>Valor de a (≠ 0)</span>
                    <span>{safeA}</span>
                  </div>
                  <input
                    type="range"
                    min={-4}
                    max={4}
                    step={1}
                    value={coefA}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setCoefA(v === 0 ? 1 : v);
                    }}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono tabular-nums font-semibold text-slate-800">
                    <span>Valor de b</span>
                    <span>{coefB}</span>
                  </div>
                  <input
                    type="range"
                    min={-8}
                    max={8}
                    step={1}
                    value={coefB}
                    onChange={(e) => setCoefB(Number(e.target.value))}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono tabular-nums font-semibold text-slate-800">
                    <span>Valor de c</span>
                    <span>{coefC}</span>
                  </div>
                  <input
                    type="range"
                    min={-8}
                    max={10}
                    step={1}
                    value={coefC}
                    onChange={(e) => setCoefC(Number(e.target.value))}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">Gráfica en tiempo real de y = ax² + bx + c</p>
                <span
                  className={`font-mono text-xs font-bold tabular-nums ${
                    delta >= 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  Δ = {delta}
                </span>
              </div>

              <QuadraticParabolaSvg a={safeA} b={coefB} c={coefC} />
            </div>

            <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-xs tabular-nums text-white">
              <p className="text-slate-300">
                Ecuación: {safeA}x² {coefB >= 0 ? `+ ${coefB}` : `- ${Math.abs(coefB)}`}x{' '}
                {coefC >= 0 ? `+ ${coefC}` : `- ${Math.abs(coefC)}`} = 0
              </p>
              <RevealWidget
                showLabel="Mostrar solución (Δ, x₁, x₂)"
                hideLabel="Ocultar solución"
                resetKey={`${safeA}-${coefB}-${coefC}`}
                variant="dark"
              >
                <p className="text-sm font-semibold text-sky-300">
                  Δ = {delta} ·{' '}
                  {delta > 0 && `x₁ = ${x1} · x₂ = ${x2}`}
                  {delta === 0 && `raíz doble x₁ = x₂ = ${x1}`}
                  {delta < 0 && 'Sin raíces reales en ℝ'}
                </p>
              </RevealWidget>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Slide05Decomposition() {
  const [branch, setBranch] = useState<'casa' | 'ruta' | 'plantel'>('casa');
  const [steps, setSteps] = useState<SchoolStepItem[]>(SCHOOL_STEPS_INITIAL);
  const [checked, setChecked] = useState<boolean>(false);

  const moveStep = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= steps.length) return;
    const copy = [...steps];
    const [removed] = copy.splice(idx, 1);
    copy.splice(target, 0, removed);
    setSteps(copy);
    setChecked(false);
  };

  const handleReset = () => {
    setSteps(SCHOOL_STEPS_INITIAL);
    setChecked(false);
  };

  const correctCount = steps.filter((step, idx) => step.correctOrder === idx + 1).length;
  const allCorrect = correctCount === steps.length;

  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bloque 3 · Descomposición de Problemas</span>
          <span aria-hidden="true">·</span>
          <span>Ejercicio: Algoritmo para llegar al colegio</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Divide un problema grande en pasos pequeños y manejables
        </h2>
        <p className="text-base text-slate-600">
          Descomponer consiste en partir un objetivo complejo en subtareas simples que podemos ordenar, verificar y corregir sin perder el rumbo.
        </p>
      </div>

      {/* Top Interactive Tree + Illustration */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Árbol de descomposición (haz clic en cada fase)</h3>
            <span className="text-xs font-medium text-sky-700">3 subproblemas</span>
          </div>
          <DecompositionTreeSvg selectedBranch={branch} onSelectBranch={setBranch} />
        </div>

        <div className="lg:col-span-5">
          <ResilientImage
            src={IMAGES.commuteSchool}
            alt="Ilustración de estudiante caminando hacia el colegio tomando decisiones en la ruta"
            caption="Cada decisión (clima, hora, autobús) se resuelve dentro de su propio bloque"
            aspectClass="h-full min-h-[230px]"
          />
        </div>
      </div>

      {/* Interactive Sequencing Exercise */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Práctica en clase: ordena el algoritmo para llegar al colegio
            </h3>
            <p className="text-xs text-slate-600">
              Usa las flechas para ubicar cada paso del 1 al 6 en el orden lógico correcto.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Mezclar
            </button>
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verificar orden
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {steps.map((item, idx) => {
            const isPositionCorrect = item.correctOrder === idx + 1;
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${
                  checked
                    ? isPositionCorrect
                      ? 'border-emerald-400 bg-emerald-50/70'
                      : 'border-rose-300 bg-rose-50/70'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-900 font-mono text-xs font-bold tabular-nums text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.text}</p>
                    <p className="text-[11px] text-slate-500">Fase: {item.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Subir paso ${idx + 1}`}
                    disabled={idx === 0}
                    onClick={() => moveStep(idx, -1)}
                    className="rounded-md border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Bajar paso ${idx + 1}`}
                    disabled={idx === steps.length - 1}
                    onClick={() => moveStep(idx, 1)}
                    className="rounded-md border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {checked && (
          <p className={`mt-4 text-sm font-semibold ${allCorrect ? 'text-emerald-700' : 'text-amber-700'}`}>
            {allCorrect
              ? '¡Secuencia perfecta! 6 de 6 pasos en orden lógico para llegar al colegio a tiempo.'
              : `Tienes ${correctCount} de 6 pasos en su posición exacta. Revisa qué ocurre antes de salir de casa.`}
          </p>
        )}

        <div className="mt-4 border-t border-slate-100 pt-3">
          <RevealWidget showLabel="Mostrar solución ordenada (1–6)" hideLabel="Ocultar solución">
            <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {[...SCHOOL_STEPS_INITIAL]
                .sort((a, b) => a.correctOrder - b.correctOrder)
                .map((s) => (
                  <li key={s.id} className="font-mono text-xs text-slate-800">
                    <strong>{s.correctOrder}.</strong> {s.text}
                  </li>
                ))}
            </ol>
          </RevealWidget>
        </div>
      </div>
    </div>
  );
}

export function Slide06FlowchartsIntro({ onGoToSlide }: SlideProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bloque 3 · Teoría de Diagramas de Flujo</span>
            <span aria-hidden="true">·</span>
            <span>Símbolos ANSI/ISO, reglas de diseño y método E-P-S</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Cómo construir diagramas de flujo sin errores de lógica
          </h2>
          <p className="text-base text-slate-600">
            Domina la simbología estándar, su equivalencia directa en PSeInt y las 4 reglas formales para transformar cualquier problema en un diagrama claro.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onGoToSlide(8)}
          className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Ir a PSeInt: herramienta del curso
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <FlowchartTheoryView />
    </div>
  );
}

export function SlidePseintGuide({ onGoToSlide }: SlideProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bloque 4 · Software de Práctica</span>
            <span aria-hidden="true">·</span>
            <span>PSeInt (Pseudocódigo Intérprete)</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            PSeInt: qué es, para qué sirve y cómo se usa
          </h2>
          <p className="text-base text-slate-600">
            La herramienta gratuita en español con la que dibujaremos, simularemos y probaremos paso a paso todos nuestros diagramas de flujo en 4to año.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onGoToSlide(9)}
          className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700"
        >
          Practicar 3 ejercicios guiados
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <PseintGuideView />
    </div>
  );
}

export function SlidePseintExercises({ onGoToSlide }: SlideProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bloque 4 · Práctica Guiada en PSeInt</span>
            <span aria-hidden="true">·</span>
            <span>Café, Arepa y Promedio Escolar</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            3 ejercicios resueltos paso a paso en diagramas de flujo
          </h2>
          <p className="text-base text-slate-600">
            Sigue las instrucciones exactas del editor visual (F7) de PSeInt y revela el diagrama terminado o el código listo para copiar cuando el grupo complete el reto.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onGoToSlide(10)}
          className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Abrir Simulador en Vivo
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <PseintExercisesView />
    </div>
  );
}

export function Slide07Simulator() {
  return (
    <div className="space-y-5">
      <div className="max-w-3xl space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bloque 5 · Conversión y Simulación en Vivo</span>
          <span aria-hidden="true">·</span>
          <span>Compatible con PSeInt</span>
        </div>
        <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Simulador interactivo y pseudocódigo PSeInt
        </h2>
        <p className="text-sm text-slate-600">
          Elige cualquiera de los 4 algoritmos de la clase, modifica sus condiciones o coeficientes, observa el recorrido visual y copia el código listo para pegar en PSeInt.
        </p>
      </div>

      <FlowchartSimulator />
    </div>
  );
}

export function Slide08ComputerTools() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-3 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Laboratorio de Computación y Aula</span>
            <span aria-hidden="true">·</span>
            <span>PSeInt y recursos complementarios</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Herramientas gratuitas para simular y participar en clase
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            En 4to año trabajaremos principalmente con PSeInt (editor F7 y ejecución F5), apoyándonos en plataformas interactivas para votar y evaluar en clase.
          </p>
        </div>

        <div className="lg:col-span-6">
          <ResilientImage
            src={IMAGES.flowchartLab}
            alt="Monitor de computadora ejecutando un diagrama de flujo estructurado con nodos y flechas"
            caption="De la libreta al editor de diagramas F7 en PSeInt"
            aspectClass="aspect-[16/9]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {EXTERNAL_TOOLS.map((tool) => (
          <div
            key={tool.name}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                <span className="text-sky-700">{tool.category}</span>
                <span>{tool.platform}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{tool.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.bestFor}</p>
              <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                <strong>Tip de aula:</strong> {tool.classroomTip}
              </p>
            </div>

            <a
              href={tool.url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800"
            >
              Visitar sitio oficial
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Slide09Kahoot() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Evaluación Gamificada · Estilo Kahoot!</span>
          <span aria-hidden="true">·</span>
          <span>8 preguntas contrarreloj</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Desafío relámpago de 4to año
        </h2>
        <p className="text-base text-slate-600">
          Responde antes de que el reloj llegue a cero. También puedes replicar estas mismas 8 preguntas en Kahoot.com para que cada estudiante juegue desde su teléfono.
        </p>
      </div>

      <KahootQuiz />
    </div>
  );
}

export function Slide10Summary({ onGoToSlide }: SlideProps) {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Cierre de la Sesión</span>
          <span aria-hidden="true">·</span>
          <span>Misión para la próxima clase</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Tres ideas que te llevas hoy y tu reto práctico
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="font-mono text-xs font-semibold text-sky-700">01. Teoría de Flujo</p>
          <h3 className="mt-2 text-lg font-bold text-slate-900">Símbolos y método E-P-S</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Todo diagrama parte de Entrada, Proceso y Salida, usando óvalos, paralelogramos, rectángulos y rombos binarios conectados de arriba hacia abajo.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="font-mono text-xs font-semibold text-sky-700">02. Práctica en PSeInt</p>
          <h3 className="mt-2 text-lg font-bold text-slate-900">Editor visual F7 y perfil Flexible</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Con PSeInt traduces tus pasos (como el café, la arepa o un promedio) a bloques arrastrables y verificas cada variable paso a paso con F5.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="font-mono text-xs font-semibold text-sky-700">03. Depuración</p>
          <h3 className="mt-2 text-lg font-bold text-slate-900">Prueba de escritorio primero</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Rastrear las variables antes de entregar evita errores típicos como divisiones entre cero o ciclos Mientras infinitos.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-slate-900 p-7 text-white md:flex-row md:items-center">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
            <Sparkles className="h-4 w-4" />
            <span>Misión práctica en PSeInt para laboratorio o casa</span>
          </div>
          <h3 className="text-xl font-bold">
            Construye y simula tu propio diagrama en PSeInt (F7 + F5)
          </h3>
          <p className="text-sm leading-relaxed text-slate-300">
            Activa el perfil Flexible en PSeInt, elige un cálculo de Física o Matemática de 4to año (por ejemplo velocidad o promedio), dibuja el diagrama con al menos un bloque Si-Entonces y ejecútalo paso a paso con F5 usando dos casos de prueba.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onGoToSlide(9)}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
          >
            Repasar Ejercicios PSeInt
          </button>
          <button
            type="button"
            onClick={() => onGoToSlide(10)}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Volver al Simulador
          </button>
          <button
            type="button"
            onClick={() => onGoToSlide(14)}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Repetir Kahoot
          </button>
        </div>
      </div>
    </div>
  );
}

export function SlideSequentialThinking() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bloque 1 · Base del Razonamiento Lógico</span>
          <span aria-hidden="true">·</span>
          <span>Preparación para programar</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Pensamiento secuencial: pensar paso a paso como una computadora
        </h2>
        <p className="text-base text-slate-600">
          Antes de escribir código, todo programador domina el pensamiento secuencial: ordenar acciones sabiendo que cada paso depende exactamente del anterior.
        </p>
      </div>

      <SequentialThinkingView />
    </div>
  );
}

export function SlideVariables() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Puente al Próximo Módulo · Introducción</span>
          <span aria-hidden="true">·</span>
          <span>Primer vistazo antes de programar</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Introducción suave: ¿dónde guarda la computadora los datos?
        </h2>
        <p className="text-base text-slate-600">
          En las próximas clases del curso profundizaremos en cómo programar. Aquí tienes un primer adelanto visual de qué es una variable y los tipos de datos básicos que usaremos.
        </p>
      </div>

      <VariablesPlayground />
    </div>
  );
}

export function SlideControlStructures() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bloque 3 · Arquitectura Lógica</span>
          <span aria-hidden="true">·</span>
          <span>Los 3 bloques universales</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Las 3 estructuras de control de todo algoritmo
        </h2>
        <p className="text-base text-slate-600">
          Desde preparar una arepa hasta programar una app móvil, cualquier solución se construye combinando secuencia, decisión y repetición.
        </p>
      </div>

      <ControlStructuresView />
    </div>
  );
}

export function SlideDeskCheck() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bloque 5 · Verificación en PSeInt</span>
          <span aria-hidden="true">·</span>
          <span>Ejecución Paso a Paso (F5) y Prueba de Escritorio</span>
        </div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Cómo probar y depurar un diagrama en PSeInt antes de entregarlo
        </h2>
        <p className="text-base text-slate-600">
          Usa la tabla de seguimiento (equivalente a la Prueba de Escritorio de PSeInt con F5) para verificar variables y corregir errores comunes antes de ejecutar el algoritmo.
        </p>
      </div>

      <DeskCheckView />
    </div>
  );
}
