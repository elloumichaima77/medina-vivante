// ==========================================================
// Menu mobile accessible
// - aria-expanded indique si le menu est ouvert
// - la touche Échap ferme le menu et rend le focus au bouton
// - un clic sur un lien ou en dehors du menu le ferme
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

  // Ferme le menu quand on clique sur un lien
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a") && isOpen()) setOpen(false);
  });

  // Ferme le menu quand on clique en dehors
  document.addEventListener("click", (event) => {
    if (isOpen() && !nav.contains(event.target) && !button.contains(event.target)) {
      setOpen(false);
    }
  });
}
