#!/usr/bin/env python3
"""Vérifie automatiquement les schémas des exercices CE2, CM1 et CM2.

Usage (depuis le dossier Cahier_Vacances) :
    python3 tools/validate_exercises.py
"""
from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GRADES = ["ce2", "cm1", "cm2"]
SUBJECTS = {"francais", "maths", "sciences_hg", "anglais"}
DIFFICULTIES = {"facile", "moyen", "difficile"}
TYPES = {"qcm", "fill_blank", "matching", "problem", "ordering", "sorting"}


def is_non_empty_str(value) -> bool:
    return isinstance(value, str) and bool(value.strip())


def validate_common(exercise, label, errors):
    for field in ("id", "type", "subject", "difficulty", "question", "hint", "explanation"):
        if not is_non_empty_str(exercise.get(field)):
            errors.append(f"{label}: champ « {field} » manquant ou vide.")
    if exercise.get("subject") not in SUBJECTS:
        errors.append(f"{label}: matière invalide ({exercise.get('subject')!r}).")
    if exercise.get("difficulty") not in DIFFICULTIES:
        errors.append(f"{label}: difficulté invalide ({exercise.get('difficulty')!r}).")
    if exercise.get("type") not in TYPES:
        errors.append(f"{label}: type invalide ({exercise.get('type')!r}).")


def validate_qcm(exercise, label, errors):
    choices = exercise.get("choices")
    if not isinstance(choices, list) or not choices or not all(is_non_empty_str(c) for c in choices):
        errors.append(f"{label}: choices doit être une liste non vide de chaînes.")
    answer_index = exercise.get("answerIndex")
    if not isinstance(answer_index, int) or isinstance(answer_index, bool):
        errors.append(f"{label}: answerIndex doit être un entier.")
    elif isinstance(choices, list) and not (0 <= answer_index < len(choices)):
        errors.append(f"{label}: answerIndex hors limites ({answer_index}).")


def validate_fill_blank(exercise, label, errors):
    for field in ("promptBefore", "promptAfter"):
        if not isinstance(exercise.get(field), str):
            errors.append(f"{label}: {field} doit être une chaîne.")
    answers = exercise.get("acceptedAnswers")
    if not isinstance(answers, list) or not answers or not all(is_non_empty_str(a) for a in answers):
        errors.append(f"{label}: acceptedAnswers doit être une liste non vide de chaînes.")


def validate_matching(exercise, label, errors):
    pairs = exercise.get("pairs")
    if not isinstance(pairs, list) or len(pairs) < 2:
        errors.append(f"{label}: pairs doit contenir au moins 2 paires.")
        return
    seen_ids = set()
    for idx, pair in enumerate(pairs):
        if not isinstance(pair, dict):
            errors.append(f"{label}: paire #{idx + 1} invalide.")
            continue
        for field in ("id", "left", "right"):
            if not is_non_empty_str(pair.get(field)):
                errors.append(f"{label}: paire #{idx + 1}, champ « {field} » manquant.")
        if pair.get("id") in seen_ids:
            errors.append(f"{label}: identifiant de paire en double ({pair.get('id')}).")
        seen_ids.add(pair.get("id"))


def validate_problem(exercise, label, errors):
    steps = exercise.get("steps")
    if not isinstance(steps, list) or len(steps) < 2:
        errors.append(f"{label}: steps doit contenir au moins 2 étapes.")
        return
    for idx, step in enumerate(steps):
        step_label = f"{label} étape {idx + 1}"
        if not isinstance(step, dict):
            errors.append(f"{step_label}: étape invalide.")
            continue
        if not is_non_empty_str(step.get("prompt")):
            errors.append(f"{step_label}: prompt manquant.")
        if not is_non_empty_str(step.get("explanation")):
            errors.append(f"{step_label}: explanation manquante.")
        if step.get("type") == "choice":
            choices = step.get("choices")
            answer_index = step.get("answerIndex")
            if not isinstance(choices, list) or not choices or not all(is_non_empty_str(c) for c in choices):
                errors.append(f"{step_label}: choices invalide.")
            elif not isinstance(answer_index, int) or isinstance(answer_index, bool) or not (0 <= answer_index < len(choices)):
                errors.append(f"{step_label}: answerIndex invalide ({answer_index}).")
        elif step.get("type") == "input":
            answers = step.get("acceptedAnswers")
            if not isinstance(answers, list) or not answers or not all(is_non_empty_str(a) for a in answers):
                errors.append(f"{step_label}: acceptedAnswers invalide.")
            if "unit" in step and not isinstance(step["unit"], str):
                errors.append(f"{step_label}: unit doit être une chaîne.")
        else:
            errors.append(f"{step_label}: type d’étape invalide ({step.get('type')!r}).")


