// The portfolio's content, all in one place. Edit this file to change what
// the site says; the pages only decide how it looks.
//
// Not in here: long-form stories and devlogs, which are MDX files in
// content/software/<repo>.mdx and content/games/<slug>.mdx (list them in
// STORY_REPOS / STORY_SLUGS below), and images, video, and music, which go
// in public/ and are referenced by path.

import type { Stage } from "@/app/games/games";
import type { JourneyStop } from "@/app/journey/types";
import type { Project } from "@/app/software/projects";
import type { SideQuest, SideQuestPhoto } from "@/app/side-quests/types";
import type { IconName } from "@/app/socials";

// ============================================================
// YOU
// ============================================================

/** The site's public origin: canonical URLs, Open Graph and the sitemap. Set SITE_URL where the site is built. */
// `||`, not `??`: CI passes an empty string while the variable is unset.
export const SITE_URL = process.env.SITE_URL || "http://localhost:3000";
/** The games site's origin: SITE_URL with a "games." subdomain (proxy.ts serves /games there). */
export const GAMES_URL = SITE_URL.replace(/:\/\/(www\.)?/, "://games.");

export const PERSON = {
  name: "Kahfi Rahmada",
  /** Article tab titles read "<shortName> — <article title>". */
  shortName: "Kahfi R",
  /** GitHub handle: source links and the live activity island. */
  github: "nrkahfirhmd",
  /** Shows the pulsing "Open to work" badge. */
  openToWork: true,
};

