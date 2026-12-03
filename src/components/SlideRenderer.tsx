import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Droplets,
  MapPin,
  ShieldAlert,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react';
import { KEYNOTE_IMAGES, SlideMeta } from '../data/slidesData';
import { CompanyBrandId, CompanyBrandLogo } from './CompanyBrandLogo';
import { CharReveal, KeynoteImage, StaggerItem, WordReveal } from './KeynoteMotion';

interface SlideRendererProps {
  slide: SlideMeta;
  compact?: boolean;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, compact = false }) => {
  const [steamLetterIdx, setSteamLetterIdx] = useState(0);
  const [selectedSkillIdx, setSelectedSkillIdx] = useState(0);
  const [slide5Idx, setSlide5Idx] = useState(0);
  const [slide6Idx, setSlide6Idx] = useState(0);
  const [slide17Idx, setSlide17Idx] = useState(0);
  const [slide18Idx, setSlide18Idx] = useState(0);
  const [slide19Idx, setSlide19Idx] = useState(0);
  const [waterLevel, setWaterLevel] = useState(1.8);
  const [selectedYcCompany, setSelectedYcCompany] = useState<'stripe' | 'airbnb' | 'dropbox' | null>(null);
  const [projectTier, setProjectTier] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [projectsPaused, setProjectsPaused] = useState(false);
  const [pillarIdx, setPillarIdx] = useState(0);
  const [pillarsPaused, setPillarsPaused] = useState(false);
  const [showPromptHint, setShowPromptHint] = useState(false);
  const [heroImgIdx, setHeroImgIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [codeLang, setCodeLang] = useState<'python' | 'javascript' | 'cpp'>('python');
  const prefersReducedMotion = useReducedMotion();

  // Reset Slide 1 hero showcase to the primary STEAM graphic whenever Slide 1 opens
  useEffect(() => {
    if (slide.id === 1) {
      setHeroImgIdx(0);
    }
  }, [slide.id]);

  // Smoothly cycle Slide 1 images (new STEAM image first, then keynote scenes)
  useEffect(() => {
    if (slide.id !== 1 || heroPaused || compact || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setHeroImgIdx((prev) => (prev + 1) % 5);
    }, 5000);
    return () => window.clearInterval(id);
  }, [slide.id, heroPaused, compact, prefersReducedMotion]);

  // Auto-advance active spotlight on Slide 3 (Five Pillars) every 5 seconds
  useEffect(() => {
    if (slide.id !== 3 || pillarsPaused || compact) return;
    const id = window.setInterval(() => {
      setPillarIdx((prev) => (prev + 1) % 5);
    }, 5000);
    return () => window.clearInterval(id);
  }, [slide.id, pillarsPaused, compact]);

  // Auto-slide product cards on Slide 20 (Practical STEAM Projects) every 5 seconds
  useEffect(() => {
    if (slide.id !== 20 || projectsPaused || compact) return;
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
    : 'px-[clamp(1.75rem,5vw,5.5rem)] pt-[clamp(1.25rem,2.8dvh,2.5rem)] pb-[clamp(4.5rem,8dvh,5.5rem)]';

  const wrapperClass = `relative w-full h-full overflow-y-auto lg:overflow-hidden flex flex-col justify-center bg-white text-[#202124] ${pad}`;

  // SLIDE 1 — OPENING (SIMPLE & SMOOTH)
  if (slide.id === 1) {
    const steamLetters = [
      { char: 'S', label: 'Science', color: 'text-[#059669]', cardClass: 'bg-emerald-50/75 text-[#059669]' },
      { char: 'T', label: 'Technology', color: 'text-[#1A73E8]', cardClass: 'bg-blue-50/75 text-[#1A73E8]' },
      { char: 'E', label: 'Engineering', color: 'text-[#D97706]', cardClass: 'bg-amber-50/75 text-[#D97706]' },
      { char: 'A', label: 'Arts', color: 'text-[#7C3AED]', cardClass: 'bg-violet-50/75 text-[#7C3AED]' },
      { char: 'M', label: 'Mathematics', color: 'text-[#0284C7]', cardClass: 'bg-sky-50/75 text-[#0284C7]' },
    ];

    const heroGallery = [
      {
        src: KEYNOTE_IMAGES.steamHero,
        alt: 'STEAM centerpiece connecting Science, Technology, Engineering, Arts, and Mathematics',
        zoom: false,
      },
      {
        src: KEYNOTE_IMAGES.openingRobotics,
        alt: 'Students collaborating around a robotics build',
        zoom: true,
      },
      {
        src: KEYNOTE_IMAGES.nepalHydropower,
        alt: 'Clean hydropower and solar energy infrastructure in Nepal',
        zoom: true,
      },
      {
        src: KEYNOTE_IMAGES.arduinoLab,
        alt: 'Arduino microcontroller and ultrasonic sensor circuit',
        zoom: true,
      },
      {
        src: KEYNOTE_IMAGES.designStudio,
        alt: 'Students designing interactive products and interfaces',
        zoom: true,
      },
    ];

    const activeSlideMedia = heroGallery[heroImgIdx] ?? heroGallery[0];

    return (
      <div className="relative w-full h-full overflow-hidden bg-white text-[#202124] flex flex-col justify-between px-[clamp(1.75rem,5vw,6rem)] pt-[clamp(1.5rem,3.5vw,3.25rem)] pb-[clamp(4.5rem,8vh,5.75rem)]">
        {/* Main Hero Split */}
        <div className="relative z-10 max-w-[1640px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto min-h-0">
          <div className="lg:col-span-6 space-y-5">
            <h1 aria-label="STEAM EDUCATION" className="type-hero text-[#202124]">
              <span className="inline-flex items-baseline" aria-hidden="true">
                {steamLetters.map((item, i) => (
                  <motion.span
                    key={item.char}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 1, y: [0, -6, 0] }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.4 }
                        : {
                            opacity: { duration: 0.65, delay: 0.08 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
                            y: {
                              duration: 3.6,
                              delay: 0.7 + i * 0.26,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }
                    }
                    className={`inline-block ${item.color}`}
                  >
                    {item.char}
                  </motion.span>
                ))}
              </span>
              <br />
              <CharReveal
                text="EDUCATION"
                delay={0.35}
                charDelay={0.022}
                className="text-[#202124]"
              />
            </h1>

            <StaggerItem delay={0.5} yOffset={10}>
              <p className="font-display font-bold tracking-[0.03em] text-[clamp(1.2rem,1rem+1.2vw,2.15rem)] bg-gradient-to-r from-[#1A73E8] via-[#4285F4] to-[#6366F1] bg-clip-text text-transparent animate-gradient-text">
                IMAGINE. CREATE. INNOVATE.
              </p>
            </StaggerItem>

            <StaggerItem delay={0.65} yOffset={10}>
              <p className="type-lead max-w-xl text-[#5F6368]">
                A New Way of Learning, Thinking and Solving Real-World Problems.
              </p>
            </StaggerItem>
          </div>

          {/* Right: Clean Single Visual Frame (New STEAM Image First + Smooth Crossfade) */}
          <div
            className="hidden lg:flex lg:col-span-6 flex-col items-center gap-3.5"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <StaggerItem
              delay={0.25}
              className="relative h-[clamp(260px,48dvh,510px)] w-full rounded-3xl overflow-hidden border border-[#e2e8f0] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.07)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSlideMedia.src}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <KeynoteImage
                    src={activeSlideMedia.src}
                    alt={activeSlideMedia.alt}
                    className="w-full h-full"
                    zoom={activeSlideMedia.zoom}
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </StaggerItem>

            <div className="flex items-center gap-2" aria-label="Slide visual selector">
              {heroGallery.map((media, idx) => {
                const isSelected = heroImgIdx === idx;
                return (
                  <button
                    key={media.src}
                    type="button"
                    onClick={() => setHeroImgIdx(idx)}
                    aria-label={`Show visual ${idx + 1}: ${media.alt}`}
                    className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                      isSelected ? 'w-6 bg-[#1A73E8]' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Simple STEAM Disciplines Footer */}
        <StaggerItem delay={0.75} yOffset={8} className="relative z-10 max-w-[1640px] w-full mx-auto">
          <div className="w-full grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs md:text-sm font-semibold tracking-wide">
            {steamLetters.map((item, idx) => (
              <div
                key={item.label}
                className={`${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                } px-3 py-2.5 rounded-xl text-center ${item.cardClass}`}
              >
                {item.label}
              </div>
            ))}
          </div>
        </StaggerItem>
      </div>
    );
  }

  // SLIDE 2 — WHAT IS STEAM? (पाँचवटा विषयले के सिकाउँछन्?)
  if (slide.id === 2) {
    const letters = [
      {
        key: 'S',
        name: 'Science',
        question: 'किन?',
        desc: 'संसारका घटनाहरू किन र कसरी हुन्छन् भनेर बुझाउँछ।',
        image: KEYNOTE_IMAGES.steamScience,
        imageAlt: 'Science: optical prism dispersion, microscope, and natural inquiry lab',
        barBg: 'bg-[#059669]',
        textColor: 'text-[#059669]',
        softBg: 'bg-emerald-50/90',
        activeCard: 'bg-white border-emerald-200 shadow-[0_12px_30px_rgba(5,150,105,0.08)]',
      },
      {
        key: 'T',
        name: 'Technology',
        question: 'के प्रयोग गर्ने?',
        desc: 'समस्या समाधान गर्न आवश्यक उपकरण र प्रविधि दिन्छ।',
        image: KEYNOTE_IMAGES.steamTech,
        imageAlt: 'Technology: programming laptop, breadboard sensors, and telemetry tablet',
        barBg: 'bg-[#1A73E8]',
        textColor: 'text-[#1A73E8]',
        softBg: 'bg-blue-50/90',
        activeCard: 'bg-white border-blue-200 shadow-[0_12px_30px_rgba(26,115,232,0.08)]',
      },
      {
        key: 'E',
        name: 'Engineering',
        question: 'कसरी बनाउने?',
        desc: 'विचारलाई वास्तविक वस्तु वा प्रणालीमा बदल्छ।',
        image: KEYNOTE_IMAGES.steamEng,
        imageAlt: 'Engineering: hands assembling structural aluminum truss and gear prototype over blueprints',
        barBg: 'bg-[#D97706]',
        textColor: 'text-[#D97706]',
        softBg: 'bg-amber-50/90',
        activeCard: 'bg-white border-amber-200 shadow-[0_12px_30px_rgba(217,119,6,0.08)]',
      },
      {
        key: 'A',
        name: 'Arts',
        question: 'कसरी सिर्जनशील बनाउने?',
        desc: 'कल्पना, डिजाइन र मानवीय भावना जोड्छ।',
        image: KEYNOTE_IMAGES.steamArts,
        imageAlt: 'Arts: creative studio desk with UI wireframes, color palettes, and product sketches',
        barBg: 'bg-[#7C3AED]',
        textColor: 'text-[#7C3AED]',
        softBg: 'bg-violet-50/90',
        activeCard: 'bg-white border-violet-200 shadow-[0_12px_30px_rgba(124,58,237,0.08)]',
      },
      {
        key: 'M',
        name: 'Mathematics',
        question: 'कसरी सही बनाउने?',
        desc: 'तर्क, मापन र गणनाबाट समाधानलाई सही बनाउँछ।',
        image: KEYNOTE_IMAGES.steamMath,
        imageAlt: 'Mathematics: geometric compass, acrylic triangles, calipers, and parabolic curves',
        barBg: 'bg-[#0284C7]',
        textColor: 'text-[#0284C7]',
        softBg: 'bg-sky-50/90',
        activeCard: 'bg-white border-sky-200 shadow-[0_12px_30px_rgba(2,132,199,0.08)]',
      },
    ];
    const active = letters[steamLetterIdx];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1640px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full min-h-0">
          {/* Left: Nepali Heading + 5 Simple STEAM Discipline Cards */}
          <div className="lg:col-span-6 flex flex-col justify-center min-h-0">
            <h1 className="font-display font-extrabold tracking-[-0.025em] leading-[1.22] text-[clamp(1.65rem,1.05rem+1.65vw,3rem)] text-[#202124] mb-5">
              <WordReveal text="पाँचवटा विषयले के सिकाउँछन्?" delay={0.1} />
            </h1>

            <div className="space-y-2.5" role="tablist" aria-label="STEAM five disciplines">
              {letters.map((item, idx) => {
                const isActive = steamLetterIdx === idx;
                return (
                  <StaggerItem key={item.key} delay={0.14 + idx * 0.07} yOffset={10}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSteamLetterIdx(idx)}
                      className={`w-full text-left rounded-2xl border px-4 py-3.5 transition-all duration-300 cursor-pointer flex items-start gap-3.5 ${
                        isActive
                          ? item.activeCard
                          : 'bg-[#F8F9FA]/70 border-transparent hover:bg-white hover:border-[#e2e8f0]'
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center font-display text-lg font-extrabold transition-colors duration-300 mt-0.5 ${
                          isActive
                            ? `${item.barBg} text-white`
                            : `${item.softBg} ${item.textColor}`
                        }`}
                      >
                        {item.key}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display font-bold text-base md:text-[17px] text-[#202124]">
                            {item.name}
                          </span>
                          <span className={`font-display font-bold text-sm md:text-base ${item.textColor}`}>
                            {item.question}
                          </span>
                        </div>
                        <p
                          className={`text-sm md:text-[15px] leading-[1.5] mt-1 transition-colors duration-300 ${
                            isActive ? 'text-[#202124] font-medium' : 'text-[#5F6368]'
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  </StaggerItem>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Smooth Crossfade Image Stage + Minimal Dots */}
          <StaggerItem
            delay={0.25}
            className="lg:col-span-6 min-h-0 hidden sm:flex flex-col items-center justify-center gap-3.5"
          >
            <div className="relative w-full h-[clamp(280px,54dvh,550px)] rounded-3xl overflow-hidden bg-white border border-[#e2e8f0] shadow-[0_20px_50px_rgba(15,23,42,0.07)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.key}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <KeynoteImage
                    src={active.image}
                    alt={active.imageAlt}
                    className="w-full h-full"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2" aria-label="Discipline image selector">
              {letters.map((item, idx) => {
                const isActive = steamLetterIdx === idx;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSteamLetterIdx(idx)}
                    aria-label={`View ${item.name} visual`}
                    className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                      isActive ? `w-6 ${item.barBg}` : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 3 — THE FIVE PILLARS (ENGLISH & NEPALI — SIMPLE & SMOOTH)
  if (slide.id === 3) {
    const pillars = [
      {
        letter: 'S',
        title: 'Science',
        titleNp: 'विज्ञान',
        example: 'Natural laws, clean water chemistry & climate physics.',
        exampleNp: 'अवलोकन र प्रयोगमार्फत प्रकृतिका नियम बुझ्ने आधार।',
        image: KEYNOTE_IMAGES.smartAgriculture,
        imageAlt: 'Science: soil, water, and environmental inquiry',
        topBar: 'bg-[#059669]',
        textAccent: 'text-[#059669]',
        softBg: 'bg-emerald-50',
        activeBorder: 'border-emerald-200',
      },
      {
        letter: 'T',
        title: 'Technology',
        titleNp: 'प्रविधि',
        example: 'Apps, IoT sensors, cloud systems & microcontrollers.',
        exampleNp: 'कोडिङ र डिजिटल उपकरणबाट काम सहज बनाउने माध्यम।',
        image: KEYNOTE_IMAGES.arduinoLab,
        imageAlt: 'Technology: microcontrollers, sensors, and digital hardware',
        topBar: 'bg-[#1A73E8]',
        textAccent: 'text-[#1A73E8]',
        softBg: 'bg-blue-50',
        activeBorder: 'border-blue-200',
      },
      {
        letter: 'E',
        title: 'Engineering',
        titleNp: 'इन्जिनियरिङ',
        example: 'Earthquake-safe bridges, turbines & flood alerts.',
        exampleNp: 'विचारलाई टिकाउ र व्यावहारिक प्रणालीमा बदल्ने कला।',
        image: KEYNOTE_IMAGES.nepalHydropower,
        imageAlt: 'Engineering: clean hydropower and solar infrastructure',
        topBar: 'bg-[#D97706]',
        textAccent: 'text-[#D97706]',
        softBg: 'bg-amber-50',
        activeBorder: 'border-amber-200',
      },
      {
        letter: 'A',
        title: 'Arts',
        titleNp: 'कला र डिजाइन',
        example: 'UI/UX design, product aesthetics & storytelling.',
        exampleNp: 'कल्पना र मानवीय भावना जोडेर प्रविधि उपयोगी बनाउने पक्ष।',
        image: KEYNOTE_IMAGES.designStudio,
        imageAlt: 'Arts: design thinking, sketching, and visual communication',
        topBar: 'bg-[#7C3AED]',
        textAccent: 'text-[#7C3AED]',
        softBg: 'bg-violet-50',
        activeBorder: 'border-violet-200',
      },
      {
        letter: 'M',
        title: 'Mathematics',
        titleNp: 'गणित',
        example: 'Algorithms, geometry, cricket stats & probability.',
        exampleNp: 'तर्क र मापनबाट समाधानलाई प्रमाणित बनाउने भाषा।',
        image: KEYNOTE_IMAGES.steamMath,
        imageAlt: 'Mathematics: geometry, precision, and analytical trajectories',
        topBar: 'bg-[#0284C7]',
        textAccent: 'text-[#0284C7]',
        softBg: 'bg-sky-50',
        activeBorder: 'border-sky-200',
      },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] w-full mx-auto flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="type-display text-[#202124]">
              <WordReveal text="The Five Pillars of STEAM" delay={0.1} />
            </h1>
            <StaggerItem delay={0.22} yOffset={8}>
              <p className="type-lead mt-1.5 text-[#5F6368] leading-[1.45]">
                STEAM का पाँच आधारस्तम्भ
              </p>
            </StaggerItem>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-5 items-stretch"
            onMouseEnter={() => setPillarsPaused(true)}
            onMouseLeave={() => setPillarsPaused(false)}
          >
            {pillars.map((p, idx) => {
              const isSpotlight = pillarIdx === idx;
              return (
                <StaggerItem
                  key={p.letter}
                  delay={0.14 + idx * 0.08}
                  yOffset={14}
                  className="flex"
                >
                  <button
                    type="button"
                    onClick={() => setPillarIdx(idx)}
                    className={`w-full text-left rounded-3xl border p-3.5 md:p-4 flex flex-col justify-between gap-4 bg-white transition-all duration-500 ease-out cursor-pointer min-h-[clamp(350px,50dvh,495px)] ${
                      isSpotlight
                        ? `${p.activeBorder} shadow-[0_20px_44px_rgba(15,23,42,0.09)] -translate-y-1`
                        : 'border-[#e2e8f0] shadow-[0_6px_18px_rgba(15,23,42,0.03)] hover:border-slate-300'
                    }`}
                  >
                    <div className="w-full space-y-4">
                      <div className="h-[clamp(150px,23dvh,235px)] w-full rounded-2xl overflow-hidden">
                        <KeynoteImage
                          src={p.image}
                          alt={p.imageAlt}
                          className="w-full h-full"
                          priority
                        />
                      </div>

                      <div className="flex items-center gap-3 px-1">
                        <span
                          className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center font-display text-lg font-extrabold transition-colors duration-300 ${
                            isSpotlight ? `${p.topBar} text-white` : `${p.softBg} ${p.textAccent}`
                          }`}
                        >
                          {p.letter}
                        </span>
                        <div className="min-w-0">
                          <h2 className="type-card-title text-[#202124] leading-tight">
                            {p.title}
                          </h2>
                          <div className="text-sm font-semibold text-[#5F6368] leading-snug mt-0.5">
                            {p.titleNp}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-1 pb-1 space-y-2 w-full">
                      <p className="text-[13px] md:text-sm text-[#5F6368] leading-[1.45]">
                        {p.example}
                      </p>
                      <p className="text-[13px] md:text-sm font-medium text-[#202124] leading-[1.5]">
                        {p.exampleNp}
                      </p>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 4 — WHY IS STEAM IMPORTANT? (VISUAL PHOTO CARDS & SHORT EXPLANATIONS)
  if (slide.id === 4) {
    const skills = [
      {
        title: 'Critical Thinking',
        detail: 'Ask why and test with real evidence.',
        image: KEYNOTE_IMAGES.steamScience,
        alt: 'Science experiment and optical prism inquiry',
        accent: 'text-[#059669]',
      },
      {
        title: 'Creativity',
        detail: 'Imagine original ideas beyond textbooks.',
        image: KEYNOTE_IMAGES.steamArts,
        alt: 'Creative studio design and artistic expression',
        accent: 'text-[#7C3AED]',
      },
      {
        title: 'Teamwork',
        detail: 'Build together across different strengths.',
        image: KEYNOTE_IMAGES.openingRobotics,
        alt: 'Students collaborating on robotics and laptop coding',
        accent: 'text-[#1A73E8]',
      },
      {
        title: 'Communication',
        detail: 'Share complex ideas clearly with others.',
        image: KEYNOTE_IMAGES.designStudio,
        alt: 'Students discussing sketches and UI prototypes',
        accent: 'text-[#0284C7]',
      },
      {
        title: 'Problem-Solving',
        detail: 'Turn challenges into working designs.',
        image: KEYNOTE_IMAGES.steamEng,
        alt: 'Engineering gears and bridge prototype construction',
        accent: 'text-[#D97706]',
      },
      {
        title: 'Innovation',
        detail: 'Create tools that shape the future.',
        image: KEYNOTE_IMAGES.closingBuilders,
        alt: 'Students testing a solar rover prototype outdoors',
        accent: 'text-[#1A73E8]',
      },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1620px] w-full mx-auto flex flex-col justify-center gap-5 lg:gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1 className="type-display text-[#202124]">
              <WordReveal text="Why Is STEAM Important?" delay={0.1} />
            </h1>
            <StaggerItem delay={0.22}>
              <p className="type-lead text-[#5F6368]">
                Six skills for a fast-changing world.
              </p>
            </StaggerItem>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch">
            {skills.map((skill, idx) => {
              const active = selectedSkillIdx === idx;
              return (
                <StaggerItem key={skill.title} delay={0.14 + idx * 0.08} className="flex">
                  <button
                    type="button"
                    onClick={() => setSelectedSkillIdx(idx)}
                    className={`w-full text-left rounded-2xl bg-white p-3.5 md:p-4 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3.5 ${
                      active
                        ? 'border border-[#1A73E8] shadow-[0_14px_30px_rgba(26,115,232,0.1)] -translate-y-0.5'
                        : 'border border-[#e2e8f0] hover:border-slate-300 shadow-[0_6px_18px_rgba(15,23,42,0.04)]'
                    }`}
                  >
                    <div className="h-[clamp(135px,22dvh,225px)] w-full rounded-xl overflow-hidden bg-[#F8F9FA]">
                      <KeynoteImage
                        src={skill.image}
                        alt={skill.alt}
                        className="w-full h-full rounded-xl"
                        imgClassName="rounded-xl"
                      />
                    </div>
                    <div className="px-1 pb-0.5">
                      <h2
                        className={`font-display font-bold text-lg md:text-xl leading-tight ${
                          active ? skill.accent : 'text-[#202124]'
                        }`}
                      >
                        {skill.title}
                      </h2>
                      <p className="text-sm md:text-[15px] text-[#5F6368] mt-1 leading-snug">
                        {skill.detail}
                      </p>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 5 — STEAM IN EVERYDAY LIFE
  if (slide.id === 5) {
    const items = [
      {
        title: 'Smartphones',
        desc: 'Touch sensors, lithium chemistry, GPS geometry, and clean UI.',
        image: KEYNOTE_IMAGES.platformAppleCinema,
        alt: 'Modern smartphone and laptop computing hardware',
      },
      {
        title: 'Cricket',
        desc: 'Ball aerodynamics, Hawk-Eye 3D trajectories, and strike analytics.',
        image: KEYNOTE_IMAGES.topicCricket,
        alt: 'Cricket match with broadcast camera tracking ball trajectory',
      },
      {
        title: 'Agriculture',
        desc: 'Soil moisture probes, drip valves, and weather forecasting.',
        image: KEYNOTE_IMAGES.smartAgriculture,
        alt: 'Precision agricultural sensor station in green valley terraces',
      },
      {
        title: 'Buildings',
        desc: 'Seismic trusses, load math, and sustainable architecture.',
        image: KEYNOTE_IMAGES.topicBuilding,
        alt: 'Seismic-engineered steel truss bridge and glass civic architecture',
      },
      {
        title: 'Healthcare',
        desc: 'Medical imaging, diagnostics, and smart patient monitors.',
        image: KEYNOTE_IMAGES.topicHealthcare,
        alt: 'Digital medical imaging diagnostics tablet and clinical stethoscope',
      },
      {
        title: 'Transportation',
        desc: 'Electric drivetrains, traffic routing, and braking physics.',
        image: KEYNOTE_IMAGES.topicTransport,
        alt: 'Electric vehicle charging at an urban clean transit station',
      },
    ];
    const activeItem = items[slide5Idx] ?? items[0];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-5">
              <WordReveal text="STEAM Is Everywhere." delay={0.1} />
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {items.map((item, idx) => {
                const isActive = slide5Idx === idx;
                return (
                  <StaggerItem key={item.title} delay={0.16 + idx * 0.08}>
                    <button
                      type="button"
                      onMouseEnter={() => setSlide5Idx(idx)}
                      onFocus={() => setSlide5Idx(idx)}
                      onClick={() => setSlide5Idx(idx)}
                      className={`w-full text-left pt-3.5 pb-1 border-t transition-colors duration-200 cursor-pointer ${
                        isActive ? 'border-[#1A73E8]' : 'border-[#DADCE0] hover:border-slate-400'
                      }`}
                    >
                      <h2
                        className={`type-card-title transition-colors ${
                          isActive ? 'text-[#1A73E8]' : 'text-[#202124]'
                        }`}
                      >
                        {item.title}
                      </h2>
                      <p className="type-body mt-1">{item.desc}</p>
                    </button>
                  </StaggerItem>
                );
              })}
            </div>
          </div>

          <StaggerItem delay={0.3} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[340px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.image}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <KeynoteImage
                    src={activeItem.image}
                    alt={activeItem.alt}
                    className="w-full h-full"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6 pointer-events-none">
                <p className="text-sm md:text-base text-white/95 max-w-lg leading-relaxed">
                  <span className="font-bold">{activeItem.title}:</span> {activeItem.desc}
                </p>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 6 — STEAM IN NEPAL
  if (slide.id === 6) {
    const nepalTopics = [
      {
        icon: Droplets,
        title: 'Smart Irrigation',
        desc: 'Soil-moisture pumps conserving water across Terai farms.',
        image: KEYNOTE_IMAGES.smartAgriculture,
        alt: 'Smart agricultural irrigation and soil sensor station in lush green hills',
      },
      {
        icon: Waves,
        title: 'Hydropower',
        desc: 'Clean turbine engineering harnessing Himalayan rivers.',
        image: KEYNOTE_IMAGES.nepalHydropower,
        alt: 'Hydroelectric dam and clean energy generation in Himalayan valleys',
      },
      {
        icon: Sun,
        title: 'Solar Energy',
        desc: 'Reliable microgrids powering rural schools and clinics.',
        image: KEYNOTE_IMAGES.closingBuilders,
        alt: 'Students testing clean solar engineering against Himalayan mountains',
      },
      {
        icon: ShieldAlert,
        title: 'Flood Warning',
        desc: 'Ultrasonic river sensors sending early alerts in Kailali.',
        image: KEYNOTE_IMAGES.arduinoLab,
        alt: 'Ultrasonic distance sensor and microcontroller flood alert circuit',
      },
      {
        icon: Sparkles,
        title: 'Water Purification',
        desc: 'Affordable biosand & UV filters for safe drinking water.',
        image: KEYNOTE_IMAGES.topicWaterFilter,
        alt: 'Multi-layer sand, charcoal, and pebble water purification science lab',
      },
      {
        icon: Cpu,
        title: 'Digital Education',
        desc: 'Interactive offline & online learning tools across Nepal.',
        image: KEYNOTE_IMAGES.steamTech,
        alt: 'Student laptops, coding displays, and digital classroom tools',
      },
    ];
    const activeNepalTopic = nepalTopics[slide6Idx] ?? nepalTopics[0];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-5">
              <WordReveal text="STEAM Solving Real Challenges in Nepal" delay={0.1} />
            </h1>
            <div className="space-y-2.5">
              {nepalTopics.map((topic, idx) => {
                const Icon = topic.icon;
                const isActive = slide6Idx === idx;
                return (
                  <StaggerItem key={topic.title} delay={0.14 + idx * 0.08}>
                    <button
                      type="button"
                      onMouseEnter={() => setSlide6Idx(idx)}
                      onFocus={() => setSlide6Idx(idx)}
                      onClick={() => setSlide6Idx(idx)}
                      className={`w-full text-left flex items-start gap-3.5 pt-3 pb-1 border-t first:border-t-0 first:pt-0 transition-colors duration-200 cursor-pointer ${
                        isActive ? 'border-[#1A73E8]' : 'border-[#DADCE0] hover:border-slate-400'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 shrink-0 mt-1 transition-colors ${
                          isActive ? 'text-[#1A73E8]' : 'text-[#5F6368]'
                        }`}
                      />
                      <div>
                        <h2
                          className={`type-card-title transition-colors ${
                            isActive ? 'text-[#1A73E8]' : 'text-[#202124]'
                          }`}
                        >
                          {topic.title}
                        </h2>
                        <p className="type-body mt-0.5">{topic.desc}</p>
                      </div>
                    </button>
                  </StaggerItem>
                );
              })}
            </div>
          </div>

          <StaggerItem delay={0.28} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[340px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeNepalTopic.image}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <KeynoteImage
                    src={activeNepalTopic.image}
                    alt={activeNepalTopic.alt}
                    className="w-full h-full"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex items-end p-6 pointer-events-none">
                <p className="text-sm md:text-base text-white/95 max-w-lg leading-relaxed">
                  <span className="font-bold">{activeNepalTopic.title}:</span> {activeNepalTopic.desc}
                </p>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 7 — WHAT IS PROGRAMMING? (SIMPLE DEFINITION & CODE LANGUAGE)
  if (slide.id === 7) {
    const flow = [
      { title: 'Idea', sub: 'Find a problem' },
      { title: 'Steps', sub: 'Plan the order' },
      { title: 'Code', sub: 'Write in a language' },
      { title: 'Run', sub: 'Computer executes' },
      { title: 'Result', sub: 'Real action' },
    ];
    const isFloodAlert = waterLevel > 2.5;
    const langMeta = {
      python: { label: 'Python', badge: 'Beginner Friendly' },
      javascript: { label: 'JavaScript', badge: 'Web Language' },
      cpp: { label: 'C++', badge: 'Arduino & Robotics' },
    }[codeLang];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1560px] w-full mx-auto flex flex-col justify-center gap-6 lg:gap-8">
          <div className="space-y-2.5">
            <h1 className="type-display text-[#202124]">
              <WordReveal text="What Is Programming?" delay={0.1} />
            </h1>
            <StaggerItem delay={0.24} yOffset={8}>
              <p className="type-lead max-w-3xl text-[#3C4043]">
                Giving clear, step-by-step instructions to a computer so it can solve a problem.
              </p>
            </StaggerItem>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 lg:gap-4 items-stretch">
            {flow.map((step, idx) => (
              <StaggerItem
                key={step.title}
                delay={0.16 + idx * 0.08}
                className="rounded-2xl bg-[#F8F9FA] border border-[#e2e8f0]/80 p-5 md:p-6 min-h-[clamp(115px,16dvh,170px)] flex flex-col justify-between"
              >
                <span className="font-mono-tabular text-xs md:text-sm font-bold text-[#1A73E8]">
                  0{idx + 1}
                </span>
                <div className="mt-3">
                  <div className="font-display font-bold text-lg md:text-xl text-[#202124] flex items-center justify-between">
                    <span>{step.title}</span>
                    {idx < flow.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-slate-400 hidden sm:block" />
                    )}
                  </div>
                  <p className="text-xs md:text-sm text-[#5F6368] mt-1">{step.sub}</p>
                </div>
              </StaggerItem>
            ))}
          </div>

          <StaggerItem delay={0.55}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 min-h-[clamp(210px,29dvh,290px)] rounded-3xl bg-white border border-[#e2e8f0] shadow-[0_14px_36px_rgba(15,23,42,0.06)] items-center">
              <div className="lg:col-span-4 space-y-3.5">
                <div className="flex items-baseline justify-between text-sm md:text-base font-semibold text-[#202124]">
                  <label htmlFor="river-slider">River Water Level</label>
                  <span className="font-mono-tabular text-xl md:text-2xl text-[#1A73E8] font-bold">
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
                <div className="flex items-center justify-between text-xs text-[#5F6368]">
                  <span>0.5 m</span>
                  <span>Threshold: 2.5 m</span>
                  <span>4.0 m</span>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#111827] p-5 md:p-6 text-slate-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-800/90">
                    {(['python', 'javascript', 'cpp'] as const).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setCodeLang(lang)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          codeLang === lang
                            ? 'bg-[#1A73E8] text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {lang === 'python' ? 'Python' : lang === 'javascript' ? 'JavaScript' : 'C++'}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-sky-300">
                    {langMeta.label} · {langMeta.badge}
                  </span>
                </div>

                <div className="font-mono-tabular text-sm md:text-base leading-relaxed">
                  {codeLang === 'python' && (
                    <>
                      <div>
                        <span className="text-sky-400">if</span> water_level &gt;{' '}
                        <span className="text-amber-300">2.5</span>:
                      </div>
                      <div className="pl-5 text-emerald-300">send_flood_alert()</div>
                    </>
                  )}
                  {codeLang === 'javascript' && (
                    <>
                      <div>
                        <span className="text-sky-400">if</span> (waterLevel &gt;{' '}
                        <span className="text-amber-300">2.5</span>) {'{'}
                      </div>
                      <div className="pl-5 text-emerald-300">sendFloodAlert();</div>
                      <div>{'}'}</div>
                    </>
                  )}
                  {codeLang === 'cpp' && (
                    <>
                      <div>
                        <span className="text-sky-400">if</span> (waterLevel &gt;{' '}
                        <span className="text-amber-300">2.5</span>) {'{'}
                      </div>
                      <div className="pl-5 text-emerald-300">sendFloodAlert();</div>
                      <div>{'}'}</div>
                    </>
                  )}
                </div>
              </div>

              <div className="lg:col-span-3">
                {isFloodAlert ? (
                  <div className="p-5 rounded-2xl bg-red-50 text-red-900 flex items-center gap-3.5">
                    <ShieldAlert className="w-7 h-7 text-red-600 shrink-0" />
                    <div>
                      <div className="text-xs md:text-sm font-bold uppercase tracking-wider text-red-700">
                        Alert Active
                      </div>
                      <div className="text-xs md:text-sm mt-0.5 text-red-800">
                        Siren &amp; SMS Sent
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 rounded-2xl bg-emerald-50 text-emerald-900 flex items-center gap-3.5">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                    <div>
                      <div className="text-xs md:text-sm font-bold uppercase tracking-wider text-emerald-700">
                        Safe Level
                      </div>
                      <div className="text-xs md:text-sm mt-0.5 text-emerald-800">
                        Monitoring River
                      </div>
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

  // SLIDES 8, 9, 10, 11, 12 — REAL-WORLD PLATFORMS & TECH STACKS (2 PLATFORMS PER SLIDE)
  if (slide.id >= 8 && slide.id <= 12) {
    type PlatformCard = {
      brand: CompanyBrandId;
      name: string;
      tagline: string;
      frontend: string;
      backendDb: string;
      stageBg: string;
      textAccent: string;
    };

    const platformSlides: Record<
      number,
      { heading: string; subtitle: string; platforms: [PlatformCard, PlatformCard] }
    > = {
      8: {
        heading: 'Platforms You Use Every Day',
        subtitle: 'Google & YouTube',
        platforms: [
          {
            brand: 'google',
            name: 'Google',
            tagline: 'Search Engine & Cloud',
            frontend: 'HTML, CSS, JS, TypeScript, Angular',
            backendDb: 'C++, Go, Python · Bigtable & Spanner',
            stageBg: 'bg-blue-50/70',
            textAccent: 'text-[#1A73E8]',
          },
          {
            brand: 'youtube',
            name: 'YouTube',
            tagline: 'Global Video Streaming',
            frontend: 'HTML5, CSS, TypeScript, Lit',
            backendDb: 'Python, C++, Go · Vitess (MySQL)',
            stageBg: 'bg-rose-50/70',
            textAccent: 'text-[#E11D48]',
          },
        ],
      },
      9: {
        heading: 'Social Networks & Feeds',
        subtitle: 'Facebook & Instagram',
        platforms: [
          {
            brand: 'facebook',
            name: 'Facebook',
            tagline: 'Social Community Platform',
            frontend: 'JavaScript, React, React Native',
            backendDb: 'Hack, C++, Python · MySQL & RocksDB',
            stageBg: 'bg-blue-50/70',
            textAccent: 'text-[#1877F2]',
          },
          {
            brand: 'instagram',
            name: 'Instagram',
            tagline: 'Photo & Reels Sharing',
            frontend: 'React Native, Swift, Kotlin',
            backendDb: 'Python (Django) · PostgreSQL & Cassandra',
            stageBg: 'bg-fuchsia-50/70',
            textAccent: 'text-[#C026D3]',
          },
        ],
      },
      10: {
        heading: 'Careers & Messaging',
        subtitle: 'LinkedIn & WhatsApp',
        platforms: [
          {
            brand: 'linkedin',
            name: 'LinkedIn',
            tagline: 'Professional Network',
            frontend: 'HTML, CSS, TypeScript, Ember.js, React',
            backendDb: 'Java, Python, Kafka · PostgreSQL & Espresso',
            stageBg: 'bg-sky-50/70',
            textAccent: 'text-[#0A66C2]',
          },
          {
            brand: 'whatsapp',
            name: 'WhatsApp',
            tagline: 'Instant Encrypted Messaging',
            frontend: 'Swift, Kotlin, React, Electron',
            backendDb: 'Erlang, C++ · Mnesia & SQLite',
            stageBg: 'bg-emerald-50/70',
            textAccent: 'text-[#16A34A]',
          },
        ],
      },
      11: {
        heading: 'Ecosystems & Streaming',
        subtitle: 'Apple & Netflix',
        platforms: [
          {
            brand: 'apple',
            name: 'Apple',
            tagline: 'iOS, macOS & Web',
            frontend: 'Swift, SwiftUI, HTML, CSS, JS',
            backendDb: 'Swift, Java, Go · CloudKit & FoundationDB',
            stageBg: 'bg-slate-100/80',
            textAccent: 'text-[#202124]',
          },
          {
            brand: 'netflix',
            name: 'Netflix',
            tagline: 'Cloud Cinema Streaming',
            frontend: 'JavaScript, React, Swift, Kotlin',
            backendDb: 'Java, Node.js, Python · Cassandra & MySQL',
            stageBg: 'bg-red-50/70',
            textAccent: 'text-[#DC2626]',
          },
        ],
      },
      12: {
        heading: 'Short Video & Global Shopping',
        subtitle: 'TikTok & Amazon',
        platforms: [
          {
            brand: 'tiktok',
            name: 'TikTok',
            tagline: 'Short-Video Social App',
            frontend: 'Swift, Kotlin, React, WebGL',
            backendDb: 'Go, Python, Rust, C++ · Cassandra & ClickHouse',
            stageBg: 'bg-slate-100/80',
            textAccent: 'text-[#0F172A]',
          },
          {
            brand: 'amazon',
            name: 'Amazon',
            tagline: 'E-Commerce & Cloud',
            frontend: 'HTML, CSS, JS, TypeScript, React',
            backendDb: 'Java, Python, C++ · DynamoDB & Aurora (SQL)',
            stageBg: 'bg-amber-50/75',
            textAccent: 'text-[#D97706]',
          },
        ],
      },
    };

    const currentGroup = platformSlides[slide.id];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1520px] w-full mx-auto space-y-6">
          <div>
            <h1 className="type-display text-[#202124]">
              <WordReveal text={currentGroup.heading} delay={0.1} />
            </h1>
            <StaggerItem delay={0.22} yOffset={8}>
              <p className="type-lead mt-1 text-[#5F6368] leading-[1.45]">
                {currentGroup.subtitle}
              </p>
            </StaggerItem>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {currentGroup.platforms.map((p, idx) => (
              <StaggerItem
                key={p.name}
                delay={0.18 + idx * 0.14}
                yOffset={16}
                className="flex"
              >
                <div className="w-full rounded-3xl bg-white border border-[#e2e8f0] p-5 md:p-6 shadow-[0_12px_34px_rgba(15,23,42,0.05)] flex flex-col justify-between gap-5">
                  <div
                    className={`h-[clamp(160px,25dvh,250px)] w-full rounded-2xl ${p.stageBg} flex items-center justify-center`}
                  >
                    <div className="w-28 h-28 md:w-32 md:h-32 rounded-3xl bg-white shadow-[0_14px_30px_rgba(15,23,42,0.08)] flex items-center justify-center p-5">
                      <CompanyBrandLogo brand={p.brand} className="w-full h-full" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CompanyBrandLogo brand={p.brand} className="w-8 h-8 shrink-0" />
                      <div>
                        <h2 className="font-display font-extrabold text-2xl md:text-[26px] text-[#202124] leading-tight">
                          {p.name}
                        </h2>
                        <p className="text-sm text-[#5F6368]">{p.tagline}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-[#F8F9FA] p-4">
                        <div className={`text-xs font-bold uppercase tracking-wider ${p.textAccent}`}>
                          Frontend
                        </div>
                        <p className="text-sm md:text-[15px] font-semibold text-[#202124] leading-[1.45] mt-1.5">
                          {p.frontend}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F8F9FA] p-4">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                          Backend &amp; Database
                        </div>
                        <p className="text-sm md:text-[15px] font-semibold text-[#202124] leading-[1.45] mt-1.5">
                          {p.backendDb}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 13 — 4 AI PLATFORMS (CHATGPT, GEMINI, GROK, COPILOT — SIMPLE LIKE SLIDE 12)
  if (slide.id === 13) {
    const aiPlatforms: Array<{
      brand: CompanyBrandId;
      name: string;
      creator: string;
      languages: string;
      stageBg: string;
      accentClass: string;
    }> = [
      {
        brand: 'openai',
        name: 'ChatGPT',
        creator: 'OpenAI',
        languages: 'Python, C++, CUDA · TypeScript & React',
        stageBg: 'bg-emerald-50/75',
        accentClass: 'text-[#059669]',
      },
      {
        brand: 'gemini',
        name: 'Gemini',
        creator: 'Google',
        languages: 'Python, JAX, C++ · TypeScript & Angular',
        stageBg: 'bg-blue-50/75',
        accentClass: 'text-[#1A73E8]',
      },
      {
        brand: 'grok',
        name: 'Grok',
        creator: 'xAI',
        languages: 'Python, Rust, JAX, C++ · React',
        stageBg: 'bg-slate-100/85',
        accentClass: 'text-[#202124]',
      },
      {
        brand: 'copilot',
        name: 'Copilot',
        creator: 'Microsoft',
        languages: 'Python, C#, TypeScript · React',
        stageBg: 'bg-sky-50/75',
        accentClass: 'text-[#0284C7]',
      },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1560px] w-full mx-auto space-y-6 lg:space-y-7">
          <div>
            <h1 className="type-display text-[#202124]">
              <WordReveal text="AI Platforms We Use Today" delay={0.1} />
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
            {aiPlatforms.map((ai, idx) => (
              <StaggerItem
                key={ai.name}
                delay={0.16 + idx * 0.1}
                yOffset={14}
                className="flex"
              >
                <div className="w-full rounded-3xl bg-white border border-[#e2e8f0] p-6 md:p-7 min-h-[clamp(185px,26dvh,255px)] shadow-[0_10px_30px_rgba(15,23,42,0.05)] flex flex-col justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 md:w-18 md:h-18 rounded-2xl ${ai.stageBg} flex items-center justify-center p-3.5 shrink-0`}
                    >
                      <CompanyBrandLogo brand={ai.brand} className="w-full h-full" />
                    </div>
                    <div>
                      <h2 className="font-display font-extrabold text-2xl md:text-[26px] text-[#202124] leading-tight">
                        {ai.name}
                      </h2>
                      <p className="text-sm text-[#5F6368] mt-0.5">AI Platform</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl bg-[#F8F9FA] p-4">
                      <div className={`text-xs font-semibold ${ai.accentClass}`}>
                        Creator Company
                      </div>
                      <p className="text-sm md:text-base font-semibold text-[#202124] mt-1">
                        {ai.creator}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F8F9FA] p-4">
                      <div className="text-xs font-semibold text-[#5F6368]">
                        Programming Used
                      </div>
                      <p className="text-sm md:text-base font-semibold text-[#202124] mt-1">
                        {ai.languages}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 14 — WHY IS THE US SO INNOVATIVE? (NO BG-COLOR ON YC + BIG FOUNDER & CEO IMAGES ON RIGHT)
  if (slide.id === 14) {
    const ycAlumni: Array<{
      id: 'stripe' | 'airbnb' | 'dropbox';
      brand: CompanyBrandId;
      name: string;
      tagline: string;
      founders: string;
      ceo: string;
      portrait: string;
      portraitAlt: string;
      accentClass: string;
    }> = [
      {
        id: 'stripe',
        brand: 'stripe',
        name: 'Stripe',
        tagline: 'Global Online Payments',
        founders: 'Patrick Collison & John Collison',
        ceo: 'Patrick Collison (CEO)',
        portrait: KEYNOTE_IMAGES.stripeFounders,
        portraitAlt: 'Portrait of Patrick Collison and John Collison, founders and CEO of Stripe',
        accentClass: 'text-[#635BFF]',
      },
      {
        id: 'airbnb',
        brand: 'airbnb',
        name: 'Airbnb',
        tagline: 'Global Travel & Stays',
        founders: 'Brian Chesky, Joe Gebbia & Nathan Blecharczyk',
        ceo: 'Brian Chesky (CEO)',
        portrait: KEYNOTE_IMAGES.airbnbCeo,
        portraitAlt: 'Portrait of Brian Chesky, Co-Founder and CEO of Airbnb',
        accentClass: 'text-[#FF5A5F]',
      },
      {
        id: 'dropbox',
        brand: 'dropbox',
        name: 'Dropbox',
        tagline: 'Cloud File Storage',
        founders: 'Drew Houston & Arash Ferdowsi',
        ceo: 'Drew Houston (CEO)',
        portrait: KEYNOTE_IMAGES.dropboxCeo,
        portraitAlt: 'Portrait of Drew Houston, Co-Founder and CEO of Dropbox',
        accentClass: 'text-[#0061FF]',
      },
    ];

    const activeCompany = ycAlumni.find((item) => item.id === selectedYcCompany) ?? null;

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="type-display text-[#202124]">
              <WordReveal text="Why Is the US So Innovative?" delay={0.08} />
            </h1>

            <StaggerItem delay={0.2} yOffset={10}>
              <button
                type="button"
                onClick={() => setSelectedYcCompany(null)}
                className={`w-full text-left p-5 md:p-6 rounded-3xl bg-white border transition-all flex items-center gap-4 cursor-pointer ${
                  activeCompany === null
                    ? 'border-[#F26522] shadow-[0_12px_30px_rgba(15,23,42,0.06)]'
                    : 'border-[#e2e8f0] hover:border-slate-300 shadow-[0_6px_18px_rgba(15,23,42,0.03)]'
                }`}
              >
                <CompanyBrandLogo brand="ycombinator" className="w-12 h-12 shrink-0" />
                <div>
                  <h2 className="font-display font-bold text-xl text-[#202124]">
                    Y Combinator (YC)
                  </h2>
                  <p className="text-sm md:text-[15px] text-[#5F6368] mt-1 leading-[1.5]">
                    Startup accelerator in San Francisco giving young founders seed funding and 3-month mentorship.
                  </p>
                </div>
              </button>
            </StaggerItem>

            <StaggerItem delay={0.32} yOffset={10}>
              <div>
                <div className="text-xs font-semibold text-[#5F6368] mb-2.5">
                  Launched at Y Combinator · Click a company
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {ycAlumni.map((item) => {
                    const isSelected = selectedYcCompany === item.id;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() =>
                          setSelectedYcCompany((prev) => (prev === item.id ? null : item.id))
                        }
                        className={`rounded-2xl bg-white border px-3.5 py-3.5 flex items-center gap-2.5 transition-all cursor-pointer text-left ${
                          isSelected
                            ? 'border-[#1A73E8] shadow-[0_10px_24px_rgba(26,115,232,0.12)] -translate-y-0.5'
                            : 'border-[#e2e8f0] hover:border-slate-300 shadow-[0_4px_12px_rgba(15,23,42,0.03)]'
                        }`}
                      >
                        <CompanyBrandLogo brand={item.brand} className="w-8 h-8 shrink-0" />
                        <span className="font-display font-bold text-sm md:text-base text-[#202124] truncate">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </StaggerItem>
          </div>

          <StaggerItem delay={0.26} className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-[#e2e8f0] p-5 md:p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <AnimatePresence mode="wait" initial={false}>
                {activeCompany ? (
                  <motion.div
                    key={activeCompany.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="h-[clamp(235px,43dvh,430px)] w-full rounded-2xl overflow-hidden bg-white">
                      <KeynoteImage
                        src={activeCompany.portrait}
                        alt={activeCompany.portraitAlt}
                        className="w-full h-full rounded-2xl"
                        imgClassName="object-top rounded-2xl"
                        priority
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <div className="flex items-center gap-3.5">
                        <CompanyBrandLogo brand={activeCompany.brand} className="w-10 h-10 shrink-0" />
                        <div>
                          <h2 className="font-display font-extrabold text-2xl text-[#202124] leading-tight">
                            {activeCompany.name}
                          </h2>
                          <p className={`text-sm font-semibold ${activeCompany.accentClass}`}>
                            {activeCompany.tagline}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedYcCompany(null)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#e2e8f0] hover:border-slate-300 text-xs font-semibold text-[#5F6368] hover:text-[#202124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>YC Leaders</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-3.5">
                        <div className="text-xs font-semibold text-[#5F6368]">Founders</div>
                        <div className="text-sm md:text-base font-bold text-[#202124] mt-0.5 leading-snug">
                          {activeCompany.founders}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-3.5">
                        <div className="text-xs font-semibold text-[#5F6368]">CEO</div>
                        <div className="text-sm md:text-base font-bold text-[#202124] mt-0.5 leading-snug">
                          {activeCompany.ceo}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="yc-leaders"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="h-[clamp(235px,43dvh,430px)] w-full rounded-2xl overflow-hidden bg-white">
                      <KeynoteImage
                        src={KEYNOTE_IMAGES.ycFoundersCeo}
                        alt={slide.imageAlt || 'Y Combinator Co-Founder Paul Graham and CEO Garry Tan'}
                        className="w-full h-full rounded-2xl"
                        imgClassName="object-top rounded-2xl"
                        priority
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3">
                        <CompanyBrandLogo brand="ycombinator" className="w-10 h-10 shrink-0" />
                        <div>
                          <div className="font-display font-bold text-lg md:text-xl text-[#202124]">
                            Y Combinator
                          </div>
                          <div className="flex items-center gap-1.5 text-xs md:text-sm text-[#5F6368]">
                            <MapPin className="w-3.5 h-3.5 text-[#F26522] shrink-0" />
                            <span>San Francisco, California, USA</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-3.5">
                        <div className="text-xs font-semibold text-[#5F6368]">Co-Founder</div>
                        <div className="text-sm md:text-base font-bold text-[#202124] mt-0.5 leading-snug">
                          Paul Graham
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-3.5">
                        <div className="text-xs font-semibold text-[#5F6368]">President &amp; CEO</div>
                        <div className="text-sm md:text-base font-bold text-[#202124] mt-0.5 leading-snug">
                          Garry Tan
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 15 — INNOVATION OUTCOMES: OPENAI & NVIDIA (SIMPLE, POST & SHORT EXPLANATION)
  if (slide.id === 15) {
    const outcomes: Array<{
      brand: CompanyBrandId;
      company: string;
      founder: string;
      post: string;
      portrait: string;
      portraitAlt: string;
      summary: string;
      postClass: string;
    }> = [
      {
        brand: 'openai',
        company: 'OpenAI',
        founder: 'Sam Altman',
        post: 'CEO · OpenAI',
        portrait: KEYNOTE_IMAGES.openaiFounder,
        portraitAlt: 'Portrait of Sam Altman, CEO of OpenAI',
        summary: 'Created ChatGPT and frontier AI tools used around the world.',
        postClass: 'text-[#059669]',
      },
      {
        brand: 'nvidia',
        company: 'NVIDIA',
        founder: 'Jensen Huang',
        post: 'Co-Founder & CEO · NVIDIA',
        portrait: KEYNOTE_IMAGES.nvidiaFounder,
        portraitAlt: 'Portrait of Jensen Huang, Co-Founder and CEO of NVIDIA, holding a silicon wafer',
        summary: 'Built AI GPUs and chips powering modern AI and robotics.',
        postClass: 'text-[#4D7C0F]',
      },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1520px] w-full mx-auto space-y-6">
          <div>
            <h1 className="type-display text-[#202124]">
              <WordReveal text="Innovation Outcomes" delay={0.1} />
            </h1>
            <StaggerItem delay={0.2} yOffset={8}>
              <p className="type-lead mt-1 text-[#5F6368]">
                OpenAI &amp; NVIDIA
              </p>
            </StaggerItem>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {outcomes.map((item, idx) => (
              <StaggerItem
                key={item.company}
                delay={0.18 + idx * 0.14}
                yOffset={16}
                className="flex"
              >
                <div className="w-full rounded-3xl bg-white border border-[#e2e8f0] p-5 md:p-6 shadow-[0_12px_34px_rgba(15,23,42,0.05)] flex flex-col gap-4">
                  <div className="h-[clamp(220px,38dvh,390px)] w-full rounded-2xl overflow-hidden bg-[#F8F9FA]">
                    <KeynoteImage
                      src={item.portrait}
                      alt={item.portraitAlt}
                      className="w-full h-full rounded-2xl"
                      imgClassName="object-top rounded-2xl"
                      priority
                    />
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#F8F9FA] p-2 flex items-center justify-center shrink-0">
                      <CompanyBrandLogo brand={item.brand} className="w-full h-full" />
                    </div>
                    <div>
                      <h2 className="font-display font-extrabold text-2xl text-[#202124] leading-tight">
                        {item.founder}
                      </h2>
                      <div className={`text-sm font-semibold mt-0.5 ${item.postClass}`}>
                        {item.post}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm md:text-base text-[#5F6368] leading-[1.5]">
                    {item.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 16 — PASSION FOR TECHNOLOGY: ELON MUSK & STEVE JOBS
  if (slide.id === 16) {
    const pioneers: Array<{
      brand: CompanyBrandId;
      name: string;
      post: string;
      portrait: string;
      portraitAlt: string;
      summary: string;
      postClass: string;
    }> = [
      {
        brand: 'tesla',
        name: 'Elon Musk',
        post: 'CEO · Tesla & SpaceX',
        portrait: KEYNOTE_IMAGES.elonMusk,
        portraitAlt: 'Portrait of Elon Musk in an aerospace and electric vehicle lab',
        summary: 'Passionate about electric cars, clean energy, and reusable rockets to push humanity forward.',
        postClass: 'text-[#E82127]',
      },
      {
        brand: 'apple',
        name: 'Steve Jobs',
        post: 'Co-Founder · Apple',
        portrait: KEYNOTE_IMAGES.steveJobs,
        portraitAlt: 'Portrait of Steve Jobs in a sunlit industrial design studio',
        summary: 'Combined deep passion for technology and arts to build the Mac, iPhone, and iPad.',
        postClass: 'text-[#202124]',
      },
    ];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1520px] w-full mx-auto space-y-6">
          <div>
            <h1 className="type-display text-[#202124]">
              <WordReveal text="Passion for Technology" delay={0.1} />
            </h1>
            <StaggerItem delay={0.2} yOffset={8}>
              <p className="type-lead mt-1 text-[#5F6368]">
                Elon Musk &amp; Steve Jobs
              </p>
            </StaggerItem>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {pioneers.map((person, idx) => (
              <StaggerItem
                key={person.name}
                delay={0.18 + idx * 0.14}
                yOffset={16}
                className="flex"
              >
                <div className="w-full rounded-3xl bg-white border border-[#e2e8f0] p-5 md:p-6 shadow-[0_12px_34px_rgba(15,23,42,0.05)] flex flex-col gap-4">
                  <div className="h-[clamp(220px,38dvh,390px)] w-full rounded-2xl overflow-hidden bg-[#F8F9FA]">
                    <KeynoteImage
                      src={person.portrait}
                      alt={person.portraitAlt}
                      className="w-full h-full rounded-2xl"
                      imgClassName="object-top rounded-2xl"
                      priority
                    />
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#F8F9FA] p-2 flex items-center justify-center shrink-0">
                      <CompanyBrandLogo brand={person.brand} className="w-full h-full" />
                    </div>
                    <div>
                      <h2 className="font-display font-extrabold text-2xl text-[#202124] leading-tight">
                        {person.name}
                      </h2>
                      <div className={`text-sm font-semibold mt-0.5 ${person.postClass}`}>
                        {person.post}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm md:text-base text-[#5F6368] leading-[1.5]">
                    {person.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 17 — WHAT CAN STUDENTS BUILD?
  if (slide.id === 17) {
    const creations = [
      {
        name: 'Websites',
        desc: 'School portals, club showcases, and community notices.',
        image: KEYNOTE_IMAGES.platformGoogle,
        alt: 'Clean modern web portal and search browser interface',
      },
      {
        name: 'Applications',
        desc: 'Study planners, attendance tools, and flashcards.',
        image: KEYNOTE_IMAGES.platformConnectChat,
        alt: 'Interactive web and mobile communication applications',
      },
      {
        name: 'Calculators',
        desc: 'Physics formulas, stoichiometry, and grade trackers.',
        image: KEYNOTE_IMAGES.steamMath,
        alt: 'Mathematical instruments, precision tools, and formula calculations',
      },
      {
        name: 'Games',
        desc: 'Nepali language puzzles and math arcade challenges.',
        image: KEYNOTE_IMAGES.platformMetaSocial,
        alt: 'Interactive mobile games and visual digital screens',
      },
      {
        name: 'School Systems',
        desc: 'Digital library catalogs and science lab inventory.',
        image: KEYNOTE_IMAGES.steamTech,
        alt: 'Laptop software dashboard and tablet school management system',
      },
      {
        name: 'AI Chatbots',
        desc: 'Bilingual study helpers answering syllabus questions.',
        image: KEYNOTE_IMAGES.futureHorizon,
        alt: 'Intelligent future AI study helper horizon',
      },
    ];
    const activeCreation = creations[slide17Idx] ?? creations[0];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-6">
              <WordReveal text="What Can Students Build?" delay={0.1} />
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {creations.map((c, idx) => {
                const isActive = slide17Idx === idx;
                return (
                  <StaggerItem key={c.name} delay={0.16 + idx * 0.08}>
                    <button
                      type="button"
                      onMouseEnter={() => setSlide17Idx(idx)}
                      onFocus={() => setSlide17Idx(idx)}
                      onClick={() => setSlide17Idx(idx)}
                      className={`w-full text-left pt-3.5 pb-1 border-t transition-colors duration-200 cursor-pointer ${
                        isActive ? 'border-[#1A73E8]' : 'border-[#DADCE0] hover:border-slate-400'
                      }`}
                    >
                      <h2
                        className={`type-card-title transition-colors ${
                          isActive ? 'text-[#1A73E8]' : 'text-[#202124]'
                        }`}
                      >
                        {c.name}
                      </h2>
                      <p className="type-body mt-1">{c.desc}</p>
                    </button>
                  </StaggerItem>
                );
              })}
            </div>
          </div>

          <StaggerItem delay={0.32} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[340px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCreation.image}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <KeynoteImage
                    src={activeCreation.image}
                    alt={activeCreation.alt}
                    className="w-full h-full"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6 pointer-events-none">
                <p className="text-sm md:text-base text-white/95 max-w-lg leading-relaxed">
                  <span className="font-bold">{activeCreation.name}:</span> {activeCreation.desc}
                </p>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 18 — ROBOTICS AND ELECTRONICS
  if (slide.id === 18) {
    const hardware = [
      {
        part: 'Sensors',
        desc: 'Ultrasonic eyes, moisture probes, infrared & temperature detectors.',
        image: KEYNOTE_IMAGES.arduinoLab,
        alt: 'HC-SR04 ultrasonic sensor wired to breadboard and electronics lab',
      },
      {
        part: 'Microcontrollers & Arduino',
        desc: 'Compact programmable brains reading signals in milliseconds.',
        image: KEYNOTE_IMAGES.closingCircuitCraft,
        alt: 'Precision microcontroller board and electronic components on workbench',
      },
      {
        part: 'Motors & Actuators',
        desc: 'Precision servos and DC motors turning code into physical movement.',
        image: KEYNOTE_IMAGES.steamEng,
        alt: 'Mechanical gears, aluminum truss, and motorized engineering parts',
      },
      {
        part: 'Obstacle-Avoiding Robots',
        desc: 'Autonomous rovers measuring distance and steering safely.',
        image: KEYNOTE_IMAGES.openingRobotics,
        alt: 'Students building and testing an autonomous robotics rover',
      },
      {
        part: 'Smart Dustbins',
        desc: 'Touchless automated lids triggered cleanly by hand proximity.',
        image: KEYNOTE_IMAGES.topicSmartDustbin,
        alt: 'Student-built automated smart dustbin with ultrasonic sensor and Arduino',
      },
    ];
    const activeHardware = hardware[slide18Idx] ?? hardware[0];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124] mb-6">
              <WordReveal text="Robotics & Electronics" delay={0.1} />
            </h1>
            <div className="space-y-3">
              {hardware.map((h, idx) => {
                const isActive = slide18Idx === idx;
                return (
                  <StaggerItem key={h.part} delay={0.16 + idx * 0.08}>
                    <button
                      type="button"
                      onMouseEnter={() => setSlide18Idx(idx)}
                      onFocus={() => setSlide18Idx(idx)}
                      onClick={() => setSlide18Idx(idx)}
                      className={`w-full text-left pt-3 pb-1 border-t first:border-t-0 first:pt-0 transition-colors duration-200 cursor-pointer ${
                        isActive ? 'border-[#1A73E8]' : 'border-[#DADCE0] hover:border-slate-400'
                      }`}
                    >
                      <h2
                        className={`type-card-title transition-colors ${
                          isActive ? 'text-[#1A73E8]' : 'text-[#202124]'
                        }`}
                      >
                        {h.part}
                      </h2>
                      <p className="type-body mt-0.5">{h.desc}</p>
                    </button>
                  </StaggerItem>
                );
              })}
            </div>
          </div>

          <StaggerItem delay={0.28} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[340px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeHardware.image}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <KeynoteImage
                    src={activeHardware.image}
                    alt={activeHardware.alt}
                    className="w-full h-full"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6 pointer-events-none">
                <p className="text-sm md:text-base text-white/95 font-medium max-w-lg leading-relaxed">
                  <span className="font-bold">{activeHardware.part}:</span> {activeHardware.desc}
                </p>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 19 — THE IMPORTANCE OF ARTS
  if (slide.id === 19) {
    const artPillars = [
      {
        title: 'Creativity',
        desc: 'Asking unexpected questions engineers miss.',
        image: KEYNOTE_IMAGES.steamArts,
        alt: 'Creative studio desk with color palettes and artistic sketches',
      },
      {
        title: 'Graphic Design',
        desc: 'Typography, clarity, and visual hierarchy.',
        image: KEYNOTE_IMAGES.closingDesignTable,
        alt: 'Graphic layouts, typography, and visual design materials on studio table',
      },
      {
        title: 'UI / UX Design',
        desc: 'Making complex tools effortless for everyone.',
        image: KEYNOTE_IMAGES.designStudio,
        alt: 'Students sketching clean UI wireframes and user experiences',
      },
      {
        title: 'Storytelling',
        desc: 'Helping communities trust and adopt innovation.',
        image: KEYNOTE_IMAGES.platformYoutube,
        alt: 'Digital media and visual storytelling studio',
      },
      {
        title: 'Product Design',
        desc: 'Balancing beauty, comfort, and durability.',
        image: KEYNOTE_IMAGES.platformAppleCinema,
        alt: 'Sleek industrial product design hardware and aluminum craftsmanship',
      },
    ];
    const activeArt = artPillars[slide19Idx] ?? artPillars[0];

    return (
      <div className={wrapperClass}>
        <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch h-full min-h-0">
          <div className="lg:col-span-5 flex flex-col justify-center min-h-0">
            <h1 className="type-title text-[#202124]">
              <WordReveal text="Engineering makes it work. Arts makes people love it." delay={0.1} />
            </h1>
            <div className="mt-7 space-y-3">
              {artPillars.map((item, idx) => {
                const isActive = slide19Idx === idx;
                return (
                  <StaggerItem key={item.title} delay={0.18 + idx * 0.08}>
                    <button
                      type="button"
                      onMouseEnter={() => setSlide19Idx(idx)}
                      onFocus={() => setSlide19Idx(idx)}
                      onClick={() => setSlide19Idx(idx)}
                      className={`w-full text-left pt-3 pb-1 border-t first:border-t-0 first:pt-0 flex flex-wrap items-baseline gap-x-2 transition-colors duration-200 cursor-pointer ${
                        isActive ? 'border-[#1A73E8]' : 'border-[#DADCE0] hover:border-slate-400'
                      }`}
                    >
                      <span
                        className={`font-display font-bold text-base md:text-lg transition-colors ${
                          isActive ? 'text-[#1A73E8]' : 'text-[#202124]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-slate-400" aria-hidden="true">—</span>
                      <span className="type-body">{item.desc}</span>
                    </button>
                  </StaggerItem>
                );
              })}
            </div>
          </div>

          <StaggerItem delay={0.28} className="lg:col-span-7 min-h-0 hidden sm:flex items-center">
            <div className="relative w-full h-full min-h-[340px] max-h-[76dvh] rounded-2xl overflow-hidden border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeArt.image}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <KeynoteImage
                    src={activeArt.image}
                    alt={activeArt.alt}
                    className="w-full h-full"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6 pointer-events-none">
                <p className="text-sm md:text-base text-white/95 max-w-lg leading-relaxed">
                  <span className="font-bold">{activeArt.title}:</span> {activeArt.desc}
                </p>
              </div>
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 20 — PRACTICAL STEAM PROJECTS
  if (slide.id === 20) {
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
                    <div className="p-3 pb-0 h-[clamp(170px,26dvh,275px)] w-full">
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

  // SLIDE 21 — STEAM AND ENTREPRENEURSHIP
  if (slide.id === 21) {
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
        <div className="max-w-[1600px] w-full mx-auto space-y-7 lg:space-y-8">
          <div>
            <h1 className="type-display text-[#202124]">
              <WordReveal text="From Prototype to Community Impact" delay={0.1} />
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch">
            {stages.map((st, idx) => (
              <StaggerItem
                key={st.title}
                delay={0.14 + idx * 0.12}
                className={`p-5 md:p-6 min-h-[clamp(150px,21dvh,215px)] rounded-xl border flex flex-col justify-between ${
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

  // SLIDE 22 — THE FUTURE OF STEAM
  if (slide.id === 22) {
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
        <div className="max-w-[1600px] w-full mx-auto space-y-8 lg:space-y-10">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 lg:gap-y-10">
            {horizons.map((h, idx) => (
              <StaggerItem
                key={h.title}
                delay={0.18 + idx * 0.12}
                className="pt-5 border-t border-[#DADCE0]"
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

  // SLIDE 23 — OUR STEAM VISION
  if (slide.id === 23) {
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

  // SLIDE 24 — A QUESTION TO BEGIN (THINKER REFLECTION BEFORE CLOSING)
  if (slide.id === 24) {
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
                className="px-5 py-2.5 rounded-xl bg-[#202124] hover:bg-slate-800 text-white text-sm font-medium transition-colors cursor-pointer"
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
            <div className="h-[clamp(280px,56dvh,600px)] w-full rounded-2xl overflow-hidden border border-[#e2e8f0] bg-white p-1.5 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <KeynoteImage
                src={KEYNOTE_IMAGES.thinkerStudent}
                alt={slide.imageAlt || 'Thoughtful student thinker seated by a sunlit window reflecting on future creations'}
                className="w-full h-full rounded-xl"
                imgClassName="rounded-xl"
                priority
              />
            </div>
          </StaggerItem>
        </div>
      </div>
    );
  }

  // SLIDE 25 — CLOSING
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
