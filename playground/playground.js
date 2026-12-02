/* Interactive lab controller: syncs single-source UI state to CSS custom properties,
   mirrors CSS calc() into telemetry/X-Ray overlays, and manages environment toggles. */

const PRESETS = {
  apple: {
    mode: "outside-in",
    radius: 1.75,
    padding: 0.75,
    border: 1,
    minRadius: 0.25,
  },
  swiss: {
    mode: "outside-in",
    radius: 0.75,
    padding: 0.375,
    border: 1,
    minRadius: 0.25,
  },
  chunky: {
    mode: "inside-out",
    radius: 1.25,
    padding: 1.0,
    border: 2,
    minRadius: 0.25,
  },
  clamp: {
    mode: "outside-in",
    radius: 1.25,
    padding: 1.5,
    border: 2,
    minRadius: 0.25,
  },
};

const BACKDROPS = [
  {
    id: "astrolabe",
    label: "◇ 3D: Astrolabe",
    cls: "scroll-backdrop--astrolabe",
  },
  { id: "horizon", label: "◇ 3D: Horizon", cls: "scroll-backdrop--horizon" },
  { id: "strata", label: "◇ 3D: Strata", cls: "scroll-backdrop--strata" },
  { id: "flat", label: "◇ 2D: Flat", cls: "" },
];

const state = {
  ...PRESETS.apple,
  xray: true,
  backdropIndex: 0,
  theme: window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light",
};

const dom = {
  cards: document.querySelectorAll(".js-demo-card"),
  heroCard: document.getElementById("heroCard"),
  modeButtons: document.querySelectorAll(".mode-btn"),
  presetButtons: document.querySelectorAll("[data-preset]"),
  radiusInput: document.getElementById("radiusInput"),
  paddingInput: document.getElementById("paddingInput"),
  borderInput: document.getElementById("borderInput"),
  minRadiusInput: document.getElementById("minRadiusInput"),
  minRadiusField: document.getElementById("minRadiusField"),
  radiusLabel: document.getElementById("radiusLabel"),
  radiusVal: document.getElementById("radiusVal"),
  paddingVal: document.getElementById("paddingVal"),
  borderVal: document.getElementById("borderVal"),
  minRadiusVal: document.getElementById("minRadiusVal"),
  formulaReadout: document.getElementById("formulaReadout"),
  clampBadge: document.getElementById("clampBadge"),
  abCompare: document.getElementById("abCompare"),
  generatedCode: document.getElementById("generatedCode"),
  xrayToggle: document.getElementById("xrayToggle"),
  themeToggle: document.getElementById("themeToggle"),
  themeLabel: document.getElementById("themeLabel"),
  backdropStage: document.getElementById("backdropStage"),
  backdropToggle: document.getElementById("backdropToggle"),
  backdropLabel: document.getElementById("backdropLabel"),
  stressTestBtn: document.getElementById("stressTestBtn"),
  resetPresetBtn: document.getElementById("resetPresetBtn"),
  copyButtons: [
    document.getElementById("copyCodeBtn"),
    document.getElementById("copyBtnHero"),
  ].filter(Boolean),
};

function computeGeometry(s, rootPx) {
  const isInsideOut = s.mode === "inside-out";
  const pPx = s.padding * rootPx;
  const bPx = s.border;

  let outerPx;
  let innerPx;
  let isClamped = false;

  if (isInsideOut) {
    innerPx = s.radius * rootPx;
    outerPx = innerPx + pPx + bPx;
  } else {
    outerPx = s.radius * rootPx;
    const rawInner = outerPx - pPx - bPx;
    const minPx = s.minRadius * rootPx;
    isClamped = rawInner < minPx;
    innerPx = Math.max(minPx, rawInner);
  }

  return {
    isInsideOut,
    outerPx,
    innerPx,
    outerRem: (outerPx / rootPx).toFixed(2),
    innerRem: (innerPx / rootPx).toFixed(2),
    isClamped,
  };
}

