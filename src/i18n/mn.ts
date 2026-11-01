/**
 * Монгол хэлний текст.
 *
 * Project болон сонирхлын техникийн мэдээлэл (slug, материал, холбоос, зураг) нь en.ts-д
 * нэг л удаа байна. Энд зөвхөн үгийг нь орчуулна. Орчуулаагүй project, давхарга, сонирхол
 * байвал англи текстээрээ харагдана.
 */
import en, { type Content, type Hobby, type Layer } from './en';

/** Project-ийн орчуулга, en.ts-ийн slug-аар холбогдоно. */
interface ProjectText {
  name?: string;
  title?: string;
  summary?: string;
  role?: string;
  /** en.ts-ийн layers-тай ижил дарааллаар. */
  layers?: Partial<Pick<Layer, 'name' | 'detail'>>[];
  /** en.ts-ийн links-тэй ижил дарааллаар, зөвхөн товчны бичиг. */
  links?: string[];
  /** en.ts-ийн screenshots-той ижил дарааллаар, зөвхөн тайлбар. */
  screenshots?: string[];
  /** en.ts-ийн facts-тай ижил дарааллаар, зөвхөн тайлбар. */
  facts?: string[];
  status?: string;
  /** en.ts-ийн points-той ижил дарааллаар. */
  points?: { title: string; items: string[] }[];
}

const projects: Record<string, ProjectText> = {
  'internship-system': {
    name: 'Дадлагын систем',
    title: 'Оюутны дадлагын нэгдсэн удирдлагын систем',
    summary:
      'Их сургуулийн дадлагын бүх үйл явц нэг системд: зар, хүсэлт, PDF-ээр бөглөгддөг гэрээ, ажлын төлөвлөгөө, өдөр тутмын дэвтэр, тайлан, хамгаалалт, эцсийн дүн.',
    role: 'Full stack, бакалаврын дипломын ажил',
    layers: [
      { name: 'Клиент', detail: 'HTML, CSS, JS, Web Components' },
      { name: 'Прокси', detail: 'nginx' },
      { name: 'API', detail: 'Node.js, Fastify' },
      { name: 'Хуваарьт ажил', detail: 'pg-boss: сануулга, PDF' },
      { name: 'Өгөгдлийн сан', detail: 'PostgreSQL 16' },
    ],
    facts: ['API endpoint', 'өгөгдлийн сангийн хүснэгт', 'автомат тест', 'хэрэглэгчийн дүр'],
    screenshots: [
      'Оюутны самбар: үе шат, хийх ажил, явц',
      'Утас: самбар',
      'Нэвтрэх',
      'Дадлагын дэвтэр',
      'Утас: дэвтэр',
      'Удирдагч багш: шийдвэр хүлээж буй ажил',
      'Тэнхимийн нэгтгэл, Excel татах',
      'Харанхуй горим',
    ],
    status: 'Одоохондоо хаалттай: кодыг олон нийтэд гаргаагүй.',
  },
  veyra: {
    title: 'Veyra, шифрлэгдсэн чат',
    summary:
      'Төгсгөлөөс төгсгөл хүртэл шифрлэгдсэн чат. Түлхүүр таны төхөөрөмж дээр үүсч, мессеж Double Ratchet-аар битүүмжлэгдэнэ. Бүртгэл шифрлэгдсэн хуулбараар хадгалагддаг тул аль ч төхөөрөмжөөс нэвтэрч болох ба нууц үгээ мартвал сэргээх кодоор буцаан нээнэ. Сервер зөвхөн шифрлэгдсэн өгөгдөл хардаг.',
    role: 'Full stack, ганцаараа',
    layers: [
      { name: 'Клиент', detail: 'React, Web Crypto' },
      { name: 'Протокол', detail: 'X3DH, Double Ratchet, AES-GCM' },
      { name: 'Бүртгэл', detail: 'Шифрлэгдсэн нөөц, сэргээх код' },
      { name: 'Релей', detail: 'WebSocket, Cloudflare Workers' },
    ],
    links: ['Veyra нээх'],
    screenshots: [
      'Double Ratchet-аар шифрлэгдсэн яриа',
      'Утас: яриа',
      'Сэргээх код: нууц үгээ мартвал буцаж орох арга',
      'Бүртгэл үүсгэх: түлхүүр энэ төхөөрөмж дээр үүснэ',
      'Утас: аль ч төхөөрөмжөөс нэвтрэх',
    ],
  },
  memora: {
    title: 'Memora, дижитал цагийн капсул',
    summary:
      'Ирээдүйн өөртөө болон хайртай хүмүүстээ дурсамж үлдээх газар: зураг, видео, захидал, дуу хоолойгоо цагийн капсулд битүүмжлээд, өөрийн сонгосон өдөр нээгдэхээр тохируулна.',
    role: 'Full stack, төлөвлөж буй',
    status: 'Хараахан эхлээгүй: энэ бол төлөвлөгөө.',
    points: [
      {
        title: 'Юу хийх вэ',
        items: [
          'Зураг, видео, захидал, дуу хоолойг нэг капсулд хадгална',
          'Капсул нээгдэх өдрийг, бүр хэдэн жилийн дараа ч гэсэн сонгоно',
          'Ирээдүйн өөртөө эсвэл хайртай хүндээ үлдээнэ',
        ],
      },
      { title: 'Орлого', items: ['Premium хадгалах сан', 'Гэр бүлийн багц', 'Хувийн капсул'] },
    ],
    layers: [
      { name: 'Клиент', detail: 'Вэб апп' },
      { name: 'API', detail: 'Node.js, Fastify' },
      { name: 'Хуваарь', detail: 'Капсулыг өдөрт нь нээнэ' },
      { name: 'Файл', detail: 'Медиа файлын сан' },
      { name: 'Өгөгдлийн сан', detail: 'PostgreSQL' },
    ],
  },
};

