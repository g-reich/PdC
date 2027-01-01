# PlanClasse (PdC)

**PlanClasse** est une application web gratuite qui réunit dans un seul outil le quotidien d'un professeur : emploi du temps, plans de classe, préparation des séances, suivi des élèves, évaluations et bilans.

Elle s'utilise dans un navigateur, sur ordinateur, tablette ou téléphone, sans inscription. Les données restent sur votre appareil.

**👉 Ouvrir PlanClasse**, à l'une de ces deux adresses :

- **[La Forge](https://planclass.forge.apps.education.fr/PdC/)**, la plateforme de l'Éducation nationale (« planclass » s'écrit sans e)
- **[GitHub](https://planclasse.github.io/PdC/)**

C'est la même application, mais vos données ne passent pas seules d'une adresse à l'autre : choisissez-en une et gardez-la.

![Écran d'accueil de PlanClasse](docs/captures/accueil.webp)

*Les captures de cette page viennent du mode démo : les classes et les élèves sont fictifs.*

## Sommaire

- [Premiers pas](#premiers-pas)
- [L'accueil](#laccueil)
- [Le plan de classe, pendant le cours](#le-plan-de-classe-pendant-le-cours)
- [Préparer ses cours](#préparer-ses-cours)
- [Évaluer](#évaluer)
- [Suivre les élèves](#suivre-les-élèves)
- [Faire le point](#faire-le-point)
- [Outils du référent numérique](#outils-du-référent-numérique)
- [Les paramètres](#les-paramètres)
- [Données, sauvegarde et confidentialité](#données-sauvegarde-et-confidentialité)
- [Aide](#aide)
- [Pour les développeurs](#pour-les-développeurs)
- [Licence](#licence)

## Premiers pas

**Pour découvrir l'application**, ouvrez **⚙️ Paramètres › 💾 Données › 🎬 Mode démo**. Il charge six classes fictives avec leur emploi du temps et leurs séances, dans un espace séparé de vos propres données. Vous pouvez le quitter à tout moment.

**Pour commencer avec vos classes**, ouvrez **⚙️ Paramètres** et suivez les étapes proposées :

1. **Discipline** : choisissez votre matière principale.
2. **Niveaux et classes** : cochez vos niveaux, de la 6ème à la Terminale, et le nombre de classes. Les noms s'adaptent à votre établissement (6E1, 6A, 601 ou un nom libre).
3. **Sonnerie** : vérifiez les horaires de vos créneaux.
4. **Base élèves** : importez un fichier Excel (nom, prénom, classe) ou collez la liste copiée depuis Pronote.
5. **Emploi du temps** : importez les fichiers ICS de Pronote (semaines A et B) ou remplissez la grille à la main.
6. **Vacances** : choisissez la zone de votre académie (A, B ou C).

## L'accueil

L'accueil montre votre journée et donne accès à tout le reste.

- **Bandeau du haut** : recherche rapide 🔎, ouverture 📂 et enregistrement 💾 d'une sauvegarde, synchronisation 🔄, accès à l'espace prof 👁️. Si vous travaillez dans plusieurs établissements, une pastille permet de passer de l'un à l'autre.
- **Rappels** : ce qui demande votre attention, comme des ajustements de planning, des alertes ou des documents à préparer.
- **Emploi du temps du jour** : vos cours du matin et de l'après-midi. Depuis chaque cours, 📋 ouvre le plan de classe. En sélectionnant un cours, vous pouvez l'annuler, le déplacer ou le rattacher à une séance. Le bouton ＋ en ajoute un.
- **Tuiles** : une par grande fonction, décrites dans la suite de cette page.

**La recherche rapide** (`Ctrl` + `K`) fonctionne partout : tapez le nom d'un élève, d'une classe ou d'une action pour y aller directement.

**Sur téléphone**, l'accueil se réduit à la liste des cours du jour, avec un menu ☰ et un lien vers la vue complète.

## Le plan de classe, pendant le cours

C'est l'écran à garder ouvert en classe : chaque élève est à sa place, et un clic suffit pour noter ce qui se passe.

![Plan de classe](docs/captures/plan-de-classe.webp)

**Placer les élèves**
- Glissez un élève sur une place ou sur un camarade pour les échanger. Un cadenas évite les déplacements par erreur.
- Une modification peut être définitive ou ne valoir que pour le cours. Un plan à part est possible pour les jours d'évaluation.
- Le placement aléatoire tient compte de vos contraintes : élèves à séparer, à associer, à mettre devant, à isoler.
- La salle peut être en rangées, en îlots, ou dessinée par vos soins : en U, examen, binômes, etc.

**Suivre le cours**
- Notez absences, retards, oublis, avertissements, participations et points positifs, avec une observation si besoin.
- Le panneau de droite rappelle la séance prévue.
- En fin d'heure, **💾 Séance** enregistre le contenu du cours et le travail à faire. **📚 Sc.Préc.** permet de revoir les séances précédentes.

**Montrer et animer**
- Tirage au sort, compte à rebours et horloge en grand format.
- Projection du plan, sans les outils du professeur.
- **Écran classe** : des écrans à projeter pour l'accueil, la séance, la fin du cours et les évaluations.
- Impression du plan, ou enregistrement en PDF.

## Préparer ses cours

![Progression pédagogique](docs/captures/progression.webp)

| Écran | À quoi il sert |
| --- | --- |
| 📚 **Progression** | Construire ses séquences et ses séances par niveau : contenu, durée, compétences, travail à faire. Les séquences s'exportent et s'importent, pour un autre établissement ou un collègue. |
| 🗓 **Planning d'affectation** | Répartir les séances sur les cours de l'année, classe par classe. |
| 📅 **Vue hebdo** | Voir la semaine et le contenu prévu de chaque cours. |
| 🗓️ **Saisir mes cours** | Remplir ses cours au fil de l'année, avec ou sans progression préparée à l'avance. |
| 🎯 **Référentiels** | Parcourir les compétences et les associer aux groupes et aux séances. |
| 🖨️ **Gestion des impressions** | Savoir quels documents imprimer, pour quel cours et en combien d'exemplaires. |
| 📋 **Cahier de texte du jour** | Retrouver tous les cours de la journée, prêts à copier dans Pronote. S'ouvre depuis le bandeau de l'emploi du temps. |

## Évaluer

La tuile **📊 Évaluations** comporte trois parties :

- **Carnet** : les résultats de chaque classe, les moyennes, les notes à saisir et les absents à rattraper.
- **Évaluations** : la création d'une évaluation et la saisie des résultats, élève par élève ou en tableau.
- **Bibliothèque** : vos grilles et vos contrôles, réutilisables d'une classe à l'autre.

Une évaluation peut donner une note, des niveaux de compétences ou les deux. Une fois la saisie faite, vous pouvez analyser la réussite par question, imprimer une fiche retour pour chaque élève, et exporter les résultats vers Pronote ou Excel. Des sujets A et B peuvent être répartis sur le plan de classe.

## Suivre les élèves

| Écran | À quoi il sert |
| --- | --- |
| 📡 **Suivi des cours** | Voir par semaine, mois ou trimestre ce qui a été noté en classe : absences, oublis, participations, etc. |
| 🗒 **Journal des élèves** | Relire les observations et tout le suivi, élève par élève. |
| 📓 **Suivi des cahiers** | Savoir quels cahiers ont été vérifiés, lesquels ramasser et lesquels sont à représenter. |
| 🧩 **EBEP** | Regrouper les élèves à besoins éducatifs particuliers et leurs adaptations (tiers temps, évaluation adaptée, etc.). |
| 🗣 **Réunions** | Préparer et noter les rencontres avec les parents, les conseils de classe et les équipes éducatives. |
| 🗒 **Bloc-notes** | Garder ses notes, ses tâches et ses rappels, reliés si besoin à une classe, à un élève ou à une date. |

Chaque élève a aussi sa **fiche**, accessible par la recherche rapide. Elle réunit son suivi, ses évaluations et vos notes.

## Faire le point

- **👁️ Espace prof** : votre tableau de bord personnel. Il montre les cours de la semaine et leur état de préparation, ce qu'il reste à faire, et l'avancement par niveau, par classe et par élève. Il contient des informations sensibles : évitez de l'ouvrir quand les élèves voient l'écran.
- **📊 Synthèse** : l'avancement de chaque classe dans la progression, séance par séance.
- **📋 Bilans & Export** : des bilans par élève, par classe ou par compétence, à copier en texte ou au format CSV.

![Espace prof](docs/captures/espace-prof.webp)

## Outils du référent numérique

- **🔐 Suivi RRUPN** : les accès numériques des élèves (EduGAR, Pix, Athéna, matériel) et les demandes de réinitialisation.
- **📊 Suivi Pix** : les résultats par niveau et par classe, à partir du fichier exporté de Pix, avec un bilan en PDF.

## Les paramètres

Un champ de recherche aide à trouver un réglage parmi les sept onglets.

| Onglet | Ce qu'on y règle |
| --- | --- |
| 🏫 **Ma classe** | Établissements, niveaux, noms des classes, base élèves. |
| 🪑 **Plans & Contraintes** | Dispositions de salle, contraintes de placement, besoins particuliers. |
| 📚 **Groupes & matières** | Discipline, groupes réunissant plusieurs classes, matières et référentiels. |
| 📅 **Temps** | Trimestres ou semestres, sonnerie, emploi du temps, demi-groupes, vacances selon la zone. |
| 🎯 **Suivi** | Statuts proposés en classe, seuils d'alerte. |
| 💾 **Données** | Sauvegardes, synchronisation, passage à l'année suivante, mode démo. |
| ❓ **Aide** | Mode d'emploi et aide animée. |

**Plusieurs établissements** : chacun a ses propres classes, élèves, horaires et réglages. Une vue de la semaine réunit les cours de tous les établissements et signale ceux qui se chevauchent.

## Données, sauvegarde et confidentialité

- Les données sont enregistrées **dans votre navigateur**, sur votre appareil. PlanClasse ne les envoie sur aucun serveur à elle.
- **Faites des sauvegardes régulières** avec 💾. Si vous effacez les données du navigateur, celles de PlanClasse disparaissent aussi.
- Pour travailler sur plusieurs appareils, vous pouvez activer la **synchronisation** avec votre propre compte Dropbox ou Google Drive.
- Après une première visite, l'application s'ouvre **sans connexion** et peut s'installer comme une application. L'import de fichiers Excel et les exports Excel et Word demandent une connexion.

## Aide

L'**aide animée** montre les principales actions étape par étape, avec une classe fictive. Elle s'ouvre depuis la tuile **🆘 Aide**, qui donne aussi accès au mode d'emploi écrit.

## Pour les développeurs

L'application est écrite en HTML, CSS et JavaScript, sans framework ni étape de compilation.

| Fichier | Rôle |
| --- | --- |
| `index.html` | Toute l'application |
| `sw.js` | Fonctionnement hors connexion |
| `manifest.json` | Installation sur l'appareil |
| `aide/` | Aide animée |
| `outils/verif.mjs` | Vérifications à lancer après une modification (`node outils/verif.mjs`) |
| `CLAUDE.md` | Conventions du projet et règles de version |

Pour l'essayer en local, ouvrez `index.html` dans votre navigateur.

**Numéros de version** : ils suivent la forme année.mois.numéro. Par exemple, `27.1.2` est la deuxième version de janvier 2027.

## Licence

Voir le fichier [LICENSE](LICENSE).
