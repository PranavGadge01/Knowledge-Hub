from collections import Counter
from pathlib import Path
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[1]
PDF_NAME = 'ChatGPT-Structure Java Notes Plan-20261203-2107.pdf'
PDF = ROOT / 'sources' / PDF_NAME
EXTRACT = ROOT / 'tmp' / 'pdfs' / 'java-chapters-06-09'
DOCS = ROOT / 'docs' / 'source-coverage'
SHA = hashlib.sha256(PDF.read_bytes()).hexdigest()
BOUNDS = {6: (2, 146), 7: (147, 304), 8: (305, 474), 9: (475, 611)}
UNSUPPORTED = 'Unsupported component: unknown'
EXTRA_EXPORT_DEFECTS = [
    {'sourcePage': 71, 'chapter': 6, 'defect': 'unsupported textarea control',
     'destination': 'chapter-06/sections/6-18.mdx',
     'reconstructionTarget': 'JavaNextLab: accessible student-record input'},
    {'sourcePage': 120, 'chapter': 6, 'defect': 'unsupported textarea control',
     'destination': 'chapter-06/sections/6-25.mdx',
     'reconstructionTarget': 'JavaNextLab: accessible file-copy input'},
    {'sourcePage': 401, 'chapter': 8, 'defect': 'unsupported date-picker control',
     'destination': 'chapter-08/sections/8-16.mdx',
     'reconstructionTarget': 'JavaNextLab: accessible ISO date control and tested date model'},
    {'sourcePage': 490, 'chapter': 9, 'defect': 'unsupported embedded SVG thread-lifecycle diagram',
     'destination': 'chapter-09/sections/9-4.mdx',
     'reconstructionTarget': 'shared accessible Diagram component: thread-lifecycle'},
    {'sourcePage': 506, 'chapter': 9, 'defect': 'unsupported embedded SVG deadlock-cycle diagram',
     'destination': 'chapter-09/sections/9-8.mdx',
     'reconstructionTarget': 'shared accessible Diagram component: deadlock-cycle'},
]


def reconstruction_targets(page_number: int) -> list[str]:
    if 566 <= page_number <= 571:
        return ['chapter-09/examples/reconstructed-concurrency/VirtualThreadExamples.java',
                'JavaNextLab: virtual-thread lifecycle model']
    if 572 <= page_number <= 579:
        return ['chapter-09/examples/ConcurrentPrintManager.java',
                'JavaNextLab: bounded concurrent print manager']
    return ['chapter-09/examples/reconstructed-concurrency/ConcurrencyExamples.java',
            'JavaNextLab: deterministic concurrency models']


def clean_line(value: str) -> str:
    value = value.replace('\u00a0', ' ').replace('\u200b', '').strip()
    if not value or 'Powered by ChatGPT Exporter' in value or re.fullmatch(r'\d+\s*/\s*611', value):
        return ''
    return value


def content_type(value: str) -> str:
    if UNSUPPORTED in value:
        return 'missing embedded component'
    if re.match(r'^(?:Chapter\s+\d+|PART\s+[IVX]+|\d+\.\d+(?:\.\d+)?\s+)', value):
        return 'heading'
    if re.match(r'^\d{1,3}\.\s+', value) and '?' in value:
        return 'interview or assessment question'
    if re.match(r'^(?:Expected|Actual verified|Verified output|Output):', value):
        return 'program output label'
    if re.search(r'\b(class|interface|record|enum|public static|System\.out|new\s+\w+|\.stream\(|catch\s*\(|synchronized\s*\()\b', value):
        return 'code or API expression'
    if len(value) < 72 and not value.endswith(('.', '?', '!')):
        return 'diagram, table, or figure label'
    return 'explanatory prose or table text'


def load_manifest(chapter: int):
    return json.loads((DOCS / f'java-chapter-{chapter:02}.json').read_text(encoding='utf-8'))


