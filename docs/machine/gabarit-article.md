# Gabarit d'article du Mag (SEO + GEO)

## Emplacement et nom de fichier

- `content/mag/<silo>/<slug>.mdx`, silo parmi `entreprises`, `candidats`, `etudes` (le silo `ecoles` est supprimé).
- Slug en minuscules, sans accents, mots séparés par des tirets, **sans année** (on met à jour l'article, pas l'URL).
- URL publique : `/fr/mag/<silo>/<slug>`. Dans le contenu, les liens internes s'écrivent sans `/fr` : `/mag/entreprises/mon-article`, `/glossaire/soft-skills`, `/entreprises`, `/entreprises/demo`, `/candidats`. Ces adresses restent valables jusqu'à la mise en ligne de la refonte ; les redirections 301 prennent ensuite le relais (`/entreprises` vers la home, `/entreprises/demo` vers `/demo`).

## Frontmatter (contrat avec le site)

```yaml
---
title: "Titre de 60 caractères maximum, mot-clé en tête"
description: "Meta description de 155 caractères maximum, qui contient la réponse."
date: "2027-01-05"            # date de publication, ISO
updated: "2027-01-05"         # date de dernière vraie modification (champ à brancher dans lib/blog.ts)
author: "Maxime Noguès"       # ou "Stéphanie Noguès"
authorSlug: "maxime-nogues"   # obligatoire : sert à afficher la photo, le rôle et le LinkedIn ; il n'y a pas de page auteur dans la refonte
tags: ["Recrutement PME", "Fiche de poste"]
image: "/og-mag-entreprises.png"   # ou /og-mag-candidats.png
published: true
targetQuery: "requête principale visée"
tldr:                          # encadré « L'essentiel » de la refonte, 3 points
  - "Premier point à retenir."
  - "Deuxième point."
  - "Troisième point."
relatedProduct: "profil-360-hiron"   # page fonctionnalité liée
faq:
  - question: "Question réellement posée ?"
    answer: "Réponse autonome de 2 à 4 phrases."
---
```

Choix de l'auteur : Maxime Noguès pour le produit, l'IA, la conformité, la tech et les candidats ; Stéphanie Noguès pour les process RH, les PME, les écoles et l'alternance côté entreprises.

## Structure du corps

1. **Réponse directe** (40 à 60 mots) juste en haut, en gras, autonome, citable telle quelle par une IA.
2. **4 à 7 sections `##` formulées en questions.** Chaque section s'ouvre par une phrase qui répond seule.
3. **Au moins un tableau** (comparaison, étapes, critères, chiffres).
4. **Chaque chiffre avec sa source en lien et sa date** : `selon l'enquête [BMO 2026 de France Travail](https://...)`. Aucun chiffre sans source.
5. **Encadré « Ce que fait Hiry »** en 2 ou 3 phrases factuelles, vers le milieu ou la fin, avec un lien vers `/entreprises` (ou `/candidats`). Il reprend le socle sans promesse chiffrée nouvelle.
6. **3 à 5 liens internes** : la page pilier du silo, 1 page produit, 2 articles ou termes du glossaire existants. Vérifier chaque lien avec `node scripts/check-content-links.mjs`.
7. **Section `## Sources`** en fin d'article : liste des pages consultées, avec leur date de consultation.
8. **FAQ** : 4 à 6 questions dans le frontmatter (pas de FAQ en double dans le corps).
9. **CTA final** adapté : entreprises → « Réserver une démo de 30 min » (`/entreprises/demo`) ; candidats → « Créer votre profil » (`/candidats`).

## Longueurs

- Article : 1 200 à 2 000 mots.
- Pilier : 2 500 à 4 000 mots.
- Page « Fiche de poste [métier] » : 900 à 1 500 mots (voir gabarit-fiche-de-poste.md).

## Checklist avant Pull Request

- [ ] Toutes les règles de `socle-et-discours.md` respectées (relire la section 3 point par point).
- [ ] Aucun chiffre interdit ; chaque chiffre sourcé en lien.
- [ ] Vouvoiement partout, silo candidats compris. Rédaction inclusive (jamais « le dirigeant »).
- [ ] Aucun terme interdit : agent, algorithme Hiron, test, Jung, Big Five, hébergé en France, Zéro friction, pour en échanger, tiret cadratin, nom de client, 11 dimensions, « avant de postuler » seul.
- [ ] `node scripts/check-discours.mjs <fichier>` passe.
- [ ] Aucune Pull Request ouverte ne traite déjà ce sujet (`gh api 'repos/maxngs/website-unknown/pulls?state=open'`).
- [ ] Le slug n'existe pas déjà, et aucun article existant ne vise le même `targetQuery` (pas de cannibalisation : chercher dans `content/mag`).
- [ ] `node scripts/check-content-links.mjs` passe.
- [ ] Title ≤ 60 caractères, description ≤ 155 caractères.
