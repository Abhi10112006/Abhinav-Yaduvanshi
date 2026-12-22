export type ProjectCategory = 'engineering' | 'interactive' | 'design';

export interface ProjectSlot {
  id: string;
  num: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  title: string;
  shortDesc: string;
  description: string;
  image: string;
  image800: string;
  alt: string;
  tags: string[];
  specs: [string, string][];
}

export const PROJECTS: ProjectSlot[] = [
  {
    id: 'optical-prism',
    num: '01',
    category: 'engineering',
    categoryLabel: 'Engineering',
    year: '2026',
    title: 'Case Study Slot — Systems',
    shortDesc:
      'Reserved for a flagship engineering build, web application, or technical architecture showcase.',
    description:
      'This slot is ready for your flagship engineering build. Replace this summary, image, and metadata inside src/data/portfolio.ts with a real project breakdown — the problem you solved, technical decisions, performance benchmarks, and live links.',
    image: './assets/plate-obsidian-prism.webp',
    image800: './assets/plate-obsidian-prism-800.webp',
    alt: 'Smoked obsidian glass prism curving light across brushed dark aluminum',
    tags: ['Engineering', 'Architecture', '2026'],
    specs: [
      ['Status', 'Ready for real work'],
      ['Discipline', 'Frontend / Full-Stack'],
      ['Year', '2026'],
      ['Link', 'Add live URL or GitHub repo'],
    ],
  },
  {
    id: 'kinetic-glass',
    num: '02',
    category: 'interactive',
    categoryLabel: 'Interactive',
    year: '2026',
    title: 'Case Study Slot — Motion & 3D',
    shortDesc:
      'Reserved for an interactive visualization, WebGL experiment, or scroll-choreographed interface.',
    description:
      'Reserved for an interactive visualization, Three.js/GLSL shader study, or scroll-driven storytelling piece. Swap in recordings, live demos, or interactive embeds whenever you launch them.',
    image: './assets/plate-kinetic-glass.webp',
    image800: './assets/plate-kinetic-glass-800.webp',
    alt: 'Layered fluted acrylic and borosilicate glass rods over stone and charcoal',
    tags: ['Interactive', 'Three.js', 'WebGL'],
    specs: [
      ['Status', 'Ready for real work'],
      ['Discipline', 'Creative Dev / Shaders'],
      ['Year', '2026'],
      ['Link', 'Add live demo link'],
    ],
  },
  {
    id: 'daylight-grid',
    num: '03',
    category: 'design',
    categoryLabel: 'Design',
    year: '2026',
    title: 'Case Study Slot — Interface Craft',
    shortDesc:
      'Reserved for a product redesign, component system, or typographic editorial experience.',
    description:
      'Reserved for a product redesign, liquid glass component library, or typographic showcase. Ideal for documenting design tokens, grids, and before/after craft notes.',
    image: './assets/plate-daylight-grid.webp',
    image800: './assets/plate-daylight-grid-800.webp',
    alt: 'Warm cotton paper sheets, black drafting compass, and solid crystal lens',
    tags: ['Design Systems', 'Typography', 'UI'],
    specs: [
      ['Status', 'Ready for real work'],
      ['Discipline', 'UI / Visual Systems'],
      ['Year', '2026'],
      ['Link', 'Add Figma or live site'],
    ],
  },
  {
    id: 'hero-monolith',
    num: '04',
    category: 'engineering',
    categoryLabel: 'Engineering',
    year: 'Next',
    title: 'Personal Archive — Open Slot',
    shortDesc:
      'Ready to feature your next launch, open-source library, or creative coding tool.',
    description:
      'An open archive entry for your next experiment, tool, or shipped product. Add as many rows as needed — the filter lens, 3D hover preview, and slide-over drawer update automatically.',
    image: './assets/hero-monolith.webp',
    image800: './assets/hero-monolith-800.webp',
    alt: 'Clear ribbed optical glass monolith slab on warm matte travertine stone',
    tags: ['Engineering', 'Open Slot', 'Next'],
    specs: [
      ['Status', 'Open'],
      ['Discipline', 'Engineering / Product'],
      ['Year', 'Upcoming'],
      ['Link', 'TBD'],
    ],
  },
];

export interface LabCardItem {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  image800: string;
  alt: string;
}

export const LAB_CARDS: LabCardItem[] = [
  {
    id: 'lab-1',
    label: 'Lab 01',
    title: 'Refractive Liquid Glass',
    description:
      'Every button, pill, switch, slider, and drawer layers optical blur, specular Fresnel rims, and pointer-tracked caustic light with clean fallbacks.',
    image: './assets/plate-obsidian-prism.webp',
    image800: './assets/plate-obsidian-prism-800.webp',
    alt: 'Smoked obsidian glass prism casting razor-thin light across brushed dark aluminum',
  },
  {
    id: 'lab-2',
    label: 'Lab 02',
    title: 'Real-Time 3D & Shaders',
    description:
      'Lazy-loaded Three.js glass geometry and custom GLSL caustics that cap DPR, pause automatically offscreen, and respect reduced-motion preferences.',
    image: './assets/plate-kinetic-glass.webp',
    image800: './assets/plate-kinetic-glass-800.webp',
    alt: 'Layered fluted acrylic and borosilicate glass rods casting light ripples over stone and charcoal',
  },
  {
    id: 'lab-3',
    label: 'Lab 03',
    title: 'Zero-Bloat Optimization',
    description:
      '89% smaller responsive WebP plates, isolated Rollup vendor chunks, eager LCP preload, and spring physics that animate strictly transform & opacity.',
    image: './assets/plate-daylight-grid.webp',
    image800: './assets/plate-daylight-grid-800.webp',
    alt: 'Warm cotton paper sheets, black drafting compass, and crystal lens under diffused daylight',
  },
];

export interface CapabilityItem {
  code: string;
  title: string;
  description: string;
  pills: string[];
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    code: 'A',
    title: 'Frontend & Systems Architecture',
    description:
      'Fast, accessible React & TypeScript interfaces engineered with clean state boundaries, strict types, code-split chunks, and minimal runtime overhead.',
    pills: ['React 19', 'TypeScript', 'Vite', 'Core Web Vitals'],
  },
  {
    code: 'B',
    title: '3D, Shaders & Tactile Motion',
    description:
      'Physically grounded liquid glass surfaces, spring-based micro-interactions via Framer Motion, custom WebGL shaders, and Three.js optical scenes paused offscreen.',
    pills: ['Framer Motion', 'Three.js', 'GLSL', 'Reduced Motion'],
  },
  {
    code: 'C',
    title: 'Editorial Visual Direction',
    description:
      'Swiss typographic hierarchy paired with physical material contrast — warm travertine daylight bands transitioning cleanly into deep smoked obsidian chambers.',
    pills: ['DESIGN.md', 'Design Tokens', 'Fluid Grids', 'Accessibility'],
  },
];

export const SITE_META = {
  name: 'Abhinav Yaduvanshi',
  monogram: 'AY',
  base: 'India',
  focus: 'React · 3D Motion · Systems',
  email: 'hello@abhinavyaduvanshi.com',
  githubUrl: 'https://github.com/Abhi10112006',
};
