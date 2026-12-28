"""The outline of India for the first page -> src/home/india.json

  python tools/build_india.py INDIA.geojson

INDIA.geojson is ne_10m_admin_0_countries_ind.geojson of Natural Earth (public domain): the borders as India draws them.
"""
import json
import math
import sys
from pathlib import Path

import shapely
from shapely.geometry import shape

WEST, NORTH, EAST, SOUTH = 67.7, 37.5, 97.8, 6.4  # degrees
SCALE = 32  # units of the picture for a degree of latitude
SQUEEZE = math.cos(math.radians(22.5))  # a degree of longitude is shorter
DETAIL = 1.1  # units
ISLET = 6  # square units. Smaller islands become dots


def main():
    features = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))['features']
    india = shape(next(f['geometry'] for f in features if f['properties']['ADMIN'] == 'India'))
    india = shapely.transform(india, lambda p: (p - (WEST, NORTH)) * (SCALE * SQUEEZE, -SCALE))
    lines, dots = [], []
    for part in india.geoms:
        if part.area < ISLET:
            dots.append([round(part.centroid.x), round(part.centroid.y)])
            continue
        points = part.exterior.simplify(DETAIL).coords[:-1]
        lines.append('M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in points) + 'z')
    apart = []  # one dot for a group of islets
    for x, y in dots:
        if all(math.hypot(x - a, y - b) > 9 for a, b in apart):
            apart.append([x, y])
    size = [round((EAST - WEST) * SCALE * SQUEEZE), round((NORTH - SOUTH) * SCALE)]
    data = {'west': WEST, 'north': NORTH, 'perLon': round(SCALE * SQUEEZE, 4), 'perLat': SCALE, 'size': size, 'line': ''.join(lines), 'islets': apart}
    Path('src/home/india.json').write_text(json.dumps(data) + '\n', encoding='utf-8')
    print(size, len(lines), 'parts', len(data['line']) // 1000, 'KB', len(apart), 'islets')


if __name__ == '__main__':
    main()
