# Arbres Services Genève - Guide du site

Le site est pré-visuable : <a href="https://athos99.github.io/arbres-services-geneve/" target="_blank" rel="noopener noreferrer">https://athos99.github.io/arbres-services-geneve/</a>

Pour avoir le contenu du site au format zip : https://github.com/athos99/arbres-services-geneve/archive/refs/heads/main.zip

Site web vitrine de l'entreprise **Arbres Services Genève**, fondée par **Bendik Häusermann** et basée à **Vernier (GE)**.

- **URL :** `https://arbres-services-geneve.ch`
- **Langues :** Français (racine), Anglais (dossier `en/`), Allemand (dossier `de/`)
- **Hébergement :** 100 % statique (aucune base de données, aucun serveur spécifique, aucune compilation)
- **Contact :** Bendik Häusermann — Route de Peney 147, 1214 Vernier (GE) — +41 79 921 77 23 — bendik.hausermann@bluewin.ch

---

## 📁 Organisation des fichiers

```
arbres-services-geneve/
├── index.html              # Accueil (FR)
├── service.html            # Prestations détaillées (FR)
├── equipe.html             # Bendik & l'équipe (FR)
├── valeurs.html            # Approche & valeurs (FR)
├── urgence.html            # Urgences après intempéries (FR)
├── <commune>.html          # 20 pages locales (FR) : cologny.html, anieres.html, …
├── en/                     # Version anglaise (mêmes pages, noms EN)
├── de/                     # Version allemande (mêmes pages, noms DE)
├── css/
│   ├── style.css           # Design et mise en page (fichier principal)
│   ├── noel.css            # Animation de Noël (chargée automatiquement)
│   └── nouvel-an.css       # Animation du Nouvel An (chargée automatiquement)
├── js/
│   ├── main.js             # Menu mobile, hauteur d'en-tête, année auto, animations
│   ├── noel.js             # Animation de Noël (5–25 décembre)
│   └── nouvel-an.js        # Animation du Nouvel An (janvier et 26–31 décembre)
├── images/                 # Toutes les photos du site (+ images/noel/)
├── fonts/                  # Police de Noël (mountains-of-christmas)
├── favicon.ico / favicon.svg / favicon-*.png / apple-touch-icon.png
├── sitemap.xml             # Plan du site (SEO)
├── robots.txt              # Règles pour les moteurs de recherche
└── AGENTS.md               # Consignes techniques pour l'entretien du site
```

---

## 🗺️ Les pages du site

### Pages principales (5 par langue)

| Page | Français | Anglais | Allemand |
|---|---|---|---|
| Accueil et contact | `index.html` | `en/index.html` | `de/index.html` |
| Prestations | `service.html` | `en/service.html` | `de/service.html` |
| Équipe | `equipe.html` | `en/team.html` | `de/team.html` |
| Approche et valeurs | `valeurs.html` | `en/values.html` | `de/werte.html` |
| Urgences | `urgence.html` | `en/emergency.html` | `de/notfall.html` |

### Pages locales (20 communes × 3 langues)

Chaque commune desservie dispose d'une page locale dans les trois langues, sur le modèle de Cologny :
`anieres`, `bellevue`, `celigny`, `chene-bougeries`, `choulex`, `collex-bossy`, `collonge-bellerive`, `cologny`, `corsier`, `genthod`, `grand-saconnex`, `hermance`, `meyrin`, `pregny-chambesy`, `satigny`, `troinex`, `vandoeuvres`, `vernier`, `versoix`, `veyrier`.

- Fichiers français à la racine (`cologny.html`, `anieres.html`, …), traductions dans `en/` et `de/`.
- Pour en créer une nouvelle, suivez la skill `page-locale-arbres` (voir `AGENTS.md`).

---

## ✏️ Modifier un texte

1. Ouvrez le fichier `.html` de la page concernée avec un éditeur de texte simple (Bloc-notes, TextEdit, VS Code, etc.).
2. Repérez le texte que vous voulez changer. Il se trouve toujours entre des balises, par exemple :
   - Titre principal : `<h1>Mon titre</h1>`
   - Paragraphe : `<p>Mon texte...</p>`
   - Bouton : `<a href="..." class="btn ...">Texte du bouton</a>`
3. Modifiez uniquement le texte **à l'intérieur** des balises. Ne touchez pas aux symboles `<` et `>`.
4. Enregistrez le fichier.

### Exemples concrets

**Changer le titre de la page d'accueil :**
```html
<h1>Élagage technique, abattage délicat & soins aux arbres à Genève</h1>
```

**Changer un paragraphe :**
```html
<p>Spécialistes de l'élagage technique sur corde et nacelle...</p>
```

**Changer le texte d'un bouton :**
```html
<a href="service.html" class="btn btn-outline-white">Découvrir nos services</a>
```

---

## 🖼️ Remplacer une photo

1. Préparez votre nouvelle photo (format JPG recommandé, taille raisonnable : 1200×800 px maximum).
2. Renommez-la avec le **même nom** que l'ancienne photo (ex : `grimpeurs.jpeg`).
3. Copiez-la dans le dossier `images/`. Windows vous demandera si vous voulez remplacer le fichier existant : acceptez.
4. Actualisez votre navigateur : la nouvelle photo apparaît automatiquement sur toutes les pages qui l'utilisent.

### Où sont utilisées les photos ?

