import { useState } from 'react';
import { Footprints, GitBranch, Play, Settings, Terminal } from 'lucide-react';
import { RevealWidget } from './RevealWidget';

type PseintZone = 'editor' | 'palette' | 'run' | 'step' | 'profile';

const ZONE_INFO: Record<
  PseintZone,
  {
    title: string;
    shortcut: string;
    whatItDoes: string;
    classroomTip: string;
  }
> = {
  palette: {
    title: 'Panel de Símbolos (Barra Derecha)',
    shortcut: 'Arrastrar y soltar al diagrama',
    whatItDoes:
      'Contiene todos los bloques del diagrama de flujo: Escribir (verde), Leer (rosa), Asignar (amarillo), Si-Entonces (rombo), Según y Mientras/Para (ciclos).',
    classroomTip:
      'Solo arrastra la figura desde el borde derecho hacia la flecha entre "Algoritmo" y "FinAlgoritmo". PSeInt la conecta solo.',
  },
  editor: {
    title: 'Lienzo del Diagrama de Flujo',
    shortcut: 'Botón Dibujar Diagrama (F7)',
    whatItDoes:
      'Aquí construyes visualmente tu algoritmo. Todo lo que dibujas en el diagrama se traduce automáticamente a pseudocódigo en español y viceversa.',
    classroomTip:
      'Haz doble clic sobre cualquier figura para escribir el texto, variable o condición sin preocuparte por dibujar flechas a mano.',
  },
  run: {
    title: 'Botón Ejecutar (Triángulo Verde)',
    shortcut: 'Tecla F9',
    whatItDoes:
      'Abre una ventana de consola negra donde PSeInt pide los datos de entrada (Leer) y muestra los resultados finales (Escribir) en tiempo real.',
    classroomTip:
      'Si tu diagrama tiene un error de sintaxis o una variable sin definir, PSeInt te marca en rojo exactamente qué bloque revisar.',
  },
  step: {
    title: 'Ejecución Paso a Paso (Huellas)',
    shortcut: 'Tecla F5',
    whatItDoes:
      'Ilumina cada símbolo del diagrama uno por uno con una pausa, permitiéndote ver exactamente qué rama toma cada rombo Si-Entonces.',
    classroomTip:
      'Activa la casilla "Prueba de escritorio" en el panel lateral para ver cómo cambia el valor de cada variable en vivo.',
  },
  profile: {
    title: 'Configuración de Perfil (Flexible)',
    shortcut: 'Configurar → Opciones del Lenguaje',
    whatItDoes:
      'Adapta las reglas de PSeInt al nivel del curso. El perfil "Flexible" permite enfocarse en la lógica sin trabarse con puntos y comas ni declaraciones estrictas.',
    classroomTip:
      'Para 4to año al iniciar en diagramas de flujo, selecciona siempre el perfil "Flexible" en Configuración.',
  },
};

