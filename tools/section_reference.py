"""Diagnostic circle/triangle intersections for the specific archived STLs. No CAD export."""
import math as m
import statistics as st
import struct
import sys
import zipfile


def section(blob, z, radius):
    angles = []
    for tri in struct.iter_unpack('<12x9f2x', memoryview(blob)[84:]):
        pts = []
        for i in (0,3,6):
            j = (i+3)%9
            if (tri[i+2] > z) != (tri[j+2] > z):
                t = (z-tri[i+2])/(tri[j+2]-tri[i+2])
                pts.append([tri[i+k]+t*(tri[j+k]-tri[i+k])-c for k,c in enumerate((125,105))])
        if len(pts)!=2:
            continue
        (x,y),(u,v) = pts
        dx,dy = u-x,v-y
        a,b,c = dx*dx+dy*dy, x*dx+y*dy, x*x+y*y-radius**2
        disc = b*b-a*c
        if a and disc > 0:
            for root in (-m.sqrt(disc), m.sqrt(disc)):
                t = (root-b)/a
                if 0 <= t < 1:
                    angles.append(m.atan2(y+t*dy, x+t*dx) % m.tau)
    if len(angles)<2 or len(angles)%2:
        return 'skip',len(angles)
    angles.sort()
    gaps = [radius*(q-p) for p,q in zip(angles,angles[1:]+[angles[0]+m.tau])]
    def stats(v):
        return tuple(round(f(v),4) for f in [min,st.median,max])
    return len(gaps)//2, sorted((stats(gaps[::2]),stats(gaps[1::2])))


if __name__ == '__main__':
    with zipfile.ZipFile(sys.argv[1]) as zf:
        for n in (48,54,60,64,72):
            name=f'cylinder-{n}-slots.stl'
            blob=zf.read(name)
            for z,r in [(20.13,59),(30.13,59),(45.13,59),(20.13,60.3)]:
                print(name,z,r,section(blob,z,r))
        for name in ('collar-gear.stl','crank-gear.stl'):
            for z in (1.33,3.33,5.33,7.33):
                print(name,z,79,section(zf.read(name),z,79))
