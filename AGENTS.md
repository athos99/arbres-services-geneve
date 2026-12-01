# Arbres Services Genève

Site vitrine de l’entreprise d’arboriculture et de paysagisme de Bendik Häusermann, basée à Vernier et active dans les cantons de Genève et de Vaud. Le domaine canonique est `https://arbres-services-geneve.ch`. Le dépôt contient directement les fichiers servis en HTML, CSS et JavaScript natifs, sans compilation ni dépendances applicatives. Les fichiers servis font foi pour la structure et le comportement actuels du site.

## Activité et ton éditorial

- L’arboriculture est au cœur du site. Les cinq familles de prestations sont l’entretien et l’élagage sur corde ou en nacelle, la taille des fruitiers et des arbustes d’ornement, les abattages spéciaux et le dessouchage, le paysagisme et les aménagements naturels, ainsi que le transport jusqu’à 4 tonnes et le déneigement.
- Le site s’adresse aux particuliers, aux régies et entreprises ainsi qu’aux paysagistes professionnels. L’accueil présente l’équipe, les prestations et la zone d’intervention, puis mène au contact direct pour une information ou un devis. Les appels et e-mails utilisent les liens `tel:` et `mailto:` de la section `#contact` et des blocs communs.
- La page Urgences traite de la mise en sécurité après des intempéries, par exemple en cas d’arbre tombé ou de branche cassée suspendue. L’action principale est l’appel direct. Reprenez les engagements formulés dans la page française lorsque vous modifiez ce contenu.
- Adoptez un ton professionnel, humain et concret. Le slogan est « L’art de prendre soin de vos arbres ». Les textes mettent en avant la taille raisonnée, le respect de la biologie de l’arbre, la sécurité des chantiers, la valorisation locale des rémanents de coupe et la relation directe avec Bendik Häusermann.

## Plan des pages

| Page | Français (`fr-CH`) | Anglais (`en-CH`) | Allemand (`de-CH`) |
| --- | --- | --- | --- |
| Accueil et contact | `index.html` | `en/index.html` | `de/index.html` |
| Prestations | `service.html` | `en/service.html` | `de/service.html` |
| Équipe | `equipe.html` | `en/team.html` | `de/team.html` |
| Approche et valeurs | `valeurs.html` | `en/values.html` | `de/werte.html` |
| Urgences après des intempéries | `urgence.html` | `en/emergency.html` | `de/notfall.html` |

- `css/style.css` fournit les styles et les règles d’affichage sur mobile. Certaines pages complètent ces styles localement.
- `js/main.js` gère le menu mobile. Le bouton `.mobile-menu-toggle` contrôle `#primary-navigation` et son état est indiqué par `aria-expanded`. Les pages d’accueil actualisent aussi l’année du pied de page avec un script en ligne.
- `images/` contient les photos et les favicons se trouvent à la racine. Depuis `en/` et `de/`, les chemins vers les ressources partagées commencent par `../`.
- Les appels à l’action pour une demande ordinaire renvoient souvent à `#contact` sur l’accueil de la langue courante.
- Les pages françaises servent de référence éditoriale pour les traductions.

## Style graphique

- La palette s’inspire du végétal. Les fonds blanc cassé (`#FAFAF9`) et gris chaud clair (`#F5F5F4`) alternent avec des blocs vert forêt. L’en-tête et le pied de page sont anthracite (`#212121`). Le vert (`#2E7D32`) sert aux liens et aux accents, le brun (`#6D4C41`) à certains boutons de contact. Le rouge des boutons et du bandeau signale les urgences. Réutilisez les variables de `:root` dans `css/style.css`.
- La section d’ouverture `.hero` associe un grand titre vert foncé à la photo de chantier `images/realisation1.jpeg` sous un dégradé clair. La typographie repose sur des polices système sans empattement. `--font-heading` place Outfit en tête de sa liste, puis utilise les polices de secours car aucune police Outfit n’est chargée par le site.
- Les sections sont aérées dans un conteneur de 1 240 px maximum. Les cartes de prestations combinent des photos de terrain, des angles arrondis, des bordures fines et des ombres légères. Servez-vous des composants existants comme `.section`, `.section-tint`, `.grid-2`, `.grid-3`, `.service-card` et `.btn`. Les grilles à deux ou trois colonnes passent à une colonne à 768 px et moins, où la navigation devient un menu dépliant.
- Privilégiez les photos du fondateur, de l’équipe, des chantiers et du matériel présentes dans `images/`. Vérifiez que le recadrage avec `object-fit: cover` laisse visibles les éléments importants. Préservez les états de focus, le lien d’évitement et le comportement prévu pour `prefers-reduced-motion`.

## Modifier le site

- Consultez les pages équivalentes dans les trois langues avant d’éditer un contenu partagé. Répercutez les changements de fond dans ces versions et adaptez la formulation à chaque langue. Employez le français de Suisse romande, l’anglais britannique et l’allemand de Suisse, qui utilise `ss`.
- Préservez les noms propres, les coordonnées, les engagements et les caractéristiques des prestations. Vérifiez leurs occurrences dans le texte, les liens `tel:` et `mailto:`, les titres, les métadonnées et les blocs JSON-LD concernés.
- Les en-têtes, pieds de page, sélecteurs de langue et bandeaux d’urgence sont écrits dans chaque fichier. Lors d’un changement commun, vérifiez toutes leurs copies ainsi que `aria-current="page"` sur les liens de la page active.
- Gardez les URL et ancres stables. Les pages d’accueil pointent vers `#elagage`, `#fruitiers`, `#abattage`, `#paysagisme` et `#transport` sur leur page Prestations, et vers `#collaborateurs` sur leur page Équipe. Les trois pages d’accueil ont des URL canoniques terminées par `/`.
- Pour une modification d’URL ou de langue, vérifiez ensemble les liens de navigation, la balise canonique, les liens réciproques `hreflang`, les métadonnées de partage, le JSON-LD et `sitemap.xml`. `x-default` pointe vers la page française équivalente. Les codes HTML et `hreflang` sont du type `fr-CH`, tandis qu’Open Graph emploie `fr_CH`. `robots.txt` référence le sitemap de production.
- Conservez `<!DOCTYPE html>`, l’encodage UTF-8 et la structure des titres. Rédigez les textes alternatifs et libellés d’accessibilité dans la langue de la page. Gardez les liens relatifs utilisables lorsque le site est servi dans un sous-dossier.
- Pour toute tâche dépendant d’une bibliothèque, d’un framework, d’un SDK ou d’une API externe, consultez sa documentation avec le serveur MCP Context7. Privilégiez la version du projet et utilisez la documentation officielle correspondante si Context7 est indisponible ou ne couvre pas cette version.

## Vérifier une modification

1. Lancez `python3 -m http.server 8000 --bind 127.0.0.1` à la racine et ouvrez `http://127.0.0.1:8000/`. Consultez les pages modifiées dans les langues concernées.
2. Vérifiez les images, les liens internes, les ancres et les sélecteurs de langue. Pour un changement de navigation, testez aussi le menu mobile au clavier et le retour du focus à la fermeture avec Échap.
3. Pour un changement de balisage, vérifiez les pages avec un validateur HTML. Contrôlez les identifiants uniques, les cibles des attributs ARIA et le JSON-LD. Vérifiez aussi la cohérence du sitemap si les URL ou les métadonnées de langue changent.
4. Lancez `git diff --check` et relisez le diff avant de livrer.
