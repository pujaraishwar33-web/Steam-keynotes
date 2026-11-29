import React, { useState } from 'react';
import { User } from 'firebase/auth';
import {
  X,
  ExternalLink,
  Upload,
  Search,
  CheckCircle2,
  AlertCircle,
  Download,
  LogOut,
  FileText,
} from 'lucide-react';
import { SlideMeta } from '../data/slidesData';
import {
  exportKeynoteToGoogleSlides,
  ExportedSlidesResult,
  fetchGoogleSlidesPresentation,
  LoadedGooglePresentation,
} from '../services/googleSlides';
import { triggerStandaloneHtmlDownload } from '../utils/exportStandaloneHtml';

interface GoogleSlidesModalProps {
  isOpen: boolean;
  onClose: () => void;
  slides: SlideMeta[];
  user: User | null;
  accessToken: string | null;
  isSigningIn: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export const GoogleSlidesModal: React.FC<GoogleSlidesModalProps> = ({
  isOpen,
  onClose,
  slides,
  user,
  accessToken,
  isSigningIn,
  onSignIn,
  onSignOut,
}) => {
  const [deckTitle, setDeckTitle] = useState(
    'STEAM Education Keynote — Durgalaxmi Model Secondary School'
  );
  const [showConfirmExport, setShowConfirmExport] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] = useState<ExportedSlidesResult | null>(null);

  const [slidesInput, setSlidesInput] = useState('');
  const [isLoadingDeck, setIsLoadingDeck] = useState(false);
  const [loadedDeck, setLoadedDeck] = useState<LoadedGooglePresentation | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConfirmExport = async () => {
    if (!accessToken) {
      setErrorMsg('Please sign in with Google first.');
      return;
    }
    setShowConfirmExport(false);
    setErrorMsg(null);
    setIsExporting(true);
    try {
      const result = await exportKeynoteToGoogleSlides(
        accessToken,
        slides,
        deckTitle.trim() || 'STEAM Education Keynote'
      );
      setExportResult(result);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to create Google Slides presentation.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleLoadDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) {
      setErrorMsg('Please sign in with Google first.');
      return;
    }
    setErrorMsg(null);
    setIsLoadingDeck(true);
    try {
      const deck = await fetchGoogleSlidesPresentation(accessToken, slidesInput);
      setLoadedDeck(deck);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to load Google Slides presentation.');
    } finally {
      setIsLoadingDeck(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Google Slides Sync & Export"
    >
      <div className="relative w-full max-w-2xl max-h-[90dvh] flex flex-col bg-white border border-slate-200 rounded-2xl text-[#202124] shadow-[0_24px_60px_rgba(15,23,42,0.16)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="font-display text-lg font-bold text-[#202124]">
              Google Slides &amp; Offline Export
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Create a 20-slide Google Slides deck with speaker notes or inspect an existing presentation.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#202124] hover:bg-slate-100 transition-colors"
            aria-label="Close Google Slides dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Auth State */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#F8F9FA] border border-slate-200">
            {user && accessToken ? (
              <>
                <div>
                  <p className="text-sm font-semibold text-[#202124]">
                    Connected as {user.displayName || user.email}
                  </p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-[#202124] bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm font-semibold text-[#202124]">
                    Connect Google Account
                  </p>
                  <p className="text-xs text-slate-500">
                    Sign in to create or view Google Slides presentations directly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={isSigningIn}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        style={{ display: 'block' }}
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                        />
                      </svg>
                    </div>
                    <span className="gsi-material-button-contents">
                      {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                    </span>
                  </div>
                </button>
              </>
            )}
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Create Google Slides Presentation */}
          <div className="space-y-3 p-4 rounded-xl bg-white border border-slate-200">
            <h3 className="text-sm font-bold text-[#202124]">
              Create Google Slides Deck (20 Slides + Speaker Notes)
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={deckTitle}
                onChange={(e) => setDeckTitle(e.target.value)}
                placeholder="Presentation title"
                className="flex-1 px-3.5 py-2 text-sm bg-[#F8F9FA] border border-slate-200 rounded-lg text-[#202124] focus:outline-none focus:border-[#1A73E8]"
              />
              <button
                type="button"
                disabled={!accessToken || isExporting}
                onClick={() => setShowConfirmExport(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-[#1A73E8] hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-lg transition-colors whitespace-nowrap"
              >
                <Upload className="w-4 h-4" />
                {isExporting ? 'Creating Deck...' : 'Create in Google Slides'}
              </button>
            </div>

            {showConfirmExport && (
              <div className="mt-3 p-4 rounded-xl bg-[#F8F9FA] border border-[#1A73E8]/40 space-y-3">
                <p className="text-sm text-slate-700">
                  Confirm creating a new Google Slides presentation titled{' '}
                  <strong className="text-[#202124]">“{deckTitle}”</strong> with all {slides.length}{' '}
                  slides and speaker notes in your Google account?
                </p>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowConfirmExport(false)}
                    className="px-3.5 py-1.5 text-xs font-medium text-slate-600 hover:text-[#202124] bg-white border border-slate-200 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmExport}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1A73E8] hover:bg-blue-700 rounded-lg"
                  >
                    Confirm &amp; Create
                  </button>
                </div>
              </div>
            )}

            {exportResult && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2.5 text-emerald-900 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Created <strong>{exportResult.slideCount} slides</strong> in Google Slides.
                  </span>
                </div>
                <a
                  href={exportResult.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
                >
                  Open in Google Slides
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Load Existing Google Slides Deck */}
          <div className="space-y-3 p-4 rounded-xl bg-white border border-slate-200">
            <h3 className="text-sm font-bold text-[#202124]">
              Inspect Existing Google Slides Presentation
            </h3>
            <form onSubmit={handleLoadDeck} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={slidesInput}
                onChange={(e) => setSlidesInput(e.target.value)}
                placeholder="Paste Google Slides URL or Presentation ID"
                className="flex-1 px-3.5 py-2 text-sm bg-[#F8F9FA] border border-slate-200 rounded-lg text-[#202124] focus:outline-none focus:border-[#1A73E8]"
              />
              <button
                type="submit"
                disabled={!accessToken || isLoadingDeck || !slidesInput.trim()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white rounded-lg transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                {isLoadingDeck ? 'Loading...' : 'Fetch Slides'}
              </button>
            </form>

            {loadedDeck && (
              <div className="mt-3 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-[#202124]">{loadedDeck.title}</span>
                  <a
                    href={loadedDeck.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1A73E8] hover:underline"
                  >
                    Open Deck <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                  {loadedDeck.slides.map((s) => (
                    <div
                      key={s.objectId}
                      className="p-3 rounded-lg bg-[#F8F9FA] border border-slate-200 text-xs"
                    >
                      <div className="font-semibold text-[#202124]">
                        {String(s.index).padStart(2, '0')}. {s.title}
                      </div>
                      {s.bodyText && (
                        <p className="text-slate-600 mt-1 line-clamp-2">{s.bodyText}</p>
                      )}
                      {s.speakerNotes && (
                        <p className="text-[#1A73E8] mt-1 flex items-center gap-1">
                          <FileText className="w-3 h-3 shrink-0" />
                          <span className="truncate">{s.speakerNotes}</span>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Offline Standalone Single-File HTML Export */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#F8F9FA] border border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-[#202124]">
                Offline Projector Backup (Single HTML File)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Download a self-contained HTML5 presentation that runs in Chrome without internet.
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerStandaloneHtmlDownload(slides)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-white hover:bg-slate-100 text-[#202124] border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Download .html
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
