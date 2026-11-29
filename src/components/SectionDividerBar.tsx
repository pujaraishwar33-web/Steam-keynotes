import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KeynoteSection } from '../data/slidesData';

const KEYNOTE_EASE = [0.16, 1, 0.3, 1] as const;

interface SectionDividerBarProps {
  section: KeynoteSection;
  variant?: 'stage' | 'overview' | 'compact';
  slideRange?: string;
  className?: string;
}

export const SectionDividerBar: React.FC<SectionDividerBarProps> = ({
  section,
  variant = 'stage',
  slideRange,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2.5 pb-1.5 border-b border-[#DADCE0] ${className}`}>
        <span className={`w-4 h-[2px] shrink-0 ${section.accentBg}`} aria-hidden="true" />
        <span
          className={`font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] truncate ${section.accentText}`}
        >
          Next Section · {section.part}: {section.title}
        </span>
      </div>
    );
  }

  if (variant === 'overview') {
    return (
      <div
        role="separator"
        aria-label={`${section.part}: ${section.title}`}
        className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <span className={`w-7 h-[2px] ${section.accentBg}`} aria-hidden="true" />
          <span
            className={`font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] ${section.accentText}`}
          >
            {section.part}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <h3 className="font-display text-sm md:text-base font-bold text-[#202124]">
            {section.title}
          </h3>
        </div>
        <div className="h-px flex-1 min-w-[40px] bg-[#DADCE0]" aria-hidden="true" />
        <div className="flex items-center gap-3 shrink-0 text-[11px] font-medium text-[#5F6368]">
          <span className="hidden sm:inline">{section.pauseCue}</span>
          {slideRange && (
            <span className="font-mono-tabular text-slate-400">{slideRange}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      role="separator"
      aria-label={`${section.part}: ${section.title}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: KEYNOTE_EASE }}
      className={`mb-4 ${className}`}
    >
      <div className="flex items-center gap-3.5">
        <span className={`w-7 h-[2px] shrink-0 ${section.accentBg}`} aria-hidden="true" />
        <span
          className={`font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] shrink-0 ${section.accentText}`}
        >
          {section.part} · {section.title}
        </span>
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: KEYNOTE_EASE }}
          style={{ transformOrigin: 'left' }}
          className="h-px flex-1 bg-[#DADCE0]"
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-[11px] font-medium text-[#5F6368] shrink-0">
          {section.pauseCue}
        </span>
      </div>
    </motion.div>
  );
};
