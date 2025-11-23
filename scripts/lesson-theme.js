/**
 * lesson-theme.js
 * Theme switcher that cycles through all themes in styles/themes/ folder
 * using the lessonThemeToggle button. Persists selection to localStorage.
 */

const LESSON_THEME_LINK_ID = "lesson-theme-link";
const LESSON_THEME_TOGGLE_ID = "lessonThemeToggle";
const LESSON_THEME_STORAGE_KEY = "englishLessonTheme";

// Theme list — ordered to match files in styles/themes/
const THEMES = [
  { id: "default", name: "Dark (Default)", file: "default.css" },
  { id: "amber-dusk", name: "🌆 Amber Dusk", file: "theme-amber-dusk.css" },
  { id: "coral-sunrise", name: "🌅 Coral Sunrise", file: "theme-coral-sunrise.css" },
  { id: "deep-ocean", name: "🌊 Deep Ocean", file: "theme-deep-ocean.css" },
  { id: "forest", name: "🌲 Forest", file: "theme-forest.css" },
  { id: "ice-mint", name: "🧊 Ice Mint", file: "theme-ice-mint.css" },
  { id: "ink-night", name: "🖋️ Ink Night", file: "theme-ink-night.css" },
  { id: "latte", name: "☕ Latte", file: "theme-latte.css" },
  { id: "lavender", name: "💜 Lavender", file: "theme-lavender.css" },
  { id: "midnight", name: "🌙 Midnight", file: "theme-midnight.css" },
  { id: "mint", name: "🌿 Mint", file: "theme-mint.css" },
  { id: "ocean", name: "🌊 Ocean", file: "theme-ocean.css" },
  { id: "rose", name: "🌹 Rose", file: "theme-rose.css" },
  { id: "royal-plum", name: "🍇 Royal Plum", file: "theme-royal-plum.css" },
  { id: "sage", name: "🌾 Sage", file: "theme-sage.css" },
  { id: "sakura", name: "🌸 Sakura", file: "theme-sakura.css" },
  { id: "sand", name: "🏜️ Sand", file: "theme-sand.css" },
  { id: "slate", name: "⬛ Slate", file: "theme-slate.css" },
  { id: "solar", name: "☀️ Solar", file: "theme-solar.css" },
  { id: "space-nebula", name: "🌌 Space Nebula", file: "theme-space-nebula.css" },
  { id: "sunset", name: "🌅 Sunset", file: "theme-sunset.css" },
];

/**
 * Ensure a <link> element exists in the document head for loading themes
 */
function ensureThemeLink() {
  let link = document.getElementById(LESSON_THEME_LINK_ID);
  if (!link) {
    link = document.createElement("link");
    link.rel = "stylesheet";
    link.id = LESSON_THEME_LINK_ID;
    document.head.appendChild(link);
  }
  return link;
}

/**
 * Load a theme by ID and persist to localStorage
 */
function loadTheme(themeId) {
  const theme = THEMES.find((t) => t.id === themeId);
  if (!theme) {
    console.warn(`Theme "${themeId}" not found`);
    return;
  }

  const link = ensureThemeLink();
  link.href = `../../styles/themes/${theme.file}`;

  try {
    localStorage.setItem(LESSON_THEME_STORAGE_KEY, themeId);
  } catch (e) {
    console.warn("localStorage not available:", e);
  }

  // Update button text to show current theme
  const btn = document.getElementById(LESSON_THEME_TOGGLE_ID);
  if (btn) {
    btn.textContent = `Theme: ${theme.name}`;
    btn.title = "Click to cycle to next theme";
  }
}

/**
 * Cycle to the next theme in the list
 */
function cycleTheme() {
  const currentId = localStorage.getItem(LESSON_THEME_STORAGE_KEY) || THEMES[0].id;
  const currentIndex = THEMES.findIndex((t) => t.id === currentId);
  const nextIndex = (currentIndex + 1) % THEMES.length;
  const nextId = THEMES[nextIndex].id;
  loadTheme(nextId);
}

/**
 * Initialize theme on page load
 */
function initTheme() {
  // Try to restore saved theme, fallback to first theme
  const saved = localStorage.getItem(LESSON_THEME_STORAGE_KEY) || THEMES[0].id;
  loadTheme(saved);

  // Attach click handler to toggle button
  const btn = document.getElementById(LESSON_THEME_TOGGLE_ID);
  if (btn) {
    btn.addEventListener("click", cycleTheme);
  } else {
    console.warn(`Button with id "${LESSON_THEME_TOGGLE_ID}" not found`);
  }
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTheme);
} else {
  initTheme();
}

