import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Monitor } from 'lucide-react';
import { getSlideSection, SlideMeta } from '../data/slidesData';
import { SectionDividerBar } from './SectionDividerBar';

interface PresenterConsoleProps {
  slides: SlideMeta[];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onExitPresenterMode: () => void;
  renderSlidePreview: (slide: SlideMeta, compact?: boolean) => React.ReactNode;
}

export const PresenterConsole: React.FC<PresenterConsoleProps> = ({
  slides,
  currentIndex,
  onPrev,
  onNext,
  onExitPresenterMode,
  renderSlidePreview,
}) => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  const currentSlide = slides[currentIndex];
  const nextSlide = currentIndex < slides.length - 1 ? slides[currentIndex + 1] : null;
  const currentSection = getSlideSection(currentSlide.id);
  const nextSection = nextSlide ? getSlideSection(nextSlide.id) : null;
  const crossesSection = Boolean(nextSection && nextSection.id !== currentSection.id);

  return (
    <div className="w-screen h-dvh bg-white text-[#202124] flex flex-col overflow-hidden">
      {/* Top Presenter Bar */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-200 shrink-0 bg-white">
        <div className="flex items-center gap-6">
          <span className="font-display text-sm font-bold tracking-tight text-[#202124]">
            Presenter Console
          </span>
          <span className="font-mono-tabular text-xs text-slate-500">
            Slide {String(currentIndex + 1).padStart(2, '0')} / {slides.length}
          </span>
          <span className={`hidden md:inline-flex items-center gap-2 text-xs font-semibold ${currentSection.accentText}`}>
            <span className={`w-4 h-[2px] ${currentSection.accentBg}`} aria-hidden="true" />
            {currentSection.part} · {currentSection.title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F8F9FA] border border-slate-200">
            <span className="font-mono-tabular text-sm font-semibold text-[#1A73E8]">
              {mins}:{secs}
            </span>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="p-1 text-slate-500 hover:text-[#202124] transition-colors"
              aria-label={running ? 'Pause timer' : 'Resume timer'}
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setSeconds(0)}
              className="p-1 text-slate-500 hover:text-[#202124] transition-colors"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onExitPresenterMode}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold bg-[#1A73E8] hover:bg-blue-700 text-white rounded-lg transition-colors whitespace-nowrap"
          >
            <Monitor className="w-3.5 h-3.5" />
            Return to Stage
          </button>
        </div>
      </header>

      {/* Main Split Area */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-[#F8F9FA]">
        {/* Left: Current & Next Slide */}
        <div className="lg:col-span-7 flex flex-col gap-4 min-h-0">
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Current Slide
            </div>
            <div className="flex-1 min-h-0 rounded-2xl overflow-hidden border border-slate-200 relative bg-white shadow-sm">
              <div className="w-full h-full pointer-events-none">
                {renderSlidePreview(currentSlide, true)}
              </div>
            </div>
          </div>

          <div className="h-44 shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col min-h-0">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Next Slide
              </div>
              {nextSlide ? (
                <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between">
                  <div>
                    {crossesSection && nextSection && (
                      <SectionDividerBar
                        section={nextSection}
                        variant="compact"
                        className="mb-2"
                      />
                    )}
                    <span className="font-mono-tabular text-xs font-semibold text-[#1A73E8]">
                      {String(nextSlide.id).padStart(2, '0')} · {nextSlide.kicker}
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-bold text-[#202124] text-base line-clamp-1">
                      {nextSlide.title}
                    </div>
                    <div className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {nextSlide.summary}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-center text-xs text-slate-400">
                  End of Presentation
                </div>
              )}
            </div>

            <div className="flex flex-col justify-end gap-2">
              <div className="text-xs font-medium text-slate-500">Stage Controls</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-40 border border-slate-200 text-sm font-semibold text-[#202124] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={currentIndex === slides.length - 1}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1A73E8] hover:bg-blue-700 disabled:opacity-40 text-sm font-semibold text-white transition-colors"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Structured Speaker Notes */}
        <div className="lg:col-span-5 min-h-0 rounded-2xl border border-slate-200 bg-white p-6 overflow-y-auto space-y-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Main Explanation
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {currentSlide.notes.mainExplanation}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1A73E8] mb-1">
              What to Say
            </div>
            <p className="text-base text-[#202124] leading-relaxed font-medium">
              “{currentSlide.notes.whatToSay}”
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
              Real-World Example
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {currentSlide.notes.realWorldExample}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1">
              Question to Ask Students
            </div>
            <p className="text-sm text-[#202124] leading-relaxed">
              {currentSlide.notes.questionForStudents}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-700 mb-1">
              Suggested Interaction
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {currentSlide.notes.suggestedInteraction}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
