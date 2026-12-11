import { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, SkipForward } from 'lucide-react';
import { RevealWidget } from './RevealWidget';

interface BugCase {
  id: string;
  title: string;
  brokenSnippet: string;
  symptom: string;
  fix: string;
}

const BUG_CASES: BugCase[] = [
  {
    id: 'divzero',
    title: 'Caso 1: División entre cero en PSeInt (2do Grado)',
    brokenSnippet: 'Leer a, b, c → x1 <- (-b + raiz(D)) / (2 * a)',
    symptom: 'Si ingresas a = 0 en la consola de PSeInt, aparece el error "División por cero" y se detiene la ejecución.',
    fix: 'Coloca un rombo Si a = 0 Entonces antes de calcular: rama V escribe "No es cuadrática"; rama F calcula las raíces.',
  },
  {
    id: 'infinite',
    title: 'Caso 2: Bucle Mientras infinito en PSeInt',
    brokenSnippet: 'i <- 1; Mientras i <= 5 Hacer Escribir i FinMientras',
    symptom: 'La consola de PSeInt imprime "1" sin parar porque la variable i nunca se actualiza.',
    fix: 'Agrega un bloque Asignar (amarillo) dentro del Mientras: i <- i + 1.',
  },
  {
    id: 'ambiguous',
    title: 'Caso 3: Texto sin comillas o variable no leída',
    brokenSnippet: 'Escribir Hola · o usar tazasAgua sin Leer antes',
    symptom: 'En PSeInt, todo mensaje literal debe ir entre comillas ("Hola") y toda variable de entrada debe pasar por un bloque rosa Leer.',
    fix: 'Usa Escribir "Hola" y asegúrate de capturar los datos con Leer antes de hacer cálculos.',
  },
];