def validate_ordering(exercise, label, errors):
    items = exercise.get("items")
    if not isinstance(items, list) or not (3 <= len(items) <= 6):
        errors.append(f"{label}: items doit contenir entre 3 et 6 chaînes.")
        return
    if not all(is_non_empty_str(item) for item in items):
        errors.append(f"{label}: chaque élément de items doit être une chaîne non vide.")
    if len(set(items)) != len(items):
        errors.append(f"{label}: items contient des doublons.")
    if not is_non_empty_str(exercise.get("instructions")):
        errors.append(f"{label}: instructions manquantes.")
    accepted_orders = exercise.get("acceptedOrders")
    if accepted_orders is not None:
        if not isinstance(accepted_orders, list) or not accepted_orders:
            errors.append(f"{label}: acceptedOrders doit être une liste non vide.")
        else:
            for order in accepted_orders:
                if not isinstance(order, list) or len(order) != len(items):
                    errors.append(f"{label}: un ordre accepté n’a pas la bonne longueur.")
                elif not all(is_non_empty_str(item) for item in order):
                    errors.append(f"{label}: un ordre accepté contient une entrée invalide.")


def validate_sorting(exercise, label, errors):
    categories = exercise.get("categories")
    items = exercise.get("items")
    category_ids = set()
    if not isinstance(categories, list) or not (2 <= len(categories) <= 3):
        errors.append(f"{label}: categories doit contenir 2 ou 3 catégories.")
    else:
        for cat in categories:
            if not isinstance(cat, dict) or not is_non_empty_str(cat.get("id")) or not is_non_empty_str(cat.get("label")):
                errors.append(f"{label}: catégorie invalide ({cat!r}).")
                continue
            if cat["id"] in category_ids:
                errors.append(f"{label}: identifiant de catégorie en double ({cat['id']}).")
            category_ids.add(cat["id"])
    if not isinstance(items, list) or not (4 <= len(items) <= 8):
        errors.append(f"{label}: items doit contenir entre 4 et 8 éléments.")
    else:
        item_ids = set()
        for idx, item in enumerate(items):
            if not isinstance(item, dict):
                errors.append(f"{label}: élément #{idx + 1} invalide.")
                continue
            if not is_non_empty_str(item.get("id")):
                errors.append(f"{label}: élément #{idx + 1} sans id.")
            elif item["id"] in item_ids:
                errors.append(f"{label}: identifiant d’élément en double ({item['id']}).")
            item_ids.add(item.get("id"))
            if not is_non_empty_str(item.get("label")):
                errors.append(f"{label}: élément #{idx + 1} sans label.")
            if item.get("category") not in category_ids:
                errors.append(f"{label}: catégorie inconnue pour l’élément {item.get('id')!r}.")
    if not is_non_empty_str(exercise.get("instructions")):
        errors.append(f"{label}: instructions manquantes.")


VALIDATORS = {
    "qcm": validate_qcm,
    "fill_blank": validate_fill_blank,
    "matching": validate_matching,
    "problem": validate_problem,
    "ordering": validate_ordering,
    "sorting": validate_sorting,
}


def main() -> int:
    errors: list[str] = []
    all_ids: set[str] = set()
    type_counts: dict[str, Counter] = {}

    for grade in GRADES:
        path = ROOT / "data" / f"{grade}.json"
        if not path.exists():
            errors.append(f"Fichier introuvable : {path}")
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"{grade}.json : JSON invalide ({exc}).")
            continue

        if data.get("grade") != grade:
            errors.append(f"{grade}.json : grade doit valoir {grade!r}.")
        if not isinstance(data.get("subjects"), list) or not data["subjects"]:
            errors.append(f"{grade}.json : subjects manquant.")
        exercises = data.get("exercises")
        if not isinstance(exercises, list):
            errors.append(f"{grade}.json : exercises doit être une liste.")
            continue

        counts = Counter()
        for index, exercise in enumerate(exercises, start=1):
            if not isinstance(exercise, dict):
                errors.append(f"{grade}.json exercice #{index}: objet invalide.")
                continue
            ex_id = exercise.get("id") or f"#{index}"
            label = f"{grade}.json/{ex_id}"
            validate_common(exercise, label, errors)
            if ex_id in all_ids:
                errors.append(f"{label}: identifiant déjà utilisé dans un autre fichier.")
            all_ids.add(ex_id)
            counts[exercise.get("type")] += 1
            validator = VALIDATORS.get(exercise.get("type"))
            if validator:
                validator(exercise, label, errors)
        type_counts[grade] = counts

        # Les classes CE2 et CM2 doivent proposer les 3 nouveaux types dans chaque matière.
        if grade in {"ce2", "cm2"}:
            for subject in SUBJECTS:
                for ex_type in ("problem", "ordering", "sorting"):
                    found = any(
                        ex.get("subject") == subject and ex.get("type") == ex_type
                        for ex in exercises
                    )
                    if not found:
                        errors.append(
                            f"{grade}.json : aucun exercice {ex_type!r} en {subject!r}."
                        )

    if errors:
        print(f"❌ {len(errors)} erreur(s) détectée(s) :")
        for error in errors[:100]:
            print(f"  - {error}")
        if len(errors) > 100:
            print(f"  … et {len(errors) - 100} autre(s).")
        return 1

    total = sum(sum(c.values()) for c in type_counts.values())
    print(f"✅ {total} exercices valides dans {len(GRADES)} classes.")
    for grade in GRADES:
        counts = type_counts[grade]
        detail = ", ".join(f"{t}={counts.get(t, 0)}" for t in sorted(TYPES))
        print(f"  - {grade.upper()} ({sum(counts.values())}) : {detail}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
