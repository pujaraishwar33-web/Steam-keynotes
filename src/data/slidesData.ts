export interface PresenterNotes {
  mainExplanation: string;
  whatToSay: string;
  realWorldExample: string;
  questionForStudents: string;
  suggestedInteraction: string;
}

export interface SlideMeta {
  id: number;
  title: string;
  kicker: string;
  theme: 'dark' | 'light';
  transition: 'fade' | 'slide' | 'zoom' | 'parallax';
  image?: string;
  imageAlt?: string;
  summary: string;
  bullets: string[];
  notes: PresenterNotes;
}

export const KEYNOTE_IMAGES = {
  openingRobotics: import.meta.env.BASE_URL + 'src/assets/images/keynote_opening_robotics_1795939188297.jpg',
  nepalHydropower: import.meta.env.BASE_URL + 'src/assets/images/nepal_hydropower_solar_1795939188820.jpg',
  arduinoLab: import.meta.env.BASE_URL + 'src/assets/images/arduino_electronics_lab_1795939189868.jpg',
  smartAgriculture: import.meta.env.BASE_URL + 'src/assets/images/smart_agriculture_iot_1795939189094.jpg',
  designStudio: import.meta.env.BASE_URL + 'src/assets/images/students_design_studio_1795939189972.jpg',
  futureHorizon: import.meta.env.BASE_URL + 'src/assets/images/future_closing_horizon_1795939190091.jpg',
  closingBuilders: import.meta.env.BASE_URL + 'src/assets/images/closing_future_builders_1796303311804.jpg',
  closingCircuitCraft: import.meta.env.BASE_URL + 'src/assets/images/closing_circuit_craft_1796303311728.jpg',
  closingDesignTable: import.meta.env.BASE_URL + 'src/assets/images/closing_design_table_1796303313057.jpg',
} as const;

export interface KeynoteSection {
  id: 'pillars' | 'applications' | 'projects' | 'future';
  part: string;
  title: string;
  pauseCue: string;
  slideIds: number[];
  accentBg: string;
  accentText: string;
}

export const KEYNOTE_SECTIONS: KeynoteSection[] = [
  {
    id: 'pillars',
    part: 'Part 01',
    title: 'Foundations & Pillars',
    pauseCue: 'Opening & Core STEAM Disciplines',
    slideIds: [1, 2, 3, 4, 5],
    accentBg: 'bg-[#1A73E8]',
    accentText: 'text-[#1A73E8]',
  },
  {
    id: 'applications',
    part: 'Part 02',
    title: 'Real-World Applications',
    pauseCue: 'From Everyday Life & Nepal to Code & Robotics',
    slideIds: [6, 7, 8, 9, 10, 11],
    accentBg: 'bg-[#059669]',
    accentText: 'text-[#059669]',
  },
  {
    id: 'projects',
    part: 'Part 03',
    title: 'Design, Math & Projects',
    pauseCue: 'Engineering Process, Craft & Student Builds',
    slideIds: [12, 13, 14, 15, 16],
    accentBg: 'bg-[#D97706]',
    accentText: 'text-[#D97706]',
  },
  {
    id: 'future',
    part: 'Part 04',
    title: 'Future Outlook & Action',
    pauseCue: 'Frontiers Ahead & Call to Build',
    slideIds: [17, 18, 19, 20],
    accentBg: 'bg-[#7C3AED]',
    accentText: 'text-[#7C3AED]',
  },
];

export function getSlideSection(slideId: number): KeynoteSection {
  return (
    KEYNOTE_SECTIONS.find((section) => section.slideIds.includes(slideId)) ??
    KEYNOTE_SECTIONS[0]
  );
}

