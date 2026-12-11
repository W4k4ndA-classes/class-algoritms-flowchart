import { useEffect, useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Circle, Diamond, RotateCcw, Square, Timer, Triangle, XCircle } from 'lucide-react';
import { KAHOOT_QUESTIONS } from '../data/presentationData';
import { RevealWidget } from './RevealWidget';

function ShapeIcon({ shape }: { shape: 'triangle' | 'diamond' | 'circle' | 'square' }) {
  if (shape === 'triangle') return <Triangle className="h-4 w-4 shrink-0 fill-current" />;
  if (shape === 'diamond') return <Diamond className="h-4 w-4 shrink-0 fill-current" />;
  if (shape === 'circle') return <Circle className="h-4 w-4 shrink-0 fill-current" />;
  return <Square className="h-4 w-4 shrink-0 fill-current" />;
}

const OPTION_STYLES = [
  'border-rose-200 bg-rose-50 text-rose-950 hover:border-rose-400 hover:bg-rose-100/70',
  'border-sky-200 bg-sky-50 text-sky-950 hover:border-sky-400 hover:bg-sky-100/70',
  'border-amber-200 bg-amber-50 text-amber-950 hover:border-amber-400 hover:bg-amber-100/70',
  'border-emerald-200 bg-emerald-50 text-emerald-950 hover:border-emerald-400 hover:bg-emerald-100/70',
];

export function KahootQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const question = KAHOOT_QUESTIONS[currentIdx];
  const hasAnswered = selectedIdx !== null || timeLeft === 0;

  useEffect(() => {
    if (isFinished || hasAnswered) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStreak(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isFinished, hasAnswered]);

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedIdx(idx);
    if (idx === question.correctIndex) {
      const timeBonus = timeLeft * 35;
      const streakBonus = streak * 100;
      setScore((s) => s + 500 + timeBonus + streakBonus);
      setStreak((st) => st + 1);
      setCorrectCount((c) => c + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 >= KAHOOT_QUESTIONS.length) {
      setIsFinished(true);
      return;
    }
    setCurrentIdx((i) => i + 1);
    setSelectedIdx(null);
    setTimeLeft(20);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setTimeLeft(20);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
          <Award className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-slate-900">Desafío de Clase Completado</h3>
        <p className="mt-2 text-sm text-slate-600">
          Excelente cierre para validar los conceptos de 4to año antes de pasar a programar en computadora.
        </p>

        <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Puntaje Total</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-sky-700">{score}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Aciertos</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-700">
              {correctCount} / {KAHOOT_QUESTIONS.length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Precisión</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
              {Math.round((correctCount / KAHOOT_QUESTIONS.length) * 100)}%
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="mt-8 inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
        >
          <RotateCcw className="h-4 w-4" />
          Jugar otra ronda
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
        <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
          <span className="font-mono font-semibold tabular-nums text-slate-900">
            Pregunta {currentIdx + 1} de {KAHOOT_QUESTIONS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.topic}</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Timer className={`h-4 w-4 ${timeLeft <= 5 && !hasAnswered ? 'text-rose-600' : 'text-sky-600'}`} />
            <span className="font-mono tabular-nums">{timeLeft}s</span>
          </div>
          <div className="text-xs font-semibold text-slate-700">
            Racha: <span className="font-mono tabular-nums text-amber-700">{streak}</span>
          </div>
          <div className="text-xs font-semibold text-slate-700">
            Puntos: <span className="font-mono tabular-nums text-sky-700">{score}</span>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="text-balance text-xl font-bold text-slate-900 sm:text-2xl">{question.question}</h3>

        <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {question.options.map((opt, idx) => {
            const isCorrect = idx === question.correctIndex;
            const isSelected = idx === selectedIdx;

            let stateClass = OPTION_STYLES[idx];
            if (hasAnswered) {
              if (isCorrect) {
                stateClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/30';
              } else if (isSelected && !isCorrect) {
                stateClass = 'border-rose-500 bg-rose-50 text-rose-950';
              } else {
                stateClass = 'border-slate-200 bg-slate-50 text-slate-400 opacity-70';
              }
            }

            return (
              <button
                key={opt.label}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition-all ${stateClass}`}
              >
                <div className="flex items-center gap-3">
                  <ShapeIcon shape={opt.shape} />
                  <span>{opt.label}</span>
                </div>
                {hasAnswered && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />}
                {hasAnswered && isSelected && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-rose-600" />}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback & Next Button */}
        {hasAnswered && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
            <div className="flex-1 space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                {selectedIdx === question.correctIndex
                  ? 'Respuesta correcta'
                  : timeLeft === 0 && selectedIdx === null
                    ? 'Se acabó el tiempo'
                    : 'Revisa la lógica'}
              </p>
              <RevealWidget
                showLabel="Mostrar explicación"
                hideLabel="Ocultar explicación"
                resetKey={question.id}
              >
                <p>{question.explanation}</p>
              </RevealWidget>
            </div>
            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
            >
              {currentIdx + 1 >= KAHOOT_QUESTIONS.length ? 'Ver resultado final' : 'Siguiente pregunta'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
