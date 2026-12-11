import { useState } from 'react';
import { ArrowRight, Box, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { RevealWidget } from './RevealWidget';

type DataTypeKey = 'entero' | 'real' | 'texto' | 'booleano';

const DATA_TYPES: Record<
  DataTypeKey,
  {
    name: string;
    english: string;
    description: string;
    examples: string[];
    memorySample: { label: string; value: string };
  }
> = {
  entero: {
    name: 'Entero',
    english: 'Integer (int)',
    description: 'Números exactos positivos, negativos o cero, sin parte decimal.',
    examples: ['edad = 15', 'pasos = 6', 'cantidadArepas = 3'],
    memorySample: { label: 'edad', value: '16' },
  },
  real: {
    name: 'Real / Decimal',
    english: 'Float / Double',
    description: 'Números con decimales usados en mediciones, promedios y ecuaciones.',
    examples: ['promedio = 16.5', 'x1 = 3.25', 'litrosAgua = 0.25'],
    memorySample: { label: 'promedio', value: '16.50' },
  },
  texto: {
    name: 'Cadena de Texto',
    english: 'String (str)',
    description: 'Secuencia de letras, palabras o símbolos siempre encerrada entre comillas.',
    examples: ['nombre = "Camila"', 'seccion = "4to B"', 'estado = "Aprobado"'],
    memorySample: { label: 'nombre', value: '"Camila"' },
  },
  booleano: {
    name: 'Booleano (Lógico)',
    english: 'Boolean (bool)',
    description: 'Solo admite dos valores posibles: Verdadero o Falso. Controla los rombos de decisión.',
    examples: ['llueve = Verdadero', 'conAzucar = Falso', 'aprobado = Verdadero'],
    memorySample: { label: 'llueve', value: 'Falso' },
  },
};

export function VariablesPlayground() {
  const [selectedType, setSelectedType] = useState<DataTypeKey>('entero');
  const [notaMate, setNotaMate] = useState(15);
  const [notaFisica, setNotaFisica] = useState(13);
  const [asistencia, setAsistencia] = useState(85);
  const [counterVal, setCounterVal] = useState(1);

  const promedio = (notaMate + notaFisica) / 2;
  const condNota = promedio >= 10;
  const condAsistencia = asistencia >= 75;
  const aprobado = condNota && condAsistencia;

  const activeType = DATA_TYPES[selectedType];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Data Types Explorer & Assignment vs Equality */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">1. Tipos de datos en memoria</h3>
            <p className="mt-1 text-sm text-slate-600">
              Una <strong>variable</strong> es como una caja con etiqueta donde la computadora guarda un dato que puede cambiar durante el algoritmo.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(Object.keys(DATA_TYPES) as DataTypeKey[]).map((key) => {
                const isActive = key === selectedType;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedType(key)}
                    className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                    }`}
                  >
                    {DATA_TYPES[key].name}
                  </button>
                );
              })}
            </div>

            {/* Active Type Card + Animated Memory Box */}
            <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold text-sky-700">{activeType.english}</p>
                <p className="text-sm text-slate-700">{activeType.description}</p>
                <p className="font-mono text-xs text-slate-500">{activeType.examples.join(' · ')}</p>
              </div>

              <motion.div
                key={selectedType}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="flex shrink-0 flex-col items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-center"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <Box className="h-3.5 w-3.5 text-sky-600" />
                  <span className="font-mono">{activeType.memorySample.label}</span>
                </div>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900">{activeType.memorySample.value}</p>
              </motion.div>
            </div>
          </div>

          {/* Crucial Concept: Assignment vs Algebra Equality */}
          <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-sky-400">Diferencia clave con Matemática</p>
                <p className="mt-0.5 text-sm font-bold">
                  Asignación (<span className="font-mono text-amber-300">x ← x + 1</span>) no es una ecuación
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  En álgebra, <span className="font-mono">x = x + 1</span> es imposible. En algoritmos, significa: “toma el valor actual de <em>x</em>, súmale 1 y guárdalo de nuevo”.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCounterVal((v) => (v >= 10 ? 1 : v + 1))}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-sky-500"
              >
                <span>x = {counterVal}</span>
                <ArrowRight className="h-3.5 w-3.5" />
                <span>Ejecutar x ← x + 1</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Live Boolean & Relational Operator Lab */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">2. Laboratorio de variables y operadores lógicos</h3>
              <p className="mt-1 text-sm text-slate-600">
                Ajusta los datos de un estudiante (escala de 0 a 20 pts) y observa cómo se evalúa la condición compuesta del rombo.
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <div>
                <div className="flex justify-between font-mono font-semibold tabular-nums text-slate-800">
                  <span>notaMate (Entero)</span>
                  <span>{notaMate} pts</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={notaMate}
                  onChange={(e) => setNotaMate(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono font-semibold tabular-nums text-slate-800">
                  <span>notaFisica (Entero)</span>
                  <span>{notaFisica} pts</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={notaFisica}
                  onChange={(e) => setNotaFisica(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono font-semibold tabular-nums text-slate-800">
                  <span>asistencia (Entero %)</span>
                  <span>{asistencia}%</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  step={5}
                  value={asistencia}
                  onChange={(e) => setAsistencia(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
            </div>

            {/* Live Memory Boxes */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-mono text-[11px] text-slate-500">promedio (Real)</p>
                <p className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-900">{promedio.toFixed(1)}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-mono text-[11px] text-slate-500">promedio ≥ 10</p>
                <p className={`mt-1 font-mono text-sm font-bold ${condNota ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {condNota ? 'Verdadero' : 'Falso'}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-mono text-[11px] text-slate-500">asistencia ≥ 75%</p>
                <p className={`mt-1 font-mono text-sm font-bold ${condAsistencia ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {condAsistencia ? 'Verdadero' : 'Falso'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <RevealWidget
              showLabel="Mostrar resultado lógico (Y)"
              hideLabel="Ocultar resultado"
              resetKey={`${notaMate}-${notaFisica}-${asistencia}`}
            >
              <div
                className={`flex items-center justify-between gap-4 rounded-lg border p-3 ${
                  aprobado
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : 'border-rose-300 bg-rose-50 text-rose-950'
                }`}
              >
                <div>
                  <p className="font-mono text-xs font-semibold">
                    Si (promedio ≥ 10) Y (asistencia ≥ 75)
                  </p>
                  <p className="mt-0.5 text-sm font-bold">
                    Resultado booleano: {aprobado ? 'Verdadero → Estudiante Aprueba' : 'Falso → Requiere Revisión'}
                  </p>
                </div>
                {aprobado ? (
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="h-6 w-6 shrink-0 text-rose-600" />
                )}
              </div>
            </RevealWidget>
          </div>
        </div>
      </div>
    </div>
  );
}
