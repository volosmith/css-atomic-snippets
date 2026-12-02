# Стандарти репозиторію `css-atomic-snippets`

Цей документ фіксує архітектурні правила та конвенції для всіх CSS/SCSS сніпетів, анімацій і примітивів у репозиторії.

---

## 1. Архітектурні принципи

- **Single Responsibility (SOLID):** 1 файл = 1 конкретна задача, патерн або анімація. Не змішуй в одному файлі стилі кнопки, картки та анімації.
- **Open/Closed (SOLID):** сніпети відкриті для кастомізації через **CSS Custom Properties** (публічний API), але не потребують редагування внутрішньої логіки при перенесенні в інший проєкт.
- **Copy-Paste First (Zero-Dependency):** кожен сніпет має працювати автономно. Якщо він використовує глобальний токен із `src/tokens/`, обов'язково вказуй fallback-значення:
  ```css
  border-radius: var(--card-radius, var(--radius-lg, 1.5rem));
  ```
- **DRY & YAGNI:** не додавай збирачі, препроцесори чи абстракції наперед. Використовуй чистий сучасний CSS (W3C: `@layer`, нативний Nesting, `@property`, `color-mix()`, `light-dark()`, `linear()`). SCSS допускається лише там, де потрібні цикли або складна генерація.

---

## 2. Структура репозиторію та порядок `@layer`

Щоб уникнути конфліктів специфічності, усі сніпети огортаються в `@layer`. У точці входу (або в `playground/index.html`) порядок шарів завжди фіксований:

```css
@layer tokens, base, primitives, components, animations, utilities;
```

| Папка             | Шар (`@layer`) | Що зберігається                                                                                     |
| :---------------- | :------------- | :-------------------------------------------------------------------------------------------------- |
| `src/tokens/`     | `tokens`       | Глобальні змінні: відступи, радіуси, кольори, криві часу (`easing`).                                |
| `src/base/`       | `base`         | Мінімальні скиди (resets), типографіка, налаштування `prefers-reduced-motion`.                      |
| `src/primitives/` | `primitives`   | Атомарні геометричні та layout-патерни (напр. `concentric-radius.css`, `stack.css`, `cluster.css`). |
| `src/components/` | `components`   | Самодостатні UI-блоки (картки, кнопки, тултіпи).                                                    |
| `src/animations/` | `animations`   | Keyframes, фізичні пружини (`linear()`), мікроінтеракції (вкл. патерни з Josh Comeau).              |
| `src/utilities/`  | `utilities`    | Одноцільові класи-утиліти (напр. `.sr-only`, `.truncate`).                                          |
| `playground/`     | —              | HTML-файли для візуального тестування сніпетів у браузері.                                          |

---

## 3. Одиниці виміру та логічні властивості

- **`rem`** — стандарт для відступів (`padding`, `margin`, `gap`), радіусів (`border-radius`) та розмірів шрифтів. Забезпечує коректне масштабування під налаштування браузера.
- **`px`** — лише для тонких ліній (`border-width: 1px`), `outline` та дрібних тіней, де субпіксельне масштабування дає розмиття.
- **`em`** — тільки якщо елемент **має** масштабуватися відносно власного `font-size` (наприклад, іконка всередині кнопки або внутрішній `padding` бейджа).
- **Логічні властивості:** замість `margin-left` / `padding-top` використовуй `margin-inline-start` / `padding-block-start` для підтримки різних напрямків письма (LTR/RTL).

---

## 4. Конвенція змінних та неймінгу

- **Публічний API сніпета:** змінні без префікса, названі за компонентом (`--card-radius`, `--anim-duration`).
- **Приватні (обчислювані) змінні:** починаються з підкреслення `--_` (`--_inner-radius`, `--_offset`). Їх не можна перевизначати ззовні.
- **Назви файлів:** `kebab-case.css` (напр. `concentric-radius.css`, `spring-bounce.css`).
- **Доступність (A11y):** будь-який файл у `src/animations/` **зобов'язаний** враховувати `@media (prefers-reduced-motion: reduce)` — вимикати або замінювати рух на м'який `opacity`.

---

## 5. Шаблон кожного сніпета

Кожен новий файл починається з короткого заголовка-документації:

```css
/* ==========================================================================
   [LAYER]: Назва сніпета
   Мета: Короткий опис (1 речення), яку проблему вирішує.
   Джерело: Власний досвід / Josh Comeau / W3C Spec / URL
   API: --var-one (default), --var-two (default)
   ========================================================================== */

@layer primitives {
  .snippet-name {
    /* 1. Public API */
    --snippet-gap: var(--space-md, 1rem);

    /* 2. Private / Computed */
    --_computed-value: calc(var(--snippet-gap) * 2);

    /* 3. Styles */
    display: flex;
    gap: var(--snippet-gap);
  }
}
```

---

## 6. Конвенція комітів (Conventional Commits)

- `feat(primitives): add concentric-radius snippet` — новий сніпет.
- `feat(animations): add spring-scale hover effect` — нова анімація.
- `fix(components): clamp inner radius in concentric-card` — виправлення багу.
- `docs: add repository standards and usage guide` — документація.
- `chore(playground): add demo page for concentric-radius` — оновлення пісочниці.
