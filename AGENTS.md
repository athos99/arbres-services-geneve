# Arbres Services Genève

Site vitrine de l’entreprise d’arboriculture et de paysagisme de Bendik Häusermann, basée à Vernier et active dans les cantons de Genève et de Vaud. Le domaine canonique est `https://arbres-services-geneve.ch`. Le dépôt contient directement les fichiers servis (HTML, CSS, JavaScript natifs), sans compilation ni dépendances applicatives. Les fichiers servis font foi pour la structure et le comportement actuels du site.

## Activité et ton éditorial

- L’arboriculture est au cœur du site. Les cinq familles de prestations sont l’entretien et l’élagage sur corde ou en nacelle, la taille des fruitiers et des arbustes d’ornement, les abattages spéciaux et le dessouchage, le paysagisme et les aménagements naturels, ainsi que le transport jusqu’à 4 tonnes et le déneigement.
- Le site s’adresse aux particuliers, aux régies et entreprises ainsi qu’aux paysagistes professionnels. L’accueil présente l’équipe, les prestations et la zone d’intervention, puis mène au contact direct pour une information ou un devis. Les appels et e-mails utilisent les liens `tel:` et `mailto:` de la section `#contact` et des blocs communs.
- La page Urgences traite de la mise en sécurité après des intempéries, par exemple en cas d’arbre tombé ou de branche cassée suspendue. L’action principale est l’appel direct. Reprenez les engagements formulés dans la page française lorsque vous modifiez ce contenu.
- Adoptez un ton professionnel, humain et concret. Le slogan est « L’art de prendre soin de vos arbres ». Les textes mettent en avant la taille raisonnée, le respect de la biologie de l’arbre, la sécurité des chantiers, la valorisation locale des rémanents de coupe et la relation directe avec Bendik Häusermann.
- Respectez l’orthographe et la grammaire de chaque langue : français de Suisse romande, anglais britannique, allemand de Suisse (utilisez `ss`, jamais `ß`). Les noms propres (Bendik Häusermann, Arbres Services Genève, École de Lullier, communes, partenaires Titouan Dechamboux / Alexandre Dunand) ne se traduisent pas et ne prennent pas d’accent inventé.

## Plan des pages

| Page | Français (`fr-CH`) | Anglais (`en-CH`) | Allemand (`de-CH`) |
| --- | --- | --- | --- |
| Accueil et contact | `index.html` | `en/index.html` | `de/index.html` |
| Prestations | `service.html` | `en/service.html` | `de/service.html` |
| Équipe | `equipe.html` | `en/team.html` | `de/team.html` |
| Approche et valeurs | `valeurs.html` | `en/values.html` | `de/werte.html` |
| Urgences après des intempéries | `urgence.html` | `en/emergency.html` | `de/notfall.html` |

### Pages locales (20 communes × 3 langues)

Chaque commune dispose d’une page locale dans les trois langues, sur le même modèle que Cologny (page de référence) :

`anieres`, `bellevue`, `celigny`, `chene-bougeries`, `choulex`, `collex-bossy`, `collonge-bellerive`, `cologny`, `corsier`, `genthod`, `grand-saconnex`, `hermance`, `meyrin`, `pregny-chambesy`, `satigny`, `troinex`, `vandoeuvres`, `vernier`, `versoix`, `veyrier`.

- Fichiers à la racine pour le français (`cologny.html`, `anieres.html`, …), dans `en/` et `de/` pour les traductions (`en/cologny.html`, `de/cologny.html`, …).
- Structure identique d’une page à l’autre : `head` SEO complet (title, description, canonical, `hreflang` réciproques dont `x-default` vers le français, Open Graph, Twitter, favicons, JSON-LD `WebPage` + `Service`), `topbar` avec sélecteur de langue, `header` de navigation, `main` (hero, 3 cartes de prestations, section pratique avec liens officiels canton/commune, carte fondateur, section `#contact`), bandeau d’urgence, `footer` à 4 colonnes.
- Seuls changent : le nom de la commune, l’URL canonique et les liens `hreflang`, le bloc JSON-LD (`areaServed`, `@id`, `url`), les textes uniques de hero/pratique, les liens externes vers la commune et le `mailto:` prérempli.
- Pour créer une nouvelle page locale, utilisez la skill `page-locale-arbres` (modèle trilingue de Cologny). Ne dupliquez pas une page existante sans adapter les sept points ci-dessus.

