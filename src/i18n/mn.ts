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
      'Их сургуулийн дадлагын бүх үйл явцыг нэг дор удирддаг систем. Дадлагын зар, хүсэлтээс эхлээд гэрээг PDF хэлбэрээр автоматаар бөглөх, ажлын төлөвлөгөө, өдөр тутмын тэмдэглэл, тайлан, хамгаалалт, эцсийн дүн хүртэл бүгдийг хамардаг.',
    role: 'Бакалаврын дипломын ажил · Full stack',
    layers: [
      { name: 'Хэрэглэгчийн тал', detail: 'HTML, CSS, JS, Web Components' },
      { name: 'Прокси сервер', detail: 'nginx' },
      { name: 'API', detail: 'Node.js, Fastify' },
      { name: 'Арын ажлууд', detail: 'pg-boss: сануулга, PDF үүсгэх' },
      { name: 'Өгөгдлийн сан', detail: 'PostgreSQL 16' },
    ],
    facts: ['API endpoint', 'өгөгдлийн хүснэгт', 'автомат тест', 'хэрэглэгчийн төрөл'],
    screenshots: [
      'Оюутны нүүр хуудас: дадлагын үе шат, хийх ажил, явц',
      'Гар утсан дээр: нүүр хуудас',
      'Нэвтрэх хуудас',
      'Дадлагын өдөр тутмын тэмдэглэл',
      'Гар утсан дээр: өдөр тутмын тэмдэглэл',
      'Удирдагч багшийн хуудас: шийдвэрлэх хүсэлтүүд',
      'Тэнхимийн нэгтгэл тайлан, Excel-ээр татах',
      'Харанхуй горим',
    ],
    status: 'Одоогоор хаалттай: эх кодыг олон нийтэд нээгээгүй байна.',
  },
  veyra: {
    title: 'Veyra, шифрлэгдсэн чат',
    summary:
      'Төгсгөлөөс төгсгөл хүртэл шифрлэгддэг чат. Нууц түлхүүр зөвхөн таны төхөөрөмж дээр үүсдэг бөгөөд мессеж бүрийг Double Ratchet протоколоор шифрлэнэ. Бүртгэлийн шифрлэгдсэн хуулбар хадгалагддаг тул аль ч төхөөрөмжөөс нэвтэрч болно. Нууц үгээ мартсан ч сэргээх кодоор бүртгэлээ сэргээж болно. Сервер зөвхөн шифрлэгдсэн өгөгдлийг дамжуулдаг бөгөөд агуулгыг нь уншиж чадахгүй.',
    role: 'Бие даан хийсэн · Full stack',
    layers: [
      { name: 'Хэрэглэгчийн тал', detail: 'React, Web Crypto' },
      { name: 'Шифрлэлт', detail: 'X3DH, Double Ratchet, AES-GCM' },
      { name: 'Бүртгэл', detail: 'Шифрлэгдсэн нөөц, сэргээх код' },
      { name: 'Мессеж дамжуулагч', detail: 'WebSocket, Cloudflare Workers' },
    ],
    links: ['Veyra-г нээх'],
    screenshots: [
      'Double Ratchet-аар шифрлэгдсэн харилцан яриа',
      'Гар утсан дээр: харилцан яриа',
      'Сэргээх код: нууц үгээ мартсан үед бүртгэлээ сэргээх',
      'Бүртгэл үүсгэх: түлхүүр тухайн төхөөрөмж дээр үүснэ',
      'Гар утсан дээр: аль ч төхөөрөмжөөс нэвтрэх',
    ],
  },
  memora: {
    title: 'Memora, дижитал цагийн капсул',
    summary:
      'Ирээдүйн өөртөө болон хайртай хүмүүстээ дурсамж үлдээх платформ. Зураг, видео, захидал, дуу хоолойгоо цагийн капсулд хадгалаад, өөрийн сонгосон өдөр нээгдэхээр тохируулна.',
    role: 'Төлөвлөж буй · Full stack',
    status: 'Хараахан эхлүүлээгүй. Доор төлөвлөгөөг нь харуулав.',
    points: [
      {
        title: 'Гол боломжууд',
        items: [
          'Зураг, видео, захидал, дуу хоолойг нэг капсулд хадгална',
          'Капсул нээгдэх өдрийг хэдэн жилийн дараа ч гэсэн сонгож болно',
          'Ирээдүйн өөртөө эсвэл хайртай хүндээ зориулж үлдээнэ',
        ],
      },
      {
        title: 'Орлогын эх үүсвэр',
        items: ['Нэмэлт хадгалах багтаамж (Premium)', 'Гэр бүлийн багц', 'Хувийн нууц капсул'],
      },
    ],
    layers: [
      { name: 'Хэрэглэгчийн тал', detail: 'Вэб аппликейшн' },
      { name: 'API', detail: 'Node.js, Fastify' },
      { name: 'Товлосон ажил', detail: 'Капсулыг заасан өдөр нь нээнэ' },
      { name: 'Файлын сан', detail: 'Зураг, видео, дуу хадгална' },
      { name: 'Өгөгдлийн сан', detail: 'PostgreSQL' },
    ],
  },
};

