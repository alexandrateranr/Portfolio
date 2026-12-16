export const METADATA = {
  title: "Alexandra Terán | HCI, UX/UI & Frontend Portfolio",
  description: "Welcome to my portfolio website.",
  siteUrl: "https://www.alexandrateran.com",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Works",
    ref: "works",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Timeline",
    ref: "timeline",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const TYPED_STRINGS = [
  "I am a UX/UI Designer",
  "I develop modern frontend apps",
  "I design dynamic user experiences",
  "I design and develop motion",
];

export const EMAIL = "alexteranr@gmail.com";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/alexandra-teran-503222283",
  github: "https://github.com/alexandrateranr",
  instagram: "https://www.instagram.com/alexandrateran.r/",
};

export interface IPersona {
  name: string;
  ageAndRole: string;
  goal: string;
  frustration: string;
}

export interface ICaseStudy {
  tagline: string;
  problem: string;
  solution: string;
  innovationAngle?: string;
  researchSummary: {
    participants: string;
    keyFindings: string[];
  };
  personas: IPersona[];
  coreFlows: {
    step: string;
    title: string;
    description: string;
  }[];
  wireframesImage?: string;
  finalScreensImages?: { src: string; caption: string }[];
  usabilityTesting: {
    summary: string;
    iterations: {
      issue: string;
      fix: string;
      beforeImage?: string;
      afterImage?: string;
    }[];
  };
}

export interface IProject {
  slug: string;
  type: "case-study" | "frontend";
  name: string;
  role: string;
  timeline: string;
  image: string;
  blurImage: string;
  description: string;
  gradient: [string, string];
  url: string;
  liveUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
  videoUrl?: string;
  videoSpeed?: number;
  tech: string[];
  highlights?: string[];
  caseStudy?: ICaseStudy;
}

