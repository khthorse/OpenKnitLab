# From a strand to a sock

A weft knit is a sequence of interlinked bends in a continuous strand. Pull a bight of yarn through an older loop, leave the new bight on the hook and let the old loop fall around its base. Pull the next bight through the neighboring loop. The yarn between these new loops connects them sideways. The old loops connect the new ones to earlier work. A released live loop can run down a column because its successor no longer restrains it.

A **course** follows the sequence across the fabric. A **wale** is a column of successive loops. Follow a colored yarn to see the course, then one column of V shapes to see a wale. Count fabric courses, machine strokes and cylinder revolutions separately. A two-pass color row may complete a single design course. A multi-feed circular machine can knit several courses per revolution. A partial row adds length locally.

## Watch one ordinary latch stitch

![Successive interactions of needle, old loop and new yarn](graphics/formation.svg)

1. Start with a live loop in the hook. Fabric is restrained at the knock-over edge and pulled gently away. If the old loop climbs with the rising needle it cannot open the latch reliably.
2. Advance the needle relative to the loop. The old loop slides down the needle, opens the latch and clears its tip onto the stem. Check this with a magnifier. Brushes or latch aids may be needed on empty needles.
3. Present yarn inside the open hook's capture path before the latch shuts. The timing depends on feed side and direction. A yarn above the hook misses, a split strand may catch only part of the yarn.
4. Retract. The restrained old loop moves toward the hook relative to the needle and closes the latch over the new strand. It slides over the closed head and off, while the hook draws the new loop through it. This is knock-over and draw-through.
5. Establish the drawn loop on the needle. Neighboring stitches can borrow yarn from one another. The final yarn per stitch depends on draw depth, feed, take-down, friction and relaxation. Needle stroke alone cannot specify it.

Try a blunt latch tool and a loose loop of contrasting yarn away from the machine. Hold the old loop lightly by its two legs. Advance, clear and feed a second color. Withdraw slowly and note which strand closes the latch. Repeat without clearing and compare accumulation. Stop if the tool binds. This shows why changing a cam by a small amount can change the operation.

## Which side is showing?

![Knit face and reverse, 1 by 1 and 2 by 2 rib](graphics/faces.svg)

Viewed from one face, the new loop legs read as a V. From the opposite face the transverse bump is prominent. These are two views of the same intermeshing. A **purl on the chosen face** reverses the draw-through orientation relative to neighboring knits. Driving the same bed from right to left changes the course direction while the hook still draws to the same side. Plain work on one bed therefore remains stockinette. Its reverse is reverse stockinette. The fabric face presented to the operator depends on the bed.

To reverse selected wales, reform them by hand or use another bed drawing from the opposite side. One bed can do real rib by manual re-forming, as F2 pp. 41–42 illustrates. Mock rib made with missing needles is different. A folded hung hem is doubled fabric, useful when there is no ribber. A tube worked one bed per direction has two faces around a hollow center, unlike a rib where the yarn crosses between beds repeatedly in a course.

## Operation atlas

C means Circular and F means Flatbed. Both denotes possible work with appropriate tooling. “Machine” describes a common route, not a universal lever setting. The last column states what extra control a future automation module must provide. See [K1–K4, F2, F7, H1–H2 and N6–N8](sources.md).

| Work and garment use | What changes in yarn and needle | Machine route and hand alternative | Automation requirement |
|---|---|---|---|
| Plain / reverse, both · sock foot or sweater body | Each working needle replaces one loop. Reverse presents the other surface | Clear and draw each pass. Turn a swatch over to compare | One stable cam path, controlled feed and take-down |
| 1×1 and 2×2 rib, both · cuffs, waistbands | Alternate one or two wales facing each way. Folds open across width and recover | Alternate beds in a shared course. Transfer designated loops to dial or rear bed, or unravel and ladder selected columns from the other side | Correct dial occupancy or opposing beds, phase, separate cam settings, transfer aid for transitions |
| Tuck, both · raised texture, width effects | Retain old loop and collect an extra bight without knocking over. Later knit through the stack | Intermediate rise or held-out selection with yarn presented, as in LK tuck. Hand-place a bight under the open hook | Route and feed timing plus a tested accumulation limit. Watch hook crowding |
| Miss / slip, both · elongated stitches or color | No new loop here. Yarn travels behind while neighboring needles knit | Bypass rise or retract clear of yarn. Preselect only knitting needles | Select before cam entry and limit unsupported floats |
| Hold, both · short rows, shoulder or heel | Park a live loop across passes. Yarn may turn before reaching it | Use hold setting and shorten working range, return deliberately. A parked needle exposed to yarn could tuck accidentally | Persistent mask, turn logic, yarn clearing, explicit release and recovery |
| Transfer, both with tools · change beds, shape | Move a live loop without forming a new one. Destination may already hold one | Engage receiving hook through opened loop before donor withdraws. Use a transfer tool and keep loop orientation | Transfer spring, jack, special track or independent tool, aligned receiver and verified clearance |
| Rack, F · offset motifs, transfer | Translate one bed relative to the other. Loops can stretch diagonally. No new stitch by itself | Slide racking mechanism with needles safely withdrawn or shift manually using a tool for equivalent loop relocation | Locked datum, pitch-indexed displacement, interlock with hook and yarn state |
| Increase, F mainly · sleeve widening | Add a live column. Moving a loop alone leaves a hole unless a new loop is established | Move edge group outward and pick up a suitable strand or cast on at edge | Transfer and new-loop formation, track occupancy |
| Decrease, F or hand-finished C · tapered toe | Stack adjacent loops on one needle and knit through both. Empty donor must stay inactive | Move edge loop inward with tool, retire outer needle. A circular gap can make a float | Transfer, active-set update, controlled yarn bridge |
| Short rows, both · pockets, darts, heels | Some wales gain courses while parked neighbors do not | Work a shrinking and then growing active range. Wrap or otherwise secure turns per pattern | End selectors or picks, reversal control, take-up and turn-hole detection |
| Cast-on, both · stable start | Create anchored first loops with no prior fabric | Use waste yarn, bonnet or checked wrap method, distribute weight before drawing. A temporary start needs finishing | Starter comb or anchoring, latch opening and feed choreography |
| Bind-off, both · stable end | Secure each live loop against release and preserve edge stretch | Draw through sequentially with tool or transfer to waste yarn and finish by hand. Graft opposed live toe edges for a flat seam | Loop linking or separate finishing station. Cutting yarn alone leaves live loops |
| Flat panel, F or reciprocal C · scarf | Yarn turns at both edges. Each active row connects across width | Knit active needles in both directions. Turn outside last working needle and take up slack | Direction sensing, edge control and sufficient overtravel |
| Tube, both · sock or sleeve | One continuous yarn path goes around the perimeter | C continuous rotation. F front outward pass, rear return, inactive bed misses, yarn bridges only at ends | Independent bed paths, edge take-up, confirm both halves before counting a round |
| Lace, F first · eyelets | Transfer exposes a vacancy and often a doubled stitch. Re-knit vacant position to form an opening | Hand tool or lace carriage, inspect empty-hook latch | Orchestrate handoff, racking and reliable restart of empty needles |
| Cables, F first · crossed columns | Reorder live groups without losing orientation, with slack for crossing | Hold one group on tool, move second across then replace first | Temporary storage and transfer route, controlled slack, collision checks |
| Garter and mixed texture, F first | Alternate course orientation or selected reverse loops | Reform by hand, turn work or move loops between beds | Transfer or dedicated reversing mechanism, distinct from carriage reversal |

