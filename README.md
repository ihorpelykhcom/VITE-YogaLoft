# YogaLoft

Багатосторінковий сайт студії йоги YogaLoft на React 19, Vite, Tailwind CSS v4 та `shadcn/ui`.

## Вимоги

- Node.js (рекомендовано LTS)
- npm (або Bun — у репозиторії наявні `package-lock.json` та `bun.lock`)

## Швидкий старт

```sh
npm install
npm run dev
```

## Команди

| Команда | Призначення |
| --- | --- |
| `npm run dev` | Запуск Vite dev-сервера |
| `npm run build` | Перевірка TypeScript (`tsc -b`) та production-збірка у `dist/` |
| `npm run lint` | Перевірка коду через ESLint |
| `npm run preview` | Локальний перегляд production-збірки |

## Структура проєкту

```text
public/
  llms.txt, pricing.md, robots.txt, sitemap.xml
  assets/                # Фото студії, викладачів, напрямів, брендинг та фавікон
src/
  components/
    layout/              # Navbar, Footer
    sections/            # HomeHero, MethodSection, StudioSlider, TestimonialsSection, FaqSection, CtaSection
    ui/                  # shadcn/ui примітиви та CutoutCorner
  data/                  # Дані головної сторінки, занять, команди та журналу
  pages/                 # Home, About, Classes, ClassDetail, Journal, JournalDetail, Contact, Privacy
  types/                 # Спільні TypeScript-типи
  index.css              # Токени (`#faf8f5`, `#f3efe9`, `#2c1e24`, `#a67c5b`, шрифти Lora + Manrope)
```

## Перед продакшеном

- Форма запису/контактів працює в **демо-режимі** (імітація відправки `450 мс` без реального запиту на сервер).
- Перевірте домен `yogaloft.studio` у `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `index.html` та оновіть контакти/адресу.
