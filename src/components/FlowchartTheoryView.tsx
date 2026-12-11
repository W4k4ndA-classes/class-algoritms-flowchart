import { useState } from 'react';
import { CheckCircle2, Layers, ShieldAlert } from 'lucide-react';
import { FLOWCHART_SYMBOLS } from '../data/presentationData';
import { FlowchartSymbolSvg } from './SvgAnimations';
import { RevealWidget } from './RevealWidget';

interface TheoryRule {
  id: string;
  title: string;
  explanation: string;
  badPractice: string;
  goodPractice: string;
}

const CONSTRUCTION_RULES: TheoryRule[] = [
  {
    id: 'direction',
    title: '1. Flujo de arriba hacia abajo y de izquierda a derecha',
    explanation:
      'Todo diagrama se lee como una página: comienza en la parte superior y desciende siguiendo las flechas hacia el final.',
    badPractice: 'Colocar el Inicio abajo o hacer flechas que suban sin ser un ciclo.',
    goodPractice: 'Ubicar Inicio arriba, pasos ordenados al centro y Fin abajo.',
  },
  {
    id: 'unique-terminals',
    title: '2. Un solo Inicio y rutas conectadas al Fin',
    explanation:
      'Un diagrama válido tiene exactamente un símbolo de Inicio y todas las ramas deben terminar conectadas a un Fin (sin caminos muertos).',
    badPractice: 'Dejar una rama "No" de un rombo suelta sin conectarla al resto del flujo.',
    goodPractice: 'Unir ambas salidas del rombo hacia los siguientes pasos o hacia Fin.',
  },
  {
    id: 'diamond-two-exits',
    title: '3. Todo rombo de decisión tiene exactamente dos salidas',
    explanation:
      'La pregunta dentro del rombo debe responderse con Verdadero (Sí) o Falso (No). Cada flecha saliente debe llevar su etiqueta.',
    badPractice: 'Escribir "¿Qué sabor quieres?" dentro de un rombo o sacar flechas sin etiqueta Sí/No.',
    goodPractice: 'Preguntar "¿Desea azúcar?" con salida derecha Sí y salida inferior/izquierda No.',
  },
  {
    id: 'action-verbs',
    title: '4. Textos breves con verbos y variables claras',
    explanation:
      'Dentro de los símbolos se escriben acciones concretas o cálculos precisos, evitando párrafos largos.',
    badPractice: 'Escribir "Entonces el estudiante procede cuidadosamente a mezclar todo".',
    goodPractice: 'Escribir "Leer agua, harina" o "prom <- (n1 + n2 + n3) / 3".',
  },
];

const PSEINT_EQUIVALENTS: Record<string, { pseintBlock: string; colorNote: string }> = {
  terminal: {
    pseintBlock: 'Algoritmo Nombre ... FinAlgoritmo',
    colorNote: 'En PSeInt aparece automáticamente al abrir el editor de diagrama de flujo.',
  },
  io: {
    pseintBlock: 'Escribir (salida) / Leer (entrada)',
    colorNote: 'En PSeInt: verde/azul con flecha hacia afuera (Escribir) y rosa/rojo con flecha hacia adentro (Leer).',
  },
  process: {
    pseintBlock: 'Asignar (variable <- expresión)',
    colorNote: 'En PSeInt es un rectángulo amarillo donde guardas cálculos o cambios de estado.',
  },
  decision: {
    pseintBlock: 'Si <condición> Entonces ... Sino',
    colorNote: 'En PSeInt es el rombo que abre dos columnas: V (Verdadero) y F (Falso).',
  },
  arrow: {
    pseintBlock: 'Conexión automática entre bloques',
    colorNote: 'PSeInt dibuja y reorganiza las líneas de flujo automáticamente al arrastrar bloques.',
  },
};

