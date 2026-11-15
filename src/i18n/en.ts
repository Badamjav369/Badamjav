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
  /** One short line under the name on the home page. */
  tagline: string;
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
  icon?: 'internship' | 'chat' | 'furniture';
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
  /** The colour of the soft glow behind the page's top (a hex colour). */
  glow: string;
  /** In night mode the button colours may need to swap (a dark button on a dark page). */
  night?: { accent: string; onAccent: string };
}

export interface Hobby {
  /** Which icon and tile are drawn for it. */
  kind: 'science' | 'music' | 'anime' | 'games' | 'reading';
  name: string;
  note: string;
  /** Heading over the favourites, e.g. "On repeat". */
  listTitle: string;
  /** Opens its own page (a path like "/games/") instead of showing its favourites under the tiles. */
  page?: string;
  /** Favourites: a title, a short line under it (composer, author, genre...) and an optional picture
   *  (poster, cover, icon or photo) in public/hobbies/. */
  items: { title: string; meta?: string; image?: string; link?: string; note?: string; /** A gameplay screenshot shown behind the title on the games page's phone */ shot?: string; /** width ÷ height of the picture, so it keeps its whole shape on the page */ ratio?: number }[];
  /** People behind it (science): a portrait in public/science/, their best-known result and its formula. */
  people?: { name: string; years: string; note: string; formula: string; image?: string; /** indexes of the science topics they belong to, shown as chips */ topics?: number[] }[];
}