export const PROJECTS: IProject[] = [
  {
    slug: "waywell",
    type: "case-study",
    name: "WayWell - Goal-Adaptive Nutrition & Wellbeing App",
    role: "UX/UI Designer & Frontend Developer",
    timeline: "2026",
    image: "/projects/waywell.png",
    blurImage: "/projects/blur/figgen-blur.jpg",
    description:
      "A mobile-first nutrition and wellbeing app that pairs daily calorie and deficit tracking with barcode ingredient lookups, showing what is inside packaged food and how each ingredient affects the body.",
    gradient: ["#1F4E5F", "#0F2933"],
    url: "/projects/waywell",
    liveUrl: "https://alexandrateranr.github.io/Waywell/",
    githubUrl: "https://github.com/alexandrateranr/Waywell",
    tech: ["react", "typescript", "tailwind"],
    caseStudy: {
      tagline:
        "Clear daily calorie tracking and plain-language ingredient breakdowns without the clutter of traditional diet apps.",
      problem:
        "Most nutrition and fitness apps assume users want to weigh every ingredient and read dense macro spreadsheets. When someone scans a packaged snack, they usually get a wall of numbers with zero explanation of what the ingredients actually do in their body, which makes it hard to stay consistent.",
      solution:
        "I designed and built WayWell as a focused mobile web app (393x852 viewport) that adapts to whether a user wants to lose weight, gain muscle, or simply eat healthier. It combines a clear daily calorie and deficit tracker, a home-screen entry for personalized plans and AI options, and a barcode scanner that explains ingredients in plain language.",
      innovationAngle:
        "Built from initial Figma flows into a live React and TypeScript prototype to explore how everyday consumer health tools can reduce cognitive load while keeping a clear path toward freemium personalized plans.",
      researchSummary: {
        participants:
          "Competitive review of popular calorie trackers alongside informal feedback from students and working adults trying to manage weight or improve eating habits.",
        keyFindings: [
          "Standard barcode scanners show calories and macros, but people still could not tell what unfamiliar ingredients were or how they acted in the body.",
          "Strict food logging felt exhausting after a few days; users responded better to seeing a simple daily calorie budget and remaining deficit at a glance.",
          "People with different goals (losing weight versus building muscle) needed the interface to shift its focus instead of showing the exact same metrics to everyone.",
          "Packing too many numbers onto the home screen made mobile layouts feel stressful, especially for older or less tech-focused users.",
        ],
      },
      personas: [
        {
          name: "Camila, 23 - Student & Gym Beginner",
          ageAndRole:
            "University student trying to build lean muscle and eat better on a budget",
          goal: "Check whether everyday snacks and groceries fit her protein and calorie targets without logging every single gram.",
          frustration:
            "Gets tired of spreadsheet-style calorie trackers and conflicting fitness advice online.",
        },
        {
          name: "Carlos, 48 - Busy Professional",
          ageAndRole:
            "Office worker focusing on steady weight loss and daily energy",
          goal: "Understand what is inside packaged foods and keep a realistic daily calorie deficit without using a complicated app.",
          frustration:
            "Finds nutrition labels confusing and quits apps that feel cluttered or overly strict.",
        },
      ],
      coreFlows: [
        {
          step: "01",
          title: "Goal Switcher & Daily Deficit Overview",
          description:
            "Users switch between Lose Weight, Gain Muscle, and Eat Healthy on the home screen and immediately see their daily calorie target, intake, and remaining deficit.",
        },
        {
          step: "02",
          title: "Personalized Plan & AI Options",
          description:
            "A direct prompt on the main screen lets users explore a tailored plan and AI-assisted guidance matched to their current goal.",
        },
        {
          step: "03",
          title: "Barcode & Ingredient Body-Effect Lookup",
          description:
            "Scanning a barcode breaks down the product's ingredients and explains how each one affects the body in everyday terms.",
        },
        {
          step: "04",
          title: "Mobile Navigation & Live Build",
          description:
            "Structured around a clean bottom tab bar (Home, Scan, Guides) and deployed live on GitHub Pages with React, TypeScript, and Tailwind CSS.",
        },
      ],
      usabilityTesting: {
        summary:
          "Walked through the interactive Figma flows and live React prototype with a small group of peers and family members to test navigation clarity, barcode reading, and mobile spacing.",
        iterations: [
          {
            issue:
              "Early versions of the barcode screen showed too many nutrient rows at once, making it slow to see if a product actually fit the user's goal.",
            fix: "Placed the goal-fit summary and plain-language ingredient effects at the top of the card and grouped secondary nutrition details underneath.",
          },
          {
            issue:
              "People testing the web prototype on desktop or without a packaged snack nearby had no quick way to try the barcode flow.",
            fix: "Added sample product presets right inside the scan screen so anyone can test the ingredient breakdown in one tap.",
          },
        ],
      },
    },
  },
  {

    slug: "psychworks",
    name: "PsychWorks Report Generating System",
    type: "case-study",
    timeline: "2024 Q3 - 2025 Q2",
    role: "UI/UX & Full-Stack Developer (Team Project)",
    image: "/projects/psychworks.png",
    blurImage: "/projects/blur/figgen-blur.jpg",
    url: "/projects/psychworks",
    videoUrl: "/projects/psychworksvideo.mp4",
    videoSpeed: 2,
    gradient: ["#4c3b82", "#261d4a"],
    githubUrl: "https://github.com/Psych-Works/PsychWorks",
    description:
      "A clinical assessment and reusable report-template tool for Fort Worth PsychWorks, built to reduce repetitive formatting when organizing psychological evaluation data.",
    tech: ["nextjs", "typescript", "tailwindcss", "supabase"],
    caseStudy: {
      tagline:
        "Helping clinicians build reusable psychological assessment tables without recreating templates from scratch.",
      problem:
        "Clinicians at Fort Worth PsychWorks, a clinic in Fort Worth, TX focused on ADHD, autism, anxiety, depression, and OCD evaluations, spent too much time manually formatting assessment tables and repeating setup work for each report.",
      solution:
        "Working as part of a team, I helped build a structured web workflow where staff can set up reusable assessment templates, organize domains and subtests with score types, and manage existing tables in one place.",
      innovationAngle:
        "Turns multi-level clinical evaluation structures (domains, nested subtests, standalone subtests, and score scales) into a clear template builder with safeguards against accidental data loss.",
      researchSummary: {
        participants:
          "Team requirement reviews and workflow discussions for Fort Worth PsychWorks report generation between Q3 2024 and Q2 2025.",
        keyFindings: [
          "Clinicians needed reusable templates so common test batteries and score formats did not have to be rebuilt every time.",
          "Evaluation data mixes grouped domains with subtests and standalone subtests, so rigid one-level forms did not fit well.",
          "Different clinical measures require distinct score types (such as raw/standard scores, T, Z, ScS, and StS) during template creation.",
          "Closing a builder modal by accident while editing a structure can lose work, so confirmation prompts help prevent mistakes.",
        ],
      },
      personas: [
        {
          name: "Clinical Evaluator",
          ageAndRole: "Assessment Clinician at Fort Worth PsychWorks",
          goal: "Set up reusable assessment layouts and produce consistent client reports without repetitive manual formatting.",
          frustration:
            "Losing time to manual table formatting and rebuilding similar evaluation structures across clients.",
        },
        {
          name: "Clinic Coordinator",
          ageAndRole: "Operations & Assessment Lead",
          goal: "Keep report templates consistent across assessments while freeing up clinician time for patient care.",
          frustration:
            "Manual template edits slowing down turnaround and increasing the chance of formatting errors.",
        },
      ],
      coreFlows: [
        {
          step: "01",
          title: "Sign-In & Account Session",
          description:
            "Sign-in, sign-up, and sign-out screens backed by Supabase with loading states during requests.",
        },
        {
          step: "02",
          title: "Templates List & Search",
          description:
            "A main directory on /assessments to search, sort by Name, Measure, Created At, or Updated At, paginate, and manage templates.",
        },
        {
          step: "03",
          title: "Template & Hierarchy Setup",
          description:
            "Top-level table setup on /assessments/new paired with a modal builder for domains, subtests, standalone subtests, and score types.",
        },
        {
          step: "04",
          title: "Unsaved Changes Check",
          description:
            "A confirmation prompt before closing the assessment builder modal so users do not lose work in progress.",
        },
      ],
      usabilityTesting: {
        summary:
          "Reviewed form flows, table interactions, and screen states with the team during development and testing in early 2025.",
        iterations: [
          {
            issue:
              "Putting basic template settings and multi-level domain/subtest controls on one screen or closing the modal accidentally made building feel crowded and risky.",
            fix: "Split initial template setup (/assessments/new) from the hierarchy builder modal and added a confirmation dialog on close.",
          },
          {
            issue:
              "Finding specific assessment templates became slower as the list grew.",
            fix: "Added search input, column sorting, row actions, and pagination to the /assessments table.",
          },
        ],
      },
    },
  },

  {
    slug: "jewelry-shop",
    type: "frontend",
    name: "Jewelry Shop Website",
    role: "Frontend Developer & Visual Designer",
    timeline: "2024",
    image: "/projects/jewelryshop.png",
    blurImage: "/projects/blur/figgen-blur.jpg",
    description:
      "An elegant, modern jewelry shop website designed to fit the style and needs of any type of client.",
    gradient: ["#E8DCC6", "#6B7280"],
    url: "/projects/jewelry-shop",
    liveUrl: "https://alexandrateranr.github.io/JewelryShop/",
    githubUrl: "https://github.com/alexandrateranr/JewelryShop",
    tech: ["javascript", "HTML", "css"],
    highlights: [
      "Designed warm editorial product presentation and responsive browsing layouts.",
      "Built lightweight interactive product browsing with vanilla JavaScript, HTML, and CSS.",
    ],
  },
  {
    slug: "tickt",
    type: "frontend",
    name: "TICKT",
    role: "Frontend Developer",
    timeline: "2024",
    image: "/projects/tickt.png",
    blurImage: "/projects/blur/huminos-blur.jpg",
    description: "Automated Ticketing App: Smart, seamless, and secure.",
    gradient: ["#4A148C", "#1A237E"],
    url: "/projects/tickt",
    liveUrl: "https://alexandrateranr.github.io/TICKT/",
    githubUrl: "https://github.com/alexandrateranr/TICKT",
    tech: ["javascript", "react", "tailwind", "HTML"],
    highlights: [
      "Designed clear ticket status flows and fast mobile-friendly views for event entry.",
      "Implemented responsive React components styled with Tailwind CSS.",
    ],
  },
  {
    slug: "frogcrew",
    type: "case-study",
    name: "FrogCrew - Sports Broadcasting Management Platform",
    role: "UX/UI Designer & Frontend Developer",
    timeline: "2025",
    image: "/projects/frogcrew.png",
    blurImage: "/projects/blur/myokr-blur.jpg",
    description:
      "A crew scheduling and broadcast event web app for TCU Sports Broadcasting, designed in Figma and built with React, Next.js, and GSAP to organize game schedules, availability, and crew assignments.",
    gradient: ["#153BB9", "#0E2C8B"],
    url: "/projects/frogcrew",
    figmaUrl:
      "https://www.figma.com/design/awguUExnW53QTIZK5qlhrb/FrogCrew-Site?node-id=0-1&t=UkPHMjWDTP0uWhym-1",
    githubUrl: "https://github.com/gkuchar/FrogCrew-Event-Scheduler",
    tech: ["react", "next", "gsap"],
    caseStudy: {
      tagline:
        "Bringing game schedules, crew availability, and production roles into one clear view for TCU Sports Broadcasting.",
      problem:
        "TCU Sports Broadcasting tracked overlapping games, crew availability, and broadcast roles across spreadsheets and scattered messages, making it hard to spot open positions or keep everyone aligned before game day.",
      solution:
        "I designed the interface in Figma and helped build the frontend in Next.js and React so coordinators and crew members could view schedules, manage role assignments, and check shift details in one place.",
      innovationAngle:
        "Combines UI/UX structure in Figma with Next.js and GSAP front-end implementation for fast-moving sports broadcast schedules.",
      researchSummary: {
        participants:
          "Workflow reviews and feedback sessions with TCU Sports Broadcasting coordinators and student/staff crew in 2025.",
        keyFindings: [
          "Updating game schedules and crew rosters across separate spreadsheets and chats caused confusion when shifts or times changed.",
          "Coordinators needed a quick way to see which camera, audio, graphics, and control-room roles still needed coverage.",
          "Crew members wanted a simple view of upcoming games, call times, and assigned roles without digging through messages.",
          "Clean component grouping and light GSAP transitions helped make multi-game views easier to scan.",
        ],
      },
      personas: [
        {
          name: "Broadcast Producer / Coordinator",
          ageAndRole: "TCU Sports Broadcasting Scheduling Lead",
          goal: "Assign crew to game broadcasts and confirm full coverage without spreadsheet mix-ups.",
          frustration:
            "Tracking game dates, crew availability, and last-minute changes across disconnected tools.",
        },
        {
          name: "Broadcast Crew Member",
          ageAndRole: "Student & Staff Crew (Camera, Audio, Graphics)",
          goal: "Share availability and check assigned games, roles, and call times quickly.",
          frustration:
            "Unclear roster updates and hard-to-read schedules before live broadcasts.",
        },
      ],
      coreFlows: [
        {
          step: "01",
          title: "Broadcast Schedule View",
          description:
            "Displays upcoming games, broadcast dates, and staffing status in a central schedule view.",
        },
        {
          step: "02",
          title: "Role & Crew Assignment",
          description:
            "Lets coordinators assign crew members to broadcast roles and see which positions are still open.",
        },
        {
          step: "03",
          title: "Crew Shifts & Availability",
          description:
            "Gives crew members a clear look at their availability, assigned games, and call times.",
        },
        {
          step: "04",
          title: "Responsive UI & GSAP Motion",
          description:
            "Uses React components and GSAP transitions to keep navigation smooth across desktop and mobile viewports.",
        },
      ],
      usabilityTesting: {
        summary:
          "Reviewed Figma layouts and Next.js screens with TCU Sports Broadcasting stakeholders in 2025 to refine layout clarity and navigation.",
        iterations: [
          {
            issue:
              "Early schedule rows packed too much game and crew detail together, making quick scanning harder.",
            fix: "Grouped timing, role tags, and assignment status more clearly in Figma layouts and table/card views.",
          },
          {
            issue:
              "Moving between game lists and crew assignment views felt abrupt during schedule checks.",
            fix: "Smoothed view transitions with GSAP and kept navigation consistent across screens.",
          },
        ],
      },
    },
  },
 
  {
    slug: "flor-de-cana",
    type: "frontend",
    name: "Flor de Caña - Website Redesign",
    role: "UI/UX Researcher & Frontend Developer",
    timeline: "2025",
    image: "/projects/flordecana.png",
    blurImage: "/projects/blur/dl-unify-blur.jpg",
    description:
      "Redesigned the call center and client-facing web experience to improve usability, navigation clarity, and functionality.",
    gradient: ["#E57171", "#167187"],
    url: "/projects/flor-de-cana",
    liveUrl: "https://www.flordecana.com/",
    tech: ["react"],
    highlights: [
      "Conducted usability evaluations to identify friction in customer and internal workflows.",
      "Improved page hierarchy, responsiveness, and task completion speed.",
    ],
  },
 
  {
    slug: "leaveflow",
    type: "frontend",
    name: "LeaveFlow",
    role: "Full-Stack Developer",
    timeline: "2024",
    image: "/projects/employee.png",
    blurImage: "/projects/blur/huminos-blur.jpg",
    description:
      "A full-stack web application that allows employees to submit time-off requests and managers to approve or reject them.",
    gradient: ["#0D0C0C", "#3A2C79"],
    url: "/projects/leaveflow",
    githubUrl: "https://github.com/alexandrateranr/EmployeLeaveRequests",
    tech: ["javascript", "react", "tailwind"],
    highlights: [
      "Designed clear status tracking for employees and one-click approval queues for managers.",
    ],
  },
];