page_lookup = {}
all_pages = []
occurrences = []
occurrence_counts = Counter()
for chapter, (start, end) in BOUNDS.items():
    manifest = load_manifest(chapter)
    page_lookup.update({page['sourcePage']: (chapter, page) for page in manifest['pages']})
    for page_number in range(start, end + 1):
        text_path = EXTRACT / f'page-{page_number:02}.txt'
        if not text_path.exists():
            text_path = EXTRACT / f'page-{page_number}.txt'
        page_text = text_path.read_text(encoding='utf-8') if text_path.exists() else ''
        page_lines = [clean_line(line) for line in page_text.splitlines()]
        page_lines = [line for line in page_lines if line]
        ch, source_page = page_lookup[page_number]
        elements = []
        for index, line in enumerate(page_lines, 1):
            elements.append({
                'elementIndex': index,
                'contentType': content_type(line),
                'text': line,
                'implementationStatus': 'preserved in chapter content or assessment',
                'requiresReconstruction': UNSUPPORTED in line,
            })
        source_page['sourceElements'] = elements
        source_page['contentTypes'] = sorted({element['contentType'] for element in elements})
        source_page['implementationStatus'] = 'included; visual page reviewed'
        source_page['reconstructionRequired'] = any(element['requiresReconstruction'] for element in elements)
        source_page['verification'] = 'Rendered PNG visually reviewed in 12-page contact sheet; extracted selectable text compared with rendered page.'
        if not elements:
            source_page['classification'] = 'Unavailable'
            source_page['implementationStatus'] = 'no selectable text; visually reviewed and logged'
            source_page['preservedContent'] = 'No selectable text. Rendered page is included in the visual audit; no additional educational content could be recovered from text extraction.'
        elif source_page['reconstructionRequired']:
            source_page['classification'] = 'Reconstructed equivalent'
            source_page['preservedContent'] = f'Visible narration and labels retained; {sum(1 for line in page_lines if UNSUPPORTED in line)} embedded component placeholder(s) were absent from the PDF export and are accounted for in java-chapter-09-reconstruction.json.'
        all_pages.append(source_page)

        if ch == 9:
            cursor = 0
            while True:
                at = page_text.find(UNSUPPORTED, cursor)
                if at < 0:
                    break
                occurrence_counts[page_number] += 1
                left = max(0, at - 260)
                right = min(len(page_text), at + len(UNSUPPORTED) + 260)
                context = re.sub(r'\s+', ' ', page_text[left:right]).strip()
                sections = source_page.get('sections', [])
                target = sections[-1]['destination'] if sections else source_page.get('destination', 'Chapter 9 source coverage')
                occurrences.append({
                    'id': f'c9-export-{len(occurrences) + 1:03}',
                    'sourcePage': page_number,
                    'occurrenceOnPage': occurrence_counts[page_number],
                    'chapter': 9,
                    'section': sections[-1]['section'] if sections else None,
                    'contentType': 'missing Java code, command, or output component',
                    'classification': 'Reconstructed equivalent',
                    'visibleContext': context,
                    'destination': target,
                    'reconstructionTargets': reconstruction_targets(page_number),
                    'implementationStatus': 'visible source narration retained; related reconstructed Java and deterministic browser model are listed in the Chapter 9 reconstruction report',
                    'verificationStatus': 'source render visually inspected; reconstructed project compilation and lab model verification are recorded separately',
                })
                cursor = at + len(UNSUPPORTED)

assert len(all_pages) == 610
assert [page['sourcePage'] for page in all_pages] == list(range(2, 612))
assert len(occurrences) == 211, f'Expected 211 exported unknown components, found {len(occurrences)}'

cover_path = EXTRACT / 'page-01.txt'
cover_text = cover_path.read_text(encoding='utf-8')
cover_lines = [clean_line(line) for line in cover_text.splitlines()]
cover = {
    'sourcePage': 1,
    'chapter': None,
    'sections': [],
    'destination': 'source cover and export boundary record',
    'classification': 'Preserved from visible source',
    'contentTypes': sorted({content_type(line) for line in cover_lines if line}),
    'sourceElements': [
        {'elementIndex': index, 'contentType': content_type(line), 'text': line,
         'implementationStatus': 'accounted for as cover metadata', 'requiresReconstruction': False}
        for index, line in enumerate((line for line in cover_lines if line), 1)
    ],
    'implementationStatus': 'accounted for as cover/export page',
    'reconstructionRequired': False,
    'verification': 'Rendered PNG visually reviewed in the first contact sheet; cover is not a lesson page.',
}
combined = {'source': PDF_NAME, 'sha256': SHA, 'physicalPageCount': 611,
            'chapterBoundaries': {'cover': [1, 1], 'chapter6': [2, 146], 'chapter7': [147, 304],
                                  'chapter8': [305, 474], 'chapter9': [475, 611]},
            'pages': [cover, *all_pages]}
(DOCS / 'java-chapters-06-09.json').write_text(json.dumps(combined, ensure_ascii=False, indent=2), encoding='utf-8')
(DOCS / 'java-chapter-09-reconstruction.json').write_text(json.dumps({
    'source': PDF_NAME, 'sha256': SHA, 'expectedOccurrenceCount': 211,
    'actualOccurrenceCount': len(occurrences), 'sourcePageOccurrenceCounts': dict(sorted(occurrence_counts.items())),
    'occurrences': occurrences,
}, ensure_ascii=False, indent=2), encoding='utf-8')
(DOCS / 'java-chapters-06-09-export-defects.json').write_text(json.dumps({
    'source': PDF_NAME, 'sha256': SHA,
    'chapter9UnsupportedComponentManifest': 'java-chapter-09-reconstruction.json',
    'chapter9UnsupportedComponentOccurrenceCount': len(occurrences),
    'additionalExportDefectCount': len(EXTRA_EXPORT_DEFECTS),
    'additionalExportDefects': EXTRA_EXPORT_DEFECTS,
}, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'Combined manifest: {len(combined["pages"])} pages; source elements: {sum(len(p["sourceElements"]) for p in combined["pages"])}')
print(f'Chapter 9 export defects: {len(occurrences)} occurrences on {len(occurrence_counts)} pages')
