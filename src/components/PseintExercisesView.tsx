import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { RevealWidget } from './RevealWidget';

type ExerciseId = 'cafe' | 'arepa' | 'promedio';

interface PseintBlockStep {
  step: number;
  pseintShape: 'Terminal' | 'Escribir' | 'Leer' | 'Asignar' | 'Si-Entonces' | 'Mientras';
  instruction: string;
  whereToFind?: string;
  exactContent: string;
}

interface ExerciseSpec {
  id: ExerciseId;
  title: string;
  subtitle: string;
  problemStatement: string;
  analysis: {
    inputs: string;
    process: string;
    outputs: string;
  };
  pseintSteps: PseintBlockStep[];
  pseintCode: string;
}

const EXERCISES: ExerciseSpec[] = [
  {
    id: 'cafe',
    title: 'Ejercicio 1: Preparar un Café en PSeInt',
    subtitle: 'Estructura secuencial + condicional simple (Si-Entonces)',
    problemStatement:
      'Diseña un diagrama de flujo en PSeInt que guíe la preparación de una taza de café, pregunte si el usuario desea azúcar y muestre el mensaje final.',
    analysis: {
      inputs: 'conAzucar (texto: "si" o "no")',
      process: 'Calentar agua, colar café y decidir si se agrega azúcar',
      outputs: 'Mensajes paso a paso y confirmación "Café servido"',
    },
    pseintSteps: [
      {
        step: 1,
        pseintShape: 'Terminal',
        instruction: 'Abre el editor de diagramas y nombra el algoritmo.',
        whereToFind:
          'Barra de herramientas superior → botón "Dibujar diagrama de flujo" (o tecla F7). Luego haz doble clic en el óvalo superior del lienzo central ("Algoritmo sin_titulo").',
        exactContent: 'Algoritmo PrepararCafe',
      },
      {
        step: 2,
        pseintShape: 'Escribir',
        instruction: 'Agrega el primer mensaje para indicar los ingredientes iniciales.',
        whereToFind:
          'Panel lateral derecho (pasa el mouse sobre la pestaña derecha si está oculta) → arrastra el paralelogramo verde con flecha saliendo ("Escribir") y suéltalo sobre la línea vertical central, justo debajo de "Algoritmo PrepararCafe".',
        exactContent: '"Paso 1: Llenar la greca con 200 ml de agua y 2 cdas de café"',
      },
      {
        step: 3,
        pseintShape: 'Escribir',
        instruction: 'Agrega un segundo mensaje para indicar la cocción y preguntar por el azúcar.',
        whereToFind:
          'Panel lateral derecho → arrastra otro paralelogramo verde ("Escribir") hacia la línea vertical del lienzo central, colocándolo exactamente debajo del bloque del paso 2.',
        exactContent: '"Paso 2: Calentar y colar. ¿Desea azúcar? (si/no)"',
      },
      {
        step: 4,
        pseintShape: 'Leer',
        instruction: 'Captura la respuesta que escribirá la persona en el teclado.',
        whereToFind:
          'Panel lateral derecho (debajo de Escribir) → arrastra el paralelogramo rosa/rojo con flecha entrando ("Leer") y suéltalo en la línea vertical central, debajo de la pregunta.',
        exactContent: 'conAzucar',
      },
      {
        step: 5,
        pseintShape: 'Si-Entonces',
        instruction: 'Inserta la decisión lógica para comprobar si pidió azúcar.',
        whereToFind:
          'Panel lateral derecho (sección de estructuras, mitad inferior) → arrastra el rombo ("Si-Entonces") a la línea vertical central debajo de "conAzucar". PSeInt abrirá dos ramas: V (derecha) y F (izquierda).',
        exactContent: 'conAzucar = "si"',
      },
      {
        step: 6,
        pseintShape: 'Escribir',
        instruction: 'Completa la acción cuando sí quiere azúcar y muestra el cierre del café.',
        whereToFind:
          'Panel lateral derecho → arrastra un bloque verde ("Escribir") dentro de la rama derecha ("V") del rombo (deja la rama izquierda "F" vacía). Luego arrastra otro bloque verde ("Escribir") en la línea vertical principal debajo de donde vuelven a unirse las ramas, antes de "FinAlgoritmo".',
        exactContent: 'Rama V: "Agregando 1 cdta de azúcar..." · Salida final: "¡Café listo para tomar!"',
      },
    ],
    pseintCode: `Algoritmo PrepararCafe
    Escribir "1. Llenar la greca con 200 ml de agua y 2 cdas de cafe"
    Escribir "2. Calentar a fuego medio y colar"
    Escribir "¿Desea azucar? (si/no):"
    Leer conAzucar
    Si conAzucar = "si" Entonces
        Escribir "Agregando azucar y mezclando..."
    FinSi
    Escribir "Salida: Taza de cafe caliente lista!"
FinAlgoritmo`,
  },
  {
    id: 'arepa',
    title: 'Ejercicio 2: Hacer una Arepa en PSeInt',
    subtitle: 'Cálculo de ingredientes + decisión de masa + ciclo Mientras',
    problemStatement:
      'Construye en PSeInt un diagrama de flujo que calcule las tazas de agua según cuántas arepas se prepararán, verifique si la masa quedó seca y simule las vueltas en el budare.',
    analysis: {
      inputs: 'cantArepas (entero), masaSeca (texto: "si" o "no")',
      process: 'tazasAgua <- cantArepas * 0.5, ajustar humedad y asar 2 lados en ciclo',
      outputs: 'Cantidad de agua exacta y mensaje "Arepa dorada lista"',
    },
    pseintSteps: [
      {
        step: 1,
        pseintShape: 'Terminal',
        instruction: 'En el editor de diagrama (F7), nombra el algoritmo sin espacios.',
        exactContent: 'Algoritmo HacerArepa',
      },
      {
        step: 2,
        pseintShape: 'Escribir',
        instruction: 'Pide al usuario cuántas arepas quiere preparar.',
        exactContent: '"¿Cuantas arepas desea preparar?"',
      },
      {
        step: 3,
        pseintShape: 'Leer',
        instruction: 'Guarda el número en una variable entera.',
        exactContent: 'cantArepas',
      },
      {
        step: 4,
        pseintShape: 'Asignar',
        instruction: 'Arrastra un rectángulo amarillo Asignar para calcular el agua (½ taza por arepa).',
        exactContent: 'tazasAgua <- cantArepas * 0.5',
      },
      {
        step: 5,
        pseintShape: 'Si-Entonces',
        instruction: 'Pregunta si masaSeca = "si". En la rama V escribe "Añadir chorrito de agua y reamasar".',
        exactContent: 'masaSeca = "si"',
      },
      {
        step: 6,
        pseintShape: 'Mientras',
        instruction: 'Usa un ciclo Mientras lado <= 2 para asar ambos lados y aumentar lado <- lado + 1.',
        exactContent: 'Mientras lado <= 2 Hacer ... lado <- lado + 1',
      },
    ],
    pseintCode: `Algoritmo HacerArepa
    Escribir "¿Cuantas arepas desea preparar?"
    Leer cantArepas
    tazasAgua <- cantArepas * 0.5
    Escribir "Mezclar ", tazasAgua, " tazas de agua, sal y harina"
    Escribir "¿La masa quedo muy seca? (si/no):"
    Leer masaSeca
    Si masaSeca = "si" Entonces
        Escribir "Agregar un poco mas de agua y reamasar"
    FinSi
    lado <- 1
    Mientras lado <= 2 Hacer
        Escribir "Asando lado ", lado, " en el budare..."
        lado <- lado + 1
    FinMientras
    Escribir "¡Arepas doradas listas para rellenar!"
FinAlgoritmo`,
  },
  {
    id: 'promedio',
    title: 'Ejercicio 3: Promedio Escolar (4to Año) en PSeInt',
    subtitle: 'Entrada múltiple + fórmula aritmética + decisión Si/Sino',
    problemStatement:
      'Crea un diagrama de flujo en PSeInt que lea las 3 calificaciones de un estudiante (0 a 20 pts), calcule el promedio y muestre si aprobó (≥ 10) o reprobó.',
    analysis: {
      inputs: 'n1, n2, n3 (números reales de 0 a 20)',
      process: 'prom <- (n1 + n2 + n3) / 3 y comparar prom >= 10',
      outputs: 'Promedio obtenido y estado ("Aprobado" o "Reprobado")',
    },
    pseintSteps: [
      {
        step: 1,
        pseintShape: 'Terminal',
        instruction: 'Crea un archivo nuevo en PSeInt y abre el diagrama con F7.',
        exactContent: 'Algoritmo PromedioEscolar',
      },
      {
        step: 2,
        pseintShape: 'Escribir',
        instruction: 'Muestra una instrucción clara solicitando las 3 notas.',
        exactContent: '"Ingrese las 3 notas del estudiante (0 a 20):"',
      },
      {
        step: 3,
        pseintShape: 'Leer',
        instruction: 'En un bloque rosa Leer puedes capturar las tres variables separadas por coma.',
        exactContent: 'n1, n2, n3',
      },
      {
        step: 4,
        pseintShape: 'Asignar',
        instruction: 'Arrastra un bloque amarillo Asignar usando paréntesis obligatorios en la suma.',
        exactContent: 'prom <- (n1 + n2 + n3) / 3',
      },
      {
        step: 5,
        pseintShape: 'Escribir',
        instruction: 'Muestra el promedio calculado antes de decidir.',
        exactContent: '"Tu promedio es: ", prom',
      },
      {
        step: 6,
        pseintShape: 'Si-Entonces',
        instruction: 'Coloca el rombo prom >= 10: rama V escribe "Aprobado", rama F escribe "Reprobado".',
        exactContent: 'prom >= 10',
      },
    ],
    pseintCode: `Algoritmo PromedioEscolar
    Escribir "Ingrese las 3 notas del estudiante (0 a 20):"
    Leer n1, n2, n3
    prom <- (n1 + n2 + n3) / 3
    Escribir "Promedio final: ", prom
    Si prom >= 10 Entonces
        Escribir "Estado: Aprobado"
    Sino
        Escribir "Estado: Reprobado"
    FinSi
FinAlgoritmo`,
  },
];

