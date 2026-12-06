// ==========================================================
// Menu mobile accessible
// - aria-expanded indique si le menu est ouvert
// - la touche Échap ferme le menu et rend le focus au bouton
// ==========================================================

export function initMenu() {
  const button = document.querySelector("[data-menu-toggle]");
  const nav = document.getElementById("site-nav");
  if (!button || !nav) return;

  button.hidden = false;

  const isOpen = () => button.getAttribute("aria-expanded") === "true";

  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("nav--open", open);
  };

  button.addEventListener("click", () => {
    setOpen(!isOpen());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
}
