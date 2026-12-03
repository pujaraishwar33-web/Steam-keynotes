import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  Minimize2,
  Sparkles,
} from 'lucide-react';
import { SLIDES_DATA, SlideMeta } from './data/slidesData';
import { SlideRenderer } from './components/SlideRenderer';
import { PresenterIntroStage } from './components/PresenterIntroStage';
import { NotesDrawer } from './components/NotesDrawer';
import { OverviewModal } from './components/OverviewModal';
import { PresenterConsole } from './components/PresenterConsole';

const TRANSITION_EASE = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isPresenterMode, setIsPresenterMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const totalSlides = SLIDES_DATA.length;
  const currentSlide = SLIDES_DATA[currentIndex];

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex, totalSlides]
  );

  const completeIntro = useCallback(() => {
    setDirection(1);
    setCurrentIndex(0);
    setShowIntro(false);
  }, []);

  const nextSlide = useCallback(() => {
    if (showIntro) {
      completeIntro();
      return;
    }
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((i) => i + 1);
    }
  }, [showIntro, completeIntro, currentIndex, totalSlides]);

  const prevSlide = useCallback(() => {
    if (showIntro) return;
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((i) => i - 1);
    }
  }, [showIntro, currentIndex]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted by embed sandbox policies
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Preload next slide image for smooth auditorium transitions
  useEffect(() => {
    const next = SLIDES_DATA[currentIndex + 1];
    if (next?.image) {
      const img = new Image();
      img.src = next.image;
    }
  }, [currentIndex]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'Escape') {
        if (isOverviewOpen) setIsOverviewOpen(false);
        else if (isNotesOpen) setIsNotesOpen(false);
        return;
      }

      if (isOverviewOpen) return;

      if (showIntro) {
        if (e.key === 'ArrowRight' || e.key === 'Enter' || (e.key === ' ' && tag !== 'button')) {
          e.preventDefault();
          completeIntro();
        }
        return;
      }

      if (e.key === 'ArrowRight' || (e.key === ' ' && tag !== 'button')) {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setIsNotesOpen((o) => !o);
      } else if (e.key.toLowerCase() === 'o' || e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setIsOverviewOpen((o) => !o);
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsPresenterMode((p) => !p);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showIntro,
    completeIntro,
    nextSlide,
    prevSlide,
    goToSlide,
    totalSlides,
    toggleFullscreen,
    isOverviewOpen,
    isNotesOpen,
  ]);

  // Touch swipe support
  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  const renderSlide = (slide: SlideMeta, compact = false) => (
    <SlideRenderer key={slide.id} slide={slide} compact={compact} />
  );

  if (isPresenterMode) {
    return (
      <PresenterConsole
        slides={SLIDES_DATA}
        currentIndex={currentIndex}
        onPrev={prevSlide}
        onNext={nextSlide}
        onExitPresenterMode={() => setIsPresenterMode(false)}
        renderSlidePreview={renderSlide}
      />
    );
  }

  const getVariants = (transition: SlideMeta['transition']) => {
    if (prefersReducedMotion) {
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };
    }

    switch (transition) {
      case 'zoom':
        return {
          initial: { opacity: 0, scale: direction > 0 ? 1.04 : 0.96 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: direction > 0 ? 0.97 : 1.03 },
        };
      case 'fade':
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
        };
      case 'parallax':
        return {
          initial: { opacity: 0, x: direction * 55, scale: 0.985 },
          animate: { opacity: 1, x: 0, scale: 1 },
          exit: { opacity: 0, x: direction * -40, scale: 0.99 },
        };
      case 'slide':
      default:
        return {
          initial: { opacity: 0, x: direction * 48 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: direction * -48 },
        };
    }
  };

  const variants = getVariants(currentSlide.transition);

  return (
    <div
      className="relative w-screen h-dvh overflow-hidden select-none bg-white text-[#0B0F19]"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Main Slide Stage */}
      <main className="w-full h-full relative overflow-hidden bg-white">
        <AnimatePresence mode="wait" initial={false}>
          {showIntro ? (
            <motion.div
              key="presenter-intro"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: -28, filter: 'blur(8px)' }
              }
              transition={{ duration: 0.65, ease: TRANSITION_EASE }}
              className="w-full h-full"
            >
              <PresenterIntroStage onComplete={completeIntro} />
            </motion.div>
          ) : (
            <motion.div
              key={currentSlide.id}
              initial={variants.initial}
              animate={variants.animate}
              exit={variants.exit}
              transition={{ duration: 0.7, ease: TRANSITION_EASE }}
              className="w-full h-full"
            >
              <SlideRenderer slide={currentSlide} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Minimal Floating Stage Control Bar */}
      {!showIntro && (
      <nav
        aria-label="Presentation Controls"
        className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-0.5 px-2 py-1 rounded-full bg-white/85 hover:bg-white backdrop-blur-md border border-slate-200/80 text-slate-600 shadow-[0_4px_20px_rgba(15,23,42,0.06)] opacity-85 hover:opacity-100 transition-all"
      >
        <button
          type="button"
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 disabled:opacity-30 transition-colors cursor-pointer"
          aria-label="Previous slide"
          title="Previous slide (Left Arrow)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setIsOverviewOpen(true)}
          className="px-2.5 py-1 rounded-full hover:bg-slate-100 font-mono-tabular text-[11px] font-semibold text-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          title="Slide Overview (O)"
        >
          {String(currentIndex + 1).padStart(2, '0')} / {totalSlides}
        </button>

        <button
          type="button"
          onClick={nextSlide}
          disabled={currentIndex === totalSlides - 1}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 disabled:opacity-30 transition-colors cursor-pointer"
          aria-label="Next slide"
          title="Next slide (Right Arrow / Space)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="w-px h-3.5 bg-slate-200 mx-1" aria-hidden="true" />

        <button
          type="button"
          onClick={() => {
            setCurrentIndex(0);
            setShowIntro(true);
          }}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
          aria-label="Replay Presenter Intro"
          title="Replay Presenter Intro"
        >
          <Sparkles className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setIsNotesOpen((o) => !o)}
          className={`p-1.5 rounded-full transition-colors cursor-pointer ${
            isNotesOpen
              ? 'bg-blue-600 text-white'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
          aria-label="Speaker Notes"
          title="Speaker Notes (N)"
        >
          <FileText className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          title="Fullscreen (F)"
        >
          {isFullscreen ? (
            <Minimize2 className="w-3.5 h-3.5" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5" />
          )}
        </button>
      </nav>
      )}

      {/* Speaker Notes Drawer */}
      <NotesDrawer
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        slide={currentSlide}
      />

      {/* Presentation Overview Modal */}
      <OverviewModal
        isOpen={isOverviewOpen}
        onClose={() => setIsOverviewOpen(false)}
        slides={SLIDES_DATA}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
      />
    </div>
  );
}
