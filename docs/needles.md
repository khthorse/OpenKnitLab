# Needles, jacks and the slot that carries them

[Database](../data/needles.json) · [Source keys](sources.md) · [Inspection form](../data/needle-measurements.csv) · [Interactive catalogue](../website/index.html#needles)

![Hook, latch, pivot, butt and length datums](graphics/needle.svg)

## Start at the hook

A needle has two jobs. The hook and free latch manage loops. The shank, butt, slot and any tail spring turn a sideways sweep of the cam into a controlled stroke. A hook that looks right can still put the yarn above the latch or outside the feeder window. The butt is the contact point. Its position sets the hook height for a given cam track. Its thickness and projection govern cam capture. A roller or cap changes that contact envelope and the effective profile offset.

* **Cylinder.** Usually moves axially relative to the cylinder. Check how the circular retaining spring bears without clamping the hook travel. A bowed or crimped shank may deliberately supply friction. Do not straighten one to match a sketch.
* **Dial.** Moves radially with hook outward. The tails converge as they retract. Measure inner support, remaining guided length when extended, tail clearance at minimum tip radius, open latch envelope and relative hook crossing in section. A shorter needle is often convenient. There is no general rule requiring a shorter dial needle in every design.
* **Domestic flatbed.** Parallel guide grooves leave more room behind the hook. Retaining bars, foam, rails, brushes and shaped sinker plates can be part of latch control. Measure the assembled stack in the working attitude. An opposing needle may have a different bend or butt height even at the same pitch.
* **Industrial.** A punched latch needle may use a simple butt. A transfer wing or spring can hold the old loop open for an opposing hook or special transfer path. A compound needle uses a separate closing element and demands additional guidance and timing. Length alone cannot substitute one architecture for the other. See N6 pp. 6–7,14 and N7 pp. 7,11.
* **System parts.** A jack transmits or redirects force. A selector jack can expose or withdraw a butt. An intermediate jack bridges the selection and working elements. A coupling part may engage or disengage them. A knock-over edge supports the old loop. A holding-down sinker prevents it climbing with the needle and may move through a timed path. A take-down comb loads the fabric below the working line. N8 shows alternative combinations. The parts are not mandatory as a set.

## Sourcing in a useful order

The prices are dated listing observations, excluding unverified delivery, duties and minimums. Obtain written confirmation of part, condition and Norwegian delivery. The [Norwegian parts list](https://www.woolen.no/categories/velgmodell) showed separate SK280/840 main, SRP60N ribber and LK150 bare needles at NOK 18 each. Order five plus a spare of **one** flatbed candidate for a coupon and two comparison samples where affordable. Six SK main and two SR samples at those prices would be NOK 144 before extras. This is a comparison pack, not a gauge choice. For LK order complete roller tops and spares too. The [UK listing](https://www.sewingmachinesales.co.uk/sewingmachineparts/knitparts/lk150-knit-needles.html) is an alternative enquiry, not confirmation of a cap.

For the first circular coupon ask for six standard Auto Knitter/Legare regular-hook cylinder specimens and two matching dial samples, plus a compatible retention spring. Confirm the #7 and #1 descriptions from R2, which are less secure than the physical guide. [Angora Valley](https://www.angoravalley.com/sockmachines/accessories.html) shows packs of 100 and 50, ask about splitting or a club sample. [Teterin-Berger](https://www.etsy.com/listing/4484103136/brand-new-auto-knitter-legare-needles-12) advertises 100 cylinder, 50 ribber and two springs from Germany. Destination-specific delivery to Norway and exact industrial codes remain open. Do not order full sets to find out. If samples are unavailable, measure a borrowed part or price a small group buy first.

Supplier enquiry text:

> Please quote a small sample from one production lot. Can you confirm the maker and complete packet code including suffix, standard or large hook, butt version, overall length, shank thickness and height, hook-tip to butt-center distance, butt projection, and whether the top or roller is included? A side and end photo beside a metric scale and a drawing with datums would help. Please include pack minimum, matching retention parts and shipping to Norway.

Use *tungenål*, *sylindernål* and *ribbenål* as search terms alongside model codes. The Danish KR supplier, AliExpress and N5 Leva/Bera alternatives remain quotation leads. No verified identical local substitute emerged. Do not transpose industrial hundredths-of-mm codes to domestic “12 gauge” labels. The community T02 alternatives could have different hook geometry. A prior 79 mm cut-down idea for another version has no verified treatment, end geometry or compatibility.

## Turn a sample into a CAD interface

The [slot calculator](../website/index.html#slot) uses independent symmetric bounds. Enter nominal values and the largest credible deviations including measurement uncertainty. It does not decide how much lateral play is acceptable.

1. Assign a part ID and lot. Keep the packet, side and top photos and a scale at the specimen plane. Identify heel, nose and face orientation. Establish an axial coordinate from the extreme closed hook nose towards the tail, lateral across the slot, height normal to its floor.
2. Measure free and lightly seated shank thickness at three stations with a micrometer. Record height, warp, overall length, butt near and far edge, protrusion and contact width. Derive center from edges. Photograph hook opening, throat, latch tip, pivot and full open and closed sweep under magnification. Never squeeze the latch to obtain a stable reading.
3. Record tool resolution, check-standard error, operator, lot spread and repeat measurements. Re-zero, repeat after rotating the part where practical. Model a rigid envelope and a separate swept latch. Mark flex zones. Keep measured stroke tied to a particular loop, yarn and knock-over plane.
4. Print a slotted coupon with several deliberate CAD offsets. Measure actual width at entrance, center and exit and include warp and tilt. Let Smin be smallest observed usable width, Tmax largest working shank thickness. Conservative total side play lower bound = Smin − Tmax − absolute measurement allowances on both. A positive result is necessary for a free straight sliding fit, insufficient to predict friction. Upper bound = Smax − Tmin + allowances. Excess lets butts climb cams and hooks wander. A centered half-gap is only half the total if centered.
5. Build a tolerance chain for butt engagement and hook height separately. Sum worst-case rail lift, tilt times extension, bed bow, runout, retainer deflection and part variation at each critical contact. Keep a positive residual against the tested capture window. Validate extremes with loaded sweeps. An FDM accuracy slogan or nozzle diameter cannot supply this budget.
6. Maintain Onshape configurations by part ID and measured revision. Derive a common interface sketch into the slot, cam and feeder studios. Reference named planes instead of mesh edges. Lock nominal parameters only after the [experiment gates](experiments.md).

**Database convention.** Empty approval arrays mean no OpenKnitLab machine qualification. Null means unknown. N6 and N7 give designation examples with length in mm and thickness in hundredths. A pair of thicknesses is two stated values, not a tolerance band. Never infer current availability from a catalogue example. Keep supplier SKU separate from maker code. Append individual samples to the CSV without silently replacing catalogue data.
