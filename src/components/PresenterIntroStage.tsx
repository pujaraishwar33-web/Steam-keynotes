import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KeynoteImage } from './KeynoteMotion';

const PRESENTER_PORTRAIT =
  import.meta.env.BASE_URL + 'assets/aistudio/Creative_Coding_Student_at_Laptop_b1e2d7bd.png';

const NAME_LINE = 'Ishwar Pujara';
const ROLE_LINE = '12th Standard Computer Engineering';
const ORG_LINE = 'Durgalaxmi STEAM Club Secretary';
const KEYNOTE_EASE = [0.16, 1, 0.3, 1] as const;

interface PresenterIntroStageProps {
  onComplete: () => void;
}

export const PresenterIntroStage: React.FC<PresenterIntroStageProps> = ({
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [nameCount, setNameCount] = useState(
    prefersReducedMotion ? NAME_LINE.length : 0
  );
  const [roleCount, setRoleCount] = useState(
    prefersReducedMotion ? ROLE_LINE.length : 0
  );
  const [orgCount, setOrgCount] = useState(
    prefersReducedMotion ? ORG_LINE.length : 0
  );
  const [typingDone, setTypingDone] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion) {
      setNameCount(NAME_LINE.length);
      setRoleCount(ROLE_LINE.length);
      setOrgCount(ORG_LINE.length);
      setTypingDone(true);
      const quickTimer = window.setTimeout(onComplete, 20000);
      return () => window.clearTimeout(quickTimer);
    }

    let cancelled = false;
    let nameTimer: number | undefined;
    let roleTimer: number | undefined;
    let orgTimer: number | undefined;
    let pause1Timer: number | undefined;
    let pause2Timer: number | undefined;
    let autoAdvanceTimer: number | undefined;

    // Slow-motion 20 second keynote intro sequence:
    // 800ms lead + 2.73s name + 800ms pause + 4.59s role + 800ms pause + 4.03s club role + 6.25s hold = 20.0s
    const startDelay = window.setTimeout(() => {
      let n = 0;
      nameTimer = window.setInterval(() => {
        if (cancelled) return;
        n += 1;
        setNameCount(n);
        if (n >= NAME_LINE.length) {
          if (nameTimer) window.clearInterval(nameTimer);
          pause1Timer = window.setTimeout(() => {
            if (cancelled) return;
            let r = 0;
            roleTimer = window.setInterval(() => {
              if (cancelled) return;
              r += 1;
              setRoleCount(r);
              if (r >= ROLE_LINE.length) {
                if (roleTimer) window.clearInterval(roleTimer);
                pause2Timer = window.setTimeout(() => {
                  if (cancelled) return;
                  let o = 0;
                  orgTimer = window.setInterval(() => {
                    if (cancelled) return;
                    o += 1;
                    setOrgCount(o);
                    if (o >= ORG_LINE.length) {
                      if (orgTimer) window.clearInterval(orgTimer);
                      setTypingDone(true);
                      autoAdvanceTimer = window.setTimeout(() => {
                        if (!cancelled) onComplete();
                      }, 6250);
                    }
                  }, 130);
                }, 800);
              }
            }, 135);
          }, 800);
        }
      }, 210);
    }, 800);

    return () => {
      cancelled = true;
      window.clearTimeout(startDelay);
      if (nameTimer) window.clearInterval(nameTimer);
      if (roleTimer) window.clearInterval(roleTimer);
      if (orgTimer) window.clearInterval(orgTimer);
      if (pause1Timer) window.clearTimeout(pause1Timer);
      if (pause2Timer) window.clearTimeout(pause2Timer);
      if (autoAdvanceTimer) window.clearTimeout(autoAdvanceTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  const typingName = !typingDone && nameCount < NAME_LINE.length;
  const typingRole =
    !typingDone && nameCount >= NAME_LINE.length && roleCount < ROLE_LINE.length;
  const typingOrg =
    !typingDone &&
    nameCount >= NAME_LINE.length &&
    roleCount >= ROLE_LINE.length &&
    orgCount < ORG_LINE.length;

  return (
    <div
      onClick={onComplete}
      className="relative w-full h-full overflow-hidden bg-white text-black flex flex-col justify-center px-[clamp(1.75rem,5vw,6rem)] py-[clamp(2rem,5vw,4rem)] cursor-pointer"
    >
      <div className="relative z-10 max-w-[1680px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center min-h-0">
        {/* Left: Slow-Motion Typing Style Presenter Introduction */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.2, ease: KEYNOTE_EASE }}
          className="lg:col-span-6"
        >
          <div className="min-h-[clamp(220px,34dvh,380px)] flex flex-col justify-center">
            <h1 className="font-display font-extrabold tracking-[-0.038em] leading-[1.02] text-[clamp(3.35rem,2.2rem+4.2vw,7.4rem)] text-black">
              <span>{NAME_LINE.slice(0, nameCount)}</span>
              {typingName && (
                <span
                  className="inline-block w-[3px] h-[0.82em] ml-1.5 align-middle bg-black animate-pulse"
                  aria-hidden="true"
                />
              )}
              <br />
              <span className="font-display font-bold tracking-[-0.025em] leading-[1.14] text-[clamp(1.7rem,1.25rem+1.85vw,3.25rem)] text-black inline-block mt-4">
                {ROLE_LINE.slice(0, roleCount)}
                {typingRole && (
                  <span
                    className="inline-block w-[3px] h-[0.85em] ml-1.5 align-middle bg-black animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </span>
              <br />
              <span className="font-display font-semibold tracking-[-0.02em] leading-[1.2] text-[clamp(1.35rem,1rem+1.35vw,2.45rem)] text-black inline-block mt-3">
                {ORG_LINE.slice(0, orgCount)}
                {(typingOrg || typingDone) && (
                  <span
                    className={`inline-block w-[3px] h-[0.85em] ml-1.5 align-middle bg-black ${
                      typingDone ? 'opacity-0 transition-opacity duration-700' : 'animate-pulse'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </span>
            </h1>
          </div>
        </motion.div>

        {/* Right: Tech Enthusiast Student Illustration (No Text Overlay) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 32 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 2.2, delay: 0.25, ease: KEYNOTE_EASE }}
          className="lg:col-span-6 hidden sm:flex items-center justify-center"
        >
          <div className="relative w-full max-h-[68dvh] aspect-[3/2] rounded-2xl overflow-hidden bg-white border border-[#E2E8F0] shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
            <KeynoteImage
              src={PRESENTER_PORTRAIT}
              alt="Creative coding student working on laptop with AI and innovation symbols"
              className="w-full h-full !bg-white"
              imgClassName="!object-contain"
              zoom={false}
              priority
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
