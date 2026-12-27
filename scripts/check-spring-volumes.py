"""Check the Spring source maps, worked cases and downloadable source archives."""

import hashlib
import json
from pathlib import Path
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
AUDITS = ROOT / "docs/source-coverage"
SYLLABUS = "cwd syllabus(1).pdf"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def verify_archive(project, chapter):
    source = ROOT / chapter["sections"][0]["article"]
    folder = source.parents[1] / "examples" / project
    expected = {
        project + "/" + file.relative_to(folder).as_posix(): file
        for file in folder.rglob("*")
        if file.is_file() and "target" not in file.relative_to(folder).parts
    }
    require(project + "/pom.xml" in expected, "Missing Maven project in " + str(folder))
    with ZipFile(ROOT / "public/assets/java" / (project + ".zip")) as archive:
        require(sorted(archive.namelist()) == sorted(expected), project + " ZIP file list changed")
        for name, file in expected.items():
            # Git on Windows may convert working-tree newlines on checkout.
            content = file.read_bytes().replace(b"\r\n", b"\n")
            require(archive.read(name).replace(b"\r\n", b"\n") == content, "Outdated download for " + name)


def verify_topic(topic, section):
    label = topic["number"]
    require(label == section["number"] and section["title"] == topic["name"], "Topic mismatch at " + label)
    require(section["sources"] == topic["source"], "Source mismatch at " + label)
    article = (ROOT / section["article"]).read_text(encoding="utf-8")
    _, marker, data = article.partition("runs={")
    require(marker and "<SpringLab " in article, "Missing worked cases at " + label)
    cases, _ = json.JSONDecoder().raw_decode(data)
    require([case["input"] for case in cases] == topic["branches"], "Update case inventory for " + label)
    require(len(cases) >= 2 and "<ReasoningAnswer>" in article, "Incomplete lesson " + label)
    for case in cases:
        require(len(case["path"]) >= 2 and case["explanation"].strip(), "Incomplete case at " + label)
        for step in case["path"]:
            require(step.count("|") == 1 and all(part.strip() for part in step.split("|")),
                    "Invalid step at " + label)
    if "exercise" in topic:
        require(topic["exercise"] in section["existingInventory"]["components"], "Missing exercise at " + label)
    return len(cases)


def verify_volume(number, chapter_numbers, chapters):
    inventory = read_json(AUDITS / f"java-volume-{number:02d}-inventory.json")
    expected = set()
    for name, meta in inventory["sources"].items():
        digest = hashlib.sha256((ROOT / "sources" / name).read_bytes()).hexdigest()
        require(digest == meta["sha256"], "Source changed. Review " + name)
        if name != SYLLABUS:
            expected.update((name, page) for page in range(1, meta["physicalPages"] + 1))

    mapped = set()
    topics = cases = 0
    for n in chapter_numbers:
        audit = read_json(AUDITS / f"java-chapter-{n}.json")
        chapter = chapters[n]
        require(len(audit["topics"]) == chapter["sectionCount"], f"Wrong topic count in Chapter {n}")
        for topic, section in zip(audit["topics"], chapter["sections"]):
            cases += verify_topic(topic, section)
            topics += 1
        for entry in audit["pages"]:
            name, page = entry["file"], entry["page"]
            references = [
                topic["number"] for topic in audit["topics"]
                if any(ref["file"] == name and ref["pages"][0] <= page <= ref["pages"][1]
                       for ref in topic["source"])
            ]
            require(references and entry["topics"] == references, f"Incorrect map for {name} page {page}")
            if name != SYLLABUS:
                mapped.add((name, page))
    require(mapped == expected, f"Check source page coverage for {sorted(mapped ^ expected)}")
    last = chapter_numbers[-1]
    project = read_json(AUDITS / f"java-chapter-{last}.json")["project"]
    verify_archive(project, chapters[last])
    print(f"Volume {number}, Chapters {chapter_numbers[0]}–{last} | "
          f"{len(mapped)} note pages | {topics} topics | {cases} cases | {project}.zip verified")


if __name__ == "__main__":
    manifest = read_json(ROOT / "docs/implementation/visual-learning-transformation.json")
    catalog = {ch["number"]: ch for ch in manifest["chapters"]}
    verify_volume(3, range(15, 19), catalog)
    verify_volume(4, range(19, 27), catalog)