const en = {
  lang: 'en',

  meta: {
    title: 'Badamjav, fullstack web developer',
    description:
      'Portfolio of Badamjav, a fullstack web developer from Ulaanbaatar: interfaces, APIs and databases.',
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
    role: 'Fullstack web developer · Ulaanbaatar',
    intro: 'I am a fullstack developer who builds websites from the first idea to launch. I also have a range of hobbies.',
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
    nextProject: 'Next project',
    view: 'View project',
    year: 'Year',
    role: 'Role',
    built: 'How it is built',
    plannedBuilt: 'How it will be built',
    screens: 'Screens',
  },

  // Three projects. Add more here as they are made.
  projects: [
    {
      slug: 'internship-system',
      name: 'Internship system',
      tagline: 'One system for a university’s whole internship.',
      icon: 'internship',
      title: 'Student internship management system',
      summary:
        'One web system for a university’s whole internship, from the first posting to the final grade: companies post places and students apply, a three-party contract is signed on screen, then the work plan, a daily logbook reviewed by the mentor, the report, the defence with a scoring committee, and a printable grade sheet.',
      year: '2026',
      role: 'Full stack, bachelor’s thesis',
      material: 'glass',
      layers: [
        { name: 'Client', detail: 'HTML, CSS, JS, Web Components. No framework', material: 'orange' },
        { name: 'API', detail: 'Cloudflare Workers, one module per role', material: 'clay' },
        { name: 'Database', detail: 'Cloudflare D1 (SQLite)', material: 'ceramic' },
        { name: 'Files', detail: 'Cloudflare R2', material: 'clay' },
      ],
      facts: [
        { value: '150+', label: 'API endpoints' },
        { value: '32', label: 'database tables' },
        { value: '40+', label: 'Web Components' },
        { value: '7', label: 'user roles' },
      ],
      links: [
        { label: 'Open the system', href: 'https://sims.badamjav070.workers.dev/' },
        { label: 'GitHub', href: 'https://github.com/Badamjav369/Student-Internship-Management-System' },
      ],
      theme: {
        bg: 'linear-gradient(150deg, #3a2fc4 0%, #5b4cf0 48%, #8a7cf6 100%)',
        ink: '#ffffff',
        muted: 'rgba(255,255,255,0.74)',
        accent: '#ffc83d',
        onAccent: '#2a1f6b',
        surface: '#f5f4fb',
        url: 'sims.badamjav070.workers.dev',
        frame: 'light',
        glow: '#8a7cf6',
      },
      screenshots: [
        { label: 'Student home: stage, to-dos and progress', src: '/projects/internship-system/dashboard.webp' },
        { label: 'Phone: home', src: '/projects/internship-system/phone-dashboard.webp', device: 'phone' },
        { label: 'Sign in', src: '/projects/internship-system/login.webp' },
        { label: 'Daily logbook', src: '/projects/internship-system/logbook.webp' },
        { label: 'Phone: logbook', src: '/projects/internship-system/phone-logbook.webp', device: 'phone' },
        { label: 'Work plan, week by week', src: '/projects/internship-system/plan.webp' },
        { label: 'Supervisor: tasks waiting for a decision', src: '/projects/internship-system/supervisor.webp' },
        { label: 'Department summary and statistics', src: '/projects/internship-system/summary.webp' },
        { label: 'Dark mode', src: '/projects/internship-system/dark.webp' },
      ],
    },
    {
      slug: 'veyra',
      name: 'Veyra',
      tagline: 'Encrypted chat, built on the Double Ratchet.',
      icon: 'chat',
      title: 'Veyra, encrypted chat',
      summary:
        'An end-to-end encrypted chat. Keys are made on your device, every message is sealed with X3DH and the Double Ratchet, and the server never sees who writes to whom. It has direct and group chats, files and voice messages, disappearing messages, and safety numbers to check that nobody swapped a key. Your account is backed up encrypted, and a recovery code brings it back if you forget the password.',
      year: '2026',
      role: 'Full stack, solo',
      material: 'ceramic',
      layers: [
        { name: 'Client', detail: 'React, TypeScript', material: 'glass' },
        { name: 'Encryption', detail: 'X3DH, Double Ratchet, sealed sender', material: 'orange' },
        { name: 'Account', detail: 'Encrypted backup, recovery code', material: 'ceramic' },
        { name: 'Relay', detail: 'Cloudflare Workers, Durable Object', material: 'chrome' },
      ],
      links: [
        { label: 'Open Veyra', href: 'https://veyra.badamjav070.workers.dev/' },
        { label: 'GitHub', href: 'https://github.com/Badamjav369/Veyra' },
      ],
      theme: {
        bg: 'linear-gradient(150deg, #3b4694 0%, #6674c9 50%, #8f9cdc 100%)',
        ink: '#ffffff',
        muted: 'rgba(255,255,255,0.76)',
        accent: '#f6b59b',
        onAccent: '#3a1d0d',
        surface: '#eef0fb',
        url: 'veyra.badamjav070.workers.dev',
        frame: 'light',
        glow: '#8f9cdc',
      },
      screenshots: [
        { label: 'A conversation, sealed with the Double Ratchet', src: '/projects/veyra/chat.webp' },
        { label: 'Phone: conversation', src: '/projects/veyra/phone-chat.webp', device: 'phone' },
        { label: 'Create an account: keys are made on this device', src: '/projects/veyra/create-account.webp' },
        { label: 'Recovery code: the way back in if the password is forgotten', src: '/projects/veyra/recovery.webp' },
        { label: 'Safety number: check that nobody swapped a key', src: '/projects/veyra/safety.webp' },
        { label: 'Dark mode', src: '/projects/veyra/chat-dark.webp' },
        { label: 'Phone: sign in', src: '/projects/veyra/phone-sign-in.webp', device: 'phone' },
      ],
    },
    {
      slug: 'monur',
      name: 'Monur',
      tagline: 'An order-only furniture shop with its own admin side.',
      icon: 'furniture',
      title: 'Monur, a furniture shop',
      summary:
        'An order-only shop for furniture and home goods. Customers browse by category, fill a cart and send an order request; the admin side receives the orders and manages products and categories. Product details are translated between Mongolian and English automatically, and the site works in light and dark mode on phones and desktops.',
      year: '2026',
      role: 'Full stack, solo',
      material: 'orange',
      layers: [
        { name: 'Client', detail: 'React 19, TypeScript, GSAP', material: 'chrome' },
        { name: 'API', detail: 'Cloudflare Workers, TypeScript', material: 'glass' },
        { name: 'Sign-in', detail: 'Email and password, Google', material: 'ceramic' },
        { name: 'Database', detail: 'Cloudflare D1', material: 'clay' },
      ],
      facts: [
        { value: '30+', label: 'API endpoints' },
        { value: '15', label: 'database tables' },
        { value: '30+', label: 'API tests' },
        { value: '2', label: 'languages, translated automatically' },
      ],
      links: [
        { label: 'Open Monur', href: 'https://monur.badamjav070.workers.dev/' },
        { label: 'GitHub', href: 'https://github.com/Badamjav369/Monur' },
      ],
      theme: {
        bg: 'linear-gradient(135deg, #ffb066 0%, #ff6a00 52%, #e04e00 100%)',
        ink: '#2a1608',
        muted: 'rgba(42,22,8,0.78)',
        accent: '#2a1608',
        onAccent: '#ffb066',
        surface: '#fff4e8',
        url: 'monur.badamjav070.workers.dev',
        frame: 'light',
        glow: '#ff6a00',
        night: { accent: '#ffb066', onAccent: '#2a1608' },
      },
      screenshots: [
        { label: 'Home: the hero with the featured piece', src: '/projects/monur/home.webp' },
        { label: 'Phone: home', src: '/projects/monur/phone-home.webp', device: 'phone' },
        { label: 'Products grouped by category', src: '/projects/monur/catalog.webp' },
        { label: 'A product: colours, quantity, lead time', src: '/projects/monur/product.webp' },
        { label: 'Phone: product', src: '/projects/monur/phone-product.webp', device: 'phone' },
        { label: 'The cart, ready to send as an order request', src: '/projects/monur/cart.webp' },
        { label: 'Admin: incoming orders', src: '/projects/monur/admin.webp' },
        { label: 'Admin: edit a product', src: '/projects/monur/admin-edit.webp' },
        { label: 'Dark mode', src: '/projects/monur/dark.webp' },
      ],
    },
  ] satisfies Project[],

  outside: {
    title: 'Outside of code',
    sub: 'What I do when I am not writing APIs. Pick one to see my favourites.',
    back: 'Back',
    next: 'Next',
  },

  // kind picks the icon: science, music, anime, games or reading. The order here is the order on the page.
  hobbies: [
    {
      kind: 'science',
      name: 'Science',
      note: 'I like knowing how the world works, from atoms to galaxies.',
      listTitle: 'Giants of science',
      page: '/science/',
      items: [
        { title: 'Black holes', meta: 'Where gravity wins', note: 'So much mass packed into so little space that not even light gets out. Past the event horizon, space and time trade places.' },
        { title: 'Quantum physics', meta: 'The rules of the very small', note: 'Energy comes in steps, particles are also waves, and nothing is settled until it is measured.' },
        { title: 'Double-slit experiment', meta: 'One particle, two paths', note: 'Fire particles one by one at two slits and stripes build up on the screen, as if each went through both. Watch which slit, and the stripes vanish.' },
        { title: 'Quantum entanglement', meta: 'Spooky action at a distance', note: 'Two particles share one state: measure one and you know the other at once, however far apart they are.' },
        { title: 'Relativity', meta: 'Time is not the same for everyone', note: 'The faster you move, or the closer you are to a heavy mass, the slower your clock ticks next to someone far away. Light is the one thing everybody measures the same.' },
        { title: 'The Big Bang', meta: 'Where everything began', note: 'About 13.8 billion years ago space itself was hot and dense, then it began to stretch. Galaxies are not flying through space: the space between them is growing.' },
      ],
      people: [
        { name: 'Galileo Galilei', years: '1564–1642', note: 'Turned the telescope to the sky and found the moons of Jupiter', formula: 's = ½gt²', image: '/science/galileo.webp', topics: [4] },
        { name: 'Isaac Newton', years: '1643–1727', note: 'Laws of motion and universal gravitation', formula: 'F = G·m₁m₂ / r²', image: '/science/newton.webp', topics: [0] },
        { name: 'Michael Faraday', years: '1791–1867', note: 'Electromagnetic induction, the root of every generator', formula: 'ε = −dΦ/dt', image: '/science/faraday.webp' },
        { name: 'James Clerk Maxwell', years: '1831–1879', note: 'Electricity, magnetism and light in four equations', formula: '∇×E = −∂B/∂t', image: '/science/maxwell.webp', topics: [4] },
        { name: 'Nikola Tesla', years: '1856–1943', note: 'Alternating current and the rotating magnetic field', formula: 'n = 120f / p', image: '/science/tesla.webp' },
        { name: 'Max Planck', years: '1858–1947', note: 'Energy comes in quanta, the start of quantum theory', formula: 'E = hν', image: '/science/planck.webp', topics: [1] },
        { name: 'Marie Curie', years: '1867–1934', note: 'Radioactivity, and the elements polonium and radium', formula: 'N = N₀·e^(−λt)', image: '/science/curie.webp' },
        { name: 'Ernest Rutherford', years: '1871–1937', note: 'Found the atomic nucleus by firing particles at gold foil', formula: 'dσ/dΩ ∝ 1/sin⁴(θ/2)', image: '/science/rutherford.webp', topics: [1] },
        { name: 'Albert Einstein', years: '1879–1955', note: 'Relativity, and light made of photons', formula: 'E = mc²', image: '/science/einstein.webp', topics: [4, 1, 3] },
        { name: 'Niels Bohr', years: '1885–1962', note: 'The quantum model of the atom', formula: 'L = nħ', image: '/science/bohr.webp', topics: [1] },
        { name: 'Erwin Schrödinger', years: '1887–1961', note: 'The wave equation of quantum mechanics', formula: 'iħ ∂ψ/∂t = Ĥψ', image: '/science/schrodinger.webp', topics: [1, 3] },
        { name: 'Werner Heisenberg', years: '1901–1976', note: 'The uncertainty principle', formula: 'Δx·Δp ≥ ħ/2', image: '/science/heisenberg.webp', topics: [1] },
        { name: 'Paul Dirac', years: '1902–1984', note: 'Merged quantum theory with relativity and predicted antimatter', formula: '(iγᵘ∂ᵤ − m)ψ = 0', image: '/science/dirac.webp', topics: [1] },
        { name: 'Richard Feynman', years: '1918–1988', note: 'Quantum electrodynamics and Feynman diagrams', formula: '∫𝒟x · e^(iS/ħ)', image: '/science/feynman.webp', topics: [1, 2] },
        { name: 'Stephen Hawking', years: '1942–2018', note: 'Black holes glow: Hawking radiation', formula: 'T = ħc³ / 8πGMk', image: '/science/hawking.webp', topics: [0, 5] },
      ],
    },
    {
      kind: 'music',
      name: 'Music',
      note: 'Something is always playing, especially while I code.',
      listTitle: 'On repeat',
      page: '/music/',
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
      page: '/games/',
      items: [
        { title: 'Mobile Legends: Bang Bang', meta: 'MOBA', note: 'Fast 5v5 team battles', image: '/hobbies/mobile-legends.webp', shot: '/hobbies/mlbb-play.webp' },
        { title: 'Magic Chess: Go Go', meta: 'Auto battler', note: 'Eight players, one board, last one standing', image: '/hobbies/magic-chess.webp', shot: '/hobbies/mcgg-play.webp' },
        { title: 'Clash of Clans', meta: 'Strategy', note: 'Build a village, train troops, raid', image: '/hobbies/clash-of-clans.webp', shot: '/hobbies/coc-play.webp' },
      ],
    },
    {
      kind: 'anime',
      name: 'Anime',
      note: 'A good series is my favourite way to switch off.',
      listTitle: 'Favourites',
      page: '/anime/',
      items: [
        { title: 'One Piece', meta: 'Adventure', image: '/hobbies/one-piece.webp', ratio: 0.5714 },
        { title: 'Attack on Titan', meta: 'Dark fantasy', image: '/hobbies/attack-on-titan.webp', ratio: 0.7035 },
        { title: 'Hunter x Hunter', meta: 'Adventure', image: '/hobbies/hunter-x-hunter.webp', ratio: 0.6667 },
        { title: 'Steins;Gate', meta: 'Sci-fi thriller', image: '/hobbies/steins-gate.webp', ratio: 0.6667 },
        { title: 'Death Note', meta: 'Psychological thriller', image: '/hobbies/death-note.webp', ratio: 0.6667 },
        { title: 'Vinland Saga', meta: 'Historical epic', image: '/hobbies/vinland-saga.webp', ratio: 0.6667 },
        { title: 'Jujutsu Kaisen', meta: 'Supernatural action', image: '/hobbies/jujutsu-kaisen.webp', ratio: 0.5657 },
        { title: 'Naruto', meta: 'Ninja adventure', image: '/hobbies/naruto.webp', ratio: 0.6667 },
        { title: 'Dragon Ball', meta: 'Action adventure', image: '/hobbies/dragon-ball.webp', ratio: 0.6788 },
        { title: 'Dr. Stone', meta: 'Science adventure', image: '/hobbies/dr-stone.webp', ratio: 0.7062 },
        { title: 'Demon Slayer', meta: 'Action fantasy', image: '/hobbies/demon-slayer.webp', ratio: 0.708 },
        { title: 'Chainsaw Man', meta: 'Dark action', image: '/hobbies/chainsaw-man.webp', ratio: 0.6342 },
        { title: 'My Hero Academia', meta: 'Superhero', image: '/hobbies/my-hero-academia.webp', ratio: 0.7527 },
        { title: 'Black Clover', meta: 'Fantasy', image: '/hobbies/black-clover.webp', ratio: 0.5628 },
        { title: 'The Seven Deadly Sins', meta: 'Fantasy adventure', image: '/hobbies/seven-deadly-sins.webp', ratio: 0.6796 },
        { title: 'Tokyo Revengers', meta: 'Time-travel drama', image: '/hobbies/tokyo-revengers.webp', ratio: 0.7537 },
        { title: 'Spy x Family', meta: 'Comedy', image: '/hobbies/spy-x-family.webp', ratio: 0.7018 },
        { title: "Hell's Paradise", meta: 'Dark action fantasy', image: '/hobbies/hells-paradise.webp', ratio: 0.5864 },
      ],
    },
    {
      kind: 'reading',
      name: 'Reading',
      note: 'A few pages every night before sleep.',
      listTitle: 'On my shelf',
      page: '/reading/',
      items: [
        { title: 'Cosmos', meta: 'Carl Sagan', image: '/hobbies/cosmos.webp', ratio: 0.6601, note: 'A tour of the universe, and of our small place in it.' },
        { title: 'The Headless Horseman', meta: 'Mayne Reid', image: '/hobbies/headless-horseman.webp', ratio: 0.6674, note: 'A frontier mystery set in Texas about a rider found without his head.' },
        { title: 'Sapiens', meta: 'Yuval Noah Harari', image: '/hobbies/sapiens.webp', ratio: 0.6657, note: 'How humans came to run the planet, from fire and farms to money and machines.' },
        { title: 'The Richest Man in Babylon', meta: 'George S. Clason', image: '/hobbies/richest-man-in-babylon.webp', ratio: 0.6667, note: 'Old parables from Babylon on how to keep money and make it work.' },
        { title: 'The Alchemist', meta: 'Paulo Coelho', image: '/hobbies/alchemist.webp', ratio: 0.66, note: 'A shepherd chases a dream across the desert, and the road turns out to be the lesson.' },
        { title: 'Rich Dad Poor Dad', meta: 'Robert Kiyosaki', image: '/hobbies/rich-dad-poor-dad.webp', ratio: 0.666, note: 'Money lessons from two fathers who lived by opposite rules.' },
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
