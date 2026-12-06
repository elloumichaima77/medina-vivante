// ==========================================================
// Mode clair / sombre
// - Par défaut, le site suit le réglage du système (CSS seul).
// - Le bouton force un thème et le mémorise dans localStorage.
// ==========================================================

const root = document.documentElement;
const STORAGE_KEY = "theme";

function getCurrentTheme() {
  // Thème choisi par l'utilisateur, sinon celui du système
  if (root.dataset.theme) {
    return root.dataset.theme;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // localStorage peut être bloqué (navigation privée) : on ignore
  }
}

export function initTheme() {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  button.hidden = false;

  // aria-pressed="true" signifie "mode sombre activé"
  const updateButton = () => {
    button.setAttribute("aria-pressed", String(getCurrentTheme() === "dark"));
  };

  button.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    saveTheme(nextTheme);
    updateButton();
  });

  updateButton();
}
