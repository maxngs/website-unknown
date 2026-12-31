# Gabarit « Fiche de poste [métier] »

La requête « fiche de poste » dépasse 10 000 recherches par mois avec une difficulté facile, et chaque métier a sa variante (« fiche de poste commercial », « fiche de poste assistant rh »…). Une page par métier couvre 3 intentions : la fiche de poste, « recruter un [métier] » et les questions d'entretien.

## Emplacement

- Fichier : `content/mag/entreprises/fiche-de-poste-<metier>.mdx`.
- URL publique : `/fr/recruter/<metier>` (créée automatiquement à partir du fichier). Dans le contenu, un lien vers une fiche s'écrit `/recruter/<metier>`.
- Le modèle à copier (bloc de code) sert aussi au fichier .docx proposé sur la page : garder la forme « Champ : valeur », puis des listes.

## Frontmatter

Comme le gabarit d'article, avec :
- `title`: « Fiche de poste [métier] : modèle, missions et questions d'entretien » (raccourcir si > 60 caractères)
- `targetQuery`: « fiche de poste [métier] »
- `authorSlug`: « stephanie-nogues »
- `tags`: ["Fiche de poste", "Recruter un [métier]", "Recrutement PME"]

## Structure

1. **Réponse directe** (40 à 60 mots) : ce que fait ce métier et ce qu'une PME doit chercher au-delà du CV.
2. `## Modèle de fiche de poste [métier]` : un modèle prêt à copier, en bloc de code ou en tableau : intitulé, rattachement, missions principales (5 à 8), compétences techniques, soft skills clés, conditions (contrat, lieu, rémunération indicative sourcée).
3. `## Quelles missions confier à un(e) [métier] en PME ?`
4. `## Quelles compétences et soft skills rechercher ?` : distinguer clairement les qualifications légalement requises (diplôme, habilitation) des critères de compatibilité.
5. `## Combien gagne un(e) [métier] ?` : uniquement avec une source datée (Apec, INSEE, France Travail, convention collective). Sinon, omettre la section.
6. `## 10 questions d'entretien pour recruter un(e) [métier]` : tableau question / ce qu'elle révèle.
7. `## Ce que le CV ne dit pas d'un(e) [métier]` : 3 choses observables qu'un CV ne montre pas. Encadré « Ce que fait Hiry » (2 à 3 phrases, lien `/`).
8. `## Le métier en chiffres` : données BMO 2026 de France Travail avec lien. Attention à la formulation : 43,8 % des **projets de recrutement** sont jugés difficiles (pas « des entreprises »).
9. `## Sources`.
10. CTA : « Réserver une démo de 30 min ».

## Liste de départ (ordre de production)

Priorité 1 (T1 2027) : commercial (technico-commercial), assistant administratif, assistant RH, comptable, technicien de maintenance, magasinier, développeur web, chargé de communication, assistante de direction, office manager.
Priorité 2 : chaudronnier, mécanicien automobile, vendeur, préparateur de commandes, cuisinier, serveur, employé polyvalent de restauration, agent d'entretien, conducteur routier, secrétaire.
Priorité 3 : jusqu'à 100 métiers, à partir de l'outil « Créez votre requête » de BMO (statistiques.francetravail.org/bmo) et des requêtes « fiche de poste [métier] » qui dépassent 100 recherches par mois.

## Règles ajoutées le 24 décembre 2026

- Rattachement : « Direction » ou « Direction commerciale », jamais « Dirigeant ».
- Fiche ROME : lier la page de France Travail (francetravail.fr ou francetravail.org), pas une copie publiée par un tiers.
- Encadré « Ce que fait Hiry » : reprendre la formulation de référence du socle (échange unique, 12 dimensions).

## Format lu par le site (ajouté le 31 décembre 2026)

La page est construite à partir du texte de la fiche. `npm test` contrôle ce format sur chaque fiche : il doit passer avant toute livraison.

- Modèle à copier : une ligne par champ ou par puce, jamais de retour à la ligne au milieu d'un texte.
- Rubriques obligatoires, écrites ainsi : Intitulé, Rattachement, Missions principales, Compétences techniques, Soft skills clés, Conditions.
- « 10 questions d'entretien » : un tableau de 10 lignes exactement.
- « Ce que le CV ne dit pas » : une liste de 3 points exactement.
- « Le métier en chiffres » : garder la tournure « 2,28 millions de projets de recrutement en 2026, tous métiers confondus, et 43,8 % de ces projets sont jugés difficiles ».
