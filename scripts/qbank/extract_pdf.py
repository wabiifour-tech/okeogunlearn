#!/usr/bin/env python3
# ═══════════════════════════════════════════════════════════════════
# OKE OGUN LEARN — PDF draft bank extractor (Part 1)
# Parses the uploaded 12-subject draft bank PDF (pre-converted to text
# with pdftotext -layout) into structured entries.
# Output: /tmp/bank/entries.json  + extraction stats
# ═══════════════════════════════════════════════════════════════════
import json, re, sys, unicodedata
from collections import defaultdict

SRC = "/tmp/bank/bank.txt"
OUT = "/tmp/bank/entries.json"

PREFIX_TO_SUBJECT = {
    "MAT": "mathematics", "ENG": "english-language", "PHY": "physics",
    "CHE": "chemistry", "BIO": "biology", "GOV": "government",
    "ECO": "economics", "LIT": "literature-in-english", "GEO": "geography",
    "FUR": "further-mathematics", "COM": "commerce", "FIN": "accounting",
}

Q_RE = re.compile(r"^\s*([A-Z]{3})-(\d{4})\.\s*(.*)$")
OPT_RE = re.compile(r"^\s*([A-E])\.\s*(.*)$")
KEY_RE = re.compile(r"^\s*([A-Z]{3})-(\d{4})\s*—\s*([A-D])\s*\|\s*Topic:\s*([^|]+?)\s*\|\s*(.*)$")
FOOTER_RE = re.compile(r"OKE OGUN LEARN \| Draft import bank|^\s*Page \d+\s*$")
SECTION_RE = re.compile(r"^\s*([A-Z][A-Z ()&]+?)\s*—\s*1,000 CBT ENTRIES\s*$")

def clean(s):
    s = unicodedata.normalize("NFKC", s)
    s = s.replace("\u2212", "-").replace("\u00a0", " ")
    s = re.sub(r"\s+", " ", s).strip()
    return s

def main():
    lines = open(SRC, encoding="utf-8").read().splitlines()

    # ── locate section boundaries + answer-key section ──
    sections = {}          # subject -> start line idx
    key_section_start = None
    for i, l in enumerate(lines):
        if FOOTER_RE.search(l):
            continue
        m = SECTION_RE.match(l)
        if m and m.group(1).strip() not in ("ANSWER KEY, EXPLANATIONS AND TOPIC TAGS",):
            pass  # handled below via prefix keys
        if "ANSWER KEY" in l.upper() and "TOPIC TAGS" in l.upper():
            key_section_start = i
    if key_section_start is None:
        print("FATAL: answer key section not found"); sys.exit(1)

    # ── parse question bodies (before key section) ──
    questions = []          # list of dicts
    errors = []
    cur = None
    seen_ids = {}
    dup_ids = 0
    key_body_start = key_section_start

    for i in range(0, key_body_start):
        raw = lines[i]
        if FOOTER_RE.search(raw):
            continue
        m = Q_RE.match(raw)
        if m:
            prefix, num, text = m.group(1), int(m.group(2)), clean(m.group(3))
            ident = f"{prefix}-{num:04d}"
            if ident in seen_ids:
                dup_ids += 1
                errors.append(f"{ident}: duplicate question ID in body (first at line {seen_ids[ident]})")
                cur = None
                continue
            seen_ids[ident] = i
            cur = {
                "ident": ident, "prefix": prefix,
                "subject": PREFIX_TO_SUBJECT.get(prefix, f"?{prefix}"),
                "num": num, "text": text, "options": {}, "lines": i + 1,
            }
            questions.append(cur)
            continue
        if cur is None:
            continue
        om = OPT_RE.match(raw)
        if om:
            letter, content = om.group(1), clean(om.group(2))
            cur["options"][letter] = content
            continue
        s = raw.strip()
        if not s or SECTION_RE.match(raw):
            continue
        # continuation line
        if cur["options"]:      # options started → wrap of last option
            last = max(cur["options"].keys())
            cur["options"][last] = clean(cur["options"][last] + " " + s)
        elif len(cur["options"]) == 0:
            cur["text"] = clean(cur["text"] + " " + s)
        else:
            cur["text"] = clean(cur["text"] + " " + s)

    # ── parse answer keys (key section onward) ──
    keys = {}
    key_notes = []          # subject headers inside key section
    cur_key = None
    key_subject_headers = re.compile(r"^\s*(MATHEMATICS|ENGLISH LANGUAGE|PHYSICS|CHEMISTRY|BIOLOGY|GOVERNMENT|ECONOMICS|LITERATURE IN ENGLISH|GEOGRAPHY|FURTHER MATHEMATICS|COMMERCE|FINANCIAL ACCOUNTING)\s*$")
    for i in range(key_body_start, len(lines)):
        raw = lines[i]
        if FOOTER_RE.search(raw):
            continue
        if key_subject_headers.match(raw):
            key_notes.append(clean(raw)); continue
        m = KEY_RE.match(raw)
        if m:
            prefix, num, letter, topic, expl = m.group(1), int(m.group(2)), m.group(3), clean(m.group(4)), m.group(5).strip()
            cur_key = f"{prefix}-{num:04d}"
            if cur_key in keys:
                errors.append(f"{cur_key}: duplicate answer key entry")
            keys[cur_key] = {"letter": letter, "topic": topic, "explanation": expl}
            continue
        s = raw.strip()
        if not s:
            continue
        # wrapped explanation continuation
        if cur_key and keys.get(cur_key) is not None and not s.startswith(("NEXTGEN", "OKE OGUN", "Oke Ogun", "The answer key")):
            keys[cur_key]["explanation"] = clean(keys[cur_key]["explanation"] + " " + s)

    # ── merge ──
    merged = []
    no_key = []
    for q in questions:
        k = keys.get(q["ident"])
        if k is None:
            no_key.append(q["ident"])
            merged.append({**q, "keyLetter": None, "keyTopic": None, "explanation": ""})
        else:
            merged.append({**q, "keyLetter": k["letter"], "keyTopic": k["topic"], "explanation": k["explanation"]})
    orphans = [ident for ident in keys if ident not in seen_ids]

    stats = {
        "questionsParsed": len(questions),
        "answerKeysParsed": len(keys),
        "duplicateIdsInBody": dup_ids,
        "questionsWithoutKey": len(no_key),
        "keysWithoutQuestion": len(orphans),
        "perSubject": {},
    }
    per = defaultdict(lambda: {"questions": 0, "keys": 0, "noKey": 0, "withOptions": 0, "fourOptions": 0})
    for q in merged:
        p = per[q["prefix"]]
        p["questions"] += 1
        if q["keyLetter"]: p["keys"] += 1
        else: p["noKey"] += 1
        if len(q["options"]) >= 2: p["withOptions"] += 1
        if len(q["options"]) == 4: p["fourOptions"] += 1
    stats["perSubject"] = {k: v for k, v in per.items()}
    stats["keySubjectHeaders"] = key_notes

    json.dump({"stats": stats, "questions": merged, "extractionErrors": errors[:200]},
              open(OUT, "w", encoding="utf-8"), ensure_ascii=False)
    print(json.dumps(stats, indent=1))
    if no_key: print("SAMPLE missing keys:", no_key[:10])
    if orphans: print("SAMPLE orphan keys:", orphans[:10])
    print(f"Errors: {len(errors)}", errors[:8])

if __name__ == "__main__":
    main()
