/**
 * All English text and content for the site lives here.
 * To add Mongolian later, copy this file to `mn.ts`, translate the strings,
 * and register it in `src/i18n/index.ts`.
 *
 * Everything marked "placeholder" is sample content. Replace it with your own.
 */

/** The look of a layer. Each project gets one; architecture layers use them too. */
export type Material = 'orange' | 'glass' | 'chrome' | 'ceramic' | 'clay';

export interface Layer {
  /** Short role of the layer, e.g. "API". */
  name: string;
  /** What it is built with, e.g. "Node.js, Express". */
  detail: string;
  material: Material;
}

export interface Project {
  /** Used in the URL: /work/<slug>/ */
  slug: string;
  /** Short name for the home page list. */
  name: string;
  /** Full title on the project page. */
  title: string;
  summary: string;
  year: string;
  role: string;
  material: Material;
  /** Architecture, top (client) to bottom (storage). */
  layers: Layer[];
  links: { label: string; href: string }[];
  /** Put images in public/projects/<slug>/ and set `src` to "/projects/<slug>/file.png".
   *  `device: 'phone'` shows it in a phone frame, otherwise in a browser window. */
  screenshots: { label: string; src?: string; device?: 'desktop' | 'phone' }[];
  /** The project's own look. When set, its page is painted in these colours and leads with its screens. */
  theme?: ProjectTheme;
  /** Optional numbers shown under the summary, e.g. { value: '120', label: 'API endpoints' }. */
  facts?: { value: string; label: string }[];
  /** Optional note shown instead of buttons, e.g. when the code is not public. */
  status?: string;
  /** The drawn icon on the project's slab on the home page (see ProjectIcon.astro). */
  icon?: 'internship' | 'chat' | 'capsule';
  /** True while the project is only a plan: its architecture is shown as "how it will be built". */
  planned?: boolean;
  /** Optional short lists, e.g. what it will do and how it will earn. */
  points?: { title: string; items: string[] }[];
}

export interface ProjectTheme {
  /** Page background behind the screens (any CSS background). */
  bg: string;
  /** Text colour on that background. */
  ink: string;
  /** Softer text colour. */
  muted: string;
  /** The project's highlight colour (buttons, numbers). */
  accent: string;
  /** Text colour on top of the accent. */
  onAccent: string;
  /** Background of the sections under the hero. */
  surface: string;
  /** Browser address shown in the window frame. */
  url: string;
  /** Light or dark window frames and sections, to match the project. */
  frame: 'light' | 'dark';
  /** Adds the project's own backdrop effect. */
  effect?: 'rain' | 'steps';
  mono?: boolean;
}

export interface Hobby {
  /** Which icon and tile are drawn for it. */
  kind: 'music' | 'anime' | 'hiking' | 'games' | 'reading';
  name: string;
  note: string;
  /** Heading over the favourites, e.g. "On repeat". */
  listTitle: string;
  /** Favourites: a title, a short line under it (composer, author, genre...) and an optional picture
   *  (poster, cover, icon or photo) in public/hobbies/. */
  items: { title: string; meta?: string; image?: string; link?: string }[];
}

