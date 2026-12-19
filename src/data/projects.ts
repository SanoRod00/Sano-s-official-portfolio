export const projects = [
  {
    id: "visitx",
    slug: "visitx",
    title: "VisitX",
    statusBadge: "Prototype",
    role:
      "Backend, live sync, audio guide and most of the Studio. Teta Aline designed and built the original visitor app screens; I later reworked them for phones. Built with AI coding tools (Claude Code and Codex) that I directed, reviewed and tested.",
    cardRole: "Backend, live sync, audio guide, most of the Studio. With Teta Aline.",
    tagline:
      "Accessible guided tours that each visitor follows on their own phone, in the format that works for them.",
    description:
      "Accessible guided tours for deaf, blind, autistic and deaf-blind visitors. Scan a QR code, choose sign language, audio, pictures, large captions or text, and follow the guide.",
    heroImage: "/projects/visitx.webp",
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
      { name: "Workpeg Studio Peg (Python SDK) + Workpeg tables", icon: "🧩" },
      { name: "FastAPI + SQLite", icon: "🐍" },
      { name: "Server-Sent Events", icon: "📡" },
      { name: "React + Vite + TypeScript PWA", icon: "⚛️" },
      { name: "Signapse API (sign language video)", icon: "🤟" },
      { name: "ffmpeg (clip compression)", icon: "🎞️" },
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
    hackathonLabel: "EjoLabs 2026, winning team",
    previewOutcome:
      "Riders can join the battery-swap queue from the road; a concurrency test reproduces duplicate calls to the same rider.",
    previewImageAlt: "SharijaVuba rider queue and station dashboard interfaces",
    role:
      "Found and fixed a race where concurrent requests could call the same rider twice; wrote a reproducing concurrency test.",
    tagline:
      "Append-only event log as the single source of truth for a battery swap queue, with a derived cache rebuilt from it for fast reads.",
    description:
      "A queue service for Kigali's shared electric moto battery swap stations. Riders join the line from the road and keep carrying passengers until they are called, through a Kinyarwanda-first interface backed by a queue state machine that never stalls on an absent rider.",
    heroImage: "/projects/sharijavuba.png",
    categories: ["Node.js", "Express", "PostgreSQL", "n8n"],
    liveUrl: "https://sharijavuba-backend.onrender.com",
    repoUrl: "https://github.com/SanoRod00/sharijavuba",
    problem:
      "Kigali's electric moto taxis swap batteries at shared stations, and at peak hours riders wait in a long physical line. A rider standing in that line cannot carry passengers, so every minute spent holding his place is income lost — and the queue exists only as bodies on the ground, with no way to hold a position from anywhere else.",
    solution:
      "SharijaVuba turns the physical line into a queue a rider can join from the road, so he keeps working until he is called up. It is built Kinyarwanda-first, because the rider does not read English. Behind it sits a queue state machine with an expiry ladder, so an absent rider is stepped down and eventually released rather than blocking everyone behind him, and the whole thing stays correct under multiple attendants working the same station at once.",
    features: [
      "Join a station's queue from the road instead of waiting in the physical line",
      "Kinyarwanda-first interface, built for riders who do not read English",
      "Queue state machine tracking each rider from join through to swap",
      "Expiry ladder that steps down and releases an absent rider so the line never stalls",
      "Row-level locking so concurrent attendants can never hand the same slot to two riders",
      "Concurrency test covering simultaneous attendant actions against the same queue",
      "Kinyarwanda-first interface, with n8n handling notification delivery (called, slipped, no-show) so the queue never blocks on message sending",
    ],
    techStack: [
      { name: "Node.js", icon: "🟢" },
      { name: "Express", icon: "🚂" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "n8n", icon: "⚙️" },
      { name: "EjoChat API", icon: "💬" },
      { name: "Render", icon: "☁️" },
      { name: "Neon", icon: "⚡" },
    ],
    results:
      "First place, Ejo Labs STP'26 hackathon, August 2026. The queue service is deployed on Render against a Neon-hosted Postgres database, and the concurrency path — two attendants advancing the same queue at the same moment — is covered by a concurrent test exercising the row-level locks. Rider-facing rollout is the next step; no usage or time-saved figures have been measured yet.",
  },
  {
    id: "polyvoice",
    slug: "polyvoice",
    title: "PolyVoice",
    hackathonLabel: "2026 CodeXtreme Hackathon, submitted as Bridgely",
    previewOutcome:
      "One live call brings Deaf, Blind, and hearing users together with speech captions and sign-language recognition.",
    previewImageAlt: "Sign-language alphabet reference image in the PolyVoice project assets",
    previewImageFit: "contain",
    hackathonUrl: "https://codextreme26.devpost.com/",
    statusBadge: "In Development",
    role: "Product Lead & Co-Founder / Pitch",
    tagline: "Bridging Deaf, Blind, and hearing users through real-time AI communication",
    description:
      "PolyVoice (submitted as Bridgely) is a Flutter mobile app that eliminates communication barriers between Deaf, Blind, and hearing users via real-time speech-to-text, AI-powered sign language recognition, and WebRTC video calling — built at the 2026 CodeXtreme Ingenious Hackathon Season 1.",
    heroImage: "/projects/polyvoice.png",
    categories: ["Flutter", "AI", "Mobile"],
    liveUrl: "https://devpost.com/software/bridegly",
    repoUrl: "https://github.com/nshizirunguwilson/poly-voice",
    devpostUrl: "https://devpost.com/software/bridegly",
    problem:
      "Deaf, Blind, and hearing individuals cannot communicate in real time without a human interpreter — an expensive, inaccessible, and unscalable dependency that excludes millions from everyday conversations.",
    solution:
      "A role-adaptive mobile app that acts as a live translation bridge: hearing users' speech converts to live captions for Deaf participants, while Deaf users' sign language is captured by camera and translated to text-to-speech for others — all in a single WebRTC video call, no interpreter needed.",
    features: [
      "Role-adaptive UI for Deaf, Blind, and hearing users",
      "AI sign language recognition via Google ML Kit + MediaPipe",
      "Real-time speech-to-text and text-to-speech",
      "Production-grade WebRTC video calling via Twilio",
      "Quick phrase buttons as communication fallback",
      "User contact management and online status tracking",
      "JWT + bcrypt authentication with SQLite persistence",
    ],
    techStack: [
      { name: "Flutter (Dart)", icon: "💙" },
      { name: "Node.js + Express", icon: "🟢" },
      { name: "Twilio Video (WebRTC)", icon: "📹" },
      { name: "Google ML Kit", icon: "🤖" },
      { name: "MediaPipe", icon: "✋" },
      { name: "SQLite", icon: "🗄️" },
      { name: "JWT + bcrypt", icon: "🔐" },
    ],
    results:
      "Successfully submitted at the 2026 CodeXtreme Ingenious Hackathon Season 1 under the name Bridgely — still in active development with sign language model improvements and new language support shipping continuously.",
  },
  {
    id: "ambarafits",
    slug: "ambarafits",
    title: "Ambara Fits",
    tagline: "Premium fashion e-commerce with a Rwandan soul",
    description:
      "A modern online fashion store blending high-end contemporary clothing with Rwandan cultural aesthetics and craftsmanship.",
    heroImage: "/projects/ambarafits.png",
    categories: ["React", "TypeScript", "Tailwind"],
    liveUrl: "https://ambarafits.vercel.app/",
    repoUrl: "https://github.com/SanoRod00/Ambarafits",
    problem:
      "Local fashion brands lack polished digital storefronts that reflect their cultural identity while meeting modern UX standards.",
    solution:
      "A performant, visually rich e-commerce experience that celebrates Rwandan heritage through design — animated interactions, dark/light mode, and mobile-first layouts.",
    features: [
      "Animated typing hero effect",
      "Product like / wishlist with live counts",
      "Responsive dark & light mode",
      "Mobile-first layout",
      "Fast Vite + React performance",
    ],
    techStack: [
      { name: "React", icon: "⚛️" },
      { name: "TypeScript", icon: "TS" },
      { name: "Tailwind CSS", icon: "🎨" },
      { name: "Framer Motion", icon: "🎞️" },
      { name: "Vite", icon: "⚡" },
    ],
    results:
      "Fully deployed on Vercel — showcasing cultural fashion with a modern, production-ready storefront.",
  },
  {
    id: "phishguard",
    slug: "phishguard",
    title: "PhishGuard",
    tagline: "Production-grade email security analyzer with full auth stack",
    description:
      "A workspace where you can safely check suspicious emails and URLs. It has a full auth system — login, email verification, password reset, rate limiting, and CSRF protection — all production-ready.",
    heroImage: "/projects/phishguard.png",
    categories: ["Node.js", "Express", "PostgreSQL"],
    liveUrl: "https://phishguard-ql8z.onrender.com",
    repoUrl: "https://github.com/SanoRod00/PhishGuard---Email-Security-Analyzer",
    problem:
      "Users receiving suspicious emails have no quick, secure way to analyze URLs and sender addresses without exposing themselves to risk or relying on fragmented tools.",
    solution:
      "A sandboxed workspace where users can safely review and analyze phishing indicators, protected by enterprise-grade auth — JWT access tokens, rotating refresh tokens in httpOnly cookies, CSRF protection, rate limiting, and email-based verification and reset flows.",
    features: [
      "Suspicious URL and sender address analysis",
      "JWT access tokens with rotating refresh tokens",
      "httpOnly cookies for secure token storage",
      "CSRF protection and rate limiting",
      "Email-based verification and password reset flows",
      "PostgreSQL-backed user and session management",
    ],
    techStack: [
      { name: "Node.js", icon: "🟢" },
      { name: "Express", icon: "🚂" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "JWT", icon: "🔐" },
    ],
    results:
      "Deployed on Render with a full production-style auth system — demonstrating secure backend architecture and real-world security engineering practices.",
  },
  {
    id: "beatsapp",
    slug: "beatsapp",
    title: "ORISHA",
    previewOutcome:
      "African producers can sell beats, and artists can buy and license them in one marketplace.",
    previewImageAlt: "ORISHA music marketplace interface",
    tagline: "Africa's beat marketplace for producers, artists, and freestylers",
    description:
      "A full-stack marketplace where African music producers sell beats and artists buy them — with automatic licensing, mobile money payments, crypto (USDC/USDT), ACRCloud copyright protection, and in-browser vocal recording for freestylers.",
    heroImage: "/projects/beatsapp.png",
    categories: ["React", "Node.js", "PostgreSQL"],
    repoUrl: "https://github.com/SanoRod00/Beats-App",
    problem:
      "African producers sell beats through informal channels — WhatsApp, DMs, cash handoffs — with no contracts, no copyright protection, and no reliable payment infrastructure. Artists have no trusted place to discover and license beats legally.",
    solution:
      "A marketplace platform that handles everything: producers upload beats, set three-tier licensing prices, and get paid instantly via card, mobile money (MTN, Airtel), or stablecoin. ACRCloud fingerprints every beat for copyright protection, and PDF licenses are generated automatically on purchase.",
    features: [
      "Three-tier licensing system with custom pricing per beat",
      "ACRCloud beat fingerprinting for copyright monitoring",
      "Payments via Stripe, Flutterwave (mobile money), and Coinbase Commerce (crypto)",
      "Watermarked preview downloads before purchase",
      "Revenue splitting for collaborative producer tracks",
      "In-browser vocal recording for freestylers",
      "Weekly battle competitions with crypto prize payouts",
      "Available in English, French, Portuguese, and Swahili",
    ],
    techStack: [
      { name: "React 18 + Vite", icon: "⚛️" },
      { name: "Node.js + Express", icon: "🟢" },
      { name: "PostgreSQL + Prisma", icon: "🐘" },
      { name: "Tailwind CSS + Framer Motion", icon: "🎨" },
      { name: "Zustand", icon: "🗂️" },
      { name: "Stripe + Flutterwave + Coinbase", icon: "💳" },
      { name: "ACRCloud (audio fingerprinting)", icon: "🎵" },
      { name: "Cloudflare R2 + CDN", icon: "☁️" },
    ],
    results:
      "A production-ready marketplace built from scratch — covering payments, licensing, copyright protection, multi-language support, and real-time audio. Demonstrates full-stack depth across frontend, backend, payments, and media infrastructure.",
  },
  {
    id: "bestburger",
    slug: "bestburger",
    title: "BestBurger",
    tagline: "Mobile UI design for a food ordering app",
    description:
      "A complete mobile app UI for a burger restaurant — splash screen, home feed with category filters and ratings, product detail with spice and portion controls, and a full customization screen for toppings and sides. Designed in Figma.",
    heroImage: "/projects/bestburger.png",
    liveUrl: "https://www.figma.com/design/tk6OprbTiCc3Z4DCcTrKbi/BestBurger-UI-template?node-id=0-1&t=zGPUwiPS3N4rxNhm-1",
    liveLabel: "View in Figma",
    categories: ["Figma", "UI/UX", "Mobile"],
    screenshots: [
      "/projects/bestburger-1.png",
      "/projects/bestburger-2.png",
      "/projects/bestburger-3.png",
    ],
    problem:
      "Food ordering apps often feel cluttered — too many options on screen at once, hard to browse by category, and customization flows that lose users before they reach checkout.",
    solution:
      "A focused 4-screen mobile UI: a bold splash screen, a home feed with search and category filters, a product detail page with spice level and portion controls, and a customization screen for toppings and sides — all tied together with a consistent dark red brand palette.",
    features: [
      "Splash screen with brand identity and logo",
      "Home feed with search bar and category filters (All, Combos, Sliders)",
      "Product cards with star ratings and wishlist toggles",
      "Product detail page with spice level slider and portion counter",
      "Customization screen with toppings and side options",
      "Consistent dark red and white brand palette throughout",
    ],
    techStack: [
      { name: "Figma", icon: "🎨" },
    ],
    results:
      "A polished 4-screen mobile UI that demonstrates product thinking and visual design — from brand identity through to a complete ordering and customization flow.",
  },
  {
    id: "budgetbuddy",
    slug: "budgetbuddy",
    title: "BudgetBuddy",
    tagline: "Personal finance management built for ALU students",
    description:
      "A personal finance app built for ALU students. Track expenses by category, set a monthly budget, and see a breakdown of where your money actually went.",
    heroImage: "/projects/budgetbuddy.png",
    categories: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://sanorod00.github.io/Sano_Rodrigue_Summative-Assignment---Building-Responsive-UI/",
    repoUrl: "https://github.com/SanoRod00/Sano_Rodrigue_Summative-Assignment---Building-Responsive-UI",
    demoUrl: "https://www.loom.com/share/7d128b94fd2c49faaa14568742b7be68",
    problem:
      "ALU students face unique financial challenges with limited tools that understand their context — leading to poor spending habits and budget overruns during the academic term.",
    solution:
      "A responsive, data-driven budgeting interface tailored to student life — enabling expense tracking, visual spending breakdowns, and monthly budget enforcement to build lasting financial discipline.",
    features: [
      "Expense tracking with category breakdown",
      "Monthly budget limit enforcement",
      "Spending habit analysis and insights",
      "Responsive design for mobile and desktop",
      "Intuitive, accessible UI for financial literacy",
    ],
    techStack: [
      { name: "HTML", icon: "🌐" },
      { name: "CSS", icon: "🎨" },
      { name: "JavaScript", icon: "JS" },
    ],
    results:
      "Deployed as a summative project — a fully functional budgeting tool that demonstrates responsive UI skills and real-world application design for student financial management.",
  },
];

export const secondaryProjects = [
  {
    title: "EBMClear",
    summary:
      "Receipt compliance service that surfaces uncertainty instead of guessing when it cannot read a field; includes schema validation and documented two-node load-balanced deployment.",
    stack: ["Node.js", "PostgreSQL", "OCR"],
  },
  {
    title: "Bridgely",
    summary:
      "Connects Deaf, Blind, and hearing users in one live call; pitched at CodeXtreme Ingenious Hackathon.",
    role: "Project Lead and Co-Founder",
    stack: ["Flutter", "Node.js", "Express", "Twilio WebRTC"],
    detailPath: "/projects/polyvoice",
  },
  {
    title: "Smart Irrigation System",
    summary: "Simulated the circuit before wiring the hardware.",
    stack: ["Arduino Mega 2560", "Tinkercad"],
  },
];
