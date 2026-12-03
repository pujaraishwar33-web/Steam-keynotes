import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  Droplets,
  FlaskConical,
  Lightbulb,
  Play,
  RotateCcw,
  Share2,
  ShieldAlert,
  Sparkles,
  Sun,
  Target,
  Waves,
  Wrench,
} from 'lucide-react';
import { KEYNOTE_IMAGES, SlideMeta } from '../data/slidesData';
import { CharReveal, KeynoteImage, StaggerItem, WordReveal } from './KeynoteMotion';

interface SlideRendererProps {
  slide: SlideMeta;
  compact?: boolean;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, compact = false }) => {
  const [steamLetterIdx, setSteamLetterIdx] = useState(0);
  const [selectedSkillIdx, setSelectedSkillIdx] = useState(0);
  const [nepalScene, setNepalScene] = useState<'hydro' | 'agri'>('hydro');
  const [waterLevel, setWaterLevel] = useState(1.8);
  const [edpStep, setEdpStep] = useState(0);
  const [mathLens, setMathLens] = useState<'cricket' | 'architecture' | 'ai'>('cricket');
  const [projectTier, setProjectTier] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [projectsPaused, setProjectsPaused] = useState(false);
  const [pillarIdx, setPillarIdx] = useState(0);
  const [pillarsPaused, setPillarsPaused] = useState(false);
  const [challengeStage, setChallengeStage] = useState<1 | 2 | 3>(1);
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showPromptHint, setShowPromptHint] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    if (timerSeconds <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => setTimerSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerSeconds]);

  // Auto-advance active spotlight on Slide 4 every 5 seconds
  useEffect(() => {
    if (slide.id !== 4 || pillarsPaused || compact) return;
    const id = window.setInterval(() => {
      setPillarIdx((prev) => (prev + 1) % 5);
    }, 5000);
    return () => window.clearInterval(id);
  }, [slide.id, pillarsPaused, compact]);

  // Auto-slide product cards on Slide 15 every 5 seconds
  useEffect(() => {
    if (slide.id !== 15 || projectsPaused || compact) return;
    const tiers: Array<'beginner' | 'intermediate' | 'advanced'> = [
      'beginner',
      'intermediate',
      'advanced',
    ];
    const id = window.setInterval(() => {
      setProjectTier((prev) => {
        const nextIdx = (tiers.indexOf(prev) + 1) % tiers.length;
        return tiers[nextIdx];
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, [slide.id, projectsPaused, compact]);

  const pad = compact
    ? 'p-5 pb-6'
    : 'px-[clamp(1.75rem,5vw,6rem)] pt-[clamp(1.5rem,3.5vw,3.5rem)] pb-[clamp(4.5rem,7.5vh,5.75rem)]';

  const wrapperClass = `relative w-full h-full overflow-hidden flex flex-col justify-center bg-white text-[#202124] ${pad}`;

  // SLIDE 1 — OPENING
  if (slide.id === 1) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-white text-[#202124] flex flex-col justify-between px-[clamp(1.75rem,5vw,6rem)] pt-[clamp(1.5rem,3.5vw,3.25rem)] pb-[clamp(4.5rem,8vh,5.75rem)]">
        <div
          className="absolute -top-32 -right-32 w-[48vw] h-[48vw] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(26,115,232,0.05) 0%, rgba(99,102,241,0.02) 45%, transparent 70%)',
          }}
        />

        {/* Main Hero Split */}
        <div className="relative z-10 max-w-[1680px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto min-h-0">
          <StaggerItem delay={0.05} yOffset={22} className="lg:col-span-6 space-y-5">
            <h1
              aria-label="STEAM EDUCATION"
              className="type-hero text-[#202124] relative inline-block pb-2.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-12 after:opacity-75 after:rounded-full after:bg-gradient-to-r after:from-[#059669] after:via-[#1A73E8] after:to-[#7C3AED] after:transition-all after:duration-500 after:ease-out hover:after:w-full hover:after:opacity-100"
            >
              <span className="inline-flex" aria-hidden="true">
                {[
                  { char: 'S', color: 'text-[#059669]' },
                  { char: 'T', color: 'text-[#1A73E8]' },
                  { char: 'E', color: 'text-[#D97706]' },
                  { char: 'A', color: 'text-[#7C3AED]' },
                  { char: 'M', color: 'text-[#0284C7]' },
                ].map((item, i) => (
                  <CharReveal
                    key={item.char}
                    text={item.char}
                    delay={0.08 + i * 0.025}
                    className={item.color}
                  />
                ))}
              </span>
              <br />
              <CharReveal
                text="EDUCATION"
                delay={0.22}
                charDelay={0.02}
                className="text-[#202124]"
              />
            </h1>

            <StaggerItem delay={0.4} yOffset={12}>
              <p className="font-display font-bold tracking-[0.03em] text-[clamp(1.2rem,1rem+1.2vw,2.15rem)] bg-gradient-to-r from-[#1A73E8] via-[#4285F4] to-[#6366F1] bg-clip-text text-transparent animate-gradient-text">
                IMAGINE. CREATE. INNOVATE.
              </p>
            </StaggerItem>

            <StaggerItem delay={0.58} yOffset={12}>
              <p className="type-lead max-w-xl">
                A New Way of Learning, Thinking and Solving Real-World Problems.
              </p>
            </StaggerItem>
          </StaggerItem>

          {/* 3 Large Editorial Visual Windows */}
          <div className="hidden lg:grid lg:col-span-6 grid-cols-2 gap-4 items-stretch">
            <StaggerItem
              delay={0.36}
              className="col-span-2 h-[clamp(220px,34dvh,420px)] w-full rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]"
            >
              <KeynoteImage
                src={KEYNOTE_IMAGES.openingRobotics}
                alt={slide.imageAlt || 'Students collaborating around a robotics build'}
                className="w-full h-full"
                priority
              />
            </StaggerItem>
            <StaggerItem
              delay={0.55}
              className="h-[clamp(135px,21dvh,250px)] w-full rounded-xl overflow-hidden border border-[#DADCE0] shadow-sm"
            >
              <KeynoteImage
                src={KEYNOTE_IMAGES.nepalHydropower}
                alt="Clean hydropower and solar energy infrastructure in Nepal"
                className="w-full h-full"
                priority
              />
            </StaggerItem>
            <StaggerItem
              delay={0.7}
              className="h-[clamp(135px,21dvh,250px)] w-full rounded-xl overflow-hidden border border-[#DADCE0] shadow-sm"
            >
              <KeynoteImage
                src={KEYNOTE_IMAGES.arduinoLab}
                alt="Arduino microcontroller and ultrasonic sensor circuit"
                className="w-full h-full"
                priority
              />
            </StaggerItem>
          </div>
        </div>

        {/* Clean STEAM Disciplines Footer */}
        <StaggerItem delay={0.82} yOffset={10} className="relative z-10 max-w-[1680px] w-full mx-auto">
          <div className="pt-4 border-t border-[#DADCE0] w-full">
            <div className="w-full grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs md:text-sm font-semibold tracking-wide">
              <div className="px-3 py-2 rounded-lg bg-emerald-50/80 border border-emerald-200/70 text-[#059669] text-center">
                Science
              </div>
              <div className="px-3 py-2 rounded-lg bg-blue-50/80 border border-blue-200/70 text-[#1A73E8] text-center">
                Technology
              </div>
              <div className="px-3 py-2 rounded-lg bg-amber-50/80 border border-amber-200/70 text-[#D97706] text-center">
                Engineering
              </div>
              <div className="px-3 py-2 rounded-lg bg-violet-50/80 border border-violet-200/70 text-[#7C3AED] text-center">
                Arts
              </div>
              <div className="col-span-2 sm:col-span-1 px-3 py-2 rounded-lg bg-sky-50/80 border border-sky-200/70 text-[#0284C7] text-center">
                Mathematics
              </div>
            </div>
          </div>
        </StaggerItem>
      </div>
    );
  }

  // SLIDE 2 — A QUESTION TO BEGIN
  if (slide.id === 2) {
    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="type-display text-[#202124]">
              <WordReveal
                text="“What will you create to change the world?”"
                delay={0.14}
                wordDelay={0.08}
              />
            </h1>

            <StaggerItem delay={0.85} className="pt-2 space-y-4">
              <button
                type="button"
                onClick={() => setShowPromptHint((v) => !v)}
                className="px-5 py-2.5 rounded-lg bg-[#202124] hover:bg-slate-800 text-white text-sm font-medium transition-colors"
              >
                {showPromptHint ? 'Hide Classroom Prompt' : 'Reveal Classroom Prompt'}
              </button>
              {showPromptHint && (
                <p className="type-lead max-w-xl">
                  Look at one everyday challenge in Attariya — clean water, flood safety, farming, or learning. Every breakthrough begins with one student asking why.
                </p>
              )}
            </StaggerItem>
          </div>

          <StaggerItem delay={0.32} className="lg:col-span-6 hidden sm:block">
            <div className="h-[clamp(280px,58dvh,640px)] w-full rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <KeynoteImage
                src={KEYNOTE_IMAGES.futureHorizon}
                alt={slide.imageAlt || 'Earth horizon from space'}
                className="w-full h-full"
              />
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 3 — WHAT IS STEAM?
  if (slide.id === 3) {
    const letters = [
      {
        key: 'S',
        name: 'Science',
        shortLabel: 'Science',
        caption: 'Environmental field study & sensors',
        desc: 'Discovering how nature, energy, matter, and life operate through observation and experiment.',
        image: KEYNOTE_IMAGES.smartAgriculture,
        imageAlt: 'Science: environmental field observation, water, and smart crop sensor study',
        barBg: 'bg-[#059669]',
        textColor: 'text-[#059669]',
        softBg: 'bg-emerald-50/70',
      },
      {
        key: 'T',
        name: 'Technology',
        shortLabel: 'Tech',
        caption: 'Microcontrollers & digital tools',
        desc: 'Using software, digital tools, networks, and computing systems to extend human capability.',
        image: KEYNOTE_IMAGES.arduinoLab,
        imageAlt: 'Technology: microcontroller electronics bench, sensors, and programming tools',
        barBg: 'bg-[#1A73E8]',
        textColor: 'text-[#1A73E8]',
        softBg: 'bg-blue-50/70',
      },
      {
        key: 'E',
        name: 'Engineering',
        shortLabel: 'Eng',
        caption: 'Clean hydropower & solar grids',
        desc: 'Designing, prototyping, testing, and refining practical solutions under real-world constraints.',
        image: KEYNOTE_IMAGES.nepalHydropower,
        imageAlt: 'Engineering: clean hydropower dam and solar energy infrastructure in Nepal',
        barBg: 'bg-[#D97706]',
        textColor: 'text-[#D97706]',
        softBg: 'bg-amber-50/70',
      },
      {
        key: 'A',
        name: 'Arts',
        shortLabel: 'Arts',
        caption: 'Human-centered UI & product design',
        desc: 'Bringing human empathy, visual clarity, UI/UX design, and storytelling to every invention.',
        image: KEYNOTE_IMAGES.designStudio,
        imageAlt: 'Arts: students sketching UI/UX concepts, visual layouts, and physical models',
        barBg: 'bg-[#7C3AED]',
        textColor: 'text-[#7C3AED]',
        softBg: 'bg-violet-50/70',
      },
      {
        key: 'M',
        name: 'Mathematics',
        shortLabel: 'Math',
        caption: 'Geometry, data & analytical models',
        desc: 'Modeling patterns, geometry, logic, statistics, and precision behind every system.',
        image: KEYNOTE_IMAGES.futureHorizon,
        imageAlt: 'Mathematics: geometric horizon, orbital trajectories, and analytical modeling',
        barBg: 'bg-[#0284C7]',
        textColor: 'text-[#0284C7]',
        softBg: 'bg-sky-50/70',
      },
    ];
    const active = letters[steamLetterIdx];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-3.5">
              <WordReveal text="Five disciplines. One creative mindset." delay={0.12} />
            </h1>
            <StaggerItem delay={0.35}>
              <p className="type-lead mb-6 max-w-xl text-[#5F6368]">
                STEAM blends inquiry, building, and design so students learn how the world works and how to improve it.
              </p>
            </StaggerItem>

            <StaggerItem delay={0.5} className="space-y-3.5">
              <div
                className="grid grid-cols-5 gap-1.5 p-1.5 rounded-2xl bg-[#F8F9FA] border border-[#e2e8f0]"
                role="tablist"
                aria-label="STEAM letters"
              >
                {letters.map((item, idx) => {
                  const isActive = steamLetterIdx === idx;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSteamLetterIdx(idx)}
                      className={`relative py-2.5 px-1 rounded-xl flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-white shadow-[0_6px_18px_rgba(15,23,42,0.08)] border border-[#e2e8f0]'
                          : 'border border-transparent hover:bg-white/60'
                      }`}
                    >
                      <span
                        className={`font-display text-xl md:text-2xl font-extrabold leading-none ${
                          isActive ? item.textColor : 'text-[#5F6368]'
                        }`}
                      >
                        {item.key}
                      </span>
                      <span
                        className={`text-[10px] font-semibold mt-1 tracking-wide ${
                          isActive ? 'text-[#202124]' : 'text-[#5F6368]/80'
                        }`}
                      >
                        {item.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white border border-[#e2e8f0] shadow-[0_14px_36px_rgba(15,23,42,0.06)] overflow-hidden">
                <div className={`h-1 w-full transition-colors duration-300 ${active.barBg}`} aria-hidden="true" />
                <div className="p-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center font-display text-lg font-extrabold ${active.softBg} ${active.textColor}`}
                          >
                            {active.key}
                          </span>
                          <h2 className="type-card-title text-[#202124]">
                            {active.name}
                          </h2>
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-[#5F6368]">
                          0{steamLetterIdx + 1} / 05
                        </span>
                      </div>
                      <p className="type-body mt-3.5 text-[#3C4043] leading-relaxed">
                        {active.desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </StaggerItem>
          </div>

          <StaggerItem delay={0.3} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[300px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#e2e8f0] shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <KeynoteImage
                key={active.key}
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-full"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 px-5 py-3 rounded-xl bg-white/92 backdrop-blur-md border border-white/70 shadow-[0_8px_24px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className={`font-display font-extrabold text-base md:text-lg ${active.textColor}`}>
                    {active.key}
                  </span>
                  <span className="text-[#DADCE0]" aria-hidden="true">·</span>
                  <span className="font-display font-bold text-sm md:text-base text-[#202124]">
                    {active.name}
                  </span>
                </div>
                <span className="text-xs md:text-sm font-medium text-[#5F6368] text-right">
                  {active.caption}
                </span>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 4 — THE FIVE PILLARS
  if (slide.id === 4) {
    const pillars = [
      {
        letter: 'S',
        title: 'Science',
        asks: 'Asks “Why?”',
        example: 'Photosynthesis, clean water chemistry, climate physics.',
        image: KEYNOTE_IMAGES.smartAgriculture,
        imageAlt: 'Science: soil, water, and environmental inquiry',
        cardBg: 'bg-emerald-50/45 border-emerald-200',
        topBar: 'bg-[#059669]',
        textAccent: 'text-[#059669]',
      },
      {
        letter: 'T',
        title: 'Technology',
        asks: 'Builds tools',
        example: 'Apps, sensors, cloud data, microcontrollers.',
        image: KEYNOTE_IMAGES.arduinoLab,
        imageAlt: 'Technology: microcontrollers, sensors, and digital hardware',
        cardBg: 'bg-blue-50/45 border-blue-200',
        topBar: 'bg-[#1A73E8]',
        textAccent: 'text-[#1A73E8]',
      },
      {
        letter: 'E',
        title: 'Engineering',
        asks: 'Solves constraints',
        example: 'Earthquake-safe bridges, turbines, irrigation pumps.',
        image: KEYNOTE_IMAGES.nepalHydropower,
        imageAlt: 'Engineering: clean hydropower and solar infrastructure',
        cardBg: 'bg-amber-50/45 border-amber-200',
        topBar: 'bg-[#D97706]',
        textAccent: 'text-[#D97706]',
      },
      {
        letter: 'A',
        title: 'Arts',
        asks: 'Shapes experience',
        example: 'UI/UX design, visual storytelling, ergonomics.',
        image: KEYNOTE_IMAGES.designStudio,
        imageAlt: 'Arts: design thinking, sketching, and visual communication',
        cardBg: 'bg-violet-50/45 border-violet-200',
        topBar: 'bg-[#7C3AED]',
        textAccent: 'text-[#7C3AED]',
      },
      {
        letter: 'M',
        title: 'Mathematics',
        asks: 'Models truth',
        example: 'Algorithms, geometry, cricket analytics, probability.',
        image: KEYNOTE_IMAGES.futureHorizon,
        imageAlt: 'Mathematics: geometry, precision, and analytical trajectories',
        cardBg: 'bg-sky-50/45 border-sky-200',
        topBar: 'bg-[#0284C7]',
        textAccent: 'text-[#0284C7]',
      },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] w-full mx-auto flex flex-col justify-center">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <h1 className="type-display text-[#202124]">
              <WordReveal text="The Five Pillars of STEAM" delay={0.12} />
            </h1>
            <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
              {pillars.map((p, idx) => (
                <button
                  key={p.letter}
                  type="button"
                  onClick={() => setPillarIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    pillarIdx === idx ? `w-7 ${p.topBar}` : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Highlight ${p.title}`}
                />
              ))}
            </div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-5"
            onMouseEnter={() => setPillarsPaused(true)}
            onMouseLeave={() => setPillarsPaused(false)}
          >
            {pillars.map((p, idx) => {
              const isSpotlight = pillarIdx === idx;
              return (
                <StaggerItem
                  key={p.letter}
                  delay={0.18 + idx * 0.14}
                  yOffset={20}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between bg-white transition-all duration-500 ${
                    isSpotlight
                      ? 'border-[#cbd5e1] shadow-[0_18px_40px_rgba(15,23,42,0.09)] -translate-y-1'
                      : 'border-[#e2e8f0] shadow-[0_4px_16px_rgba(15,23,42,0.03)]'
                  }`}
                >
                  <div>
                    <div className={`h-1 w-full ${p.topBar}`} aria-hidden="true" />
                    <div className="p-3 pb-0 h-[clamp(135px,21dvh,225px)] w-full">
                      <KeynoteImage
                        src={p.image}
                        alt={p.imageAlt}
                        className="w-full h-full rounded-xl"
                        imgClassName="border border-[#e2e8f0] rounded-xl box-border"
                      />
                    </div>
                    <div className="p-4 pb-2">
                      <div className={`font-display text-3xl xl:text-4xl font-extrabold tracking-tight mb-1 ${p.textAccent}`}>
                        {p.letter}
                      </div>
                      <h2 className="type-card-title text-[#202124]">
                        {p.title}
                      </h2>
                      <p className={`text-xs font-semibold uppercase tracking-wider mt-1 ${p.textAccent}`}>
                        {p.asks}
                      </p>
                    </div>
                  </div>
                  <p className="type-body px-4 pb-4 pt-2">
                    {p.example}
                  </p>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 5 — WHY IS STEAM IMPORTANT?
  if (slide.id === 5) {
    const skills = [
      { title: 'Critical Thinking', detail: 'Verify evidence before accepting answers and spot hidden assumptions.' },
      { title: 'Creativity', detail: 'Combine unusual ideas to invent original solutions beyond textbook routines.' },
      { title: 'Teamwork', detail: 'Unite builders, coders, designers, and speakers around a shared goal.' },
      { title: 'Communication', detail: 'Present complex prototypes clearly to teachers, judges, and communities.' },
      { title: 'Problem-Solving', detail: 'Break overwhelming real-world problems into calm, testable engineering steps.' },
      { title: 'Innovation', detail: 'Transform classroom curiosity into tangible tools that improve daily life.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h1 className="type-display text-[#202124]">
              <WordReveal text="Skills for a Changing World" delay={0.1} />
            </h1>
            <StaggerItem delay={0.3}>
              <p className="type-body max-w-md">
                Click any capability to spotlight why it matters beyond exams.
              </p>
            </StaggerItem>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((skill, idx) => {
              const active = selectedSkillIdx === idx;
              return (
                <StaggerItem key={skill.title} delay={0.18 + idx * 0.14}>
                  <button
                    type="button"
                    onClick={() => setSelectedSkillIdx(idx)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all ${
                      active
                        ? 'bg-[#202124] text-white border-[#202124] shadow-md'
                        : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0] hover:border-slate-400 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`font-mono-tabular text-xs font-semibold mb-2 ${
                        active ? 'text-[#8AB4F8]' : 'text-[#1A73E8]'
                      }`}
                    >
                      0{idx + 1}
                    </div>
                    <h2
                      className={`type-card-title ${
                        active ? 'text-white' : 'text-[#202124]'
                      }`}
                    >
                      {skill.title}
                    </h2>
                    <p
                      className={`mt-2 leading-[1.55] text-sm md:text-base ${
                        active ? 'text-slate-300' : 'text-[#5F6368]'
                      }`}
                    >
                      {skill.detail}
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 6 — STEAM IN EVERYDAY LIFE
  if (slide.id === 6) {
    const items = [
      { title: 'Smartphones', desc: 'Touch sensors, lithium chemistry, GPS geometry, and clean UI.' },
      { title: 'Cricket', desc: 'Ball aerodynamics, Hawk-Eye 3D trajectories, and strike analytics.' },
      { title: 'Agriculture', desc: 'Soil moisture probes, drip valves, and weather forecasting.' },
      { title: 'Buildings', desc: 'Seismic trusses, load math, and sustainable architecture.' },
      { title: 'Healthcare', desc: 'Medical imaging, diagnostics, and smart patient monitors.' },
      { title: 'Transportation', desc: 'Electric drivetrains, traffic routing, and braking physics.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-5">
              <WordReveal text="STEAM Is Everywhere." delay={0.1} />
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {items.map((item, idx) => (
                <StaggerItem
                  key={item.title}
                  delay={0.2 + idx * 0.12}
                  className="pt-3.5 border-t border-[#DADCE0]"
                >
                  <h2 className="type-card-title text-[#202124]">
                    {item.title}
                  </h2>
                  <p className="type-body mt-1">
                    {item.desc}
                  </p>
                </StaggerItem>
              ))}
            </div>
          </div>

          <StaggerItem delay={0.3} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[320px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <KeynoteImage
                src={KEYNOTE_IMAGES.smartAgriculture}
                alt="Precision agricultural sensor station in green valley terraces"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6">
                <p className="text-sm md:text-base text-white/95 max-w-lg leading-relaxed">
                  From pocket smartphones to precision farming and cricket analytics, every modern system blends all five STEAM pillars.
                </p>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 7 — STEAM IN NEPAL
  if (slide.id === 7) {
    const nepalTopics = [
      { icon: Droplets, title: 'Smart Irrigation', desc: 'Soil-moisture pumps conserving water across Terai farms.' },
      { icon: Waves, title: 'Hydropower', desc: 'Clean turbine engineering harnessing Himalayan rivers.' },
      { icon: Sun, title: 'Solar Energy', desc: 'Reliable microgrids powering rural schools and clinics.' },
      { icon: ShieldAlert, title: 'Flood Warning', desc: 'Ultrasonic river sensors sending early alerts in Kailali.' },
      { icon: Sparkles, title: 'Water Purification', desc: 'Affordable biosand & UV filters for safe drinking water.' },
      { icon: Cpu, title: 'Digital Education', desc: 'Interactive offline & online learning tools across Nepal.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-7 min-h-0 flex flex-col justify-center gap-3.5">
            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F8F9FA] border border-[#DADCE0]">
                <button
                  type="button"
                  onClick={() => setNepalScene('hydro')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    nepalScene === 'hydro'
                      ? 'bg-white text-[#202124] shadow-sm'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  Hydropower &amp; Solar
                </button>
                <button
                  type="button"
                  onClick={() => setNepalScene('agri')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    nepalScene === 'agri'
                      ? 'bg-white text-[#202124] shadow-sm'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  Smart Farming
                </button>
              </div>
            </div>
            <div className="relative w-full h-full min-h-[300px] max-h-[70dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <KeynoteImage
                src={nepalScene === 'hydro' ? KEYNOTE_IMAGES.nepalHydropower : KEYNOTE_IMAGES.smartAgriculture}
                alt="Clean energy and smart agriculture engineering in Nepal"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex items-end p-6">
                <h1 className="font-display font-extrabold tracking-tight text-[clamp(1.75rem,3.3vw,3rem)] text-white leading-tight">
                  STEAM Solving Real Challenges in Nepal
                </h1>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center gap-3.5 min-h-0">
            {nepalTopics.map((topic, idx) => {
              const Icon = topic.icon;
              return (
                <StaggerItem
                  key={topic.title}
                  delay={0.18 + idx * 0.12}
                  className="flex items-start gap-3.5 pt-3 border-t border-[#DADCE0] first:border-t-0 first:pt-0"
                >
                  <Icon className="w-5 h-5 text-[#1A73E8] shrink-0 mt-1" />
                  <div>
                    <h2 className="type-card-title text-[#202124]">
                      {topic.title}
                    </h2>
                    <p className="type-body mt-0.5">
                      {topic.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 8 — WHAT IS PROGRAMMING?
  if (slide.id === 8) {
    const flow = ['IDEA', 'INSTRUCTIONS', 'CODE', 'COMPUTER ACTION', 'RESULT'];
    const isFloodAlert = waterLevel > 2.5;

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto space-y-7">
          <div>
            <h1 className="type-display text-[#202124]">
              <WordReveal text="What Is Programming?" delay={0.1} />
            </h1>
            <StaggerItem delay={0.3}>
              <p className="type-lead mt-2.5 max-w-2xl">
                Turning a clear human idea into unambiguous instructions a machine executes reliably.
              </p>
            </StaggerItem>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5">
            {flow.map((step, idx) => (
              <StaggerItem
                key={step}
                delay={0.22 + idx * 0.16}
                className="relative p-5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] flex flex-col justify-between"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#1A73E8]">
                  Step 0{idx + 1}
                </span>
                <div className="font-display font-bold text-base md:text-lg text-[#202124] mt-2 flex items-center justify-between tracking-tight">
                  <span>{step}</span>
                  {idx < flow.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-400 hidden sm:block" />
                  )}
                </div>
              </StaggerItem>
            ))}
          </div>

          <StaggerItem delay={0.85}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-6 rounded-2xl bg-[#F8F9FA] border border-[#DADCE0] items-center">
              <div className="md:col-span-5 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#202124]">
                  <label htmlFor="river-slider">Test River Sensor Level (meters)</label>
                  <span className="font-mono-tabular text-[#1A73E8] font-bold">
                    {waterLevel.toFixed(1)} m
                  </span>
                </div>
                <input
                  id="river-slider"
                  type="range"
                  min={0.5}
                  max={4.0}
                  step={0.1}
                  value={waterLevel}
                  onChange={(e) => setWaterLevel(parseFloat(e.target.value))}
                  className="w-full accent-[#1A73E8] cursor-pointer"
                />
                <p className="text-xs text-[#5F6368]">
                  Drag slider above 2.5m to see how code reacts automatically.
                </p>
              </div>

              <div className="md:col-span-4 font-mono-tabular text-xs md:text-sm bg-[#202124] rounded-xl p-4 text-slate-100 leading-relaxed">
                <div>
                  <span className="text-sky-400">if</span> (waterLevel &gt;{' '}
                  <span className="text-amber-300">2.5</span>) {'{'}
                </div>
                <div className="pl-4 text-emerald-300">triggerSirenAndSMS();</div>
                <div>{'}'}</div>
              </div>

              <div className="md:col-span-3">
                {isFloodAlert ? (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-center gap-3">
                    <ShieldAlert className="w-6 h-6 text-red-600 shrink-0" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-red-700">
                        Alert Active
                      </div>
                      <div className="text-xs mt-0.5 text-red-800">SMS &amp; Siren Triggered</div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Normal Level
                      </div>
                      <div className="text-xs mt-0.5 text-emerald-800">Monitoring Silently</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 9 — PROGRAMMING LEARNING PATH
  if (slide.id === 9) {
    const tiers = [
      {
        grade: 'Grades 6–7',
        focus: 'Scratch & Block Coding',
        detail: 'Build visual logic with loops, conditions, animations, and interactive stories without syntax errors.',
        outcome: 'First interactive quiz game & science animation.',
      },
      {
        grade: 'Grades 8–9',
        focus: 'HTML, CSS, JavaScript & Basic Electronics',
        detail: 'Design real responsive web pages, program browser interactivity, and wire LEDs & sensors on breadboards.',
        outcome: 'Personal portfolio website & smart LED circuit.',
      },
      {
        grade: 'Grades 10–12',
        focus: 'Python, C/C++, Web Dev, Robotics & AI',
        detail: 'Write algorithms, program Arduino/ESP32 microcontrollers, build full web apps, and explore machine learning.',
        outcome: 'Autonomous rover, IoT monitor, or AI study assistant.',
      },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto">
          <h1 className="type-display text-[#202124] mb-9">
            <WordReveal text="Your Programming Learning Path" delay={0.12} />
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier, idx) => (
              <StaggerItem
                key={tier.grade}
                delay={0.22 + idx * 0.22}
                className="p-7 rounded-2xl bg-[#F8F9FA] border border-[#DADCE0] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-tabular text-xs font-semibold text-[#1A73E8] mb-2">
                    Stage 0{idx + 1} · {tier.grade}
                  </div>
                  <h2 className="type-card-title text-[#202124]">
                    {tier.focus}
                  </h2>
                  <p className="type-body mt-3">
                    {tier.detail}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#DADCE0] text-xs md:text-sm font-semibold text-[#202124]">
                  Outcome: {tier.outcome}
                </div>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 10 — WHAT CAN STUDENTS BUILD?
  if (slide.id === 10) {
    const creations = [
      { name: 'Websites', desc: 'School portals, club showcases, and community notices.' },
      { name: 'Applications', desc: 'Study planners, attendance tools, and flashcards.' },
      { name: 'Calculators', desc: 'Physics formulas, stoichiometry, and grade trackers.' },
      { name: 'Games', desc: 'Nepali language puzzles and math arcade challenges.' },
      { name: 'School Systems', desc: 'Digital library catalogs and science lab inventory.' },
      { name: 'AI Chatbots', desc: 'Bilingual study helpers answering syllabus questions.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-7">
              <WordReveal text="What Can Students Build?" delay={0.1} />
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {creations.map((c, idx) => (
                <StaggerItem
                  key={c.name}
                  delay={0.2 + idx * 0.12}
                  className="pt-3.5 border-t border-[#DADCE0]"
                >
                  <h2 className="type-card-title text-[#202124]">
                    {c.name}
                  </h2>
                  <p className="type-body mt-1">
                    {c.desc}
                  </p>
                </StaggerItem>
              ))}
            </div>
          </div>

          <StaggerItem delay={0.32} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="w-full h-full min-h-[320px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <KeynoteImage
                src={KEYNOTE_IMAGES.openingRobotics}
                alt="Students testing software and robotics hardware together"
                className="w-full h-full"
              />
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 11 — ROBOTICS AND ELECTRONICS
  if (slide.id === 11) {
    const hardware = [
      { part: 'Sensors', desc: 'Ultrasonic eyes, moisture probes, infrared & temperature detectors.' },
      { part: 'Microcontrollers & Arduino', desc: 'Compact programmable brains reading signals in milliseconds.' },
      { part: 'Motors & Actuators', desc: 'Precision servos and DC motors turning code into physical movement.' },
      { part: 'Obstacle-Avoiding Robots', desc: 'Autonomous rovers measuring distance and steering safely.' },
      { part: 'Smart Dustbins', desc: 'Touchless automated lids triggered cleanly by hand proximity.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-6">
              <WordReveal text="Robotics & Electronics" delay={0.1} />
            </h1>
            <div className="space-y-3.5">
              {hardware.map((h, idx) => (
                <StaggerItem
                  key={h.part}
                  delay={0.2 + idx * 0.14}
                  className="pt-3 border-t border-[#DADCE0] first:border-t-0 first:pt-0"
                >
                  <h2 className="type-card-title text-[#202124]">{h.part}</h2>
                  <p className="type-body mt-0.5">{h.desc}</p>
                </StaggerItem>
              ))}
            </div>
          </div>

          <StaggerItem delay={0.28} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[320px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <KeynoteImage
                src={KEYNOTE_IMAGES.arduinoLab}
                alt={slide.imageAlt || 'Arduino Uno with ultrasonic sensor and servo motor'}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6">
                <p className="text-sm md:text-base text-white/95 font-medium">
                  Arduino Uno · HC-SR04 Ultrasonic Sensor · Servo Gear Actuator
                </p>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 12 — ENGINEERING DESIGN PROCESS
  if (slide.id === 12) {
    const steps = [
      {
        name: 'Problem',
        desc: 'Define exactly who faces the challenge and what constraints matter (cost, safety, materials).',
        example: 'Identify why school overhead water tanks overflow and waste electricity daily.',
        icon: Target,
        barBg: 'bg-[#059669]',
        textColor: 'text-[#059669]',
        iconBox: 'bg-emerald-50 text-[#059669] border-emerald-200',
        activeBorder: 'border-emerald-300',
      },
      {
        name: 'Imagine',
        desc: 'Brainstorm multiple bold, creative possibilities before picking a single route.',
        example: 'Compare float switches, ultrasonic depth sensors, and timed auto-cutoff relays.',
        icon: Lightbulb,
        barBg: 'bg-[#7C3AED]',
        textColor: 'text-[#7C3AED]',
        iconBox: 'bg-violet-50 text-[#7C3AED] border-violet-200',
        activeBorder: 'border-violet-300',
      },
      {
        name: 'Plan',
        desc: 'Draw labeled sketches, choose components, and divide team responsibilities.',
        example: 'Map Arduino pinouts, calculate NPR budget, and assign wiring & coding roles.',
        icon: Compass,
        barBg: 'bg-[#0284C7]',
        textColor: 'text-[#0284C7]',
        iconBox: 'bg-sky-50 text-[#0284C7] border-sky-200',
        activeBorder: 'border-sky-300',
      },
      {
        name: 'Build',
        desc: 'Assemble a quick working prototype to test core ideas in the real world.',
        example: 'Wire the HC-SR04 sensor and relay module cleanly on a test breadboard.',
        icon: Wrench,
        barBg: 'bg-[#1A73E8]',
        textColor: 'text-[#1A73E8]',
        iconBox: 'bg-blue-50 text-[#1A73E8] border-blue-200',
        activeBorder: 'border-blue-300',
      },
      {
        name: 'Test',
        desc: 'Measure performance honestly under real conditions and record what fails.',
        example: 'Run 10 water-fill trials, log false triggers, and measure cutoff response time.',
        icon: FlaskConical,
        barBg: 'bg-[#D97706]',
        textColor: 'text-[#D97706]',
        iconBox: 'bg-amber-50 text-[#D97706] border-amber-200',
        activeBorder: 'border-amber-300',
      },
      {
        name: 'Improve',
        desc: 'Refine weak joints, fix bugs, and iterate calmly until reliable.',
        example: 'Add waterproof sensor housing and debounce code so splashes never trip alarms.',
        icon: Sparkles,
        barBg: 'bg-[#E11D48]',
        textColor: 'text-[#E11D48]',
        iconBox: 'bg-rose-50 text-[#E11D48] border-rose-200',
        activeBorder: 'border-rose-300',
      },
      {
        name: 'Share',
        desc: 'Present your design clearly so others can use, critique, and scale your work.',
        example: 'Demonstrate live at Durgalaxmi Science Exhibition and open-source the guide.',
        icon: Share2,
        barBg: 'bg-[#0D9488]',
        textColor: 'text-[#0D9488]',
        iconBox: 'bg-teal-50 text-[#0D9488] border-teal-200',
        activeBorder: 'border-teal-300',
      },
    ];
    const currentStep = steps[edpStep];
    const CurrentIcon = currentStep.icon;

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="type-display text-[#202124]">
                <WordReveal text="The Engineering Design Process" delay={0.1} />
              </h1>
              <p className="type-body mt-1.5 text-[#5F6368] max-w-2xl">
                An iterative seven-stage loop turning classroom curiosity into reliable real-world solutions.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3 font-mono-tabular text-xs font-semibold text-[#5F6368]">
              <span>STAGE</span>
              <span className={`text-sm font-bold ${currentStep.textColor}`}>
                0{edpStep + 1}
              </span>
              <span className="text-slate-300">/</span>
              <span>07</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isActive = edpStep === idx;
              return (
                <StaggerItem key={s.name} delay={0.16 + idx * 0.07}>
                  <button
                    type="button"
                    onClick={() => setEdpStep(idx)}
                    className={`w-full h-full rounded-2xl border bg-white text-left overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? `${s.activeBorder} shadow-[0_14px_30px_rgba(15,23,42,0.08)] -translate-y-1`
                        : 'border-[#e2e8f0] shadow-[0_2px_10px_rgba(15,23,42,0.02)] hover:border-slate-300 hover:shadow-[0_8px_20px_rgba(15,23,42,0.05)]'
                    }`}
                  >
                    <div
                      className={`h-1 w-full transition-colors duration-300 ${
                        isActive ? s.barBg : 'bg-slate-200/80'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="p-3.5 md:p-4 flex flex-col justify-between flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono-tabular text-xs font-bold ${
                            isActive ? s.textColor : 'text-[#5F6368]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${
                            isActive
                              ? s.iconBox
                              : 'bg-[#F8F9FA] text-[#5F6368] border-[#e2e8f0]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <div className="font-display font-bold text-base md:text-[17px] text-[#202124] mt-3 tracking-tight">
                        {s.name}
                      </div>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </div>

          <StaggerItem delay={0.58}>
            <div className="rounded-2xl bg-white border border-[#e2e8f0] shadow-[0_18px_48px_rgba(15,23,42,0.07)] overflow-hidden">
              <div className="h-1 w-full bg-slate-100" aria-hidden="true">
                <motion.div
                  className={`h-full ${currentStep.barBg}`}
                  initial={false}
                  animate={{ width: `${((edpStep + 1) / steps.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <div className="p-6 md:p-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentStep.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
                  >
                    <div className="lg:col-span-7 space-y-2.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${currentStep.iconBox}`}
                        >
                          <CurrentIcon className="w-4 h-4" />
                        </span>
                        <span
                          className={`font-mono-tabular text-xs font-semibold uppercase tracking-wider ${currentStep.textColor}`}
                        >
                          Stage 0{edpStep + 1} of 07 · Engineering Loop
                        </span>
                      </div>

                      <h2 className="type-title text-[#202124] pt-0.5">
                        {currentStep.name}
                      </h2>

                      <p className="type-lead max-w-2xl text-[#3C4043]">
                        {currentStep.desc}
                      </p>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                      <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#e2e8f0]">
                        <div className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                          In Practice · School Lab
                        </div>
                        <p className="text-sm text-[#202124] leading-relaxed mt-1">
                          {currentStep.example}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          {steps.map((st, idx) => (
                            <button
                              key={st.name}
                              type="button"
                              onClick={() => setEdpStep(idx)}
                              aria-label={`Jump to ${st.name}`}
                              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                edpStep === idx
                                  ? `w-6 ${st.barBg}`
                                  : 'w-2 bg-slate-200 hover:bg-slate-300'
                              }`}
                            />
                          ))}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEdpStep((s) => (s - 1 + steps.length) % steps.length)}
                            aria-label="Previous Stage"
                            className="p-2.5 rounded-xl border border-[#e2e8f0] bg-white hover:bg-[#F8F9FA] text-[#202124] transition-colors cursor-pointer"
                          >
                            <ArrowLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEdpStep((s) => (s + 1) % steps.length)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#202124] hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap transition-colors shadow-sm cursor-pointer"
                          >
                            <span>Next Stage</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 13 — MATHEMATICS BEYOND NUMBERS
  if (slide.id === 13) {
    const domains = [
      { id: 'cricket' as const, label: 'Cricket Statistics', detail: 'Strike rates, projected scores, and ball-tracking 3D geometry.' },
      { id: 'architecture' as const, label: 'Architecture', detail: 'Triangular load trusses, symmetry, and Golden Ratio proportions.' },
      { id: 'ai' as const, label: 'Artificial Intelligence', detail: 'Probability distributions, vectors, and gradient optimization.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center h-full min-h-0">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="type-title text-[#202124]">
              <WordReveal text="Mathematics Beyond Numbers" delay={0.1} />
            </h1>
            <p className="type-lead max-w-xl">
              Math powers cricket analytics, earthquake-safe architecture, AI models, finance, science, and engineering.
            </p>

            <div className="space-y-2.5">
              {domains.map((d, idx) => (
                <StaggerItem key={d.id} delay={0.2 + idx * 0.14}>
                  <button
                    type="button"
                    onClick={() => setMathLens(d.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      mathLens === d.id
                        ? 'bg-[#202124] border-[#202124] text-white shadow-sm'
                        : 'bg-[#F8F9FA] border-[#DADCE0] text-[#202124] hover:border-slate-400 hover:bg-white'
                    }`}
                  >
                    <div className="font-display font-bold text-base md:text-lg">{d.label}</div>
                    <div
                      className={`text-xs md:text-sm mt-1 ${
                        mathLens === d.id ? 'text-slate-300' : 'text-[#5F6368]'
                      }`}
                    >
                      {d.detail}
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </div>
            <div className="text-xs text-[#5F6368]">
              Also essential in: Finance · Physics &amp; Chemistry · Civil &amp; Software Engineering
            </div>
          </div>

          <StaggerItem delay={0.32} className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-2xl h-[clamp(280px,52dvh,540px)] rounded-2xl bg-[#F8F9FA] border border-[#DADCE0] p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono-tabular text-[#5F6368]">
                <span className="font-semibold text-[#202124]">
                  {mathLens === 'cricket'
                    ? 'T20 Run-Rate & Win Curve'
                    : mathLens === 'architecture'
                    ? 'Bridge Truss Load Geometry'
                    : 'Neural Decision Boundary'}
                </span>
                <span className="text-[#1A73E8] font-semibold">Interactive Model</span>
              </div>

              <svg viewBox="0 0 360 220" className="w-full h-full my-2" aria-hidden="true">
                <g stroke="rgba(32,33,36,0.1)" strokeWidth="1">
                  <line x1="30" y1="30" x2="30" y2="190" />
                  <line x1="30" y1="190" x2="340" y2="190" />
                  <line x1="30" y1="110" x2="340" y2="110" strokeDasharray="4 4" />
                  <line x1="185" y1="30" x2="185" y2="190" strokeDasharray="4 4" />
                </g>

                {mathLens === 'cricket' && (
                  <g>
                    <path
                      d="M30 175 C90 165, 130 135, 185 112 C240 88, 285 65, 330 42"
                      fill="none"
                      stroke="#1A73E8"
                      strokeWidth="3.5"
                    />
                    <path
                      d="M30 182 C95 175, 150 160, 210 140 C260 124, 300 105, 330 92"
                      fill="none"
                      stroke="#5F6368"
                      strokeWidth="2.5"
                      strokeDasharray="5 4"
                    />
                    <circle cx="185" cy="112" r="5" fill="#1A73E8" />
                    <circle cx="330" cy="42" r="5" fill="#1A73E8" />
                  </g>
                )}

                {mathLens === 'architecture' && (
                  <g stroke="#1A73E8" strokeWidth="2.5" fill="none">
                    <polygon points="45,175 115,65 185,175" />
                    <polygon points="115,65 185,175 255,65" />
                    <polygon points="185,175 255,65 325,175" />
                    <line x1="45" y1="175" x2="325" y2="175" stroke="#202124" strokeWidth="3" />
                    <circle cx="115" cy="65" r="4.5" fill="#EA8600" stroke="none" />
                    <circle cx="255" cy="65" r="4.5" fill="#EA8600" stroke="none" />
                  </g>
                )}

                {mathLens === 'ai' && (
                  <g>
                    <g stroke="rgba(26,115,232,0.38)" strokeWidth="1.5">
                      <line x1="80" y1="60" x2="180" y2="50" />
                      <line x1="80" y1="60" x2="180" y2="110" />
                      <line x1="80" y1="60" x2="180" y2="170" />
                      <line x1="80" y1="150" x2="180" y2="50" />
                      <line x1="80" y1="150" x2="180" y2="110" />
                      <line x1="80" y1="150" x2="180" y2="170" />
                      <line x1="180" y1="50" x2="290" y2="110" />
                      <line x1="180" y1="110" x2="290" y2="110" />
                      <line x1="180" y1="170" x2="290" y2="110" />
                    </g>
                    <circle cx="80" cy="60" r="10" fill="#1A73E8" />
                    <circle cx="80" cy="150" r="10" fill="#1A73E8" />
                    <circle cx="180" cy="50" r="10" fill="#4F46E5" />
                    <circle cx="180" cy="110" r="10" fill="#4F46E5" />
                    <circle cx="180" cy="170" r="10" fill="#4F46E5" />
                    <circle cx="290" cy="110" r="12" fill="#188038" />
                  </g>
                )}
              </svg>

              <div className="text-xs md:text-sm text-[#5F6368]">
                {mathLens === 'cricket'
                  ? 'Exponential acceleration vs required run rate across 20 overs.'
                  : mathLens === 'architecture'
                  ? 'Triangulated force distribution prevents structural collapse.'
                  : 'Weighted linear combinations predicting real-world outcomes.'}
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 14 — THE IMPORTANCE OF ARTS
  if (slide.id === 14) {
    const artPillars = [
      { title: 'Creativity', desc: 'Asking unexpected questions engineers miss.' },
      { title: 'Graphic Design', desc: 'Typography, clarity, and visual hierarchy.' },
      { title: 'UI / UX Design', desc: 'Making complex tools effortless for everyone.' },
      { title: 'Storytelling', desc: 'Helping communities trust and adopt innovation.' },
      { title: 'Product Design', desc: 'Balancing beauty, comfort, and durability.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <StaggerItem delay={0.2} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="w-full h-full min-h-[320px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <KeynoteImage
                src={KEYNOTE_IMAGES.designStudio}
                alt={slide.imageAlt || 'Students sketching product designs and UI'}
                className="w-full h-full"
              />
            </div>
          </StaggerItem>

          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124]">
              <WordReveal text="Engineering makes it work. Arts makes people love it." delay={0.1} />
            </h1>
            <div className="mt-7 space-y-3.5">
              {artPillars.map((item, idx) => (
                <StaggerItem
                  key={item.title}
                  delay={0.26 + idx * 0.12}
                  className="pt-3 border-t border-[#DADCE0] first:border-t-0 first:pt-0 flex flex-wrap items-baseline gap-x-2"
                >
                  <span className="font-display font-bold text-base md:text-lg text-[#202124]">
                    {item.title}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">—</span>
                  <span className="type-body">{item.desc}</span>
                </StaggerItem>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 15 — PRACTICAL STEAM PROJECTS
  if (slide.id === 15) {
    const catalog = {
      beginner: [
        {
          title: 'Solar Box Cooker',
          detail: 'Reflective foil + insulation trapping solar thermal energy for clean cooking.',
          image: KEYNOTE_IMAGES.nepalHydropower,
          imageAlt: 'Clean solar energy arrays harnessing sunlight for practical power',
          accentClass: 'text-[#D97706]',
        },
        {
          title: 'Multi-Layer Water Filter',
          detail: 'Gravel, sand, and activated charcoal demonstrating clean filtration.',
          image: KEYNOTE_IMAGES.smartAgriculture,
          imageAlt: 'Clean water and agricultural environmental testing',
          accentClass: 'text-[#059669]',
        },
        {
          title: 'Scratch Science Quiz',
          detail: 'Interactive block-coded quiz helping classmates revise physics and biology.',
          image: KEYNOTE_IMAGES.designStudio,
          imageAlt: 'Students designing interactive educational apps in a design studio',
          accentClass: 'text-[#7C3AED]',
        },
      ],
      intermediate: [
        {
          title: 'Touchless Smart Dustbin',
          detail: 'Arduino + ultrasonic distance sensor + servo lid for school hygiene.',
          image: KEYNOTE_IMAGES.arduinoLab,
          imageAlt: 'Arduino microcontroller, ultrasonic sensors, and electronics prototype',
          accentClass: 'text-[#1A73E8]',
        },
        {
          title: 'Soil Moisture Alert',
          detail: 'Analog probe measuring crop dryness and signaling when irrigation is needed.',
          image: KEYNOTE_IMAGES.smartAgriculture,
          imageAlt: 'Smart irrigation sensor monitoring soil hydration in greenery',
          accentClass: 'text-[#059669]',
        },
        {
          title: 'School Club Website',
          detail: 'Responsive HTML, CSS & JavaScript site publishing student experiments.',
          image: KEYNOTE_IMAGES.designStudio,
          imageAlt: 'Students sketching and coding a responsive website interface',
          accentClass: 'text-[#7C3AED]',
        },
      ],
      advanced: [
        {
          title: 'Obstacle-Avoiding Rover',
          detail: 'Autonomous motorized robot scanning pathways in real time.',
          image: KEYNOTE_IMAGES.openingRobotics,
          imageAlt: 'Autonomous robotic rover hardware prototype',
          accentClass: 'text-[#1A73E8]',
        },
        {
          title: 'Flood Early-Warning Node',
          detail: 'Solar-powered river gauge triggering threshold alarms for communities.',
          image: KEYNOTE_IMAGES.nepalHydropower,
          imageAlt: 'River hydropower and flood gauge monitoring infrastructure in Nepal',
          accentClass: 'text-[#D97706]',
        },
        {
          title: 'Bilingual AI Study Helper',
          detail: 'Web app assisting Grades 6–12 students with concept explanations.',
          image: KEYNOTE_IMAGES.futureHorizon,
          imageAlt: 'Modern analytical learning horizon for digital study tools',
          accentClass: 'text-[#0284C7]',
        },
      ],
    };
    const activeProjects = catalog[projectTier];

    return (
      <div className={wrapperClass}>
        <div
          className="max-w-[1680px] w-full mx-auto space-y-5"
          onMouseEnter={() => setProjectsPaused(true)}
          onMouseLeave={() => setProjectsPaused(false)}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="type-display text-[#202124]">
                <WordReveal text="Practical STEAM Projects" delay={0.1} />
              </h1>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F8F9FA] border border-[#e2e8f0]">
                {(['beginner', 'intermediate', 'advanced'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setProjectTier(tier)}
                    className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg capitalize transition-colors whitespace-nowrap cursor-pointer ${
                      projectTier === tier
                        ? 'bg-white text-[#202124] shadow-sm'
                        : 'text-[#5F6368] hover:text-[#202124]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
              <div className="w-full h-0.5 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  key={`${projectTier}-${projectsPaused ? 'paused' : 'run'}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: projectsPaused ? 0 : 1 }}
                  transition={{ duration: 5, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full bg-[#1A73E8]"
                />
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={projectTier}
              initial={{ opacity: 0, x: 42 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -42 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {activeProjects.map((proj, idx) => (
                <div
                  key={proj.title}
                  className="rounded-2xl bg-white border border-[#e2e8f0] shadow-[0_10px_30px_rgba(15,23,42,0.05)] hover:shadow-[0_16px_40px_rgba(15,23,42,0.09)] transition-shadow overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3 pb-0 h-[clamp(155px,24dvh,255px)] w-full">
                      <KeynoteImage
                        src={proj.image}
                        alt={proj.imageAlt}
                        className="w-full h-full rounded-xl"
                        imgClassName="border border-[#e2e8f0] rounded-xl box-border"
                      />
                    </div>
                    <div className="p-5 pb-3">
                      <span className={`font-mono-tabular text-xs font-semibold uppercase tracking-wider ${proj.accentClass}`}>
                        {projectTier} · 0{idx + 1}
                      </span>
                      <h2 className="type-card-title text-[#202124] mt-1.5">
                        {proj.title}
                      </h2>
                      <p className="type-body mt-2">
                        {proj.detail}
                      </p>
                    </div>
                  </div>
                  <div className="mx-5 mb-4 pt-3 border-t border-[#e2e8f0] flex items-center justify-between text-xs font-medium text-[#5F6368]">
                    <span>Durgalaxmi Science Exhibition</span>
                    <span className={`font-semibold ${proj.accentClass}`}>Prototype Ready</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // SLIDE 16 — STEAM AND ENTREPRENEURSHIP
  if (slide.id === 16) {
    const stages = [
      { title: 'Problem', desc: 'Spot an urgent everyday need in your community.' },
      { title: 'Idea', desc: 'Design an affordable, practical solution.' },
      { title: 'Prototype', desc: 'Build the fastest testable version.' },
      { title: 'Feedback', desc: 'Listen carefully as real users test it.' },
      { title: 'Improvement', desc: 'Fix flaws and lower production cost.' },
      { title: 'Product', desc: 'Package it reliably for wider adoption.' },
      { title: 'Impact', desc: 'Create value, jobs, and lasting change.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto space-y-8">
          <div>
            <h1 className="type-display text-[#202124]">
              <WordReveal text="From Prototype to Community Impact" delay={0.1} />
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stages.map((st, idx) => (
              <StaggerItem
                key={st.title}
                delay={0.14 + idx * 0.12}
                className={`p-5 rounded-xl border ${
                  idx === stages.length - 1
                    ? 'bg-[#202124] text-white border-[#202124] sm:col-span-2 lg:col-span-2'
                    : 'bg-[#F8F9FA] text-[#202124] border-[#DADCE0]'
                }`}
              >
                <div
                  className={`font-mono-tabular text-xs font-semibold ${
                    idx === stages.length - 1 ? 'text-[#8AB4F8]' : 'text-[#1A73E8]'
                  }`}
                >
                  0{idx + 1}
                </div>
                <h2
                  className={`type-card-title mt-1 ${
                    idx === stages.length - 1 ? 'text-white' : 'text-[#202124]'
                  }`}
                >
                  {st.title}
                </h2>
                <p
                  className={`mt-1.5 leading-[1.55] text-sm md:text-base ${
                    idx === stages.length - 1 ? 'text-slate-300' : 'text-[#5F6368]'
                  }`}
                >
                  {st.desc}
                </p>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 17 — THE FUTURE OF STEAM
  if (slide.id === 17) {
    const horizons = [
      { title: 'Artificial Intelligence', desc: 'Smart assistants in healthcare, agriculture, and personalized education.' },
      { title: 'Autonomous Robotics', desc: 'Precision machines assisting rescue, manufacturing, and energy grids.' },
      { title: 'Data Science', desc: 'Extracting clear insights from climate, water, and economic signals.' },
      { title: 'Software Engineering', desc: 'Building digital infrastructure connecting towns across Nepal globally.' },
      { title: 'Scientific Research', desc: 'Clean battery materials, biotechnology, and space observation.' },
      { title: 'Entrepreneurship', desc: 'Youth-founded ventures solving local challenges at national scale.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto space-y-7">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                    <h1 className="type-display text-[#202124]">
                  <WordReveal text="The Future Belongs to Builders" delay={0.1} />
                </h1>
              </div>
              <p className="type-body max-w-sm">
                Six frontiers where Grades 6–12 students in Nepal can lead globally.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
            {horizons.map((h, idx) => (
              <StaggerItem
                key={h.title}
                delay={0.18 + idx * 0.12}
                className="pt-4 border-t border-[#DADCE0]"
              >
                <div className="font-mono-tabular text-xs font-semibold text-[#1A73E8] mb-1.5">
                  0{idx + 1}
                </div>
                <h2 className="type-card-title text-[#202124]">
                  {h.title}
                </h2>
                <p className="type-body mt-1.5">{h.desc}</p>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 18 — INTERACTIVE STUDENT CHALLENGE
  if (slide.id === 18) {
    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
                <h1 className="type-title text-[#202124]">
                <WordReveal text="Challenge: Stop Water Wastage at School" delay={0.1} />
              </h1>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8F9FA] border border-[#DADCE0]">
              <span className="font-mono-tabular text-lg font-bold text-[#1A73E8] w-10">
                {timerSeconds}s
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#202124] text-white text-xs font-medium"
              >
                <Play className="w-3.5 h-3.5" />
                {timerRunning ? 'Pause' : 'Start 60s'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(60);
                }}
                className="p-1.5 rounded-lg text-[#5F6368] hover:text-[#202124] hover:bg-slate-200/70"
                aria-label="Reset brainstorm timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <StaggerItem delay={0.2} className="p-6 rounded-2xl bg-[#F8F9FA] border border-[#DADCE0]">
              <div className="flex items-center gap-2 text-[#1A73E8] font-semibold text-xs uppercase tracking-wider mb-2">
                <Droplets className="w-4 h-4" />
                <span>01. The Problem</span>
              </div>
              <p className="type-body">
                Overhead tanks overflow when pumps stay on too long, and taps are accidentally left dripping between classes.
              </p>
            </StaggerItem>

            <StaggerItem
              delay={0.35}
              className={`p-6 rounded-2xl border transition-all ${
                challengeStage >= 2
                  ? 'bg-white border-[#1A73E8] shadow-sm'
                  : 'bg-[#F8F9FA] border-[#DADCE0] opacity-60'
              }`}
            >
              <div className="flex items-center gap-2 text-amber-700 font-semibold text-xs uppercase tracking-wider mb-2">
                <Lightbulb className="w-4 h-4" />
                <span>02. Student Brainstorm</span>
              </div>
              {challengeStage >= 2 ? (
                <p className="type-body">
                  What sensor detects tank fullness? How can we shut off water automatically without wasting electricity?
                </p>
              ) : (
                <p className="text-sm text-[#5F6368]">Click below to reveal brainstorming clues.</p>
              )}
            </StaggerItem>

            <StaggerItem
              delay={0.5}
              className={`p-6 rounded-2xl border transition-all ${
                challengeStage >= 3
                  ? 'bg-[#202124] text-white border-[#202124] shadow-md'
                  : 'bg-[#F8F9FA] border-[#DADCE0] opacity-60'
              }`}
            >
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider mb-2">
                <Wrench className="w-4 h-4" />
                <span>03. STEAM Blueprint</span>
              </div>
              {challengeStage >= 3 ? (
                <p className="text-sm md:text-base text-slate-200 leading-[1.6]">
                  Mount an ultrasonic sensor inside the tank connected to an Arduino relay that turns off the pump at 95% full, plus IR auto-shutoff sink valves.
                </p>
              ) : (
                <p className="text-sm text-[#5F6368]">Reveal after students share their ideas.</p>
              )}
            </StaggerItem>
          </div>

          <div className="flex items-center gap-3">
            {challengeStage < 3 ? (
              <button
                type="button"
                onClick={() => setChallengeStage((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : 3))}
                className="px-5 py-2.5 rounded-lg bg-[#1A73E8] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                {challengeStage === 1 ? 'Reveal Brainstorm Clues' : 'Reveal Example STEAM Solution'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setChallengeStage(1)}
                className="px-5 py-2.5 rounded-lg bg-[#F8F9FA] hover:bg-slate-200 text-[#202124] border border-[#DADCE0] text-sm font-medium transition-colors"
              >
                Reset Challenge Reveal
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 19 — OUR STEAM VISION
  if (slide.id === 19) {
    const values = [
      { title: 'Learning by Doing', desc: 'Hands-on labs and builds over passive memorization.' },
      { title: 'Teamwork Across Grades', desc: 'Grades 6–12 mentoring and collaborating together.' },
      { title: 'Fearless Experimentation', desc: 'Treating failed prototypes as stepping stones.' },
      { title: 'Practical Innovation', desc: 'Designing affordable solutions for real needs.' },
      { title: 'Community Impact', desc: 'Serving Durgalaxmi Model Secondary School and Attariya.' },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-6">
              <WordReveal text="Our STEAM Club Vision" delay={0.1} />
            </h1>
            <div className="space-y-3.5">
              {values.map((v, idx) => (
                <StaggerItem
                  key={v.title}
                  delay={0.18 + idx * 0.12}
                  className="pt-3 border-t border-[#DADCE0] first:border-t-0 first:pt-0"
                >
                  <h2 className="type-card-title text-[#202124]">{v.title}</h2>
                  <p className="type-body mt-0.5">{v.desc}</p>
                </StaggerItem>
              ))}
            </div>
          </div>

          <StaggerItem delay={0.28} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[320px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <KeynoteImage
                src={KEYNOTE_IMAGES.openingRobotics}
                alt="Durgalaxmi STEAM Club students collaborating on a prototype"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6">
                <div className="text-sm md:text-base text-white/95 font-medium">
                  Durgalaxmi Model Secondary School · Attariya, Kailali, Nepal
                </div>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 20 — CLOSING
  return (
    <div className={wrapperClass}>
      <div className="max-w-[1680px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <StaggerItem delay={0.1}>
            <p className="font-display font-bold tracking-[-0.03em] text-[clamp(1.6rem,1rem+1.8vw,3rem)] text-[#5F6368]">
              DON&apos;T JUST IMAGINE THE FUTURE.
            </p>
          </StaggerItem>

          <h1 className="type-hero bg-gradient-to-r from-[#202124] via-[#1A73E8] to-[#4F46E5] bg-clip-text text-transparent animate-gradient-text">
            <CharReveal text="BUILD IT." delay={0.34} charDelay={0.038} />
          </h1>

          <StaggerItem delay={0.82}>
            <p className="font-display font-bold tracking-[0.2em] text-lg md:text-2xl text-[#202124] pt-2">
              THANK YOU.
            </p>
          </StaggerItem>

          <StaggerItem delay={1.0}>
            <div className="pt-5 border-t border-[#DADCE0] text-xs md:text-sm text-[#5F6368]">
              <span className="font-semibold text-[#202124]">Ishwar Pujara</span> · STEAM Club Secretary · Durgalaxmi Model Secondary School, Attariya, Nepal
            </div>
          </StaggerItem>
        </div>

        <div className="hidden sm:grid lg:col-span-6 grid-cols-2 gap-4 items-stretch">
          <StaggerItem
            delay={0.28}
            className="col-span-2 h-[clamp(215px,35dvh,400px)] w-full rounded-2xl overflow-hidden border border-[#e2e8f0] shadow-[0_20px_50px_rgba(15,23,42,0.08)] bg-white p-1.5"
          >
            <KeynoteImage
              src={KEYNOTE_IMAGES.closingBuilders}
              alt={slide.imageAlt || 'Students testing a solar rover against golden Himalayan peaks at dawn'}
              className="w-full h-full rounded-xl"
              imgClassName="rounded-xl"
              priority
            />
          </StaggerItem>
          <StaggerItem
            delay={0.44}
            className="h-[clamp(135px,22dvh,250px)] w-full rounded-2xl overflow-hidden border border-[#e2e8f0] shadow-[0_12px_32px_rgba(15,23,42,0.06)] bg-white p-1.5"
          >
            <KeynoteImage
              src={KEYNOTE_IMAGES.closingCircuitCraft}
              alt="Precision microcontroller board, gears, and miniature solar lamp prototype"
              className="w-full h-full rounded-xl"
              imgClassName="rounded-xl"
              priority
            />
          </StaggerItem>
          <StaggerItem
            delay={0.58}
            className="h-[clamp(135px,22dvh,250px)] w-full rounded-2xl overflow-hidden border border-[#e2e8f0] shadow-[0_12px_32px_rgba(15,23,42,0.06)] bg-white p-1.5"
          >
            <KeynoteImage
              src={KEYNOTE_IMAGES.closingDesignTable}
              alt="Students sketching UI wireframes beside electronics and 3D-printed bridge parts"
              className="w-full h-full rounded-xl"
              imgClassName="rounded-xl"
              priority
            />
          </StaggerItem>
        </div>
      </div>
    </div>
  );
};