function PseintFlowchartDiagram({ exerciseId }: { exerciseId: ExerciseId }) {
  if (exerciseId === 'cafe') {
    return (
      <svg viewBox="0 0 460 390" className="h-auto w-full rounded-xl border border-slate-200 bg-slate-950 p-2 select-none">
        <defs>
          <marker id="ps-arr-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
          </marker>
        </defs>
        <line x1="180" y1="42" x2="180" y2="62" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-1)" />
        <line x1="180" y1="100" x2="180" y2="120" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-1)" />
        <line x1="180" y1="158" x2="180" y2="180" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-1)" />
        <path d="M 255 215 L 355 215 L 355 235" fill="none" stroke="#10B981" strokeWidth="2" markerEnd="url(#ps-arr-1)" />
        <path d="M 355 275 L 355 302 L 265 302" fill="none" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-1)" />
        <line x1="180" y1="250" x2="180" y2="282" stroke="#F43F5E" strokeWidth="2" markerEnd="url(#ps-arr-1)" />
        <line x1="180" y1="322" x2="180" y2="344" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-1)" />

        <rect x="95" y="10" width="170" height="32" rx="16" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
        <text x="180" y="30" textAnchor="middle" className="fill-emerald-200 font-mono text-[11px] font-bold">Algoritmo PrepararCafe</text>

        <polygon points="92,64 278,64 264,100 78,100" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
        <text x="178" y="86" textAnchor="middle" className="fill-sky-100 font-mono text-[10.5px]">"Agua, café y colar" ↗</text>

        <polygon points="112,122 258,122 244,158 98,158" fill="#4C0519" stroke="#FB7185" strokeWidth="2" />
        <text x="178" y="144" textAnchor="middle" className="fill-rose-100 font-mono text-[10.5px]">↘ conAzucar</text>

        <polygon points="180,180 255,215 180,250 105,215" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
        <text x="180" y="219" textAnchor="middle" className="fill-amber-200 font-mono text-[10.5px] font-bold">conAzucar="si"</text>
        <text x="276" y="207" className="fill-emerald-400 text-[10px] font-bold">V</text>
        <text x="166" y="268" className="fill-rose-400 text-[10px] font-bold">F</text>

        <polygon points="282,237 440,237 426,275 268,275" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
        <text x="354" y="260" textAnchor="middle" className="fill-sky-100 font-mono text-[10px]">"Agregar azúcar" ↗</text>

        <polygon points="95,284 275,284 261,322 81,322" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
        <text x="178" y="307" textAnchor="middle" className="fill-sky-100 font-mono text-[10.5px]">"¡Café listo!" ↗</text>

        <rect x="105" y="346" width="150" height="32" rx="16" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
        <text x="180" y="366" textAnchor="middle" className="fill-emerald-200 font-mono text-[11px] font-bold">FinAlgoritmo</text>
      </svg>
    );
  }

  if (exerciseId === 'arepa') {
    return (
      <svg viewBox="0 0 470 430" className="h-auto w-full rounded-xl border border-slate-200 bg-slate-950 p-2 select-none">
        <defs>
          <marker id="ps-arr-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
          </marker>
        </defs>
        <line x1="175" y1="38" x2="175" y2="54" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-2)" />
        <line x1="175" y1="88" x2="175" y2="104" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-2)" />
        <line x1="175" y1="138" x2="175" y2="156" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-2)" />
        <path d="M 245 188 L 355 188 L 355 204" fill="none" stroke="#10B981" strokeWidth="2" markerEnd="url(#ps-arr-2)" />
        <path d="M 355 240 L 355 266 L 245 266" fill="none" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-2)" />
        <line x1="175" y1="220" x2="175" y2="246" stroke="#F43F5E" strokeWidth="2" markerEnd="url(#ps-arr-2)" />
        <line x1="175" y1="292" x2="175" y2="334" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-2)" />
        <path d="M 245 268 L 330 268 L 330 302 L 175 302" fill="none" stroke="#6366F1" strokeWidth="1.8" />
        <line x1="175" y1="368" x2="175" y2="386" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-2)" />

        <rect x="95" y="8" width="160" height="30" rx="15" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
        <text x="175" y="27" textAnchor="middle" className="fill-emerald-200 font-mono text-[11px] font-bold">Algoritmo HacerArepa</text>

        <polygon points="105,56 255,56 243,88 93,88" fill="#4C0519" stroke="#FB7185" strokeWidth="2" />
        <text x="174" y="76" textAnchor="middle" className="fill-rose-100 font-mono text-[10px]">↘ cantArepas, masaSeca</text>

        <rect x="85" y="106" width="180" height="32" rx="4" fill="#451A03" stroke="#F59E0B" strokeWidth="2" />
        <text x="175" y="126" textAnchor="middle" className="fill-amber-200 font-mono text-[10px]">tazasAgua &lt;- cantArepas * 0.5</text>

        <polygon points="175,156 245,188 175,220 105,188" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
        <text x="175" y="192" textAnchor="middle" className="fill-amber-200 font-mono text-[10px] font-bold">masaSeca="si"</text>
        <text x="260" y="180" className="fill-emerald-400 text-[10px] font-bold">V</text>
        <text x="162" y="236" className="fill-rose-400 text-[10px] font-bold">F</text>

        <polygon points="282,206 438,206 424,240 268,240" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
        <text x="353" y="227" textAnchor="middle" className="fill-sky-100 font-mono text-[10px]">"Añadir agua" ↗</text>

        <polygon points="175,246 245,269 175,292 105,269" fill="#1E1B4B" stroke="#818CF8" strokeWidth="2" />
        <text x="175" y="273" textAnchor="middle" className="fill-indigo-200 font-mono text-[10px] font-bold">Mientras lado&lt;=2</text>
        <text x="336" y="288" className="fill-indigo-300 font-mono text-[9.5px]">Asar + lado&lt;-lado+1</text>

        <polygon points="95,336 265,336 251,368 81,368" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
        <text x="173" y="356" textAnchor="middle" className="fill-sky-100 font-mono text-[10px]">"¡Arepas doradas!" ↗</text>

        <rect x="105" y="388" width="140" height="30" rx="15" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
        <text x="175" y="407" textAnchor="middle" className="fill-emerald-200 font-mono text-[11px] font-bold">FinAlgoritmo</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 470 400" className="h-auto w-full rounded-xl border border-slate-200 bg-slate-950 p-2 select-none">
      <defs>
        <marker id="ps-arr-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
        </marker>
      </defs>
      <line x1="235" y1="40" x2="235" y2="56" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-3)" />
      <line x1="235" y1="90" x2="235" y2="106" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-3)" />
      <line x1="235" y1="140" x2="235" y2="158" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-3)" />
      <path d="M 305 194 L 375 194 L 375 234" fill="none" stroke="#10B981" strokeWidth="2" markerEnd="url(#ps-arr-3)" />
      <path d="M 165 194 L 95 194 L 95 234" fill="none" stroke="#F43F5E" strokeWidth="2" markerEnd="url(#ps-arr-3)" />
      <path d="M 375 270 L 375 316 L 235 316 L 235 344" fill="none" stroke="#64748B" strokeWidth="2" markerEnd="url(#ps-arr-3)" />
      <path d="M 95 270 L 95 316 L 235 316" fill="none" stroke="#64748B" strokeWidth="2" />

      <rect x="145" y="10" width="180" height="30" rx="15" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
      <text x="235" y="29" textAnchor="middle" className="fill-emerald-200 font-mono text-[11px] font-bold">Algoritmo PromedioEscolar</text>

      <polygon points="165,58 315,58 303,90 153,90" fill="#4C0519" stroke="#FB7185" strokeWidth="2" />
      <text x="234" y="78" textAnchor="middle" className="fill-rose-100 font-mono text-[10.5px]">↘ n1, n2, n3</text>

      <rect x="135" y="108" width="200" height="32" rx="4" fill="#451A03" stroke="#F59E0B" strokeWidth="2" />
      <text x="235" y="128" textAnchor="middle" className="fill-amber-200 font-mono text-[10.5px]">prom &lt;- (n1 + n2 + n3) / 3</text>

      <polygon points="235,158 305,194 235,230 165,194" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
      <text x="235" y="198" textAnchor="middle" className="fill-amber-200 font-mono text-[11px] font-bold">prom &gt;= 10</text>
      <text x="330" y="186" className="fill-emerald-400 text-[10px] font-bold">V</text>
      <text x="134" y="186" className="fill-rose-400 text-[10px] font-bold">F</text>

      <polygon points="298,236 458,236 446,270 286,270" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
      <text x="372" y="257" textAnchor="middle" className="fill-sky-100 font-mono text-[10.5px]">"Aprobado" ↗</text>

      <polygon points="24,236 176,236 164,270 12,270" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
      <text x="94" y="257" textAnchor="middle" className="fill-sky-100 font-mono text-[10.5px]">"Reprobado" ↗</text>

      <rect x="165" y="346" width="140" height="30" rx="15" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
      <text x="235" y="365" textAnchor="middle" className="fill-emerald-200 font-mono text-[11px] font-bold">FinAlgoritmo</text>
    </svg>
  );
}