export function DeskCheckView() {
  const [n1, setN1] = useState(14);
  const [n2, setN2] = useState(16);
  const [n3, setN3] = useState(12);
  const [step, setStep] = useState(1);
  const [selectedBugId, setSelectedBugId] = useState<string>(BUG_CASES[0].id);

  const suma = n1 + n2 + n3;
  const promedio = (suma / 3).toFixed(1);
  const aprueba = suma / 3 >= 10;

  const traceRows = [
    { line: '1. Leer n1, n2, n3', n1: String(n1), n2: String(n2), n3: String(n3), suma: '—', prom: '—', salida: '—' },
    { line: '2. suma ← n1 + n2 + n3', n1: String(n1), n2: String(n2), n3: String(n3), suma: String(suma), prom: '—', salida: '—' },
    { line: '3. prom ← suma / 3', n1: String(n1), n2: String(n2), n3: String(n3), suma: String(suma), prom: promedio, salida: '—' },
    {
      line: '4. Si prom ≥ 10 Entonces',
      n1: String(n1),
      n2: String(n2),
      n3: String(n3),
      suma: String(suma),
      prom: promedio,
      salida: aprueba ? '"Aprobado"' : '"Reprobado"',
    },
  ];

  const activeBug = BUG_CASES.find((b) => b.id === selectedBugId) ?? BUG_CASES[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Interactive Desk Check Table (Prueba de Escritorio) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">1. Prueba de Escritorio en PSeInt (F5 Paso a Paso)</h3>
              <p className="text-xs text-slate-600">
                Simula cómo PSeInt actualiza cada variable en el panel de Prueba de Escritorio al recorrer el diagrama.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep((s) => (s < 4 ? s + 1 : 1))}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700"
              >
                <SkipForward className="h-3.5 w-3.5" />
                Siguiente línea ({step}/4)
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reiniciar
              </button>
            </div>
          </div>

          {/* Input Grades */}
          <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
            <label className="block font-mono font-semibold text-slate-700">
              Nota 1 (0-20)
              <input
                type="number"
                min={0}
                max={20}
                value={n1}
                onChange={(e) => {
                  setN1(Math.max(0, Math.min(20, Number(e.target.value) || 0)));
                  setStep(1);
                }}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono tabular-nums text-slate-900"
              />
            </label>
            <label className="block font-mono font-semibold text-slate-700">
              Nota 2 (0-20)
              <input
                type="number"
                min={0}
                max={20}
                value={n2}
                onChange={(e) => {
                  setN2(Math.max(0, Math.min(20, Number(e.target.value) || 0)));
                  setStep(1);
                }}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono tabular-nums text-slate-900"
              />
            </label>
            <label className="block font-mono font-semibold text-slate-700">
              Nota 3 (0-20)
              <input
                type="number"
                min={0}
                max={20}
                value={n3}
                onChange={(e) => {
                  setN3(Math.max(0, Math.min(20, Number(e.target.value) || 0)));
                  setStep(1);
                }}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono tabular-nums text-slate-900"
              />
            </label>
          </div>

          {/* Trace Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-100 font-mono text-slate-700">
                <tr>
                  <th className="px-3 py-2.5">Instrucción</th>
                  <th className="px-2.5 py-2.5 tabular-nums">n1</th>
                  <th className="px-2.5 py-2.5 tabular-nums">n2</th>
                  <th className="px-2.5 py-2.5 tabular-nums">n3</th>
                  <th className="px-2.5 py-2.5 tabular-nums">suma</th>
                  <th className="px-2.5 py-2.5 tabular-nums">prom</th>
                  <th className="px-3 py-2.5">Salida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                {traceRows.slice(0, step).map((row, idx) => (
                  <tr key={row.line} className={idx === step - 1 ? 'bg-sky-50 font-semibold text-sky-950' : 'bg-white text-slate-600'}>
                    <td className="px-3 py-2.5">{row.line}</td>
                    <td className="px-2.5 py-2.5">{row.n1}</td>
                    <td className="px-2.5 py-2.5">{row.n2}</td>
                    <td className="px-2.5 py-2.5">{row.n3}</td>
                    <td className="px-2.5 py-2.5">{row.suma}</td>
                    <td className="px-2.5 py-2.5">{row.prom}</td>
                    <td className="px-3 py-2.5">{row.salida}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3">
          <RevealWidget showLabel="Mostrar consejo para examen" hideLabel="Ocultar consejo">
            <p>
              <strong>Consejo para evaluaciones:</strong> dibujar esta tabla paso a paso te asegura saber qué vale cada variable antes de entregar el ejercicio.
            </p>
          </RevealWidget>
        </div>
      </div>

      {/* Right: Bug Hunter (Common Algorithm Errors) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">2. Cazador de errores clásicos</h3>
            <p className="mt-1 text-xs text-slate-600">
              Haz clic en cada trampa frecuente de 4to año para ver por qué falla y cómo se corrige.
            </p>
          </div>

          <div className="space-y-2">
            {BUG_CASES.map((bug) => {
              const active = bug.id === selectedBugId;
              return (
                <button
                  key={bug.id}
                  type="button"
                  onClick={() => setSelectedBugId(bug.id)}
                  className={`w-full rounded-xl border p-3 text-left transition-colors ${
                    active ? 'border-sky-600 bg-sky-50/70' : 'border-slate-200 bg-slate-50 hover:bg-white'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">{bug.title}</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-600">{bug.brokenSnippet}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4">
          <RevealWidget
            showLabel="Mostrar diagnóstico y solución"
            hideLabel="Ocultar diagnóstico y solución"
            resetKey={activeBug.id}
          >
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5 rounded-lg bg-rose-50 p-3 text-rose-950">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <div>
                  <p className="font-bold">Por qué falla</p>
                  <p className="mt-0.5 leading-relaxed">{activeBug.symptom}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-lg bg-emerald-50 p-3 text-emerald-950">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-bold">Cómo corregirlo</p>
                  <p className="mt-0.5 leading-relaxed">{activeBug.fix}</p>
                </div>
              </div>
            </div>
          </RevealWidget>
        </div>
      </div>
    </div>
  );
}
