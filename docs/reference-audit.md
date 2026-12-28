# What the reference actually contains

**Scope.** Analysis of JeepingJohnny's model 355228, Legare-style V2. [R1–R3 and H1–H3 in the source index](sources.md) identify the documents. No original model, photograph, manual, raw transforms or chat transcript is distributed here. No part has been printed or operated by this review.

## Evidence and recovery

The project history exposed 140 distinct turns of *Finne strikkenåler*. The thread list for the project returned that one conversation. Reviewed the engineering requests, embedded diagram text and available outputs, including early Norwegian sourcing, the CAD workflow, the extraction checkpoint and the later machine discussions. Several turns substitute attachment placeholders. One long prompt response reached the message limit. Live widgets, all prior attachments, internal citation targets, alternate branches and a separate memory store could not be verified in full. These are reconstructed tools. Do not infer lost user approval from an assistant's suggestions.

All 15 files in the supplied 0.1 ZIP matched the working copies byte for byte. The separate starter archive describes an STL part viewer and bounding-box inventory. Retain it privately if useful. This release leaves both alone. The project checkout on the gaming PC supplied read-only copies of AGENTS.md, tools/extract_blender_assembly.py and data/assembly.raw.json. The conversation shows checkpoint 727e79b and a Blender 4.4.3 run. This audit reads the resulting data independently. It does not establish the current Git revision, re-run Blender or prove which .blend generated the JSON. The local original archive contains a .blend with a BLENDER-v304 header, 60 binary STLs, one 3MF and a 35-page guide.

| Input | SHA-256 |
|---|---|
| Original model ZIP | `1609288258ec31a855d4b11ebb41a42743518509caf86c30cd6e87a48fc2639c` |
| main-machine-assembeled.blend inside ZIP | `ad5453607068b3969de1197886477328a7c7009201fea6d51d510dbe0f805ecc` |
| Reviewed assembly.raw.json | `7c459df6f02a1af39fdf0b15d2e86ca2ee7610555a60299343c253464aa42e8b` |

### Reproduce from private inputs

From the imported root, set $archive to the original ZIP path. Run `python tools/audit_reference.py "$archive" data/assembly.raw.json` and `python tools/section_reference.py "$archive"`. Both read in place. The first verifies STL length and finite vertices, measures extreme vertices and recomputes eight world corners from each local box using the stored row-major world matrix times a homogeneous column vector. The second is specific to this archive's print coordinates. Recheck origins if the archive changes.

**Verified numerical results.** 569,521 triangles, 67 uniquely named mesh objects. Largest Euclidean matrix-to-corner residual 0.00001532 scene units rounded up. This tests internal arithmetic only. The exporter transforms local box corners, which can over-bound a rotated mesh. Its origin is a transform translation, often remote from a bearing center. Visibility fields omit actual collection exclusion and viewport hiding. All ten cylinder objects and seven dials are alternatives, never one interference model. Preserve world matrices and rotation mode. The top-level rotation array is Euler data even when the active representation differs.

**Unit warning.** JSON reports METRIC and scale_length 1.0. The numeric frame span is 215.9 × 190.5 × 101.6 in both sources. The guide p. 6 gives about 216 × 190 × 102 mm. STL has no reliable unit declaration. One numeric unit ≈ 1 mm is a strong working interpretation for these meshes despite the scene setting. Do not automatically multiply by 1,000. Check frame and shaft against physical hardware independently before STEP exchange. World +Z appears axial, XY radial, crank axis parallel to X by envelope and guide. Print axes differ by part.

| Observation | Numerical span in file coordinates | Inference boundary |
|---|---|---|
| 48, 54, 60, 64, 72 cylinder variants, with and without stop | X 121.992–121.9981, Y 121.992, Z 78.0139–78.0430 | Same nominal envelope. Does not locate the needle centerline |
| Dial alternatives 20, 24, 27, 30, 32, 36, 40 | X and Y about 107.94–107.95, Z 11.6205 | No guaranteed cylinder pairing from names |
| Collar and crank gears in print pose | XY about 162.05, Z 9.271 each | Equal outside span alone cannot give ratio |
| Cylinder Riser 8mm | 109.9728 × 109.984 × **0.8000** in STL and world box | Guide pp. 16–17 and name suggest 8 mm. Resolve before stack design |
| Collar world envelope | 137.1924 × 160.8053 × 55.1954 | Includes protrusions, no bore fit established |

The world cylinder spans roughly z = 0 to 78, frame ends near 0, riser spans 0.259 to 1.059, spacer −0.493 to 9.032 and collar gear −0.001 to 9.270. The 30 dial spans 74.30 to 85.92 and tappet 85.66 to 94.55. Overlapping z bands do not establish solid interference. Section the mating annuli, inspect shoulders, compare installed axial float and needle head height. Never infer an extra 7.2 mm shim.

