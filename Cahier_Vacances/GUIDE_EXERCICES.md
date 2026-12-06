# Guide pour ajouter des exercices externes

Ce guide explique comment générer de nouveaux exercices en dehors d'Antigravity (avec une autre IA ou à la main) et les réinjecter directement dans le jeu.

## 1. Où coller les exercices ?

Les exercices sont stockés dans le tableau `"exercises": [ ... ]` des fichiers suivants :
* `data/ce2.json` (CE2 — 8-9 ans)
* `data/cm1.json` (CM1 — 9-10 ans)
* `data/cm2.json` (CM2 — 10-11 ans)

Il suffit d'ajouter de nouveaux objets JSON dans `"exercises"` (en séparant chaque objet par une virgule `,`). Le jeu pioche automatiquement 5 exercices au hasard à chaque partie !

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
  * `"qcm"`
  * `"fill_blank"`
  * `"matching"`
* **`id`** : identifiant unique (ex. `"cm2-fr-fac-11"`). Ne jamais réutiliser deux fois le même `id`.

---

## 3. Modèles JSON exacts (les 3 formats)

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

---

## 4. Prompt prêt à copier-coller (hors Antigravity)

Tu peux copier ce prompt tel quel pour demander de nouveaux exercices :

> Génère **10 exercices** conformes au programme officiel français de **[CE2 / CM1 / CM2]** en **[Français / Mathématiques / Sciences & Histoire-Géo / Anglais]**, niveau **[facile / moyen / difficile]**.
>
> Retourne **uniquement un tableau JSON valide** contenant des objets respectant strictement l'un de ces 3 schémas :
> - `type: "qcm"` avec `id`, `subject` (`"francais" | "maths" | "sciences_hg" | "anglais"`), `difficulty` (`"facile" | "moyen" | "difficile"`), `question`, `illustration` (1 emoji), `choices` (4 chaînes), `answerIndex` (0 à 3), `hint`, `explanation`.
> - `type: "fill_blank"` avec `id`, `subject`, `difficulty`, `question`, `promptBefore`, `promptAfter`, `acceptedAnswers` (tableau de chaînes acceptées), `caseSensitive: false`, `hint`, `explanation`.
> - `type: "matching"` avec `id`, `subject`, `difficulty`, `question`, `pairs` (exactement 4 objets `{ "id": "p1".."p4", "left": "...", "right": "..." }`), `hint`, `explanation`.
>
> Alterne les 3 formats, donne des `id` uniques commençant par `[classe]-[matiere]-[niv]-ext-01`, et rédige un `hint` bienveillant et une `explanation` courte en français.