export function PseintExercisesView() {
  const [selectedId, setSelectedId] = useState<ExerciseId>('cafe');
  const [copiedId, setCopiedId] = useState<ExerciseId | null>(null);

  const exercise = EXERCISES.find((e) => e.id === selectedId) ?? EXERCISES[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(exercise.pseintCode);
      setCopiedId(exercise.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback safely ignored
    }
  };

  return (
    <div className="space-y-5">
      {/* Exercise Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/75 p-1">
          {EXERCISES.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedId(ex.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedId === ex.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {idx + 1}. {ex.id === 'cafe' ? 'Café' : ex.id === 'arepa' ? 'Arepa' : 'Promedio 4to Año'}
            </button>
          ))}
        </div>

        <span className="text-xs font-medium text-slate-500">
          Orientado al Editor de Diagramas de PSeInt (F7)
        </span>
      </div>

      {/* Exercise Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Problem + Analysis + Step-by-Step PSeInt Guide */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-xs font-semibold text-sky-700">{exercise.subtitle}</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">{exercise.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{exercise.problemStatement}</p>
            </div>

            {/* E-P-S Analysis */}
            <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:grid-cols-3">
              <div>
                <p className="font-bold text-rose-700">Entrada (Leer)</p>
                <p className="mt-0.5 text-slate-700">{exercise.analysis.inputs}</p>
              </div>
              <div>
                <p className="font-bold text-amber-700">Proceso</p>
                <p className="mt-0.5 text-slate-700">{exercise.analysis.process}</p>
              </div>
              <div>
                <p className="font-bold text-sky-700">Salida (Escribir)</p>
                <p className="mt-0.5 text-slate-700">{exercise.analysis.outputs}</p>
              </div>
            </div>

            {/* Step-by-step PSeInt Construction Guide */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-900">Guía paso a paso para armarlo en PSeInt (F7):</p>
                <span className="font-mono text-[10.5px] text-slate-500">
                  Panel derecho → arrastrar al lienzo central
                </span>
              </div>
              <ol className="space-y-2.5">
                {exercise.pseintSteps.map((st) => (
                  <li key={st.step} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        <span className="font-mono text-sky-700">0{st.step}.</span> {st.instruction}
                      </span>
                      <span className="shrink-0 font-mono text-[10.5px] font-bold text-slate-500">
                        [{st.pseintShape}]
                      </span>
                    </div>
                    {st.whereToFind && (
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600">
                        <strong className="text-sky-800">Dónde está en PSeInt:</strong> {st.whereToFind}
                      </p>
                    )}
                    <p className="mt-1.5 rounded bg-white px-2.5 py-1.5 font-mono text-[11px] text-slate-800 border border-slate-200/80">
                      <span className="text-slate-400">Escribir dentro: </span>
                      {st.exactContent}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Right: Hidden Solution (PSeInt Diagram + Ready-to-Paste PSeInt Code) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-bold text-slate-900">Solución en Diagrama de Flujo y Código PSeInt</h4>
              <p className="mt-1 text-xs text-slate-600">
                Deja que los estudiantes intenten armar los bloques primero en su computadora o cuaderno y revela la solución al revisar.
              </p>
            </div>

            <RevealWidget
              showLabel="Mostrar diagrama y código PSeInt"
              hideLabel="Ocultar solución"
              resetKey={exercise.id}
            >
              <div className="space-y-4">
                <PseintFlowchartDiagram exerciseId={exercise.id} />

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-slate-100">
                  <div className="mb-2 flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <span className="font-mono text-[11px] font-semibold text-sky-400">
                      Pseudocódigo equivalente en PSeInt
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
                    >
                      {copiedId === exercise.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copiar para PSeInt
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-slate-200">
                    {exercise.pseintCode}
                  </pre>
                </div>
              </div>
            </RevealWidget>
          </div>

          <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
            Prueba en laboratorio: pega este código en PSeInt y pulsa <strong>F7</strong> para ver el diagrama editable al instante, o <strong>F5</strong> para ejecutarlo paso a paso.
          </p>
        </div>
      </div>
    </div>
  );
}
