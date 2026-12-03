import React from 'react';
import { X, MessageSquare, Lightbulb, HelpCircle, Users } from 'lucide-react';
import { SLIDES_DATA, SlideMeta } from '../data/slidesData';

interface NotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  slide: SlideMeta;
}

export const NotesDrawer: React.FC<NotesDrawerProps> = ({ isOpen, onClose, slide }) => {
  if (!isOpen) return null;

  return (
    <aside
      className="fixed top-0 right-0 bottom-0 z-40 w-full max-w-md bg-white/98 backdrop-blur-xl border-l border-slate-200 text-[#202124] flex flex-col shadow-[0_0_50px_rgba(15,23,42,0.12)]"
      aria-label="Speaker Notes"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
        <div>
          <span className="font-mono-tabular text-xs font-semibold text-[#1A73E8]">
            Slide {String(slide.id).padStart(2, '0')} / {SLIDES_DATA.length}
          </span>
          <h2 className="font-display text-base font-bold text-[#202124] mt-0.5">
            {slide.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-slate-500 hover:text-[#202124] hover:bg-slate-100 transition-colors"
          aria-label="Close speaker notes"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Main Explanation
          </div>
          <p className="text-slate-700 leading-relaxed">{slide.notes.mainExplanation}</p>
        </div>

        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A73E8] mb-1.5">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>What to Say on Stage</span>
          </div>
          <p className="text-[#202124] leading-relaxed font-medium">
            “{slide.notes.whatToSay}”
          </p>
        </div>

        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1.5">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Real-World Example</span>
          </div>
          <p className="text-slate-700 leading-relaxed">{slide.notes.realWorldExample}</p>
        </div>

        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Question to Ask Students</span>
          </div>
          <p className="text-[#202124] leading-relaxed">{slide.notes.questionForStudents}</p>
        </div>

        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700 mb-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>Suggested Audience Interaction</span>
          </div>
          <p className="text-slate-700 leading-relaxed">{slide.notes.suggestedInteraction}</p>
        </div>
      </div>
    </aside>
  );
};