## Ressources partagées et chemins

- `css/style.css` fournit les styles et les règles d’affichage mobile. `css/noel.css` et `css/nouvel-an.css` sont chargés dynamiquement par les scripts saisonniers (voir plus bas), pas liés dans le `head`.
- `js/main.js` gère le menu mobile (`.mobile-menu-toggle` contrôle `#primary-navigation`, état via `aria-expanded`), suit la hauteur d’en-tête (`--site-header-height`) et charge automatiquement `js/noel.js` et `js/nouvel-an.js`.
- `images/` contient les photos ; `images/noel/nuit-galop.webp` sert à l’animation de Noël. Les favicons sont à la racine. `fonts/mountains-of-christmas/` contient la police de Noël (avec sa licence).
- Depuis `en/` et `de/`, les chemins vers les ressources partagées commencent par `../`.
- Les appels à l’action pour une demande ordinaire renvoient souvent à `#contact` sur l’accueil de la langue courante.
- Les pages françaises servent de référence éditoriale pour les traductions.
- `footer-avant.png` et `footer-apres.png` sont présents mais non référencés : ne les utilisez pas sans vérifier leur rôle.

## Animations saisonnières

- `js/noel.js` affiche une animation de Noël du 5 au 25 décembre (fuseau `Europe/Zurich`), avec flocons et traîneau, et un bouton « Arrêter / Réactiver » mémorisé 6 h (cookie `asg_noel_paused` + `localStorage`).
- `js/nouvel-an.js` affiche l’animation du Nouvel An en janvier et du 26 au 31 décembre (chiffres suspendus à l’arbre, passage `A → B`), avec commandes « Supprimer / Réactiver » et respect de `prefers-reduced-motion` (bouton image fixe).
- Les deux scripts injectent leur propre feuille de style et s’adaptent à la langue via `document.documentElement.lang`. Ils sont chargés par `main.js` sur toutes les pages ; ne les appelez pas une seconde fois.
- `noel.js` prévoit une page de prévisualisation `noel.html` (classe `noel-preview`) qui n’existe pas dans le dépôt : sans effet tant que le fichier n’est pas créé.

## Style graphique

- La palette s’inspire du végétal. Les fonds blanc cassé (`#FAFAF9`) et gris chaud clair (`#F5F5F4`) alternent avec des blocs vert forêt. L’en-tête et le pied de page sont anthracite (`#212121`). Le vert (`#2E7D32`) sert aux liens et aux accents, le brun (`#6D4C41`) à certains boutons de contact. Le rouge des boutons et du bandeau signale les urgences. Réutilisez les variables de `:root` dans `css/style.css`.
- La section d’ouverture `.hero` associe un grand titre vert foncé à la photo de chantier `images/realisation1.jpeg` sous un dégradé clair. La typographie repose sur des polices système sans empattement. `--font-heading` place Outfit en tête de sa liste, puis utilise les polices de secours car aucune police Outfit n’est chargée par le site.
- Les sections sont aérées dans un conteneur de 1 240 px maximum. Les cartes de prestations combinent des photos de terrain, des angles arrondis, des bordures fines et des ombres légères. Servez-vous des composants existants comme `.section`, `.section-tint`, `.grid-2`, `.grid-3`, `.service-card`, `.value-card`, `.target-card`, `.founder-card`, `.zone-box` et `.btn`. Les grilles à deux ou trois colonnes passent à une colonne à 768 px et moins, où la navigation devient un menu dépliant.
- Privilégiez les photos du fondateur, de l’équipe, des chantiers et du matériel présentes dans `images/`. Vérifiez que le recadrage avec `object-fit: cover` laisse visibles les éléments importants. Préservez les états de focus, le lien d’évitement et le comportement prévu pour `prefers-reduced-motion`.
- Les en-têtes varient légèrement : les pages principales utilisent un logo emoji 🌳, les pages locales un `<img src="favicon.svg" class="logo-icon">`. Conservez la variante de la page lors d’une retouche.

