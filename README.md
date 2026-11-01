# Portfolio

Astro + Tailwind CSS + GSAP дээр хийсэн, Cloudflare Pages дээр байршуулахад бэлэн portfolio сайт.
Загвар: хар, цагаан, улбар шар. Project бүр өөр материалтай (гялгар хуванцар, шил, хром, зааны ясан керамик, шавар) давхарга болж харагдана.

## Локал дээр ажиллуулах

Шаардлага: **Node.js 22.23 эсвэл түүнээс шинэ**.

```powershell
cd D:\Developments\Portfolio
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
  components/Hero.astro      ← Нүүр: мэндчилгээ, нэр, хөвж буй давхаргууд
  components/ShowcasePage.astro ← Өөрийн өнгө, дэлгэцтэй project-ийн хуудас (theme-тэй project)
  components/ProjectIcon.astro ← Work давхарга дээрх app-ийн icon-ууд, хөдөлгөөнтэй
  components/WorkStack.astro ← Задардаг давхаргууд, hover
  components/Hobbies.astro   ← Сонирхлын хавтан, icon-ууд (дуу, аниме, уул, тоглоом, ном)
  components/Contact.astro   ← Хар footer
  components/ArchStack.astro ← Project-ийн архитектурын давхаргууд
  components/Slab.astro      ← Нэг давхарга (материалаар)
  components/MaterialDefs.astro ← Материалын өнгө, градиент
  components/Logo.astro      ← Лого (улбар шар, хром, хар гурван давхарга)
  styles/global.css          ← Өнгө, фонт, товч
public/favicon.svg           ← Browser-ийн табын icon (хар горимд доод давхарга нь цайрна)
public/apple-touch-icon.png  ← iPhone-ы нүүр дэлгэцэнд нэмэхэд гарах icon
public/projects/<slug>/      ← Screenshot зургууд (үүсгээд хийнэ)
```

### Project нэмэх, засах

`src/i18n/en.ts` доторх `projects` жагсаалтад нэг блок нэмнэ:

- `slug`: URL-д орох нэр (`/work/<slug>/`)
- `material`: `orange`, `glass`, `chrome`, `ceramic`, `clay`-ийн аль нэг
- `layers`: архитектурын давхаргууд, дээрээс (client) доош (database)
- `screenshots`: зургийг `public/projects/<slug>/` руу хийгээд `src: '/projects/<slug>/api.png'` гэж бичнэ

### Сонирхол нэмэх, засах

`hobbies` жагсаалтад `kind` нь `music`, `anime`, `hiking`, `games`, `reading`-ийн аль нэг байна.
`kind` бүр өөрийн icon, хавтангийн материалтай (`src/components/Hobbies.astro`).

## Хоёр хэл

- Англи: `/`, `/work/<slug>/`. Монгол: `/mn/`, `/mn/work/<slug>/`.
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

## Cloudflare Pages дээр байршуулах

Сайтын хаяг: **https://badamjav.pages.dev**

1. GitHub руу push хийнэ (доорх командууд).
2. https://dash.cloudflare.com → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. `badamjav` репогоо сонгоод:
   - Project name: **badamjav**
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Save and Deploy**. Node-ийн хувилбарыг `.node-version` (24) файлаас уншина.

Дараа нь `git push` хийх бүрт Cloudflare өөрөө дахин build хийж шинэчилнэ.

```powershell
git add .
git commit -m "Тайлбар"
git push
```
