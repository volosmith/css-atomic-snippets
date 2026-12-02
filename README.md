<div align="center">

# 🎨 css-atomic-snippets

**Atomic, zero-dependency CSS & SCSS primitives, modern W3C (2026–2027) patterns, and physics-based micro-animations.**  
*Колекція атомарних CSS/SCSS класів, анімацій та сніпетів для створення масштабованих і модульних веб-проєктів.*

<p>
  <a href="#-english">🇬🇧 English</a> •
  <a href="#-українська">🇺🇦 Українська</a> •
  <a href="#-snippet-catalog">📦 Catalog</a> •
  <a href="#-demos--previews">🎬 Demos</a> •
  <a href="./STANDARDS.md">📐 Standards</a>
</p>

<p>
  <img src="https://img.shields.io/badge/CSS-W3C_2026--2027-663399?style=for-the-badge&logo=css&logoColor=white" alt="CSS W3C 2026-2027" />
  <img src="https://img.shields.io/badge/SCSS-Optional-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="SCSS" />
  <img src="https://img.shields.io/badge/Architecture-SOLID%20%7C%20DRY%20%7C%20YAGNI-0ea5e9?style=for-the-badge" alt="Architecture" />
  <img src="https://img.shields.io/badge/Dependencies-Zero-10b981?style=for-the-badge" alt="Zero Dependencies" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge" alt="MIT License" />
  </a>
</p>

<!-- 📸 HERO BANNER / GIF PLACEHOLDER -->
<!-- Заміни посилання нижче, коли зробиш прев'ю-гіфку або банер -->
<!-- <img src="./assets/banner-preview.gif" alt="CSS Atomic Snippets Preview" width="100%" /> -->

</div>

---

## 🇬🇧 English

### Why This Repository Exists
**`css-atomic-snippets`** is a curated, production-ready engineering vault of modular CSS/SCSS building blocks. Instead of pulling heavy UI libraries for simple geometry or motion, every snippet here is designed to be **copied, pasted, and customized via CSS Custom Properties** in seconds.

### Engineering Principles
* 🧩 **Single Responsibility (SOLID):** 1 file = 1 isolated pattern, primitive, or animation.
* 🔌 **Open/Closed API:** Customize behavior via public CSS variables (`--card-radius`, `--anim-duration`) without touching internal math (`--_private-vars`).
* 📋 **Copy-Paste First (Zero-Dependency):** Every snippet includes fallback values so it works standalone in React, Angular, Next.js, or vanilla HTML.
* 📐 **Accessible & Scalable:** Built with `rem` units, CSS Logical Properties, `@layer` cascade control, and `@media (prefers-reduced-motion: reduce)` by default.
* 🚀 **Modern Web Platform:** Leverages native CSS Nesting, `@property`, `linear()` spring easing, `color-mix()`, and `light-dark()`.

---

## 🇺🇦 Українська

### Про проєкт
**`css-atomic-snippets`** — це структурована бібліотека атомарних CSS/SCSS рішень, математичних патернів верстки та мікроанімацій (зокрема натхненних курсом *Whimsical Animations* та реальним продакшн-досвідом). Кожен сніпет створений так, щоб його можна було миттєво скопіювати в будь-який проєкт без зайвих залежностей.

### Інженерні принципи
* 🧩 **Атомарність (SOLID):** один файл вирішує рівно одну задачу.
* 🔌 **Гнучкість через API:** кастомізація відбувається через публічні CSS-змінні, а внутрішні обчислення інкапсульовані в `--_` змінних.
* 📋 **Автономність (Copy-Paste First):** усі токени мають fallback-значення — код працює одразу після копіювання.
* 📐 **Системний дизайн та A11y:** стандартизовані `rem`-одиниці, логічні властивості, чіткий порядок `@layer` та повага до `prefers-reduced-motion`.

---

## 🏗️ Architecture & Cascade Layers

All styles follow a strict cascade order defined in [`STANDARDS.md`](./STANDARDS.md):

```css
@layer tokens, base, primitives, components, animations, utilities;
```

```text
css-atomic-snippets/
├── src/
│   ├── tokens/          # Design tokens (spacing, radii, colors, easing curves)
│   ├── base/            # Minimal resets & reduced-motion defaults
│   ├── primitives/      # Atomic geometry & layout math (e.g., concentric-radius.css)
│   ├── components/      # Self-contained UI blocks
│   ├── animations/      # Physics springs, keyframes & micro-interactions
│   └── utilities/       # Single-purpose helper classes
├── playground/          # Local HTML sandbox for visual testing
├── assets/              # Screenshots & GIF previews (for README)
└── STANDARDS.md         # Coding standards & contribution rules
```

---

## 📦 Snippet Catalog

| Category | Snippet | Description | Modern CSS Features | Demo |
| :--- | :--- | :--- | :--- | :---: |
| **Primitives** | [`concentric-radius.css`](./src/primitives/concentric-radius.css) | Mathematically aligned inner/outer border radii (Outside-In & Inside-Out) | `@layer`, Nesting, `max()`, `calc()` | [Preview](#concentric-border-radius) |
| **Animations** | *Coming soon* | Spring-based hover & press micro-interactions | `linear()`, `@property` | — |
| **Utilities** | *Coming soon* | Visually hidden, text truncation, focus rings | Logical properties | — |

---

## 🎬 Demos & Previews

>