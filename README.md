# Médina Vivante

Site vitrine (projet d'intégration web) qui présente des artisans **fictifs** de la médina de Tunis et permet de réserver un atelier d'initiation.
Le site utilise uniquement HTML5, CSS3 et JavaScript natif (ES modules), sans framework ni backend.

## Lancer le projet

Les ES modules et `fetch()` **ne fonctionnent pas** en ouvrant le fichier par double-clic (`file://`).
Il faut passer par un petit serveur local :

- VS Code : extension **Live Server**, puis clic droit sur `index.html` › *Open with Live Server* ;
- ou dans un terminal : `python -m http.server`, puis ouvrir http://localhost:8000.

## Pages

| Page | Rôle | Points techniques |
|---|---|---|
| `index.html` | Accueil | bannière, atouts, cartes « à la une » (container query) |
| `artisans.html` | Liste (8 cartes) | grille auto-adaptative, filtre JS, `role="status"` |
| `artisan.html` | Détail | `?id=…` + `fetch` de `data/artisans.json`, 3 mises en page |
| `parcours.html` | Parcours de visite | frise (compteurs CSS), FAQ `<details>` sans JS |
| `contact.html` | Formulaire de réservation | validation accessible, `aria-invalid`, `aria-describedby` |

## Arborescence

```
medina-vivante/
├── index.html, artisans.html, artisan.html, parcours.html, contact.html
├── css/
│   ├── main.css            ← ordre des couches + imports
│   ├── base/               ← reset, tokens (2 niveaux), styles de base
│   ├── layout/             ← conteneur, sections, grilles de page
│   ├── components/         ← 1 fichier = 1 composant BEM
│   └── utilities.css
├── js/
│   ├── main.js             ← point d'entrée (type="module")
│   └── modules/            ← theme, menu, filter, form, artisan-detail
├── data/artisans.json      ← contenus de la page détail
└── assets/
    ├── images/             ← images 400w / 800w en WebP + JPG
    └── icons/              ← sprite SVG + favicon
```

## Choix techniques à savoir expliquer

**Couches `@layer`** : `reset, tokens, base, layout, components, utilities`. Une couche déclarée plus tard l'emporte, quelle que soit la spécificité des sélecteurs. Les utilitaires gagnent donc toujours sur les composants.

**Design tokens sur deux niveaux** (`css/base/tokens.css`) :
- niveau 1, les *primitifs* : valeurs brutes (`--terracotta-600`, `--size-lg`…) ;
- niveau 2, les *sémantiques* : rôle de la valeur (`--color-primary`, `--color-bg`…). Les composants n'utilisent que le niveau 2.

**Mode clair/sombre** : `light-dark()` et `color-scheme`. Sans JavaScript, le site suit le réglage du système. Le bouton ajoute `data-theme="dark"` ou `"light"` sur `<html>` et mémorise le choix dans `localStorage`.

**BEM et nesting natif** : le nesting CSS natif n'accepte **pas** `&__element`, qui est une syntaxe Sass. On imbrique donc la classe complète (`.card { .card__title { … } }`) et on utilise `&` pour les états (`&:hover`, `&[aria-pressed="true"]`) et les modificateurs (`&.button--outline`).

**Responsive mobile first** : points de rupture à `48em` (tablette) et `64em` (ordinateur). La page détail et le pied de page passent de 1 à 2 puis 3 colonnes. Les tailles de texte et les espacements sont fluides grâce à `clamp()`.

**Container query** (`css/components/card.css`) : chaque carte est un conteneur. Quand elle dispose d'au moins 32rem, l'image passe à gauche. Exemple visible sur l'accueil, où la 1re carte occupe toute la largeur.

**Fonctionnement sans JavaScript** : les cartes, la navigation, le contenu de la page détail et la FAQ sont dans le HTML. Le JS ne fait qu'**améliorer** la page. Les boutons Menu, Thème et Filtres portent l'attribut `hidden` et c'est le JS qui les affiche. La classe `.js` sur `<html>` (ajoutée par `main.js`) permet de replier le menu mobile seulement quand JS fonctionne.

**Accessibilité (WCAG 2.2 AA)** : lien d'évitement, `lang="fr"`, repères (`header`, `nav`, `main`, `footer`), `aria-current="page"`, focus visible très contrasté, cibles d'au moins 44 px, `aria-expanded` et touche Échap pour le menu, `aria-pressed` pour les filtres et le thème, messages d'erreur liés aux champs, `prefers-reduced-motion` respecté.

**Médias** : `<picture>` avec une source WebP en `srcset` et `sizes`, une image JPG de secours, `width` et `height` (pas de décalage de mise en page), `loading="lazy"` sauf pour l'image principale de l'accueil (`fetchpriority="high"`). Les icônes viennent d'un sprite SVG. Deux polices sont utilisées : Fraunces et Inter.

## À faire par le groupe

- [ ] Remplacer les images de `assets/images/` par de vraies photos libres de droits (Unsplash, Pexels, Wikimedia Commons), en gardant **les mêmes noms et tailles** (400 et 800 px de large, 1600 pour `hero`), et citer les sources.
- [ ] Vérifier chaque page avec le validateur W3C HTML et CSS, Axe DevTools, Lighthouse, et une navigation **au clavier uniquement**.
- [ ] Tester sur Chrome, Firefox et Safari (ou Edge).
- [ ] Ajouter vos propres modifications : couleurs, contenus, nouvelles micro-interactions…
- [ ] Documenter l'usage de l'IA dans le rapport dédié.

## Organisation Git conseillée

- `main` reste stable. Chaque fonctionnalité a sa propre branche : `feature/design-tokens`, `feature/page-artisans`, `feature/formulaire`, `feature/theme-sombre`…
- On fusionne dans `main` uniquement par **pull request**, relue par un autre membre.
- On fait des commits courts et explicites, par exemple `feat(filtre): annonce du nombre de résultats avec role=status`.

Exemple de répartition sur 4 membres :
1. design system (tokens, couches, boutons, badges) et page d'accueil ;
2. liste des artisans, cartes, container query et filtre ;
3. page détail, JSON et `fetch`, parcours et FAQ ;
4. formulaire, validation, menu mobile et thème sombre.