/** Сонирхлын орчуулга, en.ts-ийн kind-аар холбогдоно. */
const hobbies: Partial<Record<Hobby['kind'], Partial<Pick<Hobby, 'name' | 'note' | 'listTitle' | 'items'>>>> = {
  music: {
    name: 'Хөгжим',
    note: 'Код бичих үед ч, бусад үед ч ямагт ямар нэг дуу эгшиглэж байдаг.',
    listTitle: 'Давтан сонсдог',
  },
  anime: {
    name: 'Аниме',
    note: 'Сайхан цуврал бол миний хамгийн дуртай амралт.',
    listTitle: 'Дуртай цуврал',
    items: [
      { title: 'Attack on Titan', meta: 'Харанхуй уран зөгнөлт' },
      { title: 'One Piece', meta: 'Адал явдал' },
      { title: 'Hunter x Hunter', meta: 'Адал явдал' },
    ],
  },
  hiking: {
    name: 'Ууланд алхах',
    note: 'Амралтын өдрүүдэд хотын ойролцоох уулс руу алхдаг.',
    listTitle: 'Авирсан оргил',
    items: [{ title: 'Тахилган уул', meta: 'Оргилоос харсан нар жаргах' }],
  },
  games: {
    name: 'Утсан тоглоом',
    note: 'Ажлын завсраар утсаараа ганц тоглолт.',
    listTitle: 'Тоглож буй',
    items: [
      { title: 'Mobile Legends: Bang Bang', meta: 'MOBA' },
      { title: 'Magic Chess: Go Go', meta: 'Auto battler' },
      { title: 'Clash of Clans', meta: 'Стратеги' },
    ],
  },
  reading: {
    name: 'Ном унших',
    note: 'Унтахын өмнө хэдэн хуудас уншдаг.',
    listTitle: 'Номын тавиур',
    items: [
      { title: 'Вавилоны хамгийн баян хүн', meta: 'Жорж Клейсон' },
      { title: 'Алхимич', meta: 'Паулу Коэлью' },
      { title: 'Космос', meta: 'Карл Саган' },
      { title: 'Sapiens: Хүн төрөлхтний товч түүх', meta: 'Юваль Ной Харари' },
      { title: 'Баян аав, ядуу аав', meta: 'Роберт Кийосаки' },
      { title: 'Морь унасан толгойгүй хүн', meta: 'Майн Рид' },
    ],
  },
};

