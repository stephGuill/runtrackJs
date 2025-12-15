# Maquette Bootstrap Responsive

Page d'exemple construite avec **Bootstrap 5.3** et **jQuery** pour illustrer:
- Grille responsive
- Composants (Navbar, Offcanvas, Carousel, Cards, Accordion, Formulaires)
- Mode sombre personnalisable
- Interactions jQuery (smooth scroll, validation, bouton retour haut, transition thème)

## Structure
```
bootstrap/
  index.html
  assets/
    css/styles.css
    js/scripts.js
```

## Utilisation sous WAMP
1. Placer ce dossier dans `c:\wamp64\www\bootstrap` (déjà fait si vous voyez ce fichier).
2. Démarrer Apache dans WAMP.
3. Accéder à `http://localhost/bootstrap/`.

## Personnalisation
- Remplacer les images du carousel (`https://picsum.photos/...`).
- Modifier couleurs dans `:root` de `assets/css/styles.css`.
- Ajuster sections (features, pricing, FAQ, contact) dans `index.html`.

## Scripts
- `scripts.js` contient logique jQuery: validation formulaires, smooth scroll, thème.
- LocalStorage retient le thème choisi.

## Thème sombre
Utilise l'attribut `data-bs-theme` sur `<html>` pour basculer entre `light` et `dark`.

## Points à adapter
Fournissez la maquette graphique finale (si différente) pour ajuster:
- Palette de couleurs spécifique
- Ordre / contenu des sections
- Polices (intégration Google Fonts si besoin)

## Licence
Usage pédagogique / démonstration.