/** Contact links, in footer order. `icon` picks the drawing. */
export const SOCIALS: { label: string; href: string; icon: IconName }[] = [
  { label: "GitHub", href: "https://github.com/nrkahfirhmd", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nrkahfirhmd/", icon: "linkedin" },
  { label: "itch.io", href: "https://firanda.itch.io", icon: "itch" },
];

// ============================================================
// INDEX — the landing page at /
// ============================================================

export const HOME = {
  /** Browser tab title and search snippet for the whole site. */
  title: "Kahfi's Portfolio",
  description: "Kahfi Rahmada. Creating systems that think, play, and solve problems.",
  /** Words in [brackets] become the clickable green sparks. */
  tagline: "Software Engineer by [discipline]. Game Developer by [obsession].",
  /** What you're building right now: the island shows how many, and lists
   * them when opened. */
  nowBuilding: ["Project Akar Fehu", "Final Challenge ADA", "Omawe"],
};

// ============================================================
// FOOTER — closes every page but the index, which only uses `email`
// ============================================================

export const FOOTER = {
  hello: "Thanks for scrolling all the way down.",
  note: "I'm Kahfi. I make apps and games in Bali. If you want to talk about either, write to me.",
  /** Added to the note while PERSON.openToWork is true. */
  openToWork: "I'm looking for work, too.",
  email: "nurkahfirahmada@gmail.com",
  links: [
    { href: "/story", label: "Story" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About me" },
    { href: "/journey", label: "Journey" },
    { href: "/side-quests", label: "Side quests" },
  ],
};

// ============================================================
// STORY — the scroll film at /story
// ============================================================

// One continuous voice, told by the yellow note as it hops from word to word. [Brackets] mark
// the words that turn into the picture. Feedback is paraphrased from the devlogs in content/;
// the one real quote is whitejack.quote.
export const STORY = {
  title: "Kahfi R | Story",
  description: "Five times people told me what was wrong with something I built, and what changed.",
  // The heading is two lines that set to the same width; its full stop is the yellow note.
  hello: {
    heading: ["Hi there", "I’m Kahfi"],
    lines: ["I make apps and games in Bali,", "and I like problems that look [too small] to bother with."],
  },
  small: {
    chat: "Like the friend who’s always [5 minutes] away.",
    /** The texts behind it, person 1 first, taking turns. */
    texts: ["Yo, where are you?", "I'll be there in 5 minutes", "Ok, I'm also on my way"],
    journal: ["Or the journal that got", "too [long]", "to read back,"],
    table: "or the table you can only download [one page] at a time.",
    /** Handwritten on the note: mine, then theirs. */
    pad: ["When one of them bugs me, I build something and hand it over.", "Then people tell me what’s wrong with it."],
  },
  prabu: {
    name: "Prabu 2025",
    site: "Once, it was an orientation site for over [10.000] new students.",
    form: "They had tasks to hand in, so we built a form that sorted every one by itself.",
    ask: "Close to launch, the university asked for [Google Form] instead.",
    end: "We pushed back, they kept their answer, and we shipped on time [without it].",
    note: "Use Google Form instead.",
  },
  omawe: {
    name: "Omawe",
    again: "Another time, it was that friend again.",
    show: "Omawe shows everyone [on their way], so nobody has to ask.",
    wrong: "Then our testers said their friends were [in the wrong place].",
    move: "CloudKit was syncing on its own schedule, so we moved to a Go backend and [cut a feature] to make room.",
    end: "Now the pin [keeps up], and Omawe is on the App Store.",
  },
  bodyCount: {
    name: "Body Count",
    find: "Finding a pin is easy next to finding [one person] in Shibuya,",
    game: "which is the whole game of Body Count.",
    told: "It told you who to find in [a sentence].",
    prompt: "Brown Shirt, White Hat, with White Bag",
    missed: "Players couldn’t read it and watch the crowd.",
    cut: "So we cut the sentence into [four slots].",
    end: "It placed sixth out of 42, and I’d still change the core loop.",
  },
  yourSpace: {
    name: "Your Space",
    feelings: "Feelings don’t fit in [slots].",
    journal: "Your Space is a journal made for [rereading],",
    one: "and it used to ask for one feeling, and [how strong] it was.",
    testers: "Testers felt more than one thing, and they said the AI sounded [stiff].",
    end: "So we dropped the slider, and I brought the AI back to [what they wrote].",
  },
  whitejack: {
    name: "WhiteJack",
    alone: "The last one I made [alone], in a one-week jam.",
    stuck: "Two days in, I had nothing and nearly quit.",
    deck: "Then I had a blackjack deck so strong it keeps [busting],",
    boss: "and [nobody] got past the first boss.",
    end: "I added health recovery after each encounter, and a player wrote:",
    quote: "Mantap ini gamenya polished banget keren",
    gloss: "Indonesian, roughly: nice, this game is really polished, so cool.",
  },
  coretax: {
    name: "Coretax Scraper",
    quiet: "Sometimes nobody writes anything.",
    using: "They just keep using it.",
    end: "A tax team’s ten-minute export now takes under 15 seconds.",
  },
  map: {
    bandung: "I studied Informatics and AI in [Bandung].",
    gpa: "GPA 3.92",
    bali: "Then the Apple Developer Academy picked me, from over 10,000 applicants, and I moved to [Bali].",
    motto: "The motto there is to [unlearn].",
    practice: "I’ve had practice.",
  },
  next: {
    name: "Project Akar Fehu",
    twelve: "Now [twelve] of us are making our first full-scale game,",
    game: "a narrative puzzle for Steam called Project Akar Fehu, and I’m its lead designer.",
    end: "I expect [more notes].",
  },
  notes: ["These are from my friends at the academy.", "They were kinder than the playtesters."],
  end: { hello: "I'm looking for work.", note: "Write to me." },
};

// ============================================================
// SOFTWARE ENGINEERING — shown on /work
// ============================================================

export const SOFTWARE = {
  title: "Kahfi R — Software Engineering",
  description:
    "Software engineering work by Kahfi Rahmada: web apps, backends, smart contracts, and data systems.",
  summary:
    "I build software that makes everyday life a little better, with the small details that make it feel like home. Mobile, web, backend, blockchain, AI: whatever the product needs, I take it to done.",
  workHeading: "Selected work",
};

/** Current role, shown under the name. `null` hides the line. */
export const CURRENT: { role: string; company: string; companyUrl: string } | null = {
  role: "Junior iOS Developer",
  company: "Apple Developer Academy",
  companyUrl: "https://developeracademy.apps.binus.ac.id/bali/",
};

// Projects, newest first; field docs on the Project type (app/software/projects.ts).
export const PROJECTS: Project[] = [
  {
    slug: "jelaja",
    name: "Jelaja",
    cover: "/project-media/SE/jelaja_background.jpg",
    screen: "/project-media/SE/jelaja_capture.PNG",
    platform: "mobile",
    tagline: "Navigate Bali's Trans Metro Dewata buses and collect landmarks along the way",
    body: "An iOS app built in collaboration with Forum Diskusi Transportasi Bali to help riders navigate Trans Metro Dewata routes and collect popular Bali landmarks reachable by bus.",
    period: "Jul – Aug 2026",
    tags: ["Apple Developer Academy", "Forum Diskusi Transportasi Bali"],
    role: "iOS Developer",
    stack: ["SwiftUI", "CoreLocation", "MapKit"],
    live: "https://testflight.apple.com/join/JEydxGk4",
  },
  {
    slug: "your-space",
    name: "Your Space",
    cover: "/project-media/SE/your_space_background.jpg",
    screen: "/project-media/SE/your_space_recording.mp4",
    platform: "mobile",
    tagline: "A journaling app built for rereading, without the wall of text",
    body: "An iOS journaling app that turns past entries into digestible snippets and grounded insights, so looking back brings perspective instead of overwhelm.",
    period: "Oct 2026 – now",
    tags: ["Apple Developer Academy"],
    role: "Applied iOS AI Engineer",
    stack: ["SwiftUI", "SwiftData", "Apple Foundation Models", "Swift"],
    live: "https://apps.apple.com/id/app/id6829566352",
  },
  {
    slug: "omawe",
    name: "Omawe",
    cover: "/project-media/SE/omawe_bg.jpg",
    screen: "/project-media/SE/omawe_recording.mp4",
    platform: "mobile",
    tagline: "Group trips, without the \"where are you?\" texts",
    body: "An iOS app that turns passive location sharing into active trip awareness. Everyone heading to the same place shows up on the Lock Screen and in the Dynamic Island as on the way, running late, or arrived, so the group knows when to leave without sending a single message.",
    period: "Jun 2026 – Nov 2026",
    tags: ["Apple Developer Academy"],
    role: "Project Manager",
    stack: ["Swift", "Go"],
    live: "https://apps.apple.com/id/app/omawe-group-trip-tracker/id6788641544",
    website: "https://omaweapp.my.id",
  },
  {
    slug: "bitd-dashboard",
    name: "BITD Dashboard",
    cover: "/project-media/SE/bitd_bg.jpg",
    screen: "/project-media/SE/bitd_capture.jpg",
    platform: "web",
    tagline: "The operations dashboard for a Jakarta internet provider, and the ISPs it hosts",
    body: "A landing site plus admin and customer portals for BITD, an internet provider in the Jakarta area. Staff manage customers, packages, invoices, and support tickets, and provision subscribers straight onto MikroTik routers over RADIUS. The same platform hosts other ISPs as tenants, each with its own branded landing site.",
    period: "May 2026 – now",
    tags: ["freelance"],
    role: "Backend Engineer & Infra, team of 2",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "MikroTik"],
    live: "https://project.bitd.my.id",
  },
  {
    slug: "katamata",
    name: "KataMata",
    cover: "/project-media/SE/katamata_bg.jpg",
    screen: "/project-media/SE/katamata_recording.mp4",
    platform: "mobile",
    tagline: "Word collecting for expats learning the language of where they live",
    body: "An iOS app for expats who need the everyday language of the country they're living in. Collect a word and KataMata translates it, explains it, and shows how it's used, generated with Apple's Foundation Models.",
    period: "May – Jun 2026",
    tags: ["Apple Developer Academy"],
    role: "iOS Applied AI Engineer, team of 6",
    stack: ["SwiftUI", "Apple Foundation Models"],
  },
  {
    slug: "deqrypt",
    name: "DeQRypt",
    cover: "/project-media/SE/deqrypt_bg.jpg",
    screen: "/project-media/SE/deqrypt_capture.jpg",
    platform: "mobile",
    tagline: "Scan a QR, pay with DeFi, and let an AI agent put idle crypto to work",
    body: "A Base app that pays QR invoices straight from a DeFi position: a router contract swaps and settles in one atomic transaction. An AI agent built on LangChain and Gemini reads plain-language requests like \"invest my idle ETH\" and suggests lending moves, in a consultant mode that never signs anything unsafe on its own.",
    period: "Dec 2025 – Feb 2026",
    tags: ["hackathon", "Base Hackathon"],
    role: "AI Agent Architect & Backend Engineer, team of 5",
    stack: ["Next.js", "FastAPI", "LangChain", "Gemini", "Solidity", "Base"],
    live: "https://deqrypt.vercel.app",
    repo: "base-hackathon",
  },
  {
    slug: "coretax-scraper",
    name: "Coretax Scraper",
    cover: "/project-media/SE/coretax_bg.jpg",
    logo: "/project-media/SE/coretax_logo.png",
    tagline: "A Chrome extension that automates pulling tax data out of Coretax",
    body: "The tax team used to export Coretax data by hand, one table page at a time. This extension does the extraction for them, cutting manual processing time by 97.5%: from 10 minutes to under 15 seconds per task.",
    period: "Oct – Dec 2025",
    tags: ["internship"],
    role: "Automation Engineer & Data Analyst, solo",
    stack: ["JavaScript", "Chrome Extension (Manifest V3)"],
  },
  {
    slug: "mpi-k8s-performance",
    name: "Performance Analysis MPI on K8s",
    cover: "/project-media/SE/perfanalysis_bg.jpg",
    logo: "/project-media/SE/perf_analysis.webp",
    tagline: "Does MPI pay a price for running on Kubernetes? Benchmarked against bare metal",
    body: "A study of what containerising HPC workloads costs. The same MPI jobs, a LAMMPS molecular-dynamics simulation (500,000 atoms) and the OSU latency benchmark, ran at 1 to 32 processes on bare metal and on Kubernetes, and an interactive dashboard compares runtime, scaling, and message latency side by side.",
    period: "Sep – Dec 2025",
    tags: ["coursework", "Guriang HPC"],
    role: "Data Analyst, team of 3",
    stack: ["MPI", "Kubernetes", "LAMMPS", "Python", "Dash", "Plotly"],
  },
  {
    slug: "sobat-warung",
    name: "Sobat Warung",
    cover: "/project-media/SE/sobat_bg.jpg",
    logo: "/project-media/SE/sobat_logo.png",
    tagline: "A WhatsApp assistant that helps small shop owners run their warung",
    body: "A WhatsApp chatbot for warung owners. They register their shop and log daily sales just by chatting, and in return get a forecast of what will sell and which products to bundle, drawn from sales history, holidays, and fuel prices.",
    period: "Aug 2025",
    tags: ["competition", "COMPFEST 2025"],
    role: "Backend Developer & Machine Learning Engineer, team of 3",
    stack: ["FastAPI", "MongoDB", "Twilio", "Darts", "LightGBM", "FP-Growth"],
  },
  {
    slug: "prabu-2025",
    name: "Prabu 2025",
    cover: "/project-media/SE/prabu_bg.jpg",
    screen: "/project-media/SE/prabu_capture.png",
    platform: "web",
    tagline: "The website for the 2025 Padjadjaran University orientation, used by 10.000+ new students",
    body: "The orientation's home on the web: the university's profile, the learning material new students work through, and the place they hand in their orientation tasks.",
    period: "Jun – Aug 2025",
    tags: ["freelance"],
    role: "Lead Frontend Engineer",
    stack: ["Next.js", "Docker", "Google Sheets & Drive API"],
  },
  {
    slug: "14th-grand-summit",
    name: "14th Grand Summit",
    cover: "/project-media/SE/gs14_bg.jpg",
    screen: "/project-media/SE/gs14_recording.mp4",
    platform: "web",
    tagline: "Registration and participant dashboard for Grand Summit, StudentsxCEOs Bandung's annual student business case competition",
    body: "The website for the 14th Grand Summit, StudentsxCEOs Bandung's annual event for undergraduates from national and international universities. Teams read up on the Business Case and Mini Case Competitions, register in a guided multi-step form, and follow their entry from a participant dashboard.",
    period: "Mar – Aug 2025",
    tags: ["volunteering"],
    role: "Project Manager, team of 7",
    stack: ["Next.js", "Express.js", "Google Sheets & Drive API"],
  },
  {
    slug: "himatif-apps-v2",
    name: "Himatif Apps v2",
    cover: "/project-media/SE/himatif_bg.jpg",
    screen: "/project-media/SE/himatif_recording.mp4",
    platform: "web",
    tagline: "A superapp for Universitas Padjadjaran's Informatics Engineering student association",
    body: "Himatif's web superapp keeps the association's records in one place: members, competitions, events, and more. Version 2 rebuilds it on a current stack, with Next.js and Express.js.",
    period: "Feb – Dec 2025",
    tags: ["freelance"],
    role: "Project Manager, team of 3",
    stack: ["Next.js", "Express.js"],
    live: "https://apps.himatif.org",
  },
  {
    slug: "nyisa",
    name: "Nyisa",
    cover: "/project-media/SE/nyisa_bg.jpg",
    screen: "/project-media/SE/nyisa_capture.png",
    platform: "web",
    tagline: "Restaurants' leftover food, sold before it goes to waste",
    body: "A web marketplace where restaurants list surplus food that's still perfectly edible, and customers pick it up at lower prices. Browse by restaurant or dish, add to cart, and order, so less good food ends up thrown away.",
    period: "Feb – Jun 2025",
    tags: ["coursework"],
    role: "Backend Developer & AI Engineer, team of 6",
    stack: ["React", "Express.js"],
  },
  {
    slug: "agriclime",
    name: "AgriClime",
    cover: "/project-media/SE/agriclime_bg.jpg",
    logo: "/project-media/SE/agriclime_logo.png",
    tagline: "Weather forecasts and alerts that help farmers plan around the climate",
    body: "An Android app that helps farmers plan around the weather. A forecasting model predicts the next hours from the last day of hourly readings for their location, and a classifier labels the conditions ahead, served to the app through a Flask API.",
    period: "Nov – Dec 2024",
    tags: ["Bangkit capstone"],
    role: "Backend & Machine Learning Engineer, team of 7",
    stack: ["TensorFlow", "Keras", "Flask", "Kotlin"],
    repo: "agriclime-ml",
  },
  {
    slug: "dekorin",
    name: "Dekorin",
    cover: "/project-media/SE/dekorin_bg.jpg",
    logo: "/project-media/SE/dekorin_logo.png",
    tagline: "A marketplace for booking home-decoration vendors",
    body: "An e-commerce platform for booking home-decoration services: furniture layout, lighting, and more. Customers browse vendors' offerings, ask questions, and send requests; vendors accept, reject, and complete orders from their own dashboard and list new services.",
    period: "Jul – Aug 2024",
    tags: ["competition", "ISC Diesco 2024"],
    role: "Project Manager & Full-stack Developer, team of 5",
    stack: ["Laravel", "PHP", "Blade"],
    repo: "isc-diesco",
  },
  {
    slug: "nabawi-habits",
    name: "Nabawi Habits",
    cover: "/project-media/SE/nabawi_bg.jpg",
    screen: "/project-media/SE/nabawi_recording.mp4",
    platform: "web",
    tagline: "A landing page on living the Prophet Muhammad's way: heart, body, and mind",
    body: "A single-page site, built for the Festida Unida Gontor 2024 landing page competition, that walks through the Prophet Muhammad's habits for a healthy heart, body, and mind. Each tip is paired with the hadith or Qur'an verse it comes from.",
    period: "Jan 2024",
    tags: ["competition", "5th of 60+ teams"],
    role: "Frontend Developer, team of 3",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://nabawihabits.vercel.app",
  },
];

/** Projects with a long-form story at content/software/<slug>.mdx. */
export const STORY_REPOS = new Set<string>([
  "jelaja",
  "your-space",
  "omawe",
  "katamata",
  "himatif-apps-v2",
  "prabu-2025",
  "14th-grand-summit",
  "coretax-scraper",
  "nabawi-habits",
  "sobat-warung",
  "dekorin",
  "nyisa",
  "agriclime",
  "deqrypt",
  "bitd-dashboard",
  "mpi-k8s-performance",
]);

// ============================================================
// GAME DEVELOPMENT — shown on /work
// ============================================================

export const GAMES = {
  title: "Kahfi R — Game Development",
  description:
    "Games by Kahfi Rahmada with Batang Kayu Studio: stealth comedy, crowd-spotting puzzles, and whatever's next in the forge.",
  role: "Founder",
  /** Extra contacts in the /games Socials card (beside GitHub and LinkedIn). */
  discord: { username: "sakyta_", url: "https://discord.com/users/444103380353417232" },
  cv: "/Kahfi Rahmada - CV Game Design.pdf",
  /** /games order, most featured first, by slug; unlisted games follow, newest first. */
  order: ["whitejack", "body-count", "green-sapphire", "final-auction", "warnet", "pakem-unbound", "dont-let-anyone-win"],
  /** Get a "Featured" chip on /games. */
  featured: ["whitejack", "body-count"],
  /** Instagram account for the video essays, shown on /games. */
  videoEssays: {
    handle: "@playdissected",
    url: "https://www.instagram.com/playdissected/",
    /** Every reel, most-viewed first; covers and `views` scraped from the Instagram reels grid on 11 Dec 2026. */
    reels: [
      { url: "https://www.instagram.com/reel/DgPoV7GzVbk/", cover: "/project-media/IG/DgPoV7GzVbk.webp", views: "186K", about: "Why the GTA 6 locked-weapons rumor is a clash of gameplay pillars" },
      { url: "https://www.instagram.com/reel/DgtWhbghJFE/", cover: "/project-media/IG/DgtWhbghJFE.webp", views: "50.2K", about: "Is Mobile Legends' dark system a myth? EOMM versus SBMM matchmaking" },
      { url: "https://www.instagram.com/reel/DgRgSdchi_b/", cover: "/project-media/IG/DgRgSdchi_b.webp", views: "33.6K", about: "RDR2's Honor system versus GTA 6's Irredeemable status" },
      { url: "https://www.instagram.com/reel/DghQxrXhEED/", cover: "/project-media/IG/DghQxrXhEED.webp", views: "29.5K", about: "Why Valorant holds the sound on your fourth kill" },
      { url: "https://www.instagram.com/reel/DgkO_Z1hAPr/", cover: "/project-media/IG/DgkO_Z1hAPr.webp", views: "10.8K", about: "How Hollow Knight's weightless sword still feels heavy" },
      { url: "https://www.instagram.com/reel/Dge8p1Nh9pr/", cover: "/project-media/IG/Dge8p1Nh9pr.webp", views: "9.1K", about: "Player agency in GTA VI: choices that make you think before you press" },
      { url: "https://www.instagram.com/reel/Dgo9sGYBrFy/", cover: "/project-media/IG/Dgo9sGYBrFy.webp", views: "4.3K", about: "Vertical slices: why E3 demos look finished when only one level is" },
      { url: "https://www.instagram.com/reel/DgUXNLWBBAQ/", cover: "/project-media/IG/DgUXNLWBBAQ.webp", views: "3.8K", about: "Balatro is a calculator given juice: visuals, audio, and haptics" },
      { url: "https://www.instagram.com/reel/DgNOlFLhddt/", cover: "/project-media/IG/DgNOlFLhddt.webp", views: "3.5K", about: "Rules, core loop, and flow: what makes a game hard to put down" },
      { url: "https://www.instagram.com/reel/DgYsBk0BJVT/", cover: "/project-media/IG/DgYsBk0BJVT.webp", views: "2.5K", about: "Player motivation: different players, different ways to play" },
      { url: "https://www.instagram.com/reel/DgcvfV0h8lr/", cover: "/project-media/IG/DgcvfV0h8lr.webp", views: "2.2K", about: "Character design is the reason behind a character's gameplay" },
      { url: "https://www.instagram.com/reel/DgmaaWpBfYf/", cover: "/project-media/IG/DgmaaWpBfYf.webp", views: "1.5K", about: "Paper prototypes test rules, digital prototypes test feel" },
      { url: "https://www.instagram.com/reel/DgzvwkDBlt2/", cover: "/project-media/IG/DgzvwkDBlt2.webp", views: "1.3K", about: "How Celeste and Hollow Knight cheat in your favor so your jump lands" },
      { url: "https://www.instagram.com/reel/DgW8gPth4Yp/", cover: "/project-media/IG/DgW8gPth4Yp.webp", views: "445", about: "The MDA framework through Among Us: no rule says lie, yet everyone does" },
    ],
    /** The channel's case-study sheet, same shape as a game's `sheet`. */
    study: {
      name: "Playdissected",
      genre: "Game design video essays",
      hook: "Short videos that break down and explain the game design in a game, and introduce game design in general",
      blurb:
        "Playdissected is my Instagram and YouTube channel for game design video essays. Each video picks a single choice in a well-known game, like a locked-weapons rumor, an honor system, or a sound cue, and unpacks the design logic behind it in under 3 minutes.",
      role: "Researcher, writer, and editor: I research, script, and cut every video myself.",
      contribution: [
        { title: "One question per video", body: "Every video starts from a single question about a design choice and answers it with the game's own systems, not opinion." },
        { title: "Systems, not reviews", body: "I compare how games solve the same problem, such as RDR2's Honor system against GTA 6's Irredeemable status, so the lesson carries beyond one title." },
        { title: "Written for short video", body: "Scripts are cut to the one idea a viewer can hold in under 3 minutes, with the payoff placed where people would otherwise swipe away." },
        { title: "Learning in public", body: "It's my way of sharing knowledge while also deepening my own. I study a design, experiment with mechanics and core loops, then explain what I learned." },
      ],
      technical: [
        { title: "Design vocabulary", body: "Pillars, core loops, feedback, and player motivation are the tools each video uses to explain what a mechanic is for." },
        { title: "Engagement over views", body: "The top reel passed 186K views, but I judge a video by its engagement and reach, not by views alone." },
      ],
      learned:
        "Explaining a game design choice in under 3 minutes forces me to find its real purpose. If I can't say it simply, I haven't understood it yet, and that habit carries straight back into the games I design.",
    },
  },
  /** Engines and languages, in the /games sidebar. */
  toolkit: ["Unity", "Godot"],
  summary:
    "Game Designer who builds the games I design. I bridge systems thinking, rapid prototyping, and player feel.",
  libraryHeading: "Library",
  /** Last line of the credits footer. */
  thanks: "Thanks for playing.",
  /** The About sheet on /games: /about, told for the games industry. "**bold**" works in `bio`. */
  about: {
    place: "Game Designer & Developer",
    lead: "I want to make games that stay with people long after they stop playing.",
    stats: [
      { value: "6", label: "games shipped", note: "in 2026" },
      { value: "#4", label: "in Core Loop", note: "Body Count, judged 3.909" },
      { value: "1st", label: "Community Choice", note: "WhiteJack, GGG Jam" },
    ],
    bio: [
      "I'm Kahfi Rahmada, a game designer who builds the games I design. I founded **Batang Kayu Studio**, and I'm the **lead game designer on Project Akar Fehu**, a narrative-driven puzzle game for Steam, built in Unity by a team of twelve.",
      "The studio grew out of game jams. In 2026 I shipped six games, from **WarNet**, a stealth comedy for GameSeed made by a team of eight (Top 90), to **Body Count**, which placed **6th of 42** at Very Disco Game Jam and 4th in Core Loop. Four of the six I made solo; one of them, **WhiteJack**, built in a week, won **1st overall** at GGG Jam, plus Community Choice and Best Art & Audio.",
      "I bridge **systems thinking, rapid prototyping, and player feel**. I studied Informatics with a major in Artificial Intelligence and build iOS products at the Apple Developer Academy @ BINUS, Bali, so I can take a design from the document to a playable build.",
      "Right now, I'm also **deepening my knowledge of game design** while experimenting with a bunch of mechanics and core loops. After I learn something, I want to share it through **short-form video on Instagram and YouTube**.",
      "Next, I'm looking to join a game team as a **game designer or game developer**.",
    ],
    /** Newest roles, from the game design CV; shown as a timeline. */
    experience: [
      {
        org: "Batang Kayu Studio",
        role: "Founder & Lead Game Designer",
        type: "Independent Game Studio",
        when: "June 2026 – Present",
        summary: "Co-founded the studio with three others from the \"Tunggu Aku Buat Game Nanti\" team after GameSeed 2026, and lead game design on Project Akar Fehu with a team of 12.",
        study: {
          blurb: "An independent game studio I co-founded with three others, growing out of our GameSeed 2026 team, Tunggu Aku Buat Game Nanti. Our vision is to create games that are memorable and enjoyable for players, starting with our first full-scale Steam title, Project Akar Fehu, built with a team of 12.",
          role: "I co-founded the studio from the Tunggu Aku Buat Game Nanti team and lead game design on Project Akar Fehu, a narrative-driven puzzle game for Steam, with a team of twelve.",
          contribution: [
            { title: "Founding the studio", body: "Co-founded Batang Kayu Studio with three others from the Tunggu Aku Buat Game Nanti team after GameSeed 2026, where WarNet finished in the top 90 of 260." },
            { title: "Lead game design", body: "Own the design of Project Akar Fehu and break it into systems a team of twelve can build." },
            { title: "Where it started", body: "WarNet and GameSeed 2026 were my first real build in game development, where I learned how a game goes from a premise on paper to a playable build." },
            { title: "Studio leadership and outreach", body: "Represent the studio in meetings with publishers, fellow studio founders, and industry peers to build connections and open up opportunities." },
          ],
          technical: [
            { title: "Aligning the team on the design", body: "Learned how to carry a game design out of my head and the document into the build, explaining systems and intent until everyone is making the same game." },
            { title: "Filtering detail by audience", body: "Learned how to break down and trim design details depending on who I am talking to, giving the team clear specs while keeping the big picture sharp for stakeholders." },
            { title: "Breaking a premise into buildable systems", body: "Turned high-level game concepts into clear gameplay pillars and mechanics that programmers, artists, and writers can implement in parallel." },
            { title: "Design boards and production flow", body: "Used FigJam boards, kanban priorities, and gameplay flow maps to bridge design documents with day-to-day engineering." },
          ],
          learned: "Going from my first game jam build in WarNet to co-founding a studio taught me that game design is as much about communication as it is about mechanics. Breaking a premise into buildable systems only works when the whole team sees the same game, and pitching it to publishers or stakeholders means knowing which details to keep and which to cut.",
          projects: ["warnet"],
          gallery: "grid" as const,
          shots: ["/journey/batang_kayu_1.webp", "/journey/batang_kayu_2.webp"],
        },
      },
      {
        org: "Apple Developer Academy @ BINUS, Bali",
        role: "Game Developer",
        type: "Kuta, Bali",
        when: "March 2026 – Present",
        summary: "Building through Challenge Based Learning: Green Sapphire, and Body Count with a team of 4, which placed 6th of 42.",
        study: {
          cover: "/journey/ADA_cover.jpg",
          coverPosition: "center 44%",
          blurb: "The first international Apple Developer Academy in Asia, run by Apple and BINUS University in Bali. It is a full-time program for 220 learners from 10+ countries, selected from 10,000+ applicants, training T-shaped builders across coding, UI/UX design, and business for the Apple ecosystem through Challenge Based Learning across 8 challenges.",
          role: "I mainly build iOS software here, and along the way I got the chance to build games.",
          contribution: [
            { title: "Unlearn, then relearn", body: "The Academy's motto is to unlearn. I had to set aside my old habits and relearn everything from the ground up, including how I approach building a product." },
            { title: "Challenge Based Learning", body: "Every project ran through an iterative cycle of investigation, execution, and reflection: researching the real problem first, building from what I found, and reflecting on what worked before the next pass." },
            { title: "Owner and human of the product", body: "I learned to be both the owner of the product, accountable for its decisions and direction, and the human behind it, staying close to the people who actually use what I make." },
            { title: "Mutual growth with learners and mentors", body: "Constant feedback, critiques, and side-by-side work with other learners and mentors pushed us to grow together and shaped how I work today." },
          ],
          technical: [
            { title: "Game design theory", body: "Studied the fundamentals behind why games work: core loops, pillars, player motivation, and game feel, then applied them directly in my Academy game projects." },
            { title: "Prototyping and rapid playtesting", body: "Built small playable prototypes early, put them in front of players, and iterated from what tripped them up instead of guessing on paper." },
            { title: "Apple game development with Godot and Unity", body: "Built and shipped games for the Apple ecosystem using both Godot (Green Sapphire) and Unity (Body Count), working through iOS controls, performance, and TestFlight builds." },
            { title: "Haptics and accessibility with HIG for Games", body: "Implemented Core Haptics and accessibility features guided by Apple's Human Interface Guidelines for Games, pairing tactile feedback with options like Colorblind Assist and Reduce Motion." },
          ],
          learned: "Unlearning how I used to build products was the biggest shift. Going through Challenge Based Learning with other learners and mentors taught me to investigate before building, playtest early, and reflect honestly on every pass. Carrying that mindset into game design, from core loops and rapid prototypes to haptics and accessibility, showed me what it means to be both the owner and the human behind what I make.",
          projects: ["green-sapphire", "body-count"],
          photos: [1, 2, 3, 4, 5, 6].map((n) => `/journey/ADA_${n}.webp`),
        },
      },
    ],
    valuesTitle: "How I design and build games",
    values: [
      {
        number: "01",
        title: "Read the theme as a premise",
        body: "A theme is a question to answer, not a word to put on screen. I look for the angle that turns it into a rule the player plays by: \"Overpowered\" became a deck too strong to play, and \"Lucky Number\" a lottery nobody is allowed to win.",
      },
      {
        number: "02",
        title: "Design into code",
        body: "A design only counts once it's playable. I break an idea into a few systems a team can build, then stay with it from the design document into the build, explaining it until everyone plays the same game in their head. On WarNet, that was most of my month.",
      },
      {
        number: "03",
        title: "Playtest, then change",
        body: "Players show what the design actually does, so I trust what they do over what I planned. When no one got past WhiteJack's first boss, I added recovery between encounters; when Body Count's target prompt slowed players down, we turned a sentence into four slots.",
      },
      {
        number: "04",
        title: "Curiosity and ownership",
        body: "Great games come from teams who genuinely love making them. Whether it's a one-week jam or a full-scale game, I bring curiosity to every idea and ownership of whatever part I take on, from the first prototype to the shipped build.",
      },
    ],
  },
};

export const STUDIO = {
  name: "Batang Kayu Studio",
  url: "https://batangkayu.itch.io",
};

// The library, oldest to newest. `kind` is "game" (default), "art", "video",
// or "music". Media: `cover` (image / poster / album art) sits in front,
// `bg` behind it blurred (without a `bg`, the cover is blurred in instead),
// plus `video` and `audio`. `shots` (screenshots) and `hook` (a one-line
// headline) are for /games. Two tile shapes: square (the default) and
// `wide: true`, where the front shows on a screen. A `locked` entry always
// sits last.
export const STAGES: Stage[] = [
  {
    id: "1-1",
    slug: "warnet",
    name: "WarNet: War on The Bandwidth",
    blurb:
      "It's the early 2000s, the warnet is packed, and you've just started the biggest download of your life. Turn between your screen and the people around you: look busy, handle the friends and strangers who won't leave you alone, and hack your way out when the operator gets suspicious. Hit 100% before your billing time runs out, or before he works out who's eating all the bandwidth.",
    genre: "Stealth / Survival",
    engine: "Unity",
    platforms: "Browser, Windows, macOS",
    role: "Game Designer & Programmer",
    team: "Team of 8",
    award: "Top 90 out of 235",
    status: "Done",
    cover: "/project-media/GD/warnet_cover.png",
    icon: "/project-media/GD/warnet_app_icon_v3.png",
    video: "/project-media/GD/warnet_gameplay.mp4",
    shots: ["/project-media/GD/warnet_ss.webp"],
    wide: true,
    play: "https://batangkayu.itch.io/237-warnet-tunggu-aku-buat-game-nanti-pc",
    sheet: {
      role: "I broke the premise down into systems the team of eight could build, and spent much of the month explaining that design while we built it.",
      contribution: [
        { title: "Three gameplay pillars", body: "Turned \"don't get caught while downloading\" into random events, side tasks, and abilities: one obstacle and two ways around it." },
        { title: "NPC lore", body: "Wrote 10 NPCs with backstories so the event and dialogue writers had lore to pull from; 7 made it into the game." },
      ],
      technical: [
        { title: "Suspicion meter", body: "The operator doesn't patrol. He gets suspicious, and the meter shows how close he is to catching you." },
        { title: "Brantam economy", body: "Brantam, a fighting minigame, is how you earn money, so I also designed the economy flow around it." },
      ],
      learned: "Time ran out before the list did, and we cut deep into random events, side tasks, and 3 of the 10 NPCs. A polished design doc means little if most of it gets left on the table. Small scope first: get the core loop working, then expand and polish.",
      gallery: "grid",
      shots: [
        "/project-media/GD/warnet_shot_1.webp",
        "/project-media/GD/warnet_shot_2.webp",
        "/project-media/GD/warnet_shot_3.webp",
        "/project-media/GD/warnet_shot_4.webp",
      ],
    },
  },
  {
    id: "1-2",
    slug: "body-count",
    name: "Body Count: Shibuya Crossing",
    blurb:
      "Rush hour on Shibuya's crossing, and somewhere in the crowd is the one person you're looking for. Read the target's hair, shirt, pants, and bag, then tap to catch them before they walk off screen. Every wave brings a bigger, faster crowd and more traits to match. Clear the score before your catches run out, and pick upgrades between waves to keep your combo alive.",
    genre: "Casual / Arcade",
    engine: "Unity",
    platforms: "iOS",
    role: "Game Programmer & Music Composer",
    team: "Team of 4",
    award: "6th out of 42 entries",
    achievements: ["6th overall out of 42 entries", "4th in Core Loop"],
    status: "Done",
    cover: "/project-media/GD/body_count_cover.jpg",
    icon: "/project-media/GD/body_count_icon.png",
    logo: "/project-media/GD/bc_cover.png",
    video: "/project-media/GD/body_count_trailer.mp4",
    shots: ["/project-media/GD/body_count_ss.png", "/project-media/GD/body_count_leaderboard.PNG"],
    play: "https://batangkayu.itch.io/body-count-shibuya-crossing",
    testflight: "https://testflight.apple.com/join/7S21PHFq",
    sheet: {
      role: "I made the music and programmed a big share of the game, in a team of four.",
      contribution: [
        { title: "Music", body: "Funk jazz and lo-fi jazz made in GarageBand. On pause or the upgrade screen, a deep-sea filter kicks in and only the melody stays." },
        { title: "Waves and upgrades", body: "Each wave scales crowd size, speed, and traits to match (1 up to all 4), with Health, Multiplier, Combo Bonus, and Combo Decay Time upgrades between waves." },
        { title: "Game feel", body: "Layered visual, audio, and haptic feedback on catches, refined as we playtested." },
        { title: "Playtest-driven redesign", body: "When playtesters couldn't read the target while the crowd moved, we rebuilt it as four trait slots you take in at a glance." },
      ],
      technical: [
        { title: "A crowd that stays light", body: "Each pedestrian gets their own speed and crossing time, new ones spawn only when needed, and anyone past the bottom edge is removed. Only the people on screen exist." },
        { title: "Distinctly Apple", body: "Core Haptics that ramp with your combo, the native Share Sheet with a run screenshot, and GameKit leaderboards." },
        { title: "Combo system", body: "Combo Bonus and Combo Decay Time set how long a streak lasts, and haptics ramp with the combo, so a streak is felt as well as seen." },
        { title: "Accessibility", body: "Colorblind Assist pairs colors with shape icons, Reduce Motion cuts the shake and confetti, and text size and audio levels are adjustable." },
      ],
      gallery: "phones",
      shots: [
        "/project-media/GD/body_count_phone_1.webp",
        "/project-media/GD/body_count_phone_2.webp",
        "/project-media/GD/body_count_phone_3.webp",
        "/project-media/GD/body_count_phone_4.webp",
      ],
      learned: "Playtesters struggled to read the target as a sentence while the crowd moved, so we redesigned it as four trait slots you take in at a glance. It was also my first time realizing how rapid playtesting can make a game better. Judges still found the goal and the heart loss unclear. Next time I'd work on cohesion and the core loop first, because those are where it fell short.",
    },
  },
  {
    id: "1-4",
    slug: "green-sapphire",
    name: "Green Sapphire",
    blurb:
      "You wake on cold stone in a five-cell jail, with only a fallen knight to guide you. Read each warden's telegraph, dodge through the attack, and strike back with rapier thrusts, Blink, and wall-bouncing Ricochet. No stats, no loot, no grind: just boss fights drawn in three shades of green. Win the sapphires, open the great gate, and face the boss that fights with your own moves.",
    genre: "Action / Boss Rush",
    engine: "Godot",
    platforms: "iOS",
    role: "Game Developer",
    status: "Done",
    cover: "/project-media/GD/green_sapphire_cover.png",
    icon: "/project-media/GD/green_sapphire_icon.png",
    logo: "/project-media/GD/green_sapphire_logo.png",
    video: "/project-media/GD/green_sapphire_trailer.mp4",
    shots: ["/project-media/GD/green_sapphire_grid.png"],
    play: "https://firanda.itch.io/green-sapphire",
    testflight: "https://testflight.apple.com/join/tEvGHRhf",
    sheet: {
      role: "Design and development in Godot for iOS.",
      contribution: [
        { title: "Game feel", body: "Hit-stop, screen shake, and a timed dodge that slows the game down for your answer, so every thrust and Blink lands with weight." },
        { title: "Combat design", body: "Light and heavy rapier thrusts, Blink, wall-rebounding Ricochet, and an Ultimate charged by clean hits." },
        { title: "Boss design", body: "Each warden is built around its own spatial problem: orbiting keys, a sweeping crescent blade, beam-bending crystals, and a shrinking floor. The final boss, the Mirror, turns your own abilities back against you." },
        { title: "Rapid playtesting", body: "After the challenge ended, I playtested with four friends and tuned the combat and bosses from what they struggled with." },
      ],
      technical: [
        { title: "Game feel implementation", body: "Learned how to build juice in code: hit-stop, camera shake, and timing windows, tuned until attacks and dodges feel responsive." },
        { title: "Shaders", body: "Learned shaders to push the three-shade green look, so danger reads through motion, shape, and contrast with no red on screen." },
      ],
      gallery: "grid",
      shots: [
        "/project-media/GD/green_sapphire_shot_1.png",
        "/project-media/GD/green_sapphire_shot_2.png",
        "/project-media/GD/green_sapphire_shot_3.png",
        "/project-media/GD/green_sapphire_shot_4.png",
      ],
      learned: "I learned how to create an action game with decent juice by implementing game feel and good combat design. After the challenge ended, I kept developing the game by playtesting with four of my friends and adjusting based on what I saw. I also kept designing the combat and the bosses, and I had fun designing the bosses.",
    },
  },
  {
    id: "1-5",
    slug: "dont-let-anyone-win",
    name: "Don't Let Anyone Win",
    blurb:
      "It's the night shift at the lottery office, and the ball machine draws honest numbers from 00 to 99. Your job is to make sure nobody wins. Rig the math with arithmetic punch cards, feed inconvenient paperwork to the shredder, and stall callers on the phone lines. Keep the jackpot unclaimed until the broadcast ends, and the cash is yours.",
    genre: "Puzzle / Comedy",
    engine: "Unity",
    platforms: "Browser",
    role: "Game Developer",
    award: "35th out of 890 entries",
    // Official Unity Game Jam 2026 results, out of 890 entries.
    achievements: ["35th overall out of 890 entries", "27th in Uniqueness"],
    status: "Done",
    cover: "/project-media/GD/dlaw_cover.png",
    icon: "/project-media/GD/dlaw_app_icon.png",
    video: "/project-media/GD/dlaw_trailer.mp4",
    shots: ["/project-media/GD/dlaw_grid.jpg"],
    wide: true,
    play: "https://firanda.itch.io/dont-let-anyone-win",
    sheet: {
      role: "Design and development in Unity for the browser.",
      contribution: [
        { title: "The inverted lottery", body: "Read the theme Lucky Number backwards: the draw is honest, and your job is to keep anyone else's number from counting." },
        { title: "Back-office tools", body: "Arithmetic punch cards change how the drawn digits combine, the shredder destroys paperwork, and phone lines stall claimants." },
      ],
      technical: [
        { title: "Fixed-canvas HUD", body: "The HUD is laid out on a fixed 640×360 canvas and scaled to the window." },
        { title: "Phase-gated tutorial", body: "The tutorial advances by game phase and limits looks, leaning, and clicks to what the current step teaches." },
      ],
      gallery: "grid",
      shots: [
        "/project-media/GD/dlaw_shot_1.jpg",
        "/project-media/GD/dlaw_shot_2.jpg",
        "/project-media/GD/dlaw_shot_3.jpg",
        "/project-media/GD/dlaw_shot_4.jpg",
      ],
    },
  },
  {
    id: "1-6",
    slug: "pakem-unbound",
    name: "Pakem: Unbound",
    blurb:
      "In wayang theater, the Dalang's sacred script, the Pakem, decides every story, and this one ends with your death. Play as Gadjah Mada, rising from Bhayangkara guard to Mahapatih of Majapahit, in turn-based fights on a shadow-puppet stage. When the odds turn impossible, flare the Blencong lamp to freeze the show, then swap stats, traits, and enemy moves to rewrite the rules.",
    genre: "Turn-Based RPG",
    engine: "Unity",
    platforms: "Browser",
    role: "Game Developer",
    award: "Finalist",
    achievements: ["Finalist", "Top 30 out of 70"],
    status: "Done",
    cover: "/project-media/GD/pakem_cover.png",
    icon: "/project-media/GD/pakem_app_icon_v3.png",
    video: "/project-media/GD/pakem_trailer.mp4",
    shots: ["/project-media/GD/pakem_grid.jpg"],
    play: "https://firanda.itch.io/pakem-unbound",
    sheet: {
      role: "Design and development in Unity for the browser.",
      contribution: [
        { title: "Turn-based combat", body: "Strike, Guard, Mantra, and Focus. Taking hits against impossible odds charges Willpower and Break Points." },
        { title: "The Blencong edit mode", body: "Ignite the lamp to freeze the stage, then drag and swap stats, traits, or telegraph scrolls before the rules snap back." },
        { title: "A stage instead of menus", body: "Every piece of UI belongs to the wayang performance: the kelir screen, the blencong lamp, and the gedebog base holding turn rods and skill scrolls." },
      ],
      technical: [
        { title: "Hit-stop on unscaled time", body: "Game code runs on unscaled time, so hit-stop freezes the fight without stopping the music or UI." },
        { title: "Gamelan from cipher scores", body: "The music is generated from kepatihan cipher scores into two seamless loops." },
      ],
      gallery: "grid",
      shots: [
        "/project-media/GD/pakem_shot_1.jpg",
        "/project-media/GD/pakem_shot_2.jpg",
        "/project-media/GD/pakem_shot_3.jpg",
        "/project-media/GD/pakem_shot_4.jpg",
      ],
    },
  },
  {
    id: "1-7",
    slug: "whitejack",
    name: "WhiteJack",
    blurb:
      "You're a legendary high roller with a rigged championship deck so overpowered that almost every hand busts past 21. To win, you have to make it worse. Play three hands per ante, beat the dealer before you lose your three chips, then spend your winnings to shred, stamp, and nerf your own cards. Survive nine antes and the rule-bending boss dealers waiting at the table.",
    genre: "Roguelite / Deckbuilder",
    engine: "Unity",
    platforms: "Browser",
    role: "Game Developer",
    award: "1st overall",
    achievements: ["1st overall", "Community Choice", "Best Art & Audio"],
    status: "Done",
    cover: "/project-media/GD/whitejack_cover.png",
    icon: "/project-media/GD/whitejack_app_icon.png",
    video: "/project-media/GD/whitejack_gameplay.mp4",
    shots: [
      "/project-media/GD/whitejack_encounter.webp",
      "/project-media/GD/whitejack_shop.webp",
      "/project-media/GD/whitejack_boss.webp",
    ],
    wide: true,
    play: "https://firanda.itch.io/whitejack",
    sheet: {
      role: "Design, code, and balancing in Unity, in one week.",
      contribution: [
        { title: "The hook", body: "Reframed the theme Overpowered as a premise: what if your deck is strong in Poker, but now you're playing Blackjack, where that strength works against you?" },
        { title: "The De-Escalation Desk", body: "Between antes you spend winnings to shred high cards, stamp Kings down, apply nerf stickers, and unpin VIP badges." },
        { title: "First-encounter balance", body: "In the early prototype no one got past Boss 1. Health recovery after each encounter gave players room to reach the real loop." },
        { title: "Rapid playtesting and fixing", body: "I put the build in front of players early, watched where they got stuck, and fixed it within the same day, so the one-week jam still got several rounds of feedback." },
      ],
      technical: [
        { title: "Boss rule overrides", body: "Dealer rules are structured so bosses like The Red-Suit Auditor, The Speed Dealer, and The Purist bend blackjack without breaking standard hands." },
        { title: "Breakdown UI", body: "Each hand shows how its total was reached and which cards pushed it past 21, so a bust teaches the player what to fix in the deck." },
        { title: "Game feel", body: "Card interactions, feedback, and pacing were the hardest part of the build, and still the area I'm sharpening." },
        { title: "Balancing using bots", body: "Bots played the game for me, so I could tune card values, health recovery, and boss rules against many runs instead of only my own hands." },
      ],
      gallery: "grid",
      shots: [
        "/project-media/GD/whitejack_encounter.webp",
        "/project-media/GD/whitejack_shop.webp",
        "/project-media/GD/whitejack_boss.webp",
        "/project-media/GD/whitejack_testing.webp",
      ],
      learned: "I nearly gave up two days into the jam: my first idea was the same take on Overpowered many entries had, and nothing was built. Reframing the theme as a premise found the hook. Next I want to widen my game references and theme mapping so I spot stronger hooks faster.",
    },
  },
  {
    id: "1-8",
    slug: "final-auction",
    name: "Final Auction",
    blurb:
      "Inspect each item, then bid against a rival or bluff them into overpaying: you score the true value minus the price you paid, so you can lose auctions and still win the match.",
    genre: "Strategy / Bluffing",
    engine: "Unity",
    platforms: "Browser",
    role: "Game Designer",
    team: "Team of 5",
    award: "19th out of 93 entries",
    status: "Done",
    cover: "/project-media/GD/final_auction_keyart.jpg",
    icon: "/project-media/GD/final_auction_app_icon.png",
    video: "/project-media/GD/final_auction_trailer.mp4",
    shots: ["/project-media/GD/final_auction_grid.jpg"],
    play: "https://firanda.itch.io/final-auction",
    sheet: {
      role: "Game design on a team of five with a programmer, a UI designer, an artist, and a graphic designer.",
      contribution: [
        { title: "Audit, Bidding, Reveal", body: "Each round runs in three steps: inspect the item, make your bid or pass, then see the true value revealed." },
        { title: "Points = True Value - Price Paid", body: "One rule decides every auction, so a cheap find scores, an overpaid fake costs you, and a loss on one item can still win the match." },
        { title: "Rival bidders", body: "Three rivals to bid against: Baron Vance, Lady Evelyn, and Old Sillas." },
      ],
      technical: [
        { title: "Information as the resource", body: "Certificate, weight, and seals are clues, the Rulebook shows what doesn't add up, and 2 Loupe uses for the whole match force you to choose what to verify." },
        { title: "Tight economy", body: "20 coins for the whole match and bids that rise by only 1 or 2 keep every coin a decision." },
      ],
      gallery: "grid",
      shots: [
        "/project-media/GD/final_auction_shot_1.jpg",
        "/project-media/GD/final_auction_shot_2.jpg",
        "/project-media/GD/final_auction_shot_3.jpg",
        "/project-media/GD/final_auction_shot_4.jpg",
      ],
    },
  },
];

/** Entries with a devlog at content/games/<slug>.mdx. */
export const STORY_SLUGS = new Set<string>(["warnet", "body-count", "green-sapphire", "dont-let-anyone-win", "pakem-unbound", "whitejack"]);

// ============================================================
// SIDE QUESTS — /side-quests, the door at the bottom left of the index
// ============================================================

export const SIDE_QUESTS = {
  title: "Kahfi R — Side Quests",
  description: "The stories beyond work: teaching, leading, competing, and the things built out of boredom.",
  heading: "Side Quests",
  tagline: "My career tells only part of the story. These are the side quests and experiences beyond work that shaped how I think, create, and show up.",
  /** The flip card at the end of the grid. */
  funFact:
    "I don't want to be known for one thing. I want to collect experiences that make me a better and more interesting person.",
};

// The story cards, in grid order. `kind` is "career", "volunteer", "project",
// or "community" (a filter chip each); `size` is the cell: "lg" 4x2, "tall"
// 2x2, "wide" 6x1, "sm" 2x1. `image` is a cover in public/; without one the
// card gets generated art.
export const SIDE_QUEST_ENTRIES: SideQuest[] = [
  {
    period: "2024",
    title: "Practicum Assistant",
    org: "Department of Computer Science Padjadjaran University",
    kind: "volunteer",
    size: "lg",
    summary:
      "Learning that teaching is as much about patience and empathy as it is about code.",
    story:
      "I stepped into the role of practicum assistant for Web Programming and Data Structures, responsible for guiding more than 40 students through two demanding courses. Preparing modules, delivering weekly sessions, reviewing assignments, and mentoring final projects taught me that explaining an idea clearly is often harder than understanding it yourself.",
    body: [
      "Across the semester, I taught topics ranging from HTML, CSS, JavaScript, PHP, APIs, web servers, and the CodeIgniter 4 framework to C++ pointers, linked lists, stacks, queues, and graphs. Beyond the lectures, I held consultation sessions, designed weekly exercises, and helped students overcome the bugs and roadblocks that inevitably appeared.",
      "Every student learned differently. Some needed technical direction, while others simply needed confidence to keep going. Adapting my communication, staying patient under pressure, and solving problems together became just as important as teaching programming itself. The experience shaped my leadership, emotional awareness, and ability to break complex ideas into something approachable.",
    ],
    skills: ["Mentoring", "Code Review", "Public Speaking"],
    highlight:
      "The most rewarding moments were watching students become confident enough to solve problems without needing my help.",
  },
  {
    period: "2025 — Now",
    title: "This Portfolio",
    org: "Product of Boredom",
    kind: "project",
    size: "lg",
    summary: "The site you are scrolling and playing around right now.",
    story:
      "Most portfolios focus on what someone has built. I wanted mine to explain why I built those things and how I think along the way. That's why this site is written as a story instead of a résumé, so visitors leave understanding not only my work, but the person behind it.",
    body: [
      "Every interaction, animation, and paragraph exists for a reason. Rather than listing technologies and achievements, I wanted to create an experience that reflects how I approach problems: with curiosity, intention, and attention to detail. In many ways, this portfolio is a product as much as it is a personal website.",
      "Skills alone rarely make someone memorable. Two people can know the same framework, use the same tools, and build similar products. What makes the difference is how they think, communicate, and make decisions. This portfolio is my attempt to show those parts, not just tell you they exist."
    ],
    skills: ["Storytelling", "Interaction Design"],
    highlight:
      "Anyone can list their skills. I wanted to show the person using them.",
  },
  {
    period: "2024",
    title: "Lead",
    org: "Character Building Season 2024",
    kind: "volunteer",
    size: "tall",
    summary:
      "Learning that leadership is often about balancing people before projects.",
    story:
      "As Project Officer for Character Building Season, I led a committee of more than 70 people to design and deliver our department's orientation programme for incoming students. It was my first experience leading an organisation of this scale, where every decision had an impact on participants, committees, and university stakeholders alike.",
    body: [
      "Together with the Human Resource Management team, I shaped the programme around three core values—PRIMER: Proactive, Innovative, and Responsive. Beyond coordinating the event, I learned how to align different expectations, make decisions under uncertainty, manage my own energy, and create an environment where over 90 freshmen felt supported throughout their transition into university life. By the end, 98% of participants successfully completed the programme."
    ],
    skills: ["Leadership", "Public Speaking", "Stakeholder Management"],
    highlight:
      "The programme wasn't measured by how smoothly it ran, but by how confidently 90+ freshmen began their university journey.",
    image: "/side-quests/cbs.jpg"
  },
  {
    period: "2025 - Now",
    title: "Competitionist",
    org: "Part of Pushing Myself to The Brink",
    kind: "project",
    size: "tall",
    summary:
      "Using competitions as a playground to test ideas, challenge my limits, and measure how far I still have to go.",
    story:
      "People often say, 'Maximise your potential.' For me, competitions are how I do that. They give me the freedom to build products, validate ideas, and solve problems that rarely fit within the boundaries of university courses or day-to-day work. Every competition is an excuse to experiment and, when I make it far enough, to learn from people who consistently perform at the highest level.",
    body: [
      "The truth is that qualifying as a finalist, let alone winning, has been far harder than I expected. But that's exactly why I keep coming back. Every rejection exposes a gap I hadn't seen before, whether it's in my technical skills, product thinking, teamwork, or storytelling. I'm still grinding, still iterating, and still chasing the next opportunity, not because I expect every attempt to succeed, but because my curiosity hasn't been satisfied yet."
    ],
    skills: ["Rapid Prototyping", "Teamwork", "Pitching", "Ideation"],
    highlight:
      "The goal was never to collect trophies, it was to become someone capable of earning them.",
    image: "/side-quests/compe.jpg"
  },
  {
    period: "2026 - Now",
    title: "Game Developer",
    org: "Product of Boredom",
    kind: "project",
    size: "sm",
    summary:
      "Exploring game development by understanding why some games stay with us long after we stop playing them.",
    story:
      "Game development is my newest obsession. It began with playing games simply for fun, but eventually I found myself asking a different question: why do some games become masterpieces while others are quickly forgotten? Breaking down those experiences led me to game design, where I could study the systems, emotions, and decisions that make a game truly memorable.",
    body: [
      "I'm still early in this journey, but every prototype is an experiment in creating meaningful experiences. More than building mechanics, I want to create the same sense of wonder, attachment, and lasting memories that the games I love have given me. If a player walks away remembering how they felt rather than what they clicked, I've done something right."
    ],
    skills: ["Game Design", "Interaction Design", "Player Engagement"],
    highlight:
      "The games I love stayed with me long after I stopped playing. Now I want to make one that stays with someone else.",
  },
  {
    period: "Ongoing",
    title: "Video Essay Creator",
    org: "Product of Boredom",
    kind: "project",
    size: "sm",
    summary:
      "Turning my love for games as an art form into videos anyone can feel and relate to.",
    story:
      "To me, games are art, and the best ones move people the way a great film or book does. Video essays are my attempt to put that feeling into a form anyone can watch, whether or not they've ever held a controller.",
    body: [
      "Each video takes something I love about a game and tries to make it land with someone who isn't me: finding the story worth telling, writing it so it's felt rather than just explained, and cutting it together so it holds attention to the end."
    ],
    skills: ["Storytelling", "Scriptwriting", "Video Editing"],
    highlight:
      "Games are art. I want people who've never played them to feel why.",
  },
];

/** The swipeable album cell. Photos in public/side-quests/. */
export const SIDE_QUEST_ALBUM: SideQuestPhoto[] = [
  { caption: "1st Time as A Lead", image: "/side-quests/gathering.jpg" },
  { caption: "One of the memorable experience in College", image: "/side-quests/po_cbs.jpg" },
  { caption: "The best friends that accompanied me along the journey", image: "/side-quests/bfr.jpg" },
  { caption: "Apple Developer Academy Kick-Off", image: "/side-quests/academy.jpg" },
  { caption: "Currently Building: Omawe", image: "/side-quests/omawe.jpg" },
];

/** The draggable polaroids cell. */
export const SIDE_QUEST_KEEPSAKES: SideQuestPhoto[] = [
  { caption: "hike", image: "/side-quests/hike.jpg" },
  { caption: "being a great friend", image: "/side-quests/growing.jpg" },
  { caption: "having fun", image: "/side-quests/fun.jpg" },
];

/** The draggable sticker pile ("Off-duty inventory"). */
export const SIDE_QUEST_STICKERS = [
  { src: "/side-quests/sushi.svg", alt: "Sushi sticker" },
  { src: "/side-quests/controller.svg", alt: "Game controller sticker" },
  { src: "/side-quests/billiard.svg", alt: "Billiard ball sticker" },
  { src: "/side-quests/shoe.svg", alt: "Running shoe sticker" },
];

// ============================================================
// JOURNEY — /journey, the path at the bottom right of the index
// ============================================================

export const JOURNEY = {
  title: "Kahfi R — Journey",
  description: "The path so far: the roles and the learning along the way.",
  heading: "My Journey",
  tagline: "The work, roles, and detours that shaped how I build.",
};

// The stops, in any order: the page groups them by `kind` and sorts each
// group by start date, newest first. "work" stops become the winding career
// path, "education" a list.
// A card shows `summary`, up to three `skills`, and `images` (photos in
// public/journey/ or elsewhere in public/) as thumbnails. Every stop opens a
// story panel: `story` (paragraphs, one string each), the photos, and
// `links` on to related pages; without a story it says it's still being
// written. A `when` ending in "now" marks the stop as current.
export const JOURNEY_STOPS: JourneyStop[] = [
  {
    when: "Aug 2022 – Aug 2026",
    title: "Bachelor of Computer Science",
    place: "Padjadjaran University, Jatinangor, Jawa Barat",
    kind: "education",
    summary: "Majored in Artificial Intelligence. GPA 3.92 / 4.00.",
    skills: ["Artificial Intelligence", "Machine Learning", "Software Engineering"],
    gallery: ["/about-me/bandung_1.webp", "/about-me/bandung_2.webp"],
    stats: [
      { value: "3.92", label: "GPA", note: "Out of 4.00" },
      { value: "144", label: "Credits (SKS)" },
      { value: "2nd", label: "Best graduate", note: "Faculty of Science, Batch 1 2026/2027" },
    ],
    stackLinks: true,
    links: [
      { href: "/side-quests", label: "Read the Practicum Assistant story" },
      {
        label:
          "Thesis: Validity Analysis of Synthetic Video Kinematics Using a Normalized Spatiotemporal Gradient (NSG) Estimator Based on the Principle of Probability Conservation",
        note: "Coming soon",
      },
    ],
    coursework: [
      "Programming and Algorithm",
      "Statistics",
      "Data Structure",
      "Computer Architecture and Organization",
      "Database System I & II",
      "Numerical Methods",
      "Operation System",
      "Object Oriented Programming",
      "Web Programming",
      "Discrete Mathematics",
      "Linear Algebra",
      "Calculus I & II",
      "Artificial Intelligence",
      "Computer Network",
      "Information Systems",
      "Algorithm Analysis",
      "Software Engineering",
      "Computer Graphics",
      "Robotics",
      "Network Security Systems",
      "Data Mining",
      "Software Development I & II",
      "Project Management",
      "Human & Computer Interaction",
      "Data Warehouse",
      "Image Analysis & Processing",
      "Soft Computing",
      "High Performance Computing",
      "Machine Learning",
    ],
    story: [
      "I have been tinkering with computers since I was a kid, so Computer Science was an easy choice. I picked Artificial Intelligence as my major because it was the fastest-growing field in IT, with a lot of unknown ground left to explore.",
      "I finished 144 credits (SKS) with a GPA of 3.92 out of 4.00. The Dean of the Faculty of Science named me the 2nd best graduate of Batch 1 2026/2027, based on both my GPA and my activities.",
      "In 2025, Himatif, the Informatics Engineering student association, named me its Most Outstanding Student after I placed 3rd in the DataVers ANAVA #19 competition.",
      "My thesis looks for AI-generated video by checking whether its motion follows real physics. It started at home: my parents were easily fooled by fake AI videos, and I wanted a way to tell.",
      "In 2024 I was a practicum teaching assistant for Data Structures and Web Programming. Teaching is how I make sure I understand a topic myself, and it taught me a lot about people, especially character in the IT field.",
    ],
  },
  {
    when: "May 2025",
    title: "Top 5, Classification Rumble",
    place: "Neurontara Data Clash Competition 2025",
    kind: "award",
    summary: "Top 5 in a data competition on classifying freshwater data quality.",
    skills: ["XGBoost", "LightGBM", "Classification"],
    story: [
      "Neurontara Data Clash 2025 gave us a case study on freshwater measurements: classify the data quality of 20,000 rows, using station, method, land-use and environmental covariates.",
      "I built the classifier with XGBoost and LightGBM and reached a Macro-F1 score of roughly 0.785, which put me in the top 5 of the Classification Rumble. I entered as a Padjadjaran University student.",
    ],
  },
  {
    when: "Feb 2025",
    title: "3rd Place, DataVers ANAVA #19",
    place: "Gadjah Mada University",
    kind: "award",
    summary: "Third place in a predictive maintenance data competition.",
    skills: ["Predictive Maintenance", "Autoencoder", "Anomaly Detection"],
    story: [
      "The DataVers ANAVA #19 case study was machine breakdown: 20 million records, and the job was to predict failures with predictive maintenance.",
      "I built an autoencoder as the anomaly detector and finished 2nd on the preliminary leaderboard. I took 3rd place overall, representing Padjadjaran University.",
    ],
  },
  {
    when: "Jan 2024",
    title: "Top 5, Web Landing Page Competition",
    place: "FESTIDA 2023, Darussalam Gontor University",
    kind: "award",
    summary: "Top 5 in a web landing page competition.",
    story: ["I placed in the top 5 of the FESTIDA 2023 web landing page competition, representing Padjadjaran University."],
  },
  {
    when: "Nov – Dec 2024",
    title: "Machine Learning Engineer",
    place: "Bangkit Academy",
    kind: "work",
    summary: "Built AgriClime's forecast models and the API that serves them.",
    skills: ["Machine Learning", "TensorFlow", "Flask"],
    story: [
      "Bangkit Academy is a career-readiness program led by Google, with GoTo and Traveloka, run as part of the Indonesian government's Kampus Merdeka initiative. I was in its Machine Learning cohort.",
      "The program ends with a team capstone, and ours was AgriClime: an Android app that forecasts the weather for a farmer's location. I owned the machine learning flow, an LSTM forecast and a TensorFlow classifier, and the backend API that serves them to the app.",
    ],
    links: [{ href: "/work/article/agriclime", label: "Read the AgriClime story" }],
  },
  {
    when: "Feb – Dec 2025",
    title: "Project Manager",
    place: "Himatif Apps v2 (Freelance)",
    kind: "work",
    summary: "Led the rebuild of Himatif's superapp, used by 300+ people.",
    skills: ["Product Management", "Next.js", "Express.js"],
    story: [
      "Himatif's superapp keeps the Informatics student association's records in one place. Version 1 ran on an outdated, slow version of Laravel, so we rebuilt it on Next.js and Express.js.",
      "On a team of three, I owned the product side, from planning the rebuild to shipping it.",
    ],
    links: [{ href: "/work/article/himatif-apps-v2", label: "Read the Himatif Apps v2 story" }],
  },
  {
    when: "Jun – Aug 2025",
    title: "Lead Frontend Engineer",
    place: "Prabu 2025 (Freelance)",
    kind: "work",
    summary: "Led the frontend of the orientation site for 10.000+ new students.",
    skills: ["Frontend Architecture", "Next.js", "Stakeholder Management"],
    story: [
      "Prabu 2025 was where Padjadjaran University's 10.000+ new students met the campus, studied the orientation material, and handed in their tasks.",
      "On a team of five, I led the frontend: its architecture, the code standard, how the designs broke down into components, and the conversations with the orientation committee. It held up through the rush right before every task deadline.",
    ],
    links: [{ href: "/work/article/prabu-2025", label: "Read the Prabu 2025 story" }],
  },
  {
    when: "Aug – Dec 2025",
    title: "Automation Engineer & Data Analyst",
    place: "PT Tunas Ridean (Tunas Group)",
    kind: "work",
    summary: "Automated the tax team's workflows, from KNIME pipelines to a Chrome extension.",
    skills: ["Workflow Automation", "KNIME", "Data Analysis"],
    story: [
      "Most of my work was automating the tax team's workflows in KNIME. The piece that stuck was Coretax Scraper, a Chrome extension that cut a ten-minute export to under fifteen seconds and became part of the team's monthly routine.",
      "My first corporate job taught me the work around the work: handling tasks under pressure and deadlines, managing stakeholders, and presenting what I'd built.",
    ],
    links: [{ href: "/work/article/coretax-scraper", label: "Read the Coretax Scraper story" }],
  },
  {
    when: "Nov 2025 – Jan 2026",
    title: "System Engineer",
    place: "Guriang HPC Facility, Universitas Padjadjaran",
    kind: "work",
    summary: "Kept the university's HPC cluster running and supported the people using it.",
    skills: ["Linux", "HPC", "User Support"],
    story: [
      "Guriang is Universitas Padjadjaran's high-performance computing facility. My job was keeping the cluster healthy and helping its users get their work running on it.",
    ],
  },
  {
    when: "Mar 2026 – now",
    title: "Junior iOS Developer",
    place: "Apple Developer Academy @ BINUS, Bali",
    kind: "work",
    summary: "Accepted from 10,000+ applicants across Indonesia.",
    skills: ["Swift", "Challenge Based Learning", "Product Thinking"],
    images: [1, 2, 3, 4, 5, 6].map((n) => `/journey/ADA_${n}.webp`),
    stats: [
      { value: "10,000+", label: "Applicants", note: "Across Indonesia" },
      { value: "2", label: "Projects born here", note: "Omawe and KataMata" },
    ],
    story: [
      "I was accepted into the Apple Developer Academy from more than 10,000 applicants across Indonesia. The program's motto is to unlearn, and it runs on curiosity: every project starts from a real challenge, through Challenge Based Learning.",
      "It changed how I look at a problem, how I research it, and how I build a solution from what I find. Omawe and KataMata both came out of it.",
    ],
    links: [
      { href: "/work/article/omawe", label: "Read the Omawe story" },
      { href: "/work/article/katamata", label: "Read the KataMata story" },
    ],
  },
  {
    when: "May 2026 – now",
    title: "Backend Engineer & Infra",
    place: "BITD (Freelance)",
    kind: "work",
    summary: "Backend and infrastructure for an ISP platform that also hosts other ISPs.",
    skills: ["NestJS", "Infrastructure", "Multi-tenancy"],
    story: [
      "BITD's platform runs its customers, packages, invoices, and support, and provisions subscribers straight onto its MikroTik routers over RADIUS. Other ISPs run on it too, each as its own tenant.",
      "On a team of two, I own the backend and the system it runs on. The hardest part so far: the spawner that sets up each new tenant.",
    ],
    links: [{ href: "/work/article/bitd-dashboard", label: "Read the BITD Dashboard story" }],
  },
  {
    when: "Aug 2026 – now",
    title: "Game Developer",
    place: "Batang Kayu Studio",
    kind: "work",
    summary: "Lead game designer on Project Akar Fehu, a team of 12.",
    skills: ["Game Design", "Godot", "Team Leadership"],
    images: ["/journey/batang_kayu_1.webp", "/journey/batang_kayu_2.webp"],
    story: [
      "Batang Kayu Studio started with a jam entry: WarNet, our game for GameSeed 2026, which finished in the top 90 of 260.",
      "Now the studio is making its first full-scale game, Project Akar Fehu, a narrative-driven puzzle game for Steam, built in Godot. I'm its lead game designer, on a team of twelve.",
    ],
    links: [
      { href: "/work/article/warnet", label: "Read the WarNet devlog" },
      { href: "/work", label: "See all my work" },
    ],
  },
];

// ============================================================
// ABOUT — /about
// ============================================================

interface AboutValue {
  number: string;
  title: string;
  body: string;
}

interface AboutPhoto {
  src: string;
  alt: string;
  caption?: string;
  featured?: boolean;
  objectPosition?: string;
}

interface GlobeMedia {
  type: "image" | "video";
  src: string;
  alt: string;
  caption?: string;
  poster?: string;
}

export interface GlobePlace {
  id: string;
  label: string;
  detail: string;
  lat: number;
  lon: number;
  timeZone: string;
  primary?: boolean;
  media: GlobeMedia[];
}

interface FriendEntry {
  name: string;
  role: string;
  url?: string;
  domain?: string;
}

export const ABOUT = {
  title: "Kahfi R | About Me",
  description:
    "About Kahfi Rahmada: software engineer, AI builder, and game maker based in Bali.",
  heading: "Building products to talk to the people who use them.",
  bio: [
    "I'm Kahfi Rahmada, a software engineer who loves building products that **solve real problems and make daily life a little easier**, even when the problem looks small or easy to overlook. I studied Informatics at Universitas Padjadjaran majoring in Artificial Intelligence (GPA 3.92 / 4.00) and currently build iOS products at the **Apple Developer Academy @ BINUS, Bali**.",
    "Whatever the problem calls for, I like bringing the solution to life across **websites, mobile apps, AI systems, or games**. More than anything, I care about how someone feels when they open something I made. For me, building a product is a way of **talking directly to its users**. Outside of client and Academy work, I founded **Batang Kayu Studio**, where I stay active in game jams and quietly build a new IP for the studio.",
    "Next, I'm looking to work with teams who genuinely care about the craft and love of building products, and I'm open to **all kinds of software-related roles**.",
  ],
  quote: {
    text: "Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do. So throw off the bowlines. Sail away from the safe harbor. Catch the trade winds in your sails. Explore. Dream. Discover.",
    author: "H. Jackson Brown Jr.",
  },
  values: [
    {
      number: "01",
      title: "Small problems still count",
      body: "If fixing an everyday annoyance makes someone's day a little better, it's worth building. Even the smallest friction deserves real care.",
    },
    {
      number: "02",
      title: "Speak through the product",
      body: "I care about how someone feels the moment they open what I made. Every flow, detail, and interaction is a conversation with the user.",
    },
    {
      number: "03",
      title: "Right medium for the problem",
      body: "Web, iOS, AI, or game. I don't force one stack on every idea; I pick and learn whatever medium solves the problem best.",
    },
    {
      number: "04",
      title: "Care for the craft, together",
      body: "Great products come from teams who genuinely love building them. Whether shipping software or jamming on a game, I bring curiosity and ownership.",
    },
  ] satisfies AboutValue[],
  globeHeading: "Based in Bali. Working with teams worldwide.",
  globeSubtitle:
    "Currently building at Apple Developer Academy @ BINUS, Bali, and collaborating with teams across Indonesia and beyond.",
  globePlaces: [
    {
      id: "bali",
      label: "Bali",
      detail: "Apple Academy",
      lat: -8.65,
      lon: 115.22,
      timeZone: "Asia/Makassar",
      primary: true,
      media: [
        {
          type: "image",
          src: "/about-me/bali_2.webp",
          alt: "Volcano rising above a calm lake in Bali",
          caption: "Volcano and lake, Bali",
        },
        {
          type: "image",
          src: "/about-me/bali_1.webp",
          alt: "Back covered in sticky notes with kind messages",
          caption: "Notes from the academy crew",
        },
        {
          type: "image",
          src: "/about-me/bali_3.webp",
          alt: "Sunset over the beach in Bali",
          caption: "Bali sunsets",
        },
      ],
    },
    {
      id: "bandung",
      label: "Bandung",
      detail: "Padjadjaran University",
      lat: -6.91,
      lon: 107.61,
      timeZone: "Asia/Jakarta",
      media: [
        {
          type: "image",
          src: "/about-me/bandung_2.webp",
          alt: "Thesis defense slide on a screen at Unpad Informatics",
          caption: "Thesis defense",
        },
        {
          type: "image",
          src: "/about-me/bandung_1.webp",
          alt: "Graduation portrait at Universitas Padjadjaran",
          caption: "Class of 2026, Unpad",
        },
        {
          type: "image",
          src: "/about-me/bandung_3.webp",
          alt: "Graduation sash, diploma folder and flowers",
          caption: "Graduation day keepsakes",
        },
      ],
    },
  ] satisfies GlobePlace[],
  photos: [
    {
      src: "/about-me/me.jpeg",
      alt: "Kahfi Rahmada at IGDX Bali Beach Convention Center with Batang Kayu Studio",
      caption: "Bali, Indonesia",
      featured: true,
      objectPosition: "center 35%",
    },
    {
      src: "/about-me/bfr.webp",
      alt: "Kahfi Rahmada with friends in graduation stoles at Universitas Padjadjaran",
      objectPosition: "center center",
    },
    {
      src: "/about-me/bgm.webp",
      alt: "Kahfi and friends dressed as sheep at the Apple Developer Academy",
      objectPosition: "center center",
    },
    {
      src: "/about-me/sensi.webp",
      alt: "Kahfi with university friends in studio group portrait",
      objectPosition: "center center",
    },
    {
      src: "/about-me/ssu.webp",
      alt: "Kahfi with friends on a beach in Bali",
      objectPosition: "center center",
    },
  ] satisfies AboutPhoto[],
};

export const FRIENDS: FriendEntry[] = [
  {
    name: "Umar Bin Abdul Aziz",
    role: "Security Engineer @ FEHA",
    url: "https://www.linkedin.com/in/umarbinabdulaziz10/",
    domain: "linkedin.com/in/umarbinabdulaziz10",
  },
  {
    name: "Rayhan Athar Prasnaputra",
    role: "RPA Quality Assurance Intern @ CIMB Niaga",
    url: "https://www.linkedin.com/in/rayhan-athar/",
    domain: "linkedin.com/in/rayhan-athar",
  },
  {
    name: "Next Friend",
    role: "[-]",
    domain: "-",
  },
  {
    name: "Next Friend",
    role: "[-]",
    domain: "-",
  },
];