/** Сонирхлын орчуулга, en.ts-ийн kind-аар холбогдоно. */
const hobbies: Partial<Record<Hobby['kind'], Partial<Pick<Hobby, 'name' | 'note' | 'listTitle' | 'items'>>>> = {
  music: {
    name: 'Хөгжим',
    note: 'Код бичиж байхдаа ч, бусад үедээ ч байнга хөгжим сонсдог.',
    listTitle: 'Байнга сонсдог',
  },
  anime: {
    name: 'Аниме',
    note: 'Сайхан цуврал үзэх бол миний хамгийн дуртай амралт.',
    listTitle: 'Дуртай цувралууд',
    items: [
      { title: 'Attack on Titan', meta: 'Харанхуй уран зөгнөлт' },
      { title: 'One Piece', meta: 'Адал явдалт' },
      { title: 'Hunter x Hunter', meta: 'Адал явдалт' },
    ],
  },
  hiking: {
    name: 'Ууланд алхах',
    note: 'Амралтын өдрүүдээр хотын ойролцоох ууланд гардаг.',
    listTitle: 'Авирсан уулс',
    items: [{ title: 'Тахилган уул', meta: 'Оргил дээрээс харсан нар жаргалт' }],
  },
  games: {
    name: 'Гар утасны тоглоом',
    note: 'Ажлын завсарлагаар утсаараа нэг хоёр тоглолт хийдэг.',
    listTitle: 'Одоо тоглож буй',
    items: [
      { title: 'Mobile Legends: Bang Bang', meta: 'MOBA' },
      { title: 'Magic Chess: Go Go', meta: 'Auto battler' },
      { title: 'Clash of Clans', meta: 'Стратеги' },
    ],
  },
  reading: {
    name: 'Ном унших',
    note: 'Унтахын өмнө хэдэн хуудас уншдаг.',
    listTitle: 'Миний номын тавиур',
    items: [
      { title: 'Вавилоны хамгийн баян хүн', meta: 'Жорж Клейсон' },
      { title: 'Алхимич', meta: 'Паулу Коэльо' },
      { title: 'Космос', meta: 'Карл Саган' },
      { title: 'Sapiens: Хүн төрөлхтний товч түүх', meta: 'Юваль Ной Харари' },
      { title: 'Баян аав, ядуу аав', meta: 'Роберт Киёосаки' },
      { title: 'Морь унасан толгойгүй хүн', meta: 'Майн Рид' },
    ],
  },
};

const mn: Content = {
  lang: 'mn',

  meta: {
    title: 'Бадамжав, backend хөгжүүлэгч',
    description: 'Улаанбаатар хотын backend хөгжүүлэгч Бадамжавын портфолио: API, өгөгдлийн сан болон бусад төслүүд.',
  },

  nav: {
    label: 'Портфолио 2026',
    work: 'Төслүүд',
    outside: 'Чөлөөт цаг',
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
    intro: 'API болон түүний ард ажилладаг өгөгдлийн давхаргыг хөгжүүлдэг. Чөлөөт цагаараа олон зүйл сонирхдог.',
    primaryCta: 'Төслүүдийг үзэх',
    secondaryCta: 'Чөлөөт цагаараа',
  },

  theme: {
    label: 'Харанхуй горим',
    controls: 'Харагдах байдал ба хэл',
  },

  work: {
    title: 'Төслүүд',
    hint: 'Төсөл дээр хулганаа аваачихад сугарч гарна. Дарж дэлгэрэнгүйг үзээрэй.',
  },

  project: {
    back: 'Бүх төсөл',
    next: 'Дараагийн төсөл',
    year: 'Он',
    role: 'Үүрэг',
    built: 'Хэрхэн бүтээсэн бэ',
    plannedBuilt: 'Хэрхэн бүтээх вэ',
    screens: 'Дэлгэцийн зургууд',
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
    title: 'Чөлөөт цагаараа',
    sub: 'Код бичээгүй үедээ юу хийдгээ хуваалцъя. Аль нэгийг нь сонгоод дуртай зүйлсийг минь үзээрэй.',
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
    built: 'Astro ашиглан бүтээв',
  },

  notFound: {
    title: 'Ийм хуудас олдсонгүй.',
    back: 'Нүүр хуудас руу буцах',
  },
};

export default mn;
