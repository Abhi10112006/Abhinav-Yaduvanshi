export type ProjectKind = 'android' | 'hybrid' | 'web';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'primary' | 'secondary' | 'ghost';
  note?: string;
}

export interface ProjectItem {
  id: 'pomoelo' | 'ledger' | 'neet-daily-tasks';
  index: string;
  name: string;
  repoName: string;
  tagline: string;
  kind: ProjectKind;
  kindLabel: string;
  badgeWord: string; // Single <= 6 char word for WebGL2 GlassBadge
  accentHex: string;
  gradientClass: string;
  summary: string;
  deepDive: string;
  highlights: string[];
  stack: string[];
  ideaPrompt: string;
  statusNote?: string;
  repoUrl: string;
  links: ProjectLink[];
}

export interface AboutPillar {
  id: 'student' | 'cinephile' | 'astrophile' | 'vibecoding';
  title: string;
  shortLabel: string;
  eyebrow: string;
  shape: 'squircle' | 'clover' | 'starburst' | 'scallop';
  accentHex: string;
  headline: string;
  paragraphs: string[];
  details: { label: string; value: string }[];
}

export const PROFILE = {
  name: 'Abhinav Yaduvanshi',
  firstName: 'Abhinav',
  handle: '@Abhi10112006',
  age: 20,
  roleLine: 'Student · Builder · Vibecoder',
  location: 'India',
  avatar: './assets/avatar-a.webp',
  avatarSmall: './assets/avatar-a-400.webp',
  banner: './assets/banner-cosmos.webp',
  bannerSmall: './assets/banner-cosmos.webp',
  heroHeadline: 'Building expressive software between cinema, stars & code.',
  heroSubcopy:
    "I'm Abhinav — 20, currently studying, and spending late nights shipping native Android tools, hybrid offline systems, and fluid web apps driven by Material 3 Expressive and WebGL2 Liquid Glass.",
  socials: {
    twitter: {
      label: 'X / Twitter',
      handle: '@Abhinav_1289Y',
      url: 'https://x.com/Abhinav_1289Y',
    },
    github: {
      label: 'GitHub',
      handle: '@Abhi10112006',
      url: 'https://github.com/Abhi10112006',
    },
    instagram: {
      label: 'Instagram',
      handle: '@itsabhinavvv_',
      url: 'https://www.instagram.com/itsabhinavvv_/',
    },
    linkedin: {
      label: 'LinkedIn',
      status: 'Nothing posted on LinkedIn yet — reach out on X, Instagram, or GitHub.',
    },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pomoelo',
    index: '01',
    name: 'Pomoelo',
    repoName: 'Pomoelo (PomoPal)',
    tagline: 'Night-owl Android focus companion with a real-time 3D companion & M3 Expressive motion.',
    kind: 'android',
    kindLabel: 'Android App',
    badgeWord: 'Kotlin',
    accentHex: '#FF6B4A',
    gradientClass: 'from-[#FF6B4A]/20 via-[#FFB870]/10 to-transparent',
    summary:
      'Built in Kotlin & Jetpack Compose for Android 16 (API 36), engineered around a 4:00 AM → 4:00 AM night-owl logical day cycle so late-night study sessions never split at midnight.',
    deepDive:
      'Pomoelo merges Google Material 3 Expressive spring physics (PomoMotion) with real-time PBR 3D rendering via Google Filament. Its interactive 3D study companion Judy (judy.glb) responds to focus streaks, while Android 16 Promoted Live Updates render a live island timer pill alongside a mindful Accessibility-based Distraction Shield and UsageStatsManager 24-hour Bezier rhythm analytics.',
    highlights: [
      '4:00 AM → 4:00 AM logical day rollover across tasks, history & screen-time limits',
      'Judy 3D pal (.glb) rendered with Google Filament PBR & custom studio IBL',
      'M3 Expressive sinusoidal wavy circular timer + Android 16 Live Island notifications',
      'Distraction Shield Accessibility blocker + per-app daily quota nudges (50% / 5m / 1m)',
      '120fps Compose rendering with Baseline Profiles, Predictive Back & offscreen 3D throttling',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3 Expressive', 'Filament 3D', 'Room + Firebase', 'Android 16 API 36'],
    ideaPrompt:
      'Open to ideas for ambient focus soundscapes, shareable end-of-session streak cards, or home-screen glance widgets.',
    repoUrl: 'https://github.com/Abhi10112006/Pomoelo',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/Abhi10112006/Pomoelo',
        kind: 'primary',
      },
    ],
  },
  {
    id: 'ledger',
    index: '02',
    name: "Abhi's Ledger",
    repoName: 'Ledger- (v4.0.0)',
    tagline: 'Offline-first hybrid debt intelligence & credit ledger for Android + Web PWA.',
    kind: 'hybrid',
    kindLabel: 'Hybrid · Web + Android',
    badgeWord: 'Hybrid',
    accentHex: '#10B981',
    gradientClass: 'from-[#10B981]/20 via-[#3291FF]/10 to-transparent',
    summary:
      '100% on-device encrypted personal debt & credit tracker running natively on Android (Capacitor 8 + SQLite) and as a Web PWA — with zero cloud servers, Biometric KeyStore security, and Dynamic UPI QR settlement.',
    deepDive:
      'Abhi’s Ledger replaces spreadsheets with a local-first engine (SQLite on Android, IndexedDB on Web) secured by a 6-digit Hardware KeyStore PIN and sub-100ms Biometric Gate. It scores borrower reliability from 0–100 via a Neural Trust Score engine, generates compliant Dynamic UPI QR codes with auto-locked balances, exports branded vector PDFs & multi-sheet XLSX workbooks, and supports 1-tap AES-256-GCM encrypted backups.',
    highlights: [
      '100% offline-first storage (SQLite + IndexedDB) with hardware AES-256-GCM backup encryption',
      '0–100 Neural Trust Score engine analyzing repayment velocity & punctuality',
      'Dynamic UPI QR Code settlements (GPay / PhonePe / Paytm / BHIM) + 1-tap WhatsApp slips',
      'Sub-35ms native Android contact import, AlarmManager reminders & 10 launcher icons',
      '1-tap in-app APK sideload updates via GitHub Releases',
    ],
    stack: ['React 18', 'TypeScript', 'Capacitor 8', 'SQLite + IndexedDB', 'Biometric KeyStore', 'AES-256-GCM'],
    statusNote:
      'Web companion exists at ledger69.vercel.app (older version — a fresh modern landing page & web UI overhaul is planned next).',
    ideaPrompt:
      'Open to ideas for the upcoming Ledger web landing page redesign, group split workflows, or deeper analytics.',
    repoUrl: 'https://github.com/Abhi10112006/Ledger-',
    links: [
      {
        label: 'GitHub Repo',
        href: 'https://github.com/Abhi10112006/Ledger-',
        kind: 'primary',
      },
      {
        label: 'Download APK v4.0',
        href: 'https://github.com/Abhi10112006/Ledger-/releases/latest/download/app_release.apk',
        kind: 'secondary',
      },
      {
        label: 'Older Web App',
        href: 'https://ledger69.vercel.app/',
        kind: 'ghost',
        note: 'Outdated build — landing refresh planned',
      },
    ],
  },
  {
    id: 'neet-daily-tasks',
    index: '03',
    name: 'Daily Tasks',
    repoName: 'NEET-Daily-Tasks',
    tagline: '100-day competitive exam sprint tracker built with WebGL2 Liquid Glass & offline PWA.',
    kind: 'web',
    kindLabel: 'Web App · PWA',
    badgeWord: 'WebApp',
    accentHex: '#3291FF',
    gradientClass: 'from-[#3291FF]/22 via-[#60A5FA]/10 to-transparent',
    summary:
      'Clean Material-inspired daily checklist & 100-day countdown tracker crafted for Indian competitive exams (NEET UG, JEE Main, UPSC CSE, GATE) with rolling NumberFlow metrics and WebGL2 Liquid Glass controls.',
    deepDive:
      'Started as a focused NEET tracker and evolved into a multi-stream exam sprint workspace. Powered by React 19, Motion springs, @number-flow/react, and WebGL2 Liquid Glass UI, it adapts pacing guidance across Foundation, Momentum, Sprint, and Final Week windows, awards 10 collectible emblems & 8 ranks, runs fully offline via Vite PWA Service Worker, and keeps all user progress local on device with JSON backup/restore.',
    highlights: [
      'Multi-exam support: NEET UG, JEE Main, UPSC CSE, GATE & custom exam timelines',
      'Adaptive countdown pacing windows from Foundation (90+ days) to Exam Day',
      '10 collectible badges, 8 rank tiers, confetti milestones & custom rollover hour',
      'Real WebGL2 Liquid Glass UI controls + @number-flow/react tabular counters',
      'Zero accounts — offline-first Vite PWA Service Worker & local JSON backup',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Motion', 'WebGL2 Liquid Glass', 'Vite PWA'],
    ideaPrompt:
      'Open to ideas for Pomodoro-synced study blocks, subject syllabus heatmaps, or printable weekly progress cards.',
    repoUrl: 'https://github.com/Abhi10112006/NEET-Daily-Tasks',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/Abhi10112006/NEET-Daily-Tasks',
        kind: 'primary',
      },
    ],
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'student',
    title: '20 & Currently Studying',
    shortLabel: 'Student',
    eyebrow: '01 · Foundation',
    shape: 'squircle',
    accentHex: '#3291FF',
    headline: 'Learning in the lecture hall, shipping until 2 AM.',
    paragraphs: [
      "I'm 20 years old and currently studying — splitting my days between coursework and turning personal pain points into real software I actually want to open every day.",
      'Instead of building throwaway toy clones, every project starts from a genuine itch: needing a night-owl Android Pomodoro timer that respects 4 AM study cycles (Pomoelo), an offline private ledger with instant UPI settlement (Ledger-), or an honest daily streak engine for intense exam prep (Daily Tasks).',
    ],
    details: [
      { label: 'Age', value: '20 years old' },
      { label: 'Status', value: 'Currently Studying' },
      { label: 'Focus', value: 'Android · Web · Hybrid Apps' },
    ],
  },
  {
    id: 'cinephile',
    title: 'Cinephile',
    shortLabel: 'Cinema',
    eyebrow: '02 · Frame & Pacing',
    shape: 'clover',
    accentHex: '#FF6B4A',
    headline: 'Good interfaces share DNA with great cinema.',
    paragraphs: [
      'Cinema taught me that pacing, tension, stillness, and lighting carry emotion far louder than noise ever could. A transition before a modal opens should feel like a deliberate cut or slow push-in — never an accidental pop.',
      'Whether it is moody OLED obsidian contrast, crisp anamorphic framing, or letting a quiet moment hold before motion settles, I treat screens like frames in a film sequence: every light source, shadow falloff, and sound/haptic cue has intent.',
    ],
    details: [
      { label: 'Obsession', value: 'Lighting, Framing & Pacing' },
      { label: 'UI Carryover', value: 'Depth, Contrast & Transitions' },
      { label: 'Ratio', value: '2.39:1 Anamorphic Mood' },
    ],
  },
  {
    id: 'astrophile',
    title: 'Astrophile',
    shortLabel: 'Cosmos',
    eyebrow: '03 · Scale & Wonder',
    shape: 'starburst',
    accentHex: '#FFB870',
    headline: 'Drawn to nebulae, orbital mechanics & dark skies.',
    paragraphs: [
      'Space puts everything in perspective — billions of stars, delicate dust clouds lit by dying suns, and clockwork orbits playing out over cosmic timescales. Looking up is the cleanest reset button when staring at code all week.',
      "That obsession bleeds straight into my aesthetic: cosmic pixel-moon banners, deep-space obsidian surfaces, icy blue Fresnel rims, and building apps specifically tuned for late-night thinkers working past midnight.",
    ],
    details: [
      { label: 'Drawn To', value: 'Deep-Sky Nebulae & Orbits' },
      { label: 'Hour', value: 'Midnight → 4:00 AM Window' },
      { label: 'Palette', value: 'Obsidian · Nebula Gold · Starlight' },
    ],
  },
  {
    id: 'vibecoding',
    title: 'Vibecoding',
    shortLabel: 'Vibecode',
    eyebrow: '04 · Flow State',
    shape: 'scallop',
    accentHex: '#10B981',
    headline: 'From raw intuition & late-night sparks to real products.',
    paragraphs: [
      'I love vibecoding — entering a fast, playful flow state where taste, AI pair-programming, rapid prototyping, and hands-on engineering fuse together. No overthinking for weeks; sketch an ambitious idea, wire up springs and shaders, test it live on real devices, and iterate relentlessly until it clicks.',
      'Between Kotlin Compose Material 3 Expressive springs, WebGL2 Liquid Glass lenses, and Capacitor native bridges, vibecoding lets a 20-year-old student build solo apps with the craft of a tiny product studio.',
    ],
    details: [
      { label: 'Style', value: 'Taste-Led Rapid Iteration' },
      { label: 'Playgrounds', value: 'M3E Springs · WebGL2 Glass' },
      { label: 'Mode', value: 'Always Open to New Ideas' },
    ],
  },
];

export const COLLAB_IDEAS = [
  {
    id: 'idea-new',
    title: 'Start something brand new from scratch',
    summary: 'Got a wild utility, cinephile tool, cosmos visualizer, or mobile micro-app idea? Let’s sketch and vibecode an MVP together.',
    tag: 'New Build',
  },
  {
    id: 'idea-pomoelo',
    title: 'Expand Pomoelo (Android Focus Companion)',
    summary: 'Exploring shareable post-timer session cards, built-in ambient soundscapes (rain / brown noise), and Android glance widgets.',
    tag: 'Pomoelo',
  },
  {
    id: 'idea-ledger',
    title: 'Redesign Abhi’s Ledger Web Landing + PWA',
    summary: 'The Android APK is at v4.0.0, while the older web build needs a modern landing page and synced Liquid Glass web UI overhaul.',
    tag: 'Ledger-',
  },
  {
    id: 'idea-neet',
    title: 'Level up Daily Tasks (NEET & Exam Sprint)',
    summary: 'Thinking about Pomodoro-linked study blocks, topic heatmaps, and smoother multi-exam sharing for students.',
    tag: 'Daily Tasks',
  },
];
