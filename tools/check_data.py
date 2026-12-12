#!/usr/bin/env python3
"""Check the three content files before the app is built.

Each file is plain JSON wrapped in one assignment, e.g.  window.A1_STORIES = {...};
This script strips the wrapper, parses the JSON and checks the required fields,
so a content mistake fails the build instead of shipping a broken app.
Run: python3 tools/check_data.py
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "app/src/main/assets/www/data"

FILES = {
    "grammar.js": ("window.A1_GRAMMAR", "rules"),
    "words.js": ("window.A1_WORDS", "topics"),
    "stories.js": ("window.A1_STORIES", "stories"),
}

problems = []


def load(name, wrapper):
    path = DATA / name
    if not path.exists():
        problems.append(f"{name}: file is missing")
        return None
    text = path.read_text(encoding="utf-8")
    match = re.search(r"window\.A1_[A-Z]+\s*=", text)
    if not match:
        problems.append(f"{name}: no '{wrapper} = ...' assignment found")
        return None
    body = text[match.end():].strip()
    if body.endswith(";"):
        body = body[:-1].rstrip()
    try:
        return json.loads(body)
    except json.JSONDecodeError as exc:
        problems.append(f"{name}: not valid JSON ({exc})")
        return None


def need(obj, fields, where):
    for field in fields:
        if not obj.get(field):
            problems.append(f"{where}: missing '{field}'")


grammar = load("grammar.js", FILES["grammar.js"][0])
words = load("words.js", FILES["words.js"][0])
stories = load("stories.js", FILES["stories.js"][0])

rule_ids = set()
if grammar:
    for i, rule in enumerate(grammar.get("rules", [])):
        where = f"grammar.js rule #{i + 1}"
        need(rule, ["id", "title", "titleAr", "level", "explanationAr", "whenAr"], where)
        if rule.get("id") in rule_ids:
            problems.append(f"{where}: duplicate id '{rule.get('id')}'")
        rule_ids.add(rule.get("id"))
        for field in ("form", "examples", "mistakes"):
            if not rule.get(field):
                problems.append(f"{where}: '{field}' is empty")
        for j, ex in enumerate(rule.get("examples", [])):
            need(ex, ["en", "ar"], f"{where} example #{j + 1}")
        for j, m in enumerate(rule.get("mistakes", [])):
            need(m, ["wrong", "right", "whyAr"], f"{where} mistake #{j + 1}")
    print(f"grammar.js: {len(grammar.get('rules', []))} rules")

word_count = 0
if words:
    for i, topic in enumerate(words.get("topics", [])):
        where = f"words.js topic #{i + 1}"
        need(topic, ["id", "title", "titleAr", "level"], where)
        if not topic.get("words"):
            problems.append(f"{where}: no words")
        for j, word in enumerate(topic.get("words", [])):
            need(word, ["en", "ar", "level"], f"{where} word #{j + 1}")
            if not word.get("example") or not word["example"].get("en") or not word["example"].get("ar"):
                problems.append(f"{where} word #{j + 1} ({word.get('en')}): needs example.en and example.ar")
            word_count += 1
    print(f"words.js: {len(words.get('topics', []))} topics, {word_count} words")

if stories:
    for i, story in enumerate(stories.get("stories", [])):
        where = f"stories.js story #{i + 1}"
        need(story, ["id", "level", "title", "titleAr", "sentences"], where)
        for j, sent in enumerate(story.get("sentences", [])):
            need(sent, ["en", "ar"], f"{where} sentence #{j + 1}")
        question = story.get("question")
        if question:
            need(question, ["q", "options"], where + " question")
            answer = question.get("answer")
            if not isinstance(answer, int) or not 0 <= answer < len(question.get("options", [])):
                problems.append(f"{where}: question.answer must be the index of a listed option")
        for gid in story.get("grammarIds", []):
            if rule_ids and gid not in rule_ids:
                problems.append(f"{where}: grammarIds refers to unknown rule '{gid}'")
    print(f"stories.js: {len(stories.get('stories', []))} stories")

if problems:
    print("\nContent problems:")
    for p in problems:
        print("  - " + p)
    sys.exit(1)
print("Content files OK")