### Yarn routing is a separate problem

![Feed, slack control, loops and take-down](graphics/feed.svg)

| Pattern | Yarn path and commercial method | Low-speed experiment → automation | Use |
|---|---|---|---|
| Stripes, both | Whole courses of one color. A changer swaps feeds at a boundary | Change by hand with tails secured → park, clamp and verify the new strand | Cuff bands |
| Mosaic, both | One color per pass or pair. Slipped stitches carry earlier color up | Mark slip needles and change between groups → synchronize masks with yarn and check float length | Geometric repeats |
| Stranded / Fair Isle, both | Knit each site in its assigned color. Other yarn spans the back. Machines may present two yarns selectively or use complementary passes | Example A knits positions 1,3 and B knits 2,4 while the others miss on each traverse → synchronize two selections, feeds and edge turns | Motifs with short floats |
| Jacquard, especially F | Programmed selection across multiple yarns. A second bed can bind floats into a backing, consuming yarn and changing gauge | Chart the back as well as the face → choose carrier, backing path and sometimes multiple systems | Durable patterned panels |
| Intarsia, F first | Local yarn supplies cover regions and interlock at boundaries without floating across the whole width | Lay separate yarns by hand and interlock at transitions → park and retrieve independent carriers, avoid crossings | Large color blocks |
| Plating, both with feed tooling | Two yarns are knitted together in controlled relative position | Try an appropriate paired guide → stabilize relative feed angle and tension | Face/back color or elastic reinforcement |

A long float can snag. A tight float limits circumference. A loose one can catch a toe. Measure both relaxed and stretched floats. Avoid assuming a universal allowable stitch span. At a short-row turn the carrier reverses and slack appears before feed resumes. The mast or take-up spring handles **supply** slack, while weights and sinkers restrain **fabric**. Increasing either load blindly can make a jam worse.

## Read a sock as a sequence of mechanisms

![Held instep and reciprocal heel span](graphics/heel.svg)

Start with a stretchable edge, knit the cuff, return to a suitable leg structure and check the transition count. Park instep loops. The heel side needs extra vertical rows in its middle, so work across successively fewer needles, then widen. Manage the turn yarn and local weights. Reintegrate all live loops, knit the foot, form a toe pocket or patterned decreases, then close the toe. Toe and heel need not be identical. H1 and H2 illustrate variants. Length and fit depend on the actual construction.

For a paper exercise mark eight heel positions and a separate parked instep. Work 1–8, 7–1, 2–7, 6–2 and 3–6. Widen with 7–3, 2–7, 8–2 and 1–8. The first position of a widening pass may be a returned needle. This is an occupancy exercise only. It omits wraps, pick timing and the transition back into a round. Step through it in the [heel exercise](../website/index.html#heel). Compare the [selection lab](../website/index.html#pattern) to see why a miss on a passing yarn is different from parking outside a turn.

In [Auto Knitter H2, printed pp. 22–23](https://www.sockknittingmachines.com/manuals/autoknitter/AK18-3.pdf#page=2), Fig. 19 gives **12** working needles at the narrow point for a 60 cylinder and **16** for an 80. This pattern alternates edges, controls slack with the heel spring and changes local take-down during widening. With an initial half-cylinder of 30, set the exercise to 30 heel sites and nine parked per edge to reach 12. Compare the ranges only. The exercise does not reproduce the book's precise carrier stop locations or wraps.

### What changes after the fabric leaves the machine?

Yarn curves straighten under load, loops redistribute yarn and rib folds spread. Tighter draw and heavier yarn can increase cover or resistance, but neither guarantees a particular gauge. Plain edges can curl because the two surfaces are structurally asymmetric. Let the swatch relax, wash as intended, dry without forced stretching and remeasure. Document any blocking tension. Compare mass per area, loops per area, extension at a defined load and recovery separately. Start with [sizing and calibration](sizing.md).
