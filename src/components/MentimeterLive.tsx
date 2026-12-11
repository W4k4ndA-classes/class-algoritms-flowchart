import { useState, FormEvent } from 'react';
import { BarChart3, Plus, RotateCcw, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { RevealWidget } from './RevealWidget';

interface PollOption {
  id: string;
  label: string;
  votes: number;
}

const INITIAL_POLL: PollOption[] = [
  { id: 'cafe', label: 'Preparar café o desayuno en pasos fijos', votes: 9 },
  { id: 'ruta', label: 'Calcular la ruta y hora para llegar al liceo', votes: 12 },
  { id: 'app', label: 'Revisar notificaciones y responder mensajes', votes: 7 },
  { id: 'mate', label: 'Resolver ejercicios paso a paso con fórmulas', votes: 5 },
];

const INITIAL_WORDS = [
  'Receta',
  'Orden',
  'Pasos',
  'Café',
  'Lógica',
  'Arepa',
  'Decisión',
  'Inicio y Fin',
];

export function MentimeterLive() {
  const [options, setOptions] = useState<PollOption[]>(INITIAL_POLL);
  const [words, setWords] = useState<string[]>(INITIAL_WORDS);
  const [newWord, setNewWord] = useState('');
  const [mode, setMode] = useState<'poll' | 'wordcloud'>('poll');

  const totalVotes = options.reduce((acc, item) => acc + item.votes, 0);

  const handleVote = (id: string) => {
    setOptions((prev) => prev.map((opt) => (opt.id === id ? { ...opt, votes: opt.votes + 1 } : opt)));
  };

  const handleResetPoll = () => {
    setOptions(INITIAL_POLL.map((o) => ({ ...o, votes: 0 })));
  };

  const handleAddWord = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newWord.trim();
    if (!trimmed) return;
    setWords((prev) => [trimmed, ...prev.slice(0, 14)]);
    setNewWord('');
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Left Interactive Live Board (65%) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Users className="h-4 w-4 text-sky-600" />
              <span>Dinámica de Aula en Vivo</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-700">{totalVotes} votos registrados</span>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setMode('poll')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'poll' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Encuesta en vivo
              </button>
              <button
                type="button"
                onClick={() => setMode('wordcloud')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'wordcloud' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Lluvia de palabras
              </button>
            </div>
          </div>

          {mode === 'poll' ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-slate-900">
                  ¿Cuál de estas acciones realizas siguiendo pasos ordenados cada mañana?
                </h3>
                <button
                  type="button"
                  onClick={handleResetPoll}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reiniciar conteo
                </button>
              </div>

              <div className="space-y-3 pt-2">
                {options.map((opt) => {
                  const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleVote(opt.id)}
                      className="group w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/40 focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      <div className="flex items-center justify-between gap-4 text-sm font-medium text-slate-900">
                        <span>{opt.label}</span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-sky-700">
                          {opt.votes} votos ({pct}%) · +1 clic
                        </span>
                      </div>
                      <div className="mt-2.5 h-3 w-full overflow-hidden rounded-md bg-slate-200">
                        <motion.div
                          className="h-full rounded-md bg-sky-600"
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  ¿Qué palabra te viene a la mente al escuchar “Algoritmo”?
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Pide a los estudiantes que digan palabras en voz alta y agrégalas en tiempo real a la pizarra.
                </p>
              </div>

              <form onSubmit={handleAddWord} className="flex gap-2">
                <input
                  type="text"
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  maxLength={28}
                  placeholder="Escribe la respuesta de un estudiante..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
                >
                  <Plus className="h-4 w-4" />
                  Agregar
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-6">
                {words.map((word, index) => {
                  const sizeClass =
                    index % 3 === 0
                      ? 'text-2xl font-bold text-sky-700'
                      : index % 3 === 1
                        ? 'text-lg font-semibold text-slate-800'
                        : 'text-base font-medium text-indigo-700';
                  return (
                    <motion.span
                      key={`${word}-${index}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className={`px-2 py-1 ${sizeClass}`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-slate-100 pt-3">
          <RevealWidget showLabel="Mostrar conclusión para la clase" hideLabel="Ocultar conclusión">
            <p>
              <strong>Conclusión guiada:</strong> sin darse cuenta, todos ejecutaron un algoritmo esta mañana antes de entrar al salón.
            </p>
          </RevealWidget>
        </div>
      </div>

      {/* Right Classroom Facilitation Guide (Mentimeter) */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 p-6 text-slate-100 lg:col-span-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
            <BarChart3 className="h-4 w-4" />
            <span>Guía para usar Mentimeter en el salón</span>
          </div>

          <h4 className="text-xl font-bold tracking-wide text-white">
            Cómo proyectar esto con celulares en 3 minutos
          </h4>

          <ol className="space-y-3 text-sm leading-relaxed text-slate-300">
            <li>
              <strong className="text-white">1. Abre mentimeter.com:</strong> Crea una diapositiva de tipo <em>Word Cloud</em> o <em>Multiple Choice</em>.
            </li>
            <li>
              <strong className="text-white">2. Proyecta el código:</strong> Los estudiantes ingresan desde su teléfono a <span className="font-mono text-sky-300">menti.com</span> sin crear cuenta.
            </li>
            <li>
              <strong className="text-white">3. Pregunta detonante:</strong> “¿Qué haces paso a paso si te quedas sin saldo o sin luz antes de entregar una tarea?”
            </li>
          </ol>
        </div>

        <div className="mt-6 rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs text-slate-300">
          <p className="font-semibold text-white">Si no hay conexión en el aula:</p>
          <p className="mt-1 leading-relaxed">
            Usa el tablero interactivo de la izquierda levantando la mano en clase para registrar los votos en vivo.
          </p>
        </div>
      </div>
    </div>
  );
}
