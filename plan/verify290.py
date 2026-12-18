"""Read-only cross-check of occupied F to E cells. Supply the two local scans in study 290 order."""
from hashlib import sha256
from pathlib import Path
import sys

import fitz

# Page numbers are one-based. The GPO scan has a dotted rule in each
# unoccupied cell. Count dark pixels in a tight box around each glyph
# and compare the blank/occupied split separately within each setting.
SCANS = [
    ("c1bca5df04102f22958045ab16db810e764082f94440a90bec120f1a082af4ee",
     13, 5, 575, 959, 17.92, 5, 7, 12),
    ("c248db8b87db869081a0d515a1e90c01953732165e0384e332dfddd42c641832",
     14, 2, 531, 313, 12, 4, 5, 8),
]


def survey(filename, controls):
    digest, page, scale, x, y, pitch, rx, ry, threshold = controls
    if sha256(Path(filename).read_bytes()).hexdigest() != digest:
        raise ValueError(f"Recheck the edition and pixel controls for {filename}")
    with fitz.open(filename) as doc:
        pix = doc[page-1].get_pixmap(matrix=fitz.Matrix(scale, scale))
    counts = {}
    for i, letter in enumerate("ABCDEFGHJKLMNOP"):
        row = round(y + pitch*i)
        counts[letter] = sum(
            sum(pix.pixel(u, v)[:3]) < 3*160
            for u in range(x-rx, x+rx+1)
            for v in range(row-ry, row+ry+1)
        )
    occupied = "".join(k for k, n in counts.items() if n >= threshold)
    print(filename, counts, "occupied", occupied)
    if occupied != "CDFHJMN":
        raise ValueError("Inspect this rendering and the source table visually")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("Pass the British report PDF followed by the US reprint PDF.")
    for path, scan in zip(sys.argv[1:], SCANS):
        survey(path, scan)
