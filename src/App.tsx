import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, Maximize2, Minimize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_MODULES, SLIDES } from './data/presentationData';
import {
  Slide01Cover,
  Slide02Mentimeter,
  Slide03WhatIsAlgorithm,
  Slide04ThreeExamples,
  Slide05Decomposition,
  Slide06FlowchartsIntro,
  Slide07Simulator,
  Slide08ComputerTools,
  Slide09Kahoot,
  Slide10Summary,
  SlideControlStructures,
  SlideDeskCheck,
  SlidePseintExercises,
  SlidePseintGuide,
  SlideSequentialThinking,
  SlideVariables,
} from './components/SlideViews';

export default function App() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentSlide = SLIDES[slideIdx];

  const goToSlide = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
    setSlideIdx(clamped);
    setShowOverview(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNext = useCallback(() => {
    goToSlide(slideIdx + 1);
  }, [goToSlide, slideIdx]);

  const handlePrev = useCallback(() => {
    goToSlide(slideIdx - 1);
  }, [goToSlide, slideIdx]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setShowOverview(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback safely if iframe disallows native fullscreen
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="font-display whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-slate-900"
          >
            Algoritmos y Diagramas
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden items-center gap-6 md:flex">
            {NAV_MODULES.map((mod) => {
              const isActive = currentSlide.section === mod.section;
              return (
                <button
                  key={mod.section}
                  type="button"
                  onClick={() => goToSlide(mod.targetSlide)}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-sky-600 text-slate-900'
                      : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {mod.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              {isFullscreen ? 'Salir de proyección' : 'Modo proyector'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Slide Canvas */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8 pb-24">
        <AnimatePresence mode="wait">
          <motion.section
            key={slideIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {slideIdx === 0 && <Slide01Cover onGoToSlide={goToSlide} />}
            {slideIdx === 1 && <Slide02Mentimeter />}
            {slideIdx === 2 && <Slide03WhatIsAlgorithm />}
            {slideIdx === 3 && <SlideSequentialThinking />}
            {slideIdx === 4 && <Slide04ThreeExamples onGoToSlide={goToSlide} />}
            {slideIdx === 5 && <Slide05Decomposition />}
            {slideIdx === 6 && <SlideControlStructures />}
            {slideIdx === 7 && <Slide06FlowchartsIntro onGoToSlide={goToSlide} />}
            {slideIdx === 8 && <SlidePseintGuide onGoToSlide={goToSlide} />}
            {slideIdx === 9 && <SlidePseintExercises onGoToSlide={goToSlide} />}
            {slideIdx === 10 && <Slide07Simulator />}
            {slideIdx === 11 && <SlideDeskCheck />}
            {slideIdx === 12 && <Slide08ComputerTools />}
            {slideIdx === 13 && <SlideVariables />}
            {slideIdx === 14 && <Slide09Kahoot />}
            {slideIdx === 15 && <Slide10Summary onGoToSlide={goToSlide} />}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Slide Overview Modal Drawer */}
      {showOverview && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 p-6 backdrop-blur-xs"
          onClick={() => setShowOverview(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Índice de Diapositivas</h2>
                <p className="text-xs text-slate-500">Haz clic para saltar directamente a cualquier momento de la clase</p>
              </div>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cerrar
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SLIDES.map((s) => {
                const isActive = s.id === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(s.id)}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      isActive
                        ? 'border-sky-600 bg-sky-50/70'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <span className="font-mono text-xs font-bold tabular-nums text-sky-700">
                      {String(s.id + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">{s.sectionLabel}</p>
                      <p className="text-sm font-semibold text-slate-900">{s.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Compact Bottom Presenter Dock (compact height <= 56px, well under 15% mobile cap) */}
      <footer className="sticky bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowOverview((o) => !o)}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Grid className="h-3.5 w-3.5" />
              Índice
            </button>
            <span className="hidden text-xs text-slate-500 sm:inline">
              {currentSlide.title}
            </span>
          </div>

          {/* Progress Dots (interactive slide jumpers) */}
          <div className="hidden items-center gap-1.5 lg:flex">
            {SLIDES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Ir a diapositiva ${s.id + 1}`}
                onClick={() => goToSlide(s.id)}
                className={`h-2 rounded-full transition-all ${
                  s.id === slideIdx ? 'w-7 bg-sky-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 font-mono text-xs font-semibold tabular-nums text-slate-600">
              {slideIdx + 1} / {SLIDES.length}
            </span>
            <button
              type="button"
              disabled={slideIdx === 0}
              onClick={handlePrev}
              aria-label="Diapositiva anterior"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={slideIdx === SLIDES.length - 1}
              onClick={handleNext}
              aria-label="Siguiente diapositiva"
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-1 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 disabled:opacity-40"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
