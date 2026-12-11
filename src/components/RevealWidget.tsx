import { ReactNode, useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface RevealWidgetProps {
  showLabel?: string;
  hideLabel?: string;
  resetKey?: string | number;
  variant?: 'light' | 'dark' | 'amber';
  children: ReactNode;
  className?: string;
}

export function RevealWidget({
  showLabel = 'Mostrar pista',
  hideLabel = 'Ocultar pista',
  resetKey,
  variant = 'light',
  children,
  className = '',
}: RevealWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [resetKey]);

  const buttonStyles =
    variant === 'dark'
      ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white'
      : variant === 'amber'
        ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
        : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900';

  const panelStyles =
    variant === 'dark'
      ? 'border-slate-700 bg-slate-950 text-slate-200'
      : variant === 'amber'
        ? 'border-amber-200 bg-amber-50/70 text-amber-950'
        : 'border-slate-200 bg-slate-50 text-slate-700';

  return (
    <div className={`space-y-2 ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${buttonStyles}`}
      >
        {isOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        <span>{isOpen ? hideLabel : showLabel}</span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`rounded-xl border p-3.5 text-xs leading-relaxed ${panelStyles}`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
