import React from 'react';
import { X } from 'lucide-react';
import { KEYNOTE_SECTIONS, SlideMeta } from '../data/slidesData';
import { SectionDividerBar } from './SectionDividerBar';

interface OverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  slides: SlideMeta[];
  currentIndex: number;
  onSelectSlide: (index: number) => void;
}

export const OverviewModal: React.FC<OverviewModalProps> = ({
  isOpen,
  onClose,
  slides,
  currentIndex,
  onSelectSlide,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col p-6 md:p-10 text-slate-900"
      role="dialog"
      aria-modal="true"
      aria-label="Presentation Slide Overview"
    >
      <div className="flex items-center justify-between pb-5 border-b border-slate-200">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Presentation Overview
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            STEAM Education · {slides.length} Slides · Organized into 4 Keynote Acts
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close slide overview"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pt-6 pb-4 space-y-9">
        {KEYNOTE_SECTIONS.map((section, sectionIdx) => {
          const sectionSlides = slides.filter((s) => section.slideIds.includes(s.id));
          const firstId = String(section.slideIds[0]).padStart(2, '0');
          const lastId = String(section.slideIds[section.slideIds.length - 1]).padStart(2, '0');

          return (
            <section key={section.id} aria-label={`${section.part}: ${section.title}`}>
              <SectionDividerBar
                section={section}
                variant="overview"
                slideRange={`${firstId}–${lastId}`}
                className={`mb-4 ${sectionIdx > 0 ? 'pt-2' : ''}`}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sectionSlides.map((slide) => {
                  const idx = slides.findIndex((s) => s.id === slide.id);
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        onSelectSlide(idx);
                        onClose();
                      }}
                      className={`group text-left p-4 rounded-xl border transition-all flex flex-col justify-between min-h-[136px] cursor-pointer ${
                        active
                          ? 'bg-blue-50/70 border-blue-600 ring-1 ring-blue-600/30'
                          : 'bg-white border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`font-mono-tabular text-xs font-semibold ${
                            active ? 'text-blue-600' : 'text-slate-400'
                          }`}
                        >
                          {String(slide.id).padStart(2, '0')} · {slide.kicker}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold leading-snug text-slate-900">
                          {slide.title}
                        </h4>
                        <p className="text-xs mt-1.5 line-clamp-2 text-slate-600">
                          {slide.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