export const SLIDES_DATA: SlideMeta[] = [
  {
    id: 1,
    title: 'STEAM Education',
    kicker: 'Grades 6–12 Orientation Keynote',
    theme: 'light',
    transition: 'zoom',
    image: KEYNOTE_IMAGES.openingRobotics,
    imageAlt: 'Nepali secondary students collaborating around a robotics prototype on stage',
    summary: 'IMAGINE. CREATE. INNOVATE. A new way of learning, thinking, and solving real-world problems.',
    bullets: [
      'Tagline: IMAGINE. CREATE. INNOVATE.',
      'Audience: Students of Grades 6–12',
      'Presenter: Ishwar Pujara, STEAM Club Secretary',
      'Durgalaxmi Model Secondary School, Attariya, Nepal',
    ],
    notes: {
      mainExplanation: 'Welcome students, teachers, and school leaders to the STEAM Education Orientation at Durgalaxmi Model Secondary School.',
      whatToSay: 'Good morning everyone! Today is not about memorizing another textbook chapter. Today we explore how you can move from simply using technology to designing and building the future right here in Attariya.',
      realWorldExample: 'Every smartphone in this room, every bridge across Kailali, and every clean energy plant in Nepal started with someone asking "What if we built this better?"',
      questionForStudents: 'How many of you used a mobile app, rode a bicycle, or turned on a light this morning?',
      suggestedInteraction: 'Ask students to raise their hands if they have ever taken apart a toy or wondered how a phone works.',
    },
  },
  {
    id: 2,
    title: 'A Question to Begin',
    kicker: 'Opening Spark',
    theme: 'light',
    transition: 'fade',
    image: KEYNOTE_IMAGES.futureHorizon,
    imageAlt: 'Earth curvature at orbital sunrise with delicate atmospheric blue light',
    summary: 'What will you create to change the world?',
    bullets: [
      'Every major breakthrough began as a single student question.',
      'Curiosity turns everyday problems into practical inventions.',
      'Your classroom ideas can grow into real community impact.',
    ],
    notes: {
      mainExplanation: 'Pause on this single question to shift students from passive listeners into active thinkers.',
      whatToSay: 'Before we define STEAM, I want you to hold one question in your mind for the next thirty minutes: What will you create to change the world—starting right here in our school and community?',
      realWorldExample: 'Teenage students worldwide have invented low-cost water filters, early wildfire detectors, and mobile study tools for rural schools.',
      questionForStudents: 'If you could solve one everyday problem in Attariya or at our school using technology or design, what would it be?',
      suggestedInteraction: 'Give students 15 seconds of quiet reflection, then take 2–3 quick one-sentence ideas from the audience.',
    },
  },
  {
    id: 3,
    title: 'What Is STEAM?',
    kicker: 'The Integrated Mindset',
    theme: 'light',
    transition: 'slide',
    image: KEYNOTE_IMAGES.designStudio,
    imageAlt: 'Students sketching wireframes and structural models together at a studio table',
    summary: 'Science, Technology, Engineering, Arts, and Mathematics working together as one creative mindset.',
    bullets: [
      'Science — Understanding how nature and the physical world work',
      'Technology — Using digital tools, code, and systems to amplify ideas',
      'Engineering — Designing and building reliable real-world solutions',
      'Arts — Bringing human empathy, visual design, and storytelling',
      'Mathematics — Modeling patterns, logic, data, and precision',
    ],
    notes: {
      mainExplanation: 'Explain that STEAM is not five separate textbooks; it is what happens when all five disciplines collaborate on one problem.',
      whatToSay: 'In school, we often study Physics in one period, Math in the next, and Art in another. In the real world, they never work alone. STEAM brings Science, Technology, Engineering, Arts, and Mathematics to the same table.',
      realWorldExample: 'Building a weather app requires Science (atmospheric data), Tech (coding), Engineering (sensors), Arts (clean UI), and Math (forecast statistics).',
      questionForStudents: 'Which of the five letters—S, T, E, A, or M—excites you most right now?',
      suggestedInteraction: 'Click through each S-T-E-A-M letter on screen so students see how each discipline contributes to one shared product.',
    },
  },
  {
    id: 4,
    title: 'The Five Pillars',
    kicker: 'Foundations of Innovation',
    theme: 'light',
    transition: 'parallax',
    summary: 'Each pillar answers a distinct question: Why it happens, what tools we use, how we build it, how it feels, and how we measure it.',
    bullets: [
      'Science: Inquiry, experiments, observation, and natural laws',
      'Technology: Computing, software, sensors, and automation',
      'Engineering: Prototyping, structures, constraints, and testing',
      'Arts: Aesthetics, user experience, communication, and empathy',
      'Mathematics: Geometry, algorithms, statistics, and optimization',
    ],
    notes: {
      mainExplanation: 'Introduce each of the five pillars sequentially so students grasp both theory and real application.',
      whatToSay: 'Let us look at each pillar one by one. Science asks WHY. Technology builds the TOOLS. Engineering constructs the SYSTEM. Arts makes it HUMAN. Mathematics proves it WORKS.',
      realWorldExample: 'An electric bus uses battery chemistry (S), motor controllers (T), chassis design (E), passenger ergonomics (A), and range calculations (M).',
      questionForStudents: 'What happens to a product if we remove Arts—or remove Mathematics?',
      suggestedInteraction: 'Pause briefly as each pillar card reveals on stage so the audience reads one pillar at a time.',
    },
  },
  {
    id: 5,
    title: 'Why Is STEAM Important?',
    kicker: 'Future-Ready Capabilities',
    theme: 'light',
    transition: 'slide',
    summary: 'Developing critical thinking, creativity, teamwork, communication, problem-solving, and innovation.',
    bullets: [
      'Critical Thinking — Questioning assumptions and verifying evidence',
      'Creativity — Generating original approaches beyond memorized steps',
      'Teamwork — Combining diverse student strengths on shared builds',
      'Communication — Explaining complex technical ideas clearly',
      'Problem-Solving — Breaking daunting challenges into testable steps',
      'Innovation — Turning working prototypes into lasting value',
    ],
    notes: {
      mainExplanation: 'Connect STEAM education directly to life skills that matter in every career, not only engineering.',
      whatToSay: 'Jobs in the next decade will not reward people who only memorize facts—computers already store facts. The world rewards students who can think critically, collaborate, communicate, and solve unfamiliar problems.',
      realWorldExample: 'During a science exhibition, a great team needs a builder, a coder, a designer, and a speaker who can explain the project to judges.',
      questionForStudents: 'Which skill is harder: solving a math problem on paper, or agreeing on one design inside a 4-person team?',
      suggestedInteraction: 'Click one or two skill cards to highlight their real-world value during discussion.',
    },
  },
  {
    id: 6,
    title: 'STEAM in Everyday Life',
    kicker: 'Hidden Systems Around Us',
    theme: 'light',
    transition: 'zoom',
    image: KEYNOTE_IMAGES.smartAgriculture,
    imageAlt: 'Smart agricultural IoT monitoring station in lush green terraced hills',
    summary: 'Smartphones, cricket, agriculture, buildings, healthcare, and transportation all run on STEAM.',
    bullets: [
      'Smartphones — Touch sensors, lithium batteries, GPS math, and UI design',
      'Cricket — Ball-tracking aerodynamics, Hawk-Eye geometry, and player analytics',
      'Agriculture — Soil moisture probes, drip irrigation, and yield forecasting',
      'Buildings — Earthquake-resistant trusses and thermal architecture',
      'Healthcare — Digital diagnostics, medical imaging, and prosthetics',
      'Transportation — Electric drivetrains, traffic routing, and safety systems',
    ],
    notes: {
      mainExplanation: 'Make STEAM relatable by showing that students already interact with it constantly.',
      whatToSay: 'Look around you—STEAM is not locked inside a university lab. When you watch a cricket match on TV and see ball-tracking speed and spin angles, that is Physics, Cameras, Software, Design, and Geometry working live.',
      realWorldExample: 'Hawk-Eye cricket technology uses high-speed cameras and 3D triangulation math to predict whether a ball would hit the stumps in milliseconds.',
      questionForStudents: 'Next time you check Google Maps or watch cricket, can you spot which two STEAM pillars are working behind the screen?',
      suggestedInteraction: 'Ask cricket fans in the auditorium how DRS ball-tracking works.',
    },
  },
  {
    id: 7,
    title: 'STEAM in Nepal',
    kicker: 'Local Innovation, National Impact',
    theme: 'light',
    transition: 'parallax',
    image: KEYNOTE_IMAGES.nepalHydropower,
    imageAlt: 'Modern hydroelectric dam and solar panels in Himalayan mountain valleys of Nepal',
    summary: 'Smart irrigation, hydropower, solar energy, flood warning, water purification, and digital education.',
    bullets: [
      'Smart Irrigation — Automated soil-moisture watering for Terai and hill farms',
      'Hydropower — Harnessing Himalayan rivers with turbine engineering',
      'Solar Energy — Clean microgrids powering remote schools and clinics',
      'Flood Early Warning — Ultrasonic river sensors alerting Kailali & Terai communities',
      'Water Purification — Biosand & UV filtration for safe drinking water',
      'Digital Education — Interactive offline & online learning platforms across Nepal',
    ],
    notes: {
      mainExplanation: 'Bring STEAM home to Nepal and specifically Kailali / Sudurpashchim Province.',
      whatToSay: 'We do not have to travel to Silicon Valley to see why STEAM matters. Here in Nepal, our rivers generate hydropower, our Terai plains need smart irrigation, and river communities need reliable flood early-warning systems.',
      realWorldExample: 'Low-cost ultrasonic river-level sensors connected to GSM modules can send SMS flood alerts minutes or hours before water reaches villages in Kailali.',
      questionForStudents: 'Which of these six challenges—clean water, flood safety, farming, or clean energy—affects families right here in Attariya?',
      suggestedInteraction: 'Switch between the Hydropower & Solar scene and Smart Agriculture scene using the image toggle.',
    },
  },
  {
    id: 8,
    title: 'What Is Programming?',
    kicker: 'Logic in Motion',
    theme: 'light',
    transition: 'slide',
    summary: 'IDEA → INSTRUCTIONS → CODE → COMPUTER ACTION → RESULT.',
    bullets: [
      '01. Idea — Define the real problem and desired outcome clearly',
      '02. Instructions — Break the idea into exact step-by-step logic',
      '03. Code — Translate human logic into a language computers read',
      '04. Computer Action — Processor executes conditions and loops rapidly',
      '05. Result — A real alert, screen update, or robotic motion happens',
    ],
    notes: {
      mainExplanation: 'Demystify programming so Grade 6–12 beginners see it as structured thinking rather than scary symbols.',
      whatToSay: 'Many students think coding is typing mysterious green text. In reality, programming is simply explaining your idea to a computer in clear, unambiguous steps: Idea, Instructions, Code, Action, Result.',
      realWorldExample: 'In a flood monitor: Idea = warn people early. Instruction = if river level exceeds 2.5m, sound siren. Code = if (level > 2.5) alarmOn(). Result = lives protected.',
      questionForStudents: 'If you tell a robot "make tea" without exact steps, what could go wrong?',
      suggestedInteraction: 'Use the interactive pipeline step buttons (or water-level slider) on this slide to show how changing an input immediately changes the code action and result.',
    },
  },
  {
    id: 9,
    title: 'Programming Learning Path',
    kicker: 'Grades 6–12 Roadmap',
    theme: 'light',
    transition: 'slide',
    summary: 'A structured progression from visual logic in Grade 6 to AI and robotics in Grade 12.',
    bullets: [
      'Grades 6–7: Scratch & block coding — loops, events, interactive stories, logic',
      'Grades 8–9: HTML, CSS, JavaScript & basic electronics — websites and LED sensors',
      'Grades 10–12: Python, C/C++, web development, robotics & AI systems',
    ],
    notes: {
      mainExplanation: 'Reassure every grade level that there is a clear, achievable starting point.',
      whatToSay: 'Whether you are in Grade 6 today or preparing for Grade 12 boards, you have a clear path. Start with visual blocks in Grades 6–7, move to web creation and circuits in 8–9, and master Python, C++, robotics, and AI in 10–12.',
      realWorldExample: 'A student who builds a quiz game in Scratch in Grade 6 can build our school club website by Grade 9 and an Arduino robot by Grade 11.',
      questionForStudents: 'Raise your hand if you have tried Scratch, HTML, or Python already—even just once!',
      suggestedInteraction: 'Point to each grade tier as it animates into view and invite students to identify their starting tier.',
    },
  },
  {
    id: 10,
    title: 'What Can Students Build?',
    kicker: 'From Learner to Creator',
    theme: 'light',
    transition: 'zoom',
    image: KEYNOTE_IMAGES.openingRobotics,
    imageAlt: 'Students testing robotics hardware and software on a laptop together',
    summary: 'Websites, applications, calculators, games, school systems, and AI chatbots.',
    bullets: [
      'School & Club Websites — News, science fair galleries, and study notes',
      'Mobile & Web Applications — Attendance trackers, flashcard apps, unit converters',
      'Smart Calculators — Physics, chemistry molar mass, and EMI calculators',
      'Educational Games — Nepali vocabulary quizzes and math speed challenges',
      'School Management Systems — Library book checkouts and lab inventory',
      'AI Chatbots — Bilingual study helpers trained on syllabus topics',
    ],
    notes: {
      mainExplanation: 'Show tangible, motivating projects that secondary school students can actually build and share with peers.',
      whatToSay: 'You do not need to wait until university to build real software. Students just like you build library trackers, physics calculators, educational games, and smart chatbots right in school clubs.',
      realWorldExample: 'Imagine building a Durgalaxmi Library Finder app so every student can check if a science book is available in 3 seconds.',
      questionForStudents: 'Which of these six things would you want to build first with your friends?',
      suggestedInteraction: 'Take a quick show-of-hands poll across websites, games, robots, and AI assistants.',
    },
  },
  {
    id: 11,
    title: 'Robotics and Electronics',
    kicker: 'Hardware Meets Code',
    theme: 'light',
    transition: 'parallax',
    image: KEYNOTE_IMAGES.arduinoLab,
    imageAlt: 'Arduino microcontroller connected to ultrasonic distance sensor and servo motor',
    summary: 'Sensors, motors, microcontrollers, Arduino, obstacle-avoiding robots, and smart dustbins.',
    bullets: [
      'Sensors — Ultrasonic distance, soil moisture, temperature, and IR eyes',
      'Microcontrollers — Arduino Uno & ESP32 acting as the compact brain',
      'Motors & Actuators — Servo arms, DC wheels, and water pump relays',
      'Obstacle-Avoiding Robot — Measures distance with sound waves and steers',
      'Smart Dustbin — Automatically opens lid when a hand approaches',
    ],
    notes: {
      mainExplanation: 'Highlight how affordable electronics like Arduino turn software logic into physical motion.',
      whatToSay: 'When code leaves the screen and enters motors and sensors, robotics is born. With one Arduino board, an ultrasonic sensor, and a servo motor, you can build a touchless smart dustbin or a robot that navigates around obstacles.',
      realWorldExample: 'An ultrasonic sensor (HC-SR04) sends a silent sound pulse, measures how fast the echo returns, and calculates exact distance in centimeters.',
      questionForStudents: 'Where else in our school could a distance sensor or motion sensor save energy or improve hygiene?',
      suggestedInteraction: 'Point directly to the Arduino, breadboard, ultrasonic sensor, and servo gears in the macro photograph.',
    },
  },
  {
    id: 12,
    title: 'Engineering Design Process',
    kicker: 'How Builders Work',
    theme: 'light',
    transition: 'slide',
    summary: 'Problem → Imagine → Plan → Build → Test → Improve → Share.',
    bullets: [
      '01. Problem — Identify who needs help and what constraints exist',
      '02. Imagine — Brainstorm multiple bold ideas without judging early',
      '03. Plan — Sketch diagrams, list parts, and assign team roles',
      '04. Build — Assemble a fast working prototype',
      '05. Test — Measure what works and where it fails',
      '06. Improve — Fix weak points and iterate calmly',
      '07. Share — Present findings so others can learn and scale it',
    ],
    notes: {
      mainExplanation: 'Teach students that failure during Testing is normal and essential—improvement is built into the cycle.',
      whatToSay: 'Great engineers rarely get it right on the first try. They follow a disciplined loop: define the Problem, Imagine solutions, Plan, Build a prototype, Test it honestly, Improve what broke, and Share it with the world.',
      realWorldExample: 'If a model bridge collapses under 2 kg during Testing, you have not failed—you discovered exactly which joint needs triangular bracing during Improve.',
      questionForStudents: 'Which step do people skip most often—Planning or Testing?',
      suggestedInteraction: 'Click through steps 1 to 7 on the interactive cycle to walk the auditorium through one complete loop.',
    },
  },
  {
    id: 13,
    title: 'Mathematics Beyond Numbers',
    kicker: 'The Hidden Language',
    theme: 'light',
    transition: 'fade',
    summary: 'Cricket statistics, architecture, AI, finance, science, and engineering.',
    bullets: [
      'Cricket Statistics — Strike rates, wagon wheels, and win-probability curves',
      'Architecture — Triangular trusses, symmetry, and Golden Ratio proportions',
      'Artificial Intelligence — Matrices, probability, and gradient optimization',
      'Finance — Compound interest, budgeting, and risk modeling',
      'Science & Engineering — Trajectories, wave equations, and structural load',
    ],
    notes: {
      mainExplanation: 'Break the myth that math is only memorizing formulas for exams; show it as the language behind sports, AI, and design.',
      whatToSay: 'Students often ask, "Where will I ever use algebra or geometry?" The answer is everywhere: AI neural networks are pure linear algebra and calculus; bridge trusses are pure geometry; cricket strategy is pure statistics.',
      realWorldExample: 'When Nepal plays an international T20 match, analysts compute required run rates and bowler economy graphs ball by ball using real-time statistics.',
      questionForStudents: 'Have you ever noticed why roof trusses and towers always use triangles instead of squares?',
      suggestedInteraction: 'Switch between the Cricket Stats, Architecture, and AI math lenses to change the live geometric diagram.',
    },
  },
  {
    id: 14,
    title: 'The Importance of Arts',
    kicker: 'Why the "A" Matters',
    theme: 'light',
    transition: 'parallax',
    image: KEYNOTE_IMAGES.designStudio,
    imageAlt: 'Students sketching UI wireframes and product prototypes on large studio sheets',
    summary: 'Creativity, graphic design, UI/UX, storytelling, and product design turn inventions into human experiences.',
    bullets: [
      'Creativity — Asking unconventional questions engineers might overlook',
      'Graphic Design — Clear typography, color hierarchy, and visual clarity',
      'UI/UX Design — Making apps effortless for grandparents and children alike',
      'Storytelling — Helping communities understand and trust new technology',
      'Product Design — Balancing ergonomics, beauty, and durability',
    ],
    notes: {
      mainExplanation: 'Celebrate creative, artistic, and visual thinkers—show them they are essential leaders in STEAM.',
      whatToSay: 'Science and engineering can make something functional, but Arts makes it usable, memorable, and loved. Without UI/UX design and storytelling, even brilliant technology fails to reach people.',
      realWorldExample: 'People choose clean, intuitive apps not because the code underneath is longer, but because the interface feels clear, welcoming, and human.',
      questionForStudents: 'Think of your favorite app or phone—what makes it pleasant to use every day?',
      suggestedInteraction: 'Invite students who love drawing, writing, or photography to join the STEAM Club as UI/UX and storytelling leads.',
    },
  },
  {
    id: 15,
    title: 'Practical STEAM Projects',
    kicker: 'Build This Semester',
    theme: 'light',
    transition: 'slide',
    summary: 'Concrete beginner, intermediate, and advanced projects students can start immediately.',
    bullets: [
      'Beginner — Solar oven, water filtration bottle, Scratch quiz, HTML club page',
      'Intermediate — Arduino smart dustbin, soil moisture alert, physics simulator',
      'Advanced — Obstacle-avoiding rover, flood warning IoT node, AI study tutor',
    ],
    notes: {
      mainExplanation: 'Give students actionable project ideas grouped by readiness level so everyone feels invited.',
      whatToSay: 'Every student in this hall can start a real project this month. Beginners can build clean water filters or Scratch games; intermediate builders can wire Arduino sensors; advanced teams can tackle IoT flood alerts or AI tutors.',
      realWorldExample: 'A rainwater quality & filtration model costs almost nothing to prototype yet teaches chemistry, fluid mechanics, and presentation skills.',
      questionForStudents: 'Which tier—Beginner, Intermediate, or Advanced—would your team pick for our upcoming school exhibition?',
      suggestedInteraction: 'Toggle between the Beginner, Intermediate, and Advanced project tabs on screen.',
    },
  },
  {
    id: 16,
    title: 'STEAM and Entrepreneurship',
    kicker: 'From Prototype to Impact',
    theme: 'light',
    transition: 'slide',
    summary: 'Problem → Idea → Prototype → Feedback → Improvement → Product → Impact.',
    bullets: [
      '01. Problem — Find an urgent pain point people actually experience',
      '02. Idea — Craft a clear, affordable, feasible solution',
      '03. Prototype — Build the simplest testable version fast',
      '04. Feedback — Put it in real users’ hands and listen carefully',
      '05. Improvement — Refine usability, cost, and reliability',
      '06. Product — Package it cleanly for real adoption',
      '07. Impact — Create jobs, save resources, and uplift communities',
    ],
    notes: {
      mainExplanation: 'Show how technical builds connect to leadership, economics, and real-world entrepreneurship.',
      whatToSay: 'An invention sitting on a shelf helps no one. Entrepreneurship is the bridge that carries a student prototype through real user feedback until it becomes a dependable product creating impact across Nepal.',
      realWorldExample: 'A student-designed solar dryer for local farmers starts as a wooden box prototype, improves after farmer feedback, and grows into a sustainable local business.',
      questionForStudents: 'Who should test your prototype first—only your best friend, or someone who actually faces the problem?',
      suggestedInteraction: 'Step through the 7-stage venture pipeline and highlight how Feedback drives Improvement.',
    },
  },
  {
    id: 17,
    title: 'The Future of STEAM',
    kicker: 'Horizons Ahead',
    theme: 'light',
    transition: 'zoom',
    image: KEYNOTE_IMAGES.futureHorizon,
    imageAlt: 'Orbital sunrise horizon symbolizing global technological frontiers',
    summary: 'Artificial Intelligence, Robotics, Data Science, Software Engineering, Research, and Entrepreneurship.',
    bullets: [
      'Artificial Intelligence — Intelligent systems assisting medicine, farming, and learning',
      'Autonomous Robotics — Precision machines in disaster rescue and manufacturing',
      'Data Science — Turning climate, health, and economic data into clarity',
      'Software Engineering — Digital infrastructure connecting communities globally',
      'Scientific Research — Clean energy materials, biotech, and space exploration',
      'Entrepreneurship — Youth-led ventures solving local and global challenges',
    ],
    notes: {
      mainExplanation: 'Paint an inspiring, realistic picture of the career landscape awaiting Grades 6–12 students.',
      whatToSay: 'Over the next decade, AI, Robotics, Data Science, Software, Research, and Entrepreneurship will reshape every field—from farming in Kailali to orbital engineering. You can be the generation leading that wave in Nepal.',
      realWorldExample: 'Today, a software engineer or data scientist in Nepal can collaborate with research teams anywhere in the world—or build solutions tailored specifically for Nepali farmers and students.',
      questionForStudents: 'Which future field sounds most exciting to explore over the next five years?',
      suggestedInteraction: 'Let the six future domains enter sequentially while keeping the room focused on possibility.',
    },
  },
  {
    id: 18,
    title: 'Interactive Student Challenge',
    kicker: 'Live Auditorium Workshop',
    theme: 'light',
    transition: 'fade',
    summary: 'Challenge: Solve a water-wastage problem in our school using STEAM thinking.',
    bullets: [
      'Observation: Taps left running and overhead tanks overflowing daily',
      'Constraints: Low cost, reliable power, easy maintenance for school staff',
      'STEAM Solution: Ultrasonic tank level sensor + automated valve + alert display',
    ],
    notes: {
      mainExplanation: 'Run a brief 60-second live thinking exercise right in the auditorium.',
      whatToSay: 'Let us practice right now. Imagine our school loses hundreds of liters of clean water every week from overflowing tanks and taps left open. In pairs, think for 30 seconds: how would you design a solution using STEAM?',
      realWorldExample: 'An ultrasonic sensor mounted above the water tank triggers a relay to shut off the pump at 95% full, while a spring-loaded or IR sensor tap prevents sink waste.',
      questionForStudents: 'Who wants to share their 15-second solution idea before we reveal our sample blueprint?',
      suggestedInteraction: 'Start the built-in 60-second timer, gather 2 student ideas, then click through the 3 reveal steps (Problem -> Brainstorm -> Sample Blueprint).',
    },
  },
  {
    id: 19,
    title: 'Our STEAM Vision',
    kicker: 'Durgalaxmi STEAM Club',
    theme: 'light',
    transition: 'parallax',
    image: KEYNOTE_IMAGES.openingRobotics,
    imageAlt: 'Students collaborating together on a technical build on stage',
    summary: 'Learning by doing, teamwork, experimentation, innovation, and community impact.',
    bullets: [
      'Learning by Doing — Hands-on workshops over passive memorization',
      'Teamwork — Coders, artists, scientists, and speakers building together',
      'Experimentation — Safe space to test bold ideas and learn from errors',
      'Innovation — Practical prototypes tailored to local needs',
      'Community Impact — Sharing knowledge across Attariya and beyond',
    ],
    notes: {
      mainExplanation: 'Share the concrete culture and values of the STEAM Club at Durgalaxmi Model Secondary School.',
      whatToSay: 'Our STEAM Club at Durgalaxmi Model Secondary School exists for one purpose: to give every curious student—from Grade 6 to Grade 12—a place to learn by doing, experiment fearlessly, work as a team, and serve our community.',
      realWorldExample: 'Every weekly club session pairs younger students with senior mentors so skills pass forward continuously across grades.',
      questionForStudents: 'What kind of workshop should our STEAM Club host first this month?',
      suggestedInteraction: 'Invite interested students to sign up after the orientation and pitch their first project idea.',
    },
  },
  {
    id: 20,
    title: "Don't Just Imagine the Future.",
    kicker: 'Keynote Closing',
    theme: 'light',
    transition: 'zoom',
    image: KEYNOTE_IMAGES.closingBuilders,
    imageAlt: 'Students testing a solar rover against golden Himalayan peaks at dawn',
    summary: "DON'T JUST IMAGINE THE FUTURE. BUILD IT. THANK YOU.",
    bullets: [
      "DON'T JUST IMAGINE THE FUTURE.",
      'BUILD IT.',
      'THANK YOU.',
      'Ishwar Pujara · STEAM Club Secretary · Durgalaxmi Model Secondary School, Attariya, Nepal',
    ],
    notes: {
      mainExplanation: 'Deliver a memorable, confident closing call-to-action.',
      whatToSay: 'Ideas are powerful, but action changes lives. Do not just imagine the future—build it, right here at Durgalaxmi Model Secondary School. Thank you so much for your energy and curiosity today!',
      realWorldExample: 'Every great engineer, scientist, and designer started with a single first build in a school club.',
      questionForStudents: 'Open the floor for Q&A and STEAM Club registration.',
      suggestedInteraction: 'Pause on "BUILD IT." for applause, then invite questions from students and teachers.',
    },
  },
];