const mn: Content = {
  lang: 'mn',

  meta: {
    title: 'Бадамжав, backend хөгжүүлэгч',
    description: 'Улаанбаатарын backend хөгжүүлэгч Бадамжавын портфолио: API, өгөгдлийн сан болон бусад.',
  },

  nav: {
    label: 'Портфолио 2026',
    work: 'Ажлууд',
    outside: 'Кодоос гадна',
    contact: 'Холбоо барих',
  },

  language: {
    label: 'Хэл',
    suggest: 'Монгол хэлээр үзэх үү?',
  },

  hero: {
    name: 'Бадамжав', // placeholder: таны нэр
    greeting: 'Сайн уу, би',
    role: 'Backend хөгжүүлэгч · Улаанбаатар',
    intro: 'API болон түүний ард байдаг өгөгдлийн давхаргуудыг бүтээдэг, чөлөөт цагаараа олон хоббитой.',
    primaryCta: 'Ажлуудыг үзэх',
    secondaryCta: 'Кодоос гадна',
  },

  theme: {
    label: 'Харанхуй горим',
    controls: 'Харагдац ба хэл',
  },

  work: {
    title: 'Ажлууд',
    hint: 'Төсөл дээр хулганаа аваачихад сугарч гарна. Дарж нээнэ.',
  },

  project: {
    back: 'Бүх ажил',
    next: 'Дараагийнх',
    year: 'Он',
    role: 'Үүрэг',
    built: 'Хэрхэн бүтээсэн',
    plannedBuilt: 'Хэрхэн бүтээх вэ',
    screens: 'Дэлгэцүүд',
  },

  projects: en.projects.map((p) => {
    const t = projects[p.slug];
    if (!t) return p;
    return {
      ...p,
      name: t.name ?? p.name,
      title: t.title ?? p.title,
      summary: t.summary ?? p.summary,
      role: t.role ?? p.role,
      layers: p.layers.map((l, i) => ({ ...l, ...(t.layers?.[i] ?? {}) })),
      links: p.links.map((l, i) => ({ ...l, label: t.links?.[i] ?? l.label })),
      screenshots: p.screenshots.map((s, i) => ({ ...s, label: t.screenshots?.[i] ?? s.label })),
      facts: p.facts?.map((f, i) => ({ ...f, label: t.facts?.[i] ?? f.label })),
      status: t.status ?? p.status,
      points: p.points?.map((pt, i) => t.points?.[i] ?? pt),
    };
  }),

  outside: {
    title: 'Кодоос гадна',
    sub: 'API бичихгүй байхдаа юу хийдэг вэ. Аль нэгийг нь сонгоод дуртай зүйлсийг минь үзээрэй.',
  },

  hobbies: en.hobbies.map((h) => {
    const t = hobbies[h.kind] ?? {};
    return {
      ...h,
      ...t,
      // Same favourites in the same order: Mongolian words, the pictures from en.ts.
      items: h.items.map((it, i) => ({ ...it, ...(t.items?.[i] ?? {}) })),
    };
  }),

  contact: {
    title: 'Сайн уу',
    email: en.contact.email,
    links: en.contact.links,
    built: 'Astro дээр бүтээв',
  },

  notFound: {
    title: 'Ийм давхарга байхгүй байна.',
    back: 'Нүүр хуудас руу буцах',
  },
};

export default mn;