### Independent section test

For each plain cylinder, cut triangles at STL z = 20.13, 30.13 and 45.13. Intersect those segments with a circle centered at (125,105), radius 59. Sort crossing angles and multiply cyclic angular gaps in radians by 59. Each cut gives the named number of repeating pairs. The short arc is ~1.397 in every case, consistent with a slot. At z = 20.13, radius 60.3 gives no crossings. The bounding diameter overstates this portion of the working wall. The probe radius was chosen within the slotted band. It is **not** a measured needle radius.

| Count | Median longer arc at radius 59 | Angular period |
|---|---:|---:|
| 48 | 6.3260 | 7.5° |
| 54 | 5.4679 | 6.667° |
| 60 | 4.7814 | 6° |
| 64 | 4.3953 | 5.625° |
| 72 | 3.7517 | 5° |

At r = 79, z = 3.33, 5.33, 7.33 in each gear STL, the same method gives 40 pairs per turn. **Derived hypothesis** of 40 teeth each and a 1 to 1 speed ratio, corroborated by the assembly orientation. Verify by marking both gears and counting loaded rotations. The script reports alternating arc statistics without classifying material side. It cannot measure flank contact, tolerances, modulus, pressure angle or backlash. Use a section normal to the actual slot and gauge pins on a print to test usable clearance.

## Read the machine from the table upwards

| Subassembly | Documented anchor | Working model and check |
|---|---|---|
| Fixed group | R1 pp. 11–18. Shaft through frame bearing, flanges and crank gear. Four M3 fasteners into cylinder through the riser | Table supports frame and stationary slotted cylinder. Check flange retention, mounting access and gear clearance to table and recessed front bolts |
| Moving group | R1 pp. 6–7, 15–17. Collar around cylinder, spacer and gear below. Lifts installed before cylinder, adjustable cam slides in | Gear drives collar around fixed cylinder. Determine how load transfers in both directions, including lost motion at stops. Do not assume rigid coupling just because parts co-rotate |
| Lift A/B and stitch cam | R1 pp. 6–7, 15. Keyed counterweighted lifts and vertical adjuster with bolt holder | Direction-dependent entry and exit appear likely. Trace one butt in each direction under transparent cover. Verify return, draw travel and closed path before inventing pivots |
| Retention | R2 lists a cylinder spring. R1 p. 15 describes a spring rest | Circumferential restraint is plausible. Verify groove, radial preload, access and lift friction. Do not confuse a heel take-up spring with needle retention |
| Dial | Stop variants and adjuster, shaft, arm, tappet, direction and stitch cams in archive. R2 describes stop timing | Expect indexed dial relative to cylinder and rotating cam action. Trace the drive and stop faces by hand, check direction changes, play and phase. Do not assume one half-count dial can do all ribs |
| Feed | R1 pp. 15, 19–20. Carrier on collar gear between lift stops, adjustable horizontal and vertical settings, mast, pivot, brake, wire and weight | Check both lead directions. Watch reversal slack and closed-latch strikes. Free feed from cone and heel take-up are separate from downward fabric load |
| Durability | R1 pp. 21–27 reports friction, warping, sliding surfaces, print orientation and effect of weight | Use coupons first. Do not run a tight mechanism fast to wear it in. Check debris, contact marking and force before and after any lubricant |

**Ribber detail from R2, lower confidence than the local PDF.** The indexed guide describes separate in/out and draw controls on the tappet, an arm attached to the tappet and an adjuster under the dial for stop registration. Trace the arm and its driving contact separately from the dial stop. The indexed mirror shows a later January date than the local PDF. Treat the thumbnail, adjustment text and needle list as cross-checks until matched against the exact revision.

## Rights boundary

The archived guide p. 35 explicitly displays **CC BY-NC-SA 4.0**. Page 28 lists multiple upstream remixes. [Creative Commons deed and linked legal code](https://creativecommons.org/licenses/by-nc-sa/4.0/) require attribution, the licence link, indication of changes, noncommercial use and ShareAlike for shared adaptations within its scope. Preserve notices, identify JeepingJohnny and upstream contributors and check each included work and later revision separately. No inference of trademark, patent or other rights. A public download or a project name containing “Open” does not clear reuse.

Keep originals, extracted mesh data and geometry-derived CAD in a separate private area pending review. Before sharing any adaptation, identify its actual source versions and permitted licence. For commercial use obtain appropriate permissions. This package supplies independently drawn explanatory figures and numerical observations, no reference assets. Decide licences for new code, documentation and hardware separately before release. Do the naming check raised in planning before public branding. No legal clearance is claimed.