const en = {
  lang: 'en',

  meta: {
    title: 'Badamjav, backend developer',
    description:
      'Portfolio of Badamjav, a backend developer from Ulaanbaatar: APIs, databases and the things around them.',
  },

  nav: {
    label: 'Portfolio 2026',
    work: 'Work',
    outside: 'Outside of code',
    contact: 'Contact',
  },

  language: {
    label: 'Language',
    /** Shown once, in this language, to visitors whose browser prefers it. */
    suggest: 'View this site in English?',
  },

  hero: {
    name: 'Badamjav', // placeholder: your name
    greeting: 'Hi, I’m',
    role: 'Backend developer · Ulaanbaatar',
    intro: 'I build APIs and the data layers behind them, and I collect hobbies on the side.',
    primaryCta: 'See my work',
    secondaryCta: 'Outside of code',
  },

  theme: {
    label: 'Dark mode',
    controls: 'Display and language',
  },

  work: {
    title: 'Work',
    hint: 'Hover a project to pull it out. Click to open.',
  },

  project: {
    back: 'All work',
    next: 'Next',
    year: 'Year',
    role: 'Role',
    built: 'How it is built',
    plannedBuilt: 'How it will be built',
    screens: 'Screens',
  },

  // Three projects: two built, one planned. Add more here as they are made.
  projects: [
    {
      slug: 'internship-system',
      name: 'Internship system',
      icon: 'internship',
      title: 'Student internship management system',
      summary:
        'One web system for a university’s whole internship process: postings and applications, contracts filled in as PDFs, work plans, a daily logbook, reports, the defence and final grades.',
      year: '2026',
      role: 'Full stack, bachelor’s thesis',
      material: 'glass',
      layers: [
        { name: 'Client', detail: 'HTML, CSS, JS, Web Components', material: 'glass' },
        { name: 'Proxy', detail: 'nginx', material: 'chrome' },
        { name: 'API', detail: 'Node.js, Fastify', material: 'orange' },
        { name: 'Jobs', detail: 'pg-boss: reminders, PDFs', material: 'clay' },
        { name: 'Database', detail: 'PostgreSQL 16', material: 'ceramic' },
      ],
      facts: [
        { value: '120', label: 'API endpoints' },
        { value: '31', label: 'database tables' },
        { value: '318', label: 'automated tests' },
        { value: '7', label: 'user roles' },
      ],
      status: 'Private for now: the code is not public yet.',
      links: [],
      theme: {
        bg: 'linear-gradient(150deg, #312e81 0%, #4f46e5 48%, #7c6cf2 100%)',
        ink: '#ffffff',
        muted: 'rgba(255,255,255,0.72)',
        accent: '#fbbf24',
        onAccent: '#1e1b4b',
        surface: '#f4f4fb',
        url: 'internship.num.edu.mn',
        frame: 'light',
        effect: 'steps',
      },
      screenshots: [
        { label: 'Student dashboard: stage, to-dos and progress', src: '/projects/internship-system/dashboard.webp' },
        { label: 'Phone: dashboard', src: '/projects/internship-system/phone-dashboard.webp', device: 'phone' },
        { label: 'Sign in', src: '/projects/internship-system/login.webp' },
        { label: 'Daily logbook', src: '/projects/internship-system/logbook.webp' },
        { label: 'Phone: logbook', src: '/projects/internship-system/phone-logbook.webp', device: 'phone' },
        { label: 'Supervisor: tasks waiting for a decision', src: '/projects/internship-system/supervisor.webp' },
        { label: 'Department summary with Excel export', src: '/projects/internship-system/summary.webp' },
        { label: 'Dark mode', src: '/projects/internship-system/dark.webp' },
      ],
    },
    {
      slug: 'veyra',
      name: 'Veyra',
      icon: 'chat',
      title: 'Veyra, encrypted chat',
      summary:
        'An end-to-end encrypted chat. Keys are made on your device and messages are sealed with the Double Ratchet. Your account is backed up encrypted, so you can sign in anywhere, and a recovery code brings it back if you forget the password. The server only ever sees ciphertext.',
      year: '2026',
      role: 'Full stack, solo',
      material: 'ceramic',
      layers: [
        { name: 'Client', detail: 'React, Web Crypto', material: 'glass' },
        { name: 'Protocol', detail: 'X3DH, Double Ratchet, AES-GCM', material: 'chrome' },
        { name: 'Account', detail: 'Encrypted backup, recovery code', material: 'clay' },
        { name: 'Relay', detail: 'WebSocket, Cloudflare Workers', material: 'orange' },
      ],
      links: [{ label: 'Open Veyra', href: 'https://veyra.badamjav070.workers.dev/' }],
      theme: {
        bg: '#0d1012',
        ink: '#dde5e1',
        muted: '#93a19c',
        accent: '#8fd9b6',
        onAccent: '#0d1012',
        surface: '#111518',
        url: 'veyra.badamjav070.workers.dev',
        frame: 'dark',
        effect: 'rain',
        mono: true,
      },
      // Screens rebuilt from the live app's own styles, filled with test data only.
      screenshots: [
        { label: 'A conversation, sealed with the Double Ratchet', src: '/projects/veyra/chat.webp' },
        { label: 'Phone: conversation', src: '/projects/veyra/phone-chat.webp', device: 'phone' },
        { label: 'Recovery code: the way back in if the password is forgotten', src: '/projects/veyra/recovery.webp' },
        { label: 'Create an account: keys are made on this device', src: '/projects/veyra/create-account.webp' },
        { label: 'Phone: sign in on any device', src: '/projects/veyra/phone-sign-in.webp', device: 'phone' },
      ],
    },
    {
      slug: 'memora',
      name: 'Memora',
      icon: 'capsule',
      title: 'Memora, a digital time capsule',
      summary:
        'A place to leave memories for your future self and the people you love: photos, videos, letters and your voice, sealed in a time capsule that opens on a day you choose.',
      year: '2026',
      role: 'Full stack, planned',
      material: 'orange',
      planned: true,
      status: 'Not started yet: this is the plan.',
      points: [
        {
          title: 'What it will do',
          items: [
            'Keep photos, videos, letters and voice notes in one capsule',
            'Pick the day the capsule opens, even years from now',
            'Leave it for your future self or for someone you love',
          ],
        },
        { title: 'How it will earn', items: ['Premium storage', 'Family plans', 'Private capsules'] },
      ],
      layers: [
        { name: 'Client', detail: 'Web app', material: 'glass' },
        { name: 'API', detail: 'Node.js, Fastify', material: 'orange' },
        { name: 'Scheduler', detail: 'Opens capsules on their day', material: 'clay' },
        { name: 'Files', detail: 'Object storage for media', material: 'chrome' },
        { name: 'Database', detail: 'PostgreSQL', material: 'ceramic' },
      ],
      links: [],
      screenshots: [],
    },
  ] satisfies Project[],

  outside: {
    title: 'Outside of code',
    sub: 'What I do when I am not writing APIs. Pick one to see my favourites.',
  },

  // kind picks the icon: music, anime, hiking, games or reading. The order here is the order on the page.
  hobbies: [
    {
      kind: 'music',
      name: 'Music',
      note: 'Something is always playing, especially while I code.',
      listTitle: 'On repeat',
      items: [
        { title: 'A Dark Knight', meta: 'Hans Zimmer, James Newton Howard · The Dark Knight', link: 'https://www.youtube.com/watch?v=Gn2Qfz3sWXY' },
        { title: 'Can You Hear the Music', meta: 'Ludwig Göransson · Oppenheimer', link: 'https://www.youtube.com/watch?v=4JZ-o3iAJv4&list=RD4JZ-o3iAJv4&start_radio=1' },
        { title: 'Time', meta: 'Hans Zimmer · Inception', link: 'https://www.youtube.com/watch?v=c56t7upa8Bk' },
        { title: 'Interstellar', meta: 'Hans Zimmer · Interstellar', link: 'https://www.youtube.com/watch?v=UDVtMYqUAyw&list=RDUDVtMYqUAyw&start_radio=1' },
        { title: 'Memory Reboot', meta: 'VØJ, Narvent', link: 'https://www.youtube.com/watch?v=wL8DVHuWI7Y&list=RDwL8DVHuWI7Y&start_radio=1' },
        { title: 'Arrival to Earth', meta: 'Steve Jablonsky · Transformers', link: 'https://www.youtube.com/watch?v=0_FHPJIhNBw' },
      ],
    },
    {
      kind: 'games',
      name: 'Mobile games',
      note: 'A quick match on my phone between tasks.',
      listTitle: 'Playing',
      items: [
        { title: 'Mobile Legends: Bang Bang', meta: 'MOBA', image: '/hobbies/mobile-legends.webp' },
        { title: 'Magic Chess: Go Go', meta: 'Auto battler', image: '/hobbies/magic-chess.webp' },
        { title: 'Clash of Clans', meta: 'Strategy', image: '/hobbies/clash-of-clans.webp' },
      ],
    },
    {
      kind: 'anime',
      name: 'Anime',
      note: 'A good series is my favourite way to switch off.',
      listTitle: 'Favourites',
      items: [
        { title: 'Attack on Titan', meta: 'Dark fantasy', image: '/hobbies/attack-on-titan.webp' },
        { title: 'One Piece', meta: 'Adventure', image: '/hobbies/one-piece.webp' },
        { title: 'Hunter x Hunter', meta: 'Adventure', image: '/hobbies/hunter-x-hunter.webp' },
      ],
    },
    {
      kind: 'reading',
      name: 'Reading',
      note: 'A few pages every night before sleep.',
      listTitle: 'On my shelf',
      items: [
        { title: 'The Richest Man in Babylon', meta: 'George S. Clason', image: '/hobbies/richest-man-in-babylon.webp' },
        { title: 'The Alchemist', meta: 'Paulo Coelho', image: '/hobbies/alchemist.webp' },
        { title: 'Cosmos', meta: 'Carl Sagan', image: '/hobbies/cosmos.webp' },
        { title: 'Sapiens', meta: 'Yuval Noah Harari', image: '/hobbies/sapiens.webp' },
        { title: 'Rich Dad Poor Dad', meta: 'Robert Kiyosaki', image: '/hobbies/rich-dad-poor-dad.webp' },
        { title: 'The Headless Horseman', meta: 'Mayne Reid', image: '/hobbies/headless-horseman.webp' },
      ],
    },
    {
      kind: 'hiking',
      name: 'Hiking',
      note: 'Weekend walks up the mountains around the city.',
      listTitle: 'Summit',
      items: [
        { title: 'Takhilgan Mountain', meta: 'Sunset from the top', image: '/hobbies/takhilgan.webp' },
      ],
    },
  ] satisfies Hobby[],

  contact: {
    title: 'Say hi',
    email: 'badamjav070@gmail.com',
    links: [
      { label: 'GitHub', href: 'https://github.com/Badamjav369' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/энхжаргал-бадамжав-7995b8405' },
    ],
    built: 'Built with Astro',
  },

  notFound: {
    title: 'This layer does not exist.',
    back: 'Back to home',
  },
};

export default en;
export type Content = typeof en;
