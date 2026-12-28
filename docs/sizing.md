# Size the fabric, then choose the hardware

[Fit calculator](../website/index.html#fit) · [Commercial children’s evidence](machines.md) · [Calibration template](../data/calibration.json)

## Three scales that must not be substituted

1. **Machine spacing** is center to center. On a bed with conventional needles-per-inch designation, equivalent density = 25.4/p for pitch p in mm. Some industrial designations and supplier needle gauges use other conventions. On a circle D is the needle pitch diameter, N the number of equally spaced sites. Angular spacing = 360°/N, arc pitch = πD/N, chord = D sin(π/N). For adjacent parallel-width approximations subtract tangential slot width from chord for a web screen. Check smaller radii, draft and slot roots in CAD. Skipping every other needle gives 2p effective arc pitch only on an even ring with uniform alternation.
2. **Loop length** is the yarn consumed per stitch. Estimate from marked yarn consumed over known complete plain rounds divided by the number of knitted stitches, excluding tails. A fixed cam depth is only a setting. Yarn thickness, twist, surface, guide drag, neighboring loop redistribution, draw and take-down alter the result. A yarn's metres per 100 g is useful for identification, not a hook clearance dimension.
3. **Fabric gauge** is stitches across and courses along a relaxed, conditioned sample. A cylinder holds loops open and stretched during knitting. Once released they rearrange, shrink, bloom or recover. Final diameter inferred from circumference divided by π assumes a round tube. The body and the flattened sample are not circular gauges.

## Work a sizing problem

Measure the intended wearer, standing where appropriate. Record ball circumference at the widest forefoot without pulling the tape tight, length from back of heel to longest toe, ankle and calf at the desired cuff height, heel diagonal and desired leg length. Record both feet, side and date. Use an existing well-fitting sock as a cross-check. For babies get direct measurements from the caregiver. Age or a shoe label cannot determine a safe cuff stretch.

Let C be measured circumference in cm, e intended negative ease as a fraction, g stitches per 10 cm and r courses per 10 cm.

```
target relaxed girth = C (1 − e)
unrounded stitches   = C (1 − e) g / 10
candidate girth      = 10 A / g                A = live wales around
actual negative ease = 1 − 10 A / (g C)
straight rounds      = round(section cm × r / 10)
```

For C = 23 cm, g = 28 and e = 0.10, the target is 20.70 cm or 57.96 stitches. A 60 count gives 21.43 cm, about **6.83%** actual negative ease. At 40 courses/10 cm, a separate 15 cm straight section is 60 rounds. On a two-pass flatbed tube that is 120 traverses before any extra passes. A repeat of four admits 60 but excludes 54. Negative reported negative ease means the sock is larger than the foot. K5 offers 10% as a stockinette starting heuristic only. Do not transfer that to a baby, a rigid float pattern or a particular cuff without stretch checks.

If swatch g ranges from 27 to 29, 60 stitches imply about 20.69–22.22 cm. That uncertainty can be larger than a nominal ease adjustment. For a tube knitted across two beds sum the two active wall counts, count each wale once and verify side bridges. A ribber often **takes over** stitches instead of adding to the count. Recalculate after any change of bed use.

For foot length choose the intended finished length independently. Measure the heel projection and toe depth of the actual pattern on a comparable sample under the same length convention. Subtract both from that finished length for the straight foot allowance only if the three lengths do not overlap. If negative, stop and revise the pattern. The tool records total foot length for comparison and never silently assigns a heel depth or a length ease. Cuff and leg are separate sections. Knit to the specified transition marks.

| Fit case | Trial and reason to reject |
|---|---|
| Newborn | No verified newborn recipe here. Compare a fine double-bed tube and a seamed panel first. Check unobstructed opening, seams, loose strands and actual dimensions. Do not use constriction to make an oversized tube fit |
| Baby and toddler | C4 starts at three months, not birth. Try a swatch at the documented family/count only if mechanically available. Inspect toe-side floats, recovery and heel diagonal |
| Child | Compare 48 plain fingering and a ribbed leg on a larger count, inspired by C3. Retest foot separately. Reject a solution that fits only by excessive draw or poor cover |
| Adult | Try the nearest count satisfying repeat, then the adjacent feasible count. Compare ordinary sock yarn lots, cuff passage and relaxed leg retention |
| Heavy yarn | Test hook fill, latch closure and force first. The C3 DK result is not permission to put DK through every CSM. C5 advises fingering on its own model |

## Calibration protocol

1. Assign a run ID and a precise setup key. Weigh or identify the lot. Record needle revision, pitch datum, cam mark and actual depth where known, feeder setting, yarn tension, suspended mass or measured fabric load, operating rate, row structure and anomalies. Record temperature and drying treatment where possible.
2. Stabilize with waste work. Knit a marked test region with clear boundaries away from cast-on, transitions and weights. Use enough fabric to measure an interior interval accurately. For a short baby tube count all wales and measure the entire circumference. Avoid stretching to force a 10 cm window.
3. Measure immediately off machine, after a logged dry rest (proposed 24 h), and after the intended wash and dry plus the same rest. Use the same marked rows and columns. Lay flat without stretching. Measure flat width at three heights, flip and repeat. Double only if the tube has two flat equal walls without rolled edges. Prefer a direct perimeter reading. Record method, trimmed edge exclusions and uncertainty.
4. Compute g = 10 × counted wales / measured cm, r = 10 × counted course intervals / interval length in cm. Count intervals between marks, not both endpoint marks. Compare circumference change as 100 × (after/before − 1) percent. Record stretch at a reproducible, limited fixture load and recovery after release. Fit on a last or measured form before use.
5. Repeat with at least three independent tubes per setup in the decision trial. Keep failures and individual records. Mean and range reveal scatter. Multiple ruler readings of one tube are not independent specimens. Randomize setting order and log wear. Retest cuff, plain foot and colorwork separately.

### Reuse the records

Copy the empty JSON template for each run. Unknown values stay null and real zero values remain zero. Keep manufacturer observations separate from your own trials. Initially return a table of matching records with sample count and observed range. Later allow interpolation only between tested settings within one hardware/yarn/structure/wash group after holding out whole tubes to check prediction error. Reject extrapolation to a new cylinder or blend. Choose a maximum fit error before testing, never train only on the successful fits.
