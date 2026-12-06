import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import {
  subscribeToast,
  dismissToast,
  type ToastNotification,
} from '../utils/clipboardToast';

export function ToastViewport() {
  const [toast, setToast] = useState<ToastNotification | null>(null);

  useEffect(() => {
    return subscribeToast(setToast);
  }, []);

  return (
    <div
      id="global-toast-viewport"
      aria-live="polite"
      aria-atomic="true"
      className="fixed top-16 sm:top-[76px] left-1/2 -translate-x-1/2 z-[70] px-4 w-full max-w-md flex justify-center pointer-events-none"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            id="clipboard-toast-pill"
            role="status"
            onClick={dismissToast}
            initial={{ opacity: 0, y: -14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="pointer-events-auto cursor-pointer flex items-center gap-2.5 sm:gap-3 px-4 py-2.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-400/40 shadow-[0_12px_36px_rgba(0,0,0,0.75),0_0_24px_rgba(34,211,238,0.22),inset_0_1px_1px_rgba(255,255,255,0.18)] max-w-full select-none"
          >
            {/* Glowing Check Badge */}
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(34,211,238,0.35)]">
              <Check className="w-3.5 h-3.5 text-cyan-300" />
            </span>

            {/* Primary Message + Optional Copied Item Detail */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs sm:text-sm font-medium text-white whitespace-nowrap">
                {toast.message}
              </span>
              {toast.detail && (
                <>
                  <span className="w-1 h-1 rounded-full bg-cyan-400/50 shrink-0 hidden xs:inline-block sm:inline-block" />
                  <span className="text-[11px] font-mono text-cyan-300/85 truncate max-w-[130px] sm:max-w-[190px]">
                    {toast.detail}
                  </span>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