## Modifier le site

- Consultez les pages équivalentes dans les trois langues avant d’éditer un contenu partagé. Répercutez les changements de fond dans ces versions et adaptez la formulation à chaque langue (français de Suisse romande, anglais britannique, allemand de Suisse avec `ss`).
- Préservez les noms propres, les coordonnées, les engagements et les caractéristiques des prestations. Vérifiez leurs occurrences dans le texte, les liens `tel:` et `mailto:`, les titres, les métadonnées et les blocs JSON-LD concernés.
- Les en-têtes, pieds de page, sélecteurs de langue et bandeaux d’urgence sont écrits dans chaque fichier. Lors d’un changement commun, vérifiez toutes leurs copies ainsi que `aria-current="page"` sur les liens de la page active.
- Les liens vers un domaine externe (autre que `arbres-services-geneve.ch`), par exemple `ge.ch` ou les sites des communes, doivent s’ouvrir dans un nouvel onglet (`target="_blank"` avec `rel="noopener noreferrer"`) afin que l’utilisateur ne quitte pas le site. Les pages locales actuelles ne respectent pas encore cette règle : appliquez-la lors de leur création ou de leur retouche.
- Gardez les URL et ancres stables. Les pages d’accueil pointent vers `#elagage`, `#fruitiers`, `#abattage`, `#paysagisme` et `#transport` sur leur page Prestations, et vers `#collaborateurs` sur leur page Équipe. Les trois pages d’accueil ont des URL canoniques terminées par `/`.
- Pour une modification d’URL ou de langue, vérifiez ensemble les liens de navigation, la balise canonique, les liens réciproques `hreflang`, les métadonnées de partage, le JSON-LD et `sitemap.xml`. `x-default` pointe vers la page française équivalente. Les codes HTML et `hreflang` sont du type `fr-CH`, tandis qu’Open Graph emploie `fr_CH`. `robots.txt` référence le sitemap de production.
- Conservez `<!DOCTYPE html>`, l’encodage UTF-8 et la structure des titres (un seul `<h1>` par page). Rédigez les textes alternatifs et libellés d’accessibilité dans la langue de la page. Gardez les liens relatifs utilisables lorsque le site est servi dans un sous-dossier.
- Attention aux tracés SVG copiés d’une langue à l’autre : un seul caractère manquant (ex. `L.82` au lieu de `L1.82`) déforme l’icône sans erreur de validation. Recopiez les `d="…"` à l’identique.
- Pour toute tâche dépendant d’une bibliothèque, d’un framework, d’un SDK ou d’une API externe, consultez sa documentation avec le serveur MCP Context7. Privilégiez la version du projet et utilisez la documentation officielle correspondante si Context7 est indisponible ou ne couvre pas cette version.

## Vérifier une modification

1. Lancez `python3 -m http.server 8000 --bind 127.0.0.1` à la racine et ouvrez `http://127.0.0.1:8000/`. Consultez les pages modifiées dans les langues concernées.
2. Vérifiez les images, les liens internes, les ancres et les sélecteurs de langue. Pour un changement de navigation, testez aussi le menu mobile au clavier et le retour du focus à la fermeture avec Échap.
3. Pour un changement de balisage, vérifiez les pages avec un validateur HTML. Contrôlez les identifiants uniques, les cibles des attributs ARIA, les `alt` et le JSON-LD. Vérifiez aussi la cohérence du sitemap si les URL ou les métadonnées de langue changent.
4. Relisez l’orthographe et la grammaire dans chaque langue modifiée (les noms propres et communes ne sont pas des fautes). Un correcteur comme LanguageTool convient pour un second passage.
5. Lancez `git diff --check` et relisez le diff avant de livrer.