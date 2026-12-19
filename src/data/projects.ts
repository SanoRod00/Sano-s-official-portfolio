export const projects = [
  {
    id: "visitx",
    slug: "visitx",
    title: "VisitX",
    date: "2026-12",
    event: "Built for the Workpeg Kigali Tourism Hackathon",
    statusBadge: "Prototype",
    role:
      "Backend, live sync, audio guide and most of the Studio. Teta Aline designed and built the original visitor app screens; I later reworked them for phones. Built with AI coding tools (Claude Code and Codex) that I directed, reviewed and tested.",
    cardRole: "Backend, live sync, audio guide, most of the Studio. With Teta Aline.",
    tagline:
      "Accessible guided tours that each visitor follows on their own phone, in the format that works for them",
    description:
      "Accessible guided tours for deaf, blind, autistic and deaf-blind visitors. Scan a QR code, choose sign language, audio, pictures, large captions or text, and follow the guide.",
    heroImage: "/projects/visitx.webp",
    shareImage: "/share/visitx.jpg",
    heroImageAlt:
      "Three VisitX phone screens side by side: choosing a format, listening to a stop about the royal drum, and the reply cards for asking the guide.",
    categories: ["FastAPI", "React", "TypeScript", "Workpeg"],
    repoUrl: "https://github.com/SanoRod00/VISITX",
    screenshots: [
      "/projects/visitx-join.webp",
      "/projects/visitx-format.webp",
      "/projects/visitx-audio.webp",
      "/projects/visitx-ask-guide.webp",
      "/projects/visitx-end.webp",
    ],
    screenshotAlts: [
      "Join screen with the heading Every visitor, every sense. Icons show the five formats, above a box for the tour code and a Join tour button.",
      "Format screen asking How would you like to receive information? Tiles offer sign language, audio, picture guide, large captions and text. Audio is selected, and a calm mode switch sits below.",
      "Audio view of stop 2 of 4, The royal drum, with a large pause button, the stop's text, a Follow the guide switch, and Back, Reply and Next buttons.",
      "Ask your guide screen with reply cards: Yes, No, Please repeat, Please write it down, I need a break, Where is the toilet, I have a question, and Help outlined in red.",
      "End screen saying Thank you for visiting, for the demo gorilla trekking briefing. It has an optional Good, Okay or Not good rating and a Back to home button.",
    ],
    problem:
      "Most guided tours depend on hearing the guide and seeing what they point at. Deaf, blind and autistic visitors get left out. Deaf-blind visitors are left out twice.",
    solution:
      "VisitX lets a venue prepare a tour once and share it in five formats: sign language video, audio description, a picture guide, large captions and text. Visitors need no app and no account. Teta Aline and I built it as team VisitX for the Workpeg Kigali Tourism Hackathon, 11 to 12 December 2026.",
    howItWorks: [
      "The venue prepares and publishes the tour in a Workpeg Studio Peg.",
      "Visitors scan a QR code or type the tour code, then choose a format.",
      "The guide presses Next. Every phone is designed to follow in under a second.",
      "Visitors can tap a reply card to ask for a break, a repeat or help.",
    ],
    features: [
      "Five formats, which visitors can change at any time",
      "Reply cards and typed messages to the guide",
      "Know before you go page with noise, light and crowd levels",
      "Calm mode with no motion or autoplay",
      "Tours saved on the phone for use without internet",
      "Polling fallback when the live stream drops",
    ],
    techStack: [
      { name: "Workpeg Studio Peg (Python SDK) + Workpeg tables" },
      { name: "FastAPI + SQLite" },
      { name: "Server-Sent Events" },
      { name: "React + Vite + TypeScript PWA" },
      { name: "Signapse API (sign language video)" },
      { name: "ffmpeg (clip compression)" },
    ],
    results:
      "VisitX is a working prototype. Its demo tours include a museum tour, set in a demo venue called Kigali Heritage Museum, and a gorilla trekking briefing.",
    nextSteps: [
      "Real sign-in with Workpeg accounts for guides and venues.",
      "Kinyarwanda and French for audio, captions and text.",
      "Rwandan Sign Language videos from human signers, not only an avatar.",
      "Live captions from the guide's voice.",
      "A small server with a fixed address, so the demo runs without my laptop.",
    ],
  },
  {
    id: "sharijavuba",
    slug: "sharijavuba",
    title: "SharijaVuba",
    date: "2026-08-28",
    event: "First place, EjoLabs STP'26 hackathon",
    previewOutcome:
      "Riders join the battery-swap queue from the road. Two attendants can press Next at the same moment and never call the same rider",
    previewImageAlt: "SharijaVuba rider queue and station dashboard interfaces",
    heroImageAlt: "SharijaVuba rider queue and station dashboard interfaces",
    role:
      "Found and fixed a race where concurrent requests could call the same rider twice, and wrote a concurrency test that reproduces it.",
    tagline:
      "A battery-swap queue built on an append-only event log, with a cache rebuilt from it for fast reads",
    description:
      "A queue for Kigali's shared battery-swap stations for electric motos. Riders join the line from the road and keep carrying passengers until they are called.",
    heroImage: "/projects/sharijavuba.png",
    categories: ["Node.js", "Express", "PostgreSQL", "n8n"],
    liveUrl: "https://sharijavuba-backend.onrender.com",
    repoUrl: "https://github.com/SanoRod00/sharijavuba",
    problem:
      "Kigali's electric moto taxis swap batteries at shared stations, and at peak hours riders wait in a long physical line. A rider standing in that line cannot carry passengers, so every minute spent holding a place is lost income. The queue exists only as people standing at the station, with no way to hold a position from anywhere else.",
    solution:
      "SharijaVuba turns the physical line into a queue that riders join from the road, so they keep working until they are called. It is Kinyarwanda first, because the riders it is built for do not read English. An absent rider is stepped down and eventually released, so one no-show does not block everyone behind. The queue stays correct when several attendants work the same station at once.",
    features: [
      "Join a station's queue from the road",
      "Kinyarwanda-first interface",
      "Tracks each rider from joining to the finished swap",
      "Steps down and then releases an absent rider, so the line keeps moving",
      "Row-level locks, so two attendants never call the same rider",
      "Concurrency test with simultaneous attendant actions on one queue",
      "n8n sends the called, slipped and no-show messages, so the queue never waits on message delivery",
    ],
    techStack: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "PostgreSQL" },
      { name: "n8n" },
      { name: "EjoChat API" },
      { name: "Render" },
      { name: "Neon" },
    ],
    results:
      "First place at the EjoLabs STP'26 hackathon, announced on 28 August 2026. The queue service runs on Render with a Postgres database on Neon. The rider app is built: riders use it to reserve a place, check in and release it. A concurrency test covers two attendants advancing the same queue at the same moment. No usage or time-saved figures have been measured yet.",
  },
  {
    id: "bridgely",
    slug: "bridgely",
    title: "Bridgely",
    date: "2026",
    event: "Pitched at the CodeXtreme Ingenious Hackathon",
    previewOutcome:
      "Connects Deaf, Blind and hearing users in one live call",
    hackathonUrl: "https://codextreme26.devpost.com/",
    statusBadge: "In development",
    role: "Project Lead and Co-Founder",
    tagline: "One video call that Deaf, Blind and hearing people can all follow",
    description:
      "A Flutter mobile app for Deaf, Blind and hearing users in the same call, with live captions, sign language recognition and spoken output. Built for the 2026 CodeXtreme Ingenious Hackathon, Season 1.",
    categories: ["Flutter", "Node.js", "Express", "Twilio WebRTC"],
    liveUrl: "https://devpost.com/software/bridegly",
    repoUrl: "https://github.com/nshizirunguwilson/poly-voice",
    devpostUrl: "https://devpost.com/software/bridegly",
    problem:
      "Deaf, Blind and hearing people often cannot talk to each other in real time without a human interpreter. Interpreters cost money and are not always available, which rules out many everyday conversations.",
    solution:
      "The app adapts to each person's role. A hearing user's speech becomes live captions for Deaf participants. A Deaf user's signing is captured by the camera and turned into speech for the others. It all happens in one WebRTC video call.",
    features: [
      "Separate interfaces for Deaf, Blind and hearing users",
      "Sign language recognition with Google ML Kit and MediaPipe",
      "Live speech to text and text to speech",
      "WebRTC video calls through Twilio",
      "Quick phrase buttons as a fallback",
      "Contacts and online status",
      "JWT and bcrypt sign-in, with data stored in SQLite",
    ],
    techStack: [
      { name: "Flutter (Dart)" },
      { name: "Node.js + Express" },
      { name: "Twilio Video (WebRTC)" },
      { name: "Google ML Kit" },
      { name: "MediaPipe" },
      { name: "SQLite" },
      { name: "JWT + bcrypt" },
    ],
    results:
      "Pitched at the CodeXtreme Ingenious Hackathon and still in development.",
  },
  {
    id: "ambarafits",
    slug: "ambarafits",
    title: "Ambara Fits",
    tagline: "An online fashion store with a Rwandan identity",
    description:
      "An online store that shows contemporary clothing alongside Rwandan style and craftsmanship.",
    heroImage: "/projects/ambarafits.png",
    heroImageAlt: "Ambara Fits online store home page",
    categories: ["React", "TypeScript", "Tailwind"],
    liveUrl: "https://ambarafits.vercel.app/",
    repoUrl: "https://github.com/SanoRod00/Ambarafits",
    problem:
      "Local fashion brands often have no online store that reflects where they come from.",
    solution:
      "A storefront designed for phones first, with light and dark themes and Rwandan heritage carried through the design.",
    features: [
      "Typing animation on the home page",
      "Product likes and wishlist with live counts",
      "Light and dark themes",
      "Layout designed for phones first",
      "Built with Vite and React",
    ],
    techStack: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
      { name: "Vite" },
    ],
    results:
      "Deployed on Vercel and open to browse.",
  },
  {
    id: "phishguard",
    slug: "phishguard",
    title: "PhishGuard",
    tagline: "Check suspicious emails and links behind a full sign-in system",
    description:
      "A workspace for checking suspicious emails and URLs. Sign-in includes email verification, password reset, rate limiting and CSRF protection.",
    heroImage: "/projects/phishguard.png",
    heroImageAlt: "PhishGuard email security analyzer interface",
    categories: ["Node.js", "Express", "PostgreSQL"],
    liveUrl: "https://phishguard-ql8z.onrender.com",
    repoUrl: "https://github.com/SanoRod00/PhishGuard---Email-Security-Analyzer",
    problem:
      "People who receive a suspicious email have no quick way to check its links and sender address without putting themselves at risk.",
    solution:
      "A separate workspace where users review the signs of phishing. Accounts use JWT access tokens, rotating refresh tokens in httpOnly cookies, CSRF protection, rate limiting, and verification and password reset by email.",
    features: [
      "Checks suspicious URLs and sender addresses",
      "JWT access tokens with rotating refresh tokens",
      "Tokens stored in httpOnly cookies",
      "CSRF protection and rate limiting",
      "Verification and password reset by email",
      "Users and sessions stored in PostgreSQL",
    ],
    techStack: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "PostgreSQL" },
      { name: "JWT" },
    ],
    results:
      "Deployed on Render with the whole sign-in system in place.",
  },
  {
    id: "beatsapp",
    slug: "beatsapp",
    title: "ORISHA",
    role: "Built end to end",
    previewOutcome:
      "African producers sell beats, and artists buy and license them in one marketplace",
    previewImageAlt: "ORISHA music marketplace interface",
    heroImageAlt: "ORISHA music marketplace interface",
    tagline: "A beat marketplace for African producers, artists and freestylers",
    description:
      "A marketplace where African music producers sell beats and artists buy them. Card payments, license records and ACRCloud beat registration are built. Crypto payments and vocal recording are planned.",
    heroImage: "/projects/beatsapp.png",
    categories: ["React", "Node.js", "PostgreSQL"],
    repoUrl: "https://github.com/SanoRod00/Beats-App",
    problem:
      "Many African producers sell beats through WhatsApp, direct messages and cash, with no contract and no copyright protection. Artists have no trusted place to find beats and license them legally.",
    solution:
      "Producers upload beats and set a price for each of three license tiers. Artists pay by card through Stripe, or through Flutterwave, and each purchase is saved as a license record. ACRCloud registers beats so that copies can be identified.",
    features: [
      "Three license tiers, with prices set per beat",
      "Card payments through Stripe",
      "Payments through Flutterwave, with mobile money for Ghana only",
      "License records saved in the database",
      "Beat registration and matching through ACRCloud",
      "Interface in English, French, Portuguese and Swahili",
    ],
    plannedFeatures: [
      "Crypto payments in USDC and USDT",
      "PDF licenses",
      "Watermarked previews",
      "Revenue splits for shared tracks",
      "Vocal recording in the browser",
      "Weekly battles with prizes",
    ],
    techStack: [
      { name: "React 18 + Vite" },
      { name: "Node.js + Express" },
      { name: "PostgreSQL + Prisma" },
      { name: "Tailwind CSS + Framer Motion" },
      { name: "Zustand" },
      { name: "Stripe + Flutterwave" },
      { name: "ACRCloud (audio fingerprinting)" },
      { name: "Cloudinary (file uploads)" },
    ],
    results:
      "The frontend, backend, payments and license records are built. The features listed under Planned are not.",
  },
  {
    id: "bestburger",
    slug: "bestburger",
    title: "BestBurger",
    tagline: "Mobile screens for a burger restaurant's ordering app",
    description:
      "Screens for a burger restaurant app, designed in Figma: a splash screen, a home feed with filters, a product page, and a screen for choosing toppings and sides.",
    heroImage: "/projects/bestburger.png",
    heroImagePortrait: true,
    heroImageAlt: "BestBurger mobile app screen designed in Figma",
    liveUrl: "https://www.figma.com/design/tk6OprbTiCc3Z4DCcTrKbi/BestBurger-UI-template?node-id=0-1&t=zGPUwiPS3N4rxNhm-1",
    liveLabel: "View in Figma",
    categories: ["Figma", "UI/UX", "Mobile"],
    screenshots: [
      "/projects/bestburger-1.png",
      "/projects/bestburger-2.png",
      "/projects/bestburger-3.png",
    ],
    problem:
      "Food ordering apps often put too many options on one screen. They are hard to browse by category, and customizing an order takes too many steps.",
    solution:
      "Four focused screens: a splash screen, a home feed with search and category filters, a product page with spice and portion controls, and a customization screen for toppings and sides. One dark red palette ties them together.",
    features: [
      "Splash screen with the logo",
      "Home feed with search and category filters (All, Combos, Sliders)",
      "Product cards with ratings and a wishlist button",
      "Product page with a spice slider and portion counter",
      "Customization screen for toppings and sides",
      "One dark red and white palette on every screen",
    ],
    techStack: [
      { name: "Figma" },
    ],
    results:
      "Four finished screens that cover the path from opening the app to customizing an order.",
  },
  {
    id: "budgetbuddy",
    slug: "budgetbuddy",
    title: "BudgetBuddy",
    tagline: "A budgeting app for ALU students",
    description:
      "Students track expenses by category, set a monthly budget and see where their money went.",
    heroImage: "/projects/budgetbuddy.png",
    heroImageAlt: "BudgetBuddy expense tracking interface",
    categories: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://sanorod00.github.io/Sano_Rodrigue_Summative-Assignment---Building-Responsive-UI/",
    repoUrl: "https://github.com/SanoRod00/Sano_Rodrigue_Summative-Assignment---Building-Responsive-UI",
    demoUrl: "https://www.loom.com/share/7d128b94fd2c49faaa14568742b7be68",
    problem:
      "Few budgeting tools fit how ALU students live, so it is easy to run over budget during the term.",
    solution:
      "A small budgeting app for student life, with expense tracking, a spending breakdown and a monthly limit.",
    features: [
      "Expenses grouped by category",
      "Monthly budget limit",
      "Spending breakdown",
      "Works on phones and desktops",
      "Plain layout that is easy to read",
    ],
    techStack: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
    results:
      "Finished and deployed as my summative project for the Building Responsive UI assignment.",
  },
];

export const secondaryProjects = [
  {
    title: "EBMClear",
    date: "2026",
    role: "Built end to end",
    summary:
      "Receipt compliance service. When it cannot read a field, it says so instead of guessing. It uses schema validation and has a documented two-node load-balanced deployment.",
    stack: ["Node.js", "PostgreSQL", "OCR"],
  },
  {
    title: "Smart Irrigation System",
    role: "Built end to end",
    summary: "Simulated the circuit in Tinkercad before wiring the hardware.",
    stack: ["Arduino Mega 2560", "Tinkercad"],
  },
];
