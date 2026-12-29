# Portfolio personnel — Sami Ben Ameur

Site web personnel de Sami Ben Ameur, étudiant en 1ère année du cycle ingénieur en Génie Informatique à l'Institut International de Technologie (IIT) – NAU, Sfax — année universitaire 2026-2027.

- **Technologies** : HTML5, CSS3 et JavaScript natif (aucun framework, aucune bibliothèque, aucun serveur).
- **10 pages** reliées par un menu commun et une seule feuille de style.
- **Hébergement** : site statique, compatible GitHub Pages (chemins relatifs).

## Arborescence

```
portfolio-sami/
├── index.html            Accueil : présentation, biographie, objectif, contenu du site
├── parcours.html         Parcours académique (frise + tableau récapitulatif)
├── competences.html      Compétences informatiques, langues, compétences humaines
├── experiences.html      Stages (PFE et EDI Solutions)
├── manifestations.html   Vie associative (clubs) et responsabilités
├── projets.html          Matières, projets réalisés, vidéo de démonstration
├── passions.html         Passions, sport et qualités
├── quiz.html             Quiz de 12 questions sur la programmation web
├── temoignage.html       Témoignage sur l'IIT
├── contact.html          Formulaire de contact (mailto:)
├── css/
│   └── style.css         Feuille de style unique (13 parties commentées)
├── js/
│   ├── main.js           Menu mobile, images de remplacement, formulaire de contact
│   └── quiz.js           Questions, correction, note /12, pourcentage, recommencer
└── assets/
    ├── icons/            favicon.svg
    ├── images/           avatar, image « photo à ajouter » et dossiers de photos
    │   ├── parcours/
    │   ├── evenements/
    │   └── passions/
    └── videos/           Vidéo de démonstration (MP4), affiche, sous-titres (VTT)
```

## Ouvrir le site

Double-cliquer sur `index.html` (Chrome, Edge ou Firefox).

## Ajouter les photos

Tant qu'une photo n'existe pas, le site affiche automatiquement l'image « Photo à ajouter ». Il suffit de copier les photos avec **exactement** ces noms :

| Photo | Emplacement |
|---|---|
| Photo de profil | `assets/images/profil.png` |
| Diplôme cycle ingénieur | `assets/images/parcours/ingenieur.jpg` |
| Licence | `assets/images/parcours/licence.jpg` |
| Baccalauréat | `assets/images/parcours/baccalaureat.jpg` |
| Club Python (IIT) | `assets/images/evenements/club-python.jpg` |
| Club Interact | `assets/images/evenements/club-interact.jpg` |
| Lions Club International | `assets/images/evenements/lions-club.jpg` |
| Photographie | `assets/images/passions/photographie.jpg` |
| Vidéo et montage | `assets/images/passions/video-montage.jpg` |
| Musculation / fitness | `assets/images/passions/musculation.jpg` |

## Informations à compléter

Les champs marqués « à compléter » sur le site correspondent à des informations absentes des données :

- Baccalauréat : établissement et ville.
- Stage PFE : entreprise et lieu.
- Stage EDI Solutions : lieu et durée.
- Matières de l'année (seule « Programmation web » est indiquée).
- Exemples pour 4 qualités (page Passions).
- Témoignage : texte proposé à partir du parcours, à relire et personnaliser.

## Mise en ligne sur GitHub Pages

```bash
cd portfolio-sami
git init
git add .
git commit -m "Portfolio Sami Ben Ameur"
git branch -M main
git remote add origin https://github.com/<votre-compte>/portfolio-sami.git
git push -u origin main
```

Puis sur GitHub : **Settings → Pages → Source : Deploy from a branch → Branch : `main`, dossier `/ (root)` → Save**.
Le site sera disponible à l'adresse `https://<votre-compte>.github.io/portfolio-sami/`.

## Points techniques

- **Balises sémantiques** : `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`/`figcaption`, `blockquote`/`cite`, `fieldset`/`legend`, `dl`.
- **Contenus variés** : tableaux (`caption`, `thead`, `th scope`), listes `ul`/`ol`/`dl`, images, liens, vidéo avec sous-titres.
- **CSS** : variables, Flexbox, Grid, compteur CSS (numérotation du quiz), pseudo-éléments (frise), transitions, Media Queries (900 px et 640 px).
- **JavaScript** : `addEventListener` (aucun `onclick` dans le HTML), manipulation du DOM, tableau d'objets pour le quiz, conditions, boucles, validation de formulaire.