export const SKILLS = {
  userInterface: ["miro", "figma", "illustrator", "photoshop", "framer", "webflow"],
  frontend: [
    "javascript",
    "react",
    "typescript",
    "vue",
    "next",
    "tailwind",
    "html",
    "css",
  ],
  other: ["git", "lightroom"],
  backend: ["springboot", "python", "sql"],
};

export enum Branch {
  LEFT = "leftSide",
  RIGHT = "rightSide",
}

export enum NodeTypes {
  CONVERGE = "converge",
  DIVERGE = "diverge",
  CHECKPOINT = "checkpoint",
}

export enum ItemSize {
  SMALL = "small",
  LARGE = "large",
}

export const TIMELINE: Array<TimelineNodeV2> = [
  {
    type: NodeTypes.CHECKPOINT,
    title: "2026",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "UX/UI Product Designer / Frontend Developer (Current)",
    size: ItemSize.SMALL,
    subtitle:
      "Designed intuitive user interfaces and scalable design system components for hospitals and major hotel chains @ Uniguest",
    image: "/timeline/uniguestlogo.svg",
    imageClassName: "scale-125 transform origin-left",
    slideImage: "/timeline/logotcu.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2025",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "UI/UX Researcher / Frontend Developer",
    size: ItemSize.SMALL,
    subtitle:
      "Conducted user research and usability evaluations for enterprise web and mobile platforms used nationwide @ Flor de Caña (Compañía Licorera)",
    image: "/timeline/logoflordecana.svg",
    slideImage: "/timeline/flordecana.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Graduated from College 🎓",
    size: ItemSize.SMALL,
    subtitle:
      "Graduated from Texas Christian University with a Bachelor of Science in Computer Information Technology!",
    image: "/timeline/tculogo.svg",
    slideImage: "/timeline/finalpresentationme.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Data Analytics Intern",
    size: ItemSize.SMALL,
    subtitle: "@ Generadora Electrica Occidental (GEOSA)",
    slideImage: "/timeline/GEOSA.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2024",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Copy Editor",
    size: ItemSize.SMALL,
    subtitle: "Managed and analyzed news reports for the TCU360 Website",
    image: "/timeline/tculogo.svg",
    slideImage: "/timeline/logotcu.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2023",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "IT & Data Analyst",
    size: ItemSize.SMALL,
    subtitle:
      "Joined a competitive IT Internship program within a leading Nicaraguan bank as an IT & Data Analyst @ Banco de Finanzas (BDF)",
    image: "/timeline/bdflogo.svg",
    slideImage: "/timeline/bdf.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2022",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "IT Help Desk",
    size: ItemSize.SMALL,
    subtitle:
      "Delivered IT support to over 5,000 employees, resolving technical issues and ensuring smooth operations @ TCU Library Computer Lab.",
    image: "/timeline/tculogo.svg",
    slideImage: "/timeline/tcu.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
];

export type TimelineNodeV2 = CheckpointNode | BranchNode;

export interface CheckpointNode {
  type: NodeTypes.CHECKPOINT;
  title: string;
  subtitle?: string;
  size: ItemSize;
  image?: string;
  imageClassName?: string;
  slideImage?: string;
  shouldDrawLine: boolean;
  alignment: Branch;
}

export interface BranchNode {
  type: NodeTypes.CONVERGE | NodeTypes.DIVERGE;
}

export const GTAG = "UA-163844688-1";