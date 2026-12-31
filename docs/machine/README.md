# La machine à contenu de Hiry

Ce dossier est la source de vérité commune à tout ce qui produit du contenu pour hiry.fr : les tâches planifiées, le projet Claude et Claude Code. Quand un message, une règle ou un fait change, on le change ici, une seule fois.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| socle-et-discours.md | Définition officielle, messages, règles de discours, terminologie, chiffres autorisés |
| faits-produit.md | Fiche de faits datée (prix, délai, hébergement…) ; les crochets sont à compléter |
| gabarit-article.md | Contrat de frontmatter et structure d'un article SEO + GEO |
| gabarit-fiche-de-poste.md | Structure des pages « Fiche de poste [métier] » |
| backlog.md | Ce que la machine produit, dans l'ordre ; statut de chaque contenu |
| sources-fiables.md | Sources primaires à utiliser, sources à éviter |
| geo-prompts.md | Les 40 prompts du suivi mensuel de visibilité dans les IA |
| prompts-automatisations.md | Les prompts des 5 tâches planifiées |
| instructions-projet-claude.md | Les instructions à coller dans le projet Claude |

## Le rythme

| Jour | Tâche | Résultat |
| --- | --- | --- |
| Lundi | Veille et backlog | 5 sujets proposés (PR) |
| Mardi et jeudi | Article du Mag | 1 article par jour (PR) |
| Mercredi et vendredi | Fiche de poste [métier] | 1 page par jour (PR) |
| 1er lundi du mois | Rafraîchissement | 2 articles mis à jour (PR) |
| 1er du mois | Suivi GEO | Rapport mensuel (PR) |

## Valider une Pull Request (10 minutes)

1. Ouvrir l'aperçu Vercel de la PR.
2. Lire la section « À vérifier par un humain » de la description.
3. Vérifier l'angle et 2 ou 3 chiffres au hasard (le lien de source doit porter le chiffre).
4. Valider les PR au fil de l'eau : tant qu'une PR n'est pas mergée, le backlog de main n'est pas à jour.
5. Corriger directement dans GitHub si besoin, puis merger. Le site se redéploie seul.
6. Passer la ligne du backlog en « Publié ». En cas de conflit sur `backlog.md`, garder les 2 côtés : une ligne « En PR » ou « Publié » ne revient jamais à « À faire », sinon la machine réécrit le contenu.

Une PR qui ne convient pas : la fermer avec un commentaire qui dit pourquoi, et ajuster la règle dans socle-et-discours.md ou le gabarit pour que l'erreur ne revienne pas.

## Adresses du site

| Contenu | Fichier | Adresse publique |
| --- | --- | --- |
| Article | content/mag/<silo>/<slug>.mdx | /fr/mag/<silo>/<slug> |
| Fiche de poste | content/mag/entreprises/fiche-de-poste-<metier>.mdx | /fr/recruter/<metier> |
| Terme | content/glossaire/<slug>.mdx | /fr/glossaire/<slug> |

Le plan du site, le flux RSS (`/mag/feed.xml`) et `/llms.txt` se mettent à jour seuls à chaque publication. `scripts/check-content-links.mjs` connaît toutes les pages du site.

Si le texte d'une page fixe change (tarifs, fonctionnalités…) : mettre à jour sa date dans `lib/site/pages.ts`, puis relancer `scripts/gen-markdown.mjs`, qui réécrit sa version Markdown pour les IA.
