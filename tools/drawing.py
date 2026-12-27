#!/usr/bin/env python3
"""Draw the map of the museum: the coast and the rivers of Natural Earth inside the frame of museum.json.

    python3 tools/drawing.py <folder with the unpacked Natural Earth files>

It writes site/data/drawing.json: the size of the drawing, one path for the coast, one for the rivers, a point
on the Euphrates for its name, and a point for the name of each of the five lands (the middle of the governorates that
schema/areas.json gives to it). It draws no boundary of a state and none of a governorate. Standard library only.
"""
from __future__ import annotations

import json
import math
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WIDTH = 1000


def shapes(path: Path):
    """The parts of every line or area of a .shp file, as lists of points (longitude, latitude)."""
    data = path.read_bytes()
    at = 100
    while at < len(data):
        size = struct.unpack('>i', data[at + 4:at + 8])[0] * 2
        body = data[at + 8:at + 8 + size]
        at += 8 + size
        kind = struct.unpack('<i', body[:4])[0]
        if kind not in (3, 5, 13, 15, 23, 25):
            yield []
            continue
        parts, points = struct.unpack('<ii', body[36:44])
        starts = [*struct.unpack(f'<{parts}i', body[44:44 + 4 * parts]), points]
        first = 44 + 4 * parts
        xy = struct.unpack(f'<{2 * points}d', body[first:first + 16 * points])
        yield [[(xy[2 * i], xy[2 * i + 1]) for i in range(starts[k], starts[k + 1])] for k in range(parts)]


def table(path: Path):
    """The rows of a .dbf file."""
    data = path.read_bytes()
    count, head, size = struct.unpack('<ihh', data[4:12])
    fields, at = [], 32
    while data[at] != 13:
        fields.append((data[at:at + 11].split(b'\0')[0].decode(), data[at + 16]))
        at += 32
    for i in range(count):
        row, pos = {}, head + i * size + 1
        for name, width in fields:
            row[name] = data[pos:pos + width].decode('utf-8', 'replace').strip(' \0')
            pos += width
        yield row


def main() -> int:
    folder = Path(sys.argv[1])
    west, south, east, north = json.loads((ROOT / 'museum.json').read_text())['map']['frame']
    squeeze = math.cos(math.radians((south + north) / 2))
    scale = WIDTH / ((east - west) * squeeze)
    height = round((north - south) * scale)

    def place(lon: float, lat: float) -> tuple[float, float]:
        return round((lon - west) * squeeze * scale, 1), round((north - lat) * scale, 1)

    def path(lines) -> str:
        out = []
        for line in lines:
            last, pen = None, False
            for lon, lat in line:
                # One degree of room beside the frame: the drawing cuts the line at its edge.
                if not (west - 1 <= lon <= east + 1 and south - 1 <= lat <= north + 1):
                    pen = False
                    continue
                p = place(lon, lat)
                if pen and last and math.dist(p, last) < 2.5:
                    continue
                out.append(f'{"L" if pen else "M"}{p[0]:g} {p[1]:g}')
                last, pen = p, True
        return ''.join(out)

    def layer(name: str):
        base = folder / name / name
        return zip(table(base.with_suffix('.dbf')), shapes(base.with_suffix('.shp')))

    coast = path(line for _row, parts in layer('ne_10m_coastline') for line in parts)
    rivers, names, along = [], {}, []
    for row, parts in layer('ne_10m_rivers_lake_centerlines'):
        inside = [[p for p in line if west <= p[0] <= east and south <= p[1] <= north] for line in parts]
        if not any(inside):
            continue
        rivers += parts
        name = row.get('name_en') or row.get('name')
        if name == 'Euphrates':
            along += [p for x in inside for p in x]
        if name:
            names[name] = names.get(name, 0) + sum(len(x) for x in inside)
    lands = {}
    codes = {'aleppo': 'SY-HL', 'idlib': 'SY-ID', 'damascus': 'SY-DI', 'rif-dimashq': 'SY-RD', 'daraa': 'SY-DR', 'as-suwayda': 'SY-SU', 'quneitra': 'SY-QU',
             'latakia': 'SY-LA', 'tartus': 'SY-TA', 'homs': 'SY-HI', 'hama': 'SY-HM', 'raqqa': 'SY-RA', 'deir-ez-zor': 'SY-DY', 'al-hasakah': 'SY-HA'}
    middles = {}
    for row, parts in layer('ne_10m_admin_1_states_provinces'):
        if row.get('iso_3166_2', '').startswith('SY-') and parts:
            ring = max(parts, key=len)
            middles[row['iso_3166_2']] = (sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring))
    for area in json.loads((ROOT / 'schema' / 'areas.json').read_text())['areas']:
        have = [middles[codes[u]] for u in area['units'] if codes[u] in middles]
        if have:
            lands[area['id']] = place(sum(p[0] for p in have) / len(have), sum(p[1] for p in have) / len(have))
        print(area['id'], len(have), 'of', len(area['units']), lands.get(area['id']))
    print(sorted(names.items(), key=lambda x: -x[1])[:12])
    along.sort()
    result = {
        'about': 'The drawing of the map, made by tools/drawing.py from Natural Earth (public domain): the coast and the rivers. It holds no boundary.',
        'frame': [west, south, east, north], 'width': WIDTH, 'height': height, 'coast': coast, 'rivers': path(rivers), 'lands': lands,
        'names': {'Euphrates': place(*along[len(along) * 3 // 4])},
    }
    (ROOT / 'site' / 'data' / 'drawing.json').write_text(json.dumps(result, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print('coast', len(coast), 'rivers', len(result['rivers']), 'height', height)
    return 0


if __name__ == '__main__':
    sys.exit(main())
