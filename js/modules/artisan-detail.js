// ==========================================================
// Page de détail : affiche l'artisan demandé dans l'URL
// Exemple : artisan.html?id=amel-trabelsi
// - Les données viennent de data/artisans.json (fetch).
// - Sans JS (ou sans id), la page affiche le contenu HTML
//   par défaut : elle reste utilisable.
// - textContent (et non innerHTML) : pas de risque d'injection.
// ==========================================================

// On cherche dans tout le document : le fil d'Ariane est hors de l'article
function setText(name, value) {
  document.querySelectorAll(`[data-field="${name}"]`).forEach((element) => {
    element.textContent = value;
  });
}

function render(page, artisan) {
  document.title = `${artisan.nom} – ${artisan.metier} | Médina Vivante`;

  const fields = ["nom", "categorieLabel", "metier", "description", "histoire", "souk", "horaires", "atelier"];
  fields.forEach((name) => setText(name, artisan[name]));

  // Image : on met à jour la source WebP et l'image de secours
  const path = `assets/images/${artisan.image}`;
  const source = page.querySelector("[data-field='image-source']");
  const img = page.querySelector("[data-field='image']");
  source.srcset = `${path}-400.webp 400w, ${path}-800.webp 800w`;
  img.src = `${path}-800.jpg`;
  img.alt = artisan.alt;

  // Le bouton de réservation pré-sélectionne l'artisan
  const link = page.querySelector("[data-field='reservation']");
  link.href = `contact.html?artisan=${encodeURIComponent(artisan.id)}`;
}

// Met à jour un lien « précédent » ou « suivant »
function setNavLink(direction, artisan) {
  const link = document.querySelector(`[data-nav="${direction}"]`);
  link.href = `artisan.html?id=${encodeURIComponent(artisan.id)}`;
  link.querySelector(".artisan-nav__name").textContent = artisan.nom;
}

// Le modulo (%) fait une boucle : après le dernier artisan, on revient au premier
function renderNav(artisans, artisan) {
  const index = artisans.indexOf(artisan);
  const total = artisans.length;
  setNavLink("previous", artisans[(index - 1 + total) % total]);
  setNavLink("next", artisans[(index + 1) % total]);
}

// L'id demandé n'existe pas : on remplace la fiche par un message clair
function renderMissing(page) {
  document.title = "Artisan introuvable | Médina Vivante";
  setText("nom", "Artisan introuvable"); // met à jour le fil d'Ariane
  page.hidden = true;
  document.querySelector("[data-artisan-nav]").hidden = true;
  document.querySelector("[data-artisan-missing]").hidden = false;
}

export async function initArtisanDetail() {
  const page = document.querySelector("[data-artisan]");
  if (!page) return;

  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) return; // on garde le contenu par défaut

  try {
    const response = await fetch("data/artisans.json");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);

    const artisans = await response.json();
    const artisan = artisans.find((item) => item.id === id);

    if (!artisan) {
      renderMissing(page);
      return;
    }

    render(page, artisan);
    renderNav(artisans, artisan);
  } catch (error) {
    console.error("Impossible de charger les artisans :", error);
  }
}
