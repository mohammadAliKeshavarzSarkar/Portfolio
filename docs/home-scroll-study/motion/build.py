"""Build the two offline variants from the existing Phase 1 standalone study."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent
source = (root.parent / "MAK-Scroll-Preview.html").read_text()
original = 'const progress = override ?? (root.classList.contains("held") ? fromHeading : 0);'
assert source.count(original) == 1
style = """
<style>
h1 { font-size: clamp(3rem, 6.5vw, 7rem); }
.held h1 { font-size: clamp(3rem, 6.5vw, 7rem); }
.plate-title { font-size: clamp(2.4rem, 4.1vw, 4.5rem); }
.held .feature { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ready .annotation-key { visibility: visible; }
</style>
"""
source = source.replace("</head>", style + "</head>")
with ZipFile(root / "Home-motion-comparison.zip", "w", ZIP_DEFLATED) as bundle:
    for label, held_progress in [("A", "1"), ("B", "fromHeading")]:
        progress = f'const progress = override ?? (root.classList.contains("held") ? {held_progress} : 0);'
        bundle.writestr(f"Opening-{label}.html", source.replace(original, progress))
