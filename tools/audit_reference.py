"""Read-only audit of private input files. Prints numerical observations, never meshes."""
import hashlib
import json
from pathlib import Path
import struct
import sys
import zipfile
from math import dist, isfinite


def span(points):
    return [round(max(a)-min(a), 4) for a in zip(*points)]


def bounds(blob):
    count, = struct.unpack_from('<I', blob, 80)
    if not count or len(blob) != 84 + count * 50:
        raise ValueError('expected binary STL with complete facet records')
    lo = [float('inf')]*3
    hi = [-float('inf')]*3
    for face in struct.iter_unpack('<12x9f2x', memoryview(blob)[84:]):
        if not all(map(isfinite, face)):
            raise ValueError('non-finite coordinate')
        for j in range(3):
            lo[j] = min(lo[j], *face[j::3])
            hi[j] = max(hi[j], *face[j::3])
    return count, span([lo, hi])


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def audit(archive, raw):
    before = [digest(p) for p in (archive, raw)]
    print('archive, raw SHA-256', *before, sep='\n')
    total = count = 0
    with zipfile.ZipFile(archive) as z:
        for n in sorted(z.namelist()):
            if n.lower().endswith('.stl'):
                tris, dims = bounds(z.read(n))
                print(n, tris, dims)
                total += tris
                count += 1
            elif n.lower().endswith('.blend'):
                print(n, hashlib.sha256(z.read(n)).hexdigest())
    print(count, 'STLs, facets', total)
    data = json.loads(raw.read_text(encoding='utf-8-sig'))
    print(data['scene_info'])
    objects = data['objects']
    if len(set(o['name'] for o in objects)) != len(objects):
        raise ValueError('duplicate names')
    print(len(objects), 'objects, meshes', sum(o['type']=='MESH' for o in objects))
    residuals = []
    for obj in objects:
        m = obj['world_matrix']
        if not obj.get('local_bbox'):
            continue
        world = obj['world_bbox']
        if len(world) != 8 or len(obj['local_bbox']) != 8:
            raise ValueError(obj['name'])
        for p, q in zip(obj['local_bbox'], world):
            pred = [sum(a*b for a,b in zip(row, [*p,1])) for row in m[:3]]
            residuals.append(dist(pred, q))
        print('WORLD', obj['name'], span(world), 'origin', [round(x,3) for x in obj['origin']])
    print('max corner residual', max(residuals))
    if before != [digest(p) for p in (archive, raw)]:
        raise RuntimeError('input changed')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('usage: python audit_reference.py ORIGINAL.zip assembly.raw.json')
    audit(*map(Path, sys.argv[1:]))