export function FlowchartTheoryView() {
  const [selectedSymbolId, setSelectedSymbolId] = useState<'terminal' | 'io' | 'process' | 'decision' | 'arrow'>('terminal');
  const [selectedRuleId, setSelectedRuleId] = useState<string>(CONSTRUCTION_RULES[0].id);
  const [tab, setTab] = useState<'symbols' | 'rules'>('symbols');

  const currentSymbol = FLOWCHART_SYMBOLS.find((s) => s.id === selectedSymbolId) ?? FLOWCHART_SYMBOLS[0];
  const pseintMap = PSEINT_EQUIVALENTS[currentSymbol.id];
  const currentRule = CONSTRUCTION_RULES.find((r) => r.id === selectedRuleId) ?? CONSTRUCTION_RULES[0];

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/75 p-1">
          <button
            type="button"
            onClick={() => setTab('symbols')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              tab === 'symbols' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Símbolos ANSI/ISO y PSeInt
          </button>
          <button
            type="button"
            onClick={() => setTab('rules')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              tab === 'rules' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Reglas para construir un diagrama válido
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Metodología: Analizar (E/P/S) → Dibujar símbolos → Simular en PSeInt
        </p>
      </div>

      {tab === 'symbols' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Symbol Selector List */}
          <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
            {FLOWCHART_SYMBOLS.map((sym, index) => {
              const active = sym.id === selectedSymbolId;
              return (
                <button
                  key={sym.id}
                  type="button"
                  onClick={() => setSelectedSymbolId(sym.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors ${
                    active
                      ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500">{sym.shapeName}</p>
                    <p className="text-base font-bold text-slate-900">{sym.name}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-sky-700">0{index + 1}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Animated SVG Preview + PSeInt Mapping + Hidden Examples */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <p className="text-xs font-semibold text-sky-700">{currentSymbol.shapeName}</p>
                  <h3 className="text-xl font-bold text-slate-900">{currentSymbol.name}</h3>
                </div>
                <Layers className="h-5 w-5 text-slate-400" />
              </div>

              <div className="my-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <FlowchartSymbolSvg symbolId={currentSymbol.id} />
              </div>

              <p className="text-sm leading-relaxed text-slate-700">{currentSymbol.role}</p>

              <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 text-xs text-slate-800">
                <p className="font-mono font-bold text-sky-900">En PSeInt: {pseintMap.pseintBlock}</p>
                <p className="mt-1 text-slate-700">{pseintMap.colorNote}</p>
              </div>

              <div className="mt-4">
                <RevealWidget
                  showLabel="Mostrar ejemplos de aplicación"
                  hideLabel="Ocultar ejemplos"
                  resetKey={currentSymbol.id}
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs font-bold text-slate-900">En la vida diaria</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{currentSymbol.everydayExample}</p>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs font-bold text-slate-900">En Matemática (4to Año)</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{currentSymbol.mathExample}</p>
                    </div>
                  </div>
                </RevealWidget>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="space-y-2.5 lg:col-span-5">
            {CONSTRUCTION_RULES.map((rule) => {
              const active = rule.id === selectedRuleId;
              return (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => setSelectedRuleId(rule.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900">{rule.title}</p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-sky-700">Norma de diseño</p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{currentRule.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{currentRule.explanation}</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                <p className="font-bold text-slate-900">Método de 4 pasos antes de dibujar en PSeInt:</p>
                <p className="mt-1 leading-relaxed">
                  <strong>Paso 1:</strong> Identifica qué datos entran (Leer). · <strong>Paso 2:</strong> Qué cálculos o acciones se ejecutan. · <strong>Paso 3:</strong> Qué decisiones Sí/No se toman. · <strong>Paso 4:</strong> Qué resultado sale (Escribir).
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <RevealWidget
                showLabel="Mostrar error típico y corrección"
                hideLabel="Ocultar comparación"
                resetKey={currentRule.id}
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2 rounded-lg bg-rose-50 p-3 text-rose-950">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <div>
                      <p className="font-bold">Evita hacer esto</p>
                      <p className="mt-0.5">{currentRule.badPractice}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-emerald-950">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-bold">Hazlo así</p>
                      <p className="mt-0.5">{currentRule.goodPractice}</p>
                    </div>
                  </div>
                </div>
              </RevealWidget>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