function renderGeometry(geo) {
  dom.radiusInput.value = state.radius;
  dom.paddingInput.value = state.padding;
  dom.borderInput.value = state.border;
  dom.minRadiusInput.value = state.minRadius;

  dom.radiusLabel.textContent = geo.isInsideOut
    ? "Item Radius (r2)"
    : "Card Radius (r1)";
  dom.radiusVal.textContent = `${state.radius}rem`;
  dom.paddingVal.textContent = `${state.padding}rem`;
  dom.borderVal.textContent = `${state.border}px`;
  dom.minRadiusVal.textContent = `${state.minRadius}rem`;
  dom.minRadiusField.classList.toggle("is-disabled", geo.isInsideOut);

  dom.modeButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.mode === state.mode));
  });

  dom.cards.forEach((card) => {
    card.classList.toggle("concentric-card", !geo.isInsideOut);
    card.classList.toggle("concentric-card--inside-out", geo.isInsideOut);
    card.style.setProperty("--card-padding", `${state.padding}rem`);
    card.style.setProperty("--card-border", `${state.border}px`);

    if (geo.isInsideOut) {
      card.style.setProperty("--item-radius", `${state.radius}rem`);
    } else {
      card.style.setProperty("--card-radius", `${state.radius}rem`);
      card.style.setProperty(
        "--card-inner-min-radius",
        `${state.minRadius}rem`,
      );
    }
  });

  dom.heroCard.style.setProperty("--xray-outer", `${geo.outerPx}px`);
  dom.heroCard.style.setProperty("--xray-inner", `${geo.innerPx}px`);

  dom.clampBadge.classList.toggle("is-visible", geo.isClamped);
  dom.abCompare?.style.setProperty("--ab-outer", `${geo.outerPx}px`);
  dom.abCompare?.style.setProperty("--ab-inner", `${geo.innerPx}px`);

  dom.formulaReadout.innerHTML = geo.isInsideOut
    ? `r_outer = <strong>${state.radius}rem</strong> + ${state.padding}rem + ${state.border}px = <em>${geo.outerRem}rem (${Math.round(geo.outerPx)}px)</em>`
    : `r_inner = max(${state.minRadius}rem, <strong>${state.radius}rem</strong> - ${state.padding}rem - ${state.border}px) = <em>${geo.innerRem}rem (${Math.round(geo.innerPx)}px)</em>`;

  dom.generatedCode.textContent = geo.isInsideOut
    ? `.my-card {\n  --item-radius: ${state.radius}rem;\n  --card-padding: ${state.padding}rem;\n  --card-border: ${state.border}px;\n}`
    : `.my-card {\n  --card-radius: ${state.radius}rem;\n  --card-padding: ${state.padding}rem;\n  --card-border: ${state.border}px;\n  --card-inner-min-radius: ${state.minRadius}rem;\n}`;
}

function renderEnvironment() {
  const backdrop = BACKDROPS[state.backdropIndex];

  document.body.classList.toggle("xray-active", state.xray);
  dom.xrayToggle.setAttribute("aria-pressed", String(state.xray));

  document.documentElement.style.colorScheme = state.theme;
  dom.themeLabel.textContent = state.theme === "dark" ? "☾ Dark" : "☀ Light";

  if (dom.backdropStage) {
    dom.backdropStage.className = backdrop.cls
      ? `scroll-backdrop ${backdrop.cls}`
      : "scroll-backdrop";
  }
  if (dom.backdropLabel) dom.backdropLabel.textContent = backdrop.label;
  dom.backdropToggle?.setAttribute(
    "aria-pressed",
    String(backdrop.id !== "flat"),
  );
}

function syncUI() {
  const rootPx =
    parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  renderGeometry(computeGeometry(state, rootPx));
  renderEnvironment();
}

const actions = {
  toggleXray() {
    state.xray = !state.xray;
    syncUI();
  },
  toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    syncUI();
  },
  cycleBackdrop() {
    state.backdropIndex = (state.backdropIndex + 1) % BACKDROPS.length;
    syncUI();
  },
  applyPreset(key, overrides = {}) {
    Object.assign(state, PRESETS[key], overrides);
    syncUI();
  },
};

/* WeakMap + cached defaultLabel prevents rapid double-clicks from permanently
   overwriting the button text with "✓ Copied!". */
const copyTimers = new WeakMap();

async function copySnippet(btn) {
  await navigator.clipboard.writeText(dom.generatedCode.textContent);
  btn.dataset.defaultLabel ??= btn.textContent;
  btn.textContent = "✓ Copied!";

  clearTimeout(copyTimers.get(btn));
  copyTimers.set(
    btn,
    setTimeout(() => {
      btn.textContent = btn.dataset.defaultLabel;
    }, 1400),
  );
}

const RANGE_BINDINGS = [
  [dom.radiusInput, "radius"],
  [dom.paddingInput, "padding"],
  [dom.borderInput, "border"],
  [dom.minRadiusInput, "minRadius"],
];

RANGE_BINDINGS.forEach(([input, key]) => {
  input.addEventListener("input", (e) => {
    state[key] = parseFloat(e.target.value);
    syncUI();
  });
});

dom.modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    syncUI();
  });
});

dom.presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => actions.applyPreset(btn.dataset.preset));
});

dom.stressTestBtn.addEventListener("click", () =>
  actions.applyPreset("clamp", { xray: true }),
);
dom.resetPresetBtn.addEventListener("click", () =>
  actions.applyPreset("apple"),
);
dom.xrayToggle.addEventListener("click", actions.toggleXray);
dom.themeToggle.addEventListener("click", actions.toggleTheme);
dom.backdropToggle?.addEventListener("click", actions.cycleBackdrop);
dom.copyButtons.forEach((btn) =>
  btn.addEventListener("click", () => copySnippet(btn)),
);

const SHORTCUTS = {
  x: actions.toggleXray,
  t: actions.toggleTheme,
  b: actions.cycleBackdrop,
};

window.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches("input, textarea"))
    return;
  SHORTCUTS[e.key.toLowerCase()]?.();
});

syncUI();