| Fichier image | Pages qui l'utilisent |
|---|---|
| `images/bendik.jpeg` | Accueil, Équipe |
| `images/grimpeurs.jpeg` | Accueil, Services |
| `images/realisation1.jpeg` | Accueil, Services, Valeurs |
| `images/realisation2.jpeg` | Accueil, Services |
| `images/taille.jpg` | Accueil |
| `images/transport3.jpeg` | Accueil, Services |
| `images/nacelle1.jpeg` | Services, Urgences |
| `images/equipe1.jpeg`, `equipe5.jpeg`, `arboriculteur1.jpeg` | Équipe |

> Les fichiers `footer-avant.png`, `footer-apres.png` et les images `WhatsApp Image …` ne sont pas utilisés : ne les employez pas sans vérifier leur rôle.

Si vous ne voulez pas remplacer une photo mais en **ajouter une nouvelle**, voir ci-dessous.

---

## 📸 Ajouter une photo

Le site n'a pas de galerie séparée. Les photos sont intégrées directement dans les pages HTML (accueil, services, équipe, urgences, pages locales).

### Étapes

1. **Déposez la photo** dans le dossier `images/` (ex : `mon-nouveau-chantier.jpeg`).
2. **Ouvrez un des fichiers `.html`** concernés (ex : `index.html`, `service.html`, `equipe.html`).
3. **Trouvez un bloc `<img>` existant** et copiez-le, par exemple :
   ```html
   <img src="images/grimpeurs.jpeg" alt="Deux arboristes-grimpeurs procédant à l'allègement du houppier" loading="lazy">
   ```
4. **Collez le bloc** à un endroit pertinent de la page.
5. **Modifiez les 2 éléments** :
   - `src="images/grimpeurs.jpeg"` → `src="images/mon-nouveau-chantier.jpeg"`
   - `alt="..."` → décrivez la photo en 1 phrase (ex : `alt="Abattage délicat d'un chêne près d'une maison"`)

### Règles pour les images
- **Pages FR** : `src="images/mon-image.jpeg"`
- **Pages EN et DE** : `src="../images/mon-image.jpeg"`

> **Important :** pour que la photo apparaisse aussi sur les versions anglaise et allemande, ajoutez le même bloc dans les fichiers `en/` et `de/` en changeant les chemins (`../images/...`) et les textes (`alt`) dans ces langues.

---

## 🔄 Mettre à jour les versions anglaise et allemande

Le site a 3 versions linguistiques :
- **FR** : fichiers à la racine (`index.html`, `service.html`, etc.)
- **EN** : fichiers dans le dossier `en/`
- **DE** : fichiers dans le dossier `de/`

Si vous modifiez un texte ou une photo sur la version française, pensez à faire la même modification sur les versions `en/` et `de/` pour garder le site cohérent.

**Règles simples pour les chemins des images :**
- Pages FR : `src="images/mon-image.jpeg"`
- Pages EN : `src="../images/mon-image.jpeg"`
- Pages DE : `src="../images/mon-image.jpeg"`

---

## ❄️ Animations saisonnières

- Du **5 au 25 décembre**, une animation de Noël (flocons et traîneau) apparaît automatiquement, avec un bouton « Arrêter / Réactiver ».
- En **janvier** et du **26 au 31 décembre**, une animation du Nouvel An apparaît, avec un bouton « Supprimer / Réactiver ».
- Ces animations sont chargées automatiquement par `js/main.js` sur toutes les pages : ne les appelez pas une seconde fois.
- La police et les images de Noël sont dans `fonts/mountains-of-christmas/` et `images/noel/`.

---

## ⚠️ Règles importantes

- **Ne modifiez pas** les fichiers `css/style.css` et `js/main.js` sauf si vous savez exactement ce que vous faites.
- **Ne supprimez pas** de balises `<`, `>`, `</`. Modifiez uniquement le texte entre les balises.
- **Conservez toujours** l'attribut `alt=""` sur chaque image : c'est la description lue par les lecteurs d'écran pour les personnes malvoyantes.
- **Utilisez des noms de fichiers simples** pour les images : pas d'espaces, pas d'accents, pas de caractères spéciaux. Exemple : `mon-chantier.jpeg` au lieu de `Mon Chantier été 2024.jpeg`.
- **Formats acceptés** : `.jpeg` (ou `.jpg`), `.png`, `.webp`. Le JPG est recommandé pour les photos.
- **Liens externes** : les liens vers un autre site (canton `ge.ch`, sites des communes) doivent s'ouvrir dans un nouvel onglet (`target="_blank"`), pour que l'utilisateur ne quitte pas le site.

---

## 🚀 Publier les modifications

Une fois vos modifications terminées :

1. **Testez localement** : lancez `python3 -m http.server 8000 --bind 127.0.0.1` à la racine, puis ouvrez `http://127.0.0.1:8000/` dans votre navigateur et vérifiez les pages modifiées dans les langues concernées.
2. **Envoyez les fichiers modifiés** sur votre hébergement web (FTP, SFTP, ou gestionnaire de fichiers de votre hébergeur).
3. **Déployez l'ensemble** du dossier `arbres-services-geneve/` à la racine de votre site (généralement le dossier `www` ou `public_html`).

Pour les consignes techniques détaillées (SEO, multilingue, accessibilité, vérifications), consultez `AGENTS.md`.