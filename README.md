# Portfolio

Astro + Tailwind CSS + GSAP дээр хийсэн portfolio сайт. Cloudflare Workers дээр байрладаг:
**https://badamjav.badamjav070.workers.dev/**
Загвар: хар, цагаан, улбар шар. Project бүр өөр материалтай (гялгар хуванцар, шил, хром, зааны ясан керамик, шавар) давхарга болж харагдана.

## Локал дээр ажиллуулах

Шаардлага: **Node.js 22.23 эсвэл түүнээс шинэ**.

```powershell
cd "D:\Websites\Solo workers\Portfolio"
npm install      # анх удаа нэг л удаа
npm run dev      # http://localhost:4321 дээр нээгдэнэ
```

| Команд            | Юу хийдэг                                     |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Хөгжүүлэлтийн сервер (localhost:4321)         |
| `npm run build`   | Production хувилбарыг `dist/` руу build хийнэ |
| `npm run preview` | Build хийсэн хувилбарыг локал дээр үзнэ       |

## Хуудсууд

- `/` нүүр хуудас: нэр, Work (давхаргууд), Outside of code (сонирхол), Say hi (холбоо барих)
- `/work/<slug>/` project бүрийн хуудас (en.ts дотор project нэмэхэд автоматаар үүснэ)
- `/science/`, `/music/`, `/games/`, `/anime/`, `/reading/` сонирхлын хуудсууд
- `/sitemap.xml` хайлтын системд зориулсан бүх хуудасны жагсаалт (автоматаар үүснэ)
- `404` олдоогүй хуудас

## Хаана юу байдаг

```
src/
  i18n/en.ts                 ← БҮХ текст, project, сонирхол энд
  i18n/mn.ts                 ← Монгол орчуулга
  i18n/index.ts              ← Хэлүүд, хаяг үүсгэх туслах
  pages/index.astro, pages/mn/index.astro   ← Нүүр хуудас (EN, MN)
  pages/work/[slug].astro, pages/mn/work/[slug].astro ← Project хуудас (EN, MN)
  components/HomePage.astro, ProjectPage.astro ← Хоёр хэлэнд хуваалцдаг хуудасны загвар
  components/LangSwitch.astro ← Хэл сонгогч
  components/ThemeToggle.astro ← Өдөр / шөнийн товч (нар ↔ сар)
  components/Controls.astro  ← Өдөр/шөнийн товч ба хэл сонгогчийг нэг шилэн капсулд
  pages/404.astro
  pages/sitemap.xml.ts       ← Sitemap: хуудас бүр, хоёр хэлээр (project, сонирхол нэмэхэд автоматаар орно)
  layouts/Base.astro         ← <head>: гарчиг, тайлбар, canonical, hreflang, хуваалцах зураг (og:image)
  components/Hero.astro      ← Нүүр: мэндчилгээ, нэр, хөвж буй давхаргууд
  components/ShowcasePage.astro ← Өөрийн өнгө, дэлгэцтэй project-ийн хуудас (theme-тэй project)
  components/ProjectIcon.astro ← Work давхарга дээрх app-ийн icon-ууд, хөдөлгөөнтэй
  components/WorkStack.astro ← Задардаг давхаргууд, hover
  components/Hobbies.astro   ← Сонирхлын хавтан, icon-ууд (дуу, аниме, уул, тоглоом, ном)
  components/Contact.astro   ← Хар footer
  components/ArchStack.astro ← Project-ийн архитектурын давхаргууд
  components/Slab.astro      ← Нэг давхарга (материалаар)
  components/MaterialDefs.astro ← Материалын өнгө, градиент
  components/Logo.astro      ← Лого (улбар шар, шил, керамик гурван давхарга)
  styles/global.css          ← Өнгө, фонт, товч
public/favicon.svg           ← Browser-ийн табын icon (Logo.astro-тай ижил гурван давхарга)
public/apple-touch-icon.png  ← iPhone-ы нүүр дэлгэцэнд нэмэхэд гарах icon
public/projects/<slug>/      ← Screenshot зургууд (үүсгээд хийнэ)
public/og/og.jpg             ← Холбоос хуваалцахад гарах зураг (1200×630), нүүр болон бусад хуудас
public/og/<slug>.jpg         ← Project бүрийн хуваалцах зураг. Байхгүй бол og.jpg-г ашиглана
public/robots.txt            ← Sitemap-ийн хаягийг агуулна
```

### Project нэмэх, засах

`src/i18n/en.ts` доторх `projects` жагсаалтад нэг блок нэмнэ:

