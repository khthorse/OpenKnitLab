"""Optional regression for the private V2 inputs identified in docs/reference-audit.md."""
import contextlib
import io
from pathlib import Path
import sys
import zipfile
import unittest

sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from audit_reference import audit, bounds, digest
from section_reference import section


class ReferenceTests(unittest.TestCase):
    def test_inputs_and_inventory(self):
        self.assertEqual(digest(archive),'1609288258ec31a855d4b11ebb41a42743518509caf86c30cd6e87a48fc2639c')
        self.assertEqual(digest(raw),'7c459df6f02a1af39fdf0b15d2e86ca2ee7610555a60299343c253464aa42e8b')
        report=io.StringIO()
        with contextlib.redirect_stdout(report):
            audit(archive,raw)
        data=report.getvalue()
        self.assertIn('60 STLs, facets 569521',data)
        self.assertIn('67 objects, meshes 67',data)
        self.assertLess(float(data.split('max corner residual ')[1]),0.000016)

    def test_slots(self):
        with zipfile.ZipFile(archive) as z:
            for n in [48,54,60,64,72]:
                blob=z.read(f'cylinder-{n}-slots.stl')
                for h in [20.13,30.13,45.13]:
                    pairs,arcs=section(blob,h,59)
                    self.assertEqual(pairs,n)
                    self.assertAlmostEqual(arcs[0][1],1.397,places=3)
                    self.assertAlmostEqual(arcs[0][1]+arcs[1][1],370.707933/n,places=3)

    def test_riser_and_gear_features(self):
        with zipfile.ZipFile(archive) as z:
            self.assertEqual(bounds(z.read('cylinder-riser-8mm.stl'))[1][2],0.8)
            for name in ['crank-gear.stl','collar-gear.stl']:
                for h in [3.33,5.33,7.33]:
                    self.assertEqual(section(z.read(name),h,79)[0],40)


if __name__=='__main__':
    if len(sys.argv)!=3:
        sys.exit('usage: python tests/reference.py ORIGINAL.zip assembly.raw.json')
    archive,raw=map(Path,sys.argv[1:])
    unittest.main(argv=sys.argv[:1])