export function PseintGuideView() {
  const [activeZone, setActiveZone] = useState<PseintZone>('palette');
  const zone = ZONE_INFO[activeZone];

  return (
    <div className="space-y-6">
      {/* Top 3 Theoretical Pillars: Qué es / Para qué sirve / Cómo empezar */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="font-mono text-xs font-semibold text-sky-700">01. ¿Qué es PSeInt?</p>
          <h3 className="mt-1.5 text-base font-bold text-slate-900">Tu primer laboratorio en español</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Es una herramienta educativa gratuita (Windows, Linux y macOS) creada para aprender lógica algorítmica usando pseudocódigo en español y diagramas de flujo interactivos.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="font-mono text-xs font-semibold text-sky-700">02. ¿Para qué sirve?</p>
          <h3 className="mt-1.5 text-base font-bold text-slate-900">Simular antes de programar</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Sirve para dibujar algoritmos sin errores de sintaxis compleja, ejecutarlos con datos reales, hacer pruebas de escritorio automáticas y exportar código a Python, Java o C++.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="font-mono text-xs font-semibold text-sky-700">03. ¿Cómo se usa?</p>
          <h3 className="mt-1.5 text-base font-bold text-slate-900">Del diagrama al resultado</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Abres PSeInt, pulsas <strong>F7</strong> para entrar al Editor de Diagramas de Flujo, arrastras las figuras desde la barra derecha, completas tus textos y ejecutas con <strong>F9</strong>.
          </p>
        </div>
      </div>

      {/* Interactive PSeInt Flowchart Workspace Map */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Interactive Visual Map of PSeInt Flowchart Window */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-950 p-5 text-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <p className="text-xs font-semibold text-sky-400">Mapa interactivo de la interfaz</p>
              <h3 className="text-base font-bold text-white">Editor de Diagramas de Flujo de PSeInt (F7)</h3>
            </div>
            <span className="font-mono text-[11px] text-slate-400">Haz clic en cada botón o zona</span>
          </div>

          {/* Toolbar */}
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2">
            <button
              type="button"
              onClick={() => setActiveZone('run')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                activeZone === 'run' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-emerald-400 hover:bg-slate-700'
              }`}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Ejecutar (F9)
            </button>
            <button
              type="button"
              onClick={() => setActiveZone('step')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                activeZone === 'step' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-sky-300 hover:bg-slate-700'
              }`}
            >
              <Footprints className="h-3.5 w-3.5" />
              Paso a Paso (F5)
            </button>
            <button
              type="button"
              onClick={() => setActiveZone('editor')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                activeZone === 'editor' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-indigo-300 hover:bg-slate-700'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              Diagrama (F7)
            </button>
            <button
              type="button"
              onClick={() => setActiveZone('profile')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                activeZone === 'profile' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-amber-300 hover:bg-slate-700'
              }`}
            >
              <Settings className="h-3.5 w-3.5" />
              Perfil Flexible
            </button>
          </div>

          {/* Canvas + Right Palette */}
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12">
            {/* Canvas Zone */}
            <button
              type="button"
              onClick={() => setActiveZone('editor')}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-center transition-colors sm:col-span-8 ${
                activeZone === 'editor'
                  ? 'border-sky-400 bg-slate-900'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="rounded-full border border-emerald-500/60 bg-emerald-950/60 px-4 py-1 font-mono text-[11px] text-emerald-300">
                Algoritmo MiEjemplo
              </div>
              <div className="h-3 w-0.5 bg-slate-600" />
              <div className="rounded border border-sky-500/60 bg-sky-950/60 px-4 py-1 font-mono text-[11px] text-sky-200">
                "Hola 4to año" ↗
              </div>
              <div className="h-3 w-0.5 bg-slate-600" />
              <div className="rounded border border-rose-500/60 bg-rose-950/60 px-4 py-1 font-mono text-[11px] text-rose-200">
                ↘ nombre
              </div>
              <div className="h-3 w-0.5 bg-slate-600" />
              <div className="rounded-full border border-emerald-500/60 bg-emerald-950/60 px-4 py-1 font-mono text-[11px] text-emerald-300">
                FinAlgoritmo
              </div>
            </button>

            {/* Right Palette Zone */}
            <button
              type="button"
              onClick={() => setActiveZone('palette')}
              className={`flex flex-col justify-center gap-2 rounded-xl border p-3 text-left transition-colors sm:col-span-4 ${
                activeZone === 'palette'
                  ? 'border-sky-400 bg-slate-900'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <p className="font-mono text-[10px] font-bold text-slate-400">BLOQUES (ARRASTRAR)</p>
              <div className="rounded border border-emerald-500/40 bg-emerald-950/50 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                Escribir "Texto"
              </div>
              <div className="rounded border border-rose-500/40 bg-rose-950/50 px-2.5 py-1 font-mono text-[11px] text-rose-300">
                Leer variable
              </div>
              <div className="rounded border border-amber-500/40 bg-amber-950/50 px-2.5 py-1 font-mono text-[11px] text-amber-300">
                x ← valor
              </div>
              <div className="rounded border border-sky-500/40 bg-sky-950/50 px-2.5 py-1 font-mono text-[11px] text-sky-300">
                Si-Entonces (V/F)
              </div>
              <div className="rounded border border-indigo-500/40 bg-indigo-950/50 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                Mientras (Ciclo)
              </div>
            </button>
          </div>
        </div>

        {/* Right: Detailed Guide + Quick Checklist */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="font-mono text-xs font-semibold text-sky-700">{zone.shortcut}</p>
                <h3 className="text-lg font-bold text-slate-900">{zone.title}</h3>
              </div>
              <Terminal className="h-5 w-5 text-slate-400" />
            </div>

            <p className="text-sm leading-relaxed text-slate-700">{zone.whatItDoes}</p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
              <p className="font-bold text-slate-900">Flujo de trabajo recomendado en clase:</p>
              <ol className="mt-2 space-y-1.5">
                <li><strong>1.</strong> Abre PSeInt y verifica el perfil <em>Flexible</em>.</li>
                <li><strong>2.</strong> Pulsa <strong>F7</strong> para diseñar directamente con figuras.</li>
                <li><strong>3.</strong> Nombra el algoritmo arriba (sin espacios, ej. <span className="font-mono">PrepararCafe</span>).</li>
                <li><strong>4.</strong> Prueba tu diagrama con <strong>F9</strong> o Paso a Paso (<strong>F5</strong>).</li>
              </ol>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <RevealWidget
              showLabel="Mostrar consejo de aula para esta zona"
              hideLabel="Ocultar consejo"
              resetKey={activeZone}
              variant="amber"
            >
              <p>
                <strong>Tip de laboratorio:</strong> {zone.classroomTip}
              </p>
            </RevealWidget>
          </div>
        </div>
      </div>
    </div>
  );
}
