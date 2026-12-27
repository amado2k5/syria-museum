#!/usr/bin/env python3
"""Join the files of one typeface into one source file.

    .venv/bin/python tools/join-fonts.py <folder with the files of Fontsource>

Fontsource gives a typeface in one file for each range of letters. `museum fonts:subset` cuts from one full file, so this
tool puts the ranges of one weight together again and writes site/fonts/src/<name>.woff2. It adds no letter and changes
none. The packages: fonttools and brotli (.engine/tools/fonts/requirements.txt).
"""
import sys
import tempfile
from pathlib import Path

from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont

SRC = Path(__file__).resolve().parent.parent / 'site' / 'fonts' / 'src'
JOIN = {
    'cardo-400-normal': ['latin', 'latin-ext', 'greek', 'greek-ext'],
    'cardo-700-normal': ['latin', 'latin-ext', 'greek', 'greek-ext'],
    'cardo-400-italic': ['latin', 'latin-ext'],
    'work-sans-400-normal': ['latin', 'latin-ext'],
    'work-sans-700-normal': ['latin', 'latin-ext'],
    'ibm-plex-sans-arabic-400-normal': ['arabic'],
    'aref-ruqaa-400-normal': ['arabic'],
}


def main() -> int:
    folder = Path(sys.argv[1])
    for name, ranges in JOIN.items():
        family, weight, style = name.rsplit('-', 2)
        have: set[int] = set()
        with tempfile.TemporaryDirectory() as tmp:
            files = []
            for r in ranges:
                font = TTFont(folder / f'{family}-{r}-{weight}-{style}.woff2', recalcTimestamp=False)
                # A letter that an earlier file gave already (the space stands in each) is left out of the later ones.
                new = set(font.getBestCmap()) - have
                have |= new
                options = subset.Options(layout_features=['*'], name_IDs=['*'], notdef_outline=True, glyph_names=True)
                s = subset.Subsetter(options)
                s.populate(unicodes=new)
                s.subset(font)
                font.flavor = None
                files.append(str(Path(tmp) / f'{r}.ttf'))
                font.save(files[-1])
            font = Merger().merge(files) if len(files) > 1 else TTFont(files[0], recalcTimestamp=False)
            font.recalcTimestamp = False
            font.flavor = 'woff2'
            font.save(SRC / f'{name}.woff2')
        print(name, len(TTFont(SRC / f'{name}.woff2').getBestCmap()), 'letters of', len(have))
    return 0


if __name__ == '__main__':
    sys.exit(main())
