import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { motion } from 'motion/react';

interface GlobalEventToastProps {
  toast: {
    title: string;
    desc: string;
    time: string;
    startEpoch: number;
  };
  onClose: () => void;
  language: Language;
}

export const GlobalEventToast: React.FC<GlobalEventToastProps> = ({ toast, onClose, language }) => {
  const [timeLeftMs, setTimeLeftMs] = useState<number>(() => {
    return Math.max(0, toast.startEpoch - Date.now());
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = Math.max(0, toast.startEpoch - Date.now());
      setTimeLeftMs(remaining);
      if (remaining <= 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [toast.startEpoch]);

  // Duration basis is 1 hour (3600000ms) for the event heads-up window
  const totalWindowMs = 3600000;
  const progressPercentage = Math.max(0, Math.min(100, (timeLeftMs / totalWindowMs) * 100));

  const formatCountdown = (ms: number, lang: Language) => {
    if (ms <= 0) {
      return lang === Language.HI ? "समारोह प्रारंभ हो चुका है!" : "Event has started!";
    }
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;

    const toHindiDigits = (num: number): string => {
      const hindiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
      return String(num).replace(/[0-9]/g, (w) => hindiDigits[+w]);
    };

    if (lang === Language.HI) {
      return `${toHindiDigits(mins)} मिनट ${toHindiDigits(secs)} सेकंड में प्रारंभ`;
    } else {
      return `${mins}m ${secs}s left`;
    }
  };

  return (
    <div className="fixed top-4 left-0 right-0 z-[100] flex justify-center px-4 pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, y: -100, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -100, scale: 0.9 }}
        transition={{ type: 'spring', damping: 22, stiffness: 220 }}
        className="w-full max-w-md pointer-events-auto bg-gradient-to-br from-navy-light via-navy-light/95 to-navy-dark text-white p-4.5 rounded-2xl border border-saffron/25 dark:border-gold-DEFAULT/25 shadow-2xl flex flex-col gap-3"
      >
      <div className="flex items-start gap-3.5">
        <span className="text-2.5xl select-none animate-bounce shrink-0">🔔</span>
        <div className="flex-1 space-y-1.5 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[9px] bg-saffron/15 text-saffron dark:text-gold-light border border-saffron/25 px-2 py-0.5 rounded-full font-black uppercase tracking-wider leading-none">
              {toast.time}
            </span>
            <span className="text-[10px] text-gray-400 font-mono tracking-tight font-extrabold">
              {formatCountdown(timeLeftMs, language)}
            </span>
          </div>
          <h4 className="font-bold text-xs tracking-tight leading-snug text-white">
            {toast.title}
          </h4>
          <p className="text-[11px] text-gray-300 leading-relaxed max-h-14 overflow-y-auto no-scrollbar">
            {toast.desc}
          </p>
        </div>
        <button 
          onClick={onClose} 
          className="p-1 hover:bg-white/5 active:scale-95 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer text-xs font-bold leading-none uppercase shrink-0"
          title="Dismiss Alert"
        >
          ✕
        </button>
      </div>

      {/* Progress container */}
      <div className="space-y-1">
        <div className="w-full bg-white/5 dark:bg-black/35 rounded-full h-1.5 overflow-hidden relative border border-white/5">
          <div 
            className="bg-gradient-to-r from-saffron via-amber-400 to-gold-DEFAULT h-full rounded-full transition-all duration-1000 ease-linear shadow-[0_0_8px_rgba(242,121,53,0.4)]"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[8.5px] font-mono font-bold text-gray-500">
          <span>{language === Language.HI ? "१ घंटा पूर्व" : "1 Hour prior"}</span>
          <span>{language === Language.HI ? "प्रारंभ समय" : "Start Time"}</span>
        </div>
      </div>
    </motion.div>
  </div>
  );
};

export default GlobalEventToast;
