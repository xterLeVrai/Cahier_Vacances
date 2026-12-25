# Guide pour ajouter des exercices externes

Ce guide explique comment générer de nouveaux exercices en dehors d'Antigravity (avec une autre IA ou à la main) et les réinjecter directement dans le jeu.

## 1. Où coller les exercices ?

Les exercices sont stockés dans le tableau `"exercises": [ ... ]` des fichiers suivants :
* `data/ce2.json` (CE2 — 8-9 ans)
* `data/cm1.json` (CM1 — 9-10 ans)
* `data/cm2.json` (CM2 — 10-11 ans)

Il suffit d'ajouter de nouveaux objets JSON dans `"exercises"` (en séparant chaque objet par une virgule `,`). Le jeu pioche automatiquement 5 exercices à chaque partie, sans jamais répéter deux fois le même contenu dans une série.

---

## 2. Valeurs autorisées

* **`subject`** (matière) :
  * `"francais"` (Français)
  * `"maths"` (Mathématiques)
  * `"sciences_hg"` (Sciences & Histoire-Géo)
  * `"anglais"` (Anglais)
* **`difficulty`** (niveau) :
  * `"facile"`
  * `"moyen"`
  * `"difficile"`
* **`type`** (format d'exercice) :
  * `"qcm"` — QCM illustré
  * `"fill_blank"` — texte à trous / réponse courte
  * `"matching"` — association de paires
  * `"problem"` — problème à étapes guidées (idéal en maths et sciences)
  * `"ordering"` — remettre des éléments dans l'ordre
  * `"sorting"` — trier / classer dans des catégories
* **`id`** : identifiant unique (ex. `"cm2-fr-fac-11"` ou `"cm1-ma-fac-prob01"`). Ne jamais réutiliser deux fois le même `id`.

---

## 3. Modèles JSON exacts (les 6 formats)

### Format 1 : `qcm` (QCM illustré)
```json
{
  "id": "cm2-fr-fac-11",
  "subject": "francais",
  "difficulty": "facile",
  "type": "qcm",
  "question": "Quel est le synonyme de « rapide » ?",
  "illustration": "⚡",
  "choices": ["lent", "véloce", "lourd", "calme"],
  "answerIndex": 1,
  "hint": "C'est un mot qui veut dire « qui va très vite ».",
  "explanation": "« Véloce » est un synonyme de « rapide »."
}
```
> *Note : `answerIndex` commence à `0` (0 = 1er choix, 1 = 2e choix, 2 = 3e choix, 3 = 4e choix).*

### Format 2 : `fill_blank` (Texte à trous / réponse courte)
```json
{
  "id": "cm2-ma-moy-11",
  "subject": "maths",
  "difficulty": "moyen",
  "type": "fill_blank",
  "question": "Calcule : 4,5 + 2,5 =",
  "promptBefore": "4,5 + 2,5 =",
  "promptAfter": "",
  "acceptedAnswers": ["7", "7,0", "7.0"],
  "caseSensitive": false,
  "hint": "Additionne d'abord 0,5 + 0,5 = 1.",
  "explanation": "4,5 + 2,5 = 7."
}
```
> *Note : `acceptedAnswers` accepte plusieurs variantes (ex. avec/sans accent, virgule/point).*

### Format 3 : `matching` (Association de 4 paires)
```json
{
  "id": "ce2-en-fac-11",
  "subject": "anglais",
  "difficulty": "facile",
  "type": "matching",
  "question": "Associe chaque mot anglais à sa traduction :",
  "pairs": [
    { "id": "p1", "left": "Apple", "right": "Pomme" },
    { "id": "p2", "left": "Cat", "right": "Chat" },
    { "id": "p3", "left": "Sun", "right": "Soleil" },
    { "id": "p4", "left": "Book", "right": "Livre" }
  ],
  "hint": "Pense aux mots courants de la vie quotidienne.",
  "explanation": "Apple (pomme), Cat (chat), Sun (soleil), Book (livre)."
}
```

### Format 4 : `problem` (Problème à étapes guidées)
L'élève résout le problème étape par étape. Chaque étape est soit un choix (`"choice"`), soit une réponse à saisir (`"input"`). Une étape réussie affiche son `explanation` et débloque la suivante.
```json
{
  "id": "cm1-ma-moy-prob01",
  "subject": "maths",
  "difficulty": "moyen",
  "type": "problem",
  "question": "La classe part au musée. Il y a 3 classes de 24 élèves et 4 accompagnateurs. Le car peut transporter 80 personnes. Combien de places restera-t-il ?",
  "illustration": "🚌",
  "steps": [
    {
      "type": "choice",
      "prompt": "Étape 1 : Combien y a-t-il d'élèves en tout ?",
      "choices": ["24 + 3 = 27", "24 × 3 = 72", "24 × 4 = 96"],
      "answerIndex": 1,
      "explanation": "3 × 24 = 72 élèves."
    },
    {
      "type": "input",
      "prompt": "Étape 2 : Combien de personnes au total ?",
      "acceptedAnswers": ["76", "76 personnes"],
      "unit": "personnes",
      "explanation": "72 + 4 = 76 personnes."
    },
    {
      "type": "input",
      "prompt": "Étape 3 : Combien de places reste-t-il ?",
      "acceptedAnswers": ["4", "4 places"],
      "unit": "places",
      "explanation": "80 − 76 = 4 places."
    }
  ],
  "hint": "Commence par calculer le nombre d'élèves.",
  "explanation": "24 × 3 = 72, puis 72 + 4 = 76, et 80 − 76 = 4 places."
}
```
> *Notes : `steps` contient au moins 2 étapes. Pour une étape `input`, `acceptedAnswers` est obligatoire ; `unit` et `inputMode` (ex. `"numeric"`) sont optionnels. L'exercice est compté juste si toutes les étapes sont réussies du premier coup.*

### Format 5 : `ordering` (Remettre dans l'ordre)
`items` est écrit **dans le bon ordre** ; le jeu mélange automatiquement l'affichage. L'élève replace les étiquettes dans l'ordre.
```json
{
  "id": "cm1-en-fac-ord01",
  "subject": "anglais",
  "difficulty": "facile",
  "type": "ordering",
  "question": "Remets les mots dans l'ordre pour former une phrase correcte :",
  "illustration": "🍎",
  "items": ["I", "like", "red", "apples"],
  "instructions": "Touche les mots dans le bon ordre, puis valide.",
  "hint": "Le sujet « I » se place en premier.",
  "explanation": "La phrase correcte est : « I like red apples. »"
}
```
> *Optionnel : `"acceptedOrders": [["...", "..."], ...]` si plusieurs ordres sont acceptés. `instructions` et `illustration` sont optionnels.*

### Format 6 : `sorting` (Trier / classer)
Chaque étiquette appartient à une catégorie définie dans `categories`.
```json
{
  "id": "cm1-sh-moy-sort01",
  "subject": "sciences_hg",
  "difficulty": "moyen",
  "type": "sorting",
  "question": "Classe chaque élément selon son état de la matière :",
  "illustration": "🧊",
  "categories": [
    { "id": "solide", "label": "Solide", "icon": "🧊" },
    { "id": "liquide", "label": "Liquide", "icon": "💧" },
    { "id": "gaz", "label": "Gaz", "icon": "💨" }
  ],
  "items": [
    { "id": "m1", "label": "La glace", "category": "solide" },
    { "id": "m2", "label": "L'eau du robinet", "category": "liquide" },
    { "id": "m3", "label": "La vapeur d'eau", "category": "gaz" }
  ],
  "instructions": "Touche un élément, puis la bonne catégorie.",
  "hint": "Un solide garde sa forme.",
  "explanation": "La glace est solide, l'eau est liquide, la vapeur est un gaz."
}
```
> *Notes : 2 ou 3 catégories recommandées, 4 à 8 étiquettes. Chaque `item.id` doit être unique dans l'exercice et `item.category` doit correspondre à un `category.id`.*

---

## 4. Vérification automatique des schémas

Après avoir ajouté ou modifié des exercices, lance la vérification depuis le dossier `Cahier_Vacances` :

```bash
python3 tools/validate_exercises.py
```

Le script contrôle :
* les champs obligatoires et les valeurs autorisées (`subject`, `difficulty`, `type`) ;
* l'unicité des `id` dans les trois classes ;
* les schémas des 6 formats, y compris `problem`, `ordering` et `sorting` ;
* la présence des 3 nouveaux types dans les 4 matières pour le CE2 et le CM2.

---

## 5. Prompt prêt à copier-coller (hors Antigravity)

Tu peux copier ce prompt tel quel pour demander de nouveaux exercices :

> Génère **10 exercices** basés sur les programmes scolaires français de **[CE2 / CM1 / CM2]** en **[Français / Mathématiques / Sciences & Histoire-Géo / Anglais]**, niveau **[facile / moyen / difficile]**.
>
> Retourne **uniquement un tableau JSON valide** contenant des objets respectant strictement l'un de ces 6 schémas :
> - `type: "qcm"` avec `id`, `subject`, `difficulty`, `question`, `illustration` (1 emoji), `choices` (4 chaînes), `answerIndex` (0 à 3), `hint`, `explanation`.
> - `type: "fill_blank"` avec `id`, `subject`, `difficulty`, `question`, `promptBefore`, `promptAfter`, `acceptedAnswers` (tableau de chaînes acceptées), `caseSensitive: false`, `hint`, `explanation`.
> - `type: "matching"` avec `id`, `subject`, `difficulty`, `question`, `pairs` (4 objets `{ "id": "p1".."p4", "left": "...", "right": "..." }`), `hint`, `explanation`.
> - `type: "problem"` avec `id`, `subject`, `difficulty`, `question`, `illustration`, `steps` (2 à 4 étapes `{ "type": "choice" | "input", "prompt", "choices" + "answerIndex" OU "acceptedAnswers", "unit" optionnel, "explanation" }`), `hint`, `explanation`.
> - `type: "ordering"` avec `id`, `subject`, `difficulty`, `question`, `illustration`, `items` (3 à 6 chaînes **déjà dans le bon ordre**), `instructions`, `hint`, `explanation`.
> - `type: "sorting"` avec `id`, `subject`, `difficulty`, `question`, `illustration`, `categories` (2 ou 3 objets `{ "id", "label", "icon" }`), `items` (4 à 8 objets `{ "id", "label", "category" }`), `instructions`, `hint`, `explanation`.
>
> Alterne les formats, donne des `id` uniques commençant par `[classe]-[matiere]-[niv]-ext-01`, et rédige un `hint` bienveillant et une `explanation` courte en français.