- `slug`: URL-д орох нэр (`/work/<slug>/`)
- `material`: `orange`, `glass`, `chrome`, `ceramic`, `clay`-ийн аль нэг
- `layers`: архитектурын давхаргууд, дээрээс (client) доош (database)
- `screenshots`: зургийг `public/projects/<slug>/` руу хийгээд `src: '/projects/<slug>/api.png'` гэж бичнэ
- Хуваалцах зураг: `public/og/<slug>.jpg` (1200×630) нэмбэл тухайн project-ийн холбоосыг хуваалцахад гарна

### Сонирхол нэмэх, засах

`hobbies` жагсаалтад `kind` нь `music`, `anime`, `hiking`, `games`, `reading`-ийн аль нэг байна.
`kind` бүр өөрийн icon, хавтангийн материалтай (`src/components/Hobbies.astro`).

Шинжлэх ухааны хуудас (`src/components/SciencePage.astro`): сэдэв бүрт `tex` (томьёо, LaTeX бичиглэлээр,
build хийхэд KaTeX зурна), `scale` (`exp`: 10-ын хэдэн зэрэг метр, `what`: юуны хэмжээ) ба `fact` (тоо, тайлбар)
байна. Бүлгүүд `scale.exp`-ээр жижгээс том руу эрэмбэлэгдэнэ. Эрдэмтдийн `formula` мөн LaTeX, `topics` нь
тэдний холбогдох сэдвүүдийн `items` доторх дугаар (0-ээс). Одны зураглалын байршил автоматаар тооцогдоно.

Номын хуудас (`src/components/ReadingPage.astro`): ном бүрт `spine: { bg, ink }` нь тавиур дээрх нурууны
өнгө (хавтаснаас нь авна). Ном дээр очиход тавцан дээр хавтас, зохиолч, `note` харагдана.

## Хоёр хэл

- Англи: `/`, `/work/<slug>/`. Монгол: `/mn/`, `/mn/work/<slug>/`.
- Анх орж ирсэн хүнийг англи хуудаснаас монгол хуудас руу автоматаар шилжүүлнэ (`src/layouts/Base.astro`).
  Хэл сонгогчоор англи хэлийг сонгосон бол дахин шилжүүлэхгүй. Хайлтын системийн роботыг шилжүүлэхгүй.
- Англи текст `src/i18n/en.ts`, Монгол текст `src/i18n/mn.ts`.
- Project, сонирхлын техникийн мэдээлэл (slug, материал, холбоос, зураг) зөвхөн `en.ts`-д байна.
  `mn.ts`-д зөвхөн үгийг нь slug (сонирхол бол `kind`) -аар нь холбож орчуулна.
  Орчуулаагүй үлдсэн хэсэг англиар харагдана.
- Хэл сонгогч: `src/components/LangSwitch.astro`. Нүүр хуудсанд хэл солиход нэр үсэг бүрээрээ хөрвөх
  хөдөлгөөн `src/components/Hero.astro`-д байна.

## Цайвар, харанхуй горим

- Анх орж ирэхэд компьютерийн тохиргоог дагана. Товчоор сонговол browser санаж үлдэнэ.
- Өнгөнүүд `src/styles/global.css`-ийн эхэнд: `--color-paper`, `--color-ink`, `--color-muted` гэх мэт.
  Харанхуй утгууд нь `html[data-theme="dark"]` дотор байна. Шинэ хэсэг хийхдээ өнгийг шууд бичихгүй,
  эдгээр нэрийг ашиглавал хоёр горимд автоматаар зохицно.

## Cloudflare дээр байршуулах (terminal-аас)

Сайт Cloudflare Workers дээр `badamjav` нэртэй байрладаг: https://badamjav.badamjav070.workers.dev/
Тохиргоо нь `wrangler.jsonc` файлд. Хаяг солигдвол `astro.config.mjs`-ийн `site`, `public/robots.txt`-ийн
`Sitemap` мөрийг хамт солино (canonical, hreflang, og:image, sitemap бүгд `site`-аас үүсдэг).

Анх ганц удаа Cloudflare-д нэвтэрнэ (browser нээгдэж зөвшөөрөл асууна):

```powershell
npx wrangler@4 login
```

Дараа нь өөрчлөлт хийх бүрд:

```powershell
npm run deploy
```

Энэ нь сайтыг build хийгээд (`dist/`) Cloudflare руу шууд илгээнэ. Кодоо GitHub-д хадгалахын тулд мөн:

```powershell
git add .
git commit -m "Тайлбар"
git push
```
